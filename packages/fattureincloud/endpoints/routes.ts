export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'user.get': {
		method: 'GET',
		path: '/user/info',
		query: [],
		riskLevel: 'read',
		description: 'Read the signed-in user.',
	},
	'user.listCompanies': {
		method: 'GET',
		path: '/user/companies',
		query: [],
		riskLevel: 'read',
		description:
			'List the companies the signed-in user can open. Every other operation needs a company_id from here.',
	},
	'company.get': {
		method: 'GET',
		path: '/c/{company_id}/company/info',
		query: [],
		riskLevel: 'read',
		description:
			'Read the plan, limits, functions and access level of a company.',
	},
	'company.getPlanUsage': {
		method: 'GET',
		path: '/c/{company_id}/company/plan_usage',
		query: ['category'],
		riskLevel: 'read',
		description:
			'Count how many clients, suppliers, products or documents a company has used from its plan limit.',
	},
	'company.getTaxProfile': {
		method: 'GET',
		path: '/c/{company_id}/settings/tax_profile',
		query: [],
		riskLevel: 'read',
		description:
			'Read the tax profile of a company: activity, regime and default VAT settings.',
	},
	'clients.list': {
		method: 'GET',
		path: '/c/{company_id}/entities/clients',
		query: ['fields', 'fieldset', 'sort', 'page', 'per_page', 'q'],
		riskLevel: 'read',
		description:
			'List clients. Filter with q, for example "name contains \'Rossi\'". Raise page up to last_page.',
	},
	'clients.get': {
		method: 'GET',
		path: '/c/{company_id}/entities/clients/{client_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one client with its tax, address and payment details.',
	},
	'clients.create': {
		method: 'POST',
		path: '/c/{company_id}/entities/clients',
		query: [],
		riskLevel: 'write',
		description: 'Add a client.',
	},
	'clients.update': {
		method: 'PUT',
		path: '/c/{company_id}/entities/clients/{client_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit a client. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'clients.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/entities/clients/{client_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a client.',
		empty: true,
	},
	'suppliers.list': {
		method: 'GET',
		path: '/c/{company_id}/entities/suppliers',
		query: ['fields', 'fieldset', 'sort', 'page', 'per_page', 'q'],
		riskLevel: 'read',
		description:
			'List suppliers. Filter with q, for example "name contains \'Rossi\'". Raise page up to last_page.',
	},
	'suppliers.get': {
		method: 'GET',
		path: '/c/{company_id}/entities/suppliers/{supplier_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one supplier with its tax, address and payment details.',
	},
	'suppliers.create': {
		method: 'POST',
		path: '/c/{company_id}/entities/suppliers',
		query: [],
		riskLevel: 'write',
		description: 'Add a supplier.',
	},
	'suppliers.update': {
		method: 'PUT',
		path: '/c/{company_id}/entities/suppliers/{supplier_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit a supplier. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'suppliers.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/entities/suppliers/{supplier_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a supplier.',
		empty: true,
	},
	'clients.getCreateInfo': {
		method: 'GET',
		path: '/c/{company_id}/entities/clients/info',
		query: [],
		riskLevel: 'read',
		description:
			'Read the lists and defaults you need before you add a client.',
	},
	'products.list': {
		method: 'GET',
		path: '/c/{company_id}/products',
		query: ['fields', 'fieldset', 'sort', 'page', 'per_page', 'q'],
		riskLevel: 'read',
		description:
			'List products. Filter with q, for example "code = \'A1\'". Raise page up to last_page.',
	},
	'products.get': {
		method: 'GET',
		path: '/c/{company_id}/products/{product_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one product with its prices, VAT type and stock.',
	},
	'products.create': {
		method: 'POST',
		path: '/c/{company_id}/products',
		query: [],
		riskLevel: 'write',
		description: 'Add a product.',
	},
	'products.update': {
		method: 'PUT',
		path: '/c/{company_id}/products/{product_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit a product. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'products.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/products/{product_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a product.',
		empty: true,
	},
	'issuedDocuments.list': {
		method: 'GET',
		path: '/c/{company_id}/issued_documents',
		query: [
			'type',
			'fields',
			'fieldset',
			'sort',
			'page',
			'per_page',
			'q',
			'inclusive',
		],
		riskLevel: 'read',
		description:
			'List documents of one type, such as invoices, quotes, orders or credit notes. Filter with q, for example "date > \'2026-01-01\'". Raise page up to last_page.',
	},
	'issuedDocuments.get': {
		method: 'GET',
		path: '/c/{company_id}/issued_documents/{document_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description:
			'Read one issued document. Set fieldset to detailed for items and payments.',
	},
	'issuedDocuments.create': {
		method: 'POST',
		path: '/c/{company_id}/issued_documents',
		query: [],
		riskLevel: 'write',
		description:
			'Create an invoice, quote, order, credit note or other document in the account. It is not emailed or sent to the tax authority. To turn a document into another and keep the original, or to join documents, pass the full reply of issuedDocuments.previewTransform or previewJoin. Without keep_copy the original can go, so that needs issuedDocuments.transform.',
	},
	'issuedDocuments.transform': {
		method: 'POST',
		path: '/c/{company_id}/issued_documents',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn a document into another without keeping a copy of the original, such as a quote into an invoice. Pass the full reply of issuedDocuments.previewTransform. Fatture in Cloud does not say whether the original goes to the bin or for good.',
	},
	'issuedDocuments.update': {
		method: 'PUT',
		path: '/c/{company_id}/issued_documents/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an issued document. The items and payments you send replace the saved ones. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'issuedDocuments.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/issued_documents/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move an issued document to the bin. bin.recoverIssuedDocument can bring it back.',
		empty: true,
	},
	'issuedDocuments.previewTotals': {
		method: 'POST',
		path: '/c/{company_id}/issued_documents/totals',
		query: [],
		riskLevel: 'read',
		description:
			'Work out the totals of a document you have not saved. Use it before issuedDocuments.create so the payments match.',
	},
	'issuedDocuments.previewUpdatedTotals': {
		method: 'POST',
		path: '/c/{company_id}/issued_documents/{document_id}/totals',
		query: [],
		riskLevel: 'read',
		description:
			'Work out the totals a saved document would have with your changes. Nothing is saved.',
	},
	'issuedDocuments.deleteAttachment': {
		method: 'DELETE',
		path: '/c/{company_id}/issued_documents/{document_id}/attachment',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete the file attached to an issued document.',
		empty: true,
	},
	'issuedDocuments.getCreateInfo': {
		method: 'GET',
		path: '/c/{company_id}/issued_documents/info',
		query: ['type'],
		riskLevel: 'read',
		description:
			'Read the numbering, templates, VAT types and payment methods you need before you create a document of this type.',
	},
	'issuedDocuments.previewTransform': {
		method: 'GET',
		path: '/c/{company_id}/issued_documents/transform',
		query: [
			'original_document_id',
			'new_type',
			'type',
			'e_invoice',
			'transform_keep_copy',
		],
		riskLevel: 'read',
		description:
			'Prepare a new document from an existing one, such as an invoice from a quote. Nothing is saved. Set transform_keep_copy to 1 to keep the original, and pass the full reply to issuedDocuments.create. Otherwise pass it to issuedDocuments.transform.',
	},
	'issuedDocuments.previewJoin': {
		method: 'GET',
		path: '/c/{company_id}/issued_documents/join',
		query: ['ids', 'group', 'type'],
		riskLevel: 'read',
		description:
			'Prepare one invoice from several quotes, orders, work reports or delivery notes. Nothing is saved: pass the reply unchanged to issuedDocuments.create.',
	},
	'issuedDocuments.getEmail': {
		method: 'GET',
		path: '/c/{company_id}/issued_documents/{document_id}/email',
		query: [],
		riskLevel: 'read',
		description:
			'Read the ready-made email for a document: recipient, senders, subject and text.',
	},
	'issuedDocuments.sendEmail': {
		method: 'POST',
		path: '/c/{company_id}/issued_documents/{document_id}/email',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email a document to the recipients. Take the sender and text from issuedDocuments.getEmail.',
		empty: true,
	},
	'eInvoices.send': {
		method: 'POST',
		path: '/c/{company_id}/issued_documents/{document_id}/e_invoice/send',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send an e-invoice to the Italian tax authority (SDI). It cannot be taken back. Check it with eInvoices.verifyXml first, or set dry_run to test without sending.',
	},
	'eInvoices.verifyXml': {
		method: 'GET',
		path: '/c/{company_id}/issued_documents/{document_id}/e_invoice/xml_verify',
		query: [],
		riskLevel: 'read',
		description:
			'Check that the XML of an e-invoice is complete and valid before you send it.',
	},
	'eInvoices.getRejectionReason': {
		method: 'GET',
		path: '/c/{company_id}/issued_documents/{document_id}/e_invoice/error_reason',
		query: [],
		riskLevel: 'read',
		description:
			'Read why the Italian tax authority (SDI) rejected an e-invoice, and how to fix it.',
	},
	'receivedDocuments.list': {
		method: 'GET',
		path: '/c/{company_id}/received_documents',
		query: ['type', 'fields', 'fieldset', 'sort', 'page', 'per_page', 'q'],
		riskLevel: 'read',
		description:
			'List expenses, supplier credit notes or delivery notes you received. Filter with q, for example "date > \'2026-01-01\'". Raise page up to last_page.',
	},
	'receivedDocuments.get': {
		method: 'GET',
		path: '/c/{company_id}/received_documents/{document_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description:
			'Read one received document. Set fieldset to detailed for items and payments.',
	},
	'receivedDocuments.create': {
		method: 'POST',
		path: '/c/{company_id}/received_documents',
		query: [],
		riskLevel: 'write',
		description:
			'Record an expense, supplier credit note or delivery note you received.',
	},
	'receivedDocuments.update': {
		method: 'PUT',
		path: '/c/{company_id}/received_documents/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a received document. The items and payments you send replace the saved ones. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'receivedDocuments.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/received_documents/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a received document to the bin. bin.recoverReceivedDocument can bring it back.',
		empty: true,
	},
	'receivedDocuments.listPending': {
		method: 'GET',
		path: '/c/{company_id}/received_documents/pending',
		query: ['type', 'fields', 'fieldset', 'sort', 'page', 'per_page', 'q'],
		riskLevel: 'read',
		description:
			'List documents that arrived but are not recorded yet, by where they came from: agyo for e-invoices, mail or browser. Raise page up to last_page.',
	},
	'receivedDocuments.getPending': {
		method: 'GET',
		path: '/c/{company_id}/received_documents/pending/{document_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one document that is waiting to be recorded.',
	},
	'receivedDocuments.previewTotals': {
		method: 'POST',
		path: '/c/{company_id}/received_documents/totals',
		query: [],
		riskLevel: 'read',
		description:
			'Work out the totals of a received document you have not saved.',
	},
	'receivedDocuments.previewUpdatedTotals': {
		method: 'POST',
		path: '/c/{company_id}/received_documents/{document_id}/totals',
		query: [],
		riskLevel: 'read',
		description:
			'Work out the totals a saved received document would have with your changes. Nothing is saved.',
	},
	'receivedDocuments.deleteAttachment': {
		method: 'DELETE',
		path: '/c/{company_id}/received_documents/{document_id}/attachment',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete the file attached to a received document.',
		empty: true,
	},
	'receivedDocuments.getCreateInfo': {
		method: 'GET',
		path: '/c/{company_id}/received_documents/info',
		query: ['type'],
		riskLevel: 'read',
		description:
			'Read the categories, accounts and VAT types you need before you record a document of this type.',
	},
	'receipts.list': {
		method: 'GET',
		path: '/c/{company_id}/receipts',
		query: ['fields', 'fieldset', 'page', 'per_page', 'sort', 'q'],
		riskLevel: 'read',
		description: 'List receipts and till totals. Raise page up to last_page.',
	},
	'receipts.get': {
		method: 'GET',
		path: '/c/{company_id}/receipts/{document_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one receipt with its items.',
	},
	'receipts.create': {
		method: 'POST',
		path: '/c/{company_id}/receipts',
		query: [],
		riskLevel: 'write',
		description: 'Record a receipt or the till total of a day.',
	},
	'receipts.update': {
		method: 'PUT',
		path: '/c/{company_id}/receipts/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a receipt. The items you send replace the saved ones. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'receipts.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/receipts/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a receipt.',
		empty: true,
	},
	'receipts.getCreateInfo': {
		method: 'GET',
		path: '/c/{company_id}/receipts/info',
		query: [],
		riskLevel: 'read',
		description:
			'Read the numbering, categories and accounts you need before you record a receipt.',
	},
	'receipts.getMonthlyTotals': {
		method: 'GET',
		path: '/c/{company_id}/receipts/monthly_totals',
		query: ['type', 'year'],
		riskLevel: 'read',
		description: 'Read the receipt totals of each month of a year.',
	},
	'f24.list': {
		method: 'GET',
		path: '/c/{company_id}/taxes',
		query: ['fields', 'fieldset', 'sort', 'page', 'per_page', 'q'],
		riskLevel: 'read',
		description: 'List F24 tax payments. Raise page up to last_page.',
	},
	'f24.get': {
		method: 'GET',
		path: '/c/{company_id}/taxes/{document_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one F24 tax payment.',
	},
	'f24.create': {
		method: 'POST',
		path: '/c/{company_id}/taxes',
		query: [],
		riskLevel: 'write',
		description: 'Record an F24 tax payment in the account. No money moves.',
	},
	'f24.update': {
		method: 'PUT',
		path: '/c/{company_id}/taxes/{document_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit an F24 tax payment. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'f24.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/taxes/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an F24 tax payment.',
		empty: true,
	},
	'f24.deleteAttachment': {
		method: 'DELETE',
		path: '/c/{company_id}/taxes/{document_id}/attachment',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete the file attached to an F24 tax payment.',
		empty: true,
	},
	'archive.list': {
		method: 'GET',
		path: '/c/{company_id}/archive',
		query: ['fields', 'fieldset', 'sort', 'page', 'per_page', 'q'],
		riskLevel: 'read',
		description: 'List documents in the archive. Raise page up to last_page.',
	},
	'archive.get': {
		method: 'GET',
		path: '/c/{company_id}/archive/{document_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one archive document with a temporary link to its file.',
	},
	'archive.create': {
		method: 'POST',
		path: '/c/{company_id}/archive',
		query: [],
		riskLevel: 'write',
		description:
			'Add a document to the archive. Upload its file with archive.uploadAttachment first.',
	},
	'archive.update': {
		method: 'PUT',
		path: '/c/{company_id}/archive/{document_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit an archive document. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'archive.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/archive/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an archive document and its file.',
		empty: true,
	},
	'cashbook.list': {
		method: 'GET',
		path: '/c/{company_id}/cashbook',
		query: ['date_from', 'date_to', 'year', 'type', 'payment_account_id'],
		riskLevel: 'read',
		description: 'List money in and out between two dates.',
	},
	'cashbook.get': {
		method: 'GET',
		path: '/c/{company_id}/cashbook/{document_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one cashbook entry.',
	},
	'cashbook.create': {
		method: 'POST',
		path: '/c/{company_id}/cashbook',
		query: [],
		riskLevel: 'write',
		description: 'Record money in or out in the cashbook. No money moves.',
	},
	'cashbook.update': {
		method: 'PUT',
		path: '/c/{company_id}/cashbook/{document_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit a cashbook entry. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'cashbook.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/cashbook/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a cashbook entry.',
		empty: true,
	},
	'info.listCountries': {
		method: 'GET',
		path: '/info/countries',
		query: [],
		riskLevel: 'read',
		description: 'List the country names other operations accept.',
	},
	'info.listDetailedCountries': {
		method: 'GET',
		path: '/info/detailed_countries',
		query: [],
		riskLevel: 'read',
		description: 'List countries with their ISO and tax codes.',
	},
	'info.listCities': {
		method: 'GET',
		path: '/info/cities',
		query: ['postal_code', 'city'],
		riskLevel: 'read',
		description: 'Find Italian cities and provinces by name or postal code.',
	},
	'info.listLanguages': {
		method: 'GET',
		path: '/info/languages',
		query: [],
		riskLevel: 'read',
		description: 'List the languages a document can use.',
	},
	'info.listDefaultTemplates': {
		method: 'GET',
		path: '/info/templates',
		query: ['type', 'by_type'],
		riskLevel: 'read',
		description: 'List the standard document templates.',
	},
	'info.listCurrencies': {
		method: 'GET',
		path: '/info/currencies',
		query: [],
		riskLevel: 'read',
		description: 'List currencies with their exchange rates.',
	},
	'info.listMeasures': {
		method: 'GET',
		path: '/info/measures',
		query: [],
		riskLevel: 'read',
		description: 'List the units of measure you can put on an item.',
	},
	'info.listDeliveryNoteReasons': {
		method: 'GET',
		path: '/info/dn_causals',
		query: [],
		riskLevel: 'read',
		description: 'List the usual reasons for a delivery note.',
	},
	'info.listRevenueCenters': {
		method: 'GET',
		path: '/c/{company_id}/info/revenue_centers',
		query: [],
		riskLevel: 'read',
		description: 'List the revenue centers of a company.',
	},
	'info.listCostCenters': {
		method: 'GET',
		path: '/c/{company_id}/info/cost_centers',
		query: [],
		riskLevel: 'read',
		description: 'List the cost centers of a company.',
	},
	'info.listProductCategories': {
		method: 'GET',
		path: '/c/{company_id}/info/product_categories',
		query: ['context'],
		riskLevel: 'read',
		description: 'List the product categories of a company.',
	},
	'info.listExpenseCategories': {
		method: 'GET',
		path: '/c/{company_id}/info/received_document_categories',
		query: [],
		riskLevel: 'read',
		description: 'List the expense categories of a company.',
	},
	'info.listArchiveCategories': {
		method: 'GET',
		path: '/c/{company_id}/info/archive_categories',
		query: [],
		riskLevel: 'read',
		description: 'List the archive categories of a company.',
	},
	'paymentMethods.list': {
		method: 'GET',
		path: '/c/{company_id}/info/payment_methods',
		query: ['fields', 'fieldset', 'sort'],
		riskLevel: 'read',
		description: 'List the payment methods of a company.',
	},
	'paymentMethods.get': {
		method: 'GET',
		path: '/c/{company_id}/settings/payment_methods/{payment_method_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one payment method.',
	},
	'paymentMethods.create': {
		method: 'POST',
		path: '/c/{company_id}/settings/payment_methods',
		query: [],
		riskLevel: 'write',
		description: 'Add a payment method.',
	},
	'paymentMethods.update': {
		method: 'PUT',
		path: '/c/{company_id}/settings/payment_methods/{payment_method_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit a payment method. New documents use the change. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'paymentMethods.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/settings/payment_methods/{payment_method_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a payment method.',
		empty: true,
	},
	'paymentAccounts.list': {
		method: 'GET',
		path: '/c/{company_id}/info/payment_accounts',
		query: ['fields', 'fieldset', 'sort'],
		riskLevel: 'read',
		description: 'List the payment accounts of a company.',
	},
	'paymentAccounts.get': {
		method: 'GET',
		path: '/c/{company_id}/settings/payment_accounts/{payment_account_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one payment account.',
	},
	'paymentAccounts.create': {
		method: 'POST',
		path: '/c/{company_id}/settings/payment_accounts',
		query: [],
		riskLevel: 'write',
		description: 'Add a payment account.',
	},
	'paymentAccounts.update': {
		method: 'PUT',
		path: '/c/{company_id}/settings/payment_accounts/{payment_account_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit a payment account. New documents use the change. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'paymentAccounts.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/settings/payment_accounts/{payment_account_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a payment account.',
		empty: true,
	},
	'vatTypes.list': {
		method: 'GET',
		path: '/c/{company_id}/info/vat_types',
		query: ['fieldset'],
		riskLevel: 'read',
		description: 'List the VAT types of a company.',
	},
	'vatTypes.get': {
		method: 'GET',
		path: '/c/{company_id}/settings/vat_types/{vat_type_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one VAT type.',
	},
	'vatTypes.create': {
		method: 'POST',
		path: '/c/{company_id}/settings/vat_types',
		query: [],
		riskLevel: 'write',
		description: 'Add a VAT type.',
	},
	'vatTypes.update': {
		method: 'PUT',
		path: '/c/{company_id}/settings/vat_types/{vat_type_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit a VAT type. New documents use the change. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out.',
	},
	'vatTypes.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/settings/vat_types/{vat_type_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a VAT type.',
		empty: true,
	},
	'templates.list': {
		method: 'GET',
		path: '/c/{company_id}/settings/templates',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'List the standard and own templates of a company.',
	},
	'templates.get': {
		method: 'GET',
		path: '/c/{company_id}/settings/templates/{template_id}',
		query: ['fields', 'fieldset'],
		riskLevel: 'read',
		description: 'Read one template.',
	},
	'emails.list': {
		method: 'GET',
		path: '/c/{company_id}/emails',
		query: ['fields', 'fieldset', 'sort', 'page', 'per_page', 'q'],
		riskLevel: 'read',
		description:
			'List the emails the account sent, with their delivery state. Raise page up to last_page.',
	},
	'priceLists.list': {
		method: 'GET',
		path: '/c/{company_id}/price_lists',
		query: [],
		riskLevel: 'read',
		description: 'List the price lists of a company.',
	},
	'priceLists.listItems': {
		method: 'GET',
		path: '/c/{company_id}/price_lists/{price_list_id}/items',
		query: [],
		riskLevel: 'read',
		description: 'List the products and prices in a price list.',
	},
	'subscriptions.list': {
		method: 'GET',
		path: '/c/{company_id}/subscriptions',
		query: [],
		riskLevel: 'read',
		description: 'List webhook subscriptions made by this app.',
	},
	'subscriptions.get': {
		method: 'GET',
		path: '/c/{company_id}/subscriptions/{subscription_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook subscription.',
	},
	'subscriptions.create': {
		method: 'POST',
		path: '/c/{company_id}/subscriptions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send signed notices about changes in a company to an https address. They carry IDs only. Fatture in Cloud first sends a GET request with a challenge that this address must answer.',
	},
	'subscriptions.update': {
		method: 'PUT',
		path: '/c/{company_id}/subscriptions/{subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the address or event types of a webhook subscription. The types you send replace the saved ones. Fatture in Cloud first sends a GET request with a challenge that this address must answer.',
	},
	'subscriptions.delete': {
		method: 'DELETE',
		path: '/c/{company_id}/subscriptions/{subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a webhook subscription, so its address stops getting notices.',
		empty: true,
	},
	'subscriptions.verify': {
		method: 'POST',
		path: '/c/{company_id}/subscriptions/{subscription_id}/verify',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask Fatture in Cloud to send the challenge again, so an unverified webhook subscription can start.',
		empty: true,
	},
	'bin.listIssuedDocuments': {
		method: 'GET',
		path: '/c/{company_id}/bin/issued_documents',
		query: [],
		riskLevel: 'read',
		description: 'List issued documents in the bin.',
	},
	'bin.getIssuedDocument': {
		method: 'GET',
		path: '/c/{company_id}/bin/issued_documents/{document_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read an issued document in the bin.',
	},
	'bin.deleteIssuedDocument': {
		method: 'DELETE',
		path: '/c/{company_id}/bin/issued_documents/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a document from the bin for good. It cannot be recovered.',
		empty: true,
	},
	'bin.recoverIssuedDocument': {
		method: 'POST',
		path: '/c/{company_id}/bin/issued_documents/{document_id}/recover',
		query: [],
		riskLevel: 'write',
		description: 'Move an issued document out of the bin.',
		empty: true,
	},
	'bin.listReceivedDocuments': {
		method: 'GET',
		path: '/c/{company_id}/bin/received_documents',
		query: [],
		riskLevel: 'read',
		description: 'List received documents in the bin.',
	},
	'bin.getReceivedDocument': {
		method: 'GET',
		path: '/c/{company_id}/bin/received_documents/{document_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read a received document in the bin.',
	},
	'bin.deleteReceivedDocument': {
		method: 'DELETE',
		path: '/c/{company_id}/bin/received_documents/{document_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a document from the bin for good. It cannot be recovered.',
		empty: true,
	},
	'bin.recoverReceivedDocument': {
		method: 'POST',
		path: '/c/{company_id}/bin/received_documents/{document_id}/recover',
		query: [],
		riskLevel: 'write',
		description: 'Move a received document out of the bin.',
		empty: true,
	},
} as const satisfies Record<string, Route>;
