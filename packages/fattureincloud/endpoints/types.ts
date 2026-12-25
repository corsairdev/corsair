import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
const eventType = z.enum([
	'it.fattureincloud.webhooks.archive_documents.create',
	'it.fattureincloud.webhooks.archive_documents.delete',
	'it.fattureincloud.webhooks.archive_documents.update',
	'it.fattureincloud.webhooks.cashbook.create',
	'it.fattureincloud.webhooks.cashbook.delete',
	'it.fattureincloud.webhooks.cashbook.update',
	'it.fattureincloud.webhooks.entities.all.create',
	'it.fattureincloud.webhooks.entities.all.delete',
	'it.fattureincloud.webhooks.entities.all.update',
	'it.fattureincloud.webhooks.entities.clients.create',
	'it.fattureincloud.webhooks.entities.clients.delete',
	'it.fattureincloud.webhooks.entities.clients.update',
	'it.fattureincloud.webhooks.entities.suppliers.create',
	'it.fattureincloud.webhooks.entities.suppliers.delete',
	'it.fattureincloud.webhooks.entities.suppliers.update',
	'it.fattureincloud.webhooks.issued_documents.all.create',
	'it.fattureincloud.webhooks.issued_documents.all.delete',
	'it.fattureincloud.webhooks.issued_documents.all.email_sent',
	'it.fattureincloud.webhooks.issued_documents.all.update',
	'it.fattureincloud.webhooks.issued_documents.credit_notes.create',
	'it.fattureincloud.webhooks.issued_documents.credit_notes.delete',
	'it.fattureincloud.webhooks.issued_documents.credit_notes.email_sent',
	'it.fattureincloud.webhooks.issued_documents.credit_notes.update',
	'it.fattureincloud.webhooks.issued_documents.delivery_notes.create',
	'it.fattureincloud.webhooks.issued_documents.delivery_notes.delete',
	'it.fattureincloud.webhooks.issued_documents.delivery_notes.email_sent',
	'it.fattureincloud.webhooks.issued_documents.delivery_notes.update',
	'it.fattureincloud.webhooks.issued_documents.e_invoices.status_update',
	'it.fattureincloud.webhooks.issued_documents.invoices.create',
	'it.fattureincloud.webhooks.issued_documents.invoices.delete',
	'it.fattureincloud.webhooks.issued_documents.invoices.email_sent',
	'it.fattureincloud.webhooks.issued_documents.invoices.update',
	'it.fattureincloud.webhooks.issued_documents.orders.create',
	'it.fattureincloud.webhooks.issued_documents.orders.delete',
	'it.fattureincloud.webhooks.issued_documents.orders.email_sent',
	'it.fattureincloud.webhooks.issued_documents.orders.update',
	'it.fattureincloud.webhooks.issued_documents.proformas.create',
	'it.fattureincloud.webhooks.issued_documents.proformas.delete',
	'it.fattureincloud.webhooks.issued_documents.proformas.email_sent',
	'it.fattureincloud.webhooks.issued_documents.proformas.update',
	'it.fattureincloud.webhooks.issued_documents.quotes.create',
	'it.fattureincloud.webhooks.issued_documents.quotes.delete',
	'it.fattureincloud.webhooks.issued_documents.quotes.email_sent',
	'it.fattureincloud.webhooks.issued_documents.quotes.update',
	'it.fattureincloud.webhooks.issued_documents.receipts.create',
	'it.fattureincloud.webhooks.issued_documents.receipts.delete',
	'it.fattureincloud.webhooks.issued_documents.receipts.email_sent',
	'it.fattureincloud.webhooks.issued_documents.receipts.update',
	'it.fattureincloud.webhooks.issued_documents.self_own_invoices.create',
	'it.fattureincloud.webhooks.issued_documents.self_own_invoices.delete',
	'it.fattureincloud.webhooks.issued_documents.self_own_invoices.email_sent',
	'it.fattureincloud.webhooks.issued_documents.self_own_invoices.update',
	'it.fattureincloud.webhooks.issued_documents.self_supplier_invoices.create',
	'it.fattureincloud.webhooks.issued_documents.self_supplier_invoices.delete',
	'it.fattureincloud.webhooks.issued_documents.self_supplier_invoices.email_sent',
	'it.fattureincloud.webhooks.issued_documents.self_supplier_invoices.update',
	'it.fattureincloud.webhooks.issued_documents.supplier_orders.create',
	'it.fattureincloud.webhooks.issued_documents.supplier_orders.delete',
	'it.fattureincloud.webhooks.issued_documents.supplier_orders.email_sent',
	'it.fattureincloud.webhooks.issued_documents.supplier_orders.update',
	'it.fattureincloud.webhooks.issued_documents.work_reports.create',
	'it.fattureincloud.webhooks.issued_documents.work_reports.delete',
	'it.fattureincloud.webhooks.issued_documents.work_reports.email_sent',
	'it.fattureincloud.webhooks.issued_documents.work_reports.update',
	'it.fattureincloud.webhooks.products.create',
	'it.fattureincloud.webhooks.products.delete',
	'it.fattureincloud.webhooks.products.stock_update',
	'it.fattureincloud.webhooks.products.update',
	'it.fattureincloud.webhooks.receipts.create',
	'it.fattureincloud.webhooks.receipts.delete',
	'it.fattureincloud.webhooks.receipts.update',
	'it.fattureincloud.webhooks.received_documents.create',
	'it.fattureincloud.webhooks.received_documents.delete',
	'it.fattureincloud.webhooks.received_documents.e_invoices.receive',
	'it.fattureincloud.webhooks.received_documents.update',
	'it.fattureincloud.webhooks.taxes.create',
	'it.fattureincloud.webhooks.taxes.delete',
	'it.fattureincloud.webhooks.taxes.update',
]);
// Records go back the way they were read, and replies carry fields the vendor does not list, so inputs keep unknown fields.
const outUser = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	picture: z.string().nullish(),
});
const outControlledCompany = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	fic_license_expire: z.string().nullish(),
	fic_plan: z.string().nullish(),
	connection_id: reference.nullish(),
	tax_code: z.string().nullish(),
});
const outCompany = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	controlled_companies: z.array(outControlledCompany).nullish(),
	fic_license_expire: z.string().nullish(),
	fic_plan: z.string().nullish(),
	connection_id: reference.nullish(),
	tax_code: z.string().nullish(),
	vat_number: z.union([z.string(), z.number()]).nullish(),
});
const outPermissions = z.looseObject({
	fic_situation: z.string().nullish(),
	fic_clients: z.string().nullish(),
	fic_suppliers: z.string().nullish(),
	fic_products: z.string().nullish(),
	fic_issued_documents: z.string().nullish(),
	fic_received_documents: z.string().nullish(),
	fic_receipts: z.string().nullish(),
	fic_calendar: z.string().nullish(),
	fic_archive: z.string().nullish(),
	fic_taxes: z.string().nullish(),
	fic_stock: z.string().nullish(),
	fic_cashbook: z.string().nullish(),
	fic_settings: z.string().nullish(),
	fic_emails: z.string().nullish(),
	fic_export: z.string().nullish(),
	fic_import_bankstatements: z.string().nullish(),
	fic_import_clients_suppliers: z.string().nullish(),
	fic_import_issued_documents: z.string().nullish(),
	fic_import_products: z.string().nullish(),
	fic_recurring: z.string().nullish(),
	fic_riba: z.string().nullish(),
	dic_employees: z.string().nullish(),
	dic_settings: z.string().nullish(),
	dic_timesheet: z.string().nullish(),
	fic_issued_documents_detailed: z
		.looseObject({
			quotes: z.string().nullish(),
			proformas: z.string().nullish(),
			invoices: z.string().nullish(),
			receipts: z.string().nullish(),
			delivery_notes: z.string().nullish(),
			credit_notes: z.string().nullish(),
			orders: z.string().nullish(),
			work_reports: z.string().nullish(),
			supplier_orders: z.string().nullish(),
			self_invoices: z.string().nullish(),
		})
		.nullish(),
});
const outFunctionStatus = z.looseObject({ active: z.boolean().nullish() });
const outCompanyInfo = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	type: z.string().nullish(),
	access_info: z
		.looseObject({
			role: z.string().nullish(),
			permissions: outPermissions.nullish(),
			through_accountant: z.boolean().nullish(),
		})
		.nullish(),
	fic_license_expire: z.string().nullish(),
	fic_plan_name: z.string().nullish(),
	plan_info: z
		.looseObject({
			limits: z
				.looseObject({
					clients: numeric.nullish(),
					suppliers: numeric.nullish(),
					products: numeric.nullish(),
					documents: numeric.nullish(),
				})
				.nullish(),
			functions: z
				.looseObject({
					archive: z.boolean().nullish(),
					cerved: z.boolean().nullish(),
					document_attachments: z.boolean().nullish(),
					e_invoice: z.boolean().nullish(),
					genius: z.boolean().nullish(),
					mail_tracking: z.boolean().nullish(),
					payment_notifications: z.boolean().nullish(),
					paypal: z.boolean().nullish(),
					receipts: z.boolean().nullish(),
					recurring: z.boolean().nullish(),
					smtp: z.boolean().nullish(),
					stock: z.boolean().nullish(),
					subaccounts: z.boolean().nullish(),
					tessera_sanitaria: z.boolean().nullish(),
					ts_digital: z.boolean().nullish(),
					ts_invoice_trading: z.boolean().nullish(),
					ts_pay: z.boolean().nullish(),
				})
				.nullish(),
			functions_status: z
				.looseObject({
					ts_digital: outFunctionStatus.nullish(),
					ts_pay: outFunctionStatus.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	accountant_id: reference.nullish(),
	is_accountant: z.boolean().nullish(),
});
const outCompanyPlanUsage = z.looseObject({
	limit: numeric.nullish(),
	usage: numeric.nullish(),
});
const outVatType = z
	.looseObject({
		id: reference.nullish(),
		value: numeric.nullish(),
		description: z.string().nullish(),
		notes: z.string().nullish(),
		e_invoice: z.union([z.boolean(), z.string()]).nullish(),
		ei_type: z.union([z.string(), z.number()]).nullish(),
		ei_description: z.string().nullish(),
		editable: z.boolean().nullish(),
		is_disabled: z.boolean().nullish(),
		default: z.boolean().nullish(),
	})
	.nullable();
const outTaxProfile = z.looseObject({
	company_type: z.string().nullish(),
	company_subtype: z.string().nullish(),
	profession: z.string().nullish(),
	regime: z.string().nullish(),
	rivalsa_name: z.string().nullish(),
	default_rivalsa: numeric.nullish(),
	cassa_name: z.string().nullish(),
	default_cassa: numeric.nullish(),
	default_cassa_taxable: numeric.nullish(),
	cassa2_name: z.string().nullish(),
	default_cassa2: numeric.nullish(),
	default_cassa2_taxable: numeric.nullish(),
	default_withholding_tax: numeric.nullish(),
	default_withholding_tax_taxable: numeric.nullish(),
	default_other_withholding_tax: numeric.nullish(),
	enasarco: z.boolean().nullish(),
	enasarco_type: z.string().nullish(),
	contributions_percentage: numeric.nullish(),
	profit_coefficient: numeric.nullish(),
	med: z.boolean().nullish(),
	default_vat: outVatType.nullish(),
});
const outPaymentAccount = z
	.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		iban: z.string().nullish(),
		sia: z.string().nullish(),
		cuc: z.string().nullish(),
		virtual: z.boolean().nullish(),
	})
	.nullable();
const outPaymentMethodDetails = z.looseObject({
	title: z.string().nullish(),
	description: z.string().nullish(),
});
const outPaymentMethod = z
	.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		is_default: z.boolean().nullish(),
		default_payment_account: outPaymentAccount.nullish(),
		details: z.array(outPaymentMethodDetails).nullish(),
		bank_iban: z.string().nullish(),
		bank_name: z.string().nullish(),
		bank_beneficiary: z.string().nullish(),
		ei_payment_method: z.string().nullish(),
	})
	.nullable();
const outClient = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	contact_person: z.string().nullish(),
	vat_number: z.string().nullish(),
	tax_code: z.string().nullish(),
	address_street: z.string().nullish(),
	address_postal_code: z.string().nullish(),
	address_city: z.string().nullish(),
	address_province: z.string().nullish(),
	address_extra: z.string().nullish(),
	country: z.string().nullish(),
	country_iso: z.string().nullish(),
	email: z.string().nullish(),
	certified_email: z.string().nullish(),
	phone: z.string().nullish(),
	fax: z.string().nullish(),
	notes: z.string().nullish(),
	default_vat: outVatType.nullish(),
	default_payment_terms: numeric.nullish(),
	default_payment_terms_type: z.string().nullish(),
	default_payment_method: outPaymentMethod.nullish(),
	bank_name: z.string().nullish(),
	bank_iban: z.string().nullish(),
	bank_swift_code: z.string().nullish(),
	shipping_address: z.string().nullish(),
	e_invoice: z.boolean().nullish(),
	discount_highlight: z.boolean().nullish(),
	ei_code: z.string().nullish(),
	default_discount: numeric.nullish(),
	has_intent_declaration: z.boolean().nullish(),
	intent_declaration_protocol_number: z.string().nullish(),
	intent_declaration_protocol_date: z.string().nullish(),
	price_list_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inVatType = z
	.looseObject({
		id: identifier.nullable().optional(),
		value: z.number().nullable().optional(),
		description: z.string().nullable().optional(),
		notes: z.string().nullable().optional(),
		e_invoice: z.union([z.boolean(), z.string()]).nullable().optional(),
		ei_type: z.union([z.string(), z.number()]).nullable().optional(),
		ei_description: z.string().nullable().optional(),
		editable: z.boolean().nullable().optional(),
		is_disabled: z.boolean().nullable().optional(),
		default: z.boolean().nullable().optional(),
	})
	.nullable();
const inPaymentAccount = z
	.looseObject({
		id: identifier.nullable().optional(),
		name: z.string().nullable().optional(),
		type: z.enum(['standard', 'bank']).optional(),
		iban: z.string().nullable().optional(),
		sia: z.string().nullable().optional(),
		cuc: z.string().nullable().optional(),
		virtual: z.boolean().nullable().optional(),
	})
	.nullable();
const inPaymentMethodDetails = z.looseObject({
	title: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
});
const inPaymentMethod = z
	.looseObject({
		id: identifier.nullable().optional(),
		name: z.string().nullable().optional(),
		type: z.enum(['standard', 'riba']).optional(),
		is_default: z.boolean().nullable().optional(),
		default_payment_account: inPaymentAccount.nullable().optional(),
		details: z.array(inPaymentMethodDetails).nullable().optional(),
		bank_iban: z.string().nullable().optional(),
		bank_name: z.string().nullable().optional(),
		bank_beneficiary: z.string().nullable().optional(),
		ei_payment_method: z.string().nullable().optional(),
	})
	.nullable();
const inClient = z.looseObject({
	id: identifier.nullable().optional(),
	code: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	type: z.enum(['company', 'person', 'pa', 'condo']).nullable().optional(),
	first_name: z.string().nullable().optional(),
	last_name: z.string().nullable().optional(),
	contact_person: z.string().nullable().optional(),
	vat_number: z.string().nullable().optional(),
	tax_code: z.string().nullable().optional(),
	address_street: z.string().nullable().optional(),
	address_postal_code: z.string().nullable().optional(),
	address_city: z.string().nullable().optional(),
	address_province: z.string().nullable().optional(),
	address_extra: z.string().nullable().optional(),
	country: z.string().nullable().optional(),
	country_iso: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	certified_email: z.string().nullable().optional(),
	phone: z.string().nullable().optional(),
	fax: z.string().nullable().optional(),
	notes: z.string().nullable().optional(),
	default_vat: inVatType.optional(),
	default_payment_terms: z.number().int().nullable().optional(),
	default_payment_terms_type: z.enum(['standard', 'end_of_month']).optional(),
	default_payment_method: inPaymentMethod.nullable().optional(),
	bank_name: z.string().nullable().optional(),
	bank_iban: z.string().nullable().optional(),
	bank_swift_code: z.string().nullable().optional(),
	shipping_address: z.string().nullable().optional(),
	e_invoice: z.boolean().nullable().optional(),
	discount_highlight: z.boolean().nullable().optional(),
	ei_code: z.string().nullable().optional(),
	default_discount: z.number().nullable().optional(),
	has_intent_declaration: z.boolean().nullable().optional(),
	intent_declaration_protocol_number: z.string().nullable().optional(),
	intent_declaration_protocol_date: z.string().nullable().optional(),
	price_list_id: identifier.nullable().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
});
const inCreateClientRequest = z.looseObject({ data: inClient.optional() });
const inModifyClientRequest = z.looseObject({ data: inClient.optional() });
const outSupplier = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	contact_person: z.string().nullish(),
	vat_number: z.string().nullish(),
	tax_code: z.string().nullish(),
	address_street: z.string().nullish(),
	address_postal_code: z.string().nullish(),
	address_city: z.string().nullish(),
	address_province: z.string().nullish(),
	address_extra: z.string().nullish(),
	country: z.string().nullish(),
	country_iso: z.string().nullish(),
	email: z.string().nullish(),
	certified_email: z.string().nullish(),
	phone: z.string().nullish(),
	fax: z.string().nullish(),
	notes: z.string().nullish(),
	bank_iban: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inSupplier = z.looseObject({
	id: identifier.nullable().optional(),
	code: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	type: z.enum(['company', 'person', 'pa', 'condo']).nullable().optional(),
	first_name: z.string().nullable().optional(),
	last_name: z.string().nullable().optional(),
	contact_person: z.string().nullable().optional(),
	vat_number: z.string().nullable().optional(),
	tax_code: z.string().nullable().optional(),
	address_street: z.string().nullable().optional(),
	address_postal_code: z.string().nullable().optional(),
	address_city: z.string().nullable().optional(),
	address_province: z.string().nullable().optional(),
	address_extra: z.string().nullable().optional(),
	country: z.string().nullable().optional(),
	country_iso: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	certified_email: z.string().nullable().optional(),
	phone: z.string().nullable().optional(),
	fax: z.string().nullable().optional(),
	notes: z.string().nullable().optional(),
	bank_iban: z.string().nullable().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
});
const inCreateSupplierRequest = z.looseObject({ data: inSupplier.optional() });
const inModifySupplierRequest = z.looseObject({ data: inSupplier.optional() });
const outPriceList = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	prices_type: z.string().nullish(),
	is_default: z.boolean().nullish(),
	valid_from: z.string().nullish(),
	valid_to: z.string().nullish(),
	type: z.string().nullish(),
});
const outEntityClientPreCreateInfo = z.looseObject({
	countries_list: z.array(z.string()).nullish(),
	payment_methods_list: z.array(outPaymentMethod.nullable()).nullish(),
	payment_accounts_list: z.array(outPaymentAccount.nullable()).nullish(),
	vat_types_list: z.array(outVatType).nullish(),
	price_lists: z.array(outPriceList).nullish(),
	limit: numeric.nullish(),
	usage: numeric.nullish(),
});
const outProduct = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	code: z.string().nullish(),
	net_price: numeric.nullish(),
	gross_price: numeric.nullish(),
	use_gross_price: z.boolean().nullish(),
	default_vat: outVatType.nullish(),
	net_cost: numeric.nullish(),
	measure: z.string().nullish(),
	description: z.string().nullish(),
	category: z.string().nullish(),
	notes: z.string().nullish(),
	in_stock: z.boolean().nullish(),
	stock_initial: numeric.nullish(),
	stock_current: numeric.nullish(),
	average_cost: numeric.nullish(),
	average_price: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inProduct = z.looseObject({
	id: identifier.nullable().optional(),
	name: z.string().nullable().optional(),
	code: z.string().nullable().optional(),
	net_price: z.number().nullable().optional(),
	gross_price: z.number().nullable().optional(),
	use_gross_price: z.boolean().nullable().optional(),
	default_vat: inVatType.optional(),
	net_cost: z.number().nullable().optional(),
	measure: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	category: z.string().nullable().optional(),
	notes: z.string().nullable().optional(),
	in_stock: z.boolean().nullable().optional(),
	stock_initial: z.number().nullable().optional(),
	stock_current: z.number().nullable().optional(),
	average_cost: z.number().nullable().optional(),
	average_price: z.number().nullable().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
});
const inCreateProductRequest = z.looseObject({ data: inProduct.optional() });
const inModifyProductRequest = z.looseObject({ data: inProduct.optional() });
const outEntity = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	contact_person: z.string().nullish(),
	vat_number: z.string().nullish(),
	tax_code: z.string().nullish(),
	address_street: z.string().nullish(),
	address_postal_code: z.string().nullish(),
	address_city: z.string().nullish(),
	address_province: z.string().nullish(),
	address_extra: z.string().nullish(),
	country: z.string().nullish(),
	country_iso: z.string().nullish(),
	email: z.string().nullish(),
	certified_email: z.string().nullish(),
	phone: z.string().nullish(),
	fax: z.string().nullish(),
	notes: z.string().nullish(),
	default_payment_terms: numeric.nullish(),
	default_vat: outVatType.nullish(),
	default_payment_terms_type: z.string().nullish(),
	default_payment_method: outPaymentMethod.nullish(),
	bank_name: z.string().nullish(),
	bank_iban: z.string().nullish(),
	bank_swift_code: z.string().nullish(),
	shipping_address: z.string().nullish(),
	e_invoice: z.boolean().nullish(),
	ei_code: z.string().nullish(),
	has_intent_declaration: z.boolean().nullish(),
	intent_declaration_protocol_number: z.string().nullish(),
	intent_declaration_protocol_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outCurrency = z.looseObject({
	id: reference.nullish(),
	symbol: z.string().nullish(),
	exchange_rate: z.string().nullish(),
	html_symbol: z.string().nullish(),
});
const outLanguage = z.looseObject({
	code: z.string().nullish(),
	name: z.string().nullish(),
});
const outIssuedDocumentItemsListItem = z.looseObject({
	id: reference.nullish(),
	product_id: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	description: z.string().nullish(),
	qty: numeric.nullish(),
	measure: z.string().nullish(),
	net_price: numeric.nullish(),
	gross_price: numeric.nullish(),
	vat: outVatType.nullish(),
	not_taxable: z.boolean().nullish(),
	apply_withholding_taxes: z.boolean().nullish(),
	discount: numeric.nullish(),
	discount_highlight: z.boolean().nullish(),
	in_dn: z.boolean().nullish(),
	stock: z.boolean().nullish(),
	ei_raw: z.record(z.string(), z.json()).nullish(),
});
const outIssuedDocumentPaymentsListItem = z.looseObject({
	id: reference.nullish(),
	due_date: z.string().nullish(),
	amount: numeric.nullish(),
	status: z.string().nullish(),
	payment_account: outPaymentAccount.nullish(),
	paid_date: z.string().nullish(),
	ei_raw: z.record(z.string(), z.json()).nullish(),
	payment_terms: z
		.looseObject({ days: numeric.nullish(), type: z.string().nullish() })
		.nullish(),
});
const outDocumentTemplate = z.looseObject({
	id: reference.nullish(),
	privacy: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	can_disable_watermark: z.boolean().nullish(),
	author: z.string().nullish(),
	content: z.string().nullish(),
	supports_custom_taxable: z.boolean().nullish(),
});
const outIssuedDocument = z.looseObject({
	id: reference.nullish(),
	entity: outEntity.nullish(),
	type: z.string().nullish(),
	number: numeric.nullish(),
	numeration: z.string().nullish(),
	date: z.string().nullish(),
	year: numeric.nullish(),
	currency: outCurrency.nullish(),
	language: outLanguage.nullish(),
	subject: z.string().nullish(),
	visible_subject: z.string().nullish(),
	rc_center: z.string().nullish(),
	notes: z.string().nullish(),
	rivalsa: numeric.nullish(),
	cassa: numeric.nullish(),
	amount_cassa: numeric.nullish(),
	cassa_taxable: numeric.nullish(),
	amount_cassa_taxable: numeric.nullish(),
	cassa2: numeric.nullish(),
	amount_cassa2: numeric.nullish(),
	cassa2_taxable: numeric.nullish(),
	amount_cassa2_taxable: numeric.nullish(),
	global_cassa_taxable: numeric.nullish(),
	amount_global_cassa_taxable: numeric.nullish(),
	withholding_tax: numeric.nullish(),
	withholding_tax_taxable: numeric.nullish(),
	other_withholding_tax: numeric.nullish(),
	stamp_duty: numeric.nullish(),
	payment_method: outPaymentMethod.nullish(),
	use_split_payment: z.boolean().nullish(),
	use_gross_prices: z.boolean().nullish(),
	e_invoice: z.boolean().nullish(),
	ei_data: z
		.looseObject({
			vat_kind: z.string().nullish(),
			original_document_type: z.string().nullish(),
			od_number: z.string().nullish(),
			od_date: z.string().nullish(),
			cig: z.string().nullish(),
			cup: z.string().nullish(),
			payment_method: z.string().nullish(),
			bank_name: z.string().nullish(),
			bank_iban: z.string().nullish(),
			bank_beneficiary: z.string().nullish(),
			invoice_number: z.string().nullish(),
			invoice_date: z.string().nullish(),
		})
		.nullish(),
	ei_cassa_type: z.string().nullish(),
	ei_cassa2_type: z.string().nullish(),
	ei_withholding_tax_causal: z.string().nullish(),
	ei_other_withholding_tax_type: z.string().nullish(),
	ei_other_withholding_tax_causal: z.string().nullish(),
	items_list: z.array(outIssuedDocumentItemsListItem).nullish(),
	payments_list: z.array(outIssuedDocumentPaymentsListItem).nullish(),
	template: outDocumentTemplate.nullish(),
	delivery_note_template: outDocumentTemplate.nullish(),
	acc_inv_template: outDocumentTemplate.nullish(),
	h_margins: numeric.nullish(),
	v_margins: numeric.nullish(),
	show_payments: z.boolean().nullish(),
	show_payment_method: z.boolean().nullish(),
	show_totals: z.string().nullish(),
	show_notification_button: z.boolean().nullish(),
	show_tspay_button: z.boolean().nullish(),
	delivery_note: z.boolean().nullish(),
	accompanying_invoice: z.boolean().nullish(),
	dn_number: numeric.nullish(),
	dn_date: z.string().nullish(),
	dn_ai_packages_number: z.string().nullish(),
	dn_ai_weight: z.string().nullish(),
	dn_ai_causal: z.string().nullish(),
	dn_ai_destination: z.string().nullish(),
	dn_ai_transporter: z.string().nullish(),
	dn_ai_notes: z.string().nullish(),
	is_marked: z.boolean().nullish(),
	amount_net: numeric.nullish(),
	amount_vat: numeric.nullish(),
	amount_gross: numeric.nullish(),
	amount_due_discount: numeric.nullish(),
	amount_rivalsa: numeric.nullish(),
	amount_rivalsa_taxable: numeric.nullish(),
	amount_withholding_tax: numeric.nullish(),
	amount_withholding_tax_taxable: numeric.nullish(),
	amount_other_withholding_tax: numeric.nullish(),
	amount_other_withholding_tax_taxable: numeric.nullish(),
	amount_enasarco_taxable: numeric.nullish(),
	extra_data: z
		.looseObject({
			multifatture_sent: numeric.nullish(),
			ts_communication: z.boolean().nullish(),
			ts_flag_tipo_spesa: numeric.nullish(),
			ts_pagamento_tracciato: z.boolean().nullish(),
			ts_tipo_spesa: z.string().nullish(),
			ts_opposizione: z.boolean().nullish(),
			ts_status: numeric.nullish(),
			ts_file_id: reference.nullish(),
			ts_sent_date: z.string().nullish(),
			ts_full_amount: z.boolean().nullish(),
			imported_by: z.string().nullish(),
			debt_vat_detect: z.boolean().nullish(),
			revenue_detect: z.boolean().nullish(),
		})
		.nullish(),
	seen_date: z.string().nullish(),
	next_due_date: z.string().nullish(),
	url: z.string().nullish(),
	dn_url: z.string().nullish(),
	ai_url: z.string().nullish(),
	attachment_url: z.string().nullish(),
	ei_raw: z.record(z.string(), z.json()).nullish(),
	ei_status: z.string().nullish(),
	price_list_id: reference.nullish(),
	locked: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inEntity = z.looseObject({
	id: identifier.nullable().optional(),
	code: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	type: z.enum(['company', 'person', 'pa', 'condo']).nullable().optional(),
	first_name: z.string().nullable().optional(),
	last_name: z.string().nullable().optional(),
	contact_person: z.string().nullable().optional(),
	vat_number: z.string().nullable().optional(),
	tax_code: z.string().nullable().optional(),
	address_street: z.string().nullable().optional(),
	address_postal_code: z.string().nullable().optional(),
	address_city: z.string().nullable().optional(),
	address_province: z.string().nullable().optional(),
	address_extra: z.string().nullable().optional(),
	country: z.string().nullable().optional(),
	country_iso: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	certified_email: z.string().nullable().optional(),
	phone: z.string().nullable().optional(),
	fax: z.string().nullable().optional(),
	notes: z.string().nullable().optional(),
	default_payment_terms: z.number().int().nullable().optional(),
	default_vat: inVatType.optional(),
	default_payment_terms_type: z.enum(['standard', 'end_of_month']).optional(),
	default_payment_method: inPaymentMethod.nullable().optional(),
	bank_name: z.string().nullable().optional(),
	bank_iban: z.string().nullable().optional(),
	bank_swift_code: z.string().nullable().optional(),
	shipping_address: z.string().nullable().optional(),
	e_invoice: z.boolean().nullable().optional(),
	ei_code: z.string().nullable().optional(),
	has_intent_declaration: z.boolean().nullable().optional(),
	intent_declaration_protocol_number: z.string().nullable().optional(),
	intent_declaration_protocol_date: z.string().nullable().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
});
const inCurrency = z.looseObject({
	id: identifier.nullable().optional(),
	symbol: z.string().nullable().optional(),
	exchange_rate: z.string().nullable().optional(),
	html_symbol: z.string().nullable().optional(),
});
const inLanguage = z.looseObject({
	code: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
});
const inIssuedDocumentItemsListItem = z.looseObject({
	id: identifier.nullable().optional(),
	product_id: identifier.nullable().optional(),
	code: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	category: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	qty: z.number().nullable().optional(),
	measure: z.string().nullable().optional(),
	net_price: z.number().nullable().optional(),
	gross_price: z.number().nullable().optional(),
	vat: inVatType.optional(),
	not_taxable: z.boolean().nullable().optional(),
	apply_withholding_taxes: z.boolean().nullable().optional(),
	discount: z.number().nullable().optional(),
	discount_highlight: z.boolean().nullable().optional(),
	in_dn: z.boolean().nullable().optional(),
	stock: z.boolean().nullable().optional(),
	ei_raw: z.record(z.string(), z.json()).nullable().optional(),
});
const inIssuedDocumentPaymentsListItem = z.looseObject({
	id: identifier.nullable().optional(),
	due_date: z.string().nullable().optional(),
	amount: z.number().nullable().optional(),
	status: z.enum(['not_paid', 'paid', 'reversed']).optional(),
	payment_account: inPaymentAccount.nullable().optional(),
	paid_date: z.string().nullable().optional(),
	ei_raw: z.record(z.string(), z.json()).nullable().optional(),
	payment_terms: z
		.looseObject({
			days: z.number().int().nullable().optional(),
			type: z.enum(['standard', 'end_of_month']).optional(),
		})
		.optional(),
});
const inDocumentTemplate = z.looseObject({
	id: identifier.optional(),
	privacy: z.string().optional(),
	type: z
		.enum(['standard', 'delivery_note', 'accompanying_invoice'])
		.optional(),
	name: z.string().optional(),
	can_disable_watermark: z.boolean().optional(),
	author: z.string().optional(),
	content: z.string().optional(),
	supports_custom_taxable: z.boolean().optional(),
});
const inIssuedDocument = z.looseObject({
	id: identifier.nullable().optional(),
	entity: inEntity.optional(),
	type: z
		.enum([
			'invoice',
			'quote',
			'proforma',
			'receipt',
			'delivery_note',
			'credit_note',
			'order',
			'work_report',
			'supplier_order',
			'self_own_invoice',
			'self_supplier_invoice',
		])
		.optional(),
	number: z.number().int().nullable().optional(),
	numeration: z.string().nullable().optional(),
	date: z.string().nullable().optional(),
	year: z.number().int().nullable().optional(),
	currency: inCurrency.optional(),
	language: inLanguage.optional(),
	subject: z.string().nullable().optional(),
	visible_subject: z.string().nullable().optional(),
	rc_center: z.string().nullable().optional(),
	notes: z.string().nullable().optional(),
	rivalsa: z.number().nullable().optional(),
	cassa: z.number().nullable().optional(),
	amount_cassa: z.number().nullable().optional(),
	cassa_taxable: z.number().nullable().optional(),
	amount_cassa_taxable: z.number().nullable().optional(),
	cassa2: z.number().nullable().optional(),
	amount_cassa2: z.number().nullable().optional(),
	cassa2_taxable: z.number().nullable().optional(),
	amount_cassa2_taxable: z.number().nullable().optional(),
	global_cassa_taxable: z.number().nullable().optional(),
	amount_global_cassa_taxable: z.number().nullable().optional(),
	withholding_tax: z.number().nullable().optional(),
	withholding_tax_taxable: z.number().nullable().optional(),
	other_withholding_tax: z.number().nullable().optional(),
	stamp_duty: z.number().nullable().optional(),
	payment_method: inPaymentMethod.nullable().optional(),
	use_split_payment: z.boolean().nullable().optional(),
	use_gross_prices: z.boolean().nullable().optional(),
	e_invoice: z.boolean().nullable().optional(),
	ei_data: z
		.looseObject({
			vat_kind: z.enum(['I', 'D', 'S']).nullable().optional(),
			original_document_type: z
				.enum(['ordine', 'contratto', 'convenzione'])
				.nullable()
				.optional(),
			od_number: z.string().nullable().optional(),
			od_date: z.string().nullable().optional(),
			cig: z.string().nullable().optional(),
			cup: z.string().nullable().optional(),
			payment_method: z.string().nullable().optional(),
			bank_name: z.string().nullable().optional(),
			bank_iban: z.string().nullable().optional(),
			bank_beneficiary: z.string().nullable().optional(),
			invoice_number: z.string().nullable().optional(),
			invoice_date: z.string().nullable().optional(),
		})
		.nullable()
		.optional(),
	ei_cassa_type: z.string().nullable().optional(),
	ei_cassa2_type: z.string().nullable().optional(),
	ei_withholding_tax_causal: z.string().nullable().optional(),
	ei_other_withholding_tax_type: z.string().nullable().optional(),
	ei_other_withholding_tax_causal: z.string().nullable().optional(),
	items_list: z.array(inIssuedDocumentItemsListItem).nullable().optional(),
	payments_list: z
		.array(inIssuedDocumentPaymentsListItem)
		.nullable()
		.optional(),
	template: inDocumentTemplate.optional(),
	delivery_note_template: inDocumentTemplate.optional(),
	acc_inv_template: inDocumentTemplate.optional(),
	h_margins: z.number().int().nullable().optional(),
	v_margins: z.number().int().nullable().optional(),
	show_payments: z.boolean().nullable().optional(),
	show_payment_method: z.boolean().nullable().optional(),
	show_totals: z.enum(['none', 'nets', 'all']).optional(),
	show_notification_button: z.boolean().nullable().optional(),
	show_tspay_button: z.boolean().nullable().optional(),
	delivery_note: z.boolean().nullable().optional(),
	accompanying_invoice: z.boolean().nullable().optional(),
	dn_number: z.number().int().nullable().optional(),
	dn_date: z.string().nullable().optional(),
	dn_ai_packages_number: z.string().nullable().optional(),
	dn_ai_weight: z.string().nullable().optional(),
	dn_ai_causal: z.string().nullable().optional(),
	dn_ai_destination: z.string().nullable().optional(),
	dn_ai_transporter: z.string().nullable().optional(),
	dn_ai_notes: z.string().nullable().optional(),
	is_marked: z.boolean().nullable().optional(),
	amount_net: z.number().nullable().optional(),
	amount_vat: z.number().nullable().optional(),
	amount_gross: z.number().nullable().optional(),
	amount_due_discount: z.number().nullable().optional(),
	amount_rivalsa: z.number().nullable().optional(),
	amount_rivalsa_taxable: z.number().nullable().optional(),
	amount_withholding_tax: z.number().nullable().optional(),
	amount_withholding_tax_taxable: z.number().nullable().optional(),
	amount_other_withholding_tax: z.number().nullable().optional(),
	amount_other_withholding_tax_taxable: z.number().nullable().optional(),
	amount_enasarco_taxable: z.number().nullable().optional(),
	extra_data: z
		.looseObject({
			multifatture_sent: z.number().int().nullable().optional(),
			ts_communication: z.boolean().nullable().optional(),
			ts_flag_tipo_spesa: z.number().nullable().optional(),
			ts_pagamento_tracciato: z.boolean().nullable().optional(),
			ts_tipo_spesa: z.string().nullable().optional(),
			ts_opposizione: z.boolean().nullable().optional(),
			ts_status: z.number().int().nullable().optional(),
			ts_file_id: identifier.nullable().optional(),
			ts_sent_date: z.string().nullable().optional(),
			ts_full_amount: z.boolean().nullable().optional(),
			imported_by: z.string().nullable().optional(),
			debt_vat_detect: z.boolean().nullable().optional(),
			revenue_detect: z.boolean().nullable().optional(),
		})
		.nullable()
		.optional(),
	seen_date: z.string().nullable().optional(),
	next_due_date: z.string().nullable().optional(),
	url: z.string().nullable().optional(),
	dn_url: z.string().nullable().optional(),
	ai_url: z.string().nullable().optional(),
	attachment_url: z.string().nullable().optional(),
	attachment_token: z.string().nullable().optional(),
	ei_raw: z.record(z.string(), z.json()).nullable().optional(),
	ei_status: z
		.enum([
			'attempt',
			'missing',
			'not_sent',
			'sent',
			'pending',
			'processing',
			'error',
			'discarded',
			'not_delivered',
			'accepted',
			'rejected',
			'no_response',
			'manual_accepted',
			'manual_rejected',
		])
		.nullable()
		.optional(),
	price_list_id: identifier.nullable().optional(),
	locked: z.boolean().nullable().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
});
const inIssuedDocumentOptions = z.looseObject({
	fix_payments: z.boolean().nullable().optional(),
	create_from: z.array(z.string()).nullable().optional(),
	transform: z.boolean().nullable().optional(),
	keep_copy: z.boolean().nullable().optional(),
	join_type: z.string().nullable().optional(),
});
const inCreateIssuedDocumentRequest = z.looseObject({
	data: inIssuedDocument.optional(),
	options: inIssuedDocumentOptions.optional(),
});
const inModifyIssuedDocumentRequest = z.looseObject({
	data: inIssuedDocument.optional(),
	options: inIssuedDocumentOptions.optional(),
});
const inGetNewIssuedDocumentTotalsRequest = z.looseObject({
	data: inIssuedDocument.optional(),
});
const outVatItem = z.looseObject({
	amount_net: numeric.nullish(),
	amount_vat: numeric.nullish(),
});
const outIssuedDocumentTotals = z.looseObject({
	amount_net: numeric.nullish(),
	amount_rivalsa: numeric.nullish(),
	amount_net_with_rivalsa: numeric.nullish(),
	amount_cassa: numeric.nullish(),
	taxable_amount: numeric.nullish(),
	not_taxable_amount: numeric.nullish(),
	amount_vat: numeric.nullish(),
	amount_gross: numeric.nullish(),
	taxable_amount_withholding_tax: numeric.nullish(),
	amount_withholding_tax: numeric.nullish(),
	taxable_amount_other_withholding_tax: numeric.nullish(),
	amount_other_withholding_tax: numeric.nullish(),
	stamp_duty: numeric.nullish(),
	amount_due: numeric.nullish(),
	is_enasarco_maximal_exceeded: z.boolean().nullish(),
	payments_sum: numeric.nullish(),
	vat_list: z.record(z.string(), outVatItem).nullish(),
});
const inGetExistingIssuedDocumentTotalsRequest = z.looseObject({
	data: inIssuedDocument.optional(),
});
const outIssuedDocumentPreCreateInfo = z.looseObject({
	numerations: z
		.record(
			z.string(),
			z.record(
				z.string(),
				z.union([numeric, z.record(z.string(), z.json())]).nullable(),
			),
		)
		.nullish(),
	dn_numerations: z
		.record(
			z.string(),
			z.record(
				z.string(),
				z.union([numeric, z.record(z.string(), z.json())]).nullable(),
			),
		)
		.nullish(),
	default_values: z
		.looseObject({
			default_template: outDocumentTemplate.nullish(),
			dn_template: outDocumentTemplate.nullish(),
			ai_template: outDocumentTemplate.nullish(),
			notes: z.string().nullish(),
			rivalsa: numeric.nullish(),
			cassa: numeric.nullish(),
			withholding_tax: numeric.nullish(),
			withholding_tax_taxable: numeric.nullish(),
			other_withholding_tax: numeric.nullish(),
			use_gross_prices: z.boolean().nullish(),
			payment_method: outPaymentMethod.nullish(),
		})
		.nullish(),
	extra_data_default_values: z
		.looseObject({
			ts_communication: z.boolean().nullish(),
			ts_tipo_spesa: z.string().nullish(),
			ts_flag_tipo_spesa: numeric.nullish(),
			ts_pagamento_tracciato: z.boolean().nullish(),
		})
		.nullish(),
	items_default_values: z.looseObject({ vat: outVatType.nullish() }).nullish(),
	countries_list: z.array(z.string()).nullish(),
	currencies_list: z.array(outCurrency).nullish(),
	templates_list: z.array(outDocumentTemplate).nullish(),
	dn_templates_list: z.array(outDocumentTemplate).nullish(),
	ai_templates_list: z.array(outDocumentTemplate).nullish(),
	payment_methods_list: z.array(outPaymentMethod.nullable()).nullish(),
	payment_accounts_list: z.array(outPaymentAccount.nullable()).nullish(),
	vat_types_list: z.array(outVatType).nullish(),
	languages_list: z.array(outLanguage).nullish(),
	price_lists: z.array(outPriceList).nullish(),
});
const outIssuedDocumentOptions = z.looseObject({
	fix_payments: z.boolean().nullish(),
	create_from: z.array(z.string()).nullish(),
	transform: z.boolean().nullish(),
	keep_copy: z.boolean().nullish(),
	join_type: z.string().nullish(),
});
const outSenderEmail = z.looseObject({
	id: reference.nullish(),
	email: z.string().nullish(),
});
const outEmailData = z.looseObject({
	recipient_email: z.string().nullish(),
	default_sender_email: z
		.looseObject({ id: reference.nullish(), email: z.string().nullish() })
		.nullish(),
	sender_emails_list: z.array(outSenderEmail).nullish(),
	cc_email: z.string().nullish(),
	subject: z.string().nullish(),
	body: z.string().nullish(),
	document_exists: z.boolean().nullish(),
	delivery_note_exists: z.boolean().nullish(),
	attachment_exists: z.boolean().nullish(),
	accompanying_invoice_exists: z.boolean().nullish(),
	default_attach_pdf: z.boolean().nullish(),
});
const inEmailSchedule = z.looseObject({
	sender_id: identifier.nullable().optional(),
	sender_email: z.string().nullable().optional(),
	recipient_email: z.string().nullable().optional(),
	subject: z.string().nullable().optional(),
	body: z.string().nullable().optional(),
	include: z
		.looseObject({
			document: z.boolean().nullable().optional(),
			delivery_note: z.boolean().nullable().optional(),
			attachment: z.boolean().nullable().optional(),
			accompanying_invoice: z.boolean().nullable().optional(),
		})
		.nullable()
		.optional(),
	attach_pdf: z.boolean().nullable().optional(),
	send_copy: z.boolean().nullable().optional(),
});
const inScheduleEmailRequest = z.looseObject({
	data: inEmailSchedule.optional(),
});
const inSendEInvoiceRequest = z.looseObject({
	data: z
		.looseObject({
			cassa_type: z.string().nullable().optional(),
			withholding_tax_causal: z.string().nullable().optional(),
		})
		.nullable()
		.optional(),
	options: z
		.looseObject({ dry_run: z.boolean().nullable().optional() })
		.nullable()
		.optional(),
});
const outEInvoiceRejectionReason = z.looseObject({
	reason: z.string().nullish(),
	ei_status: z.string().nullish(),
	solution: z.string().nullish(),
	code: z.string().nullish(),
	date: z.string().nullish(),
});
const outReceivedDocumentItemsListItem = z.looseObject({
	id: reference.nullish(),
	product_id: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	measure: z.string().nullish(),
	net_price: numeric.nullish(),
	category: z.string().nullish(),
	qty: numeric.nullish(),
	vat: outVatType.nullish(),
	stock: numeric.nullish(),
	deductibility_vat_percentage: numeric.nullish(),
});
const outReceivedDocumentPaymentsListItem = z.looseObject({
	id: reference.nullish(),
	amount: numeric.nullish(),
	due_date: z.string().nullish(),
	paid_date: z.string().nullish(),
	payment_terms: z
		.looseObject({ days: numeric.nullish(), type: z.string().nullish() })
		.nullish(),
	status: z.string().nullish(),
	payment_account: outPaymentAccount.nullish(),
});
const outReceivedDocument = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	entity: outEntity.nullish(),
	date: z.string().nullish(),
	category: z.string().nullish(),
	description: z.string().nullish(),
	amount_net: numeric.nullish(),
	amount_vat: numeric.nullish(),
	amount_withholding_tax: numeric.nullish(),
	amount_other_withholding_tax: numeric.nullish(),
	amount_gross: numeric.nullish(),
	amortization: numeric.nullish(),
	rc_center: z.string().nullish(),
	invoice_number: z.string().nullish(),
	is_marked: z.boolean().nullish(),
	is_detailed: z.boolean().nullish(),
	e_invoice: z.boolean().nullish(),
	next_due_date: z.string().nullish(),
	currency: outCurrency.nullish(),
	tax_deductibility: numeric.nullish(),
	vat_deductibility: numeric.nullish(),
	items_list: z.array(outReceivedDocumentItemsListItem).nullish(),
	payments_list: z.array(outReceivedDocumentPaymentsListItem).nullish(),
	attachment_url: z.string().nullish(),
	attachment_preview_url: z.string().nullish(),
	auto_calculate: z.boolean().nullish(),
	attachment_token: z.string().nullish(),
	locked: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	ei_reception_date: z.string().nullish(),
	is_from_pending_expenses: z.boolean().nullish(),
});
const inReceivedDocumentItemsListItem = z.looseObject({
	id: identifier.nullable().optional(),
	product_id: identifier.nullable().optional(),
	code: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	measure: z.string().nullable().optional(),
	net_price: z.number().nullable().optional(),
	category: z.string().nullable().optional(),
	qty: z.number().nullable().optional(),
	vat: inVatType.optional(),
	stock: z.number().nullable().optional(),
	deductibility_vat_percentage: z.number().nullable().optional(),
});
const inReceivedDocumentPaymentsListItem = z.looseObject({
	id: identifier.nullable().optional(),
	amount: z.number().nullable().optional(),
	due_date: z.string().nullable().optional(),
	paid_date: z.string().nullable().optional(),
	payment_terms: z
		.looseObject({
			days: z.number().int().nullable().optional(),
			type: z.enum(['standard', 'end_of_month']).optional(),
		})
		.nullable()
		.optional(),
	status: z.string().nullable().optional(),
	payment_account: inPaymentAccount.nullable().optional(),
});
const inReceivedDocument = z.looseObject({
	id: identifier.nullable().optional(),
	type: z
		.enum([
			'expense',
			'passive_credit_note',
			'passive_delivery_note',
			'self_invoice',
		])
		.optional(),
	entity: inEntity.optional(),
	date: z.string().nullable().optional(),
	category: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	amount_net: z.number().nullable().optional(),
	amount_vat: z.number().nullable().optional(),
	amount_withholding_tax: z.number().nullable().optional(),
	amount_other_withholding_tax: z.number().nullable().optional(),
	amount_gross: z.number().nullable().optional(),
	amortization: z.number().nullable().optional(),
	rc_center: z.string().nullable().optional(),
	invoice_number: z.string().nullable().optional(),
	is_marked: z.boolean().nullable().optional(),
	is_detailed: z.boolean().nullable().optional(),
	e_invoice: z.boolean().nullable().optional(),
	next_due_date: z.string().nullable().optional(),
	currency: inCurrency.optional(),
	tax_deductibility: z.number().nullable().optional(),
	vat_deductibility: z.number().nullable().optional(),
	items_list: z.array(inReceivedDocumentItemsListItem).nullable().optional(),
	payments_list: z
		.array(inReceivedDocumentPaymentsListItem)
		.nullable()
		.optional(),
	attachment_url: z.string().nullable().optional(),
	attachment_preview_url: z.string().nullable().optional(),
	auto_calculate: z.boolean().nullable().optional(),
	attachment_token: z.string().nullable().optional(),
	locked: z.boolean().nullable().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
	ei_reception_date: z.string().nullable().optional(),
	is_from_pending_expenses: z.boolean().nullable().optional(),
});
const inCreateReceivedDocumentRequest = z.looseObject({
	pending_id: identifier.nullable().optional(),
	data: inReceivedDocument.optional(),
});
const inModifyReceivedDocumentRequest = z.looseObject({
	data: inReceivedDocument.optional(),
});
const outAttachment = z.looseObject({
	filename: z.string().nullish(),
	attachment: z.string().nullish(),
});
const outPendingReceivedDocumentPaymentsListItem = z.looseObject({
	amount: numeric.nullish(),
	due_date: z.string().nullish(),
	paid_date: z.string().nullish(),
	payment_terms: z
		.looseObject({ days: numeric.nullish(), type: z.string().nullish() })
		.nullish(),
	status: z.string().nullish(),
	paid_with_ts_pay: z.boolean().nullish(),
	payment_account: outPaymentAccount.nullish(),
});
const outPendingReceivedDocument = z.looseObject({
	id: reference.nullish(),
	date: z.string().nullish(),
	subject: z.string().nullish(),
	filename: z.string().nullish(),
	type: z.string().nullish(),
	attachment_url: z.string().nullish(),
	amount_gross: numeric.nullish(),
	currency: outCurrency.nullish(),
	document_type: z.string().nullish(),
	supplier_name: z.string().nullish(),
	cost_center: z.string().nullish(),
	category: z.string().nullish(),
	other_attachments: z.array(outAttachment).nullish(),
	emssion_date: z.string().nullish(),
	payments_list: z.array(outPendingReceivedDocumentPaymentsListItem).nullish(),
	amount_net: numeric.nullish(),
	amount_vat: numeric.nullish(),
	import_error: z.string().nullish(),
	extracted_data: z
		.looseObject({
			mining: z.looseObject({ save_entity: z.boolean().nullish() }).nullish(),
		})
		.nullish(),
});
const inGetNewReceivedDocumentTotalsRequest = z.looseObject({
	data: inReceivedDocument.optional(),
});
const outReceivedDocumentTotals = z.looseObject({
	amount_net: numeric.nullish(),
	amount_vat: numeric.nullish(),
	amount_gross: numeric.nullish(),
	amount_withholding_tax: numeric.nullish(),
	amount_other_withholding_tax: numeric.nullish(),
	amount_due: numeric.nullish(),
	payments_sum: numeric.nullish(),
});
const inGetExistingReceivedDocumentTotalsRequest = z.looseObject({
	data: inReceivedDocument.optional(),
});
const outReceivedDocumentInfo = z.looseObject({
	default_values: z.looseObject({ detailed: z.boolean().nullish() }).nullish(),
	items_default_values: z.looseObject({ vat: numeric.nullish() }).nullish(),
	countries_list: z.array(z.string()).nullish(),
	currencies_list: z.array(outCurrency).nullish(),
	categories_list: z.array(z.string()).nullish(),
	payment_accounts_list: z.array(outPaymentAccount.nullable()).nullish(),
	vat_types_list: z.array(outVatType).nullish(),
});
const outReceiptItemsListItem = z.looseObject({
	id: reference.nullish(),
	amount_net: numeric.nullish(),
	amount_gross: numeric.nullish(),
	category: z.string().nullish(),
	vat: outVatType.nullish(),
});
const outReceipt = z.looseObject({
	id: reference.nullish(),
	date: z.string().nullish(),
	number: numeric.nullish(),
	numeration: z.string().nullish(),
	amount_net: numeric.nullish(),
	amount_vat: numeric.nullish(),
	amount_gross: numeric.nullish(),
	use_gross_prices: z.boolean().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
	rc_center: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	payment_account: outPaymentAccount.nullish(),
	items_list: z.array(outReceiptItemsListItem).nullish(),
});
const inReceiptItemsListItem = z.looseObject({
	id: identifier.nullable().optional(),
	amount_net: z.number().nullable().optional(),
	amount_gross: z.number().nullable().optional(),
	category: z.string().nullable().optional(),
	vat: inVatType.optional(),
});
const inReceipt = z.looseObject({
	id: identifier.nullable().optional(),
	date: z.string().nullable().optional(),
	number: z.number().nullable().optional(),
	numeration: z.string().nullable().optional(),
	amount_net: z.number().nullable().optional(),
	amount_vat: z.number().nullable().optional(),
	amount_gross: z.number().nullable().optional(),
	use_gross_prices: z.boolean().nullable().optional(),
	type: z.enum(['till_receipt', 'sales_receipt']).optional(),
	description: z.string().nullable().optional(),
	rc_center: z.string().nullable().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
	payment_account: inPaymentAccount.nullable().optional(),
	items_list: z.array(inReceiptItemsListItem).nullable().optional(),
});
const inCreateReceiptRequest = z.looseObject({
	data: inReceipt.optional(),
	autocomplete_number: z.boolean().nullable().optional(),
});
const inModifyReceiptRequest = z.looseObject({ data: inReceipt.optional() });
const outReceiptPreCreateInfo = z.looseObject({
	numerations: z
		.record(
			z.string(),
			z.record(
				z.string(),
				z.union([numeric, z.record(z.string(), z.json())]).nullable(),
			),
		)
		.nullish(),
	numerations_list: z.array(z.string()).nullish(),
	rc_centers_list: z.array(z.string()).nullish(),
	payment_accounts_list: z.array(outPaymentAccount.nullable()).nullish(),
	categories_list: z.array(z.string()).nullish(),
	vat_types_list: z.array(outVatType).nullish(),
});
const outMonthlyTotal = z.looseObject({
	net: numeric.nullish(),
	gross: numeric.nullish(),
	count: numeric.nullish(),
});
const outF24 = z.looseObject({
	id: reference.nullish(),
	due_date: z.string().nullish(),
	status: z.string().nullish(),
	payment_account: outPaymentAccount.nullish(),
	amount: numeric.nullish(),
	attachment_url: z.string().nullish(),
	description: z.string().nullish(),
});
const outListF24ResponseAggregatedData = z.looseObject({
	amount: numeric.nullish(),
});
const inF24 = z.looseObject({
	id: identifier.nullable().optional(),
	due_date: z.string().nullable().optional(),
	status: z.enum(['paid', 'not_paid', 'reversed']).optional(),
	payment_account: inPaymentAccount.nullable().optional(),
	amount: z.number().nullable().optional(),
	attachment_url: z.string().nullable().optional(),
	attachment_token: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
});
const inCreateF24Request = z.looseObject({ data: inF24.optional() });
const inModifyF24Request = z.looseObject({ data: inF24.optional() });
const outArchiveDocument = z.looseObject({
	id: reference.nullish(),
	date: z.string().nullish(),
	description: z.string().nullish(),
	attachment_url: z.string().nullish(),
	category: z.string().nullish(),
});
const inArchiveDocument = z.looseObject({
	id: identifier.nullable().optional(),
	date: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	attachment_url: z.string().nullable().optional(),
	category: z.string().nullable().optional(),
	attachment_token: z.string().nullable().optional(),
});
const inCreateArchiveDocumentRequest = z.looseObject({
	data: inArchiveDocument.optional(),
});
const inModifyArchiveDocumentRequest = z.looseObject({
	data: inArchiveDocument.optional(),
});
const outCashbookEntry = z.looseObject({
	id: reference.nullish(),
	date: z.string().nullish(),
	description: z.string().nullish(),
	kind: z.string().nullish(),
	type: z.string().nullish(),
	entity_name: z.string().nullish(),
	document: z
		.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			path: z.string().nullish(),
		})
		.nullish(),
	amount_in: numeric.nullish(),
	payment_account_in: outPaymentAccount.nullish(),
	amount_out: numeric.nullish(),
	payment_account_out: outPaymentAccount.nullish(),
});
const inCashbookEntry = z.looseObject({
	id: identifier.nullable().optional(),
	date: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	kind: z
		.enum([
			'cashbook',
			'issued_document',
			'received_document',
			'tax',
			'receipt',
			'ts_pay',
		])
		.optional(),
	type: z.enum(['in', 'out']).nullable().optional(),
	entity_name: z.string().nullable().optional(),
	document: z
		.looseObject({
			id: identifier.nullable().optional(),
			type: z.string().nullable().optional(),
			path: z.string().nullable().optional(),
		})
		.nullable()
		.optional(),
	amount_in: z.number().nullable().optional(),
	payment_account_in: inPaymentAccount.nullable().optional(),
	amount_out: z.number().nullable().optional(),
	payment_account_out: inPaymentAccount.nullable().optional(),
});
const inCreateCashbookEntryRequest = z.looseObject({
	data: inCashbookEntry.optional(),
});
const inModifyCashbookEntryRequest = z.looseObject({
	data: inCashbookEntry.optional(),
});
const outDetailedCountry = z.looseObject({
	name: z.string().nullish(),
	settings_name: z.string().nullish(),
	iso: z.string().nullish(),
	fiscal_iso: z.string().nullish(),
	uic: z.string().nullish(),
});
const outCity = z.looseObject({
	postal_code: z.string().nullish(),
	city: z.string().nullish(),
	province: z.string().nullish(),
});
const inCreatePaymentMethodRequest = z.looseObject({
	data: inPaymentMethod.nullable().optional(),
});
const inModifyPaymentMethodRequest = z.looseObject({
	data: inPaymentMethod.nullable().optional(),
});
const inCreatePaymentAccountRequest = z.looseObject({
	data: inPaymentAccount.nullable().optional(),
});
const inModifyPaymentAccountRequest = z.looseObject({
	data: inPaymentAccount.nullable().optional(),
});
const inCreateVatTypeRequest = z.looseObject({ data: inVatType.optional() });
const inModifyVatTypeRequest = z.looseObject({ data: inVatType.optional() });
const outEmailAttachment = z.looseObject({
	filename: z.string().nullish(),
	url: z.string().nullish(),
});
const outEmail = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	sent_date: z.string().nullish(),
	errors_count: numeric.nullish(),
	error_log: z.string().nullish(),
	from_email: z.string().nullish(),
	from_name: z.string().nullish(),
	to_email: z.string().nullish(),
	to_name: z.string().nullish(),
	subject: z.string().nullish(),
	content: z.string().nullish(),
	copy_to: z.string().nullish(),
	recipient_status: z.string().nullish(),
	recipient_date: z.string().nullish(),
	kind: z.string().nullish(),
	attachments: z.array(outEmailAttachment).nullish(),
});
const outPriceListItem = z.looseObject({ price: numeric.nullish() });
const outWebhooksSubscriptionConfig = z.looseObject({
	mapping: z.string().nullish(),
});
const outWebhooksSubscription = z.looseObject({
	id: reference.nullish(),
	sink: z.string().nullish(),
	verified: z.boolean().nullish(),
	types: z.array(z.string()).nullish(),
	config: outWebhooksSubscriptionConfig.nullish(),
	verification_method: z.string().nullish(),
});
const docVatType = z
	.looseObject({
		id: reference.nullish(),
		value: numeric.nullish(),
		description: z.string().nullish(),
		notes: z.string().nullish(),
		e_invoice: z.union([z.boolean(), z.string()]).nullish(),
		ei_type: z.union([z.string(), z.number()]).nullish(),
		ei_description: z.string().nullish(),
		editable: z.boolean().nullish(),
		is_disabled: z.boolean().nullish(),
		default: z.boolean().nullish(),
	})
	.nullable();
const docPaymentAccount = z
	.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.enum(['standard', 'bank']).nullish(),
		iban: z.string().nullish(),
		sia: z.string().nullish(),
		cuc: z.string().nullish(),
		virtual: z.boolean().nullish(),
	})
	.nullable();
const docPaymentMethodDetails = z.looseObject({
	title: z.string().nullish(),
	description: z.string().nullish(),
});
const docPaymentMethod = z
	.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.enum(['standard', 'riba']).nullish(),
		is_default: z.boolean().nullish(),
		default_payment_account: docPaymentAccount.nullish(),
		details: z.array(docPaymentMethodDetails).nullish(),
		bank_iban: z.string().nullish(),
		bank_name: z.string().nullish(),
		bank_beneficiary: z.string().nullish(),
		ei_payment_method: z.string().nullish(),
	})
	.nullable();
const docEntity = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	type: z.enum(['company', 'person', 'pa', 'condo']).nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	contact_person: z.string().nullish(),
	vat_number: z.string().nullish(),
	tax_code: z.string().nullish(),
	address_street: z.string().nullish(),
	address_postal_code: z.string().nullish(),
	address_city: z.string().nullish(),
	address_province: z.string().nullish(),
	address_extra: z.string().nullish(),
	country: z.string().nullish(),
	country_iso: z.string().nullish(),
	email: z.string().nullish(),
	certified_email: z.string().nullish(),
	phone: z.string().nullish(),
	fax: z.string().nullish(),
	notes: z.string().nullish(),
	default_payment_terms: numeric.nullish(),
	default_vat: docVatType.nullish(),
	default_payment_terms_type: z.enum(['standard', 'end_of_month']).nullish(),
	default_payment_method: docPaymentMethod.nullish(),
	bank_name: z.string().nullish(),
	bank_iban: z.string().nullish(),
	bank_swift_code: z.string().nullish(),
	shipping_address: z.string().nullish(),
	e_invoice: z.boolean().nullish(),
	ei_code: z.string().nullish(),
	has_intent_declaration: z.boolean().nullish(),
	intent_declaration_protocol_number: z.string().nullish(),
	intent_declaration_protocol_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const docCurrency = z.looseObject({
	id: reference.nullish(),
	symbol: z.string().nullish(),
	exchange_rate: z.string().nullish(),
	html_symbol: z.string().nullish(),
});
const docLanguage = z.looseObject({
	code: z.string().nullish(),
	name: z.string().nullish(),
});
const docIssuedDocumentItemsListItem = z.looseObject({
	id: reference.nullish(),
	product_id: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	description: z.string().nullish(),
	qty: numeric.nullish(),
	measure: z.string().nullish(),
	net_price: numeric.nullish(),
	gross_price: numeric.nullish(),
	vat: docVatType.nullish(),
	not_taxable: z.boolean().nullish(),
	apply_withholding_taxes: z.boolean().nullish(),
	discount: numeric.nullish(),
	discount_highlight: z.boolean().nullish(),
	in_dn: z.boolean().nullish(),
	stock: z.boolean().nullish(),
	ei_raw: z.record(z.string(), z.json()).nullish(),
});
const docIssuedDocumentPaymentsListItem = z.looseObject({
	id: reference.nullish(),
	due_date: z.string().nullish(),
	amount: numeric.nullish(),
	status: z.enum(['not_paid', 'paid', 'reversed']).nullish(),
	payment_account: docPaymentAccount.nullish(),
	paid_date: z.string().nullish(),
	ei_raw: z.record(z.string(), z.json()).nullish(),
	payment_terms: z
		.looseObject({
			days: numeric.nullish(),
			type: z.enum(['standard', 'end_of_month']).nullish(),
		})
		.nullish(),
});
const docDocumentTemplate = z.looseObject({
	id: reference.nullish(),
	privacy: z.string().nullish(),
	type: z.enum(['standard', 'delivery_note', 'accompanying_invoice']).nullish(),
	name: z.string().nullish(),
	can_disable_watermark: z.boolean().nullish(),
	author: z.string().nullish(),
	content: z.string().nullish(),
	supports_custom_taxable: z.boolean().nullish(),
});
const docIssuedDocument = z.looseObject({
	id: reference.nullish(),
	entity: docEntity.nullish(),
	type: z
		.enum([
			'invoice',
			'quote',
			'proforma',
			'receipt',
			'delivery_note',
			'credit_note',
			'order',
			'work_report',
			'supplier_order',
			'self_own_invoice',
			'self_supplier_invoice',
		])
		.nullish(),
	number: numeric.nullish(),
	numeration: z.string().nullish(),
	date: z.string().nullish(),
	year: numeric.nullish(),
	currency: docCurrency.nullish(),
	language: docLanguage.nullish(),
	subject: z.string().nullish(),
	visible_subject: z.string().nullish(),
	rc_center: z.string().nullish(),
	notes: z.string().nullish(),
	rivalsa: numeric.nullish(),
	cassa: numeric.nullish(),
	amount_cassa: numeric.nullish(),
	cassa_taxable: numeric.nullish(),
	amount_cassa_taxable: numeric.nullish(),
	cassa2: numeric.nullish(),
	amount_cassa2: numeric.nullish(),
	cassa2_taxable: numeric.nullish(),
	amount_cassa2_taxable: numeric.nullish(),
	global_cassa_taxable: numeric.nullish(),
	amount_global_cassa_taxable: numeric.nullish(),
	withholding_tax: numeric.nullish(),
	withholding_tax_taxable: numeric.nullish(),
	other_withholding_tax: numeric.nullish(),
	stamp_duty: numeric.nullish(),
	payment_method: docPaymentMethod.nullish(),
	use_split_payment: z.boolean().nullish(),
	use_gross_prices: z.boolean().nullish(),
	e_invoice: z.boolean().nullish(),
	ei_data: z
		.looseObject({
			vat_kind: z.enum(['I', 'D', 'S']).nullish(),
			original_document_type: z
				.enum(['ordine', 'contratto', 'convenzione'])
				.nullish(),
			od_number: z.string().nullish(),
			od_date: z.string().nullish(),
			cig: z.string().nullish(),
			cup: z.string().nullish(),
			payment_method: z.string().nullish(),
			bank_name: z.string().nullish(),
			bank_iban: z.string().nullish(),
			bank_beneficiary: z.string().nullish(),
			invoice_number: z.string().nullish(),
			invoice_date: z.string().nullish(),
		})
		.nullish(),
	ei_cassa_type: z.string().nullish(),
	ei_cassa2_type: z.string().nullish(),
	ei_withholding_tax_causal: z.string().nullish(),
	ei_other_withholding_tax_type: z.string().nullish(),
	ei_other_withholding_tax_causal: z.string().nullish(),
	items_list: z.array(docIssuedDocumentItemsListItem).nullish(),
	payments_list: z.array(docIssuedDocumentPaymentsListItem).nullish(),
	template: docDocumentTemplate.nullish(),
	delivery_note_template: docDocumentTemplate.nullish(),
	acc_inv_template: docDocumentTemplate.nullish(),
	h_margins: numeric.nullish(),
	v_margins: numeric.nullish(),
	show_payments: z.boolean().nullish(),
	show_payment_method: z.boolean().nullish(),
	show_totals: z.enum(['none', 'nets', 'all']).nullish(),
	show_notification_button: z.boolean().nullish(),
	show_tspay_button: z.boolean().nullish(),
	delivery_note: z.boolean().nullish(),
	accompanying_invoice: z.boolean().nullish(),
	dn_number: numeric.nullish(),
	dn_date: z.string().nullish(),
	dn_ai_packages_number: z.string().nullish(),
	dn_ai_weight: z.string().nullish(),
	dn_ai_causal: z.string().nullish(),
	dn_ai_destination: z.string().nullish(),
	dn_ai_transporter: z.string().nullish(),
	dn_ai_notes: z.string().nullish(),
	is_marked: z.boolean().nullish(),
	amount_net: numeric.nullish(),
	amount_vat: numeric.nullish(),
	amount_gross: numeric.nullish(),
	amount_due_discount: numeric.nullish(),
	amount_rivalsa: numeric.nullish(),
	amount_rivalsa_taxable: numeric.nullish(),
	amount_withholding_tax: numeric.nullish(),
	amount_withholding_tax_taxable: numeric.nullish(),
	amount_other_withholding_tax: numeric.nullish(),
	amount_other_withholding_tax_taxable: numeric.nullish(),
	amount_enasarco_taxable: numeric.nullish(),
	extra_data: z
		.looseObject({
			multifatture_sent: numeric.nullish(),
			ts_communication: z.boolean().nullish(),
			ts_flag_tipo_spesa: numeric.nullish(),
			ts_pagamento_tracciato: z.boolean().nullish(),
			ts_tipo_spesa: z.string().nullish(),
			ts_opposizione: z.boolean().nullish(),
			ts_status: numeric.nullish(),
			ts_file_id: reference.nullish(),
			ts_sent_date: z.string().nullish(),
			ts_full_amount: z.boolean().nullish(),
			imported_by: z.string().nullish(),
			debt_vat_detect: z.boolean().nullish(),
			revenue_detect: z.boolean().nullish(),
		})
		.nullish(),
	seen_date: z.string().nullish(),
	next_due_date: z.string().nullish(),
	url: z.string().nullish(),
	dn_url: z.string().nullish(),
	ai_url: z.string().nullish(),
	attachment_url: z.string().nullish(),
	ei_raw: z.record(z.string(), z.json()).nullish(),
	ei_status: z
		.enum([
			'attempt',
			'missing',
			'not_sent',
			'sent',
			'pending',
			'processing',
			'error',
			'discarded',
			'not_delivered',
			'accepted',
			'rejected',
			'no_response',
			'manual_accepted',
			'manual_rejected',
		])
		.nullish(),
	price_list_id: reference.nullish(),
	locked: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const docIssuedDocumentOptions = z.looseObject({
	fix_payments: z.boolean().nullish(),
	create_from: z.array(z.string()).nullish(),
	transform: z.boolean().nullish(),
	keep_copy: z.boolean().nullish(),
	join_type: z.string().nullish(),
});
const newDocument = z.looseObject({
	data: docIssuedDocument.optional(),
	options: docIssuedDocumentOptions.nullish(),
});

export const fattureincloudEndpointInputSchemas = {
	'user.get': z.strictObject({}),
	'user.listCompanies': z.strictObject({}),
	'company.get': z.strictObject({ company_id: segment }),
	'company.getPlanUsage': z.strictObject({
		company_id: segment,
		category: z.enum(['clients', 'suppliers', 'products', 'documents']),
	}),
	'company.getTaxProfile': z.strictObject({ company_id: segment }),
	'clients.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'clients.get': z.strictObject({
		company_id: segment,
		client_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'clients.create': z.strictObject({
		company_id: segment,
		body: inCreateClientRequest,
	}),
	'clients.update': z.strictObject({
		company_id: segment,
		client_id: segment,
		body: inModifyClientRequest,
	}),
	'clients.delete': z.strictObject({ company_id: segment, client_id: segment }),
	'suppliers.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'suppliers.get': z.strictObject({
		company_id: segment,
		supplier_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'suppliers.create': z.strictObject({
		company_id: segment,
		body: inCreateSupplierRequest,
	}),
	'suppliers.update': z.strictObject({
		company_id: segment,
		supplier_id: segment,
		body: inModifySupplierRequest,
	}),
	'suppliers.delete': z.strictObject({
		company_id: segment,
		supplier_id: segment,
	}),
	'clients.getCreateInfo': z.strictObject({ company_id: segment }),
	'products.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'products.get': z.strictObject({
		company_id: segment,
		product_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'products.create': z.strictObject({
		company_id: segment,
		body: inCreateProductRequest,
	}),
	'products.update': z.strictObject({
		company_id: segment,
		product_id: segment,
		body: inModifyProductRequest,
	}),
	'products.delete': z.strictObject({
		company_id: segment,
		product_id: segment,
	}),
	'issuedDocuments.list': z.strictObject({
		company_id: segment,
		type: z.enum([
			'invoice',
			'quote',
			'proforma',
			'receipt',
			'delivery_note',
			'credit_note',
			'order',
			'work_report',
			'supplier_order',
			'self_own_invoice',
			'self_supplier_invoice',
		]),
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
		inclusive: z.union([z.literal(0), z.literal(1)]).optional(),
	}),
	'issuedDocuments.get': z.strictObject({
		company_id: segment,
		document_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'issuedDocuments.create': z.strictObject({
		company_id: segment,
		body: newDocument.refine(
			(v) => !v.options?.transform || v.options.keep_copy === true,
			{ path: ['options', 'keep_copy'] },
		),
	}),
	'issuedDocuments.transform': z.strictObject({
		company_id: segment,
		body: newDocument.refine((v) => v.options?.transform === true, {
			path: ['options', 'transform'],
		}),
	}),
	'issuedDocuments.update': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inModifyIssuedDocumentRequest,
	}),
	'issuedDocuments.delete': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'issuedDocuments.previewTotals': z.strictObject({
		company_id: segment,
		body: inGetNewIssuedDocumentTotalsRequest,
	}),
	'issuedDocuments.previewUpdatedTotals': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inGetExistingIssuedDocumentTotalsRequest,
	}),
	'issuedDocuments.deleteAttachment': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'issuedDocuments.getCreateInfo': z.strictObject({
		company_id: segment,
		type: z.enum([
			'invoice',
			'quote',
			'proforma',
			'receipt',
			'delivery_note',
			'credit_note',
			'order',
			'work_report',
			'supplier_order',
			'self_own_invoice',
			'self_supplier_invoice',
		]),
	}),
	'issuedDocuments.previewTransform': z.strictObject({
		company_id: segment,
		original_document_id: identifier,
		new_type: z.string(),
		type: z.string().optional(),
		e_invoice: z.union([z.literal(0), z.literal(1)]).optional(),
		transform_keep_copy: z.union([z.literal(0), z.literal(1)]).optional(),
	}),
	'issuedDocuments.previewJoin': z.strictObject({
		company_id: segment,
		ids: identifier,
		group: z.union([z.literal(0), z.literal(1)]).optional(),
		type: z
			.enum(['delivery_notes', 'orders', 'quotes', 'work_reports'])
			.optional(),
	}),
	'issuedDocuments.getEmail': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'issuedDocuments.sendEmail': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inScheduleEmailRequest,
	}),
	'eInvoices.send': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inSendEInvoiceRequest,
	}),
	'eInvoices.verifyXml': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'eInvoices.getRejectionReason': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'receivedDocuments.list': z.strictObject({
		company_id: segment,
		type: z.enum([
			'expense',
			'passive_credit_note',
			'passive_delivery_note',
			'self_invoice',
		]),
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'receivedDocuments.get': z.strictObject({
		company_id: segment,
		document_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'receivedDocuments.create': z.strictObject({
		company_id: segment,
		body: inCreateReceivedDocumentRequest,
	}),
	'receivedDocuments.update': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inModifyReceivedDocumentRequest,
	}),
	'receivedDocuments.delete': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'receivedDocuments.listPending': z.strictObject({
		company_id: segment,
		type: z.enum(['agyo', 'mail', 'browser']),
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'receivedDocuments.getPending': z.strictObject({
		company_id: segment,
		document_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'receivedDocuments.previewTotals': z.strictObject({
		company_id: segment,
		body: inGetNewReceivedDocumentTotalsRequest,
	}),
	'receivedDocuments.previewUpdatedTotals': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inGetExistingReceivedDocumentTotalsRequest,
	}),
	'receivedDocuments.deleteAttachment': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'receivedDocuments.getCreateInfo': z.strictObject({
		company_id: segment,
		type: z.enum([
			'expense',
			'passive_credit_note',
			'passive_delivery_note',
			'self_invoice',
		]),
	}),
	'receipts.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		sort: z.string().optional(),
		q: z.string().optional(),
	}),
	'receipts.get': z.strictObject({
		company_id: segment,
		document_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'receipts.create': z.strictObject({
		company_id: segment,
		body: inCreateReceiptRequest,
	}),
	'receipts.update': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inModifyReceiptRequest,
	}),
	'receipts.delete': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'receipts.getCreateInfo': z.strictObject({ company_id: segment }),
	'receipts.getMonthlyTotals': z.strictObject({
		company_id: segment,
		type: z.enum(['sales_receipt', 'till_receipt']),
		year: z.string(),
	}),
	'f24.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'f24.get': z.strictObject({
		company_id: segment,
		document_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'f24.create': z.strictObject({
		company_id: segment,
		body: inCreateF24Request,
	}),
	'f24.update': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inModifyF24Request,
	}),
	'f24.delete': z.strictObject({ company_id: segment, document_id: segment }),
	'f24.deleteAttachment': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'archive.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'archive.get': z.strictObject({
		company_id: segment,
		document_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'archive.create': z.strictObject({
		company_id: segment,
		body: inCreateArchiveDocumentRequest,
	}),
	'archive.update': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inModifyArchiveDocumentRequest,
	}),
	'archive.delete': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'cashbook.list': z.strictObject({
		company_id: segment,
		date_from: z.string(),
		date_to: z.string(),
		year: z.number().int().optional(),
		type: z.enum(['all', 'in', 'out']).optional(),
		payment_account_id: identifier.optional(),
	}),
	'cashbook.get': z.strictObject({
		company_id: segment,
		document_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'cashbook.create': z.strictObject({
		company_id: segment,
		body: inCreateCashbookEntryRequest,
	}),
	'cashbook.update': z.strictObject({
		company_id: segment,
		document_id: segment,
		body: inModifyCashbookEntryRequest,
	}),
	'cashbook.delete': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'info.listCountries': z.strictObject({}),
	'info.listDetailedCountries': z.strictObject({}),
	'info.listCities': z.strictObject({
		postal_code: z.string().optional(),
		city: z.string().optional(),
	}),
	'info.listLanguages': z.strictObject({}),
	'info.listDefaultTemplates': z.strictObject({
		type: z
			.enum(['all', 'standard', 'delivery_note', 'accompanying_invoice'])
			.optional(),
		by_type: z.boolean().optional(),
	}),
	'info.listCurrencies': z.strictObject({}),
	'info.listMeasures': z.strictObject({}),
	'info.listDeliveryNoteReasons': z.strictObject({}),
	'info.listRevenueCenters': z.strictObject({ company_id: segment }),
	'info.listCostCenters': z.strictObject({ company_id: segment }),
	'info.listProductCategories': z.strictObject({
		company_id: segment,
		context: z.enum(['products', 'issued_documents', 'received_documents']),
	}),
	'info.listExpenseCategories': z.strictObject({ company_id: segment }),
	'info.listArchiveCategories': z.strictObject({ company_id: segment }),
	'paymentMethods.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
	}),
	'paymentMethods.get': z.strictObject({
		company_id: segment,
		payment_method_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'paymentMethods.create': z.strictObject({
		company_id: segment,
		body: inCreatePaymentMethodRequest,
	}),
	'paymentMethods.update': z.strictObject({
		company_id: segment,
		payment_method_id: segment,
		body: inModifyPaymentMethodRequest,
	}),
	'paymentMethods.delete': z.strictObject({
		company_id: segment,
		payment_method_id: segment,
	}),
	'paymentAccounts.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
	}),
	'paymentAccounts.get': z.strictObject({
		company_id: segment,
		payment_account_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'paymentAccounts.create': z.strictObject({
		company_id: segment,
		body: inCreatePaymentAccountRequest,
	}),
	'paymentAccounts.update': z.strictObject({
		company_id: segment,
		payment_account_id: segment,
		body: inModifyPaymentAccountRequest,
	}),
	'paymentAccounts.delete': z.strictObject({
		company_id: segment,
		payment_account_id: segment,
	}),
	'vatTypes.list': z.strictObject({
		company_id: segment,
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'vatTypes.get': z.strictObject({ company_id: segment, vat_type_id: segment }),
	'vatTypes.create': z.strictObject({
		company_id: segment,
		body: inCreateVatTypeRequest,
	}),
	'vatTypes.update': z.strictObject({
		company_id: segment,
		vat_type_id: segment,
		body: inModifyVatTypeRequest,
	}),
	'vatTypes.delete': z.strictObject({
		company_id: segment,
		vat_type_id: segment,
	}),
	'templates.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'templates.get': z.strictObject({
		company_id: segment,
		template_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
	}),
	'emails.list': z.strictObject({
		company_id: segment,
		fields: z.string().optional(),
		fieldset: z.enum(['basic', 'detailed', 'fic_view']).optional(),
		sort: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'priceLists.list': z.strictObject({ company_id: segment }),
	'priceLists.listItems': z.strictObject({
		company_id: segment,
		price_list_id: segment,
	}),
	'subscriptions.list': z.strictObject({ company_id: segment }),
	'subscriptions.get': z.strictObject({
		company_id: segment,
		subscription_id: segment,
	}),
	'subscriptions.create': z.strictObject({
		company_id: segment,
		body: z.strictObject({
			data: z.strictObject({
				sink: z
					.url()
					.refine((v) => v.startsWith('https://'), 'Use an https address'),
				types: z.array(eventType).min(1),
				verification_method: z.enum(['header', 'query']).optional(),
				config: z
					.strictObject({ mapping: z.enum(['binary', 'structured']) })
					.optional(),
			}),
		}),
	}),
	'subscriptions.update': z.strictObject({
		company_id: segment,
		subscription_id: segment,
		body: z.strictObject({
			data: z.strictObject({
				sink: z
					.url()
					.refine((v) => v.startsWith('https://'), 'Use an https address'),
				types: z.array(eventType).min(1),
				verification_method: z.enum(['header', 'query']).optional(),
				config: z
					.strictObject({ mapping: z.enum(['binary', 'structured']) })
					.optional(),
			}),
		}),
	}),
	'subscriptions.delete': z.strictObject({
		company_id: segment,
		subscription_id: segment,
	}),
	'subscriptions.verify': z.strictObject({
		company_id: segment,
		subscription_id: segment,
		body: z.strictObject({
			data: z.strictObject({
				verification_method: z.enum(['header', 'query']),
			}),
		}),
	}),
	'bin.listIssuedDocuments': z.strictObject({ company_id: segment }),
	'bin.getIssuedDocument': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'bin.deleteIssuedDocument': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'bin.recoverIssuedDocument': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'bin.listReceivedDocuments': z.strictObject({ company_id: segment }),
	'bin.getReceivedDocument': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'bin.deleteReceivedDocument': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
	'bin.recoverReceivedDocument': z.strictObject({
		company_id: segment,
		document_id: segment,
	}),
};
export const fattureincloudEndpointOutputSchemas = {
	'user.get': z.looseObject({
		data: outUser,
		info: z
			.looseObject({
				need_marketing_consents_confirmation: z.boolean().nullish(),
				need_password_change: z.boolean().nullish(),
				need_terms_of_service_confirmation: z.boolean().nullish(),
			})
			.nullish(),
		email_confirmation_state: z
			.looseObject({ need_confirmation: z.boolean().nullish() })
			.nullish(),
	}),
	'user.listCompanies': z.looseObject({
		data: z
			.looseObject({ companies: z.array(outCompany).nullish() })
			.nullable(),
	}),
	'company.get': z.looseObject({ data: outCompanyInfo }),
	'company.getPlanUsage': z.looseObject({ data: outCompanyPlanUsage }),
	'company.getTaxProfile': z.looseObject({ data: outTaxProfile }),
	'clients.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outClient).nullable(),
	}),
	'clients.get': z.looseObject({ data: outClient }),
	'clients.create': z.looseObject({ data: outClient }),
	'clients.update': z.looseObject({ data: outClient }),
	'clients.delete': z.null(),
	'suppliers.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outSupplier).nullable(),
	}),
	'suppliers.get': z.looseObject({ data: outSupplier }),
	'suppliers.create': z.looseObject({ data: outSupplier }),
	'suppliers.update': z.looseObject({ data: outSupplier }),
	'suppliers.delete': z.null(),
	'clients.getCreateInfo': z.looseObject({
		data: outEntityClientPreCreateInfo,
	}),
	'products.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outProduct).nullable(),
	}),
	'products.get': z.looseObject({ data: outProduct }),
	'products.create': z.looseObject({ data: outProduct }),
	'products.update': z.looseObject({ data: outProduct }),
	'products.delete': z.null(),
	'issuedDocuments.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outIssuedDocument).nullable(),
	}),
	'issuedDocuments.get': z.looseObject({ data: outIssuedDocument }),
	'issuedDocuments.create': z.looseObject({ data: outIssuedDocument }),
	'issuedDocuments.transform': z.looseObject({ data: outIssuedDocument }),
	'issuedDocuments.update': z.looseObject({ data: outIssuedDocument }),
	'issuedDocuments.delete': z.null(),
	'issuedDocuments.previewTotals': z.looseObject({
		data: outIssuedDocumentTotals,
	}),
	'issuedDocuments.previewUpdatedTotals': z.looseObject({
		data: outIssuedDocumentTotals,
	}),
	'issuedDocuments.deleteAttachment': z.null(),
	'issuedDocuments.getCreateInfo': z.looseObject({
		data: outIssuedDocumentPreCreateInfo,
	}),
	'issuedDocuments.previewTransform': z.looseObject({
		data: docIssuedDocument,
		options: docIssuedDocumentOptions.nullish(),
	}),
	'issuedDocuments.previewJoin': z.looseObject({
		data: docIssuedDocument,
		options: docIssuedDocumentOptions.nullish(),
	}),
	'issuedDocuments.getEmail': z.looseObject({ data: outEmailData }),
	'issuedDocuments.sendEmail': z.null(),
	'eInvoices.send': z.looseObject({
		data: z
			.looseObject({ name: z.string().nullish(), date: z.string().nullish() })
			.nullable(),
	}),
	'eInvoices.verifyXml': z.looseObject({
		data: z.looseObject({ success: z.boolean().nullish() }).nullable(),
	}),
	'eInvoices.getRejectionReason': z.looseObject({
		data: outEInvoiceRejectionReason,
	}),
	'receivedDocuments.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outReceivedDocument).nullable(),
	}),
	'receivedDocuments.get': z.looseObject({ data: outReceivedDocument }),
	'receivedDocuments.create': z.looseObject({ data: outReceivedDocument }),
	'receivedDocuments.update': z.looseObject({ data: outReceivedDocument }),
	'receivedDocuments.delete': z.null(),
	'receivedDocuments.listPending': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outPendingReceivedDocument).nullable(),
	}),
	'receivedDocuments.getPending': z.looseObject({
		data: outPendingReceivedDocument,
	}),
	'receivedDocuments.previewTotals': z.looseObject({
		data: outReceivedDocumentTotals,
	}),
	'receivedDocuments.previewUpdatedTotals': z.looseObject({
		data: outReceivedDocumentTotals,
	}),
	'receivedDocuments.deleteAttachment': z.null(),
	'receivedDocuments.getCreateInfo': z.looseObject({
		data: outReceivedDocumentInfo,
	}),
	'receipts.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outReceipt).nullable(),
	}),
	'receipts.get': z.looseObject({ data: outReceipt }),
	'receipts.create': z.looseObject({ data: outReceipt }),
	'receipts.update': z.looseObject({ data: outReceipt }),
	'receipts.delete': z.null(),
	'receipts.getCreateInfo': z.looseObject({ data: outReceiptPreCreateInfo }),
	'receipts.getMonthlyTotals': z.looseObject({
		data: z.array(outMonthlyTotal).nullable(),
	}),
	'f24.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outF24).nullable(),
		aggregated_data: outListF24ResponseAggregatedData.nullish(),
	}),
	'f24.get': z.looseObject({ data: outF24 }),
	'f24.create': z.looseObject({ data: outF24 }),
	'f24.update': z.looseObject({ data: outF24 }),
	'f24.delete': z.null(),
	'f24.deleteAttachment': z.null(),
	'archive.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outArchiveDocument).nullable(),
	}),
	'archive.get': z.looseObject({ data: outArchiveDocument }),
	'archive.create': z.looseObject({ data: outArchiveDocument }),
	'archive.update': z.looseObject({ data: outArchiveDocument }),
	'archive.delete': z.null(),
	'cashbook.list': z.looseObject({
		data: z.array(outCashbookEntry).nullable(),
	}),
	'cashbook.get': z.looseObject({ data: outCashbookEntry }),
	'cashbook.create': z.looseObject({ data: outCashbookEntry }),
	'cashbook.update': z.looseObject({ data: outCashbookEntry }),
	'cashbook.delete': z.null(),
	'info.listCountries': z.looseObject({ data: z.array(z.string()).nullable() }),
	'info.listDetailedCountries': z.looseObject({
		data: z.array(outDetailedCountry),
	}),
	'info.listCities': z.looseObject({ data: z.array(outCity).nullable() }),
	'info.listLanguages': z.looseObject({
		data: z.array(outLanguage).nullable(),
	}),
	'info.listDefaultTemplates': z.union([
		z.looseObject({ data: z.array(outDocumentTemplate).nullable() }),
		z.looseObject({ data: z.record(z.string(), z.json()) }),
	]),
	'info.listCurrencies': z.looseObject({
		data: z.array(outCurrency).nullable(),
	}),
	'info.listMeasures': z.looseObject({ data: z.array(z.string()).nullable() }),
	'info.listDeliveryNoteReasons': z.looseObject({
		data: z.array(z.string()).nullable(),
	}),
	'info.listRevenueCenters': z.looseObject({
		data: z.array(z.string()).nullable(),
	}),
	'info.listCostCenters': z.looseObject({
		data: z.array(z.string()).nullable(),
	}),
	'info.listProductCategories': z.looseObject({
		data: z.array(z.string()).nullable(),
	}),
	'info.listExpenseCategories': z.looseObject({
		data: z.array(z.string()).nullable(),
	}),
	'info.listArchiveCategories': z.looseObject({
		data: z.array(z.string()).nullable(),
	}),
	'paymentMethods.list': z.looseObject({
		data: z.array(outPaymentMethod.nullable()).nullable(),
	}),
	'paymentMethods.get': z.looseObject({ data: outPaymentMethod.nullable() }),
	'paymentMethods.create': z.looseObject({ data: outPaymentMethod.nullable() }),
	'paymentMethods.update': z.looseObject({ data: outPaymentMethod.nullable() }),
	'paymentMethods.delete': z.null(),
	'paymentAccounts.list': z.looseObject({
		data: z.array(outPaymentAccount.nullable()).nullable(),
	}),
	'paymentAccounts.get': z.looseObject({ data: outPaymentAccount.nullable() }),
	'paymentAccounts.create': z.looseObject({
		data: outPaymentAccount.nullable(),
	}),
	'paymentAccounts.update': z.looseObject({
		data: outPaymentAccount.nullable(),
	}),
	'paymentAccounts.delete': z.null(),
	'vatTypes.list': z.looseObject({ data: z.array(outVatType).nullable() }),
	'vatTypes.get': z.looseObject({ data: outVatType }),
	'vatTypes.create': z.looseObject({ data: outVatType }),
	'vatTypes.update': z.looseObject({ data: outVatType }),
	'vatTypes.delete': z.null(),
	'templates.list': z.looseObject({
		data: z.array(outDocumentTemplate).nullable(),
	}),
	'templates.get': z.looseObject({ data: outDocumentTemplate }),
	'emails.list': z.looseObject({
		current_page: numeric.nullish(),
		first_page_url: z.string().nullish(),
		from: numeric.nullish(),
		last_page: numeric.nullish(),
		last_page_url: z.string().nullish(),
		next_page_url: z.string().nullish(),
		path: z.string().nullish(),
		per_page: numeric.nullish(),
		prev_page_url: z.string().nullish(),
		to: numeric.nullish(),
		total: numeric.nullish(),
		data: z.array(outEmail),
	}),
	'priceLists.list': z.looseObject({ data: z.array(outPriceList) }),
	'priceLists.listItems': z.looseObject({
		data: z.record(z.string(), outPriceListItem),
	}),
	'subscriptions.list': z.looseObject({
		data: z.array(outWebhooksSubscription),
	}),
	'subscriptions.get': z.looseObject({ data: outWebhooksSubscription }),
	'subscriptions.create': z.looseObject({
		data: outWebhooksSubscription,
		warnings: z.union([z.array(z.string()), z.string()]).nullish(),
	}),
	'subscriptions.update': z.looseObject({
		data: outWebhooksSubscription,
		warnings: z.union([z.array(z.string()), z.string()]).nullish(),
	}),
	'subscriptions.delete': z.null(),
	'subscriptions.verify': z.null(),
	'bin.listIssuedDocuments': z.looseObject({
		data: z.array(outIssuedDocument),
	}),
	'bin.getIssuedDocument': z.looseObject({ data: outIssuedDocument }),
	'bin.deleteIssuedDocument': z.null(),
	'bin.recoverIssuedDocument': z.null(),
	'bin.listReceivedDocuments': z.looseObject({
		data: z.array(outReceivedDocument),
	}),
	'bin.getReceivedDocument': z.looseObject({ data: outReceivedDocument }),
	'bin.deleteReceivedDocument': z.null(),
	'bin.recoverReceivedDocument': z.null(),
};
