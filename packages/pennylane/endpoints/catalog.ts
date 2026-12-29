// Generated with endpoints/operation-types.ts from Pennylane's OpenAPI spec:
// one entry per operation in pennylane-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pennylaneSchemaEntry } from './openapi-schema';
import { createPennylaneOperation as op } from './operations';

export const pennylaneEndpointsNested = {
	bankAccounts: {
		create: op('bankAccounts.create'),
		get: op('bankAccounts.get'),
		list: op('bankAccounts.list'),
	},
	company: {
		get: op('company.get'),
	},
	customerInvoices: {
		create: op('customerInvoices.create'),
		createComments: op('customerInvoices.createComments'),
		createMatchedTransactions: op('customerInvoices.createMatchedTransactions'),
		delete: op('customerInvoices.delete'),
		deleteMatchedTransactions: op('customerInvoices.deleteMatchedTransactions'),
		finalize: op('customerInvoices.finalize'),
		get: op('customerInvoices.get'),
		list: op('customerInvoices.list'),
		listAppendices: op('customerInvoices.listAppendices'),
		listCategories: op('customerInvoices.listCategories'),
		listComments: op('customerInvoices.listComments'),
		listCustomHeaderFields: op('customerInvoices.listCustomHeaderFields'),
		listInstallments: op('customerInvoices.listInstallments'),
		listInvoiceLineSections: op('customerInvoices.listInvoiceLineSections'),
		listInvoiceLines: op('customerInvoices.listInvoiceLines'),
		listMatchedTransactions: op('customerInvoices.listMatchedTransactions'),
		listPayments: op('customerInvoices.listPayments'),
		updateCategories: op('customerInvoices.updateCategories'),
	},
	customers: {
		create: op('customers.create'),
		createContacts: op('customers.createContacts'),
		deleteContacts: op('customers.deleteContacts'),
		get: op('customers.get'),
		getContacts: op('customers.getContacts'),
		list: op('customers.list'),
		listCategories: op('customers.listCategories'),
		listContacts: op('customers.listContacts'),
		listElectronicBillingAddresses: op(
			'customers.listElectronicBillingAddresses',
		),
		update: op('customers.update'),
		updateCategories: op('customers.updateCategories'),
		updateContacts: op('customers.updateContacts'),
	},
	journals: {
		create: op('journals.create'),
		get: op('journals.get'),
		list: op('journals.list'),
	},
	ledgerAccounts: {
		create: op('ledgerAccounts.create'),
		get: op('ledgerAccounts.get'),
		list: op('ledgerAccounts.list'),
	},
	ledgerEntries: {
		create: op('ledgerEntries.create'),
		get: op('ledgerEntries.get'),
		list: op('ledgerEntries.list'),
		listDmsFiles: op('ledgerEntries.listDmsFiles'),
		listLedgerEntryLines: op('ledgerEntries.listLedgerEntryLines'),
		update: op('ledgerEntries.update'),
	},
	ledgerEntryLines: {
		createLettering: op('ledgerEntryLines.createLettering'),
		deleteLettering: op('ledgerEntryLines.deleteLettering'),
		get: op('ledgerEntryLines.get'),
		list: op('ledgerEntryLines.list'),
		listCategories: op('ledgerEntryLines.listCategories'),
		listLetteredLedgerEntryLines: op(
			'ledgerEntryLines.listLetteredLedgerEntryLines',
		),
		updateCategories: op('ledgerEntryLines.updateCategories'),
	},
	products: {
		create: op('products.create'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
	},
	quotes: {
		create: op('quotes.create'),
		get: op('quotes.get'),
		listAppendices: op('quotes.listAppendices'),
		listInvoiceLineSections: op('quotes.listInvoiceLineSections'),
		listInvoiceLines: op('quotes.listInvoiceLines'),
	},
	supplierInvoices: {
		createLinkedPurchaseRequests: op(
			'supplierInvoices.createLinkedPurchaseRequests',
		),
		createMatchedTransactions: op('supplierInvoices.createMatchedTransactions'),
		deleteMatchedTransactions: op('supplierInvoices.deleteMatchedTransactions'),
		get: op('supplierInvoices.get'),
		list: op('supplierInvoices.list'),
		listCategories: op('supplierInvoices.listCategories'),
		listInvoiceLines: op('supplierInvoices.listInvoiceLines'),
		listMatchedTransactions: op('supplierInvoices.listMatchedTransactions'),
		listPayments: op('supplierInvoices.listPayments'),
		update: op('supplierInvoices.update'),
		updateCategories: op('supplierInvoices.updateCategories'),
		updateEInvoiceStatus: op('supplierInvoices.updateEInvoiceStatus'),
	},
	suppliers: {
		create: op('suppliers.create'),
		get: op('suppliers.get'),
		list: op('suppliers.list'),
		listCategories: op('suppliers.listCategories'),
		update: op('suppliers.update'),
		updateCategories: op('suppliers.updateCategories'),
	},
	transactions: {
		create: op('transactions.create'),
		get: op('transactions.get'),
		list: op('transactions.list'),
		listCategories: op('transactions.listCategories'),
		listMatchedInvoices: op('transactions.listMatchedInvoices'),
		updateCategories: op('transactions.updateCategories'),
	},
	webhookSubscriptions: {
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const pennylaneEndpointSchemas = {
	'bankAccounts.create': pennylaneSchemaEntry('bankAccounts.create'),
	'bankAccounts.get': pennylaneSchemaEntry('bankAccounts.get'),
	'bankAccounts.list': pennylaneSchemaEntry('bankAccounts.list'),
	'company.get': pennylaneSchemaEntry('company.get'),
	'customerInvoices.create': pennylaneSchemaEntry('customerInvoices.create'),
	'customerInvoices.createComments': pennylaneSchemaEntry(
		'customerInvoices.createComments',
	),
	'customerInvoices.createMatchedTransactions': pennylaneSchemaEntry(
		'customerInvoices.createMatchedTransactions',
	),
	'customerInvoices.delete': pennylaneSchemaEntry('customerInvoices.delete'),
	'customerInvoices.deleteMatchedTransactions': pennylaneSchemaEntry(
		'customerInvoices.deleteMatchedTransactions',
	),
	'customerInvoices.finalize': pennylaneSchemaEntry(
		'customerInvoices.finalize',
	),
	'customerInvoices.get': pennylaneSchemaEntry('customerInvoices.get'),
	'customerInvoices.list': pennylaneSchemaEntry('customerInvoices.list'),
	'customerInvoices.listAppendices': pennylaneSchemaEntry(
		'customerInvoices.listAppendices',
	),
	'customerInvoices.listCategories': pennylaneSchemaEntry(
		'customerInvoices.listCategories',
	),
	'customerInvoices.listComments': pennylaneSchemaEntry(
		'customerInvoices.listComments',
	),
	'customerInvoices.listCustomHeaderFields': pennylaneSchemaEntry(
		'customerInvoices.listCustomHeaderFields',
	),
	'customerInvoices.listInstallments': pennylaneSchemaEntry(
		'customerInvoices.listInstallments',
	),
	'customerInvoices.listInvoiceLineSections': pennylaneSchemaEntry(
		'customerInvoices.listInvoiceLineSections',
	),
	'customerInvoices.listInvoiceLines': pennylaneSchemaEntry(
		'customerInvoices.listInvoiceLines',
	),
	'customerInvoices.listMatchedTransactions': pennylaneSchemaEntry(
		'customerInvoices.listMatchedTransactions',
	),
	'customerInvoices.listPayments': pennylaneSchemaEntry(
		'customerInvoices.listPayments',
	),
	'customerInvoices.updateCategories': pennylaneSchemaEntry(
		'customerInvoices.updateCategories',
	),
	'customers.create': pennylaneSchemaEntry('customers.create'),
	'customers.createContacts': pennylaneSchemaEntry('customers.createContacts'),
	'customers.deleteContacts': pennylaneSchemaEntry('customers.deleteContacts'),
	'customers.get': pennylaneSchemaEntry('customers.get'),
	'customers.getContacts': pennylaneSchemaEntry('customers.getContacts'),
	'customers.list': pennylaneSchemaEntry('customers.list'),
	'customers.listCategories': pennylaneSchemaEntry('customers.listCategories'),
	'customers.listContacts': pennylaneSchemaEntry('customers.listContacts'),
	'customers.listElectronicBillingAddresses': pennylaneSchemaEntry(
		'customers.listElectronicBillingAddresses',
	),
	'customers.update': pennylaneSchemaEntry('customers.update'),
	'customers.updateCategories': pennylaneSchemaEntry(
		'customers.updateCategories',
	),
	'customers.updateContacts': pennylaneSchemaEntry('customers.updateContacts'),
	'journals.create': pennylaneSchemaEntry('journals.create'),
	'journals.get': pennylaneSchemaEntry('journals.get'),
	'journals.list': pennylaneSchemaEntry('journals.list'),
	'ledgerAccounts.create': pennylaneSchemaEntry('ledgerAccounts.create'),
	'ledgerAccounts.get': pennylaneSchemaEntry('ledgerAccounts.get'),
	'ledgerAccounts.list': pennylaneSchemaEntry('ledgerAccounts.list'),
	'ledgerEntries.create': pennylaneSchemaEntry('ledgerEntries.create'),
	'ledgerEntries.get': pennylaneSchemaEntry('ledgerEntries.get'),
	'ledgerEntries.list': pennylaneSchemaEntry('ledgerEntries.list'),
	'ledgerEntries.listDmsFiles': pennylaneSchemaEntry(
		'ledgerEntries.listDmsFiles',
	),
	'ledgerEntries.listLedgerEntryLines': pennylaneSchemaEntry(
		'ledgerEntries.listLedgerEntryLines',
	),
	'ledgerEntries.update': pennylaneSchemaEntry('ledgerEntries.update'),
	'ledgerEntryLines.createLettering': pennylaneSchemaEntry(
		'ledgerEntryLines.createLettering',
	),
	'ledgerEntryLines.deleteLettering': pennylaneSchemaEntry(
		'ledgerEntryLines.deleteLettering',
	),
	'ledgerEntryLines.get': pennylaneSchemaEntry('ledgerEntryLines.get'),
	'ledgerEntryLines.list': pennylaneSchemaEntry('ledgerEntryLines.list'),
	'ledgerEntryLines.listCategories': pennylaneSchemaEntry(
		'ledgerEntryLines.listCategories',
	),
	'ledgerEntryLines.listLetteredLedgerEntryLines': pennylaneSchemaEntry(
		'ledgerEntryLines.listLetteredLedgerEntryLines',
	),
	'ledgerEntryLines.updateCategories': pennylaneSchemaEntry(
		'ledgerEntryLines.updateCategories',
	),
	'products.create': pennylaneSchemaEntry('products.create'),
	'products.get': pennylaneSchemaEntry('products.get'),
	'products.list': pennylaneSchemaEntry('products.list'),
	'products.update': pennylaneSchemaEntry('products.update'),
	'quotes.create': pennylaneSchemaEntry('quotes.create'),
	'quotes.get': pennylaneSchemaEntry('quotes.get'),
	'quotes.listAppendices': pennylaneSchemaEntry('quotes.listAppendices'),
	'quotes.listInvoiceLineSections': pennylaneSchemaEntry(
		'quotes.listInvoiceLineSections',
	),
	'quotes.listInvoiceLines': pennylaneSchemaEntry('quotes.listInvoiceLines'),
	'supplierInvoices.createLinkedPurchaseRequests': pennylaneSchemaEntry(
		'supplierInvoices.createLinkedPurchaseRequests',
	),
	'supplierInvoices.createMatchedTransactions': pennylaneSchemaEntry(
		'supplierInvoices.createMatchedTransactions',
	),
	'supplierInvoices.deleteMatchedTransactions': pennylaneSchemaEntry(
		'supplierInvoices.deleteMatchedTransactions',
	),
	'supplierInvoices.get': pennylaneSchemaEntry('supplierInvoices.get'),
	'supplierInvoices.list': pennylaneSchemaEntry('supplierInvoices.list'),
	'supplierInvoices.listCategories': pennylaneSchemaEntry(
		'supplierInvoices.listCategories',
	),
	'supplierInvoices.listInvoiceLines': pennylaneSchemaEntry(
		'supplierInvoices.listInvoiceLines',
	),
	'supplierInvoices.listMatchedTransactions': pennylaneSchemaEntry(
		'supplierInvoices.listMatchedTransactions',
	),
	'supplierInvoices.listPayments': pennylaneSchemaEntry(
		'supplierInvoices.listPayments',
	),
	'supplierInvoices.update': pennylaneSchemaEntry('supplierInvoices.update'),
	'supplierInvoices.updateCategories': pennylaneSchemaEntry(
		'supplierInvoices.updateCategories',
	),
	'supplierInvoices.updateEInvoiceStatus': pennylaneSchemaEntry(
		'supplierInvoices.updateEInvoiceStatus',
	),
	'suppliers.create': pennylaneSchemaEntry('suppliers.create'),
	'suppliers.get': pennylaneSchemaEntry('suppliers.get'),
	'suppliers.list': pennylaneSchemaEntry('suppliers.list'),
	'suppliers.listCategories': pennylaneSchemaEntry('suppliers.listCategories'),
	'suppliers.update': pennylaneSchemaEntry('suppliers.update'),
	'suppliers.updateCategories': pennylaneSchemaEntry(
		'suppliers.updateCategories',
	),
	'transactions.create': pennylaneSchemaEntry('transactions.create'),
	'transactions.get': pennylaneSchemaEntry('transactions.get'),
	'transactions.list': pennylaneSchemaEntry('transactions.list'),
	'transactions.listCategories': pennylaneSchemaEntry(
		'transactions.listCategories',
	),
	'transactions.listMatchedInvoices': pennylaneSchemaEntry(
		'transactions.listMatchedInvoices',
	),
	'transactions.updateCategories': pennylaneSchemaEntry(
		'transactions.updateCategories',
	),
	'webhookSubscriptions.delete': pennylaneSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': pennylaneSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': pennylaneSchemaEntry(
		'webhookSubscriptions.list',
	),
	'webhookSubscriptions.update': pennylaneSchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof pennylaneEndpointsNested>;

export const pennylaneEndpointMeta = {
	'bankAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a bank account > ℹ️ > This endpoint requires the following scope: `bank_accounts:all`. This operation applies to the authorized Pennylane company.',
	},
	'bankAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a bank account > ℹ️ > This endpoint requires one of the following scopes: `bank_accounts:all`, `bank_accounts:readonly`. Use the Pennylane resource identifier.',
	},
	'bankAccounts.list': {
		riskLevel: 'read',
		description:
			'List bank_accounts > ℹ️ > This endpoint requires one of the following scopes: `bank_accounts:all`, `bank_accounts:readonly`. This operation applies to the authorized Pennylane company.',
	},
	'company.get': {
		riskLevel: 'read',
		description:
			'This endpoint returns information about the company and the user associated to the token.',
	},
	'customerInvoices.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to create a draft or finalized customer invoice or credit note.',
	},
	'customerInvoices.createComments': {
		riskLevel: 'destructive',
		description:
			'Add a comment to a customer invoice. The comment appears in the Comments section of the invoice in Pennylane, authored by the user who granted the access token. Access tokens that are not issued to a user are rejected with a 403. The content is stored as plain text. Mentions and rich text are not supported. A content made only of Unicode whitespace, such as no-break spaces, is rejected with a 422. This request is not idempotent: each call adds a new comment, so retrying after a timeout can create a duplicate.',
	},
	'customerInvoices.createMatchedTransactions': {
		riskLevel: 'destructive',
		description:
			"This endpoint allows you to match a transaction to a customer invoice. It is not applicable for draft invoices. You can match one transaction with one customer invoice at a time. To match multiple transactions to a customer invoice, you need to call this endpoint multiple times. It's possible to match a transaction to multiple customer invoices too.",
	},
	'customerInvoices.delete': {
		riskLevel: 'destructive',
		description: 'Delete a draft customer invoice or draft credit note.',
	},
	'customerInvoices.deleteMatchedTransactions': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to unmatch a transaction to a customer invoice. It is not applicable for draft invoices.',
	},
	'customerInvoices.finalize': {
		riskLevel: 'destructive',
		description:
			'Convert the draft customer invoice or credit note into a finalized one. Once finalized, the resource can no longer be edited. Finalizing requires an `invoice` numbering. `GET /api/external/v2/numberings` lists whether it is configured.',
	},
	'customerInvoices.get': {
		riskLevel: 'read',
		description: 'Retrieve a customer invoice or a credit note.',
	},
	'customerInvoices.list': {
		riskLevel: 'read',
		description: 'List customer invoices and credit notes.',
	},
	'customerInvoices.listAppendices': {
		riskLevel: 'read',
		description:
			'List appendices of a customer invoice > ℹ️ > This endpoint requires one of the following scopes: `customer_invoices:all`, `customer_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'customerInvoices.listCategories': {
		riskLevel: 'read',
		description:
			'List categories of a customer invoice > ℹ️ > This endpoint requires one of the following scopes: `customer_invoices:all`, `customer_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'customerInvoices.listComments': {
		riskLevel: 'read',
		description:
			'List the comments of a customer invoice, newest first. These are the comments shown in the Comments section of the invoice in Pennylane. Mentions of users are rendered as `@First name Last name`. Listing comments does not mark them as read.',
	},
	'customerInvoices.listCustomHeaderFields': {
		riskLevel: 'read',
		description:
			'List custom header fields for a customer invoice > ℹ️ > This endpoint requires one of the following scopes: `customer_invoices:all`, `customer_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'customerInvoices.listInstallments': {
		riskLevel: 'read',
		description:
			'List installments for a customer invoice > ℹ️ > This endpoint requires one of the following scopes: `customer_invoices:all`, `customer_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'customerInvoices.listInvoiceLineSections': {
		riskLevel: 'read',
		description:
			'List invoice line sections for a customer invoice > ℹ️ > This endpoint requires one of the following scopes: `customer_invoices:all`, `customer_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'customerInvoices.listInvoiceLines': {
		riskLevel: 'read',
		description:
			'List invoice lines for a customer invoice > ℹ️ > This endpoint requires one of the following scopes: `customer_invoices:all`, `customer_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'customerInvoices.listMatchedTransactions': {
		riskLevel: 'read',
		description:
			'List matched transactions for a customer invoice > ℹ️ > This endpoint requires one of the following scopes: `customer_invoices:all`, `customer_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'customerInvoices.listPayments': {
		riskLevel: 'read',
		description:
			'List payments for a customer invoice > ℹ️ > This endpoint requires one of the following scopes: `customer_invoices:all`, `customer_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'customerInvoices.updateCategories': {
		riskLevel: 'destructive',
		description:
			'This endpoint is not applicable for draft invoices. Update the categories of a customer invoice. You can pass categories that don\'t belong to the same category group. The sum of categories of a same group must equal `1`. In the following example, the two first categories belong to the same category group A, the sum of the weights is `1`. The third category belongs to a category group B, its weight is `1`. ``` [ { "id": 59, "weight": "0.5" }, // category group A { "id": 33, "weight": "0.5" }, // category group A { "id": 65, "weight": "1" } // category group B ] ```.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'This endpoint creates a customer. The customer type is determined by the `customer_type` field.',
	},
	'customers.createContacts': {
		riskLevel: 'destructive',
		description:
			'Create a contact of a customer. Contacts are a separate resource: creating one does not add its email address to the invoice recipients of the customer.',
	},
	'customers.deleteContacts': {
		riskLevel: 'destructive',
		description:
			'Delete a contact of a customer. Contacts are a separate resource: deleting one does not remove its email address from the invoice recipients of the customer.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'This endpoint returns a customer.',
	},
	'customers.getContacts': {
		riskLevel: 'read',
		description:
			'Retrieve a contact of a customer > ℹ️ > This endpoint requires one of the following scopes: `customers:all`, `customers:readonly`. Use the Pennylane resource identifier.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of both company and individual customers.',
	},
	'customers.listCategories': {
		riskLevel: 'read',
		description:
			'List categories of a customer > ℹ️ > This endpoint requires one of the following scopes: `customers:readonly`, `customers:all`. Use the Pennylane resource identifier.',
	},
	'customers.listContacts': {
		riskLevel: 'read',
		description:
			'List contacts of a customer > ℹ️ > This endpoint requires one of the following scopes: `customers:all`, `customers:readonly`. Use the Pennylane resource identifier.',
	},
	'customers.listElectronicBillingAddresses': {
		riskLevel: 'read',
		description:
			'List the electronic billing addresses that can be selected for a company customer.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			"This endpoint updates a customer. Only the fields provided in the request body are updated. The customer type can be changed by providing the `customer_type` field. Some fields are exclusive to one customer type. Sending a field that does not belong to the current customer type returns a 422. - Company-exclusive: `name`, `vat_number`, `reg_no` - Individual-exclusive: `first_name`, `last_name` When changing `customer_type`, some fields of the previous type are cleared automatically. See each field's description for details.",
	},
	'customers.updateCategories': {
		riskLevel: 'destructive',
		description:
			'Update the categories of a customer. You can pass categories that don\'t belong to the same category group. The sum of categories of a same group must equal `1`. In the following example, the two first categories belong to the same category group A, the sum of the weights is `1`. The third category belongs to a category group B, its weight is `1`. ``` [ { "id": 59, "weight": "0.5" }, // category group A { "id": 33, "weight": "0.5" }, // category group A { "id": 65, "weight": "1" } // category group B ] ```.',
	},
	'customers.updateContacts': {
		riskLevel: 'destructive',
		description:
			'Update a contact of a customer. Only the submitted fields are updated, the others are left unchanged. Contacts are a separate resource: updating one does not change the invoice recipients of the customer.',
	},
	'journals.create': {
		riskLevel: 'write',
		description:
			'Create a journal > ℹ️ > This endpoint requires the following scope: `journals:all`. This operation applies to the authorized Pennylane company.',
	},
	'journals.get': {
		riskLevel: 'read',
		description:
			'Retrieve a journal > ℹ️ > This endpoint requires one of the following scopes: `journals:readonly`, `journals:all`. Use the Pennylane resource identifier.',
	},
	'journals.list': {
		riskLevel: 'read',
		description:
			'List journals. By default, returns journals ordered by descending IDs.',
	},
	'ledgerAccounts.create': {
		riskLevel: 'write',
		description:
			'Create a ledger account > ℹ️ > This endpoint requires the following scope: `ledger_accounts:all`. This operation applies to the authorized Pennylane company.',
	},
	'ledgerAccounts.get': {
		riskLevel: 'read',
		description:
			'Get a ledger account > ℹ️ > This endpoint requires one of the following scopes: `ledger_accounts:readonly`, `ledger_accounts:all`. Use the Pennylane resource identifier.',
	},
	'ledgerAccounts.list': {
		riskLevel: 'read',
		description:
			'List Ledger Accounts > ℹ️ > This endpoint requires one of the following scopes: `ledger_accounts:readonly`, `ledger_accounts:all`. This operation applies to the authorized Pennylane company.',
	},
	'ledgerEntries.create': {
		riskLevel: 'destructive',
		description:
			'Create a ledger entry > ℹ️ > This endpoint requires the following scope: `ledger_entries:all`. This operation applies to the authorized Pennylane company.',
	},
	'ledgerEntries.get': {
		riskLevel: 'read',
		description:
			'Retrieve a ledger entry > ℹ️ > This endpoint requires one of the following scopes: `ledger_entries:readonly`, `ledger_entries:all`. Use the Pennylane resource identifier.',
	},
	'ledgerEntries.list': {
		riskLevel: 'read',
		description: 'Returns a list of ledger entries.',
	},
	'ledgerEntries.listDmsFiles': {
		riskLevel: 'read',
		description: 'List DMS files attached to a Ledger Entry.',
	},
	'ledgerEntries.listLedgerEntryLines': {
		riskLevel: 'read',
		description:
			'List ledger entry lines of a Ledger Entry > ℹ️ > This endpoint requires one of the following scopes: `ledger_entries:readonly`, `ledger_entries:all`. Use the Pennylane resource identifier.',
	},
	'ledgerEntries.update': {
		riskLevel: 'destructive',
		description:
			'Update a ledger entry > ℹ️ > This endpoint requires the following scope: `ledger_entries:all`. Use the Pennylane resource identifier.',
	},
	'ledgerEntryLines.createLettering': {
		riskLevel: 'destructive',
		description:
			'This endpoint lets you letter ledger entry lines together. All received entry lines will be lettered together. If a passed entry line is already lettered, then the lettering will be applied to its associated lettered entry lines as well.',
	},
	'ledgerEntryLines.deleteLettering': {
		riskLevel: 'destructive',
		description: 'This endpoint lets you unletter ledger entry lines.',
	},
	'ledgerEntryLines.get': {
		riskLevel: 'read',
		description:
			'Retrieve a ledger entry line. The request applies to the authorized Pennylane company.',
	},
	'ledgerEntryLines.list': {
		riskLevel: 'read',
		description:
			'List ledger entry lines > ℹ️ > This endpoint requires one of the following scopes: `ledger_entries:readonly`, `ledger_entries:all`. This operation applies to the authorized Pennylane company.',
	},
	'ledgerEntryLines.listCategories': {
		riskLevel: 'read',
		description:
			'List categories of a Ledger Entry line > ℹ️ > This endpoint requires one of the following scopes: `ledger_entries:readonly`, `ledger_entries:all`. Use the Pennylane resource identifier.',
	},
	'ledgerEntryLines.listLetteredLedgerEntryLines': {
		riskLevel: 'read',
		description:
			'List ledger entry lines lettered to a given ledger entry line > ℹ️ > This endpoint requires one of the following scopes: `ledger_entries:readonly`, `ledger_entries:all`. Use the Pennylane resource identifier.',
	},
	'ledgerEntryLines.updateCategories': {
		riskLevel: 'destructive',
		description:
			'This endpoint replaces already existing categories on the Ledger Entry line with new values. If an empty array of categories_ids is provided, it will remove all categories from the Ledger Entry line.',
	},
	'products.create': {
		riskLevel: 'write',
		description:
			'Create a product > ℹ️ > This endpoint requires the following scope: `products:all`. This operation applies to the authorized Pennylane company.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Retrieve a product > ℹ️ > This endpoint requires one of the following scopes: `products:all`, `products:readonly`. Use the Pennylane resource identifier.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'List products > ℹ️ > This endpoint requires one of the following scopes: `products:all`, `products:readonly`. This operation applies to the authorized Pennylane company.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Update a product > ℹ️ > This endpoint requires the following scope: `products:all`. Use the Pennylane resource identifier.',
	},
	'quotes.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to create a quote. Quote numbering must be configured for the created quote to receive a number. Creation otherwise succeeds without one. `GET /api/external/v2/numberings` lists whether a `quote` numbering is configured.',
	},
	'quotes.get': {
		riskLevel: 'read',
		description: 'This endpoint retrieves a quote.',
	},
	'quotes.listAppendices': {
		riskLevel: 'read',
		description:
			'List appendices of a quote > ℹ️ > This endpoint requires one of the following scopes: `quotes:all`, `quotes:readonly`. Use the Pennylane resource identifier.',
	},
	'quotes.listInvoiceLineSections': {
		riskLevel: 'read',
		description:
			'List invoice line sections for a quote > ℹ️ > This endpoint requires one of the following scopes: `quotes:all`, `quotes:readonly`. Use the Pennylane resource identifier.',
	},
	'quotes.listInvoiceLines': {
		riskLevel: 'read',
		description:
			'List invoice lines for a quote > ℹ️ > This endpoint requires one of the following scopes: `quotes:all`, `quotes:readonly`. Use the Pennylane resource identifier.',
	},
	'supplierInvoices.createLinkedPurchaseRequests': {
		riskLevel: 'destructive',
		description:
			"This endpoint allows you to link a purchase request to a supplier invoice. You can link one purchase request with one supplier invoice at a time. To link multiple purchase request to a supplier invoice, you need to call this endpoint multiple times. It's possible to link a purchase request to multiple supplier invoices too.",
	},
	'supplierInvoices.createMatchedTransactions': {
		riskLevel: 'destructive',
		description:
			"This endpoint allows you to match a transaction to a supplier invoice. You can match one transaction with one supplier invoice at a time. To match multiple transactions to a supplier invoice, you need to call this endpoint multiple times. It's possible to match a transaction to multiple supplier invoices too.",
	},
	'supplierInvoices.deleteMatchedTransactions': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to unmatch a transaction to a supplier invoice.',
	},
	'supplierInvoices.get': {
		riskLevel: 'read',
		description: 'This endpoint returns a supplier invoice.',
	},
	'supplierInvoices.list': {
		riskLevel: 'read',
		description: 'This endpoint returns a list of supplier invoices.',
	},
	'supplierInvoices.listCategories': {
		riskLevel: 'read',
		description:
			'List categories of a supplier invoice > ℹ️ > This endpoint requires one of the following scopes: `supplier_invoices:all`, `supplier_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'supplierInvoices.listInvoiceLines': {
		riskLevel: 'read',
		description:
			'List invoice lines for a supplier invoice > ℹ️ > This endpoint requires one of the following scopes: `supplier_invoices:all`, `supplier_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'supplierInvoices.listMatchedTransactions': {
		riskLevel: 'read',
		description:
			'List matched transactions for a supplier invoice > ℹ️ > This endpoint requires one of the following scopes: `supplier_invoices:all`, `supplier_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'supplierInvoices.listPayments': {
		riskLevel: 'read',
		description:
			'List payments for a supplier invoice > ℹ️ > This endpoint requires one of the following scopes: `supplier_invoices:all`, `supplier_invoices:readonly`. Use the Pennylane resource identifier.',
	},
	'supplierInvoices.update': {
		riskLevel: 'destructive',
		description: 'This endpoint allows you to update a supplier invoice.',
	},
	'supplierInvoices.updateCategories': {
		riskLevel: 'destructive',
		description:
			'Update the categories of a supplier invoice. You can pass categories that don\'t belong to the same category group. The sum of categories of a same group must equal `1`. In the following example, the two first categories belong to the same category group A, the sum of the weights is `1`. The third category belongs to a category group B, its weight is `1`. ``` [ { "id": 59, "weight": "0.5" }, // category group A { "id": 33, "weight": "0.5" }, // category group A { "id": 65, "weight": "1" } // category group B ] ```.',
	},
	'supplierInvoices.updateEInvoiceStatus': {
		riskLevel: 'destructive',
		description:
			'Applies an electronic invoicing lifecycle transition to a supplier invoice received via the PA. Invoices arrive with a `null` e-invoicing status, which means implicitly approved — no action is required to accept them. Allowed transitions: - Dispute (`status: "disputed"`): allowed when the current e-invoicing status is `null`, `approved`, or `waiting_for_validation`, the invoice is not archived, and it has no linked payments. Requires a `reason`. - Refuse (`status: "refused"`): allowed when the invoice is not archived and has no linked payments. Requires a `reason`. This is a terminal action — the invoice will be archived and cannot be disputed or refused again. - Undispute (`status: "approved"`): allowed only when the current e-invoicing status is `disputed`. Removes the dispute and restores the invoice to approved. No reason required. Returns 422 if the transition is not allowed given the current status (e.g. undisputing a non-disputed invoice, or disputing/refusing a collected invoice).',
	},
	'suppliers.create': {
		riskLevel: 'write',
		description: 'This endpoint returns the created supplier.',
	},
	'suppliers.get': {
		riskLevel: 'read',
		description: 'This endpoint returns a supplier.',
	},
	'suppliers.list': {
		riskLevel: 'read',
		description:
			'List suppliers > ℹ️ > This endpoint requires one of the following scopes: `suppliers:all`, `suppliers:readonly`. This operation applies to the authorized Pennylane company.',
	},
	'suppliers.listCategories': {
		riskLevel: 'read',
		description:
			'List categories of a supplier > ℹ️ > This endpoint requires one of the following scopes: `suppliers:readonly`, `suppliers:all`. Use the Pennylane resource identifier.',
	},
	'suppliers.update': {
		riskLevel: 'write',
		description: 'This endpoint returns the updated supplier.',
	},
	'suppliers.updateCategories': {
		riskLevel: 'destructive',
		description:
			'Update the categories of a supplier. You can pass categories that don\'t belong to the same category group. The sum of categories of a same group must equal `1`. In the following example, the two first categories belong to the same category group A, the sum of the weights is `1`. The third category belongs to a category group B, its weight is `1`. ``` [ { "id": 59, "weight": "0.5" }, // category group A { "id": 33, "weight": "0.5" }, // category group A { "id": 65, "weight": "1" } // category group B ] ```.',
	},
	'transactions.create': {
		riskLevel: 'destructive',
		description: 'Create a banking transaction.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a transaction. Only booked transactions that are not archived can be retrieved. A transaction that is not booked (for example a pending Pro Account card payment or transfer) or that is archived returns a `404`.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'List transactions. Only booked transactions that are not archived are returned. A transaction that is not booked (for example a pending Pro Account card payment or transfer) or that is archived is not returned.',
	},
	'transactions.listCategories': {
		riskLevel: 'read',
		description:
			'List categories of a bank transaction. Only booked transactions that are not archived are available. A transaction that is not booked (for example a pending Pro Account card payment or transfer) or that is archived returns a `404`.',
	},
	'transactions.listMatchedInvoices': {
		riskLevel: 'read',
		description:
			'List invoices matched to a bank transaction. Only booked transactions that are not archived are available. A transaction that is not booked (for example a pending Pro Account card payment or transfer) or that is archived returns a `404`.',
	},
	'transactions.updateCategories': {
		riskLevel: 'destructive',
		description:
			'Update the categories of a transaction. You can pass categories that don\'t belong to the same category group. The sum of categories of a same group must equal `1`. In the following example, the two first categories belong to the same category group A, the sum of the weights is `1`. The third category belongs to a category group B, its weight is `1`. ``` [ { "id": 59, "weight": "0.5" }, // category group A { "id": 33, "weight": "0.5" }, // category group A { "id": 65, "weight": "1" } // category group B ] ``` Only booked transactions that are not archived can be categorized. Categorizing a transaction that is not booked or that is archived returns a `422`.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to delete a webhook subscription by ID.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to retrieve a webhook subscription by ID. Note that the secret is not included in the response.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Returns all webhook subscriptions for the authenticated token, paginated. Note that the secret is not included in the response.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to update a webhook subscription by ID.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof pennylaneEndpointsNested
>;
