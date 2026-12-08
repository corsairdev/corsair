// Generated with endpoints/operation-types.ts from Mercury's OpenAPI spec:
// one entry per operation in mercury-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { mercurySchemaEntry } from './openapi-schema';
import { createMercuryOperation as op } from './operations';

export const mercuryEndpointsNested = {
	accounts: {
		getTransaction: op('accounts.getTransaction'),
		list: op('accounts.list'),
		listCards: op('accounts.listCards'),
		listStatements: op('accounts.listStatements'),
		listTransactions: op('accounts.listTransactions'),
	},
	attachments: {
		get: op('attachments.get'),
	},
	autoTransferRules: {
		list: op('autoTransferRules.list'),
	},
	books: {
		createBills: op('books.createBills'),
		createCloses: op('books.createCloses'),
		createInvoices: op('books.createInvoices'),
		createJournalEntries: op('books.createJournalEntries'),
		createLedgers: op('books.createLedgers'),
		createLineEntryPaymentApplications: op(
			'books.createLineEntryPaymentApplications',
		),
		createPayrollRunsPayments: op('books.createPayrollRunsPayments'),
		createRules: op('books.createRules'),
		createTransactionsCategorize: op('books.createTransactionsCategorize'),
		deleteManyJournalEntries: op('books.deleteManyJournalEntries'),
		deleteManyLedgers: op('books.deleteManyLedgers'),
		deleteManyLineEntryPaymentApplications: op(
			'books.deleteManyLineEntryPaymentApplications',
		),
		deleteRule: op('books.deleteRule'),
		getBill: op('books.getBill'),
		getInvoice: op('books.getInvoice'),
		getJournalEntry: op('books.getJournalEntry'),
		getLedger: op('books.getLedger'),
		getPayrollRun: op('books.getPayrollRun'),
		getTransaction: op('books.getTransaction'),
		listBills: op('books.listBills'),
		listCloses: op('books.listCloses'),
		listInstances: op('books.listInstances'),
		listIntegrations: op('books.listIntegrations'),
		listInvoices: op('books.listInvoices'),
		listJournalEntries: op('books.listJournalEntries'),
		listLedgerBalances: op('books.listLedgerBalances'),
		listLedgers: op('books.listLedgers'),
		listLineEntries: op('books.listLineEntries'),
		listPayrollRuns: op('books.listPayrollRuns'),
		listReportsBalanceSheet: op('books.listReportsBalanceSheet'),
		listReportsCashFlow: op('books.listReportsCashFlow'),
		listReportsProfitAndLoss: op('books.listReportsProfitAndLoss'),
		listRules: op('books.listRules'),
		listSourceAccounts: op('books.listSourceAccounts'),
		listTagGroups: op('books.listTagGroups'),
		listTags: op('books.listTags'),
		listTransactions: op('books.listTransactions'),
		listVendors: op('books.listVendors'),
		updateBill: op('books.updateBill'),
		updateInvoice: op('books.updateInvoice'),
		updateJournalEntries: op('books.updateJournalEntries'),
		updateLedgers: op('books.updateLedgers'),
		updateLedgersOpeningBalances: op('books.updateLedgersOpeningBalances'),
	},
	budgets: {
		archive: op('budgets.archive'),
		assignTransaction: op('budgets.assignTransaction'),
		create: op('budgets.create'),
		get: op('budgets.get'),
		list: op('budgets.list'),
		listExpenditures: op('budgets.listExpenditures'),
		listMembers: op('budgets.listMembers'),
		update: op('budgets.update'),
	},
	cards: {
		cancel: op('cards.cancel'),
		create: op('cards.create'),
		freeze: op('cards.freeze'),
		get: op('cards.get'),
		list: op('cards.list'),
		reveal: op('cards.reveal'),
		unfreeze: op('cards.unfreeze'),
		update: op('cards.update'),
	},
	categories: {
		create: op('categories.create'),
		delete: op('categories.delete'),
		list: op('categories.list'),
		update: op('categories.update'),
	},
	credit: {
		list: op('credit.list'),
		listStatements: op('credit.listStatements'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
	},
	invoices: {
		cancel: op('invoices.cancel'),
		create: op('invoices.create'),
		downloadPdf: op('invoices.downloadPdf'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		listAttachments: op('invoices.listAttachments'),
		listPayments: op('invoices.listPayments'),
		update: op('invoices.update'),
	},
	merchants: {
		list: op('merchants.list'),
	},
	organization: {
		get: op('organization.get'),
	},
	paymentRequests: {
		create: op('paymentRequests.create'),
		get: op('paymentRequests.get'),
		list: op('paymentRequests.list'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		list: op('products.list'),
	},
	receipts: {
		create: op('receipts.create'),
		get: op('receipts.get'),
		list: op('receipts.list'),
		match: op('receipts.match'),
	},
	recipientInvites: {
		create: op('recipientInvites.create'),
		delete: op('recipientInvites.delete'),
		get: op('recipientInvites.get'),
		list: op('recipientInvites.list'),
	},
	recipients: {
		create: op('recipients.create'),
		delete: op('recipients.delete'),
		get: op('recipients.get'),
		list: op('recipients.list'),
		listAttachments: op('recipients.listAttachments'),
		update: op('recipients.update'),
		uploadAttachment: op('recipients.uploadAttachment'),
	},
	reimbursements: {
		approve: op('reimbursements.approve'),
		cancel: op('reimbursements.cancel'),
		create: op('reimbursements.create'),
		deny: op('reimbursements.deny'),
		get: op('reimbursements.get'),
		list: op('reimbursements.list'),
		markPaid: op('reimbursements.markPaid'),
		unmarkPaid: op('reimbursements.unmarkPaid'),
		update: op('reimbursements.update'),
	},
	safes: {
		downloadDocument: op('safes.downloadDocument'),
		get: op('safes.get'),
		list: op('safes.list'),
	},
	statements: {
		downloadPdf: op('statements.downloadPdf'),
	},
	tasks: {
		get: op('tasks.get'),
		list: op('tasks.list'),
	},
	transactions: {
		get: op('transactions.get'),
		list: op('transactions.list'),
		send: op('transactions.send'),
		update: op('transactions.update'),
		uploadAttachment: op('transactions.uploadAttachment'),
	},
	transferRequests: {
		create: op('transferRequests.create'),
		get: op('transferRequests.get'),
		list: op('transferRequests.list'),
	},
	transfers: {
		create: op('transfers.create'),
	},
	treasury: {
		list: op('treasury.list'),
		listStatements: op('treasury.listStatements'),
		listTransactions: op('treasury.listTransactions'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
		verify: op('webhooks.verify'),
	},
} as const;

export const mercuryEndpointSchemas = {
	'accounts.getTransaction': mercurySchemaEntry('accounts.getTransaction'),
	'accounts.listCards': mercurySchemaEntry('accounts.listCards'),
	'accounts.listStatements': mercurySchemaEntry('accounts.listStatements'),
	'accounts.listTransactions': mercurySchemaEntry('accounts.listTransactions'),
	'accounts.list': mercurySchemaEntry('accounts.list'),
	'attachments.get': mercurySchemaEntry('attachments.get'),
	'customers.get': mercurySchemaEntry('customers.get'),
	'invoices.get': mercurySchemaEntry('invoices.get'),
	'customers.list': mercurySchemaEntry('customers.list'),
	'invoices.list': mercurySchemaEntry('invoices.list'),
	'invoices.listAttachments': mercurySchemaEntry('invoices.listAttachments'),
	'invoices.listPayments': mercurySchemaEntry('invoices.listPayments'),
	'invoices.downloadPdf': mercurySchemaEntry('invoices.downloadPdf'),
	'products.list': mercurySchemaEntry('products.list'),
	'autoTransferRules.list': mercurySchemaEntry('autoTransferRules.list'),
	'books.createBills': mercurySchemaEntry('books.createBills'),
	'books.createCloses': mercurySchemaEntry('books.createCloses'),
	'books.createInvoices': mercurySchemaEntry('books.createInvoices'),
	'books.createJournalEntries': mercurySchemaEntry(
		'books.createJournalEntries',
	),
	'books.createLedgers': mercurySchemaEntry('books.createLedgers'),
	'books.createLineEntryPaymentApplications': mercurySchemaEntry(
		'books.createLineEntryPaymentApplications',
	),
	'books.createPayrollRunsPayments': mercurySchemaEntry(
		'books.createPayrollRunsPayments',
	),
	'books.createRules': mercurySchemaEntry('books.createRules'),
	'books.createTransactionsCategorize': mercurySchemaEntry(
		'books.createTransactionsCategorize',
	),
	'books.deleteManyJournalEntries': mercurySchemaEntry(
		'books.deleteManyJournalEntries',
	),
	'books.deleteManyLedgers': mercurySchemaEntry('books.deleteManyLedgers'),
	'books.deleteManyLineEntryPaymentApplications': mercurySchemaEntry(
		'books.deleteManyLineEntryPaymentApplications',
	),
	'books.deleteRule': mercurySchemaEntry('books.deleteRule'),
	'books.getBill': mercurySchemaEntry('books.getBill'),
	'books.getInvoice': mercurySchemaEntry('books.getInvoice'),
	'books.getJournalEntry': mercurySchemaEntry('books.getJournalEntry'),
	'books.getLedger': mercurySchemaEntry('books.getLedger'),
	'books.getPayrollRun': mercurySchemaEntry('books.getPayrollRun'),
	'books.getTransaction': mercurySchemaEntry('books.getTransaction'),
	'books.listBills': mercurySchemaEntry('books.listBills'),
	'books.listCloses': mercurySchemaEntry('books.listCloses'),
	'books.listInstances': mercurySchemaEntry('books.listInstances'),
	'books.listIntegrations': mercurySchemaEntry('books.listIntegrations'),
	'books.listInvoices': mercurySchemaEntry('books.listInvoices'),
	'books.listJournalEntries': mercurySchemaEntry('books.listJournalEntries'),
	'books.listLedgerBalances': mercurySchemaEntry('books.listLedgerBalances'),
	'books.listLedgers': mercurySchemaEntry('books.listLedgers'),
	'books.listLineEntries': mercurySchemaEntry('books.listLineEntries'),
	'books.listPayrollRuns': mercurySchemaEntry('books.listPayrollRuns'),
	'books.listReportsBalanceSheet': mercurySchemaEntry(
		'books.listReportsBalanceSheet',
	),
	'books.listReportsCashFlow': mercurySchemaEntry('books.listReportsCashFlow'),
	'books.listReportsProfitAndLoss': mercurySchemaEntry(
		'books.listReportsProfitAndLoss',
	),
	'books.listRules': mercurySchemaEntry('books.listRules'),
	'books.listSourceAccounts': mercurySchemaEntry('books.listSourceAccounts'),
	'books.listTagGroups': mercurySchemaEntry('books.listTagGroups'),
	'books.listTags': mercurySchemaEntry('books.listTags'),
	'books.listTransactions': mercurySchemaEntry('books.listTransactions'),
	'books.listVendors': mercurySchemaEntry('books.listVendors'),
	'books.updateBill': mercurySchemaEntry('books.updateBill'),
	'books.updateInvoice': mercurySchemaEntry('books.updateInvoice'),
	'books.updateJournalEntries': mercurySchemaEntry(
		'books.updateJournalEntries',
	),
	'books.updateLedgers': mercurySchemaEntry('books.updateLedgers'),
	'books.updateLedgersOpeningBalances': mercurySchemaEntry(
		'books.updateLedgersOpeningBalances',
	),
	'budgets.archive': mercurySchemaEntry('budgets.archive'),
	'budgets.assignTransaction': mercurySchemaEntry('budgets.assignTransaction'),
	'budgets.create': mercurySchemaEntry('budgets.create'),
	'budgets.update': mercurySchemaEntry('budgets.update'),
	'cards.cancel': mercurySchemaEntry('cards.cancel'),
	'cards.create': mercurySchemaEntry('cards.create'),
	'cards.freeze': mercurySchemaEntry('cards.freeze'),
	'cards.get': mercurySchemaEntry('cards.get'),
	'cards.list': mercurySchemaEntry('cards.list'),
	'cards.reveal': mercurySchemaEntry('cards.reveal'),
	'cards.unfreeze': mercurySchemaEntry('cards.unfreeze'),
	'cards.update': mercurySchemaEntry('cards.update'),
	'categories.create': mercurySchemaEntry('categories.create'),
	'categories.delete': mercurySchemaEntry('categories.delete'),
	'categories.list': mercurySchemaEntry('categories.list'),
	'categories.update': mercurySchemaEntry('categories.update'),
	'credit.list': mercurySchemaEntry('credit.list'),
	'credit.listStatements': mercurySchemaEntry('credit.listStatements'),
	'customers.create': mercurySchemaEntry('customers.create'),
	'customers.delete': mercurySchemaEntry('customers.delete'),
	'customers.update': mercurySchemaEntry('customers.update'),
	'events.get': mercurySchemaEntry('events.get'),
	'events.list': mercurySchemaEntry('events.list'),
	'invoices.cancel': mercurySchemaEntry('invoices.cancel'),
	'invoices.create': mercurySchemaEntry('invoices.create'),
	'invoices.update': mercurySchemaEntry('invoices.update'),
	'merchants.list': mercurySchemaEntry('merchants.list'),
	'organization.get': mercurySchemaEntry('organization.get'),
	'paymentRequests.create': mercurySchemaEntry('paymentRequests.create'),
	'products.create': mercurySchemaEntry('products.create'),
	'products.delete': mercurySchemaEntry('products.delete'),
	'recipients.get': mercurySchemaEntry('recipients.get'),
	'recipientInvites.create': mercurySchemaEntry('recipientInvites.create'),
	'recipientInvites.delete': mercurySchemaEntry('recipientInvites.delete'),
	'recipients.create': mercurySchemaEntry('recipients.create'),
	'recipients.delete': mercurySchemaEntry('recipients.delete'),
	'recipientInvites.get': mercurySchemaEntry('recipientInvites.get'),
	'recipients.list': mercurySchemaEntry('recipients.list'),
	'recipients.listAttachments': mercurySchemaEntry(
		'recipients.listAttachments',
	),
	'recipientInvites.list': mercurySchemaEntry('recipientInvites.list'),
	'recipients.update': mercurySchemaEntry('recipients.update'),
	'recipients.uploadAttachment': mercurySchemaEntry(
		'recipients.uploadAttachment',
	),
	'reimbursements.approve': mercurySchemaEntry('reimbursements.approve'),
	'reimbursements.cancel': mercurySchemaEntry('reimbursements.cancel'),
	'reimbursements.create': mercurySchemaEntry('reimbursements.create'),
	'reimbursements.deny': mercurySchemaEntry('reimbursements.deny'),
	'reimbursements.markPaid': mercurySchemaEntry('reimbursements.markPaid'),
	'reimbursements.unmarkPaid': mercurySchemaEntry('reimbursements.unmarkPaid'),
	'reimbursements.update': mercurySchemaEntry('reimbursements.update'),
	'paymentRequests.get': mercurySchemaEntry('paymentRequests.get'),
	'paymentRequests.list': mercurySchemaEntry('paymentRequests.list'),
	'transferRequests.get': mercurySchemaEntry('transferRequests.get'),
	'transferRequests.list': mercurySchemaEntry('transferRequests.list'),
	'safes.get': mercurySchemaEntry('safes.get'),
	'safes.list': mercurySchemaEntry('safes.list'),
	'safes.downloadDocument': mercurySchemaEntry('safes.downloadDocument'),
	'receipts.create': mercurySchemaEntry('receipts.create'),
	'receipts.match': mercurySchemaEntry('receipts.match'),
	'budgets.get': mercurySchemaEntry('budgets.get'),
	'receipts.get': mercurySchemaEntry('receipts.get'),
	'reimbursements.get': mercurySchemaEntry('reimbursements.get'),
	'budgets.list': mercurySchemaEntry('budgets.list'),
	'budgets.listExpenditures': mercurySchemaEntry('budgets.listExpenditures'),
	'budgets.listMembers': mercurySchemaEntry('budgets.listMembers'),
	'receipts.list': mercurySchemaEntry('receipts.list'),
	'reimbursements.list': mercurySchemaEntry('reimbursements.list'),
	'statements.downloadPdf': mercurySchemaEntry('statements.downloadPdf'),
	'tasks.get': mercurySchemaEntry('tasks.get'),
	'tasks.list': mercurySchemaEntry('tasks.list'),
	'transactions.get': mercurySchemaEntry('transactions.get'),
	'transactions.list': mercurySchemaEntry('transactions.list'),
	'transactions.send': mercurySchemaEntry('transactions.send'),
	'transactions.update': mercurySchemaEntry('transactions.update'),
	'transactions.uploadAttachment': mercurySchemaEntry(
		'transactions.uploadAttachment',
	),
	'transferRequests.create': mercurySchemaEntry('transferRequests.create'),
	'transfers.create': mercurySchemaEntry('transfers.create'),
	'treasury.list': mercurySchemaEntry('treasury.list'),
	'treasury.listStatements': mercurySchemaEntry('treasury.listStatements'),
	'treasury.listTransactions': mercurySchemaEntry('treasury.listTransactions'),
	'users.get': mercurySchemaEntry('users.get'),
	'users.list': mercurySchemaEntry('users.list'),
	'webhooks.create': mercurySchemaEntry('webhooks.create'),
	'webhooks.delete': mercurySchemaEntry('webhooks.delete'),
	'webhooks.get': mercurySchemaEntry('webhooks.get'),
	'webhooks.list': mercurySchemaEntry('webhooks.list'),
	'webhooks.update': mercurySchemaEntry('webhooks.update'),
	'webhooks.verify': mercurySchemaEntry('webhooks.verify'),
} satisfies RequiredPluginEndpointSchemas<typeof mercuryEndpointsNested>;

export const mercuryEndpointMeta = {
	'accounts.getTransaction': {
		riskLevel: 'read',
		description:
			'Get transaction by ID. Mercury GET /api/v1/account/{accountId}/transaction/{transactionId}.',
	},
	'accounts.listCards': {
		riskLevel: 'read',
		description:
			'Get cards for account. Mercury GET /api/v1/account/{accountId}/cards.',
	},
	'accounts.listStatements': {
		riskLevel: 'read',
		description:
			'Get account statements. Mercury GET /api/v1/account/{accountId}/statements.',
	},
	'accounts.listTransactions': {
		riskLevel: 'read',
		description:
			'List account transactions. Mercury GET /api/v1/account/{accountId}/transactions.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'Get all accounts. Mercury GET /api/v1/accounts.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			'Get an invoice attachment. Mercury GET /api/v1/ar/attachments/{attachmentId}.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Get a customer. Mercury GET /api/v1/ar/customers/{customerId}.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Get an invoice. Mercury GET /api/v1/ar/invoices/{invoiceId}.',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'List all customers. Mercury GET /api/v1/ar/customers.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'List all invoices. Mercury GET /api/v1/ar/invoices.',
	},
	'invoices.listAttachments': {
		riskLevel: 'read',
		description:
			'List invoice attachments. Mercury GET /api/v1/ar/invoices/{invoiceId}/attachments.',
	},
	'invoices.listPayments': {
		riskLevel: 'read',
		description:
			'List invoice payments. Mercury GET /api/v1/ar/invoices/{invoiceId}/payments.',
	},
	'invoices.downloadPdf': {
		riskLevel: 'read',
		description:
			'Download invoice PDF. Mercury GET /api/v1/ar/invoices/{invoiceId}/pdf.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'List all products. Mercury GET /api/v1/ar/products.',
	},
	'autoTransferRules.list': {
		riskLevel: 'read',
		description:
			'Get all auto-transfer rules. Mercury GET /api/v1/auto-transfer-rules.',
	},
	'books.createBills': {
		riskLevel: 'write',
		description:
			'Create a bill (accounts payable). Mercury POST /api/v1/books/bills.',
	},
	'books.createCloses': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Close the books. Mercury POST /api/v1/books/closes.',
	},
	'books.createInvoices': {
		riskLevel: 'write',
		description:
			'Create an invoice (accounts receivable). Mercury POST /api/v1/books/invoices.',
	},
	'books.createJournalEntries': {
		riskLevel: 'write',
		description:
			'Create multiple journal entries. Mercury POST /api/v1/books/journal-entries.',
	},
	'books.createLedgers': {
		riskLevel: 'write',
		description:
			'Create ledgers (general ledger accounts). Mercury POST /api/v1/books/ledgers.',
	},
	'books.createLineEntryPaymentApplications': {
		riskLevel: 'write',
		description:
			'Match a transaction to bills or invoices. Mercury POST /api/v1/books/line-entry/{lineEntryId}/payment-applications.',
	},
	'books.createPayrollRunsPayments': {
		riskLevel: 'write',
		description:
			'Match a payment to payroll runs. Mercury POST /api/v1/books/payroll-runs/payments.',
	},
	'books.createRules': {
		riskLevel: 'write',
		description:
			'Create a categorization rule. Mercury POST /api/v1/books/rules.',
	},
	'books.createTransactionsCategorize': {
		riskLevel: 'write',
		description:
			'Categorize or split transactions. Mercury POST /api/v1/books/transactions/categorize.',
	},
	'books.deleteManyJournalEntries': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete multiple journal entries. Mercury DELETE /api/v1/books/journal-entries.',
	},
	'books.deleteManyLedgers': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete ledgers (general ledger accounts). Mercury DELETE /api/v1/books/ledgers.',
	},
	'books.deleteManyLineEntryPaymentApplications': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unmatch a transaction from its bills, invoices, or payroll runs. Mercury DELETE /api/v1/books/line-entry/{lineEntryId}/payment-applications.',
	},
	'books.deleteRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a categorization rule. Mercury DELETE /api/v1/books/rule/{ruleId}.',
	},
	'books.getBill': {
		riskLevel: 'read',
		description:
			'Retrieve a bill (accounts payable). Mercury GET /api/v1/books/bill/{billId}.',
	},
	'books.getInvoice': {
		riskLevel: 'read',
		description:
			'Retrieve an invoice (accounts receivable). Mercury GET /api/v1/books/invoice/{invoiceId}.',
	},
	'books.getJournalEntry': {
		riskLevel: 'read',
		description:
			'Retrieve a journal entry. Mercury GET /api/v1/books/journal-entry/{journalEntryId}.',
	},
	'books.getLedger': {
		riskLevel: 'read',
		description:
			'Retrieve a ledger (general ledger account). Mercury GET /api/v1/books/ledger/{ledgerId}.',
	},
	'books.getPayrollRun': {
		riskLevel: 'read',
		description:
			'Retrieve a payroll run. Mercury GET /api/v1/books/payroll-run/{payrollRunId}.',
	},
	'books.getTransaction': {
		riskLevel: 'read',
		description:
			'Retrieve a transaction. Mercury GET /api/v1/books/transaction/{transactionId}.',
	},
	'books.listBills': {
		riskLevel: 'read',
		description:
			'List bills (accounts payable). Mercury GET /api/v1/books/bills.',
	},
	'books.listCloses': {
		riskLevel: 'read',
		description: 'List close dates. Mercury GET /api/v1/books/closes.',
	},
	'books.listInstances': {
		riskLevel: 'read',
		description:
			'List the Books instances you can act on. Mercury GET /api/v1/books/instances.',
	},
	'books.listIntegrations': {
		riskLevel: 'read',
		description: 'List integrations. Mercury GET /api/v1/books/integrations.',
	},
	'books.listInvoices': {
		riskLevel: 'read',
		description:
			'List invoices (accounts receivable). Mercury GET /api/v1/books/invoices.',
	},
	'books.listJournalEntries': {
		riskLevel: 'read',
		description:
			'List journal entries. Mercury GET /api/v1/books/journal-entries.',
	},
	'books.listLedgerBalances': {
		riskLevel: 'read',
		description:
			'Retrieve ledger balances over a date range. Mercury GET /api/v1/books/ledger-balances.',
	},
	'books.listLedgers': {
		riskLevel: 'read',
		description:
			'List the live chart of accounts. Mercury GET /api/v1/books/ledgers.',
	},
	'books.listLineEntries': {
		riskLevel: 'read',
		description:
			'List line entries (general ledger activity) across ledgers. Mercury GET /api/v1/books/line-entries.',
	},
	'books.listPayrollRuns': {
		riskLevel: 'read',
		description: 'List payroll runs. Mercury GET /api/v1/books/payroll-runs.',
	},
	'books.listReportsBalanceSheet': {
		riskLevel: 'read',
		description:
			'Retrieve a balance sheet. Mercury GET /api/v1/books/reports/balance-sheet.',
	},
	'books.listReportsCashFlow': {
		riskLevel: 'read',
		description:
			'Retrieve a cash flow report. Mercury GET /api/v1/books/reports/cash-flow.',
	},
	'books.listReportsProfitAndLoss': {
		riskLevel: 'read',
		description:
			'Retrieve a profit and loss statement. Mercury GET /api/v1/books/reports/profit-and-loss.',
	},
	'books.listRules': {
		riskLevel: 'read',
		description: 'List categorization rules. Mercury GET /api/v1/books/rules.',
	},
	'books.listSourceAccounts': {
		riskLevel: 'read',
		description:
			'List source accounts (bank, card, and other transaction feeds). Mercury GET /api/v1/books/source-accounts.',
	},
	'books.listTagGroups': {
		riskLevel: 'read',
		description: 'List tag groups. Mercury GET /api/v1/books/tag-groups.',
	},
	'books.listTags': {
		riskLevel: 'read',
		description: 'List tags. Mercury GET /api/v1/books/tags.',
	},
	'books.listTransactions': {
		riskLevel: 'read',
		description:
			"List a source account's transactions. Mercury GET /api/v1/books/transactions.",
	},
	'books.listVendors': {
		riskLevel: 'read',
		description:
			'List vendors with their IDs. Mercury GET /api/v1/books/vendors.',
	},
	'books.updateBill': {
		riskLevel: 'destructive',
		description:
			'Edit a bill (accounts payable). Mercury PATCH /api/v1/books/bill/{billId}.',
	},
	'books.updateInvoice': {
		riskLevel: 'destructive',
		description:
			'Edit an invoice (accounts receivable). Mercury PATCH /api/v1/books/invoice/{invoiceId}.',
	},
	'books.updateJournalEntries': {
		riskLevel: 'destructive',
		description:
			'Update multiple journal entries. Mercury PUT /api/v1/books/journal-entries.',
	},
	'books.updateLedgers': {
		riskLevel: 'write',
		description:
			'Update ledgers (general ledger accounts). Mercury PUT /api/v1/books/ledgers.',
	},
	'books.updateLedgersOpeningBalances': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Set or clear ledger opening balances. Mercury PUT /api/v1/books/ledgers/opening-balances.',
	},
	'budgets.archive': {
		riskLevel: 'write',
		description:
			'Archive a budget. Mercury POST /api/v1/spend/budgets/{budgetId}/archive.',
	},
	'budgets.assignTransaction': {
		riskLevel: 'write',
		description:
			'Assign a transaction to a budget. Mercury POST /api/v1/spend/budgets/{budgetId}/assign-transaction.',
	},
	'budgets.create': {
		riskLevel: 'write',
		description: 'Create a budget. Mercury POST /api/v1/spend/budgets.',
	},
	'budgets.update': {
		riskLevel: 'write',
		description:
			'Update a budget. Mercury POST /api/v1/spend/budgets/{budgetId}.',
	},
	'cards.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a card. Mercury POST /api/v1/cards/{cardId}/cancel.',
	},
	'cards.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a card. Mercury POST /api/v1/cards.',
	},
	'cards.freeze': {
		riskLevel: 'write',
		description: 'Freeze a card. Mercury POST /api/v1/cards/{cardId}/freeze.',
	},
	'cards.get': {
		riskLevel: 'read',
		description: 'Get a card. Mercury GET /api/v1/cards/{cardId}.',
	},
	'cards.list': {
		riskLevel: 'read',
		description: 'List cards. Mercury GET /api/v1/cards.',
	},
	'cards.reveal': {
		riskLevel: 'destructive',
		description:
			'Reveal card details. Mercury GET /api/v1/cards/{cardId}/reveal.',
	},
	'cards.unfreeze': {
		riskLevel: 'write',
		description:
			'Unfreeze a card. Mercury POST /api/v1/cards/{cardId}/unfreeze.',
	},
	'cards.update': {
		riskLevel: 'write',
		description: 'Update a card. Mercury POST /api/v1/cards/{cardId}.',
	},
	'categories.create': {
		riskLevel: 'write',
		description: 'Create a new category. Mercury POST /api/v1/categories.',
	},
	'categories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a category. Mercury DELETE /api/v1/categories/{expenseCategoryId}.',
	},
	'categories.list': {
		riskLevel: 'read',
		description: 'List all categories. Mercury GET /api/v1/categories.',
	},
	'categories.update': {
		riskLevel: 'write',
		description:
			'Edit a category. Mercury POST /api/v1/categories/{expenseCategoryId}.',
	},
	'credit.list': {
		riskLevel: 'read',
		description: 'List all credit accounts. Mercury GET /api/v1/credit.',
	},
	'credit.listStatements': {
		riskLevel: 'read',
		description:
			'Get credit account statements. Mercury GET /api/v1/credit/{accountId}/statements.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create a customer. Mercury POST /api/v1/ar/customers.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer. Mercury DELETE /api/v1/ar/customers/{customerId}.',
	},
	'customers.update': {
		riskLevel: 'destructive',
		description:
			'Update a customer. Mercury POST /api/v1/ar/customers/{customerId}.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get event by ID. Mercury GET /api/v1/events/{eventId}.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'Get all events. Mercury GET /api/v1/events.',
	},
	'invoices.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel an invoice. Mercury POST /api/v1/ar/invoices/{invoiceId}/cancel.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create an invoice. Mercury POST /api/v1/ar/invoices.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description:
			'Update an invoice. Mercury POST /api/v1/ar/invoices/{invoiceId}.',
	},
	'merchants.list': {
		riskLevel: 'read',
		description: 'List merchants. Mercury GET /api/v1/merchants.',
	},
	'organization.get': {
		riskLevel: 'read',
		description:
			'Get organization information. Mercury GET /api/v1/organization.',
	},
	'paymentRequests.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Request to send money. Mercury POST /api/v1/account/{accountId}/request-send-money.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'Create a product. Mercury POST /api/v1/ar/products.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a product. Mercury DELETE /api/v1/ar/products/{productId}.',
	},
	'recipients.get': {
		riskLevel: 'read',
		description:
			'Get recipient by ID. Mercury GET /api/v1/recipient/{recipientId}.',
	},
	'recipientInvites.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a recipient invite. Mercury POST /api/v1/recipients/invites.',
	},
	'recipientInvites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a recipient invite. Mercury DELETE /api/v1/recipients/invites/{inviteId}.',
	},
	'recipients.create': {
		riskLevel: 'write',
		description: 'Add a new recipient. Mercury POST /api/v1/recipients.',
	},
	'recipients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a recipient. Mercury DELETE /api/v1/recipient/{recipientId}.',
	},
	'recipientInvites.get': {
		riskLevel: 'read',
		description:
			'Get recipient invite by ID. Mercury GET /api/v1/recipients/invites/{inviteId}.',
	},
	'recipients.list': {
		riskLevel: 'read',
		description: 'Get all recipients. Mercury GET /api/v1/recipients.',
	},
	'recipients.listAttachments': {
		riskLevel: 'read',
		description:
			'List all recipient attachments. Mercury GET /api/v1/recipients/attachments.',
	},
	'recipientInvites.list': {
		riskLevel: 'read',
		description:
			'List recipient invites. Mercury GET /api/v1/recipients/invites.',
	},
	'recipients.update': {
		riskLevel: 'destructive',
		description:
			'Edit information about a specific recipient. Mercury POST /api/v1/recipient/{recipientId}.',
	},
	'recipients.uploadAttachment': {
		riskLevel: 'write',
		description:
			'Upload a recipient attachment. Mercury POST /api/v1/recipient/{recipientId}/attachments.',
	},
	'reimbursements.approve': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Approve a reimbursement. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/approve.',
	},
	'reimbursements.cancel': {
		riskLevel: 'write',
		description:
			'Cancel a reimbursement. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/cancel.',
	},
	'reimbursements.create': {
		riskLevel: 'write',
		description:
			'Create a reimbursement. Mercury POST /api/v1/spend/reimbursements.',
	},
	'reimbursements.deny': {
		riskLevel: 'write',
		description:
			'Deny a reimbursement. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/deny.',
	},
	'reimbursements.markPaid': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Mark a reimbursement as paid outside Mercury. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/mark-paid.',
	},
	'reimbursements.unmarkPaid': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unmark a reimbursement as paid outside Mercury. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/unmark-paid.',
	},
	'reimbursements.update': {
		riskLevel: 'write',
		description:
			'Update a reimbursement. Mercury PUT /api/v1/spend/reimbursements/{reimbursementId}.',
	},
	'paymentRequests.get': {
		riskLevel: 'read',
		description:
			'Get send money approval request by ID. Mercury GET /api/v1/request-send-money/{requestId}.',
	},
	'paymentRequests.list': {
		riskLevel: 'read',
		description:
			'List send money approval requests. Mercury GET /api/v1/request-send-money.',
	},
	'transferRequests.get': {
		riskLevel: 'read',
		description:
			'Get transfer approval request by ID. Mercury GET /api/v1/request-transfer/{requestId}.',
	},
	'transferRequests.list': {
		riskLevel: 'read',
		description:
			'List transfer approval requests. Mercury GET /api/v1/request-transfer.',
	},
	'safes.get': {
		riskLevel: 'read',
		description: 'Get SAFE by ID. Mercury GET /api/v1/safes/{safeRequestId}.',
	},
	'safes.list': {
		riskLevel: 'read',
		description: 'Get all SAFEs. Mercury GET /api/v1/safes.',
	},
	'safes.downloadDocument': {
		riskLevel: 'read',
		description:
			'Download SAFE document. Mercury GET /api/v1/safes/{safeRequestId}/document.',
	},
	'receipts.create': {
		riskLevel: 'write',
		description:
			'Request a receipt upload URL. Mercury POST /api/v1/spend/receipts.',
	},
	'receipts.match': {
		riskLevel: 'write',
		description:
			'Match a receipt. Mercury POST /api/v1/spend/receipts/{receiptId}/match.',
	},
	'budgets.get': {
		riskLevel: 'read',
		description: 'Get a budget. Mercury GET /api/v1/spend/budgets/{budgetId}.',
	},
	'receipts.get': {
		riskLevel: 'read',
		description:
			'Get a receipt. Mercury GET /api/v1/spend/receipts/{receiptId}.',
	},
	'reimbursements.get': {
		riskLevel: 'read',
		description:
			'Get a reimbursement. Mercury GET /api/v1/spend/reimbursements/{reimbursementId}.',
	},
	'budgets.list': {
		riskLevel: 'read',
		description: 'List budgets. Mercury GET /api/v1/spend/budgets.',
	},
	'budgets.listExpenditures': {
		riskLevel: 'read',
		description:
			"List a budget's expenditures. Mercury GET /api/v1/spend/budgets/{budgetId}/expenditures.",
	},
	'budgets.listMembers': {
		riskLevel: 'read',
		description:
			"List a budget's members. Mercury GET /api/v1/spend/budgets/{budgetId}/members.",
	},
	'receipts.list': {
		riskLevel: 'read',
		description: 'List receipts. Mercury GET /api/v1/spend/receipts.',
	},
	'reimbursements.list': {
		riskLevel: 'read',
		description:
			'List reimbursements. Mercury GET /api/v1/spend/reimbursements.',
	},
	'statements.downloadPdf': {
		riskLevel: 'read',
		description:
			'Download account statement PDF. Mercury GET /api/v1/statements/{statementId}/pdf.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get an active task. Mercury GET /api/v1/tasks/{taskId}.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List tasks. Mercury GET /api/v1/tasks.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Get a transaction by ID. Mercury GET /api/v1/transaction/{transactionId}.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description: 'List all transactions. Mercury GET /api/v1/transactions.',
	},
	'transactions.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send money to a recipient. Mercury POST /api/v1/account/{accountId}/transactions.',
	},
	'transactions.update': {
		riskLevel: 'write',
		description:
			'Update transaction metadata. Mercury PATCH /api/v1/transaction/{transactionId}.',
	},
	'transactions.uploadAttachment': {
		riskLevel: 'write',
		description:
			'Upload a transaction attachment. Mercury POST /api/v1/transaction/{transactionId}/attachments.',
	},
	'transferRequests.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Request to transfer money. Mercury POST /api/v1/request-transfer.',
	},
	'transfers.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create an internal transfer. Mercury POST /api/v1/transfer.',
	},
	'treasury.list': {
		riskLevel: 'read',
		description: 'Get all treasury accounts. Mercury GET /api/v1/treasury.',
	},
	'treasury.listStatements': {
		riskLevel: 'read',
		description:
			'Get treasury account statements. Mercury GET /api/v1/treasury/{treasuryId}/statements.',
	},
	'treasury.listTransactions': {
		riskLevel: 'read',
		description:
			'Get treasury transactions. Mercury GET /api/v1/treasury/{treasuryId}/transactions.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get user by ID. Mercury GET /api/v1/users/{userId}.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Get all users. Mercury GET /api/v1/users.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Create a new webhook endpoint. Mercury POST /api/v1/webhooks.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook endpoint. Mercury DELETE /api/v1/webhooks/{webhookEndpointId}.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get webhook endpoint by ID. Mercury GET /api/v1/webhooks/{webhookEndpointId}.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Get webhook endpoints. Mercury GET /api/v1/webhooks.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			'Update an existing webhook endpoint. Mercury POST /api/v1/webhooks/{webhookEndpointId}.',
	},
	'webhooks.verify': {
		riskLevel: 'write',
		description:
			'Verify a webhook endpoint. Mercury POST /api/v1/webhooks/{webhookEndpointId}/verify.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof mercuryEndpointsNested>;
