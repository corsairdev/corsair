// Generated from Pennylane's OpenAPI spec (https://pennylane.readme.io/reference/getme,
// fetched 2026-12-11); pennylane-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PennylaneJsonValue =
	| null
	| boolean
	| number
	| string
	| PennylaneJsonValue[]
	| { [key: string]: PennylaneJsonValue | undefined };

export const PENNYLANE_OPERATION_IDS = [
	'bankAccounts.create',
	'bankAccounts.get',
	'bankAccounts.list',
	'company.get',
	'customerInvoices.create',
	'customerInvoices.createComments',
	'customerInvoices.createMatchedTransactions',
	'customerInvoices.delete',
	'customerInvoices.deleteMatchedTransactions',
	'customerInvoices.finalize',
	'customerInvoices.get',
	'customerInvoices.list',
	'customerInvoices.listAppendices',
	'customerInvoices.listCategories',
	'customerInvoices.listComments',
	'customerInvoices.listCustomHeaderFields',
	'customerInvoices.listInstallments',
	'customerInvoices.listInvoiceLineSections',
	'customerInvoices.listInvoiceLines',
	'customerInvoices.listMatchedTransactions',
	'customerInvoices.listPayments',
	'customerInvoices.updateCategories',
	'customers.create',
	'customers.createContacts',
	'customers.deleteContacts',
	'customers.get',
	'customers.getContacts',
	'customers.list',
	'customers.listCategories',
	'customers.listContacts',
	'customers.listElectronicBillingAddresses',
	'customers.update',
	'customers.updateCategories',
	'customers.updateContacts',
	'journals.create',
	'journals.get',
	'journals.list',
	'ledgerAccounts.create',
	'ledgerAccounts.get',
	'ledgerAccounts.list',
	'ledgerEntries.create',
	'ledgerEntries.get',
	'ledgerEntries.list',
	'ledgerEntries.listDmsFiles',
	'ledgerEntries.listLedgerEntryLines',
	'ledgerEntries.update',
	'ledgerEntryLines.createLettering',
	'ledgerEntryLines.deleteLettering',
	'ledgerEntryLines.get',
	'ledgerEntryLines.list',
	'ledgerEntryLines.listCategories',
	'ledgerEntryLines.listLetteredLedgerEntryLines',
	'ledgerEntryLines.updateCategories',
	'products.create',
	'products.get',
	'products.list',
	'products.update',
	'quotes.create',
	'quotes.get',
	'quotes.listAppendices',
	'quotes.listInvoiceLineSections',
	'quotes.listInvoiceLines',
	'supplierInvoices.createLinkedPurchaseRequests',
	'supplierInvoices.createMatchedTransactions',
	'supplierInvoices.deleteMatchedTransactions',
	'supplierInvoices.get',
	'supplierInvoices.list',
	'supplierInvoices.listCategories',
	'supplierInvoices.listInvoiceLines',
	'supplierInvoices.listMatchedTransactions',
	'supplierInvoices.listPayments',
	'supplierInvoices.update',
	'supplierInvoices.updateCategories',
	'supplierInvoices.updateEInvoiceStatus',
	'suppliers.create',
	'suppliers.get',
	'suppliers.list',
	'suppliers.listCategories',
	'suppliers.update',
	'suppliers.updateCategories',
	'transactions.create',
	'transactions.get',
	'transactions.list',
	'transactions.listCategories',
	'transactions.listMatchedInvoices',
	'transactions.updateCategories',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
] as const;

export type PennylaneOperationId = (typeof PENNYLANE_OPERATION_IDS)[number];

export type PennylaneOperationInputs = {
	'bankAccounts.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** ID of the bank establishment. If not provided, `Other` establishment will be used. */
		bank_establishment_id?: number;
		/** The name of the bank account */
		name: string;
		/** International Bank Account Number (IBAN) */
		iban?: string;
		/** Bank Identifier Code (BIC) */
		bic?: string;
		currency?:
			| 'EUR'
			| 'USD'
			| 'GBP'
			| 'AED'
			| 'AFN'
			| 'ALL'
			| 'AMD'
			| 'ANG'
			| 'AOA'
			| 'ARS'
			| 'AUD'
			| 'AWG'
			| 'AZN'
			| 'BAM'
			| 'BBD'
			| 'BDT'
			| 'BGN'
			| 'BHD'
			| 'BIF'
			| 'BMD'
			| 'BND'
			| 'BOB'
			| 'BRL'
			| 'BSD'
			| 'BTN'
			| 'BWP'
			| 'BYN'
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHE'
			| 'CHF'
			| 'CLF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'FJD'
			| 'FKP'
			| 'GEL'
			| 'GGP'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'IMP'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JEP'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
			| 'KPW'
			| 'KRW'
			| 'KWD'
			| 'KYD'
			| 'KZT'
			| 'LAK'
			| 'LBP'
			| 'LKR'
			| 'LRD'
			| 'LSL'
			| 'LTL'
			| 'LVL'
			| 'LYD'
			| 'MAD'
			| 'MDL'
			| 'MGA'
			| 'MKD'
			| 'MMK'
			| 'MNT'
			| 'MOP'
			| 'MRO'
			| 'MRU'
			| 'MUR'
			| 'MVR'
			| 'MWK'
			| 'MXN'
			| 'MYR'
			| 'MZN'
			| 'NAD'
			| 'NGN'
			| 'NIO'
			| 'NOK'
			| 'NPR'
			| 'NZD'
			| 'OMR'
			| 'PAB'
			| 'PEN'
			| 'PGK'
			| 'PHP'
			| 'PKR'
			| 'PLN'
			| 'PYG'
			| 'QAR'
			| 'RON'
			| 'RSD'
			| 'RUB'
			| 'RWF'
			| 'SAR'
			| 'SBD'
			| 'SCR'
			| 'SDG'
			| 'SEK'
			| 'SGD'
			| 'SHP'
			| 'SLL'
			| 'SLE'
			| 'SOS'
			| 'SRD'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMT'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VES'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XDR'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWL';
		/** - `current`: Deprecated. This value will be removed in a future version. Please use `checking` instead. */
		account_type?:
			| 'current'
			| 'card'
			| 'savings'
			| 'shares'
			| 'loan'
			| 'life_insurance'
			| 'other'
			| 'checking';
	};
	'bankAccounts.get': {
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'bankAccounts.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'company.get': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data:
			| {
					/** Invoice date (ISO 8601) */
					date: string;
					/** Invoice payment deadline (ISO 8601) */
					deadline: string;
					/** Customer identifier */
					customer_id: number;
					/** The customer invoice template ID */
					customer_invoice_template_id?: number;
					/** Type of sale printed on the invoice (Type de vente). `goods` is a supply of goods, `services` is a supply of services, and `goods_and_services` is both. `null` means the type has not been chosen. This is not invoice line `substance`. Omit this field to keep the invoice template default on… */
					sale_type?:
						| 'goods'
						| 'services'
						| 'goods_and_services'
						| never
						| null;
					/** For example, the contact details of the person to contact */
					pdf_invoice_free_text?: string | null;
					/** Invoice title */
					pdf_invoice_subject?: string | null;
					/** Invoice description. Maximum 5,000 characters. */
					pdf_description?: string | null;
					currency?:
						| 'EUR'
						| 'USD'
						| 'GBP'
						| 'AED'
						| 'AFN'
						| 'ALL'
						| 'AMD'
						| 'ANG'
						| 'AOA'
						| 'ARS'
						| 'AUD'
						| 'AWG'
						| 'AZN'
						| 'BAM'
						| 'BBD'
						| 'BDT'
						| 'BGN'
						| 'BHD'
						| 'BIF'
						| 'BMD'
						| 'BND'
						| 'BOB'
						| 'BRL'
						| 'BSD'
						| 'BTN'
						| 'BWP'
						| 'BYN'
						| 'BYR'
						| 'BZD'
						| 'CAD'
						| 'CDF'
						| 'CHE'
						| 'CHF'
						| 'CLF'
						| 'CLP'
						| 'CNY'
						| 'COP'
						| 'CRC'
						| 'CUC'
						| 'CUP'
						| 'CVE'
						| 'CZK'
						| 'DJF'
						| 'DKK'
						| 'DOP'
						| 'DZD'
						| 'EGP'
						| 'ERN'
						| 'ETB'
						| 'FJD'
						| 'FKP'
						| 'GEL'
						| 'GGP'
						| 'GHS'
						| 'GIP'
						| 'GMD'
						| 'GNF'
						| 'GTQ'
						| 'GYD'
						| 'HKD'
						| 'HNL'
						| 'HRK'
						| 'HTG'
						| 'HUF'
						| 'IDR'
						| 'ILS'
						| 'IMP'
						| 'INR'
						| 'IQD'
						| 'IRR'
						| 'ISK'
						| 'JEP'
						| 'JMD'
						| 'JOD'
						| 'JPY'
						| 'KES'
						| 'KGS'
						| 'KHR'
						| 'KMF'
						| 'KPW'
						| 'KRW'
						| 'KWD'
						| 'KYD'
						| 'KZT'
						| 'LAK'
						| 'LBP'
						| 'LKR'
						| 'LRD'
						| 'LSL'
						| 'LTL'
						| 'LVL'
						| 'LYD'
						| 'MAD'
						| 'MDL'
						| 'MGA'
						| 'MKD'
						| 'MMK'
						| 'MNT'
						| 'MOP'
						| 'MRO'
						| 'MRU'
						| 'MUR'
						| 'MVR'
						| 'MWK'
						| 'MXN'
						| 'MYR'
						| 'MZN'
						| 'NAD'
						| 'NGN'
						| 'NIO'
						| 'NOK'
						| 'NPR'
						| 'NZD'
						| 'OMR'
						| 'PAB'
						| 'PEN'
						| 'PGK'
						| 'PHP'
						| 'PKR'
						| 'PLN'
						| 'PYG'
						| 'QAR'
						| 'RON'
						| 'RSD'
						| 'RUB'
						| 'RWF'
						| 'SAR'
						| 'SBD'
						| 'SCR'
						| 'SDG'
						| 'SEK'
						| 'SGD'
						| 'SHP'
						| 'SLL'
						| 'SLE'
						| 'SOS'
						| 'SRD'
						| 'STD'
						| 'SVC'
						| 'SYP'
						| 'SZL'
						| 'THB'
						| 'TJS'
						| 'TMT'
						| 'TND'
						| 'TOP'
						| 'TRY'
						| 'TTD'
						| 'TWD'
						| 'TZS'
						| 'UAH'
						| 'UGX'
						| 'UYU'
						| 'UZS'
						| 'VEF'
						| 'VES'
						| 'VND'
						| 'VUV'
						| 'WST'
						| 'XAF'
						| 'XCD'
						| 'XDR'
						| 'XOF'
						| 'XPF'
						| 'YER'
						| 'ZAR'
						| 'ZMK'
						| 'ZMW'
						| 'ZWL';
					/** Additional details. maximum 20,000 characters. */
					special_mention?: string | null;
					/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
					language?: 'fr_FR' | 'en_GB' | 'de_DE' | 'es_ES';
					discount?: {
						/** Discount type. - absolute if it is an amount - relative if it is a percentage */
						type: 'absolute' | 'relative';
						/** Discount value on the total amount before tax of the invoice */
						value: string;
					};
					invoice_line_sections?: Array<{
						/** Title of the invoice line section */
						title?: string;
						/** Description of the invoice line section */
						description?: string;
						/** Sections are displayed from the lowest rank to the highest. Each rank must be unique. The minimum rank is 0. */
						rank: number;
					}>;
					/** Custom label for the invoice used on accounting (ledger) entries. If not provided, Pennylane generates a label automatically. */
					label?: string | null;
					/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are accepted. Custom fields left out… */
					custom_fields?: Array<{
						/** The `api_name` of the custom field */
						name: string;
						/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
						value: string | null | Array<string>;
					}>;
					/** A unique external reference you can provide to track this customer invoice. If not provided, Pennylane will generate an identifier for you. */
					external_reference?: string;
					/** Buyer's purchase order reference (e-invoice field BT-13). Maximum 50 characters. */
					purchase_order_reference?: string | null;
					/** Contract reference (e-invoice field BT-12). Maximum 50 characters. */
					contract_reference?: string | null;
					/** Seller's sales order reference (e-invoice field BT-14). Maximum 50 characters. */
					sales_order_reference?: string | null;
					/** Indicates if the invoice is in draft status (has not been finalized) */
					draft: true;
					invoice_lines: Array<
						| {
								/** The product ID. Auto-fills label, raw_currency_unit_price, unit, vat_rate, and ledger_account_id from the product. */
								product_id: number;
								/** Line item label */
								label?: string;
								/** The ledger account ID */
								ledger_account_id?: number;
								substance?: 'goods' | ('services' & PennylaneJsonValue);
								/** The unit price excluding taxes (undiscounted if a discount is set). Can be set up to 6 decimals. */
								raw_currency_unit_price?: string;
								/** Line item unit (type of unit) */
								unit?: string;
								/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
								vat_rate?:
									| 'FR_1_05'
									| 'FR_1_75'
									| 'FR_09'
									| 'FR_21'
									| 'FR_40'
									| 'FR_50'
									| 'FR_55'
									| 'FR_60'
									| 'FR_65'
									| 'FR_85'
									| 'FR_92'
									| 'FR_100'
									| 'FR_130'
									| 'FR_15_385'
									| 'FR_160'
									| 'FR_196'
									| 'FR_200'
									| 'AD_10'
									| 'AD_45'
									| 'AD_95'
									| 'AT_100'
									| 'AT_130'
									| 'AT_190'
									| 'AT_200'
									| 'BE_60'
									| 'BE_120'
									| 'BE_210'
									| 'BG_90'
									| 'BG_200'
									| 'CH_25'
									| 'CH_37'
									| 'CH_77'
									| 'CH_26'
									| 'CH_38'
									| 'CH_81'
									| 'CY_30'
									| 'CY_50'
									| 'CY_80'
									| 'CY_90'
									| 'CY_190'
									| 'CZ_100'
									| 'CZ_120'
									| 'CZ_150'
									| 'CZ_210'
									| 'DE_70'
									| 'DE_190'
									| 'DK_250'
									| 'EE_90'
									| 'EE_200'
									| 'EE_220'
									| 'EE_240'
									| 'ES_40'
									| 'ES_70'
									| 'ES_100'
									| 'ES_210'
									| 'FI_100'
									| 'FI_135'
									| 'FI_140'
									| 'FI_240'
									| 'FI_255'
									| 'GB_50'
									| 'GB_200'
									| 'GR_60'
									| 'GR_130'
									| 'GR_170'
									| 'GR_240'
									| 'GR_40'
									| 'HR_50'
									| 'HR_130'
									| 'HR_250'
									| 'HU_50'
									| 'HU_180'
									| 'HU_270'
									| 'IE_48'
									| 'IE_90'
									| 'IE_135'
									| 'IE_210'
									| 'IE_230'
									| 'IT_40'
									| 'IT_50'
									| 'IT_100'
									| 'IT_220'
									| 'LT_50'
									| 'LT_90'
									| 'LT_120'
									| 'LT_210'
									| 'LU_30'
									| 'LU_70'
									| 'LU_80'
									| 'LU_120'
									| 'LU_130'
									| 'LU_140'
									| 'LU_160'
									| 'LU_170'
									| 'LV_50'
									| 'LV_120'
									| 'LV_210'
									| 'MC_09'
									| 'MC_21'
									| 'MC_55'
									| 'MC_85'
									| 'MC_100'
									| 'MC_200'
									| 'MT_50'
									| 'MT_70'
									| 'MT_120'
									| 'MT_180'
									| 'MU_150'
									| 'NL_90'
									| 'NL_210'
									| 'PL_50'
									| 'PL_80'
									| 'PL_230'
									| 'PT_60'
									| 'PT_130'
									| 'PT_160'
									| 'PT_180'
									| 'PT_220'
									| 'PT_230'
									| 'RO_50'
									| 'RO_90'
									| 'RO_110'
									| 'RO_190'
									| 'RO_210'
									| 'SE_60'
									| 'SE_120'
									| 'SE_250'
									| 'SI_50'
									| 'SI_95'
									| 'SI_220'
									| 'SK_50'
									| 'SK_100'
									| 'SK_190'
									| 'SK_200'
									| 'SK_230'
									| 'NO_120'
									| 'NO_150'
									| 'NO_250'
									| 'DE_70_BU0002'
									| 'DE_190_BU0003'
									| 'DE_70_BU0008'
									| 'DE_190_BU0009'
									| 'DE_intracom_70_BU0012'
									| 'DE_intracom_190_BU0013'
									| 'DE_190_electronic_BU0226'
									| 'exempt'
									| 'DE_intracom_exempt_BU0011'
									| 'DE_intracom_exempt_BU0047'
									| 'DE_intracom_exempt_BU0233'
									| 'DE_exempt_BU0001'
									| 'DE_exempt_BU0181'
									| 'DE_exempt_BU0490'
									| 'intracom_21'
									| 'intracom_55'
									| 'intracom_85'
									| 'intracom_100'
									| 'crossborder'
									| 'ES_intracom_sales_goods'
									| 'ES_intracom_sales_services'
									| 'DE_intracom_70_BU0018'
									| 'DE_intracom_190_BU0019'
									| 'DE_intracom_190_BU0506'
									| 'extracom'
									| 'DE_extracom_BU0173'
									| 'DE_extracom_BU0191'
									| 'DE_extracom_190_BU0511'
									| 'ES_isp_sales'
									| 'ES_suplido'
									| 'FR_21_construction'
									| 'FR_85_construction'
									| 'FR_100_construction'
									| 'FR_200_construction'
									| 'DE_exempt_construction_BU0046'
									| 'DE_70_construction_BU0091'
									| 'DE_190_construction_BU0094'
									| 'DE_190_construction_BU0526'
									| 'DE_190_construction_BU0546'
									| 'ES_isp_purchases_210'
									| 'ES_isp_purchases_100'
									| 'mixed';
								/** Line item quantity (number of items) */
								quantity: number;
								/** Has to correspond to the rank number of a line items section in which the line item should be */
								section_rank?: number;
								discount?: {
									/** Discount type. - absolute if it is an amount - relative if it is a percentage */
									type: 'absolute' | 'relative';
									value: string & PennylaneJsonValue;
								};
								/** The description of the invoice line */
								description?: string | null;
								/** Values of the invoice line custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. Only custom fields shown on invoice lines are accepted. Custom fields left out keep their value, and a `null` value clears the field. */
								custom_fields?: Array<{
									/** The `api_name` of the custom field */
									name: string;
									/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
									value: string | null | Array<string>;
								}>;
								/** EAN code of the item sold on the line, 8 or 13 digits. Not allowed when the line's product has an EAN code (the request returns 422). Requires the purchase product catalog in the company plan and the advanced products and services catalog module; check `invoice_line_ean_code` on `GET… */
								ean_code?: string | null;
								performance_period?:
									| {
											/** Start date of the performance period (ISO 8601). Null for single-date types (`delivery_date`, `service_date`), required otherwise. */
											start_date?: string | null;
											/** End date of the performance period (ISO 8601) */
											end_date: string;
											/** Whether the performance period represents a single date or a range, and whether it is a delivery or service. - delivery_date: single delivery date (end_date only) - service_date: single service date (end_date only) - delivery_period: delivery date range (start_date and end_date) -… */
											date_type:
												| 'delivery_date'
												| 'service_date'
												| 'delivery_period'
												| 'service_period';
									  }
									| never
									| null;
						  }
						| {
								/** Line item label */
								label: string;
								/** The ledger account ID */
								ledger_account_id?: number;
								substance?: 'goods' | ('services' & PennylaneJsonValue);
								/** The unit price excluding taxes (undiscounted if a discount is set). Can be set up to 6 decimals. */
								raw_currency_unit_price: string;
								/** Line item unit (type of unit) */
								unit: string;
								/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
								vat_rate:
									| 'FR_1_05'
									| 'FR_1_75'
									| 'FR_09'
									| 'FR_21'
									| 'FR_40'
									| 'FR_50'
									| 'FR_55'
									| 'FR_60'
									| 'FR_65'
									| 'FR_85'
									| 'FR_92'
									| 'FR_100'
									| 'FR_130'
									| 'FR_15_385'
									| 'FR_160'
									| 'FR_196'
									| 'FR_200'
									| 'AD_10'
									| 'AD_45'
									| 'AD_95'
									| 'AT_100'
									| 'AT_130'
									| 'AT_190'
									| 'AT_200'
									| 'BE_60'
									| 'BE_120'
									| 'BE_210'
									| 'BG_90'
									| 'BG_200'
									| 'CH_25'
									| 'CH_37'
									| 'CH_77'
									| 'CH_26'
									| 'CH_38'
									| 'CH_81'
									| 'CY_30'
									| 'CY_50'
									| 'CY_80'
									| 'CY_90'
									| 'CY_190'
									| 'CZ_100'
									| 'CZ_120'
									| 'CZ_150'
									| 'CZ_210'
									| 'DE_70'
									| 'DE_190'
									| 'DK_250'
									| 'EE_90'
									| 'EE_200'
									| 'EE_220'
									| 'EE_240'
									| 'ES_40'
									| 'ES_70'
									| 'ES_100'
									| 'ES_210'
									| 'FI_100'
									| 'FI_135'
									| 'FI_140'
									| 'FI_240'
									| 'FI_255'
									| 'GB_50'
									| 'GB_200'
									| 'GR_60'
									| 'GR_130'
									| 'GR_170'
									| 'GR_240'
									| 'GR_40'
									| 'HR_50'
									| 'HR_130'
									| 'HR_250'
									| 'HU_50'
									| 'HU_180'
									| 'HU_270'
									| 'IE_48'
									| 'IE_90'
									| 'IE_135'
									| 'IE_210'
									| 'IE_230'
									| 'IT_40'
									| 'IT_50'
									| 'IT_100'
									| 'IT_220'
									| 'LT_50'
									| 'LT_90'
									| 'LT_120'
									| 'LT_210'
									| 'LU_30'
									| 'LU_70'
									| 'LU_80'
									| 'LU_120'
									| 'LU_130'
									| 'LU_140'
									| 'LU_160'
									| 'LU_170'
									| 'LV_50'
									| 'LV_120'
									| 'LV_210'
									| 'MC_09'
									| 'MC_21'
									| 'MC_55'
									| 'MC_85'
									| 'MC_100'
									| 'MC_200'
									| 'MT_50'
									| 'MT_70'
									| 'MT_120'
									| 'MT_180'
									| 'MU_150'
									| 'NL_90'
									| 'NL_210'
									| 'PL_50'
									| 'PL_80'
									| 'PL_230'
									| 'PT_60'
									| 'PT_130'
									| 'PT_160'
									| 'PT_180'
									| 'PT_220'
									| 'PT_230'
									| 'RO_50'
									| 'RO_90'
									| 'RO_110'
									| 'RO_190'
									| 'RO_210'
									| 'SE_60'
									| 'SE_120'
									| 'SE_250'
									| 'SI_50'
									| 'SI_95'
									| 'SI_220'
									| 'SK_50'
									| 'SK_100'
									| 'SK_190'
									| 'SK_200'
									| 'SK_230'
									| 'NO_120'
									| 'NO_150'
									| 'NO_250'
									| 'DE_70_BU0002'
									| 'DE_190_BU0003'
									| 'DE_70_BU0008'
									| 'DE_190_BU0009'
									| 'DE_intracom_70_BU0012'
									| 'DE_intracom_190_BU0013'
									| 'DE_190_electronic_BU0226'
									| 'exempt'
									| 'DE_intracom_exempt_BU0011'
									| 'DE_intracom_exempt_BU0047'
									| 'DE_intracom_exempt_BU0233'
									| 'DE_exempt_BU0001'
									| 'DE_exempt_BU0181'
									| 'DE_exempt_BU0490'
									| 'intracom_21'
									| 'intracom_55'
									| 'intracom_85'
									| 'intracom_100'
									| 'crossborder'
									| 'ES_intracom_sales_goods'
									| 'ES_intracom_sales_services'
									| 'DE_intracom_70_BU0018'
									| 'DE_intracom_190_BU0019'
									| 'DE_intracom_190_BU0506'
									| 'extracom'
									| 'DE_extracom_BU0173'
									| 'DE_extracom_BU0191'
									| 'DE_extracom_190_BU0511'
									| 'ES_isp_sales'
									| 'ES_suplido'
									| 'FR_21_construction'
									| 'FR_85_construction'
									| 'FR_100_construction'
									| 'FR_200_construction'
									| 'DE_exempt_construction_BU0046'
									| 'DE_70_construction_BU0091'
									| 'DE_190_construction_BU0094'
									| 'DE_190_construction_BU0526'
									| 'DE_190_construction_BU0546'
									| 'ES_isp_purchases_210'
									| 'ES_isp_purchases_100'
									| 'mixed';
								/** Line item quantity (number of items) */
								quantity: number;
								/** Has to correspond to the rank number of a line items section in which the line item should be */
								section_rank?: number;
								discount?: {
									/** Discount type. - absolute if it is an amount - relative if it is a percentage */
									type: 'absolute' | 'relative';
									value: string & PennylaneJsonValue;
								};
								/** The description of the invoice line */
								description?: string | null;
								/** Values of the invoice line custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. Only custom fields shown on invoice lines are accepted. Custom fields left out keep their value, and a `null` value clears the field. */
								custom_fields?: Array<{
									/** The `api_name` of the custom field */
									name: string;
									/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
									value: string | null | Array<string>;
								}>;
								/** EAN code of the item sold on the line, 8 or 13 digits. Not allowed when the line's product has an EAN code (the request returns 422). Requires the purchase product catalog in the company plan and the advanced products and services catalog module; check `invoice_line_ean_code` on `GET… */
								ean_code?: string | null;
								performance_period?:
									| {
											/** Start date of the performance period (ISO 8601). Null for single-date types (`delivery_date`, `service_date`), required otherwise. */
											start_date?: string | null;
											/** End date of the performance period (ISO 8601) */
											end_date: string;
											/** Whether the performance period represents a single date or a range, and whether it is a delivery or service. - delivery_date: single delivery date (end_date only) - service_date: single service date (end_date only) - delivery_period: delivery date range (start_date and end_date) -… */
											date_type:
												| 'delivery_date'
												| 'service_date'
												| 'delivery_period'
												| 'service_period';
									  }
									| never
									| null;
						  }
					>;
					/** Optional list of installments for this invoice. If not provided, a single installment matching the invoice total is created automatically. The sum of all installments' `amount` values must equal the invoice total amount with tax. Invoices issued by a billing subscription cannot have multiple… */
					installments?: Array<{
						/** Installment payment deadline (ISO 8601) */
						deadline: string;
						amount: string & PennylaneJsonValue;
						payment_methods?: Array<
							| 'transfer'
							| 'e_transfer'
							| 'credit_card'
							| 'sepa'
							| 'cheque'
							| 'cash'
							| 'lcr'
							| 'pro_account_pos'
						>;
					}>;
			  }
			| {
					/** Invoice date (ISO 8601) */
					date: string;
					/** Invoice payment deadline (ISO 8601) */
					deadline: string;
					/** Customer identifier */
					customer_id: number;
					/** The customer invoice template ID */
					customer_invoice_template_id?: number;
					/** Type of sale printed on the invoice (Type de vente). `goods` is a supply of goods, `services` is a supply of services, and `goods_and_services` is both. `null` means the type has not been chosen. This is not invoice line `substance`. Omit this field to keep the invoice template default on… */
					sale_type?:
						| 'goods'
						| 'services'
						| 'goods_and_services'
						| never
						| null;
					/** For example, the contact details of the person to contact */
					pdf_invoice_free_text?: string | null;
					/** Invoice title */
					pdf_invoice_subject?: string | null;
					/** Invoice description. Maximum 5,000 characters. */
					pdf_description?: string | null;
					currency?:
						| 'EUR'
						| 'USD'
						| 'GBP'
						| 'AED'
						| 'AFN'
						| 'ALL'
						| 'AMD'
						| 'ANG'
						| 'AOA'
						| 'ARS'
						| 'AUD'
						| 'AWG'
						| 'AZN'
						| 'BAM'
						| 'BBD'
						| 'BDT'
						| 'BGN'
						| 'BHD'
						| 'BIF'
						| 'BMD'
						| 'BND'
						| 'BOB'
						| 'BRL'
						| 'BSD'
						| 'BTN'
						| 'BWP'
						| 'BYN'
						| 'BYR'
						| 'BZD'
						| 'CAD'
						| 'CDF'
						| 'CHE'
						| 'CHF'
						| 'CLF'
						| 'CLP'
						| 'CNY'
						| 'COP'
						| 'CRC'
						| 'CUC'
						| 'CUP'
						| 'CVE'
						| 'CZK'
						| 'DJF'
						| 'DKK'
						| 'DOP'
						| 'DZD'
						| 'EGP'
						| 'ERN'
						| 'ETB'
						| 'FJD'
						| 'FKP'
						| 'GEL'
						| 'GGP'
						| 'GHS'
						| 'GIP'
						| 'GMD'
						| 'GNF'
						| 'GTQ'
						| 'GYD'
						| 'HKD'
						| 'HNL'
						| 'HRK'
						| 'HTG'
						| 'HUF'
						| 'IDR'
						| 'ILS'
						| 'IMP'
						| 'INR'
						| 'IQD'
						| 'IRR'
						| 'ISK'
						| 'JEP'
						| 'JMD'
						| 'JOD'
						| 'JPY'
						| 'KES'
						| 'KGS'
						| 'KHR'
						| 'KMF'
						| 'KPW'
						| 'KRW'
						| 'KWD'
						| 'KYD'
						| 'KZT'
						| 'LAK'
						| 'LBP'
						| 'LKR'
						| 'LRD'
						| 'LSL'
						| 'LTL'
						| 'LVL'
						| 'LYD'
						| 'MAD'
						| 'MDL'
						| 'MGA'
						| 'MKD'
						| 'MMK'
						| 'MNT'
						| 'MOP'
						| 'MRO'
						| 'MRU'
						| 'MUR'
						| 'MVR'
						| 'MWK'
						| 'MXN'
						| 'MYR'
						| 'MZN'
						| 'NAD'
						| 'NGN'
						| 'NIO'
						| 'NOK'
						| 'NPR'
						| 'NZD'
						| 'OMR'
						| 'PAB'
						| 'PEN'
						| 'PGK'
						| 'PHP'
						| 'PKR'
						| 'PLN'
						| 'PYG'
						| 'QAR'
						| 'RON'
						| 'RSD'
						| 'RUB'
						| 'RWF'
						| 'SAR'
						| 'SBD'
						| 'SCR'
						| 'SDG'
						| 'SEK'
						| 'SGD'
						| 'SHP'
						| 'SLL'
						| 'SLE'
						| 'SOS'
						| 'SRD'
						| 'STD'
						| 'SVC'
						| 'SYP'
						| 'SZL'
						| 'THB'
						| 'TJS'
						| 'TMT'
						| 'TND'
						| 'TOP'
						| 'TRY'
						| 'TTD'
						| 'TWD'
						| 'TZS'
						| 'UAH'
						| 'UGX'
						| 'UYU'
						| 'UZS'
						| 'VEF'
						| 'VES'
						| 'VND'
						| 'VUV'
						| 'WST'
						| 'XAF'
						| 'XCD'
						| 'XDR'
						| 'XOF'
						| 'XPF'
						| 'YER'
						| 'ZAR'
						| 'ZMK'
						| 'ZMW'
						| 'ZWL';
					/** Additional details. maximum 20,000 characters. */
					special_mention?: string | null;
					/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
					language?: 'fr_FR' | 'en_GB' | 'de_DE' | 'es_ES';
					/** Custom label for the invoice used on accounting (ledger) entries. If not provided, Pennylane generates a label automatically. */
					label?: string | null;
					discount?: {
						/** Discount type. - absolute if it is an amount - relative if it is a percentage */
						type: 'absolute' | 'relative';
						/** Discount value on the total amount before tax of the invoice */
						value: string;
					};
					invoice_line_sections?: Array<{
						/** Title of the invoice line section */
						title?: string;
						/** Description of the invoice line section */
						description?: string;
						/** Sections are displayed from the lowest rank to the highest. Each rank must be unique. The minimum rank is 0. */
						rank: number;
					}>;
					/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are accepted. Custom fields left out… */
					custom_fields?: Array<{
						/** The `api_name` of the custom field */
						name: string;
						/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
						value: string | null | Array<string>;
					}>;
					/** A unique external reference you can provide to track this customer invoice. If not provided, Pennylane will generate an identifier for you. */
					external_reference?: string;
					/** Buyer's purchase order reference (e-invoice field BT-13). Maximum 50 characters. */
					purchase_order_reference?: string | null;
					/** Contract reference (e-invoice field BT-12). Maximum 50 characters. */
					contract_reference?: string | null;
					/** Seller's sales order reference (e-invoice field BT-14). Maximum 50 characters. */
					sales_order_reference?: string | null;
					/** Indicates if the invoice is in draft status (has not been finalized) */
					draft?: false;
					/** By adding this field you can automatically reconcile the newly created invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
					transaction_reference?: {
						/** The banking provider for the transaction */
						banking_provider:
							| 'stripe'
							| 'gocardless'
							| 'bank'
							| 'budgetinsight'
							| 'helloasso';
						/** Name of the field that you want to match */
						provider_field_name:
							| 'payment_id'
							| 'charge_id'
							| 'report_id'
							| 'webid'
							| 'label'
							| 'order_id';
						/** Value that you want to match. With `banking_provider: stripe` or `gocardless`, the value is matched exactly against the reference with the same `provider_field_name` synced from that provider, on non-archived transactions. With `banking_provider: bank` and `provider_field_name: label`, every… */
						provider_field_value: string;
					};
					invoice_lines: Array<
						| {
								/** The product ID. Auto-fills label, raw_currency_unit_price, unit, vat_rate, and ledger_account_id from the product. */
								product_id: number;
								/** Line item label */
								label?: string;
								/** The ledger account ID */
								ledger_account_id?: number;
								substance?: 'goods' | ('services' & PennylaneJsonValue);
								/** The unit price excluding taxes */
								raw_currency_unit_price?: string;
								/** Line item unit (type of unit) */
								unit?: string;
								/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
								vat_rate?:
									| 'FR_1_05'
									| 'FR_1_75'
									| 'FR_09'
									| 'FR_21'
									| 'FR_40'
									| 'FR_50'
									| 'FR_55'
									| 'FR_60'
									| 'FR_65'
									| 'FR_85'
									| 'FR_92'
									| 'FR_100'
									| 'FR_130'
									| 'FR_15_385'
									| 'FR_160'
									| 'FR_196'
									| 'FR_200'
									| 'AD_10'
									| 'AD_45'
									| 'AD_95'
									| 'AT_100'
									| 'AT_130'
									| 'AT_190'
									| 'AT_200'
									| 'BE_60'
									| 'BE_120'
									| 'BE_210'
									| 'BG_90'
									| 'BG_200'
									| 'CH_25'
									| 'CH_37'
									| 'CH_77'
									| 'CH_26'
									| 'CH_38'
									| 'CH_81'
									| 'CY_30'
									| 'CY_50'
									| 'CY_80'
									| 'CY_90'
									| 'CY_190'
									| 'CZ_100'
									| 'CZ_120'
									| 'CZ_150'
									| 'CZ_210'
									| 'DE_70'
									| 'DE_190'
									| 'DK_250'
									| 'EE_90'
									| 'EE_200'
									| 'EE_220'
									| 'EE_240'
									| 'ES_40'
									| 'ES_70'
									| 'ES_100'
									| 'ES_210'
									| 'FI_100'
									| 'FI_135'
									| 'FI_140'
									| 'FI_240'
									| 'FI_255'
									| 'GB_50'
									| 'GB_200'
									| 'GR_60'
									| 'GR_130'
									| 'GR_170'
									| 'GR_240'
									| 'GR_40'
									| 'HR_50'
									| 'HR_130'
									| 'HR_250'
									| 'HU_50'
									| 'HU_180'
									| 'HU_270'
									| 'IE_48'
									| 'IE_90'
									| 'IE_135'
									| 'IE_210'
									| 'IE_230'
									| 'IT_40'
									| 'IT_50'
									| 'IT_100'
									| 'IT_220'
									| 'LT_50'
									| 'LT_90'
									| 'LT_120'
									| 'LT_210'
									| 'LU_30'
									| 'LU_70'
									| 'LU_80'
									| 'LU_120'
									| 'LU_130'
									| 'LU_140'
									| 'LU_160'
									| 'LU_170'
									| 'LV_50'
									| 'LV_120'
									| 'LV_210'
									| 'MC_09'
									| 'MC_21'
									| 'MC_55'
									| 'MC_85'
									| 'MC_100'
									| 'MC_200'
									| 'MT_50'
									| 'MT_70'
									| 'MT_120'
									| 'MT_180'
									| 'MU_150'
									| 'NL_90'
									| 'NL_210'
									| 'PL_50'
									| 'PL_80'
									| 'PL_230'
									| 'PT_60'
									| 'PT_130'
									| 'PT_160'
									| 'PT_180'
									| 'PT_220'
									| 'PT_230'
									| 'RO_50'
									| 'RO_90'
									| 'RO_110'
									| 'RO_190'
									| 'RO_210'
									| 'SE_60'
									| 'SE_120'
									| 'SE_250'
									| 'SI_50'
									| 'SI_95'
									| 'SI_220'
									| 'SK_50'
									| 'SK_100'
									| 'SK_190'
									| 'SK_200'
									| 'SK_230'
									| 'NO_120'
									| 'NO_150'
									| 'NO_250'
									| 'DE_70_BU0002'
									| 'DE_190_BU0003'
									| 'DE_70_BU0008'
									| 'DE_190_BU0009'
									| 'DE_intracom_70_BU0012'
									| 'DE_intracom_190_BU0013'
									| 'DE_190_electronic_BU0226'
									| 'exempt'
									| 'DE_intracom_exempt_BU0011'
									| 'DE_intracom_exempt_BU0047'
									| 'DE_intracom_exempt_BU0233'
									| 'DE_exempt_BU0001'
									| 'DE_exempt_BU0181'
									| 'DE_exempt_BU0490'
									| 'intracom_21'
									| 'intracom_55'
									| 'intracom_85'
									| 'intracom_100'
									| 'crossborder'
									| 'ES_intracom_sales_goods'
									| 'ES_intracom_sales_services'
									| 'DE_intracom_70_BU0018'
									| 'DE_intracom_190_BU0019'
									| 'DE_intracom_190_BU0506'
									| 'extracom'
									| 'DE_extracom_BU0173'
									| 'DE_extracom_BU0191'
									| 'DE_extracom_190_BU0511'
									| 'ES_isp_sales'
									| 'ES_suplido'
									| 'FR_21_construction'
									| 'FR_85_construction'
									| 'FR_100_construction'
									| 'FR_200_construction'
									| 'DE_exempt_construction_BU0046'
									| 'DE_70_construction_BU0091'
									| 'DE_190_construction_BU0094'
									| 'DE_190_construction_BU0526'
									| 'DE_190_construction_BU0546'
									| 'ES_isp_purchases_210'
									| 'ES_isp_purchases_100'
									| 'mixed';
								/** Line item quantity (number of items) */
								quantity: number;
								/** Has to correspond to the rank number of a line items section in which the line item should be */
								section_rank?: number;
								discount?: {
									/** Discount type. - absolute if it is an amount - relative if it is a percentage */
									type: 'absolute' | 'relative';
									value: string & PennylaneJsonValue;
								};
								/** The description of the invoice line */
								description?: string | null;
								imputation_dates?: {
									/** Start date of the imputation period (ISO 8601) */
									start_date: string;
									/** End date of the imputation period (ISO 8601) */
									end_date: string;
								} | null;
								/** EAN code of the item sold on the line, 8 or 13 digits. Not allowed when the line's product has an EAN code (the request returns 422). Requires the purchase product catalog in the company plan and the advanced products and services catalog module; check `invoice_line_ean_code` on `GET… */
								ean_code?: string | null;
								performance_period?:
									| {
											/** Start date of the performance period (ISO 8601). Null for single-date types (`delivery_date`, `service_date`), required otherwise. */
											start_date?: string | null;
											/** End date of the performance period (ISO 8601) */
											end_date: string;
											/** Whether the performance period represents a single date or a range, and whether it is a delivery or service. - delivery_date: single delivery date (end_date only) - service_date: single service date (end_date only) - delivery_period: delivery date range (start_date and end_date) -… */
											date_type:
												| 'delivery_date'
												| 'service_date'
												| 'delivery_period'
												| 'service_period';
									  }
									| never
									| null;
						  }
						| {
								/** Line item label */
								label: string;
								/** The ledger account ID */
								ledger_account_id?: number;
								substance?: 'goods' | ('services' & PennylaneJsonValue);
								/** The unit price excluding taxes (undiscounted if a discount is set). Can be set up to 6 decimals. */
								raw_currency_unit_price: string;
								/** Line item unit (type of unit) */
								unit: string;
								/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
								vat_rate:
									| 'FR_1_05'
									| 'FR_1_75'
									| 'FR_09'
									| 'FR_21'
									| 'FR_40'
									| 'FR_50'
									| 'FR_55'
									| 'FR_60'
									| 'FR_65'
									| 'FR_85'
									| 'FR_92'
									| 'FR_100'
									| 'FR_130'
									| 'FR_15_385'
									| 'FR_160'
									| 'FR_196'
									| 'FR_200'
									| 'AD_10'
									| 'AD_45'
									| 'AD_95'
									| 'AT_100'
									| 'AT_130'
									| 'AT_190'
									| 'AT_200'
									| 'BE_60'
									| 'BE_120'
									| 'BE_210'
									| 'BG_90'
									| 'BG_200'
									| 'CH_25'
									| 'CH_37'
									| 'CH_77'
									| 'CH_26'
									| 'CH_38'
									| 'CH_81'
									| 'CY_30'
									| 'CY_50'
									| 'CY_80'
									| 'CY_90'
									| 'CY_190'
									| 'CZ_100'
									| 'CZ_120'
									| 'CZ_150'
									| 'CZ_210'
									| 'DE_70'
									| 'DE_190'
									| 'DK_250'
									| 'EE_90'
									| 'EE_200'
									| 'EE_220'
									| 'EE_240'
									| 'ES_40'
									| 'ES_70'
									| 'ES_100'
									| 'ES_210'
									| 'FI_100'
									| 'FI_135'
									| 'FI_140'
									| 'FI_240'
									| 'FI_255'
									| 'GB_50'
									| 'GB_200'
									| 'GR_60'
									| 'GR_130'
									| 'GR_170'
									| 'GR_240'
									| 'GR_40'
									| 'HR_50'
									| 'HR_130'
									| 'HR_250'
									| 'HU_50'
									| 'HU_180'
									| 'HU_270'
									| 'IE_48'
									| 'IE_90'
									| 'IE_135'
									| 'IE_210'
									| 'IE_230'
									| 'IT_40'
									| 'IT_50'
									| 'IT_100'
									| 'IT_220'
									| 'LT_50'
									| 'LT_90'
									| 'LT_120'
									| 'LT_210'
									| 'LU_30'
									| 'LU_70'
									| 'LU_80'
									| 'LU_120'
									| 'LU_130'
									| 'LU_140'
									| 'LU_160'
									| 'LU_170'
									| 'LV_50'
									| 'LV_120'
									| 'LV_210'
									| 'MC_09'
									| 'MC_21'
									| 'MC_55'
									| 'MC_85'
									| 'MC_100'
									| 'MC_200'
									| 'MT_50'
									| 'MT_70'
									| 'MT_120'
									| 'MT_180'
									| 'MU_150'
									| 'NL_90'
									| 'NL_210'
									| 'PL_50'
									| 'PL_80'
									| 'PL_230'
									| 'PT_60'
									| 'PT_130'
									| 'PT_160'
									| 'PT_180'
									| 'PT_220'
									| 'PT_230'
									| 'RO_50'
									| 'RO_90'
									| 'RO_110'
									| 'RO_190'
									| 'RO_210'
									| 'SE_60'
									| 'SE_120'
									| 'SE_250'
									| 'SI_50'
									| 'SI_95'
									| 'SI_220'
									| 'SK_50'
									| 'SK_100'
									| 'SK_190'
									| 'SK_200'
									| 'SK_230'
									| 'NO_120'
									| 'NO_150'
									| 'NO_250'
									| 'DE_70_BU0002'
									| 'DE_190_BU0003'
									| 'DE_70_BU0008'
									| 'DE_190_BU0009'
									| 'DE_intracom_70_BU0012'
									| 'DE_intracom_190_BU0013'
									| 'DE_190_electronic_BU0226'
									| 'exempt'
									| 'DE_intracom_exempt_BU0011'
									| 'DE_intracom_exempt_BU0047'
									| 'DE_intracom_exempt_BU0233'
									| 'DE_exempt_BU0001'
									| 'DE_exempt_BU0181'
									| 'DE_exempt_BU0490'
									| 'intracom_21'
									| 'intracom_55'
									| 'intracom_85'
									| 'intracom_100'
									| 'crossborder'
									| 'ES_intracom_sales_goods'
									| 'ES_intracom_sales_services'
									| 'DE_intracom_70_BU0018'
									| 'DE_intracom_190_BU0019'
									| 'DE_intracom_190_BU0506'
									| 'extracom'
									| 'DE_extracom_BU0173'
									| 'DE_extracom_BU0191'
									| 'DE_extracom_190_BU0511'
									| 'ES_isp_sales'
									| 'ES_suplido'
									| 'FR_21_construction'
									| 'FR_85_construction'
									| 'FR_100_construction'
									| 'FR_200_construction'
									| 'DE_exempt_construction_BU0046'
									| 'DE_70_construction_BU0091'
									| 'DE_190_construction_BU0094'
									| 'DE_190_construction_BU0526'
									| 'DE_190_construction_BU0546'
									| 'ES_isp_purchases_210'
									| 'ES_isp_purchases_100'
									| 'mixed';
								/** Line item quantity (number of items) */
								quantity: number;
								/** Has to correspond to the rank number of a line items section in which the line item should be */
								section_rank?: number;
								discount?: {
									/** Discount type. - absolute if it is an amount - relative if it is a percentage */
									type: 'absolute' | 'relative';
									value: string & PennylaneJsonValue;
								};
								/** The description of the invoice line */
								description?: string | null;
								imputation_dates?: {
									/** Start date of the imputation period (ISO 8601) */
									start_date: string;
									/** End date of the imputation period (ISO 8601) */
									end_date: string;
								} | null;
								/** EAN code of the item sold on the line, 8 or 13 digits. Not allowed when the line's product has an EAN code (the request returns 422). Requires the purchase product catalog in the company plan and the advanced products and services catalog module; check `invoice_line_ean_code` on `GET… */
								ean_code?: string | null;
								performance_period?:
									| {
											/** Start date of the performance period (ISO 8601). Null for single-date types (`delivery_date`, `service_date`), required otherwise. */
											start_date?: string | null;
											/** End date of the performance period (ISO 8601) */
											end_date: string;
											/** Whether the performance period represents a single date or a range, and whether it is a delivery or service. - delivery_date: single delivery date (end_date only) - service_date: single service date (end_date only) - delivery_period: delivery date range (start_date and end_date) -… */
											date_type:
												| 'delivery_date'
												| 'service_date'
												| 'delivery_period'
												| 'service_period';
									  }
									| never
									| null;
						  }
					>;
					/** Optional list of installments for this invoice. If not provided, a single installment matching the invoice total is created automatically. The sum of all installments' `amount` values must equal the invoice total amount with tax. Invoices issued by a billing subscription cannot have multiple… */
					installments?: Array<{
						/** Installment payment deadline (ISO 8601) */
						deadline: string;
						amount: string & PennylaneJsonValue;
						payment_methods?: Array<
							| 'transfer'
							| 'e_transfer'
							| 'credit_card'
							| 'sepa'
							| 'cheque'
							| 'cash'
							| 'lcr'
							| 'pro_account_pos'
						>;
					}>;
			  };
	};
	'customerInvoices.createComments': {
		/** The unique identifier of the customer invoice. */
		customer_invoice_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		content: string & string;
	};
	'customerInvoices.createMatchedTransactions': {
		customer_invoice_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** ID of the transaction */
		transaction_id: number;
	};
	'customerInvoices.delete': {
		/** The unique identifier of the customer invoice */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.deleteMatchedTransactions': {
		customer_invoice_id: number;
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.finalize': {
		/** The unique identifier of the customer invoice */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.get': {
		/** The unique identifier of the customer invoice */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `id`, `date`, `customer_id`, `billing_subscription_id`, `quote_id`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` - `invoice_number`: `eq`, `not_eq`, `in`, `not_in` - `draft`: `eq` (boolean) -… */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id`, `date` */
		sort?: string;
		/** You can choose to include additional related resources in the response. When specified, related resources will be returned in a separate `included` section. Available includes: `invoice_lines` ⚠️ **Warning**: This feature is currently experimental and may change or be removed in future releases.… */
		include?: string;
		/** Set to `true` to also return customer invoices created from imported accounting entries (FEC, journal entry imports or accounting software migrations). By default, only customer invoices created in Pennylane (in the app, through the API or from a quote) are returned. */
		include_invoices_created_from_ledger_entries?: boolean;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listAppendices': {
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listCategories': {
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listComments': {
		/** The unique identifier of the customer invoice. */
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. By default uses created_at in descending order. Example : `created_at` will sort by ascending order, `-created_at` will sort by descending order. Keep the same value when you request the… */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listCustomHeaderFields': {
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listInstallments': {
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. By default uses deadline in ascending order. Example : `deadline` will sort by ascending order, `-deadline` will sort by descending order. Available fields : - `deadline` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listInvoiceLineSections': {
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listInvoiceLines': {
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id`, `rank` `rank` is a position inside a section. To get the order of the PDF, sort… */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listMatchedTransactions': {
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.listPayments': {
		customer_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customerInvoices.updateCategories': {
		customer_invoice_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data: Array<{
			id: number;
			/** A number between `0` and `1`, including `1`. It must have a maximum of 7 decimals. `0.85` means 85%. */
			weight: string;
		}>;
	};
	'customers.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data:
			| {
					customer_type: 'company';
					name: string;
					vat_number?: string;
					reg_no?: string;
					ledger_account?: {
						number: string;
					} | null;
					phone?: string;
					billing_address: {
						address: string;
						postal_code: string;
						city: string;
						country_alpha2: string;
					};
					delivery_address?: {
						address: string;
						postal_code: string;
						city: string;
						country_alpha2: string;
					};
					payment_conditions?:
						| 'upon_receipt'
						| 'custom'
						| '7_days'
						| '15_days'
						| '30_days'
						| '30_days_end_of_month'
						| '45_days'
						| '45_days_end_of_month'
						| ('60_days' & PennylaneJsonValue);
					billing_iban?: string | null;
					/** The name of the person to whom the invoice is addressed */
					recipient?: string;
					reference?: string | null;
					notes?: string | null;
					emails?: Array<string>;
					/** You can use your own unique value when creating the customer. If not provided, Pennylane will pick one for you. Value must be unique */
					external_reference?: string;
					/** The language in which the customer will receive invoices. Default is `fr_FR` */
					billing_language?: 'fr_FR' | 'en_GB' | 'de_DE' | 'es_ES';
			  }
			| {
					customer_type: 'individual';
					first_name: string;
					last_name: string;
					phone?: string;
					billing_address: {
						address: string;
						postal_code: string;
						city: string;
						country_alpha2: string;
					};
					delivery_address?: {
						address: string;
						postal_code: string;
						city: string;
						country_alpha2: string;
					};
					payment_conditions?:
						| 'upon_receipt'
						| 'custom'
						| '7_days'
						| '15_days'
						| '30_days'
						| '30_days_end_of_month'
						| '45_days'
						| '45_days_end_of_month'
						| ('60_days' & PennylaneJsonValue);
					billing_iban?: string | null;
					recipient?: string;
					reference?: string | null;
					ledger_account?: {
						number: string;
					} | null;
					notes?: string | null;
					emails?: Array<string>;
					/** You can use your own unique value when creating the customer. If not provided, Pennylane will pick one for you. Value must be unique */
					external_reference?: string;
					/** The language in which the customer will receive invoices. Default is `fr_FR` */
					billing_language?: 'fr_FR' | 'en_GB' | 'de_DE' | 'es_ES';
			  };
	};
	'customers.createContacts': {
		customer_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		first_name: string;
		last_name: string;
		/** Role of the contact within the customer organization. */
		role?: string;
		email: string;
		/** Landline number of the contact. */
		telephone_number?: string;
		/** Mobile number of the contact. */
		mobile_number?: string;
	};
	'customers.deleteContacts': {
		customer_id: number;
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customers.get': {
		/** Customer identifier */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customers.getContacts': {
		customer_id: number;
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customers.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `id`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` - `customer_type`: `eq`, `not_eq` - `ledger_account_id`: `eq`, `not_eq`, `in`, `not_in` - `name`: `start_with`, `eq` - `external_reference`:… */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customers.listCategories': {
		customer_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customers.listContacts': {
		customer_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customers.listElectronicBillingAddresses': {
		customer_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'customers.update': {
		/** Customer identifier */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** The type of the customer. Changing this value clears the fields of the previous type automatically. */
		customer_type?: 'company' | 'individual';
		/** Company customers only. Sending this field for an individual customer returns a 422. */
		name?: string;
		/** Individual customers only. Sending this field for a company customer returns a 422. Existing value cleared automatically when switching to `company`. */
		first_name?: string;
		/** Individual customers only. Sending this field for a company customer returns a 422. Existing value cleared automatically when switching to `company`. */
		last_name?: string;
		/** Company customers only. Sending this field for an individual customer returns a 422. Existing value cleared automatically when switching to `individual`. */
		vat_number?: string;
		/** Company customers only. Sending this field for an individual customer returns a 422. Existing value cleared automatically when switching to `individual`. */
		reg_no?: string;
		phone?: string;
		billing_address?: {
			address?: string;
			postal_code?: string;
			city?: string;
			country_alpha2?: string;
		} | null;
		delivery_address?: {
			address?: string;
			postal_code?: string;
			city?: string;
			country_alpha2?: string;
		} | null;
		/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
		payment_conditions?:
			| 'upon_receipt'
			| 'custom'
			| '7_days'
			| '15_days'
			| '30_days'
			| '30_days_end_of_month'
			| '45_days'
			| '45_days_end_of_month'
			| '60_days';
		billing_iban?: string | null;
		/** The name of the person to whom the invoice is addressed */
		recipient?: string;
		reference?: string | null;
		notes?: string | null;
		emails?: Array<string>;
		external_reference?: string;
		/** The language in which the customer will receive invoices. Default is `fr_FR` */
		billing_language?: 'fr_FR' | 'en_GB' | 'de_DE' | 'es_ES';
		/** The electronic billing address of the company customer used for e-invoicing routing. Based on the customer's SIREN or SIRET. Use a value returned by the GET /api/external/v2/customers/{id}/electronic_billing_addresses endpoint. Sending null or an empty string leaves the current address unchanged. */
		electronic_billing_address?: string | null;
	};
	'customers.updateCategories': {
		customer_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data: Array<{
			id: number;
			/** A number between `0` and `1`, including `1`. It must have a maximum of 7 decimals. `0.85` means 85%. */
			weight: string;
		}>;
	};
	'customers.updateContacts': {
		customer_id: number;
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		first_name?: string;
		last_name?: string;
		/** Role of the contact within the customer organization. Send an empty string to clear it. */
		role?: string;
		email?: string;
		/** Landline number of the contact. Send an empty string to clear it. */
		telephone_number?: string;
		/** Mobile number of the contact. Send an empty string to clear it. */
		mobile_number?: string;
	};
	'journals.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** 2 to 5 letters that represents the journal */
		code: string;
		/** Label that describes the journal */
		label: string;
	};
	'journals.get': {
		/** The unique identifier of the journal */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'journals.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `type`: `eq`, `not_eq`, `in`, `not_in` */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : - `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerAccounts.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** Ledger Account's number. If the number starts with 401 (supplier) or 411 (customer) a corresponding supplier or company customer will also be created. */
		number: string;
		/** Ledger Account's label */
		label: string;
		/** VAT rate, or `any`. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
		vat_rate?:
			| 'FR_1_05'
			| 'FR_1_75'
			| 'FR_09'
			| 'FR_21'
			| 'FR_40'
			| 'FR_50'
			| 'FR_55'
			| 'FR_60'
			| 'FR_65'
			| 'FR_85'
			| 'FR_92'
			| 'FR_100'
			| 'FR_130'
			| 'FR_15_385'
			| 'FR_160'
			| 'FR_196'
			| 'FR_200'
			| 'AD_10'
			| 'AD_45'
			| 'AD_95'
			| 'AT_100'
			| 'AT_130'
			| 'AT_190'
			| 'AT_200'
			| 'BE_60'
			| 'BE_120'
			| 'BE_210'
			| 'BG_90'
			| 'BG_200'
			| 'CH_25'
			| 'CH_37'
			| 'CH_77'
			| 'CH_26'
			| 'CH_38'
			| 'CH_81'
			| 'CY_30'
			| 'CY_50'
			| 'CY_80'
			| 'CY_90'
			| 'CY_190'
			| 'CZ_100'
			| 'CZ_120'
			| 'CZ_150'
			| 'CZ_210'
			| 'DE_70'
			| 'DE_190'
			| 'DK_250'
			| 'EE_90'
			| 'EE_200'
			| 'EE_220'
			| 'EE_240'
			| 'ES_40'
			| 'ES_70'
			| 'ES_100'
			| 'ES_210'
			| 'FI_100'
			| 'FI_135'
			| 'FI_140'
			| 'FI_240'
			| 'FI_255'
			| 'GB_50'
			| 'GB_200'
			| 'GR_60'
			| 'GR_130'
			| 'GR_170'
			| 'GR_240'
			| 'GR_40'
			| 'HR_50'
			| 'HR_130'
			| 'HR_250'
			| 'HU_50'
			| 'HU_180'
			| 'HU_270'
			| 'IE_48'
			| 'IE_90'
			| 'IE_135'
			| 'IE_210'
			| 'IE_230'
			| 'IT_40'
			| 'IT_50'
			| 'IT_100'
			| 'IT_220'
			| 'LT_50'
			| 'LT_90'
			| 'LT_120'
			| 'LT_210'
			| 'LU_30'
			| 'LU_70'
			| 'LU_80'
			| 'LU_120'
			| 'LU_130'
			| 'LU_140'
			| 'LU_160'
			| 'LU_170'
			| 'LV_50'
			| 'LV_120'
			| 'LV_210'
			| 'MC_09'
			| 'MC_21'
			| 'MC_55'
			| 'MC_85'
			| 'MC_100'
			| 'MC_200'
			| 'MT_50'
			| 'MT_70'
			| 'MT_120'
			| 'MT_180'
			| 'MU_150'
			| 'NL_90'
			| 'NL_210'
			| 'PL_50'
			| 'PL_80'
			| 'PL_230'
			| 'PT_60'
			| 'PT_130'
			| 'PT_160'
			| 'PT_180'
			| 'PT_220'
			| 'PT_230'
			| 'RO_50'
			| 'RO_90'
			| 'RO_110'
			| 'RO_190'
			| 'RO_210'
			| 'SE_60'
			| 'SE_120'
			| 'SE_250'
			| 'SI_50'
			| 'SI_95'
			| 'SI_220'
			| 'SK_100'
			| 'SK_190'
			| 'SK_200'
			| 'SK_230'
			| 'SK_50'
			| 'NO_120'
			| 'NO_150'
			| 'NO_250'
			| 'DE_70_BU0002'
			| 'DE_190_BU0003'
			| 'DE_70_BU0008'
			| 'DE_190_BU0009'
			| 'DE_intracom_70_BU0012'
			| 'DE_intracom_190_BU0013'
			| 'DE_190_electronic_BU0226'
			| 'DE_intracom_exempt_BU0011'
			| 'DE_intracom_exempt_BU0047'
			| 'DE_intracom_exempt_BU0233'
			| 'DE_exempt_BU0001'
			| 'DE_exempt_BU0181'
			| 'DE_exempt_BU0490'
			| 'DE_intracom_70_BU0018'
			| 'DE_intracom_190_BU0019'
			| 'DE_intracom_190_BU0506'
			| 'DE_extracom_BU0173'
			| 'DE_extracom_BU0191'
			| 'DE_extracom_190_BU0511'
			| 'DE_exempt_construction_BU0046'
			| 'DE_190_construction_BU0526'
			| 'DE_190_construction_BU0546'
			| 'exempt'
			| 'intracom_21'
			| 'intracom_55'
			| 'intracom_85'
			| 'intracom_100'
			| 'crossborder'
			| 'ES_intracom_sales_goods'
			| 'ES_intracom_sales_services'
			| 'extracom'
			| 'ES_isp_sales'
			| 'ES_suplido'
			| 'FR_21_construction'
			| 'FR_85_construction'
			| 'FR_100_construction'
			| 'FR_200_construction'
			| 'ES_isp_purchases_210'
			| 'ES_isp_purchases_100'
			| 'any';
		country_alpha2?:
			| 'AT'
			| 'BE'
			| 'BG'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DK'
			| 'EE'
			| 'ES'
			| 'FI'
			| 'FR'
			| 'GR'
			| 'HR'
			| 'HU'
			| 'IE'
			| 'IT'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'MT'
			| 'NL'
			| 'PL'
			| 'PT'
			| 'RO'
			| 'SE'
			| 'SI'
			| 'SK'
			| 'GB'
			| 'MC'
			| 'CH'
			| 'AD'
			| 'MU'
			| 'NO'
			| 'XK'
			| 'any';
	};
	'ledgerAccounts.get': {
		/** Ledger Account ID */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerAccounts.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 1000. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `id`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` - `number`: `start_with`, `eq`, `in` - `enabled`: `eq` */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : - `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntries.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** Date of the ledger entry (ISO 8601) */
		date: string;
		/** Due date of the ledger entry (ISO 8601) */
		due_date?: string | null;
		/** Label that describes the ledger entry */
		label: string;
		/** The journal ID where you want to create the ledger entry */
		journal_id: number;
		/** File attachment ID. > ⚠️ Passing this field will soon be deprecated. We will provide an alternative using `/api/external/v2/ledger_entries/{id}/dms_files`. */
		file_attachment_id?: number;
		/** Currency code of the ledger entry as per ISO 4217. If not provided, EUR will be used. This currency is applicable to all ledger_entry_lines */
		currency?:
			| 'EUR'
			| 'USD'
			| 'GBP'
			| 'AED'
			| 'AFN'
			| 'ALL'
			| 'AMD'
			| 'ANG'
			| 'AOA'
			| 'ARS'
			| 'AUD'
			| 'AWG'
			| 'AZN'
			| 'BAM'
			| 'BBD'
			| 'BDT'
			| 'BGN'
			| 'BHD'
			| 'BIF'
			| 'BMD'
			| 'BND'
			| 'BOB'
			| 'BRL'
			| 'BSD'
			| 'BTN'
			| 'BWP'
			| 'BYN'
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHE'
			| 'CHF'
			| 'CLF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'FJD'
			| 'FKP'
			| 'GEL'
			| 'GGP'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'IMP'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JEP'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
			| 'KPW'
			| 'KRW'
			| 'KWD'
			| 'KYD'
			| 'KZT'
			| 'LAK'
			| 'LBP'
			| 'LKR'
			| 'LRD'
			| 'LSL'
			| 'LTL'
			| 'LVL'
			| 'LYD'
			| 'MAD'
			| 'MDL'
			| 'MGA'
			| 'MKD'
			| 'MMK'
			| 'MNT'
			| 'MOP'
			| 'MRO'
			| 'MRU'
			| 'MUR'
			| 'MVR'
			| 'MWK'
			| 'MXN'
			| 'MYR'
			| 'MZN'
			| 'NAD'
			| 'NGN'
			| 'NIO'
			| 'NOK'
			| 'NPR'
			| 'NZD'
			| 'OMR'
			| 'PAB'
			| 'PEN'
			| 'PGK'
			| 'PHP'
			| 'PKR'
			| 'PLN'
			| 'PYG'
			| 'QAR'
			| 'RON'
			| 'RSD'
			| 'RUB'
			| 'RWF'
			| 'SAR'
			| 'SBD'
			| 'SCR'
			| 'SDG'
			| 'SEK'
			| 'SGD'
			| 'SHP'
			| 'SLL'
			| 'SLE'
			| 'SOS'
			| 'SRD'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMT'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VES'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XDR'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWL';
		/** A piece number you can provide to track this ledger entry. If not provided, Pennylane will generate an identifier for you. */
		piece_number?: string;
		/** Array of ledger entry lines. The entry lines must be balanced. The max number of ledger entry lines that you can create using this endpoint is 1000 per request. > ⚠️ The order of `ledger_entry_lines` in the response is not guaranteed to match the order in which they were sent. To map source… */
		ledger_entry_lines: Array<{
			debit: string & PennylaneJsonValue;
			credit: string & PennylaneJsonValue;
			/** Ledger account ID */
			ledger_account_id: number;
			/** Label that describes the entry line */
			label?: string;
		}>;
	};
	'ledgerEntries.get': {
		/** The unique identifier of the ledger entry */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntries.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `id`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` - `date`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq` - `journal_id`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `date` will sort by ascending order, `-date` will sort by descending order. Available fields : - `id` - `date` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntries.listDmsFiles': {
		/** Existing Ledger Entry (id) */
		ledger_entry_id: number;
		/** Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntries.listLedgerEntryLines': {
		/** Existing Ledger Entry (id) */
		ledger_entry_id: number;
		/** Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields : `ledger_account_id` Available operators : `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : - `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntries.update': {
		/** The unique identifier of the ledger entry */
		id: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** Date of the ledger entry (ISO 8601) */
		date?: string;
		/** Label that describes the ledger entry */
		label?: string;
		/** The journal ID where you want to create the ledger entry */
		journal_id?: number;
		/** File attachment ID. > ⚠️ Passing this field will soon be deprecated. We will provide an alternative using `/api/external/v2/ledger_entries/{id}/dms_files`. */
		file_attachment_id?: number;
		/** Currency code of the ledger entry as per ISO 4217. This currency is applicable to all ledger_entry_lines */
		currency?:
			| 'EUR'
			| 'USD'
			| 'GBP'
			| 'AED'
			| 'AFN'
			| 'ALL'
			| 'AMD'
			| 'ANG'
			| 'AOA'
			| 'ARS'
			| 'AUD'
			| 'AWG'
			| 'AZN'
			| 'BAM'
			| 'BBD'
			| 'BDT'
			| 'BGN'
			| 'BHD'
			| 'BIF'
			| 'BMD'
			| 'BND'
			| 'BOB'
			| 'BRL'
			| 'BSD'
			| 'BTN'
			| 'BWP'
			| 'BYN'
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHE'
			| 'CHF'
			| 'CLF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'FJD'
			| 'FKP'
			| 'GEL'
			| 'GGP'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'IMP'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JEP'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
			| 'KPW'
			| 'KRW'
			| 'KWD'
			| 'KYD'
			| 'KZT'
			| 'LAK'
			| 'LBP'
			| 'LKR'
			| 'LRD'
			| 'LSL'
			| 'LTL'
			| 'LVL'
			| 'LYD'
			| 'MAD'
			| 'MDL'
			| 'MGA'
			| 'MKD'
			| 'MMK'
			| 'MNT'
			| 'MOP'
			| 'MRO'
			| 'MRU'
			| 'MUR'
			| 'MVR'
			| 'MWK'
			| 'MXN'
			| 'MYR'
			| 'MZN'
			| 'NAD'
			| 'NGN'
			| 'NIO'
			| 'NOK'
			| 'NPR'
			| 'NZD'
			| 'OMR'
			| 'PAB'
			| 'PEN'
			| 'PGK'
			| 'PHP'
			| 'PKR'
			| 'PLN'
			| 'PYG'
			| 'QAR'
			| 'RON'
			| 'RSD'
			| 'RUB'
			| 'RWF'
			| 'SAR'
			| 'SBD'
			| 'SCR'
			| 'SDG'
			| 'SEK'
			| 'SGD'
			| 'SHP'
			| 'SLL'
			| 'SLE'
			| 'SOS'
			| 'SRD'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMT'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VES'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XDR'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWL';
		/** The piece number that was assigned during creation either by you or Pennylane. */
		piece_number?: string;
		/** Add, update, delete ledger entry lines. The entry lines must be balanced. **In total**, max number of entry lines that you can create, update or delete using this endpoint is 1000 per request. > ⚠️ The order of `ledger_entry_lines` in the response is not guaranteed to match the order of lines… */
		ledger_entry_lines?: {
			create?: Array<{
				debit: string & PennylaneJsonValue;
				credit: string & PennylaneJsonValue;
				/** Ledger account ID */
				ledger_account_id: number;
				/** Label that describes the entry line */
				label?: string;
			}>;
			update?: Array<{
				/** ID of the entry line */
				id: number;
				debit?: string & PennylaneJsonValue;
				credit?: string & PennylaneJsonValue;
				/** Ledger account ID */
				ledger_account_id?: number;
				/** Label that describes the entry line */
				label?: string;
			}>;
			delete?: Array<{
				/** ID of the entry line */
				id: number;
			}>;
		};
	};
	'ledgerEntryLines.createLettering': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** - `none`: the API won't let you create an unbalanced lettering and will respond with an error. - `partial`: a potentially unbalanced lettering will be created. */
		unbalanced_lettering_strategy: 'none' | 'partial';
		/** The list of ledger entry lines you want to letter together. You can provide ledger entry lines already lettered and they don't have to be part of the same lettering. All received entry lines will be lettered together. If a passed entry line is already lettered, then the lettering will be applied… */
		ledger_entry_lines: Array<{
			/** Id of the ledger entry line */
			id: number;
		}>;
	};
	'ledgerEntryLines.deleteLettering': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** - `none`: the API won't let you create an unbalanced lettering and will respond with an error. - `partial`: a potentially unbalanced lettering will be created. */
		unbalanced_lettering_strategy: 'none' | 'partial';
		/** The list of ledger entry lines you want to unletter. */
		ledger_entry_lines: Array<{
			/** Id of the ledger entry line */
			id: number;
		}>;
	};
	'ledgerEntryLines.get': {
		/** The unique identifier of the ledger entry line */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntryLines.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields : `id`, `journal_id`, `ledger_account_id`, `ledger_entry_id`, `date` Available operators : `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id`, `date` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntryLines.listCategories': {
		/** Existing Ledger Entry line (id) */
		ledger_entry_line_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : - `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntryLines.listLetteredLedgerEntryLines': {
		/** Ledger Entry line (id) */
		ledger_entry_line_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Only available in the new version of the API. You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id`, `date` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'ledgerEntryLines.updateCategories': {
		/** Existing Ledger Entry line (id) */
		ledger_entry_line_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data: Array<{
			id: number;
			/** A number between `0` and `1`, including `1`. It must have a maximum of 7 decimals. `0.85` means 85%. */
			weight: string;
		}>;
	};
	'products.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** Product label */
		label: string;
		/** Product description. Maximum 5,000 characters. */
		description?: string;
		/** You can use your own unique value when creating the product. If not provided, Pennylane will pick one for you. Value must be unique */
		external_reference?: string;
		price_before_tax: string & PennylaneJsonValue;
		/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
		vat_rate:
			| 'FR_1_05'
			| 'FR_1_75'
			| 'FR_09'
			| 'FR_21'
			| 'FR_40'
			| 'FR_50'
			| 'FR_55'
			| 'FR_60'
			| 'FR_65'
			| 'FR_85'
			| 'FR_92'
			| 'FR_100'
			| 'FR_130'
			| 'FR_15_385'
			| 'FR_160'
			| 'FR_196'
			| 'FR_200'
			| 'AD_10'
			| 'AD_45'
			| 'AD_95'
			| 'AT_100'
			| 'AT_130'
			| 'AT_190'
			| 'AT_200'
			| 'BE_60'
			| 'BE_120'
			| 'BE_210'
			| 'BG_90'
			| 'BG_200'
			| 'CH_25'
			| 'CH_37'
			| 'CH_77'
			| 'CH_26'
			| 'CH_38'
			| 'CH_81'
			| 'CY_30'
			| 'CY_50'
			| 'CY_80'
			| 'CY_90'
			| 'CY_190'
			| 'CZ_100'
			| 'CZ_120'
			| 'CZ_150'
			| 'CZ_210'
			| 'DE_70'
			| 'DE_190'
			| 'DK_250'
			| 'EE_90'
			| 'EE_200'
			| 'EE_220'
			| 'EE_240'
			| 'ES_40'
			| 'ES_70'
			| 'ES_100'
			| 'ES_210'
			| 'FI_100'
			| 'FI_135'
			| 'FI_140'
			| 'FI_240'
			| 'FI_255'
			| 'GB_50'
			| 'GB_200'
			| 'GR_60'
			| 'GR_130'
			| 'GR_170'
			| 'GR_240'
			| 'GR_40'
			| 'HR_50'
			| 'HR_130'
			| 'HR_250'
			| 'HU_50'
			| 'HU_180'
			| 'HU_270'
			| 'IE_48'
			| 'IE_90'
			| 'IE_135'
			| 'IE_210'
			| 'IE_230'
			| 'IT_40'
			| 'IT_50'
			| 'IT_100'
			| 'IT_220'
			| 'LT_50'
			| 'LT_90'
			| 'LT_120'
			| 'LT_210'
			| 'LU_30'
			| 'LU_70'
			| 'LU_80'
			| 'LU_120'
			| 'LU_130'
			| 'LU_140'
			| 'LU_160'
			| 'LU_170'
			| 'LV_50'
			| 'LV_120'
			| 'LV_210'
			| 'MC_09'
			| 'MC_21'
			| 'MC_55'
			| 'MC_85'
			| 'MC_100'
			| 'MC_200'
			| 'MT_50'
			| 'MT_70'
			| 'MT_120'
			| 'MT_180'
			| 'MU_150'
			| 'NL_90'
			| 'NL_210'
			| 'PL_50'
			| 'PL_80'
			| 'PL_230'
			| 'PT_60'
			| 'PT_130'
			| 'PT_160'
			| 'PT_180'
			| 'PT_220'
			| 'PT_230'
			| 'RO_50'
			| 'RO_90'
			| 'RO_110'
			| 'RO_190'
			| 'RO_210'
			| 'SE_60'
			| 'SE_120'
			| 'SE_250'
			| 'SI_50'
			| 'SI_95'
			| 'SI_220'
			| 'SK_50'
			| 'SK_100'
			| 'SK_190'
			| 'SK_200'
			| 'SK_230'
			| 'NO_120'
			| 'NO_150'
			| 'NO_250'
			| 'DE_70_BU0002'
			| 'DE_190_BU0003'
			| 'DE_70_BU0008'
			| 'DE_190_BU0009'
			| 'DE_intracom_70_BU0012'
			| 'DE_intracom_190_BU0013'
			| 'DE_190_electronic_BU0226'
			| 'exempt'
			| 'DE_intracom_exempt_BU0011'
			| 'DE_intracom_exempt_BU0047'
			| 'DE_intracom_exempt_BU0233'
			| 'DE_exempt_BU0001'
			| 'DE_exempt_BU0181'
			| 'DE_exempt_BU0490'
			| 'intracom_21'
			| 'intracom_55'
			| 'intracom_85'
			| 'intracom_100'
			| 'crossborder'
			| 'ES_intracom_sales_goods'
			| 'ES_intracom_sales_services'
			| 'DE_intracom_70_BU0018'
			| 'DE_intracom_190_BU0019'
			| 'DE_intracom_190_BU0506'
			| 'extracom'
			| 'DE_extracom_BU0173'
			| 'DE_extracom_BU0191'
			| 'DE_extracom_190_BU0511'
			| 'ES_isp_sales'
			| 'ES_suplido'
			| 'FR_21_construction'
			| 'FR_85_construction'
			| 'FR_100_construction'
			| 'FR_200_construction'
			| 'DE_exempt_construction_BU0046'
			| 'DE_70_construction_BU0091'
			| 'DE_190_construction_BU0094'
			| 'DE_190_construction_BU0526'
			| 'DE_190_construction_BU0546'
			| 'ES_isp_purchases_210'
			| 'ES_isp_purchases_100';
		/** Product unit */
		unit?: string;
		currency?:
			| 'EUR'
			| 'USD'
			| 'GBP'
			| 'AED'
			| 'AFN'
			| 'ALL'
			| 'AMD'
			| 'ANG'
			| 'AOA'
			| 'ARS'
			| 'AUD'
			| 'AWG'
			| 'AZN'
			| 'BAM'
			| 'BBD'
			| 'BDT'
			| 'BGN'
			| 'BHD'
			| 'BIF'
			| 'BMD'
			| 'BND'
			| 'BOB'
			| 'BRL'
			| 'BSD'
			| 'BTN'
			| 'BWP'
			| 'BYN'
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHE'
			| 'CHF'
			| 'CLF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'FJD'
			| 'FKP'
			| 'GEL'
			| 'GGP'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'IMP'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JEP'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
			| 'KPW'
			| 'KRW'
			| 'KWD'
			| 'KYD'
			| 'KZT'
			| 'LAK'
			| 'LBP'
			| 'LKR'
			| 'LRD'
			| 'LSL'
			| 'LTL'
			| 'LVL'
			| 'LYD'
			| 'MAD'
			| 'MDL'
			| 'MGA'
			| 'MKD'
			| 'MMK'
			| 'MNT'
			| 'MOP'
			| 'MRO'
			| 'MRU'
			| 'MUR'
			| 'MVR'
			| 'MWK'
			| 'MXN'
			| 'MYR'
			| 'MZN'
			| 'NAD'
			| 'NGN'
			| 'NIO'
			| 'NOK'
			| 'NPR'
			| 'NZD'
			| 'OMR'
			| 'PAB'
			| 'PEN'
			| 'PGK'
			| 'PHP'
			| 'PKR'
			| 'PLN'
			| 'PYG'
			| 'QAR'
			| 'RON'
			| 'RSD'
			| 'RUB'
			| 'RWF'
			| 'SAR'
			| 'SBD'
			| 'SCR'
			| 'SDG'
			| 'SEK'
			| 'SGD'
			| 'SHP'
			| 'SLL'
			| 'SLE'
			| 'SOS'
			| 'SRD'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMT'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VES'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XDR'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWL';
		/** Product reference */
		reference?: string;
		/** Product EAN code, 8 or 13 digits. Requires the purchase product catalog in the company plan and the advanced products and services catalog module; check `products_and_services_catalog` on `GET /api/external/v2/company/features`. Otherwise, the request returns 403. */
		ean_code?: string | null;
		ledger_account_id?: number;
		substance?: 'goods' | ('services' & PennylaneJsonValue);
		custom_fields?: Array<{
			name: string;
			/** Select fields use the option label. Multi-select fields use an array of option labels. */
			value: string | null | Array<string>;
		}>;
	};
	'products.get': {
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'products.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `id` : `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` - `label` : `eq`, `in` - `reference` : `eq`, `in` - `external_reference` : `eq`, `not_eq`, `in`, `not_in` */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'products.update': {
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		label?: string;
		/** Product description. Maximum 5,000 characters. */
		description?: string;
		/** The unique external reference assigned to this Product, assigned on creation either by you or Pennylane. */
		external_reference?: string;
		price_before_tax?: string & PennylaneJsonValue;
		/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
		vat_rate?:
			| 'FR_1_05'
			| 'FR_1_75'
			| 'FR_09'
			| 'FR_21'
			| 'FR_40'
			| 'FR_50'
			| 'FR_55'
			| 'FR_60'
			| 'FR_65'
			| 'FR_85'
			| 'FR_92'
			| 'FR_100'
			| 'FR_130'
			| 'FR_15_385'
			| 'FR_160'
			| 'FR_196'
			| 'FR_200'
			| 'AD_10'
			| 'AD_45'
			| 'AD_95'
			| 'AT_100'
			| 'AT_130'
			| 'AT_190'
			| 'AT_200'
			| 'BE_60'
			| 'BE_120'
			| 'BE_210'
			| 'BG_90'
			| 'BG_200'
			| 'CH_25'
			| 'CH_37'
			| 'CH_77'
			| 'CH_26'
			| 'CH_38'
			| 'CH_81'
			| 'CY_30'
			| 'CY_50'
			| 'CY_80'
			| 'CY_90'
			| 'CY_190'
			| 'CZ_100'
			| 'CZ_120'
			| 'CZ_150'
			| 'CZ_210'
			| 'DE_70'
			| 'DE_190'
			| 'DK_250'
			| 'EE_90'
			| 'EE_200'
			| 'EE_220'
			| 'EE_240'
			| 'ES_40'
			| 'ES_70'
			| 'ES_100'
			| 'ES_210'
			| 'FI_100'
			| 'FI_135'
			| 'FI_140'
			| 'FI_240'
			| 'FI_255'
			| 'GB_50'
			| 'GB_200'
			| 'GR_60'
			| 'GR_130'
			| 'GR_170'
			| 'GR_240'
			| 'GR_40'
			| 'HR_50'
			| 'HR_130'
			| 'HR_250'
			| 'HU_50'
			| 'HU_180'
			| 'HU_270'
			| 'IE_48'
			| 'IE_90'
			| 'IE_135'
			| 'IE_210'
			| 'IE_230'
			| 'IT_40'
			| 'IT_50'
			| 'IT_100'
			| 'IT_220'
			| 'LT_50'
			| 'LT_90'
			| 'LT_120'
			| 'LT_210'
			| 'LU_30'
			| 'LU_70'
			| 'LU_80'
			| 'LU_120'
			| 'LU_130'
			| 'LU_140'
			| 'LU_160'
			| 'LU_170'
			| 'LV_50'
			| 'LV_120'
			| 'LV_210'
			| 'MC_09'
			| 'MC_21'
			| 'MC_55'
			| 'MC_85'
			| 'MC_100'
			| 'MC_200'
			| 'MT_50'
			| 'MT_70'
			| 'MT_120'
			| 'MT_180'
			| 'MU_150'
			| 'NL_90'
			| 'NL_210'
			| 'PL_50'
			| 'PL_80'
			| 'PL_230'
			| 'PT_60'
			| 'PT_130'
			| 'PT_160'
			| 'PT_180'
			| 'PT_220'
			| 'PT_230'
			| 'RO_50'
			| 'RO_90'
			| 'RO_110'
			| 'RO_190'
			| 'RO_210'
			| 'SE_60'
			| 'SE_120'
			| 'SE_250'
			| 'SI_50'
			| 'SI_95'
			| 'SI_220'
			| 'SK_50'
			| 'SK_100'
			| 'SK_190'
			| 'SK_200'
			| 'SK_230'
			| 'NO_120'
			| 'NO_150'
			| 'NO_250'
			| 'DE_70_BU0002'
			| 'DE_190_BU0003'
			| 'DE_70_BU0008'
			| 'DE_190_BU0009'
			| 'DE_intracom_70_BU0012'
			| 'DE_intracom_190_BU0013'
			| 'DE_190_electronic_BU0226'
			| 'exempt'
			| 'DE_intracom_exempt_BU0011'
			| 'DE_intracom_exempt_BU0047'
			| 'DE_intracom_exempt_BU0233'
			| 'DE_exempt_BU0001'
			| 'DE_exempt_BU0181'
			| 'DE_exempt_BU0490'
			| 'intracom_21'
			| 'intracom_55'
			| 'intracom_85'
			| 'intracom_100'
			| 'crossborder'
			| 'ES_intracom_sales_goods'
			| 'ES_intracom_sales_services'
			| 'DE_intracom_70_BU0018'
			| 'DE_intracom_190_BU0019'
			| 'DE_intracom_190_BU0506'
			| 'extracom'
			| 'DE_extracom_BU0173'
			| 'DE_extracom_BU0191'
			| 'DE_extracom_190_BU0511'
			| 'ES_isp_sales'
			| 'ES_suplido'
			| 'FR_21_construction'
			| 'FR_85_construction'
			| 'FR_100_construction'
			| 'FR_200_construction'
			| 'DE_exempt_construction_BU0046'
			| 'DE_70_construction_BU0091'
			| 'DE_190_construction_BU0094'
			| 'DE_190_construction_BU0526'
			| 'DE_190_construction_BU0546'
			| 'ES_isp_purchases_210'
			| 'ES_isp_purchases_100';
		/** Product unit */
		unit?: string;
		currency?:
			| 'EUR'
			| 'USD'
			| 'GBP'
			| 'AED'
			| 'AFN'
			| 'ALL'
			| 'AMD'
			| 'ANG'
			| 'AOA'
			| 'ARS'
			| 'AUD'
			| 'AWG'
			| 'AZN'
			| 'BAM'
			| 'BBD'
			| 'BDT'
			| 'BGN'
			| 'BHD'
			| 'BIF'
			| 'BMD'
			| 'BND'
			| 'BOB'
			| 'BRL'
			| 'BSD'
			| 'BTN'
			| 'BWP'
			| 'BYN'
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHE'
			| 'CHF'
			| 'CLF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'FJD'
			| 'FKP'
			| 'GEL'
			| 'GGP'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'IMP'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JEP'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
			| 'KPW'
			| 'KRW'
			| 'KWD'
			| 'KYD'
			| 'KZT'
			| 'LAK'
			| 'LBP'
			| 'LKR'
			| 'LRD'
			| 'LSL'
			| 'LTL'
			| 'LVL'
			| 'LYD'
			| 'MAD'
			| 'MDL'
			| 'MGA'
			| 'MKD'
			| 'MMK'
			| 'MNT'
			| 'MOP'
			| 'MRO'
			| 'MRU'
			| 'MUR'
			| 'MVR'
			| 'MWK'
			| 'MXN'
			| 'MYR'
			| 'MZN'
			| 'NAD'
			| 'NGN'
			| 'NIO'
			| 'NOK'
			| 'NPR'
			| 'NZD'
			| 'OMR'
			| 'PAB'
			| 'PEN'
			| 'PGK'
			| 'PHP'
			| 'PKR'
			| 'PLN'
			| 'PYG'
			| 'QAR'
			| 'RON'
			| 'RSD'
			| 'RUB'
			| 'RWF'
			| 'SAR'
			| 'SBD'
			| 'SCR'
			| 'SDG'
			| 'SEK'
			| 'SGD'
			| 'SHP'
			| 'SLL'
			| 'SLE'
			| 'SOS'
			| 'SRD'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMT'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VES'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XDR'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWL';
		reference?: string;
		/** Product EAN code, 8 or 13 digits. Omit the key to keep the current code; send `null` to remove it. Requires the purchase product catalog in the company plan and the advanced products and services catalog module; check `products_and_services_catalog` on `GET /api/external/v2/company/features`.… */
		ean_code?: string | null;
		ledger_account_id?: number;
		substance?: 'goods' | ('services' & PennylaneJsonValue);
		custom_fields?: Array<{
			name: string;
			/** Select fields use the option label. Multi-select fields use an array of option labels. */
			value: string | null | Array<string>;
		}>;
	};
	'quotes.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** Quote date (ISO 8601) */
		date: string;
		/** Quote validity deadline (ISO 8601) */
		deadline: string;
		/** Customer identifier */
		customer_id: number;
		/** The quote template ID */
		quote_template_id?: number;
		/** For example, the contact details of the person to contact */
		pdf_invoice_free_text?: string | null;
		/** Quote title */
		pdf_invoice_subject?: string | null;
		/** Quote description */
		pdf_description?: string | null;
		currency?:
			| 'EUR'
			| 'USD'
			| 'GBP'
			| 'AED'
			| 'AFN'
			| 'ALL'
			| 'AMD'
			| 'ANG'
			| 'AOA'
			| 'ARS'
			| 'AUD'
			| 'AWG'
			| 'AZN'
			| 'BAM'
			| 'BBD'
			| 'BDT'
			| 'BGN'
			| 'BHD'
			| 'BIF'
			| 'BMD'
			| 'BND'
			| 'BOB'
			| 'BRL'
			| 'BSD'
			| 'BTN'
			| 'BWP'
			| 'BYN'
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHE'
			| 'CHF'
			| 'CLF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'FJD'
			| 'FKP'
			| 'GEL'
			| 'GGP'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'IMP'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JEP'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
			| 'KPW'
			| 'KRW'
			| 'KWD'
			| 'KYD'
			| 'KZT'
			| 'LAK'
			| 'LBP'
			| 'LKR'
			| 'LRD'
			| 'LSL'
			| 'LTL'
			| 'LVL'
			| 'LYD'
			| 'MAD'
			| 'MDL'
			| 'MGA'
			| 'MKD'
			| 'MMK'
			| 'MNT'
			| 'MOP'
			| 'MRO'
			| 'MRU'
			| 'MUR'
			| 'MVR'
			| 'MWK'
			| 'MXN'
			| 'MYR'
			| 'MZN'
			| 'NAD'
			| 'NGN'
			| 'NIO'
			| 'NOK'
			| 'NPR'
			| 'NZD'
			| 'OMR'
			| 'PAB'
			| 'PEN'
			| 'PGK'
			| 'PHP'
			| 'PKR'
			| 'PLN'
			| 'PYG'
			| 'QAR'
			| 'RON'
			| 'RSD'
			| 'RUB'
			| 'RWF'
			| 'SAR'
			| 'SBD'
			| 'SCR'
			| 'SDG'
			| 'SEK'
			| 'SGD'
			| 'SHP'
			| 'SLL'
			| 'SLE'
			| 'SOS'
			| 'SRD'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMT'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VES'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XDR'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWL';
		/** Additional details */
		special_mention?: string | null;
		/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
		language?: 'fr_FR' | 'en_GB' | 'de_DE' | 'es_ES';
		discount?: {
			/** Discount type. - absolute if it is an amount - relative if it is a percentage */
			type: 'absolute' | 'relative';
			value: string & PennylaneJsonValue;
		};
		invoice_line_sections?: Array<{
			/** Title of the invoice line section */
			title?: string;
			/** Description of the invoice line section */
			description?: string;
			/** Sections are displayed from the lowest rank to the highest. Each rank must be unique. The minimum rank is 0. */
			rank: number;
		}>;
		/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are accepted. Custom fields left out… */
		custom_fields?: Array<{
			/** The `api_name` of the custom field */
			name: string;
			/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
			value: string | null | Array<string>;
		}>;
		/** A unique external reference you can provide to track this quote. If not provided, Pennylane will generate an identifier for you. */
		external_reference?: string;
		invoice_lines: Array<
			| {
					/** The product ID. Auto-fills label, raw_currency_unit_price, unit, vat_rate, and ledger_account_id from the product. */
					product_id: number;
					/** Line item quantity (number of items) */
					quantity: number;
					/** Line item label */
					label?: string;
					/** The ledger account ID */
					ledger_account_id?: number;
					/** The unit price excluding taxes (undiscounted if a discount is set). Can be set up to 6 decimals. */
					raw_currency_unit_price?: string;
					/** Line item unit (type of unit) */
					unit?: string;
					/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
					vat_rate?:
						| 'FR_1_05'
						| 'FR_1_75'
						| 'FR_09'
						| 'FR_21'
						| 'FR_40'
						| 'FR_50'
						| 'FR_55'
						| 'FR_60'
						| 'FR_65'
						| 'FR_85'
						| 'FR_92'
						| 'FR_100'
						| 'FR_130'
						| 'FR_15_385'
						| 'FR_160'
						| 'FR_196'
						| 'FR_200'
						| 'AD_10'
						| 'AD_45'
						| 'AD_95'
						| 'AT_100'
						| 'AT_130'
						| 'AT_190'
						| 'AT_200'
						| 'BE_60'
						| 'BE_120'
						| 'BE_210'
						| 'BG_90'
						| 'BG_200'
						| 'CH_25'
						| 'CH_37'
						| 'CH_77'
						| 'CH_26'
						| 'CH_38'
						| 'CH_81'
						| 'CY_30'
						| 'CY_50'
						| 'CY_80'
						| 'CY_90'
						| 'CY_190'
						| 'CZ_100'
						| 'CZ_120'
						| 'CZ_150'
						| 'CZ_210'
						| 'DE_70'
						| 'DE_190'
						| 'DK_250'
						| 'EE_90'
						| 'EE_200'
						| 'EE_220'
						| 'EE_240'
						| 'ES_40'
						| 'ES_70'
						| 'ES_100'
						| 'ES_210'
						| 'FI_100'
						| 'FI_135'
						| 'FI_140'
						| 'FI_240'
						| 'FI_255'
						| 'GB_50'
						| 'GB_200'
						| 'GR_60'
						| 'GR_130'
						| 'GR_170'
						| 'GR_240'
						| 'GR_40'
						| 'HR_50'
						| 'HR_130'
						| 'HR_250'
						| 'HU_50'
						| 'HU_180'
						| 'HU_270'
						| 'IE_48'
						| 'IE_90'
						| 'IE_135'
						| 'IE_210'
						| 'IE_230'
						| 'IT_40'
						| 'IT_50'
						| 'IT_100'
						| 'IT_220'
						| 'LT_50'
						| 'LT_90'
						| 'LT_120'
						| 'LT_210'
						| 'LU_30'
						| 'LU_70'
						| 'LU_80'
						| 'LU_120'
						| 'LU_130'
						| 'LU_140'
						| 'LU_160'
						| 'LU_170'
						| 'LV_50'
						| 'LV_120'
						| 'LV_210'
						| 'MC_09'
						| 'MC_21'
						| 'MC_55'
						| 'MC_85'
						| 'MC_100'
						| 'MC_200'
						| 'MT_50'
						| 'MT_70'
						| 'MT_120'
						| 'MT_180'
						| 'MU_150'
						| 'NL_90'
						| 'NL_210'
						| 'PL_50'
						| 'PL_80'
						| 'PL_230'
						| 'PT_60'
						| 'PT_130'
						| 'PT_160'
						| 'PT_180'
						| 'PT_220'
						| 'PT_230'
						| 'RO_50'
						| 'RO_90'
						| 'RO_110'
						| 'RO_190'
						| 'RO_210'
						| 'SE_60'
						| 'SE_120'
						| 'SE_250'
						| 'SI_50'
						| 'SI_95'
						| 'SI_220'
						| 'SK_50'
						| 'SK_100'
						| 'SK_190'
						| 'SK_200'
						| 'SK_230'
						| 'NO_120'
						| 'NO_150'
						| 'NO_250'
						| 'DE_70_BU0002'
						| 'DE_190_BU0003'
						| 'DE_70_BU0008'
						| 'DE_190_BU0009'
						| 'DE_intracom_70_BU0012'
						| 'DE_intracom_190_BU0013'
						| 'DE_190_electronic_BU0226'
						| 'exempt'
						| 'DE_intracom_exempt_BU0011'
						| 'DE_intracom_exempt_BU0047'
						| 'DE_intracom_exempt_BU0233'
						| 'DE_exempt_BU0001'
						| 'DE_exempt_BU0181'
						| 'DE_exempt_BU0490'
						| 'intracom_21'
						| 'intracom_55'
						| 'intracom_85'
						| 'intracom_100'
						| 'crossborder'
						| 'ES_intracom_sales_goods'
						| 'ES_intracom_sales_services'
						| 'DE_intracom_70_BU0018'
						| 'DE_intracom_190_BU0019'
						| 'DE_intracom_190_BU0506'
						| 'extracom'
						| 'DE_extracom_BU0173'
						| 'DE_extracom_BU0191'
						| 'DE_extracom_190_BU0511'
						| 'ES_isp_sales'
						| 'ES_suplido'
						| 'FR_21_construction'
						| 'FR_85_construction'
						| 'FR_100_construction'
						| 'FR_200_construction'
						| 'DE_exempt_construction_BU0046'
						| 'DE_70_construction_BU0091'
						| 'DE_190_construction_BU0094'
						| 'DE_190_construction_BU0526'
						| 'DE_190_construction_BU0546'
						| 'ES_isp_purchases_210'
						| 'ES_isp_purchases_100'
						| 'mixed';
					/** The description of the invoice line */
					description?: string | null;
					/** Has to correspond to the rank number of a line items section in which the line item should be */
					section_rank?: number;
					discount?: {
						/** Discount type. - absolute if it is an amount - relative if it is a percentage */
						type: 'absolute' | 'relative';
						value: string & PennylaneJsonValue;
					};
					/** Values of the invoice line custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. Only custom fields shown on quote lines are accepted. Custom fields left out keep their value, and a `null` value clears the field. */
					custom_fields?: Array<{
						/** The `api_name` of the custom field */
						name: string;
						/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
						value: string | null | Array<string>;
					}>;
			  }
			| {
					/** Line item label */
					label: string;
					/** Line item quantity (number of items) */
					quantity: number;
					/** The ledger account ID */
					ledger_account_id?: number;
					/** The unit price excluding taxes (undiscounted if a discount is set). Can be set up to 6 decimals. */
					raw_currency_unit_price: string;
					/** Line item unit (type of unit) */
					unit: string;
					/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
					vat_rate:
						| 'FR_1_05'
						| 'FR_1_75'
						| 'FR_09'
						| 'FR_21'
						| 'FR_40'
						| 'FR_50'
						| 'FR_55'
						| 'FR_60'
						| 'FR_65'
						| 'FR_85'
						| 'FR_92'
						| 'FR_100'
						| 'FR_130'
						| 'FR_15_385'
						| 'FR_160'
						| 'FR_196'
						| 'FR_200'
						| 'AD_10'
						| 'AD_45'
						| 'AD_95'
						| 'AT_100'
						| 'AT_130'
						| 'AT_190'
						| 'AT_200'
						| 'BE_60'
						| 'BE_120'
						| 'BE_210'
						| 'BG_90'
						| 'BG_200'
						| 'CH_25'
						| 'CH_37'
						| 'CH_77'
						| 'CH_26'
						| 'CH_38'
						| 'CH_81'
						| 'CY_30'
						| 'CY_50'
						| 'CY_80'
						| 'CY_90'
						| 'CY_190'
						| 'CZ_100'
						| 'CZ_120'
						| 'CZ_150'
						| 'CZ_210'
						| 'DE_70'
						| 'DE_190'
						| 'DK_250'
						| 'EE_90'
						| 'EE_200'
						| 'EE_220'
						| 'EE_240'
						| 'ES_40'
						| 'ES_70'
						| 'ES_100'
						| 'ES_210'
						| 'FI_100'
						| 'FI_135'
						| 'FI_140'
						| 'FI_240'
						| 'FI_255'
						| 'GB_50'
						| 'GB_200'
						| 'GR_60'
						| 'GR_130'
						| 'GR_170'
						| 'GR_240'
						| 'GR_40'
						| 'HR_50'
						| 'HR_130'
						| 'HR_250'
						| 'HU_50'
						| 'HU_180'
						| 'HU_270'
						| 'IE_48'
						| 'IE_90'
						| 'IE_135'
						| 'IE_210'
						| 'IE_230'
						| 'IT_40'
						| 'IT_50'
						| 'IT_100'
						| 'IT_220'
						| 'LT_50'
						| 'LT_90'
						| 'LT_120'
						| 'LT_210'
						| 'LU_30'
						| 'LU_70'
						| 'LU_80'
						| 'LU_120'
						| 'LU_130'
						| 'LU_140'
						| 'LU_160'
						| 'LU_170'
						| 'LV_50'
						| 'LV_120'
						| 'LV_210'
						| 'MC_09'
						| 'MC_21'
						| 'MC_55'
						| 'MC_85'
						| 'MC_100'
						| 'MC_200'
						| 'MT_50'
						| 'MT_70'
						| 'MT_120'
						| 'MT_180'
						| 'MU_150'
						| 'NL_90'
						| 'NL_210'
						| 'PL_50'
						| 'PL_80'
						| 'PL_230'
						| 'PT_60'
						| 'PT_130'
						| 'PT_160'
						| 'PT_180'
						| 'PT_220'
						| 'PT_230'
						| 'RO_50'
						| 'RO_90'
						| 'RO_110'
						| 'RO_190'
						| 'RO_210'
						| 'SE_60'
						| 'SE_120'
						| 'SE_250'
						| 'SI_50'
						| 'SI_95'
						| 'SI_220'
						| 'SK_50'
						| 'SK_100'
						| 'SK_190'
						| 'SK_200'
						| 'SK_230'
						| 'NO_120'
						| 'NO_150'
						| 'NO_250'
						| 'DE_70_BU0002'
						| 'DE_190_BU0003'
						| 'DE_70_BU0008'
						| 'DE_190_BU0009'
						| 'DE_intracom_70_BU0012'
						| 'DE_intracom_190_BU0013'
						| 'DE_190_electronic_BU0226'
						| 'exempt'
						| 'DE_intracom_exempt_BU0011'
						| 'DE_intracom_exempt_BU0047'
						| 'DE_intracom_exempt_BU0233'
						| 'DE_exempt_BU0001'
						| 'DE_exempt_BU0181'
						| 'DE_exempt_BU0490'
						| 'intracom_21'
						| 'intracom_55'
						| 'intracom_85'
						| 'intracom_100'
						| 'crossborder'
						| 'ES_intracom_sales_goods'
						| 'ES_intracom_sales_services'
						| 'DE_intracom_70_BU0018'
						| 'DE_intracom_190_BU0019'
						| 'DE_intracom_190_BU0506'
						| 'extracom'
						| 'DE_extracom_BU0173'
						| 'DE_extracom_BU0191'
						| 'DE_extracom_190_BU0511'
						| 'ES_isp_sales'
						| 'ES_suplido'
						| 'FR_21_construction'
						| 'FR_85_construction'
						| 'FR_100_construction'
						| 'FR_200_construction'
						| 'DE_exempt_construction_BU0046'
						| 'DE_70_construction_BU0091'
						| 'DE_190_construction_BU0094'
						| 'DE_190_construction_BU0526'
						| 'DE_190_construction_BU0546'
						| 'ES_isp_purchases_210'
						| 'ES_isp_purchases_100'
						| 'mixed';
					/** The description of the invoice line */
					description?: string | null;
					/** Has to correspond to the rank number of a line items section in which the line item should be */
					section_rank?: number;
					discount?: {
						/** Discount type. - absolute if it is an amount - relative if it is a percentage */
						type: 'absolute' | 'relative';
						value: string & PennylaneJsonValue;
					};
					/** Values of the invoice line custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. Only custom fields shown on quote lines are accepted. Custom fields left out keep their value, and a `null` value clears the field. */
					custom_fields?: Array<{
						/** The `api_name` of the custom field */
						name: string;
						/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
						value: string | null | Array<string>;
					}>;
			  }
		>;
	};
	'quotes.get': {
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'quotes.listAppendices': {
		quote_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'quotes.listInvoiceLineSections': {
		quote_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'quotes.listInvoiceLines': {
		quote_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id`, `rank` `rank` is a position inside a section. To get the order of the PDF, sort… */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'supplierInvoices.createLinkedPurchaseRequests': {
		supplier_invoice_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** ID of the Purchase request */
		purchase_request_id: number;
	};
	'supplierInvoices.createMatchedTransactions': {
		supplier_invoice_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** ID of the transaction */
		transaction_id: number;
	};
	'supplierInvoices.deleteMatchedTransactions': {
		supplier_invoice_id: number;
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'supplierInvoices.get': {
		/** Supplier invoice identifier */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'supplierInvoices.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `id`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` - `supplier_id`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` - `invoice_number`: `eq`, `not_eq`, `in`, `not_in` - `date`: `lt`,… */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id`, `date` */
		sort?: string;
		/** You can choose to include additional related resources in the response. When specified, related resources will be returned in a separate `included` section. Available includes: `invoice_lines` ⚠️ **Warning**: This feature is currently experimental and may change or be removed in future releases.… */
		include?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'supplierInvoices.listCategories': {
		supplier_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'supplierInvoices.listInvoiceLines': {
		supplier_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'supplierInvoices.listMatchedTransactions': {
		supplier_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'supplierInvoices.listPayments': {
		supplier_invoice_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'supplierInvoices.update': {
		/** Supplier invoice identifier */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** The ID of the supplier to import the invoice for */
		supplier_id?: number;
		/** The date of the invoice (ISO 8601) */
		date?: string;
		/** Invoice payment deadline (ISO 8601) */
		deadline?: string;
		invoice_number?: string & PennylaneJsonValue;
		label?: (string & string) | null;
		currency?:
			| 'EUR'
			| 'USD'
			| 'GBP'
			| 'AED'
			| 'AFN'
			| 'ALL'
			| 'AMD'
			| 'ANG'
			| 'AOA'
			| 'ARS'
			| 'AUD'
			| 'AWG'
			| 'AZN'
			| 'BAM'
			| 'BBD'
			| 'BDT'
			| 'BGN'
			| 'BHD'
			| 'BIF'
			| 'BMD'
			| 'BND'
			| 'BOB'
			| 'BRL'
			| 'BSD'
			| 'BTN'
			| 'BWP'
			| 'BYN'
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHE'
			| 'CHF'
			| 'CLF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'FJD'
			| 'FKP'
			| 'GEL'
			| 'GGP'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'IMP'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JEP'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
			| 'KPW'
			| 'KRW'
			| 'KWD'
			| 'KYD'
			| 'KZT'
			| 'LAK'
			| 'LBP'
			| 'LKR'
			| 'LRD'
			| 'LSL'
			| 'LTL'
			| 'LVL'
			| 'LYD'
			| 'MAD'
			| 'MDL'
			| 'MGA'
			| 'MKD'
			| 'MMK'
			| 'MNT'
			| 'MOP'
			| 'MRO'
			| 'MRU'
			| 'MUR'
			| 'MVR'
			| 'MWK'
			| 'MXN'
			| 'MYR'
			| 'MZN'
			| 'NAD'
			| 'NGN'
			| 'NIO'
			| 'NOK'
			| 'NPR'
			| 'NZD'
			| 'OMR'
			| 'PAB'
			| 'PEN'
			| 'PGK'
			| 'PHP'
			| 'PKR'
			| 'PLN'
			| 'PYG'
			| 'QAR'
			| 'RON'
			| 'RSD'
			| 'RUB'
			| 'RWF'
			| 'SAR'
			| 'SBD'
			| 'SCR'
			| 'SDG'
			| 'SEK'
			| 'SGD'
			| 'SHP'
			| 'SLL'
			| 'SLE'
			| 'SOS'
			| 'SRD'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMT'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VES'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XDR'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWL';
		currency_amount_before_tax?: string & PennylaneJsonValue;
		currency_amount?: string & PennylaneJsonValue;
		amount?: string & PennylaneJsonValue;
		currency_tax?: string & PennylaneJsonValue;
		tax?: string & PennylaneJsonValue;
		/** By adding this field you can automatically reconcile the newly imported invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
		transaction_reference?: {
			/** The banking provider for the transaction */
			banking_provider:
				| 'stripe'
				| 'gocardless'
				| 'bank'
				| 'budgetinsight'
				| 'helloasso';
			/** Name of the field that you want to match */
			provider_field_name:
				| 'payment_id'
				| 'charge_id'
				| 'report_id'
				| 'webid'
				| 'label'
				| 'order_id';
			provider_field_value: string & string;
		} | null;
		/** Add, update, delete invoice lines */
		invoice_lines?: {
			create?: Array<{
				label: string & PennylaneJsonValue;
				description?: string & PennylaneJsonValue;
				currency_amount: string & PennylaneJsonValue;
				amount?: string & PennylaneJsonValue;
				currency_tax: string & PennylaneJsonValue;
				tax?: string & PennylaneJsonValue;
				/** The ledger account ID */
				ledger_account_id?: number;
				/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
				vat_rate:
					| 'FR_1_05'
					| 'FR_1_75'
					| 'FR_09'
					| 'FR_21'
					| 'FR_40'
					| 'FR_50'
					| 'FR_55'
					| 'FR_60'
					| 'FR_65'
					| 'FR_85'
					| 'FR_92'
					| 'FR_100'
					| 'FR_130'
					| 'FR_15_385'
					| 'FR_160'
					| 'FR_196'
					| 'FR_200'
					| 'AD_10'
					| 'AD_45'
					| 'AD_95'
					| 'AT_100'
					| 'AT_130'
					| 'AT_190'
					| 'AT_200'
					| 'BE_60'
					| 'BE_120'
					| 'BE_210'
					| 'BG_90'
					| 'BG_200'
					| 'CH_25'
					| 'CH_37'
					| 'CH_77'
					| 'CH_26'
					| 'CH_38'
					| 'CH_81'
					| 'CY_30'
					| 'CY_50'
					| 'CY_80'
					| 'CY_90'
					| 'CY_190'
					| 'CZ_100'
					| 'CZ_120'
					| 'CZ_150'
					| 'CZ_210'
					| 'DE_70'
					| 'DE_190'
					| 'DK_250'
					| 'EE_90'
					| 'EE_200'
					| 'EE_220'
					| 'EE_240'
					| 'ES_40'
					| 'ES_70'
					| 'ES_100'
					| 'ES_210'
					| 'FI_100'
					| 'FI_135'
					| 'FI_140'
					| 'FI_240'
					| 'FI_255'
					| 'GB_50'
					| 'GB_200'
					| 'GR_60'
					| 'GR_130'
					| 'GR_170'
					| 'GR_240'
					| 'GR_40'
					| 'HR_50'
					| 'HR_130'
					| 'HR_250'
					| 'HU_50'
					| 'HU_180'
					| 'HU_270'
					| 'IE_48'
					| 'IE_90'
					| 'IE_135'
					| 'IE_210'
					| 'IE_230'
					| 'IT_40'
					| 'IT_50'
					| 'IT_100'
					| 'IT_220'
					| 'LT_50'
					| 'LT_90'
					| 'LT_120'
					| 'LT_210'
					| 'LU_30'
					| 'LU_70'
					| 'LU_80'
					| 'LU_120'
					| 'LU_130'
					| 'LU_140'
					| 'LU_160'
					| 'LU_170'
					| 'LV_50'
					| 'LV_120'
					| 'LV_210'
					| 'MC_09'
					| 'MC_21'
					| 'MC_55'
					| 'MC_85'
					| 'MC_100'
					| 'MC_200'
					| 'MT_50'
					| 'MT_70'
					| 'MT_120'
					| 'MT_180'
					| 'MU_150'
					| 'NL_90'
					| 'NL_210'
					| 'PL_50'
					| 'PL_80'
					| 'PL_230'
					| 'PT_60'
					| 'PT_130'
					| 'PT_160'
					| 'PT_180'
					| 'PT_220'
					| 'PT_230'
					| 'RO_50'
					| 'RO_90'
					| 'RO_110'
					| 'RO_190'
					| 'RO_210'
					| 'SE_60'
					| 'SE_120'
					| 'SE_250'
					| 'SI_50'
					| 'SI_95'
					| 'SI_220'
					| 'SK_50'
					| 'SK_100'
					| 'SK_190'
					| 'SK_200'
					| 'SK_230'
					| 'NO_120'
					| 'NO_150'
					| 'NO_250'
					| 'DE_70_BU0002'
					| 'DE_190_BU0003'
					| 'DE_70_BU0008'
					| 'DE_190_BU0009'
					| 'DE_intracom_70_BU0012'
					| 'DE_intracom_190_BU0013'
					| 'DE_190_electronic_BU0226'
					| 'exempt'
					| 'DE_intracom_exempt_BU0011'
					| 'DE_intracom_exempt_BU0047'
					| 'DE_intracom_exempt_BU0233'
					| 'DE_exempt_BU0001'
					| 'DE_exempt_BU0181'
					| 'DE_exempt_BU0490'
					| 'intracom_21'
					| 'intracom_55'
					| 'intracom_85'
					| 'intracom_100'
					| 'crossborder'
					| 'ES_intracom_sales_goods'
					| 'ES_intracom_sales_services'
					| 'DE_intracom_70_BU0018'
					| 'DE_intracom_190_BU0019'
					| 'DE_intracom_190_BU0506'
					| 'extracom'
					| 'DE_extracom_BU0173'
					| 'DE_extracom_BU0191'
					| 'DE_extracom_190_BU0511'
					| 'ES_isp_sales'
					| 'ES_suplido'
					| 'FR_21_construction'
					| 'FR_85_construction'
					| 'FR_100_construction'
					| 'FR_200_construction'
					| 'DE_exempt_construction_BU0046'
					| 'DE_70_construction_BU0091'
					| 'DE_190_construction_BU0094'
					| 'DE_190_construction_BU0526'
					| 'DE_190_construction_BU0546'
					| 'ES_isp_purchases_210'
					| 'ES_isp_purchases_100'
					| 'mixed';
				imputation_dates?: {
					/** Start date of the imputation period (ISO 8601) */
					start_date: string;
					/** End date of the imputation period (ISO 8601) */
					end_date: string;
				};
				/** Date range during which the service or delivery was performed (ISO 8601). Used for German VAT accounting (Leistungsdatum). Set to null to remove an existing performance period. */
				performance_period?: {
					/** Start date of the performance period (ISO 8601) */
					start_date?: string | null;
					/** End date of the performance period (ISO 8601) */
					end_date: string;
					/** Whether the performance period represents a single date or a range, and whether it is a delivery or service. - delivery_date: single delivery date (end_date only) - service_date: single service date (end_date only) - delivery_period: delivery date range (start_date and end_date) -… */
					date_type:
						| 'delivery_date'
						| 'service_date'
						| 'delivery_period'
						| 'service_period';
				} | null;
				ledger_entry_line?: {
					label: string & string;
				};
			}>;
			update?: Array<{
				/** The ID of the invoice line to update */
				id: number;
				label?: string & PennylaneJsonValue;
				description?: string & PennylaneJsonValue;
				currency_amount?: string & PennylaneJsonValue;
				amount?: string & PennylaneJsonValue;
				currency_tax?: string & PennylaneJsonValue;
				tax?: string & PennylaneJsonValue;
				/** The ledger account ID */
				ledger_account_id?: number;
				/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
				vat_rate?:
					| 'FR_1_05'
					| 'FR_1_75'
					| 'FR_09'
					| 'FR_21'
					| 'FR_40'
					| 'FR_50'
					| 'FR_55'
					| 'FR_60'
					| 'FR_65'
					| 'FR_85'
					| 'FR_92'
					| 'FR_100'
					| 'FR_130'
					| 'FR_15_385'
					| 'FR_160'
					| 'FR_196'
					| 'FR_200'
					| 'AD_10'
					| 'AD_45'
					| 'AD_95'
					| 'AT_100'
					| 'AT_130'
					| 'AT_190'
					| 'AT_200'
					| 'BE_60'
					| 'BE_120'
					| 'BE_210'
					| 'BG_90'
					| 'BG_200'
					| 'CH_25'
					| 'CH_37'
					| 'CH_77'
					| 'CH_26'
					| 'CH_38'
					| 'CH_81'
					| 'CY_30'
					| 'CY_50'
					| 'CY_80'
					| 'CY_90'
					| 'CY_190'
					| 'CZ_100'
					| 'CZ_120'
					| 'CZ_150'
					| 'CZ_210'
					| 'DE_70'
					| 'DE_190'
					| 'DK_250'
					| 'EE_90'
					| 'EE_200'
					| 'EE_220'
					| 'EE_240'
					| 'ES_40'
					| 'ES_70'
					| 'ES_100'
					| 'ES_210'
					| 'FI_100'
					| 'FI_135'
					| 'FI_140'
					| 'FI_240'
					| 'FI_255'
					| 'GB_50'
					| 'GB_200'
					| 'GR_60'
					| 'GR_130'
					| 'GR_170'
					| 'GR_240'
					| 'GR_40'
					| 'HR_50'
					| 'HR_130'
					| 'HR_250'
					| 'HU_50'
					| 'HU_180'
					| 'HU_270'
					| 'IE_48'
					| 'IE_90'
					| 'IE_135'
					| 'IE_210'
					| 'IE_230'
					| 'IT_40'
					| 'IT_50'
					| 'IT_100'
					| 'IT_220'
					| 'LT_50'
					| 'LT_90'
					| 'LT_120'
					| 'LT_210'
					| 'LU_30'
					| 'LU_70'
					| 'LU_80'
					| 'LU_120'
					| 'LU_130'
					| 'LU_140'
					| 'LU_160'
					| 'LU_170'
					| 'LV_50'
					| 'LV_120'
					| 'LV_210'
					| 'MC_09'
					| 'MC_21'
					| 'MC_55'
					| 'MC_85'
					| 'MC_100'
					| 'MC_200'
					| 'MT_50'
					| 'MT_70'
					| 'MT_120'
					| 'MT_180'
					| 'MU_150'
					| 'NL_90'
					| 'NL_210'
					| 'PL_50'
					| 'PL_80'
					| 'PL_230'
					| 'PT_60'
					| 'PT_130'
					| 'PT_160'
					| 'PT_180'
					| 'PT_220'
					| 'PT_230'
					| 'RO_50'
					| 'RO_90'
					| 'RO_110'
					| 'RO_190'
					| 'RO_210'
					| 'SE_60'
					| 'SE_120'
					| 'SE_250'
					| 'SI_50'
					| 'SI_95'
					| 'SI_220'
					| 'SK_50'
					| 'SK_100'
					| 'SK_190'
					| 'SK_200'
					| 'SK_230'
					| 'NO_120'
					| 'NO_150'
					| 'NO_250'
					| 'DE_70_BU0002'
					| 'DE_190_BU0003'
					| 'DE_70_BU0008'
					| 'DE_190_BU0009'
					| 'DE_intracom_70_BU0012'
					| 'DE_intracom_190_BU0013'
					| 'DE_190_electronic_BU0226'
					| 'exempt'
					| 'DE_intracom_exempt_BU0011'
					| 'DE_intracom_exempt_BU0047'
					| 'DE_intracom_exempt_BU0233'
					| 'DE_exempt_BU0001'
					| 'DE_exempt_BU0181'
					| 'DE_exempt_BU0490'
					| 'intracom_21'
					| 'intracom_55'
					| 'intracom_85'
					| 'intracom_100'
					| 'crossborder'
					| 'ES_intracom_sales_goods'
					| 'ES_intracom_sales_services'
					| 'DE_intracom_70_BU0018'
					| 'DE_intracom_190_BU0019'
					| 'DE_intracom_190_BU0506'
					| 'extracom'
					| 'DE_extracom_BU0173'
					| 'DE_extracom_BU0191'
					| 'DE_extracom_190_BU0511'
					| 'ES_isp_sales'
					| 'ES_suplido'
					| 'FR_21_construction'
					| 'FR_85_construction'
					| 'FR_100_construction'
					| 'FR_200_construction'
					| 'DE_exempt_construction_BU0046'
					| 'DE_70_construction_BU0091'
					| 'DE_190_construction_BU0094'
					| 'DE_190_construction_BU0526'
					| 'DE_190_construction_BU0546'
					| 'ES_isp_purchases_210'
					| 'ES_isp_purchases_100'
					| 'mixed';
				imputation_dates?: {
					/** Start date of the imputation period (ISO 8601) */
					start_date: string;
					/** End date of the imputation period (ISO 8601) */
					end_date: string;
				};
				/** Date range during which the service or delivery was performed (ISO 8601). Used for German VAT accounting (Leistungsdatum). */
				performance_period?: {
					/** Start date of the performance period (ISO 8601) */
					start_date?: string | null;
					/** End date of the performance period (ISO 8601) */
					end_date: string;
					/** Whether the performance period represents a single date or a range, and whether it is a delivery or service. - delivery_date: single delivery date (end_date only) - service_date: single service date (end_date only) - delivery_period: delivery date range (start_date and end_date) -… */
					date_type:
						| 'delivery_date'
						| 'service_date'
						| 'delivery_period'
						| 'service_period';
				} | null;
				ledger_entry_line?: {
					label: (string & string) | never | null;
				};
			}>;
			delete?: Array<{
				/** The ID of the invoice line to delete */
				id: number;
			}>;
		};
		external_reference?: string & PennylaneJsonValue;
	};
	'supplierInvoices.updateCategories': {
		supplier_invoice_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data: Array<{
			id: number;
			/** A number between `0` and `1`, including `1`. It must have a maximum of 7 decimals. `0.85` means 85%. */
			weight: string;
		}>;
	};
	'supplierInvoices.updateEInvoiceStatus': {
		supplier_invoice_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data:
			| {
					status: 'disputed';
					reason:
						| 'incorrect_vat_rate'
						| 'incorrect_unit_prices'
						| 'incorrect_billed_quantity'
						| 'incorrect_billed_item'
						| 'defective_delivered_item'
						| 'delivery_issue'
						| 'bank_details_error'
						| 'incorrect_payment_terms'
						| 'missing_legal_notice'
						| 'missing_contractual_reference'
						| 'recipient_error';
			  }
			| {
					status: 'refused';
					reason:
						| 'incorrect_vat_rate'
						| 'contract_completed'
						| 'duplicate_invoice'
						| 'recipient_error'
						| 'incorrect_prices'
						| 'non_compliant_invoice';
			  }
			| {
					status: 'approved';
			  };
	};
	'suppliers.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		name: string;
		/** Supplier identification number (SIRET). - 14-digit number combining SIREN (9 digits) and NIC (5 digits) - Only applicable for French companies */
		establishment_no?: string | null;
		/** Supplier registration number (SIREN). - 9-digit number - Only applicable for French companies - When omitted, a French supplier gets the first 9 digits of `establishment_no` */
		reg_no?: string;
		postal_address?: {
			address: string;
			postal_code: string;
			city: string;
			country_alpha2: string;
		};
		vat_number?: string;
		ledger_account?: {
			number: string;
		} | null;
		emails?: Array<string>;
		iban?: string;
		supplier_payment_method?:
			| 'automatic_transfer'
			| 'manual_transfer'
			| 'automatic_debiting'
			| 'bill_of_exchange'
			| 'check'
			| 'cash'
			| 'card'
			| 'other'
			| null;
		supplier_due_date_delay?: number;
		supplier_due_date_rule?: 'days' | 'days_or_end_of_month' | null;
		/** A unique external reference you can provide to track this supplier. If not provided, Pennylane will generate an identifier for you. */
		external_reference?: string;
	};
	'suppliers.get': {
		/** Supplier identifier */
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'suppliers.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `id`: `lt`, `lteq`, `gt`, `gteq`, `eq`, `not_eq`, `in`, `not_in` - `ledger_account_id`: `eq`, `not_eq`, `in`, `not_in` - `name`: `start_with`, `eq` - `external_reference`: `eq`, `not_eq`, `in`, `not_in` - `emails`:… */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'suppliers.listCategories': {
		supplier_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'suppliers.update': {
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		name?: string;
		/** Supplier identification number (SIRET). - 14-digit number combining SIREN (9 digits) and NIC (5 digits) - Only applicable for French companies */
		establishment_no?: string | null;
		/** Supplier registration number (SIREN). - 9-digit number - Only applicable for French companies - When omitted and `establishment_no` changes, a French supplier gets the first 9 digits of `establishment_no` */
		reg_no?: string;
		postal_address?: {
			address: string;
			postal_code: string;
			city: string;
			country_alpha2: string;
		};
		vat_number?: string;
		emails?: Array<string>;
		iban?: string;
		supplier_payment_method?:
			| 'automatic_transfer'
			| 'manual_transfer'
			| 'automatic_debiting'
			| 'bill_of_exchange'
			| 'check'
			| 'cash'
			| 'card'
			| 'other'
			| null;
		supplier_due_date_delay?: number | null;
		supplier_due_date_rule?: 'days' | 'days_or_end_of_month' | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane. */
		external_reference?: string;
	};
	'suppliers.updateCategories': {
		supplier_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data: Array<{
			id: number;
			/** A number between `0` and `1`, including `1`. It must have a maximum of 7 decimals. `0.85` means 85%. */
			weight: string;
		}>;
	};
	'transactions.create': {
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		/** The bank account where the transaction is registered */
		bank_account_id: number;
		/** Transaction label */
		label: string;
		/** Transaction date */
		date: string;
		/** Transaction amount */
		amount: string;
		/** Transaction fee */
		fee?: string;
	};
	'transactions.get': {
		id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'transactions.list': {
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** You can choose to filter items on specific fields. Available fields and values: - `id`: `eq`, `not_eq`, `in`, `not_in` - `bank_account_id`: `eq`, `not_eq`, `in`, `not_in` - `journal_id`: `eq`, `not_eq`, `in`, `not_in` - `date`: `eq`, `not_eq`, `gt`, `lt`, `lteq`, `gteq` */
		filter?: string;
		/** You can choose to sort items on specific attributes Sort field may be prefixed with `-` for descending order. Example : `id` will sort by ascending order, `-id` will sort by descending order. Available fields : `id` */
		sort?: string;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'transactions.listCategories': {
		transaction_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'transactions.listMatchedInvoices': {
		transaction_id: number;
		/** Cursor for pagination. Use this to fetch the next set of results. The cursor is an opaque string returned in the previous response's metadata. Leave empty for the first request. */
		cursor?: string;
		/** Number of items to return per request. Defaults to 20 if not specified. Must be between 1 and 100. */
		limit?: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
	};
	'transactions.updateCategories': {
		transaction_id: number;
		/** Numeric ID of the company to act on. Required when authenticating with a firm token. Ignored when the token is already bound to a company. */
		companyId?: string;
		data: Array<{
			id: number;
			/** A number between `0` and `1`, including `1`. It must have a maximum of 7 decimals. `0.85` means 85%. */
			weight: string;
		}>;
	};
	'webhookSubscriptions.delete': {
		/** ID of the webhook subscription */
		id: number;
	};
	'webhookSubscriptions.get': {
		/** ID of the webhook subscription */
		id: number;
	};
	'webhookSubscriptions.list': {
		/** Opaque cursor from a previous response to retrieve the next page */
		cursor?: string;
		/** Number of items to return per page */
		limit?: number;
	};
	'webhookSubscriptions.update': {
		/** ID of the webhook subscription */
		id: number;
		/** HTTPS URL where webhook events will be sent. Localhost and private, loopback or link-local IP addresses are rejected. */
		callback_url?: string;
		/** Array of event types to subscribe to. - `customer_invoice.e_invoicing_status_updated`: the event is triggered when a customer invoice e-invoicing status is updated. - `dms_file.created`: the event is triggered when a dms file is created. - `supplier_invoice.e_invoicing_received`: the event is… */
		events?: Array<
			| 'customer_invoice.e_invoicing_status_updated'
			| 'dms_file.created'
			| 'supplier_invoice.e_invoicing_received'
		>;
		/** Indicates whether the webhook subscription is active */
		enabled?: boolean;
	};
};

export type PennylaneOperationOutputs = {
	'bankAccounts.create': {
		id?: number | null;
		name?: string | null;
		currency?: string | null;
		balance?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		bank_establishment?: {
			id?: number | null;
		} | null;
		journal?: {
			id?: number | null;
			url?: string | null;
		} | null;
		ledger_account?: {
			id?: number | null;
			url?: string | null;
		} | null;
	};
	'bankAccounts.get': {
		id?: number | null;
		name?: string | null;
		currency?: string | null;
		balance?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		bank_establishment?: {
			id?: number | null;
		} | null;
		journal?: {
			id?: number | null;
			url?: string | null;
		} | null;
		ledger_account?: {
			id?: number | null;
			url?: string | null;
		} | null;
	};
	'bankAccounts.list': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			name?: string | null;
			currency?: string | null;
			balance?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			bank_establishment?: {
				id?: number | null;
			} | null;
			journal?: {
				id?: number | null;
				url?: string | null;
			} | null;
			ledger_account?: {
				id?: number | null;
				url?: string | null;
			} | null;
		}> | null;
	};
	'company.get': {
		user?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			locale?: string | null;
		} | null;
		company?: {
			id?: number | null;
			name?: string | null;
			reg_no?: string | null;
			/** Company's commercial name, used for customer invoices and emails. Null when not set. */
			trade_name?: string | null;
			/** Chart of accounts framework used by the company. */
			accounting_logic?: string | null;
		} | null;
		/** OAuth scopes associated with the access token */
		scopes?: Array<string> | null;
	};
	'customerInvoices.create': {
		/** Invoice identifier */
		id?: number | null;
		label?: string | null;
		invoice_number?: string | null;
		currency?: string | null;
		/** Invoice amount (total value of the invoice in euros. If the currency is euro, `currency_amount` and `amount` are identical) */
		amount?: string | null;
		/** Invoice currency amount (total value of the invoice in the currency of the invoice) */
		currency_amount?: string | null;
		/** Invoice currency amount before tax (total value before tax of the invoice in the currency of the invoice) */
		currency_amount_before_tax?: string | null;
		/** Invoice exchange rate (used to convert the invoice to euros. If the invoice currency is euro it will be 1.0) */
		exchange_rate?: string | null;
		/** Invoice issue date (ISO 8601) */
		date?: string | null;
		/** Invoice payment deadline (ISO 8601) */
		deadline?: string | null;
		/** End date of the performance period of the first invoice line that has one (ISO 8601). Used for German VAT accounting (Leistungsdatum). Null if the company does not use German accounting, or if no invoice line has a performance period. */
		performance_date?: string | null;
		/** Invoice taxable amount (in invoice currency) */
		currency_tax?: string | null;
		/** Invoice taxable amount (in euros). If the currency is euro, `currency_tax` and `tax` are identical. */
		tax?: string | null;
		/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
		language?: string | null;
		/** Invoice paid status (set to True if the invoice is paid) */
		paid?: boolean | null;
		status?: string | null;
		/** Whether the invoice was sent to the customer by email, from the app or with `send_by_email`. It is the same sending status as in the app. - `not_sent`: no email was sent and the invoice was not marked as sent. - `sent`: an email was sent, or the invoice was marked as sent in the app. - `opened`:… */
		email_status?: string | null;
		discount?: {
			/** Discount type. - absolute if it is an amount - relative if it is a percentage */
			type?: string | null;
			value?: (string & PennylaneJsonValue) | null;
		} | null;
		ledger_entry?: {
			/** Ledger entry identifier */
			id?: number | null;
		} | null;
		/** Public URL of the invoice file. The URL will expire after 30 minutes. May be null if the PDF has not been generated yet (for example right after creation or finalization); fetch the invoice again to get the URL once it is available. */
		public_file_url?: string | null;
		/** Name of the file attached to the invoice. May be null immediately after creation if the PDF has not been generated yet; fetch the invoice again to get the filename once it is available. */
		filename?: string | null;
		/** The remaining amount with VAT to pay for the invoice to be considered paid */
		remaining_amount_with_tax?: string | null;
		/** The remaining amount without VAT to pay for the invoice to be considered paid */
		remaining_amount_without_tax?: string | null;
		/** Indicates if the invoice is in draft (has not been finalized) */
		draft?: boolean | null;
		/** Additional details */
		special_mention?: string | null;
		/** Type of sale printed on the invoice (Type de vente). `goods` is a supply of goods, `services` is a supply of services, and `goods_and_services` is both. `null` means the type has not been chosen. This is not invoice line `substance`. */
		sale_type?: (string | string | null) | null;
		customer?: {
			id?: number | null;
			/** URL to get the customer. */
			url?: string | null;
		} | null;
		/** Ledger account used for reconciliation by payment method. When present, the receivable was transferred to this account. */
		payment_method_ledger_account?: {
			id?: number | null;
			/** URL to get the ledger account. */
			url?: string | null;
		} | null;
		invoice_line_sections?: {
			/** URL to get the invoice line sections of the invoice. */
			url?: string | null;
		} | null;
		invoice_lines?: {
			/** URL to get the invoice lines of the invoice. */
			url?: string | null;
		} | null;
		custom_header_fields?: {
			/** URL to get the custom header fields of the invoice. */
			url?: string | null;
		} | null;
		categories?: {
			/** URL to get the categories of the invoice. */
			url?: string | null;
		} | null;
		pdf_invoice_free_text?: string | null;
		pdf_invoice_subject?: string | null;
		pdf_description?: string | null;
		billing_subscription?: {
			id?: number | null;
		} | null;
		/** The credited invoice if the invoice is a credit note. */
		credited_invoice?: {
			id?: number | null;
			/** URL to get the credited invoice. */
			url?: string | null;
		} | null;
		customer_invoice_template?: {
			id?: number | null;
		} | null;
		/** This reconciles the invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
		transaction_reference?: {
			/** The banking provider for the transaction */
			banking_provider?: string | null;
			/** Name of the field that you want to match */
			provider_field_name?: string | null;
			/** Value that you want to match */
			provider_field_value?: string | null;
		} | null;
		payments?: {
			/** URL to get the payments of the invoice. */
			url?: string | null;
		} | null;
		matched_transactions?: {
			/** URL to get the transactions of the invoice. */
			url?: string | null;
		} | null;
		appendices?: {
			/** URL to get the appendices of the invoice. */
			url?: string | null;
		} | null;
		/** Link to the installments of the invoice. */
		installments?: {
			/** URL to get the installments of the invoice. */
			url?: string | null;
		} | null;
		/** The quote at the origin of the invoice */
		quote?: {
			id?: number | null;
		} | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane. (Same attribute as `external_id` in the API v1) */
		external_reference?: string | null;
		/** Buyer's purchase order reference (e-invoice field BT-13). Maximum 50 characters. */
		purchase_order_reference?: string | null;
		/** Contract reference (e-invoice field BT-12). Maximum 50 characters. */
		contract_reference?: string | null;
		/** Seller's sales order reference (e-invoice field BT-14). Maximum 50 characters. */
		sales_order_reference?: string | null;
		/** Seller identifiers sent in the e-invoice (e-invoice field BT-29). Empty when the invoice has none. */
		seller_identifiers?: Array<{
			/** Identification scheme of the identifier (ISO 6523 ICD code, 4 digits). Common codes are `0009` (SIRET), `0002` (SIREN), `0060` (DUNS) and `0088` (GLN). */
			type?: string | null;
			/** Value of the identifier. */
			value?: string | null;
		}> | null;
		/** The electronic billing address used for the e-invoicing routing of this invoice. The address comes from the e-invoicing directory, for example `123456789` or `123456789_00012`. It is null when: - the invoice is imported without a conversion to an e-invoice. - the company could not send… */
		electronic_billing_address?: string | null;
		/** E-invoicing lifecycle information managed by the PA. Contains the current status and associated reason when applicable. This field is only present for invoices sent through e-invoicing. */
		e_invoicing?: {
			status?: string | null;
			reason?: string | null;
			/** The AFNOR flow associated with this e-invoice. */
			flow?: {
				id?: string | null;
			} | null;
			/** > ⚠️ **Warning**: This feature is in beta. > Until further rollout, this field will be `null` for all invoices. > If you plan to rely on it, please get in touch with us first. Chronologically ordered e-invoicing lifecycle events received from the PA. Some events are optional and only present… */
			lifecycle_events?: Array<{
				type?: string | null;
				timestamp?: string | null;
			}> | null;
		} | null;
		/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are returned. */
		custom_fields?: Array<{
			/** The `api_name` of the custom field */
			name?: string | null;
			/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
			value?: (string | null | Array<string>) | null;
		}> | null;
		/** Whether the attached invoice file is a Factur-X document (a PDF/A-3 with an embedded structured XML). */
		factur_x?: boolean | null;
		/** Result of Schematron structural validation for Factur-X invoices. Only relevant when `factur_x` is true, null otherwise. */
		schematron_validation_status?: string | null;
		/** The time the invoice has been archived */
		archived_at?: string | null;
		/** The time the invoice has been created */
		created_at?: string | null;
		/** The last time the invoice has been updated */
		updated_at?: string | null;
	};
	'customerInvoices.createComments': {
		/** Comment identifier */
		id?: number | null;
		/** Plain text of the comment. */
		content?: string | null;
		/** Author of the comment. `null` when the comment was not written by a user. */
		user?: {
			/** First name of the author */
			first_name?: string | null;
			/** Last name of the author */
			last_name?: string | null;
		} | null;
		/** The time the comment was added */
		created_at?: string | null;
		/** The last time the comment has been updated, for example when its author edits it in Pennylane. */
		updated_at?: string | null;
	};
	'customerInvoices.createMatchedTransactions': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'customerInvoices.delete': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'customerInvoices.deleteMatchedTransactions': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'customerInvoices.finalize': {
		/** Invoice identifier */
		id?: number | null;
		label?: string | null;
		invoice_number?: string | null;
		currency?: string | null;
		/** Invoice amount (total value of the invoice in euros. If the currency is euro, `currency_amount` and `amount` are identical) */
		amount?: string | null;
		/** Invoice currency amount (total value of the invoice in the currency of the invoice) */
		currency_amount?: string | null;
		/** Invoice currency amount before tax (total value before tax of the invoice in the currency of the invoice) */
		currency_amount_before_tax?: string | null;
		/** Invoice exchange rate (used to convert the invoice to euros. If the invoice currency is euro it will be 1.0) */
		exchange_rate?: string | null;
		/** Invoice issue date (ISO 8601) */
		date?: string | null;
		/** Invoice payment deadline (ISO 8601) */
		deadline?: string | null;
		/** End date of the performance period of the first invoice line that has one (ISO 8601). Used for German VAT accounting (Leistungsdatum). Null if the company does not use German accounting, or if no invoice line has a performance period. */
		performance_date?: string | null;
		/** Invoice taxable amount (in invoice currency) */
		currency_tax?: string | null;
		/** Invoice taxable amount (in euros). If the currency is euro, `currency_tax` and `tax` are identical. */
		tax?: string | null;
		/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
		language?: string | null;
		/** Invoice paid status (set to True if the invoice is paid) */
		paid?: boolean | null;
		status?: string | null;
		/** Whether the invoice was sent to the customer by email, from the app or with `send_by_email`. It is the same sending status as in the app. - `not_sent`: no email was sent and the invoice was not marked as sent. - `sent`: an email was sent, or the invoice was marked as sent in the app. - `opened`:… */
		email_status?: string | null;
		discount?: {
			/** Discount type. - absolute if it is an amount - relative if it is a percentage */
			type?: string | null;
			value?: (string & PennylaneJsonValue) | null;
		} | null;
		ledger_entry?: {
			/** Ledger entry identifier */
			id?: number | null;
		} | null;
		/** Public URL of the invoice file. The URL will expire after 30 minutes. May be null if the PDF has not been generated yet (for example right after creation or finalization); fetch the invoice again to get the URL once it is available. */
		public_file_url?: string | null;
		/** Name of the file attached to the invoice. May be null immediately after creation if the PDF has not been generated yet; fetch the invoice again to get the filename once it is available. */
		filename?: string | null;
		/** The remaining amount with VAT to pay for the invoice to be considered paid */
		remaining_amount_with_tax?: string | null;
		/** The remaining amount without VAT to pay for the invoice to be considered paid */
		remaining_amount_without_tax?: string | null;
		/** Indicates if the invoice is in draft (has not been finalized) */
		draft?: boolean | null;
		/** Additional details */
		special_mention?: string | null;
		/** Type of sale printed on the invoice (Type de vente). `goods` is a supply of goods, `services` is a supply of services, and `goods_and_services` is both. `null` means the type has not been chosen. This is not invoice line `substance`. */
		sale_type?: (string | string | null) | null;
		customer?: {
			id?: number | null;
			/** URL to get the customer. */
			url?: string | null;
		} | null;
		/** Ledger account used for reconciliation by payment method. When present, the receivable was transferred to this account. */
		payment_method_ledger_account?: {
			id?: number | null;
			/** URL to get the ledger account. */
			url?: string | null;
		} | null;
		invoice_line_sections?: {
			/** URL to get the invoice line sections of the invoice. */
			url?: string | null;
		} | null;
		invoice_lines?: {
			/** URL to get the invoice lines of the invoice. */
			url?: string | null;
		} | null;
		custom_header_fields?: {
			/** URL to get the custom header fields of the invoice. */
			url?: string | null;
		} | null;
		categories?: {
			/** URL to get the categories of the invoice. */
			url?: string | null;
		} | null;
		pdf_invoice_free_text?: string | null;
		pdf_invoice_subject?: string | null;
		pdf_description?: string | null;
		billing_subscription?: {
			id?: number | null;
		} | null;
		/** The credited invoice if the invoice is a credit note. */
		credited_invoice?: {
			id?: number | null;
			/** URL to get the credited invoice. */
			url?: string | null;
		} | null;
		customer_invoice_template?: {
			id?: number | null;
		} | null;
		/** This reconciles the invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
		transaction_reference?: {
			/** The banking provider for the transaction */
			banking_provider?: string | null;
			/** Name of the field that you want to match */
			provider_field_name?: string | null;
			/** Value that you want to match */
			provider_field_value?: string | null;
		} | null;
		payments?: {
			/** URL to get the payments of the invoice. */
			url?: string | null;
		} | null;
		matched_transactions?: {
			/** URL to get the transactions of the invoice. */
			url?: string | null;
		} | null;
		appendices?: {
			/** URL to get the appendices of the invoice. */
			url?: string | null;
		} | null;
		/** Link to the installments of the invoice. */
		installments?: {
			/** URL to get the installments of the invoice. */
			url?: string | null;
		} | null;
		/** The quote at the origin of the invoice */
		quote?: {
			id?: number | null;
		} | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane. (Same attribute as `external_id` in the API v1) */
		external_reference?: string | null;
		/** Buyer's purchase order reference (e-invoice field BT-13). Maximum 50 characters. */
		purchase_order_reference?: string | null;
		/** Contract reference (e-invoice field BT-12). Maximum 50 characters. */
		contract_reference?: string | null;
		/** Seller's sales order reference (e-invoice field BT-14). Maximum 50 characters. */
		sales_order_reference?: string | null;
		/** Seller identifiers sent in the e-invoice (e-invoice field BT-29). Empty when the invoice has none. */
		seller_identifiers?: Array<{
			/** Identification scheme of the identifier (ISO 6523 ICD code, 4 digits). Common codes are `0009` (SIRET), `0002` (SIREN), `0060` (DUNS) and `0088` (GLN). */
			type?: string | null;
			/** Value of the identifier. */
			value?: string | null;
		}> | null;
		/** The electronic billing address used for the e-invoicing routing of this invoice. The address comes from the e-invoicing directory, for example `123456789` or `123456789_00012`. It is null when: - the invoice is imported without a conversion to an e-invoice. - the company could not send… */
		electronic_billing_address?: string | null;
		/** E-invoicing lifecycle information managed by the PA. Contains the current status and associated reason when applicable. This field is only present for invoices sent through e-invoicing. */
		e_invoicing?: {
			status?: string | null;
			reason?: string | null;
			/** The AFNOR flow associated with this e-invoice. */
			flow?: {
				id?: string | null;
			} | null;
			/** > ⚠️ **Warning**: This feature is in beta. > Until further rollout, this field will be `null` for all invoices. > If you plan to rely on it, please get in touch with us first. Chronologically ordered e-invoicing lifecycle events received from the PA. Some events are optional and only present… */
			lifecycle_events?: Array<{
				type?: string | null;
				timestamp?: string | null;
			}> | null;
		} | null;
		/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are returned. */
		custom_fields?: Array<{
			/** The `api_name` of the custom field */
			name?: string | null;
			/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
			value?: (string | null | Array<string>) | null;
		}> | null;
		/** Whether the attached invoice file is a Factur-X document (a PDF/A-3 with an embedded structured XML). */
		factur_x?: boolean | null;
		/** Result of Schematron structural validation for Factur-X invoices. Only relevant when `factur_x` is true, null otherwise. */
		schematron_validation_status?: string | null;
		/** The time the invoice has been archived */
		archived_at?: string | null;
		/** The time the invoice has been created */
		created_at?: string | null;
		/** The last time the invoice has been updated */
		updated_at?: string | null;
	};
	'customerInvoices.get': {
		/** Invoice identifier */
		id?: number | null;
		label?: string | null;
		invoice_number?: string | null;
		currency?: string | null;
		/** Invoice amount (total value of the invoice in euros. If the currency is euro, `currency_amount` and `amount` are identical) */
		amount?: string | null;
		/** Invoice currency amount (total value of the invoice in the currency of the invoice) */
		currency_amount?: string | null;
		/** Invoice currency amount before tax (total value before tax of the invoice in the currency of the invoice) */
		currency_amount_before_tax?: string | null;
		/** Invoice exchange rate (used to convert the invoice to euros. If the invoice currency is euro it will be 1.0) */
		exchange_rate?: string | null;
		/** Invoice issue date (ISO 8601) */
		date?: string | null;
		/** Invoice payment deadline (ISO 8601) */
		deadline?: string | null;
		/** End date of the performance period of the first invoice line that has one (ISO 8601). Used for German VAT accounting (Leistungsdatum). Null if the company does not use German accounting, or if no invoice line has a performance period. */
		performance_date?: string | null;
		/** Invoice taxable amount (in invoice currency) */
		currency_tax?: string | null;
		/** Invoice taxable amount (in euros). If the currency is euro, `currency_tax` and `tax` are identical. */
		tax?: string | null;
		/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
		language?: string | null;
		/** Invoice paid status (set to True if the invoice is paid) */
		paid?: boolean | null;
		status?: string | null;
		/** Whether the invoice was sent to the customer by email, from the app or with `send_by_email`. It is the same sending status as in the app. - `not_sent`: no email was sent and the invoice was not marked as sent. - `sent`: an email was sent, or the invoice was marked as sent in the app. - `opened`:… */
		email_status?: string | null;
		discount?: {
			/** Discount type. - absolute if it is an amount - relative if it is a percentage */
			type?: string | null;
			value?: (string & PennylaneJsonValue) | null;
		} | null;
		ledger_entry?: {
			/** Ledger entry identifier */
			id?: number | null;
		} | null;
		/** Public URL of the invoice file. The URL will expire after 30 minutes. May be null if the PDF has not been generated yet (for example right after creation or finalization); fetch the invoice again to get the URL once it is available. */
		public_file_url?: string | null;
		/** Name of the file attached to the invoice. May be null immediately after creation if the PDF has not been generated yet; fetch the invoice again to get the filename once it is available. */
		filename?: string | null;
		/** The remaining amount with VAT to pay for the invoice to be considered paid */
		remaining_amount_with_tax?: string | null;
		/** The remaining amount without VAT to pay for the invoice to be considered paid */
		remaining_amount_without_tax?: string | null;
		/** Indicates if the invoice is in draft (has not been finalized) */
		draft?: boolean | null;
		/** Additional details */
		special_mention?: string | null;
		/** Type of sale printed on the invoice (Type de vente). `goods` is a supply of goods, `services` is a supply of services, and `goods_and_services` is both. `null` means the type has not been chosen. This is not invoice line `substance`. */
		sale_type?: (string | string | null) | null;
		customer?: {
			id?: number | null;
			/** URL to get the customer. */
			url?: string | null;
		} | null;
		/** Ledger account used for reconciliation by payment method. When present, the receivable was transferred to this account. */
		payment_method_ledger_account?: {
			id?: number | null;
			/** URL to get the ledger account. */
			url?: string | null;
		} | null;
		invoice_line_sections?: {
			/** URL to get the invoice line sections of the invoice. */
			url?: string | null;
		} | null;
		invoice_lines?: {
			/** URL to get the invoice lines of the invoice. */
			url?: string | null;
		} | null;
		custom_header_fields?: {
			/** URL to get the custom header fields of the invoice. */
			url?: string | null;
		} | null;
		categories?: {
			/** URL to get the categories of the invoice. */
			url?: string | null;
		} | null;
		pdf_invoice_free_text?: string | null;
		pdf_invoice_subject?: string | null;
		pdf_description?: string | null;
		billing_subscription?: {
			id?: number | null;
		} | null;
		/** The credited invoice if the invoice is a credit note. */
		credited_invoice?: {
			id?: number | null;
			/** URL to get the credited invoice. */
			url?: string | null;
		} | null;
		customer_invoice_template?: {
			id?: number | null;
		} | null;
		/** This reconciles the invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
		transaction_reference?: {
			/** The banking provider for the transaction */
			banking_provider?: string | null;
			/** Name of the field that you want to match */
			provider_field_name?: string | null;
			/** Value that you want to match */
			provider_field_value?: string | null;
		} | null;
		payments?: {
			/** URL to get the payments of the invoice. */
			url?: string | null;
		} | null;
		matched_transactions?: {
			/** URL to get the transactions of the invoice. */
			url?: string | null;
		} | null;
		appendices?: {
			/** URL to get the appendices of the invoice. */
			url?: string | null;
		} | null;
		/** Link to the installments of the invoice. */
		installments?: {
			/** URL to get the installments of the invoice. */
			url?: string | null;
		} | null;
		/** The quote at the origin of the invoice */
		quote?: {
			id?: number | null;
		} | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane. (Same attribute as `external_id` in the API v1) */
		external_reference?: string | null;
		/** Buyer's purchase order reference (e-invoice field BT-13). Maximum 50 characters. */
		purchase_order_reference?: string | null;
		/** Contract reference (e-invoice field BT-12). Maximum 50 characters. */
		contract_reference?: string | null;
		/** Seller's sales order reference (e-invoice field BT-14). Maximum 50 characters. */
		sales_order_reference?: string | null;
		/** Seller identifiers sent in the e-invoice (e-invoice field BT-29). Empty when the invoice has none. */
		seller_identifiers?: Array<{
			/** Identification scheme of the identifier (ISO 6523 ICD code, 4 digits). Common codes are `0009` (SIRET), `0002` (SIREN), `0060` (DUNS) and `0088` (GLN). */
			type?: string | null;
			/** Value of the identifier. */
			value?: string | null;
		}> | null;
		/** The electronic billing address used for the e-invoicing routing of this invoice. The address comes from the e-invoicing directory, for example `123456789` or `123456789_00012`. It is null when: - the invoice is imported without a conversion to an e-invoice. - the company could not send… */
		electronic_billing_address?: string | null;
		/** E-invoicing lifecycle information managed by the PA. Contains the current status and associated reason when applicable. This field is only present for invoices sent through e-invoicing. */
		e_invoicing?: {
			status?: string | null;
			reason?: string | null;
			/** The AFNOR flow associated with this e-invoice. */
			flow?: {
				id?: string | null;
			} | null;
			/** > ⚠️ **Warning**: This feature is in beta. > Until further rollout, this field will be `null` for all invoices. > If you plan to rely on it, please get in touch with us first. Chronologically ordered e-invoicing lifecycle events received from the PA. Some events are optional and only present… */
			lifecycle_events?: Array<{
				type?: string | null;
				timestamp?: string | null;
			}> | null;
		} | null;
		/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are returned. */
		custom_fields?: Array<{
			/** The `api_name` of the custom field */
			name?: string | null;
			/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
			value?: (string | null | Array<string>) | null;
		}> | null;
		/** Whether the attached invoice file is a Factur-X document (a PDF/A-3 with an embedded structured XML). */
		factur_x?: boolean | null;
		/** Result of Schematron structural validation for Factur-X invoices. Only relevant when `factur_x` is true, null otherwise. */
		schematron_validation_status?: string | null;
		/** The time the invoice has been archived */
		archived_at?: string | null;
		/** The time the invoice has been created */
		created_at?: string | null;
		/** The last time the invoice has been updated */
		updated_at?: string | null;
	};
	'customerInvoices.list': {
		/** Array of customer invoices */
		items?: Array<{
			/** Invoice identifier */
			id?: number | null;
			label?: string | null;
			invoice_number?: string | null;
			currency?: string | null;
			/** Invoice amount (total value of the invoice in euros. If the currency is euro, `currency_amount` and `amount` are identical) */
			amount?: string | null;
			/** Invoice currency amount (total value of the invoice in the currency of the invoice) */
			currency_amount?: string | null;
			/** Invoice currency amount before tax (total value before tax of the invoice in the currency of the invoice) */
			currency_amount_before_tax?: string | null;
			/** Invoice exchange rate (used to convert the invoice to euros. If the invoice currency is euro it will be 1.0) */
			exchange_rate?: string | null;
			/** Invoice issue date (ISO 8601) */
			date?: string | null;
			/** Invoice payment deadline (ISO 8601) */
			deadline?: string | null;
			/** End date of the performance period of the first invoice line that has one (ISO 8601). Used for German VAT accounting (Leistungsdatum). Null if the company does not use German accounting, or if no invoice line has a performance period. */
			performance_date?: string | null;
			/** Invoice taxable amount (in invoice currency) */
			currency_tax?: string | null;
			/** Invoice taxable amount (in euros). If the currency is euro, `currency_tax` and `tax` are identical. */
			tax?: string | null;
			/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
			language?: string | null;
			/** Invoice paid status (set to True if the invoice is paid) */
			paid?: boolean | null;
			status?: string | null;
			/** Whether the invoice was sent to the customer by email, from the app or with `send_by_email`. It is the same sending status as in the app. - `not_sent`: no email was sent and the invoice was not marked as sent. - `sent`: an email was sent, or the invoice was marked as sent in the app. - `opened`:… */
			email_status?: string | null;
			discount?: {
				/** Discount type. - absolute if it is an amount - relative if it is a percentage */
				type?: string | null;
				value?: (string & PennylaneJsonValue) | null;
			} | null;
			ledger_entry?: {
				/** Ledger entry identifier */
				id?: number | null;
			} | null;
			/** Public URL of the invoice file. The URL will expire after 30 minutes. May be null if the PDF has not been generated yet (for example right after creation or finalization); fetch the invoice again to get the URL once it is available. */
			public_file_url?: string | null;
			/** Name of the file attached to the invoice. May be null immediately after creation if the PDF has not been generated yet; fetch the invoice again to get the filename once it is available. */
			filename?: string | null;
			/** The remaining amount with VAT to pay for the invoice to be considered paid */
			remaining_amount_with_tax?: string | null;
			/** The remaining amount without VAT to pay for the invoice to be considered paid */
			remaining_amount_without_tax?: string | null;
			/** Indicates if the invoice is in draft (has not been finalized) */
			draft?: boolean | null;
			/** Additional details */
			special_mention?: string | null;
			/** Type of sale printed on the invoice (Type de vente). `goods` is a supply of goods, `services` is a supply of services, and `goods_and_services` is both. `null` means the type has not been chosen. This is not invoice line `substance`. */
			sale_type?: (string | string | null) | null;
			customer?: {
				id?: number | null;
				/** URL to get the customer. */
				url?: string | null;
			} | null;
			/** Ledger account used for reconciliation by payment method. When present, the receivable was transferred to this account. */
			payment_method_ledger_account?: {
				id?: number | null;
				/** URL to get the ledger account. */
				url?: string | null;
			} | null;
			invoice_line_sections?: {
				/** URL to get the invoice line sections of the invoice. */
				url?: string | null;
			} | null;
			invoice_lines?: {
				/** URL to get the invoice lines of the invoice. */
				url?: string | null;
			} | null;
			custom_header_fields?: {
				/** URL to get the custom header fields of the invoice. */
				url?: string | null;
			} | null;
			categories?: {
				/** URL to get the categories of the invoice. */
				url?: string | null;
			} | null;
			pdf_invoice_free_text?: string | null;
			pdf_invoice_subject?: string | null;
			pdf_description?: string | null;
			billing_subscription?: {
				id?: number | null;
			} | null;
			/** The credited invoice if the invoice is a credit note. */
			credited_invoice?: {
				id?: number | null;
				/** URL to get the credited invoice. */
				url?: string | null;
			} | null;
			customer_invoice_template?: {
				id?: number | null;
			} | null;
			/** This reconciles the invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
			transaction_reference?: {
				/** The banking provider for the transaction */
				banking_provider?: string | null;
				/** Name of the field that you want to match */
				provider_field_name?: string | null;
				/** Value that you want to match */
				provider_field_value?: string | null;
			} | null;
			payments?: {
				/** URL to get the payments of the invoice. */
				url?: string | null;
			} | null;
			matched_transactions?: {
				/** URL to get the transactions of the invoice. */
				url?: string | null;
			} | null;
			appendices?: {
				/** URL to get the appendices of the invoice. */
				url?: string | null;
			} | null;
			/** Link to the installments of the invoice. */
			installments?: {
				/** URL to get the installments of the invoice. */
				url?: string | null;
			} | null;
			/** The quote at the origin of the invoice */
			quote?: {
				id?: number | null;
			} | null;
			/** The unique external reference that was assigned during creation either by you or Pennylane. (Same attribute as `external_id` in the API v1) */
			external_reference?: string | null;
			/** Buyer's purchase order reference (e-invoice field BT-13). Maximum 50 characters. */
			purchase_order_reference?: string | null;
			/** Contract reference (e-invoice field BT-12). Maximum 50 characters. */
			contract_reference?: string | null;
			/** Seller's sales order reference (e-invoice field BT-14). Maximum 50 characters. */
			sales_order_reference?: string | null;
			/** Seller identifiers sent in the e-invoice (e-invoice field BT-29). Empty when the invoice has none. */
			seller_identifiers?: Array<{
				/** Identification scheme of the identifier (ISO 6523 ICD code, 4 digits). Common codes are `0009` (SIRET), `0002` (SIREN), `0060` (DUNS) and `0088` (GLN). */
				type?: string | null;
				/** Value of the identifier. */
				value?: string | null;
			}> | null;
			/** The electronic billing address used for the e-invoicing routing of this invoice. The address comes from the e-invoicing directory, for example `123456789` or `123456789_00012`. It is null when: - the invoice is imported without a conversion to an e-invoice. - the company could not send… */
			electronic_billing_address?: string | null;
			/** E-invoicing lifecycle information managed by the PA. Contains the current status and associated reason when applicable. This field is only present for invoices sent through e-invoicing. */
			e_invoicing?: {
				status?: string | null;
				reason?: string | null;
				/** The AFNOR flow associated with this e-invoice. */
				flow?: {
					id?: string | null;
				} | null;
				/** > ⚠️ **Warning**: This feature is in beta. > Until further rollout, this field will be `null` for all invoices. > If you plan to rely on it, please get in touch with us first. Chronologically ordered e-invoicing lifecycle events received from the PA. Some events are optional and only present… */
				lifecycle_events?: Array<{
					type?: string | null;
					timestamp?: string | null;
				}> | null;
			} | null;
			/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are returned. */
			custom_fields?: Array<{
				/** The `api_name` of the custom field */
				name?: string | null;
				/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
				value?: (string | null | Array<string>) | null;
			}> | null;
			/** Whether the attached invoice file is a Factur-X document (a PDF/A-3 with an embedded structured XML). */
			factur_x?: boolean | null;
			/** Result of Schematron structural validation for Factur-X invoices. Only relevant when `factur_x` is true, null otherwise. */
			schematron_validation_status?: string | null;
			/** The time the invoice has been archived */
			archived_at?: string | null;
			/** The time the invoice has been created */
			created_at?: string | null;
			/** The last time the invoice has been updated */
			updated_at?: string | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	} & {
		/** Container for all included resources */
		included?: {
			/** Invoice lines grouped by parent invoice ID */
			invoice_lines?: Record<
				string,
				{
					/** Array of invoice lines (up to 20 items) */
					items?: Array<{
						/** Invoice line id */
						id?: number | null;
						/** Invoice line label */
						label?: string | null;
						/** The kind of unit which applies to the amount */
						unit?: string | null;
						/** Invoice line item quantity (number of items) */
						quantity?: string | null;
						/** The total amount of the invoice lines in euros including taxes and deducting discounts */
						amount?: string | null;
						/** The total amount of the invoice lines in the document's currency including taxes and deducting discounts. If the currency is euro, amount and currency_amount are identical. */
						currency_amount?: string | null;
						/** Invoice line description */
						description?: string | null;
						product?: {
							/** Product id */
							id?: number | null;
							/** URL to get the product. */
							url?: string | null;
						} | null;
						/** EAN code (8 or 13 digits) set on the line itself. `null` when the line has none; a product's EAN code is on the product. */
						ean_code?: string | null;
						/** Ledger account of the invoice line. */
						ledger_account?: {
							id?: number | null;
							/** Ledger account number */
							number?: string | null;
							/** URL to get the ledger account. */
							url?: string | null;
						} | null;
						/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
						vat_rate?: string | null;
						/** Total amount before tax in currency */
						currency_amount_before_tax?: string | null;
						/** Total tax amount in currency */
						currency_tax?: string | null;
						/** Total tax amount in euros */
						tax?: string | null;
						/** Unit price (excluding tax) */
						raw_currency_unit_price?: string | null;
						discount?: {
							/** Discount type. - absolute if it is an amount - relative if it is a percentage */
							type?: string | null;
							/** Discount value on the total amount before tax of the invoice */
							value?: string | null;
						} | null;
						/** Has to correspond to the rank number of a line items section in which the line item should be */
						section_rank?: number | null;
						imputation_dates?: {
							/** Start date of the imputation period (ISO 8601) */
							start_date?: string | null;
							/** End date of the imputation period (ISO 8601) */
							end_date?: string | null;
						} | null;
						/** Date range during which the service or delivery was performed (ISO 8601). Used for German VAT accounting (Leistungsdatum). */
						performance_period?: {
							/** Start date of the performance period (ISO 8601). Null for single-date types. */
							start_date?: string | null;
							/** End date of the performance period (ISO 8601) */
							end_date?: string | null;
							date_type?: (string | string | null) | null;
						} | null;
						created_at?: string | null;
						updated_at?: string | null;
						/** Derived from the line's ledger account. Returns `goods` or `services` when unambiguous, or `null` otherwise (e.g. mixed partial-invoice lines). */
						substance?: (string | string | null) | null;
						/** Values of the invoice line custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. Only custom fields shown on invoice lines are returned. */
						custom_fields?: Array<{
							/** The `api_name` of the custom field */
							name?: string | null;
							/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
							value?: (string | null | Array<string>) | null;
						}> | null;
					}> | null;
					/** Whether more invoice lines exist beyond this set */
					has_more?: boolean | null;
					/** URL to fetch the next page of invoice lines (null if no more pages) */
					next_url?: string | null;
				}
			> | null;
		} | null;
	};
	'customerInvoices.listAppendices': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			/** URL to the uploaded file. */
			url?: string | null;
			filename?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'customerInvoices.listCategories': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** The ledger account the category is wired to, or `null` when none is set. */
			ledger_account?: {
				id?: number | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
		}> | null;
	};
	'customerInvoices.listComments': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Comment identifier */
			id?: number | null;
			/** Plain text of the comment. */
			content?: string | null;
			/** Author of the comment. `null` when the comment was not written by a user. */
			user?: {
				/** First name of the author */
				first_name?: string | null;
				/** Last name of the author */
				last_name?: string | null;
			} | null;
			/** The time the comment was added */
			created_at?: string | null;
			/** The last time the comment has been updated, for example when its author edits it in Pennylane. */
			updated_at?: string | null;
		}> | null;
	};
	'customerInvoices.listCustomHeaderFields': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Custom header field id */
			id?: number | null;
			/** Custom header field title */
			title?: string | null;
			/** Custom header field value */
			value?: string | null;
			/** The rank of the field in the invoice. The rank is used to order the fields in the invoice. */
			rank?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'customerInvoices.listInstallments': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Installment id */
			id?: number | null;
			/** Installment payment deadline (ISO 8601) */
			deadline?: string | null;
			/** Installment amount (total value of the installment in euros. If the currency is `EUR`, `currency_amount` and `amount` are identical) */
			amount?: string | null;
			/** Installment currency amount (total value of the installment in the currency of the invoice) */
			currency_amount?: string | null;
			currency?: string | null;
			/** The remaining amount with VAT to pay for the installment to be considered paid */
			remaining_amount_with_tax?: string | null;
			status?: string | null;
			payment_methods?: Array<string> | null;
		}> | null;
	};
	'customerInvoices.listInvoiceLineSections': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Invoice line section id */
			id?: number | null;
			/** Invoice line section label */
			title?: string | null;
			/** Invoice line section description */
			description?: string | null;
			/** Sections are displayed from the lowest rank to the highest. Each rank is unique. Ranks can start at 0. */
			rank?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'customerInvoices.listInvoiceLines': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Invoice line id */
			id?: number | null;
			/** Invoice line label */
			label?: string | null;
			/** The kind of unit which applies to the amount */
			unit?: string | null;
			/** Invoice line item quantity (number of items) */
			quantity?: string | null;
			/** The total amount of the invoice lines in euros including taxes and deducting discounts */
			amount?: string | null;
			/** The total amount of the invoice lines in the document's currency including taxes and deducting discounts. If the currency is euro, amount and currency_amount are identical. */
			currency_amount?: string | null;
			/** Invoice line description */
			description?: string | null;
			product?: {
				/** Product id */
				id?: number | null;
				/** URL to get the product. */
				url?: string | null;
			} | null;
			/** EAN code (8 or 13 digits) set on the line itself. `null` when the line has none; a product's EAN code is on the product. */
			ean_code?: string | null;
			/** Ledger account of the invoice line. */
			ledger_account?: {
				id?: number | null;
				/** Ledger account number */
				number?: string | null;
				/** URL to get the ledger account. */
				url?: string | null;
			} | null;
			/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
			vat_rate?: string | null;
			/** Total amount before tax in currency */
			currency_amount_before_tax?: string | null;
			/** Total tax amount in currency */
			currency_tax?: string | null;
			/** Total tax amount in euros */
			tax?: string | null;
			/** Unit price (excluding tax) */
			raw_currency_unit_price?: string | null;
			discount?: {
				/** Discount type. - absolute if it is an amount - relative if it is a percentage */
				type?: string | null;
				/** Discount value on the total amount before tax of the invoice */
				value?: string | null;
			} | null;
			/** Has to correspond to the rank number of a line items section in which the line item should be */
			section_rank?: number | null;
			/** Position of the line inside its section. In the app and on the PDF, the lines are sorted by `section_rank`, then by `rank`. It is null for a line with no position. */
			rank?: number | null;
			imputation_dates?: {
				/** Start date of the imputation period (ISO 8601) */
				start_date?: string | null;
				/** End date of the imputation period (ISO 8601) */
				end_date?: string | null;
			} | null;
			/** Date range during which the service or delivery was performed (ISO 8601). Used for German VAT accounting (Leistungsdatum). */
			performance_period?: {
				/** Start date of the performance period (ISO 8601). Null for single-date types. */
				start_date?: string | null;
				/** End date of the performance period (ISO 8601) */
				end_date?: string | null;
				date_type?: (string | string | null) | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Derived from the line's ledger account. Returns `goods` or `services` when unambiguous, or `null` otherwise (e.g. mixed partial-invoice lines). */
			substance?: (string | string | null) | null;
			/** Values of the invoice line custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. Only custom fields shown on invoice lines are returned. */
			custom_fields?: Array<{
				/** The `api_name` of the custom field */
				name?: string | null;
				/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
				value?: (string | null | Array<string>) | null;
			}> | null;
		}> | null;
	};
	'customerInvoices.listMatchedTransactions': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Bank transaction identifier */
			id?: number | null;
			label?: string | null;
			/** When `true`, the transaction need to be justified and matched with an invoice */
			attachment_required?: boolean | null;
			date?: string | null;
			/** This is the balance of the bank transaction after it has been processed. */
			outstanding_balance?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			archived_at?: string | null;
			currency?: (string | string | null) | null;
			/** Amount in the currency of the transaction. */
			currency_amount?: string | null;
			/** Transaction amount in euros. If the currency is euro, `currency_amount` and `amount` are identical. */
			amount?: string | null;
			/** Fee in the currency of the transaction. */
			currency_fee?: string | null;
			/** Transaction fee in euros. If the currency is euro, `currency_fee` and `fee` are identical. */
			fee?: string | null;
			journal?: {
				id?: number | null;
			} | null;
			bank_account?: {
				id?: number | null;
				url?: string | null;
			} | null;
			pro_account_expense?: {
				employee?: {
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
				} | null;
				card_masked_number?: string | null;
			} | null;
			customer?: {
				id?: number | null;
				url?: string | null;
			} | null;
			categories?: Array<{
				id?: number | null;
				label?: string | null;
				weight?: string | null;
				category_group?: {
					id?: number | null;
				} | null;
				analytical_code?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		}> | null;
	};
	'customerInvoices.listPayments': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Payment id */
			id?: number | null;
			/** Payment label */
			label?: string | null;
			currency?: (string | string | null) | null;
			/** The amount of the payment in the currency */
			currency_amount?: string | null;
			status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'customerInvoices.updateCategories': Array<{
		id?: number | null;
		label?: string | null;
		weight?: string | null;
		category_group?: {
			id?: number | null;
		} | null;
		analytical_code?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The ledger account the category is wired to, or `null` when none is set. */
		ledger_account?: {
			id?: number | null;
			/** The URL to the ledger account */
			url?: string | null;
		} | null;
	}>;
	'customers.create':
		| {
				id?: number | null;
				name?: string | null;
				billing_iban?: string | null;
				/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
				payment_conditions?: string | null;
				/** The name of the person to whom the invoice is addressed */
				recipient?: string | null;
				phone?: string | null;
				reference?: string | null;
				notes?: string | null;
				vat_number?: string | null;
				reg_no?: string | null;
				/** The electronic billing address of the company customer used for e-invoicing routing. Based on the customer's SIREN or SIRET. */
				electronic_billing_address?: string | null;
				/** Whether the company customer is a French public administration. Based on the public administration check when available, otherwise on the customer's SIREN. */
				public_administration?: boolean | null;
				ledger_account?: {
					id?: number | null;
					/** Number of the ledger account of the customer. */
					number?: string | null;
					/** URL to get the ledger account of the customer. */
					url?: string | null;
				} | null;
				emails?: Array<string> | null;
				billing_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				delivery_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				customer_type?: string | null;
				/** The unique external reference assigned to this customer, assigned on creation either by you or Pennylane. */
				external_reference?: string | null;
				/** The language in which the customer will receive invoices. Default is `fr_FR` */
				billing_language?: string | null;
				/** GoCardless mandates associated with this customer */
				mandates?: {
					/** URL to list GoCardless mandates associated with this customer */
					url?: string | null;
				} | null;
				/** Pro Account mandates associated with this customer */
				pro_account_mandates?: {
					/** URL to list Pro Account mandates associated with this customer */
					url?: string | null;
				} | null;
				contacts?: {
					/** URL to get the contacts of the customer. */
					url?: string | null;
				} | null;
		  }
		| {
				id?: number | null;
				name?: string | null;
				billing_iban?: string | null;
				/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
				payment_conditions?: string | null;
				recipient?: string | null;
				phone?: string | null;
				reference?: string | null;
				notes?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				ledger_account?: {
					id?: number | null;
					/** Number of the ledger account of the customer. */
					number?: string | null;
					/** URL to get the ledger account of the customer. */
					url?: string | null;
				} | null;
				emails?: Array<string> | null;
				billing_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				delivery_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				customer_type?: string | null;
				/** The unique external reference assigned to this customer, assigned on creation either by you or Pennylane. (Same attribute as `source_id` in the API v1) */
				external_reference?: string | null;
				/** The language in which the customer will receive invoices. Default is `fr_FR` */
				billing_language?: string | null;
				/** GoCardless mandates associated with this customer */
				mandates?: {
					/** URL to list GoCardless mandates associated with this customer */
					url?: string | null;
				} | null;
				/** Pro Account mandates associated with this customer */
				pro_account_mandates?: {
					/** URL to list Pro Account mandates associated with this customer */
					url?: string | null;
				} | null;
				contacts?: {
					/** URL to get the contacts of the customer. */
					url?: string | null;
				} | null;
		  };
	'customers.createContacts': {
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		role?: string | null;
		email?: string | null;
		telephone_number?: string | null;
		mobile_number?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customers.deleteContacts': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get':
		| {
				id?: number | null;
				name?: string | null;
				billing_iban?: string | null;
				/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
				payment_conditions?: string | null;
				/** The name of the person to whom the invoice is addressed */
				recipient?: string | null;
				phone?: string | null;
				reference?: string | null;
				notes?: string | null;
				vat_number?: string | null;
				reg_no?: string | null;
				/** The electronic billing address of the company customer used for e-invoicing routing. Based on the customer's SIREN or SIRET. */
				electronic_billing_address?: string | null;
				/** Whether the company customer is a French public administration. Based on the public administration check when available, otherwise on the customer's SIREN. */
				public_administration?: boolean | null;
				ledger_account?: {
					id?: number | null;
					/** Number of the ledger account of the customer. */
					number?: string | null;
					/** URL to get the ledger account of the customer. */
					url?: string | null;
				} | null;
				emails?: Array<string> | null;
				billing_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				delivery_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				customer_type?: string | null;
				/** The unique external reference assigned to this customer, assigned on creation either by you or Pennylane. */
				external_reference?: string | null;
				/** The language in which the customer will receive invoices. Default is `fr_FR` */
				billing_language?: string | null;
				/** GoCardless mandates associated with this customer */
				mandates?: {
					/** URL to list GoCardless mandates associated with this customer */
					url?: string | null;
				} | null;
				/** Pro Account mandates associated with this customer */
				pro_account_mandates?: {
					/** URL to list Pro Account mandates associated with this customer */
					url?: string | null;
				} | null;
				contacts?: {
					/** URL to get the contacts of the customer. */
					url?: string | null;
				} | null;
		  }
		| {
				id?: number | null;
				name?: string | null;
				billing_iban?: string | null;
				/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
				payment_conditions?: string | null;
				recipient?: string | null;
				phone?: string | null;
				reference?: string | null;
				notes?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				ledger_account?: {
					id?: number | null;
					/** Number of the ledger account of the customer. */
					number?: string | null;
					/** URL to get the ledger account of the customer. */
					url?: string | null;
				} | null;
				emails?: Array<string> | null;
				billing_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				delivery_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				customer_type?: string | null;
				/** The unique external reference assigned to this customer, assigned on creation either by you or Pennylane. (Same attribute as `source_id` in the API v1) */
				external_reference?: string | null;
				/** The language in which the customer will receive invoices. Default is `fr_FR` */
				billing_language?: string | null;
				/** GoCardless mandates associated with this customer */
				mandates?: {
					/** URL to list GoCardless mandates associated with this customer */
					url?: string | null;
				} | null;
				/** Pro Account mandates associated with this customer */
				pro_account_mandates?: {
					/** URL to list Pro Account mandates associated with this customer */
					url?: string | null;
				} | null;
				contacts?: {
					/** URL to get the contacts of the customer. */
					url?: string | null;
				} | null;
		  };
	'customers.getContacts': {
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		role?: string | null;
		email?: string | null;
		telephone_number?: string | null;
		mobile_number?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customers.list': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<
			| {
					id?: number | null;
					name?: string | null;
					billing_iban?: string | null;
					/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
					payment_conditions?: string | null;
					/** The name of the person to whom the invoice is addressed */
					recipient?: string | null;
					phone?: string | null;
					reference?: string | null;
					notes?: string | null;
					vat_number?: string | null;
					reg_no?: string | null;
					/** The electronic billing address of the company customer used for e-invoicing routing. Based on the customer's SIREN or SIRET. */
					electronic_billing_address?: string | null;
					/** Whether the company customer is a French public administration. Based on the public administration check when available, otherwise on the customer's SIREN. */
					public_administration?: boolean | null;
					ledger_account?: {
						id?: number | null;
						/** Number of the ledger account of the customer. */
						number?: string | null;
						/** URL to get the ledger account of the customer. */
						url?: string | null;
					} | null;
					emails?: Array<string> | null;
					billing_address?: {
						address?: string | null;
						postal_code?: string | null;
						city?: string | null;
						country_alpha2?: string | null;
					} | null;
					delivery_address?: {
						address?: string | null;
						postal_code?: string | null;
						city?: string | null;
						country_alpha2?: string | null;
					} | null;
					created_at?: string | null;
					updated_at?: string | null;
					customer_type?: string | null;
					/** The unique external reference assigned to this customer, assigned on creation either by you or Pennylane. */
					external_reference?: string | null;
					/** The language in which the customer will receive invoices. Default is `fr_FR` */
					billing_language?: string | null;
					/** GoCardless mandates associated with this customer */
					mandates?: {
						/** URL to list GoCardless mandates associated with this customer */
						url?: string | null;
					} | null;
					/** Pro Account mandates associated with this customer */
					pro_account_mandates?: {
						/** URL to list Pro Account mandates associated with this customer */
						url?: string | null;
					} | null;
					contacts?: {
						/** URL to get the contacts of the customer. */
						url?: string | null;
					} | null;
			  }
			| {
					id?: number | null;
					name?: string | null;
					billing_iban?: string | null;
					/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
					payment_conditions?: string | null;
					recipient?: string | null;
					phone?: string | null;
					reference?: string | null;
					notes?: string | null;
					first_name?: string | null;
					last_name?: string | null;
					ledger_account?: {
						id?: number | null;
						/** Number of the ledger account of the customer. */
						number?: string | null;
						/** URL to get the ledger account of the customer. */
						url?: string | null;
					} | null;
					emails?: Array<string> | null;
					billing_address?: {
						address?: string | null;
						postal_code?: string | null;
						city?: string | null;
						country_alpha2?: string | null;
					} | null;
					delivery_address?: {
						address?: string | null;
						postal_code?: string | null;
						city?: string | null;
						country_alpha2?: string | null;
					} | null;
					created_at?: string | null;
					updated_at?: string | null;
					customer_type?: string | null;
					/** The unique external reference assigned to this customer, assigned on creation either by you or Pennylane. (Same attribute as `source_id` in the API v1) */
					external_reference?: string | null;
					/** The language in which the customer will receive invoices. Default is `fr_FR` */
					billing_language?: string | null;
					/** GoCardless mandates associated with this customer */
					mandates?: {
						/** URL to list GoCardless mandates associated with this customer */
						url?: string | null;
					} | null;
					/** Pro Account mandates associated with this customer */
					pro_account_mandates?: {
						/** URL to list Pro Account mandates associated with this customer */
						url?: string | null;
					} | null;
					contacts?: {
						/** URL to get the contacts of the customer. */
						url?: string | null;
					} | null;
			  }
		> | null;
	};
	'customers.listCategories': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** The ledger account the category is wired to, or `null` when none is set. */
			ledger_account?: {
				id?: number | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
		}> | null;
	};
	'customers.listContacts': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			role?: string | null;
			email?: string | null;
			telephone_number?: string | null;
			mobile_number?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'customers.listElectronicBillingAddresses': {
		items?: Array<{
			electronic_billing_address?: string | null;
		}> | null;
		/** Always `false`. This endpoint returns every eligible address in a single response. */
		has_more?: boolean | null;
		/** Always `null`. This endpoint returns every eligible address in a single response. */
		next_cursor?: string | null;
	};
	'customers.update':
		| {
				id?: number | null;
				name?: string | null;
				billing_iban?: string | null;
				/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
				payment_conditions?: string | null;
				/** The name of the person to whom the invoice is addressed */
				recipient?: string | null;
				phone?: string | null;
				reference?: string | null;
				notes?: string | null;
				vat_number?: string | null;
				reg_no?: string | null;
				/** The electronic billing address of the company customer used for e-invoicing routing. Based on the customer's SIREN or SIRET. */
				electronic_billing_address?: string | null;
				/** Whether the company customer is a French public administration. Based on the public administration check when available, otherwise on the customer's SIREN. */
				public_administration?: boolean | null;
				ledger_account?: {
					id?: number | null;
					/** Number of the ledger account of the customer. */
					number?: string | null;
					/** URL to get the ledger account of the customer. */
					url?: string | null;
				} | null;
				emails?: Array<string> | null;
				billing_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				delivery_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				customer_type?: string | null;
				/** The unique external reference assigned to this customer, assigned on creation either by you or Pennylane. */
				external_reference?: string | null;
				/** The language in which the customer will receive invoices. Default is `fr_FR` */
				billing_language?: string | null;
				/** GoCardless mandates associated with this customer */
				mandates?: {
					/** URL to list GoCardless mandates associated with this customer */
					url?: string | null;
				} | null;
				/** Pro Account mandates associated with this customer */
				pro_account_mandates?: {
					/** URL to list Pro Account mandates associated with this customer */
					url?: string | null;
				} | null;
				contacts?: {
					/** URL to get the contacts of the customer. */
					url?: string | null;
				} | null;
		  }
		| {
				id?: number | null;
				name?: string | null;
				billing_iban?: string | null;
				/** Note that the `custom` option is only used on Pennylane's web app to avoid pre-filling the deadline when creating an invoice. On the API it has no effect and you will still have to provide a deadline when creating an invoice. */
				payment_conditions?: string | null;
				recipient?: string | null;
				phone?: string | null;
				reference?: string | null;
				notes?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				ledger_account?: {
					id?: number | null;
					/** Number of the ledger account of the customer. */
					number?: string | null;
					/** URL to get the ledger account of the customer. */
					url?: string | null;
				} | null;
				emails?: Array<string> | null;
				billing_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				delivery_address?: {
					address?: string | null;
					postal_code?: string | null;
					city?: string | null;
					country_alpha2?: string | null;
				} | null;
				created_at?: string | null;
				updated_at?: string | null;
				customer_type?: string | null;
				/** The unique external reference assigned to this customer, assigned on creation either by you or Pennylane. (Same attribute as `source_id` in the API v1) */
				external_reference?: string | null;
				/** The language in which the customer will receive invoices. Default is `fr_FR` */
				billing_language?: string | null;
				/** GoCardless mandates associated with this customer */
				mandates?: {
					/** URL to list GoCardless mandates associated with this customer */
					url?: string | null;
				} | null;
				/** Pro Account mandates associated with this customer */
				pro_account_mandates?: {
					/** URL to list Pro Account mandates associated with this customer */
					url?: string | null;
				} | null;
				contacts?: {
					/** URL to get the contacts of the customer. */
					url?: string | null;
				} | null;
		  };
	'customers.updateCategories': Array<{
		id?: number | null;
		label?: string | null;
		weight?: string | null;
		category_group?: {
			id?: number | null;
		} | null;
		analytical_code?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The ledger account the category is wired to, or `null` when none is set. */
		ledger_account?: {
			id?: number | null;
			/** The URL to the ledger account */
			url?: string | null;
		} | null;
	}>;
	'customers.updateContacts': {
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		role?: string | null;
		email?: string | null;
		telephone_number?: string | null;
		mobile_number?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'journals.create': {
		code?: string | null;
		id?: number | null;
		label?: string | null;
		type?: string | null;
	};
	'journals.get': {
		code?: string | null;
		id?: number | null;
		label?: string | null;
		type?: string | null;
	};
	'journals.list': {
		items?: Array<{
			code?: string | null;
			id?: number | null;
			label?: string | null;
			type?: string | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	};
	'ledgerAccounts.create': {
		id?: number | null;
		number?: string | null;
		label?: string | null;
		/** Ledger Account's VAT rate in percentage */
		vat_rate?: string | null;
		/** Ledger Account's country code (alpha2) */
		country_alpha2?: string | null;
		enabled?: boolean | null;
		type?: string | null;
		letterable?: boolean | null;
		/** Customer linked to the number of the ledger account, or `null` when the number is not a customer account. Pennylane creates this customer when a customer ledger account (such as `411…` in France) is created. At most one of `customer` and `supplier` is filled. */
		customer?: {
			id?: number | null;
			/** URL to get the customer. */
			url?: string | null;
		} | null;
		/** Supplier linked to the number of the ledger account, or `null` when the number is not a supplier account. Pennylane creates this supplier when a supplier ledger account (such as `401…` in France) is created. At most one of `customer` and `supplier` is filled. */
		supplier?: {
			id?: number | null;
			/** URL to get the supplier. */
			url?: string | null;
		} | null;
		/** The time the ledger account has been created */
		created_at?: string | null;
		/** The last time the ledger account has been updated */
		updated_at?: string | null;
	};
	'ledgerAccounts.get': {
		id?: number | null;
		number?: string | null;
		label?: string | null;
		/** Ledger Account's VAT rate in percentage */
		vat_rate?: string | null;
		/** Ledger Account's country code (alpha2) */
		country_alpha2?: string | null;
		enabled?: boolean | null;
		type?: string | null;
		letterable?: boolean | null;
		/** Customer linked to the number of the ledger account, or `null` when the number is not a customer account. Pennylane creates this customer when a customer ledger account (such as `411…` in France) is created. At most one of `customer` and `supplier` is filled. */
		customer?: {
			id?: number | null;
			/** URL to get the customer. */
			url?: string | null;
		} | null;
		/** Supplier linked to the number of the ledger account, or `null` when the number is not a supplier account. Pennylane creates this supplier when a supplier ledger account (such as `401…` in France) is created. At most one of `customer` and `supplier` is filled. */
		supplier?: {
			id?: number | null;
			/** URL to get the supplier. */
			url?: string | null;
		} | null;
		/** The time the ledger account has been created */
		created_at?: string | null;
		/** The last time the ledger account has been updated */
		updated_at?: string | null;
	};
	'ledgerAccounts.list': {
		items?: Array<{
			id?: number | null;
			number?: string | null;
			label?: string | null;
			/** Ledger Account's VAT rate in percentage */
			vat_rate?: string | null;
			/** Ledger Account's country code (alpha2) */
			country_alpha2?: string | null;
			enabled?: boolean | null;
			type?: string | null;
			letterable?: boolean | null;
			/** Customer linked to the number of the ledger account, or `null` when the number is not a customer account. Pennylane creates this customer when a customer ledger account (such as `411…` in France) is created. At most one of `customer` and `supplier` is filled. */
			customer?: {
				id?: number | null;
				/** URL to get the customer. */
				url?: string | null;
			} | null;
			/** Supplier linked to the number of the ledger account, or `null` when the number is not a supplier account. Pennylane creates this supplier when a supplier ledger account (such as `401…` in France) is created. At most one of `customer` and `supplier` is filled. */
			supplier?: {
				id?: number | null;
				/** URL to get the supplier. */
				url?: string | null;
			} | null;
			/** The time the ledger account has been created */
			created_at?: string | null;
			/** The last time the ledger account has been updated */
			updated_at?: string | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	};
	'ledgerEntries.create': {
		/** ID of the ledger entry */
		id?: number | null;
		/** Label that describes the ledger entry */
		label?: string | null;
		piece_number?: string | null;
		/** Date of the ledger entry (ISO 8601) */
		date?: string | null;
		/** The date the invoice is due */
		due_date?: string | null;
		/** Invoice number of the document linked to the ledger entry */
		invoice_number?: string | null;
		/** This attribute is **deprecated**. Please use `journal` instead. The journal ID where the ledger entry was created */
		journal_id?: number | null;
		journal?: {
			id?: number | null;
			url?: string | null;
		} | null;
		/** The accounting state of the entry. - `archived`: The entry has been archived. - `draft`: The customer invoice is still in draft and has not been finalized. - `entry`: The invoice is incomplete, some information is missing and needs to be completed. - `waiting_details`: The entry is awaiting… */
		status?: string | null;
		categories?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		/** This attribute is deprecated. Please use `filename` from `attachment` instead. */
		ledger_attachment_filename?: string | null;
		/** This attribute is deprecated. Ledger attachment ID */
		ledger_attachment_id?: number | null;
		/** The primary accounting file of this ledger entry. For invoices and most document types this is auto-generated by Pennylane. For miscellaneous entries (OD) it can be set via `file_attachment_id` on create/update, though that behavior will soon be deprecated. Files attached through the Pennylane… */
		attachment?: {
			filename?: string | null;
			/** URL to the uploaded file. */
			url?: string | null;
		} | null;
		/** Array of entry lines */
		ledger_entry_lines?: Array<{
			/** ID of the entry line */
			id?: number | null;
			/** Debit amount for the entry line */
			debit?: string | null;
			/** Credit amount for the entry line */
			credit?: string | null;
			/** This attribute is deprecated. Please use `id` from `ledger_account` instead. */
			ledger_account_id?: number | null;
			ledger_account?: {
				/** Ledger account ID */
				id?: number | null;
				/** Ledger account number */
				number?: string | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
			/** Label that describes the entry line */
			label?: string | null;
		}> | null;
	};
	'ledgerEntries.get': {
		/** ID of the ledger entry */
		id?: number | null;
		/** Label that describes the ledger entry */
		label?: string | null;
		piece_number?: string | null;
		/** Date of the ledger entry (ISO 8601) */
		date?: string | null;
		/** The date the invoice is due */
		due_date?: string | null;
		/** Invoice number of the document linked to the ledger entry */
		invoice_number?: string | null;
		/** Created at */
		created_at?: string | null;
		/** Last update */
		updated_at?: string | null;
		journal?: {
			id?: number | null;
			url?: string | null;
		} | null;
		/** The accounting state of the entry. - `archived`: The entry has been archived. - `draft`: The customer invoice is still in draft and has not been finalized. - `entry`: The invoice is incomplete, some information is missing and needs to be completed. - `waiting_details`: The entry is awaiting… */
		status?: string | null;
		categories?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		/** The primary accounting file of this ledger entry. For invoices and most document types this is auto-generated by Pennylane. For miscellaneous entries (OD) it can be set via `file_attachment_id` on create/update, though that behavior will soon be deprecated. Files attached through the Pennylane… */
		attachment?: {
			filename?: string | null;
			/** URL to the uploaded file. */
			url?: string | null;
		} | null;
		/** Array of entry lines */
		ledger_entry_lines?: Array<{
			/** ID of the entry line */
			id?: number | null;
			/** Debit amount for the entry line */
			debit?: string | null;
			/** Credit amount for the entry line */
			credit?: string | null;
			ledger_account?: {
				/** Ledger account ID */
				id?: number | null;
				/** Ledger account number */
				number?: string | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
			/** Label that describes the entry line */
			label?: string | null;
			quantity?: (string & PennylaneJsonValue) | null;
			/** Unit code as stored on the line (UN/ECE recommendation 20 code) */
			unit?: string | null;
			alternative_quantity?: (string & PennylaneJsonValue) | null;
			/** Alternative unit of the quantity (UN/ECE recommendation 20 code) */
			alternative_unit?: string | null;
		}> | null;
	};
	'ledgerEntries.list': {
		items?: Array<{
			/** ID of the ledger entry */
			id?: number | null;
			/** Created at */
			created_at?: string | null;
			/** Last update */
			updated_at?: string | null;
			/** Label that describes the ledger entry */
			label?: string | null;
			piece_number?: string | null;
			/** Date of the ledger entry (ISO 8601) */
			date?: string | null;
			/** The date the invoice is due */
			due_date?: string | null;
			/** Invoice number of the document linked to the ledger entry */
			invoice_number?: string | null;
			/** This attribute is **deprecated**. Please use `journal` instead. The journal ID where the ledger entry was created */
			journal_id?: number | null;
			journal?: {
				id?: number | null;
				url?: string | null;
			} | null;
			/** The accounting state of the entry. - `archived`: The entry has been archived. - `draft`: The customer invoice is still in draft and has not been finalized. - `entry`: The invoice is incomplete, some information is missing and needs to be completed. - `waiting_details`: The entry is awaiting… */
			status?: string | null;
			categories?: Array<{
				id?: number | null;
				label?: string | null;
				weight?: string | null;
				category_group?: {
					id?: number | null;
				} | null;
				analytical_code?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			/** This attribute is deprecated. Please use `filename` from `attachment` instead. */
			ledger_attachment_filename?: string | null;
			/** The primary accounting file of this ledger entry. For invoices and most document types this is auto-generated by Pennylane. For miscellaneous entries it can be set via `file_attachment_id` on create/update, though that behavior will soon be deprecated. Files attached through the Pennylane UI are… */
			attachment?: {
				filename?: string | null;
				/** URL to the uploaded file. */
				url?: string | null;
			} | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	};
	'ledgerEntries.listDmsFiles': {
		/** Array of DMS files of requested Ledger Entry */
		items?: Array<{
			/** ID of the DMS file */
			id?: number | null;
			/** Name of the DMS file */
			name?: string | null;
			/** URL to download the DMS file. This URL expires after 30 minutes. */
			url?: string | null;
			/** Date and time when the DMS file was created */
			created_at?: string | null;
			/** Date and time when the DMS file was last updated */
			updated_at?: string | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	};
	'ledgerEntries.listLedgerEntryLines': {
		/** Array of entry lines of requested Ledger Entry */
		items?: Array<{
			/** ID of the entry line */
			id?: number | null;
			/** Debit amount for the entry line */
			debit?: string | null;
			/** Credit amount for the entry line */
			credit?: string | null;
			/** Label that describes the entry line */
			label?: string | null;
			/** This attribute is deprecated. Please use `id` from `ledger_account` instead. */
			ledger_account_id?: number | null;
			ledger_account?: {
				/** Ledger account ID */
				id?: number | null;
				/** Ledger account number */
				number?: string | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
			quantity?: (string & PennylaneJsonValue) | null;
			/** Unit code as stored on the line (UN/ECE recommendation 20 code) */
			unit?: string | null;
			alternative_quantity?: (string & PennylaneJsonValue) | null;
			/** Alternative unit of the quantity (UN/ECE recommendation 20 code) */
			alternative_unit?: string | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	};
	'ledgerEntries.update': {
		/** ID of the ledger entry */
		id?: number | null;
		/** Label that describes the ledger entry */
		label?: string | null;
		piece_number?: string | null;
		/** Date of the ledger entry (ISO 8601) */
		date?: string | null;
		/** The date the invoice is due */
		due_date?: string | null;
		/** Invoice number of the document linked to the ledger entry */
		invoice_number?: string | null;
		/** This attribute is **deprecated**. Please use `journal` instead. The journal ID where the ledger entry was created */
		journal_id?: number | null;
		journal?: {
			id?: number | null;
			url?: string | null;
		} | null;
		/** The accounting state of the entry. - `archived`: The entry has been archived. - `draft`: The customer invoice is still in draft and has not been finalized. - `entry`: The invoice is incomplete, some information is missing and needs to be completed. - `waiting_details`: The entry is awaiting… */
		status?: string | null;
		categories?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		/** This attribute is deprecated. Please use `filename` from `attachment` instead. */
		ledger_attachment_filename?: string | null;
		/** This attribute is deprecated. Ledger attachment ID */
		ledger_attachment_id?: number | null;
		/** The primary accounting file of this ledger entry. For invoices and most document types this is auto-generated by Pennylane. For miscellaneous entries (OD) it can be set via `file_attachment_id` on create/update, though that behavior will soon be deprecated. Files attached through the Pennylane… */
		attachment?: {
			filename?: string | null;
			/** URL to the uploaded file. */
			url?: string | null;
		} | null;
		/** Array of entry lines */
		ledger_entry_lines?: Array<{
			/** ID of the entry line */
			id?: number | null;
			/** Debit amount for the entry line */
			debit?: string | null;
			/** Credit amount for the entry line */
			credit?: string | null;
			/** This attribute is deprecated. Please use `id` from `ledger_account` instead. */
			ledger_account_id?: number | null;
			ledger_account?: {
				/** Ledger account ID */
				id?: number | null;
				/** Ledger account number */
				number?: string | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
			/** Label that describes the entry line */
			label?: string | null;
		}> | null;
	};
	'ledgerEntryLines.createLettering': Array<{
		/** Id of the ledger entry line */
		id?: number | null;
	}>;
	'ledgerEntryLines.deleteLettering': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'ledgerEntryLines.get': {
		/** ID of the entry line */
		id?: number | null;
		/** Debit amount for the entry line */
		debit?: string | null;
		/** Credit amount for the entry line */
		credit?: string | null;
		/** Label that describes the entry line */
		label?: string | null;
		categories?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		ledger_account?: {
			/** Ledger account ID */
			id?: number | null;
			/** Ledger account number */
			number?: string | null;
			/** The URL to the ledger account */
			url?: string | null;
		} | null;
		journal?: {
			/** Journal ID */
			id?: number | null;
			/** The URL to the journal */
			url?: string | null;
		} | null;
		/** Date of the ledger entry line (ISO 8601) */
		date?: string | null;
		ledger_entry?: {
			/** The ledger entry ID of the ledger entry line */
			id?: number | null;
		} | null;
		/** Ledger entry lines that are lettered with this entry line. */
		lettered_ledger_entry_lines?: {
			/** IDs of all ledger entry lines that share the same lettering, including the ID of this entry line itself. Will be empty if this entry line is not lettered. */
			ids?: Array<number> | null;
			/** URL to fetch the lettered ledger entry lines. */
			url?: string | null;
		} | null;
		quantity?: (string & PennylaneJsonValue) | null;
		/** Unit code as stored on the line (UN/ECE recommendation 20 code) */
		unit?: string | null;
		alternative_quantity?: (string & PennylaneJsonValue) | null;
		/** Alternative unit of the quantity (UN/ECE recommendation 20 code) */
		alternative_unit?: string | null;
		/** The time the entry line has been created */
		created_at?: string | null;
		/** The last time the entry line has been updated */
		updated_at?: string | null;
	};
	'ledgerEntryLines.list': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** ID of the entry line */
			id?: number | null;
			/** Debit amount for the entry line */
			debit?: string | null;
			/** Credit amount for the entry line */
			credit?: string | null;
			/** Label that describes the entry line */
			label?: string | null;
			categories?: Array<{
				id?: number | null;
				label?: string | null;
				weight?: string | null;
				category_group?: {
					id?: number | null;
				} | null;
				analytical_code?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			ledger_account?: {
				/** Ledger account ID */
				id?: number | null;
				/** Ledger account number */
				number?: string | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
			journal?: {
				/** Journal ID */
				id?: number | null;
				/** The URL to the journal */
				url?: string | null;
			} | null;
			/** Date of the ledger entry line (ISO 8601) */
			date?: string | null;
			ledger_entry?: {
				/** The ledger entry ID of the ledger entry line */
				id?: number | null;
			} | null;
			/** Ledger entry lines that are lettered with this entry line. */
			lettered_ledger_entry_lines?: {
				/** IDs of all ledger entry lines that share the same lettering, including the ID of this entry line itself. Will be empty if this entry line is not lettered. */
				ids?: Array<number> | null;
				/** URL to fetch the lettered ledger entry lines. */
				url?: string | null;
			} | null;
			quantity?: (string & PennylaneJsonValue) | null;
			/** Unit code as stored on the line (UN/ECE recommendation 20 code) */
			unit?: string | null;
			alternative_quantity?: (string & PennylaneJsonValue) | null;
			/** Alternative unit of the quantity (UN/ECE recommendation 20 code) */
			alternative_unit?: string | null;
			/** The time the entry line has been created */
			created_at?: string | null;
			/** The last time the entry line has been updated */
			updated_at?: string | null;
		}> | null;
	};
	'ledgerEntryLines.listCategories': {
		items?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** The ledger account the category is wired to, or `null` when none is set. */
			ledger_account?: {
				id?: number | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	};
	'ledgerEntryLines.listLetteredLedgerEntryLines': {
		items?: Array<{
			/** ID of the entry line */
			id?: number | null;
			/** Debit amount for the entry line */
			debit?: string | null;
			/** Credit amount for the entry line */
			credit?: string | null;
			/** Label that describes the entry line */
			label?: string | null;
			categories?: Array<{
				id?: number | null;
				label?: string | null;
				weight?: string | null;
				category_group?: {
					id?: number | null;
				} | null;
				analytical_code?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			ledger_account?: {
				/** Ledger account ID */
				id?: number | null;
				/** Ledger account number */
				number?: string | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
			journal?: {
				/** Journal ID */
				id?: number | null;
				/** The URL to the journal */
				url?: string | null;
			} | null;
			/** Date of the ledger entry line (ISO 8601) */
			date?: string | null;
			ledger_entry?: {
				/** The ledger entry ID of the ledger entry line */
				id?: number | null;
			} | null;
			/** Ledger entry lines that are lettered with this entry line. */
			lettered_ledger_entry_lines?: {
				/** IDs of all ledger entry lines that share the same lettering, including the ID of this entry line itself. Will be empty if this entry line is not lettered. */
				ids?: Array<number> | null;
				/** URL to fetch the lettered ledger entry lines. */
				url?: string | null;
			} | null;
			quantity?: (string & PennylaneJsonValue) | null;
			/** Unit code as stored on the line (UN/ECE recommendation 20 code) */
			unit?: string | null;
			alternative_quantity?: (string & PennylaneJsonValue) | null;
			/** Alternative unit of the quantity (UN/ECE recommendation 20 code) */
			alternative_unit?: string | null;
			/** The time the entry line has been created */
			created_at?: string | null;
			/** The last time the entry line has been updated */
			updated_at?: string | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	};
	'ledgerEntryLines.updateCategories': {
		ledger_entry_line?: {
			id?: number | null;
			label?: string | null;
			categories?: Array<{
				id?: number | null;
				label?: string | null;
				weight?: string | null;
				category_group?: {
					id?: number | null;
				} | null;
				analytical_code?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				/** The ledger account the category is wired to, or `null` when none is set. */
				ledger_account?: {
					id?: number | null;
					/** The URL to the ledger account */
					url?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'products.create': {
		id?: number | null;
		/** Product label */
		label?: string | null;
		/** Product description */
		description?: string | null;
		/** The unique external reference assigned to this Product, assigned on creation either by you or Pennylane. (Same attribute as `source_id` in the API v1) */
		external_reference?: string | null;
		/** Product price without taxes */
		price_before_tax?: string | null;
		/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
		vat_rate?: string | null;
		price?: string | null;
		/** Product unit */
		unit?: string | null;
		currency?: string | null;
		/** Product reference */
		reference?: string | null;
		/** Product EAN code */
		ean_code?: string | null;
		/** Derived from the product's ledger account. Returns `goods` or `services`, or `null` when no ledger account is set. */
		substance?: (string | string | null) | null;
		ledger_account?: {
			id?: number | null;
		} | null;
		/** The time the product has been archived */
		archived_at?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		custom_fields?: Array<{
			name?: string | null;
			/** Select fields use the option label. Multi-select fields use an array of option labels. */
			value?: (string | null | Array<string>) | null;
		}> | null;
	};
	'products.get': {
		id?: number | null;
		/** Product label */
		label?: string | null;
		/** Product description */
		description?: string | null;
		/** The unique external reference assigned to this Product, assigned on creation either by you or Pennylane. (Same attribute as `source_id` in the API v1) */
		external_reference?: string | null;
		/** Product price without taxes */
		price_before_tax?: string | null;
		/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
		vat_rate?: string | null;
		price?: string | null;
		/** Product unit */
		unit?: string | null;
		currency?: string | null;
		/** Product reference */
		reference?: string | null;
		/** Product EAN code */
		ean_code?: string | null;
		/** Derived from the product's ledger account. Returns `goods` or `services`, or `null` when no ledger account is set. */
		substance?: (string | string | null) | null;
		ledger_account?: {
			id?: number | null;
		} | null;
		/** The time the product has been archived */
		archived_at?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		custom_fields?: Array<{
			name?: string | null;
			/** Select fields use the option label. Multi-select fields use an array of option labels. */
			value?: (string | null | Array<string>) | null;
		}> | null;
	};
	'products.list': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			/** Product label */
			label?: string | null;
			/** Product description */
			description?: string | null;
			/** The unique external reference assigned to this Product, assigned on creation either by you or Pennylane. (Same attribute as `source_id` in the API v1) */
			external_reference?: string | null;
			/** Product price without taxes */
			price_before_tax?: string | null;
			/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
			vat_rate?: string | null;
			price?: string | null;
			/** Product unit */
			unit?: string | null;
			currency?: string | null;
			/** Product reference */
			reference?: string | null;
			/** Product EAN code */
			ean_code?: string | null;
			/** Derived from the product's ledger account. Returns `goods` or `services`, or `null` when no ledger account is set. */
			substance?: (string | string | null) | null;
			ledger_account?: {
				id?: number | null;
			} | null;
			/** The time the product has been archived */
			archived_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			custom_fields?: Array<{
				name?: string | null;
				/** Select fields use the option label. Multi-select fields use an array of option labels. */
				value?: (string | null | Array<string>) | null;
			}> | null;
		}> | null;
	};
	'products.update': {
		id?: number | null;
		/** Product label */
		label?: string | null;
		/** Product description */
		description?: string | null;
		/** The unique external reference assigned to this Product, assigned on creation either by you or Pennylane. (Same attribute as `source_id` in the API v1) */
		external_reference?: string | null;
		/** Product price without taxes */
		price_before_tax?: string | null;
		/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
		vat_rate?: string | null;
		price?: string | null;
		/** Product unit */
		unit?: string | null;
		currency?: string | null;
		/** Product reference */
		reference?: string | null;
		/** Product EAN code */
		ean_code?: string | null;
		/** Derived from the product's ledger account. Returns `goods` or `services`, or `null` when no ledger account is set. */
		substance?: (string | string | null) | null;
		ledger_account?: {
			id?: number | null;
		} | null;
		/** The time the product has been archived */
		archived_at?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		custom_fields?: Array<{
			name?: string | null;
			/** Select fields use the option label. Multi-select fields use an array of option labels. */
			value?: (string | null | Array<string>) | null;
		}> | null;
	};
	'quotes.create': {
		/** Quote identifier */
		id?: number | null;
		label?: string | null;
		quote_number?: string | null;
		currency?: string | null;
		/** Quote amount (total value of the quote in euros. If the currency is euro, `currency_amount` and `amount` are identical) */
		amount?: string | null;
		/** Quote currency amount (total value of the quote in the currency of the quote) */
		currency_amount?: string | null;
		/** Quote currency amount before tax (total value before tax of the quote in the currency of the quote) */
		currency_amount_before_tax?: string | null;
		/** Quote exchange rate (used to convert the quote to euros. If the quote currency is euro it will be 1.0) */
		exchange_rate?: string | null;
		/** Quote issue date (ISO 8601) */
		date?: string | null;
		/** Quote expiration deadline (ISO 8601) */
		deadline?: string | null;
		/** Quote taxable amount (in quote currency) */
		currency_tax?: string | null;
		/** Quote taxable amount (in quote currency) */
		tax?: string | null;
		/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
		language?: string | null;
		/** - accepted: quote has been accepted - denied: quote has been denied - expired: quote has expired - invoiced: quote has been invoiced - pending: quote to be denied or accepted */
		status?: string | null;
		discount?: {
			/** Discount type. - absolute if it is an amount - relative if it is a percentage */
			type?: string | null;
			value?: (string & PennylaneJsonValue) | null;
		} | null;
		/** Public URL of the quote file. The URL will expire after 30 minutes. */
		public_file_url?: string | null;
		/** Name of the file attached to the quote */
		filename?: string | null;
		/** Additional details */
		special_mention?: string | null;
		customer?: {
			id?: number | null;
			/** URL to get the customer. */
			url?: string | null;
		} | null;
		invoice_line_sections?: {
			/** URL to get the invoice line sections of the quote. */
			url?: string | null;
		} | null;
		invoice_lines?: {
			/** URL to get the invoice lines of the quote. */
			url?: string | null;
		} | null;
		linked_invoices?: {
			/** URL to get the invoices linked to the quote. */
			url?: string | null;
		} | null;
		pdf_invoice_free_text?: string | null;
		pdf_invoice_subject?: string | null;
		pdf_description?: string | null;
		quote_template?: {
			id?: number | null;
		} | null;
		appendices?: {
			/** URL to get the appendices of the quote. */
			url?: string | null;
		} | null;
		/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are returned. */
		custom_fields?: Array<{
			/** The `api_name` of the custom field */
			name?: string | null;
			/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
			value?: (string | null | Array<string>) | null;
		}> | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane. (Same attribute as `external_id` in the API v1) */
		external_reference?: string | null;
		/** The time the quote has been archived */
		archived_at?: string | null;
		/** The time the quote has been created */
		created_at?: string | null;
		/** The last time the quote has been updated */
		updated_at?: string | null;
	};
	'quotes.get': {
		/** Quote identifier */
		id?: number | null;
		label?: string | null;
		quote_number?: string | null;
		currency?: string | null;
		/** Quote amount (total value of the quote in euros. If the currency is euro, `currency_amount` and `amount` are identical) */
		amount?: string | null;
		/** Quote currency amount (total value of the quote in the currency of the quote) */
		currency_amount?: string | null;
		/** Quote currency amount before tax (total value before tax of the quote in the currency of the quote) */
		currency_amount_before_tax?: string | null;
		/** Quote exchange rate (used to convert the quote to euros. If the quote currency is euro it will be 1.0) */
		exchange_rate?: string | null;
		/** Quote issue date (ISO 8601) */
		date?: string | null;
		/** Quote expiration deadline (ISO 8601) */
		deadline?: string | null;
		/** Quote taxable amount (in quote currency) */
		currency_tax?: string | null;
		/** Quote taxable amount (in quote currency) */
		tax?: string | null;
		/** The local default is based on the thirdparty (customer / supplier ) billing_language . In case the customer is not present, we will default to the company locale. */
		language?: string | null;
		/** - accepted: quote has been accepted - denied: quote has been denied - expired: quote has expired - invoiced: quote has been invoiced - pending: quote to be denied or accepted */
		status?: string | null;
		discount?: {
			/** Discount type. - absolute if it is an amount - relative if it is a percentage */
			type?: string | null;
			value?: (string & PennylaneJsonValue) | null;
		} | null;
		/** Public URL of the quote file. The URL will expire after 30 minutes. */
		public_file_url?: string | null;
		/** Name of the file attached to the quote */
		filename?: string | null;
		/** Additional details */
		special_mention?: string | null;
		customer?: {
			id?: number | null;
			/** URL to get the customer. */
			url?: string | null;
		} | null;
		invoice_line_sections?: {
			/** URL to get the invoice line sections of the quote. */
			url?: string | null;
		} | null;
		invoice_lines?: {
			/** URL to get the invoice lines of the quote. */
			url?: string | null;
		} | null;
		linked_invoices?: {
			/** URL to get the invoices linked to the quote. */
			url?: string | null;
		} | null;
		pdf_invoice_free_text?: string | null;
		pdf_invoice_subject?: string | null;
		pdf_description?: string | null;
		quote_template?: {
			id?: number | null;
		} | null;
		appendices?: {
			/** URL to get the appendices of the quote. */
			url?: string | null;
		} | null;
		/** Values of the header and footer custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. These are not the free-text lines of `custom_header_fields` on invoices. Only custom fields shown on this document type are returned. */
		custom_fields?: Array<{
			/** The `api_name` of the custom field */
			name?: string | null;
			/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
			value?: (string | null | Array<string>) | null;
		}> | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane. (Same attribute as `external_id` in the API v1) */
		external_reference?: string | null;
		/** The time the quote has been archived */
		archived_at?: string | null;
		/** The time the quote has been created */
		created_at?: string | null;
		/** The last time the quote has been updated */
		updated_at?: string | null;
	};
	'quotes.listAppendices': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			/** URL to the uploaded file. */
			url?: string | null;
			filename?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'quotes.listInvoiceLineSections': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Invoice line section id */
			id?: number | null;
			/** Invoice line section label */
			title?: string | null;
			/** Invoice line section description */
			description?: string | null;
			/** Sections are displayed from the lowest rank to the highest. Each rank is unique. Ranks can start at 0. */
			rank?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'quotes.listInvoiceLines': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Invoice line id */
			id?: number | null;
			/** Invoice line label */
			label?: string | null;
			/** The kind of unit which applies to the amount */
			unit?: string | null;
			/** Invoice line item quantity (number of items) */
			quantity?: string | null;
			/** The total amount of the invoice lines in euros including taxes and deducting discounts */
			amount?: string | null;
			/** The total amount of the invoice lines in the document's currency including taxes and deducting discounts. If the currency is euro, amount and currency_amount are identical. */
			currency_amount?: string | null;
			/** Invoice line description */
			description?: string | null;
			product?: {
				/** Product id */
				id?: number | null;
				/** URL to get the product. */
				url?: string | null;
			} | null;
			/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
			vat_rate?: string | null;
			/** Total amount before tax in currency */
			currency_amount_before_tax?: string | null;
			/** Total tax amount in currency */
			currency_tax?: string | null;
			/** Total tax amount in euros */
			tax?: string | null;
			/** Unit price (excluding tax) */
			raw_currency_unit_price?: string | null;
			discount?: {
				/** Discount type. - absolute if it is an amount - relative if it is a percentage */
				type?: string | null;
				/** Discount value on the total amount before tax of the invoice */
				value?: string | null;
			} | null;
			/** Has to correspond to the rank number of a line items section in which the line item should be */
			section_rank?: number | null;
			/** Position of the line inside its section. In the app and on the PDF, the lines are sorted by `section_rank`, then by `rank`. It is null for a line with no position. */
			rank?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Values of the invoice line custom fields set up in the company settings, one item per custom field, where `name` is its `api_name`. Only custom fields shown on quote lines are returned. */
			custom_fields?: Array<{
				/** The `api_name` of the custom field */
				name?: string | null;
				/** Format depends on the field type: plain string for `text`; numeric string for `number` (e.g. `"42.5"`); ISO 8601 date for `date` (e.g. `"2025-01-15"`); option label for `single_select`; array of option labels for `multi_select`. */
				value?: (string | null | Array<string>) | null;
			}> | null;
		}> | null;
	};
	'supplierInvoices.createLinkedPurchaseRequests': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'supplierInvoices.createMatchedTransactions': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'supplierInvoices.deleteMatchedTransactions': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'supplierInvoices.get': {
		/** The ID of the supplier invoice */
		id?: number | null;
		label?: string | null;
		invoice_number?: string | null;
		currency?: string | null;
		/** Invoice amount (total value of the invoice in euros). If the currency is euro, `currency_amount` and `amount` are identical. */
		amount?: string | null;
		/** Invoice currency amount (total value of the invoice in the currency of the invoice) */
		currency_amount?: string | null;
		/** Invoice currency amount before tax (total value before tax of the invoice in the currency of the invoice) */
		currency_amount_before_tax?: string | null;
		/** Invoice exchange rate (used to convert the invoice to euros. If the invoice currency is euro it will be 1.0) */
		exchange_rate?: string | null;
		/** Invoice issue date (ISO 8601) */
		date?: string | null;
		/** Invoice payment deadline (ISO 8601) */
		deadline?: string | null;
		/** End date of the performance period of the first invoice line that has one (ISO 8601). Used for German VAT accounting (Leistungsdatum). Null if the company does not use German accounting, or if no invoice line has a performance period. */
		performance_date?: string | null;
		/** Invoice taxable amount (in invoice currency) */
		currency_tax?: string | null;
		/** Invoice taxable amount (in euros). If the currency is euro, `currency_tax` and `tax` are identical. */
		tax?: string | null;
		/** Whether the invoice has been reconciled or not */
		reconciled?: boolean | null;
		/** The accounting state of the invoice. - `draft`: The invoice is not yet sent to the accountant. - `archived`: The invoice has been archived. - `entry`: The invoice is incomplete. Some information is missing on the invoice and needs to be completed by SME. - `validation_needed`: The invoice is… */
		accounting_status?: string | null;
		/** Name of the file attached to the invoice */
		filename?: string | null;
		/** Public URL of the invoice file. The URL will expire after 30 minutes. */
		public_file_url?: string | null;
		/** URL to download the original e-invoice file (UBL, CII or Factur-X) as Pennylane received or imported it. Pennylane may replace the invoice file with a readable PDF that embeds the original XML; this field keeps the untouched file. `null` when Pennylane kept no separate original file. The URL… */
		source_file_url?: string | null;
		/** The remaining amount with VAT to pay for the invoice to be considered paid */
		remaining_amount_with_tax?: string | null;
		/** The remaining amount without VAT and without the Spanish IRPF income tax withholding, if any, to pay for the invoice to be considered paid */
		remaining_amount_without_tax?: string | null;
		ledger_entry?: {
			/** Ledger entry identifier */
			id?: number | null;
		} | null;
		supplier?: {
			id?: number | null;
			/** URL to get the supplier. */
			url?: string | null;
		} | null;
		/** Ledger account used for reconciliation by payment method. When present, the receivable/payable was transferred to this account. */
		payment_method_ledger_account?: {
			id?: number | null;
			/** URL to get the ledger account. */
			url?: string | null;
		} | null;
		invoice_lines?: {
			/** URL to get the invoice lines of the invoice. */
			url?: string | null;
		} | null;
		categories?: {
			/** URL to get the categories of the invoice. */
			url?: string | null;
		} | null;
		/** This reconciles the invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
		transaction_reference?: {
			/** The banking provider for the transaction */
			banking_provider?: string | null;
			/** Name of the field that you want to match */
			provider_field_name?: string | null;
			/** Value that you want to match */
			provider_field_value?: string | null;
		} | null;
		payment_status?: string | null;
		/** Invoice paid status (set to true if the invoice is paid) */
		paid?: boolean | null;
		payments?: {
			/** URL to get the payments of the invoice. */
			url?: string | null;
		} | null;
		matched_transactions?: {
			/** URL to get the transactions of the invoice. */
			url?: string | null;
		} | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane */
		external_reference?: string | null;
		/** Origin file information for invoices imported via a file connector (Dropbox or Google Drive). Null for invoices created by other means. */
		import_source?: {
			/** The connector type that imported this invoice. */
			source?: string | null;
			/** The file path of the invoice in the connector's storage. */
			path?: string | null;
		} | null;
		/** E-invoicing lifecycle information managed by the PA. Contains the current status and associated reason when applicable. This field is only present for invoices received through e-invoicing. */
		e_invoicing?: {
			status?: (string | string | null) | null;
			reason?: (string | string | null) | null;
			/** The AFNOR flow associated with this e-invoice. */
			flow?: {
				id?: string | null;
			} | null;
			/** This attribute is deprecated. Please use the top-level `source_file_url` instead, which returns the same file for every supplier invoice whose file Pennylane replaced. */
			source_file_url?: string | null;
			/** The electronic billing address (Peppol address) that received this e-invoice. Use it to isolate invoices routed to a specific entity. */
			electronic_billing_address?: string | null;
		} | null;
		/** The time the invoice has been archived */
		archived_at?: string | null;
		/** The time the invoice has been created */
		created_at?: string | null;
		/** The last time the invoice has been updated */
		updated_at?: string | null;
	};
	'supplierInvoices.list': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** The ID of the supplier invoice */
			id?: number | null;
			label?: string | null;
			invoice_number?: string | null;
			currency?: string | null;
			/** Invoice amount (total value of the invoice in euros). If the currency is euro, `currency_amount` and `amount` are identical. */
			amount?: string | null;
			/** Invoice currency amount (total value of the invoice in the currency of the invoice) */
			currency_amount?: string | null;
			/** Invoice currency amount before tax (total value before tax of the invoice in the currency of the invoice) */
			currency_amount_before_tax?: string | null;
			/** Invoice exchange rate (used to convert the invoice to euros. If the invoice currency is euro it will be 1.0) */
			exchange_rate?: string | null;
			/** Invoice issue date (ISO 8601) */
			date?: string | null;
			/** Invoice payment deadline (ISO 8601) */
			deadline?: string | null;
			/** End date of the performance period of the first invoice line that has one (ISO 8601). Used for German VAT accounting (Leistungsdatum). Null if the company does not use German accounting, or if no invoice line has a performance period. */
			performance_date?: string | null;
			/** Invoice taxable amount (in invoice currency) */
			currency_tax?: string | null;
			/** Invoice taxable amount (in euros). If the currency is euro, `currency_tax` and `tax` are identical. */
			tax?: string | null;
			/** Whether the invoice has been reconciled or not */
			reconciled?: boolean | null;
			/** The accounting state of the invoice. - `draft`: The invoice is not yet sent to the accountant. - `archived`: The invoice has been archived. - `entry`: The invoice is incomplete. Some information is missing on the invoice and needs to be completed by SME. - `validation_needed`: The invoice is… */
			accounting_status?: string | null;
			/** Name of the file attached to the invoice */
			filename?: string | null;
			/** Public URL of the invoice file. The URL will expire after 30 minutes. */
			public_file_url?: string | null;
			/** URL to download the original e-invoice file (UBL, CII or Factur-X) as Pennylane received or imported it. Pennylane may replace the invoice file with a readable PDF that embeds the original XML; this field keeps the untouched file. `null` when Pennylane kept no separate original file. The URL… */
			source_file_url?: string | null;
			/** The remaining amount with VAT to pay for the invoice to be considered paid */
			remaining_amount_with_tax?: string | null;
			/** The remaining amount without VAT and without the Spanish IRPF income tax withholding, if any, to pay for the invoice to be considered paid */
			remaining_amount_without_tax?: string | null;
			ledger_entry?: {
				/** Ledger entry identifier */
				id?: number | null;
			} | null;
			supplier?: {
				id?: number | null;
				/** URL to get the supplier. */
				url?: string | null;
			} | null;
			/** Ledger account used for reconciliation by payment method. When present, the receivable/payable was transferred to this account. */
			payment_method_ledger_account?: {
				id?: number | null;
				/** URL to get the ledger account. */
				url?: string | null;
			} | null;
			invoice_lines?: {
				/** URL to get the invoice lines of the invoice. */
				url?: string | null;
			} | null;
			categories?: {
				/** URL to get the categories of the invoice. */
				url?: string | null;
			} | null;
			/** This reconciles the invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
			transaction_reference?: {
				/** The banking provider for the transaction */
				banking_provider?: string | null;
				/** Name of the field that you want to match */
				provider_field_name?: string | null;
				/** Value that you want to match */
				provider_field_value?: string | null;
			} | null;
			payment_status?: string | null;
			/** Invoice paid status (set to true if the invoice is paid) */
			paid?: boolean | null;
			payments?: {
				/** URL to get the payments of the invoice. */
				url?: string | null;
			} | null;
			matched_transactions?: {
				/** URL to get the transactions of the invoice. */
				url?: string | null;
			} | null;
			/** The unique external reference that was assigned during creation either by you or Pennylane */
			external_reference?: string | null;
			/** Origin file information for invoices imported via a file connector (Dropbox or Google Drive). Null for invoices created by other means. */
			import_source?: {
				/** The connector type that imported this invoice. */
				source?: string | null;
				/** The file path of the invoice in the connector's storage. */
				path?: string | null;
			} | null;
			/** E-invoicing lifecycle information managed by the PA. Contains the current status and associated reason when applicable. This field is only present for invoices received through e-invoicing. */
			e_invoicing?: {
				status?: (string | string | null) | null;
				reason?: (string | string | null) | null;
				/** The AFNOR flow associated with this e-invoice. */
				flow?: {
					id?: string | null;
				} | null;
				/** This attribute is deprecated. Please use the top-level `source_file_url` instead, which returns the same file for every supplier invoice whose file Pennylane replaced. */
				source_file_url?: string | null;
				/** The electronic billing address (Peppol address) that received this e-invoice. Use it to isolate invoices routed to a specific entity. */
				electronic_billing_address?: string | null;
			} | null;
			/** The time the invoice has been archived */
			archived_at?: string | null;
			/** The time the invoice has been created */
			created_at?: string | null;
			/** The last time the invoice has been updated */
			updated_at?: string | null;
		}> | null;
	} & {
		/** Container for all included resources */
		included?: {
			/** Invoice lines grouped by parent invoice ID */
			invoice_lines?: Record<
				string,
				{
					/** Array of invoice lines (up to 20 items) */
					items?: Array<{
						/** Invoice line id */
						id?: number | null;
						/** Invoice line label */
						label?: string | null;
						amount?: (string & PennylaneJsonValue) | null;
						currency_amount?: (string & PennylaneJsonValue) | null;
						/** Invoice line description */
						description?: string | null;
						/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
						vat_rate?: string | null;
						currency_amount_before_tax?: (string & PennylaneJsonValue) | null;
						currency_tax?: (string & PennylaneJsonValue) | null;
						tax?: (string & PennylaneJsonValue) | null;
						/** Ledger account of the invoice line. */
						ledger_account?: {
							id?: number | null;
							/** Ledger account number */
							number?: string | null;
							/** URL to get the ledger account. */
							url?: string | null;
						} | null;
						imputation_dates?: {
							/** Start date of the imputation period (ISO 8601) */
							start_date?: string | null;
							/** End date of the imputation period (ISO 8601) */
							end_date?: string | null;
						} | null;
						/** Date range during which the service or delivery was performed (ISO 8601). Used for German VAT accounting (Leistungsdatum). */
						performance_period?: {
							/** Start date of the performance period (ISO 8601). Null for single-date types. */
							start_date?: string | null;
							/** End date of the performance period (ISO 8601) */
							end_date?: string | null;
							date_type?: (string | string | null) | null;
						} | null;
						created_at?: string | null;
						updated_at?: string | null;
					}> | null;
					/** Whether more invoice lines exist beyond this set */
					has_more?: boolean | null;
					/** URL to fetch the next page of invoice lines (null if no more pages) */
					next_url?: string | null;
				}
			> | null;
		} | null;
	};
	'supplierInvoices.listCategories': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** The ledger account the category is wired to, or `null` when none is set. */
			ledger_account?: {
				id?: number | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
		}> | null;
	};
	'supplierInvoices.listInvoiceLines': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Invoice line id */
			id?: number | null;
			/** Invoice line label */
			label?: string | null;
			/** The total amount of the invoice lines in euros including taxes and deducting discounts */
			amount?: string | null;
			/** The total amount of the invoice lines in the document's currency including taxes and deducting discounts. If the currency is euro, amount and currency_amount are identical. */
			currency_amount?: string | null;
			/** Invoice line description */
			description?: string | null;
			/** Product VAT rate. A 20% VAT in France is FR_200. New values may be added when tax rules change. Handle unknown values instead of rejecting them. */
			vat_rate?: string | null;
			/** Total amount before tax in currency */
			currency_amount_before_tax?: string | null;
			/** Total tax amount in currency */
			currency_tax?: string | null;
			/** Total tax amount in euros */
			tax?: string | null;
			/** Ledger account of the invoice line. */
			ledger_account?: {
				id?: number | null;
				/** Ledger account number */
				number?: string | null;
				/** URL to get the ledger account. */
				url?: string | null;
			} | null;
			imputation_dates?: {
				/** Start date of the imputation period (ISO 8601) */
				start_date?: string | null;
				/** End date of the imputation period (ISO 8601) */
				end_date?: string | null;
			} | null;
			/** Date range during which the service or delivery was performed (ISO 8601). Used for German VAT accounting (Leistungsdatum). */
			performance_period?: {
				/** Start date of the performance period (ISO 8601). Null for single-date types. */
				start_date?: string | null;
				/** End date of the performance period (ISO 8601) */
				end_date?: string | null;
				date_type?: (string | string | null) | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'supplierInvoices.listMatchedTransactions': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Transaction identifier */
			id?: number | null;
			label?: string | null;
			/** When `true`, the transaction need to be justified and matched with an invoice */
			attachment_required?: boolean | null;
			date?: string | null;
			/** This is the balance of the transaction after it has been processed. */
			outstanding_balance?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			archived_at?: string | null;
			currency?: (string | string | null) | null;
			/** Amount in the currency of the transaction. */
			currency_amount?: string | null;
			/** Transaction amount in euros. If the currency is euro, `currency_amount` and `amount` are identical. */
			amount?: string | null;
			/** Fee in the currency of the transaction. */
			currency_fee?: string | null;
			/** Transaction fee in euros. If the currency is euro, `currency_fee` and `fee` are identical. */
			fee?: string | null;
			journal?: {
				id?: number | null;
			} | null;
			bank_account?: {
				id?: number | null;
				url?: string | null;
			} | null;
			pro_account_expense?: {
				employee?: {
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
				} | null;
				card_masked_number?: string | null;
			} | null;
			supplier?: {
				id?: number | null;
				url?: string | null;
			} | null;
			categories?: Array<{
				id?: number | null;
				label?: string | null;
				weight?: string | null;
				category_group?: {
					id?: number | null;
				} | null;
				analytical_code?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
		}> | null;
	};
	'supplierInvoices.listPayments': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Payment id */
			id?: number | null;
			/** Payment label */
			label?: string | null;
			currency?: (string | string | null) | null;
			/** The amount of the payment in the currency */
			currency_amount?: string | null;
			status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'supplierInvoices.update': {
		/** The ID of the supplier invoice */
		id?: number | null;
		label?: string | null;
		invoice_number?: string | null;
		currency?: string | null;
		/** Invoice amount (total value of the invoice in euros). If the currency is euro, `currency_amount` and `amount` are identical. */
		amount?: string | null;
		/** Invoice currency amount (total value of the invoice in the currency of the invoice) */
		currency_amount?: string | null;
		/** Invoice currency amount before tax (total value before tax of the invoice in the currency of the invoice) */
		currency_amount_before_tax?: string | null;
		/** Invoice exchange rate (used to convert the invoice to euros. If the invoice currency is euro it will be 1.0) */
		exchange_rate?: string | null;
		/** Invoice issue date (ISO 8601) */
		date?: string | null;
		/** Invoice payment deadline (ISO 8601) */
		deadline?: string | null;
		/** End date of the performance period of the first invoice line that has one (ISO 8601). Used for German VAT accounting (Leistungsdatum). Null if the company does not use German accounting, or if no invoice line has a performance period. */
		performance_date?: string | null;
		/** Invoice taxable amount (in invoice currency) */
		currency_tax?: string | null;
		/** Invoice taxable amount (in euros). If the currency is euro, `currency_tax` and `tax` are identical. */
		tax?: string | null;
		/** Whether the invoice has been reconciled or not */
		reconciled?: boolean | null;
		/** The accounting state of the invoice. - `draft`: The invoice is not yet sent to the accountant. - `archived`: The invoice has been archived. - `entry`: The invoice is incomplete. Some information is missing on the invoice and needs to be completed by SME. - `validation_needed`: The invoice is… */
		accounting_status?: string | null;
		/** Name of the file attached to the invoice */
		filename?: string | null;
		/** Public URL of the invoice file. The URL will expire after 30 minutes. */
		public_file_url?: string | null;
		/** URL to download the original e-invoice file (UBL, CII or Factur-X) as Pennylane received or imported it. Pennylane may replace the invoice file with a readable PDF that embeds the original XML; this field keeps the untouched file. `null` when Pennylane kept no separate original file. The URL… */
		source_file_url?: string | null;
		/** The remaining amount with VAT to pay for the invoice to be considered paid */
		remaining_amount_with_tax?: string | null;
		/** The remaining amount without VAT and without the Spanish IRPF income tax withholding, if any, to pay for the invoice to be considered paid */
		remaining_amount_without_tax?: string | null;
		ledger_entry?: {
			/** Ledger entry identifier */
			id?: number | null;
		} | null;
		supplier?: {
			id?: number | null;
			/** URL to get the supplier. */
			url?: string | null;
		} | null;
		/** Ledger account used for reconciliation by payment method. When present, the receivable/payable was transferred to this account. */
		payment_method_ledger_account?: {
			id?: number | null;
			/** URL to get the ledger account. */
			url?: string | null;
		} | null;
		invoice_lines?: {
			/** URL to get the invoice lines of the invoice. */
			url?: string | null;
		} | null;
		categories?: {
			/** URL to get the categories of the invoice. */
			url?: string | null;
		} | null;
		/** This reconciles the invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
		transaction_reference?: {
			/** The banking provider for the transaction */
			banking_provider?: string | null;
			/** Name of the field that you want to match */
			provider_field_name?: string | null;
			/** Value that you want to match */
			provider_field_value?: string | null;
		} | null;
		payment_status?: string | null;
		/** Invoice paid status (set to true if the invoice is paid) */
		paid?: boolean | null;
		payments?: {
			/** URL to get the payments of the invoice. */
			url?: string | null;
		} | null;
		matched_transactions?: {
			/** URL to get the transactions of the invoice. */
			url?: string | null;
		} | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane */
		external_reference?: string | null;
		/** Origin file information for invoices imported via a file connector (Dropbox or Google Drive). Null for invoices created by other means. */
		import_source?: {
			/** The connector type that imported this invoice. */
			source?: string | null;
			/** The file path of the invoice in the connector's storage. */
			path?: string | null;
		} | null;
		/** E-invoicing lifecycle information managed by the PA. Contains the current status and associated reason when applicable. This field is only present for invoices received through e-invoicing. */
		e_invoicing?: {
			status?: (string | string | null) | null;
			reason?: (string | string | null) | null;
			/** The AFNOR flow associated with this e-invoice. */
			flow?: {
				id?: string | null;
			} | null;
			/** This attribute is deprecated. Please use the top-level `source_file_url` instead, which returns the same file for every supplier invoice whose file Pennylane replaced. */
			source_file_url?: string | null;
			/** The electronic billing address (Peppol address) that received this e-invoice. Use it to isolate invoices routed to a specific entity. */
			electronic_billing_address?: string | null;
		} | null;
		/** The time the invoice has been archived */
		archived_at?: string | null;
		/** The time the invoice has been created */
		created_at?: string | null;
		/** The last time the invoice has been updated */
		updated_at?: string | null;
	};
	'supplierInvoices.updateCategories': Array<{
		id?: number | null;
		label?: string | null;
		weight?: string | null;
		category_group?: {
			id?: number | null;
		} | null;
		analytical_code?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The ledger account the category is wired to, or `null` when none is set. */
		ledger_account?: {
			id?: number | null;
			/** The URL to the ledger account */
			url?: string | null;
		} | null;
	}>;
	'supplierInvoices.updateEInvoiceStatus': {
		/** The ID of the supplier invoice */
		id?: number | null;
		label?: string | null;
		invoice_number?: string | null;
		currency?: string | null;
		/** Invoice amount (total value of the invoice in euros). If the currency is euro, `currency_amount` and `amount` are identical. */
		amount?: string | null;
		/** Invoice currency amount (total value of the invoice in the currency of the invoice) */
		currency_amount?: string | null;
		/** Invoice currency amount before tax (total value before tax of the invoice in the currency of the invoice) */
		currency_amount_before_tax?: string | null;
		/** Invoice exchange rate (used to convert the invoice to euros. If the invoice currency is euro it will be 1.0) */
		exchange_rate?: string | null;
		/** Invoice issue date (ISO 8601) */
		date?: string | null;
		/** Invoice payment deadline (ISO 8601) */
		deadline?: string | null;
		/** Invoice taxable amount (in euros). If the currency is euro, `currency_tax` and `tax` are identical. */
		currency_tax?: string | null;
		/** Invoice taxable amount (in invoice currency) */
		tax?: string | null;
		/** Whether the invoice has been reconciled or not */
		reconciled?: boolean | null;
		/** The accounting state of the invoice. - `draft`: The invoice is not yet sent to the accountant. - `archived`: The invoice has been archived. - `entry`: The invoice is incomplete. Some information is missing on the invoice and needs to be completed by SME. - `validation_needed`: The invoice is… */
		accounting_status?: string | null;
		/** Name of the file attached to the invoice */
		filename?: string | null;
		/** Public URL of the invoice file. The URL will expire after 30 minutes. */
		public_file_url?: string | null;
		/** URL to download the original e-invoice file (UBL, CII or Factur-X) as Pennylane received or imported it. Pennylane may replace the invoice file with a readable PDF that embeds the original XML; this field keeps the untouched file. `null` when Pennylane kept no separate original file. The URL… */
		source_file_url?: string | null;
		/** The remaining amount with VAT to pay for the invoice to be considered paid */
		remaining_amount_with_tax?: string | null;
		/** The remaining amount without VAT and without the Spanish IRPF income tax withholding, if any, to pay for the invoice to be considered paid */
		remaining_amount_without_tax?: string | null;
		ledger_entry?: {
			/** Ledger entry identifier */
			id?: number | null;
		} | null;
		supplier?: {
			id?: number | null;
			/** URL to get the supplier. */
			url?: string | null;
		} | null;
		/** Ledger account used for reconciliation by payment method. When present, the receivable/payable was transferred to this account. */
		payment_method_ledger_account?: {
			id?: number | null;
			/** URL to get the ledger account. */
			url?: string | null;
		} | null;
		invoice_lines?: {
			/** URL to get the invoice lines of the invoice. */
			url?: string | null;
		} | null;
		categories?: {
			/** URL to get the categories of the invoice. */
			url?: string | null;
		} | null;
		/** This reconciles the invoice with a transaction. See documentation about [automatic payment matching](https://pennylane.readme.io/v2.0/docs/automating-payment-matching). */
		transaction_reference?: {
			/** The banking provider for the transaction */
			banking_provider?: string | null;
			/** Name of the field that you want to match */
			provider_field_name?: string | null;
			/** Value that you want to match */
			provider_field_value?: string | null;
		} | null;
		payment_status?: string | null;
		/** Invoice paid status (set to true if the invoice is paid) */
		paid?: boolean | null;
		payments?: {
			/** URL to get the payments of the invoice. */
			url?: string | null;
		} | null;
		matched_transactions?: {
			/** URL to get the transactions of the invoice. */
			url?: string | null;
		} | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane */
		external_reference?: string | null;
		/** Origin file information for invoices imported via a file connector (Dropbox or Google Drive). Null for invoices created by other means. */
		import_source?: {
			/** The connector type that imported this invoice. */
			source?: string | null;
			/** The file path of the invoice in the connector's storage. */
			path?: string | null;
		} | null;
		/** E-invoicing lifecycle information managed by the PA. Contains the current status and associated reason when applicable. This field is only present for invoices received through e-invoicing. */
		e_invoicing?: {
			status?: (string | string | null) | null;
			reason?: (string | string | null) | null;
			/** The AFNOR flow associated with this e-invoice. */
			flow?: {
				id?: string | null;
			} | null;
			/** This attribute is deprecated. Please use the top-level `source_file_url` instead, which returns the same file for every supplier invoice whose file Pennylane replaced. */
			source_file_url?: string | null;
			/** The electronic billing address (Peppol address) that received this e-invoice. Use it to isolate invoices routed to a specific entity. */
			electronic_billing_address?: string | null;
		} | null;
		/** The time the invoice has been archived */
		archived_at?: string | null;
		/** The time the invoice has been created */
		created_at?: string | null;
		/** The last time the invoice has been updated */
		updated_at?: string | null;
	};
	'suppliers.create': {
		id?: number | null;
		name?: string | null;
		/** Supplier identification number (SIRET). - 14-digit number combining SIREN (9 digits) and NIC (5 digits) - Only applicable for French companies */
		establishment_no?: string | null;
		/** Supplier registration number (SIREN). - 9-digit number - Only applicable for French companies */
		reg_no?: string | null;
		vat_number?: string | null;
		ledger_account?: {
			id?: number | null;
			/** Number of the ledger account of the supplier. */
			number?: string | null;
			/** URL to get the ledger account of the supplier. */
			url?: string | null;
		} | null;
		emails?: Array<string> | null;
		/** The IBAN of the supplier */
		iban?: string | null;
		/** The Bank Identifier Code (BIC) of the supplier's bank. `null` when the supplier has no BIC for its current IBAN. */
		bic?: string | null;
		postal_address?: {
			address?: string | null;
			postal_code?: string | null;
			city?: string | null;
			country_alpha2?: string | null;
		} | null;
		supplier_payment_method?: string | null;
		supplier_due_date_delay?: number | null;
		supplier_due_date_rule?: string | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane */
		external_reference?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'suppliers.get': {
		id?: number | null;
		name?: string | null;
		/** Supplier identification number (SIRET). - 14-digit number combining SIREN (9 digits) and NIC (5 digits) - Only applicable for French companies */
		establishment_no?: string | null;
		/** Supplier registration number (SIREN). - 9-digit number - Only applicable for French companies */
		reg_no?: string | null;
		vat_number?: string | null;
		ledger_account?: {
			id?: number | null;
			/** Number of the ledger account of the supplier. */
			number?: string | null;
			/** URL to get the ledger account of the supplier. */
			url?: string | null;
		} | null;
		emails?: Array<string> | null;
		/** The IBAN of the supplier */
		iban?: string | null;
		/** The Bank Identifier Code (BIC) of the supplier's bank. `null` when the supplier has no BIC for its current IBAN. */
		bic?: string | null;
		postal_address?: {
			address?: string | null;
			postal_code?: string | null;
			city?: string | null;
			country_alpha2?: string | null;
		} | null;
		supplier_payment_method?: string | null;
		supplier_due_date_delay?: number | null;
		supplier_due_date_rule?: string | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane */
		external_reference?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'suppliers.list': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		/** The list of items returned */
		items?: Array<{
			id?: number | null;
			name?: string | null;
			/** Supplier identification number (SIRET). - 14-digit number combining SIREN (9 digits) and NIC (5 digits) - Only applicable for French companies */
			establishment_no?: string | null;
			/** Supplier registration number (SIREN). - 9-digit number - Only applicable for French companies */
			reg_no?: string | null;
			vat_number?: string | null;
			ledger_account?: {
				id?: number | null;
				/** Number of the ledger account of the supplier. */
				number?: string | null;
				/** URL to get the ledger account of the supplier. */
				url?: string | null;
			} | null;
			emails?: Array<string> | null;
			/** The IBAN of the supplier */
			iban?: string | null;
			/** The Bank Identifier Code (BIC) of the supplier's bank. `null` when the supplier has no BIC for its current IBAN. */
			bic?: string | null;
			postal_address?: {
				address?: string | null;
				postal_code?: string | null;
				city?: string | null;
				country_alpha2?: string | null;
			} | null;
			supplier_payment_method?: string | null;
			supplier_due_date_delay?: number | null;
			supplier_due_date_rule?: string | null;
			/** The unique external reference that was assigned during creation either by you or Pennylane */
			external_reference?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'suppliers.listCategories': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** The ledger account the category is wired to, or `null` when none is set. */
			ledger_account?: {
				id?: number | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
		}> | null;
	};
	'suppliers.update': {
		id?: number | null;
		name?: string | null;
		/** Supplier identification number (SIRET). - 14-digit number combining SIREN (9 digits) and NIC (5 digits) - Only applicable for French companies */
		establishment_no?: string | null;
		/** Supplier registration number (SIREN). - 9-digit number - Only applicable for French companies */
		reg_no?: string | null;
		vat_number?: string | null;
		ledger_account?: {
			id?: number | null;
			/** Number of the ledger account of the supplier. */
			number?: string | null;
			/** URL to get the ledger account of the supplier. */
			url?: string | null;
		} | null;
		emails?: Array<string> | null;
		/** The IBAN of the supplier */
		iban?: string | null;
		/** The Bank Identifier Code (BIC) of the supplier's bank. `null` when the supplier has no BIC for its current IBAN. */
		bic?: string | null;
		postal_address?: {
			address?: string | null;
			postal_code?: string | null;
			city?: string | null;
			country_alpha2?: string | null;
		} | null;
		supplier_payment_method?: string | null;
		supplier_due_date_delay?: number | null;
		supplier_due_date_rule?: string | null;
		/** The unique external reference that was assigned during creation either by you or Pennylane */
		external_reference?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'suppliers.updateCategories': Array<{
		id?: number | null;
		label?: string | null;
		weight?: string | null;
		category_group?: {
			id?: number | null;
		} | null;
		analytical_code?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The ledger account the category is wired to, or `null` when none is set. */
		ledger_account?: {
			id?: number | null;
			/** The URL to the ledger account */
			url?: string | null;
		} | null;
	}>;
	'transactions.create': {
		/** Transaction identifier */
		id?: number | null;
		label?: string | null;
		/** When `true`, the transaction need to be justified and matched with an invoice */
		attachment_required?: boolean | null;
		date?: string | null;
		/** This is the balance of the transaction after it has been processed. */
		outstanding_balance?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		archived_at?: string | null;
		currency?: (string | string | null) | null;
		/** Amount in the currency of the transaction. */
		currency_amount?: string | null;
		/** Transaction amount in euros. If the currency is euro, `currency_amount` and `amount` are identical. */
		amount?: string | null;
		/** Fee in the currency of the transaction. */
		currency_fee?: string | null;
		/** Transaction fee in euros. If the currency is euro, `currency_fee` and `fee` are identical. */
		fee?: string | null;
		journal?: {
			id?: number | null;
			url?: string | null;
		} | null;
		bank_account?: {
			id?: number | null;
			url?: string | null;
		} | null;
		pro_account_expense?: {
			employee?: {
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			card_masked_number?: string | null;
		} | null;
		customer?: {
			id?: number | null;
			url?: string | null;
		} | null;
		supplier?: {
			id?: number | null;
			url?: string | null;
		} | null;
		categories?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		matched_invoices?: {
			url?: string | null;
		} | null;
		interbank_code?: string | null;
	};
	'transactions.get': {
		/** Transaction identifier */
		id?: number | null;
		label?: string | null;
		/** When `true`, the transaction need to be justified and matched with an invoice */
		attachment_required?: boolean | null;
		date?: string | null;
		/** This is the balance of the transaction after it has been processed. */
		outstanding_balance?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		archived_at?: string | null;
		currency?: (string | string | null) | null;
		/** Amount in the currency of the transaction. */
		currency_amount?: string | null;
		/** Transaction amount in euros. If the currency is euro, `currency_amount` and `amount` are identical. */
		amount?: string | null;
		/** Fee in the currency of the transaction. */
		currency_fee?: string | null;
		/** Transaction fee in euros. If the currency is euro, `currency_fee` and `fee` are identical. */
		fee?: string | null;
		journal?: {
			id?: number | null;
			url?: string | null;
		} | null;
		bank_account?: {
			id?: number | null;
			url?: string | null;
		} | null;
		pro_account_expense?: {
			employee?: {
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			card_masked_number?: string | null;
		} | null;
		customer?: {
			id?: number | null;
			url?: string | null;
		} | null;
		supplier?: {
			id?: number | null;
			url?: string | null;
		} | null;
		categories?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		matched_invoices?: {
			url?: string | null;
		} | null;
		interbank_code?: string | null;
	};
	'transactions.list': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			/** Transaction identifier */
			id?: number | null;
			label?: string | null;
			/** When `true`, the transaction need to be justified and matched with an invoice */
			attachment_required?: boolean | null;
			date?: string | null;
			/** This is the balance of the transaction after it has been processed. */
			outstanding_balance?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			archived_at?: string | null;
			currency?: (string | string | null) | null;
			/** Amount in the currency of the transaction. */
			currency_amount?: string | null;
			/** Transaction amount in euros. If the currency is euro, `currency_amount` and `amount` are identical. */
			amount?: string | null;
			/** Fee in the currency of the transaction. */
			currency_fee?: string | null;
			/** Transaction fee in euros. If the currency is euro, `currency_fee` and `fee` are identical. */
			fee?: string | null;
			journal?: {
				id?: number | null;
				url?: string | null;
			} | null;
			bank_account?: {
				id?: number | null;
				url?: string | null;
			} | null;
			pro_account_expense?: {
				employee?: {
					id?: number | null;
					first_name?: string | null;
					last_name?: string | null;
				} | null;
				card_masked_number?: string | null;
			} | null;
			customer?: {
				id?: number | null;
				url?: string | null;
			} | null;
			supplier?: {
				id?: number | null;
				url?: string | null;
			} | null;
			categories?: Array<{
				id?: number | null;
				label?: string | null;
				weight?: string | null;
				category_group?: {
					id?: number | null;
				} | null;
				analytical_code?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			matched_invoices?: {
				url?: string | null;
			} | null;
			interbank_code?: string | null;
		}> | null;
	};
	'transactions.listCategories': {
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
		items?: Array<{
			id?: number | null;
			label?: string | null;
			weight?: string | null;
			category_group?: {
				id?: number | null;
			} | null;
			analytical_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** The ledger account the category is wired to, or `null` when none is set. */
			ledger_account?: {
				id?: number | null;
				/** The URL to the ledger account */
				url?: string | null;
			} | null;
		}> | null;
	};
	'transactions.listMatchedInvoices': {
		items?: Array<{
			/** Invoice identifier */
			id?: number | null;
			type?: string | null;
			url?: string | null;
		}> | null;
		/** Indicates whether additional results are available beyond this set. Use this flag to determine if another request is needed. */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results. Include this value in the cursor parameter of your next request to fetch subsequent items. A `null` `next_cursor` in the response indicates no further results. */
		next_cursor?: string | null;
	};
	'transactions.updateCategories': Array<{
		id?: number | null;
		label?: string | null;
		weight?: string | null;
		category_group?: {
			id?: number | null;
		} | null;
		analytical_code?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The ledger account the category is wired to, or `null` when none is set. */
		ledger_account?: {
			id?: number | null;
			/** The URL to the ledger account */
			url?: string | null;
		} | null;
	}>;
	'webhookSubscriptions.delete': {
		/** Pennylane accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.get': {
		/** ID of the webhook subscription */
		id?: number | null;
		/** HTTPS URL where webhook events are sent */
		callback_url?: string | null;
		/** Array of event types to subscribe to. - `customer_invoice.e_invoicing_status_updated`: the event is triggered when a customer invoice e-invoicing status is updated. - `dms_file.created`: the event is triggered when a dms file is created. - `supplier_invoice.e_invoicing_received`: the event is… */
		events?: Array<string> | null;
		/** Indicates whether the webhook subscription is active */
		enabled?: boolean | null;
		/** Timestamp when the subscription was disabled */
		disabled_at?: string | null;
		/** Reason the subscription was disabled. - `permanent_error`: disabled due to a permanent delivery error (HTTP 401, 403, 404, or 410). - `repeated_failure`: disabled after repeated delivery failures over a sustained period. - `manual`: disabled manually via the API. */
		disabled_reason?: string | null;
		/** HTTP status code of the last failed delivery attempt */
		last_failure_status?: number | null;
		/** Timestamp of the last failed delivery attempt */
		last_failure_at?: string | null;
		/** Number of consecutive delivery failures since the last successful delivery */
		consecutive_failures?: number | null;
		/** Creation date of the webhook subscription */
		created_at?: string | null;
		/** Last update date of the webhook subscription */
		updated_at?: string | null;
	};
	'webhookSubscriptions.list': {
		items?: Array<{
			/** ID of the webhook subscription */
			id?: number | null;
			/** HTTPS URL where webhook events are sent */
			callback_url?: string | null;
			/** Array of event types to subscribe to. - `customer_invoice.e_invoicing_status_updated`: the event is triggered when a customer invoice e-invoicing status is updated. - `dms_file.created`: the event is triggered when a dms file is created. - `supplier_invoice.e_invoicing_received`: the event is… */
			events?: Array<string> | null;
			/** Indicates whether the webhook subscription is active */
			enabled?: boolean | null;
			/** Timestamp when the subscription was disabled */
			disabled_at?: string | null;
			/** Reason the subscription was disabled. - `permanent_error`: disabled due to a permanent delivery error (HTTP 401, 403, 404, or 410). - `repeated_failure`: disabled after repeated delivery failures over a sustained period. - `manual`: disabled manually via the API. */
			disabled_reason?: string | null;
			/** HTTP status code of the last failed delivery attempt */
			last_failure_status?: number | null;
			/** Timestamp of the last failed delivery attempt */
			last_failure_at?: string | null;
			/** Number of consecutive delivery failures since the last successful delivery */
			consecutive_failures?: number | null;
			/** Creation date of the webhook subscription */
			created_at?: string | null;
			/** Last update date of the webhook subscription */
			updated_at?: string | null;
		}> | null;
		/** Indicates whether additional results are available */
		has_more?: boolean | null;
		/** Cursor to retrieve the next set of results */
		next_cursor?: string | null;
	};
	'webhookSubscriptions.update': {
		/** ID of the webhook subscription */
		id?: number | null;
		/** HTTPS URL where webhook events are sent */
		callback_url?: string | null;
		/** Array of event types to subscribe to. - `customer_invoice.e_invoicing_status_updated`: the event is triggered when a customer invoice e-invoicing status is updated. - `dms_file.created`: the event is triggered when a dms file is created. - `supplier_invoice.e_invoicing_received`: the event is… */
		events?: Array<string> | null;
		/** Indicates whether the webhook subscription is active */
		enabled?: boolean | null;
		/** Timestamp when the subscription was disabled */
		disabled_at?: string | null;
		/** Reason the subscription was disabled. - `permanent_error`: disabled due to a permanent delivery error (HTTP 401, 403, 404, or 410). - `repeated_failure`: disabled after repeated delivery failures over a sustained period. - `manual`: disabled manually via the API. */
		disabled_reason?: string | null;
		/** HTTP status code of the last failed delivery attempt */
		last_failure_status?: number | null;
		/** Timestamp of the last failed delivery attempt */
		last_failure_at?: string | null;
		/** Number of consecutive delivery failures since the last successful delivery */
		consecutive_failures?: number | null;
		/** Creation date of the webhook subscription */
		created_at?: string | null;
		/** Last update date of the webhook subscription */
		updated_at?: string | null;
	};
};
