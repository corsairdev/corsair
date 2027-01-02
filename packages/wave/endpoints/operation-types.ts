// Generated from Wave's public GraphQL reference (https://developer.waveapps.com/hc/en-us/articles/360019968212-API-Reference,
// fetched 2026-12-11); wave-manifest.json is the same contract as JSON.
// Inputs are the published GraphQL variables. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type WaveJsonValue =
	| null
	| boolean
	| number
	| string
	| WaveJsonValue[]
	| { [key: string]: WaveJsonValue | undefined };

export const WAVE_OPERATION_IDS = [
	'accounts.archive',
	'accounts.create',
	'accounts.get',
	'accounts.list',
	'accounts.listSubtypes',
	'accounts.listTypes',
	'accounts.update',
	'applications.getCurrent',
	'businesses.get',
	'businesses.list',
	'countries.get',
	'countries.list',
	'currencies.get',
	'currencies.list',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'estimatePayments.delete',
	'estimatePayments.get',
	'estimatePayments.record',
	'estimatePayments.sendReceipt',
	'estimatePayments.update',
	'estimates.approve',
	'estimates.clone',
	'estimates.convertToInvoice',
	'estimates.create',
	'estimates.delete',
	'estimates.get',
	'estimates.list',
	'estimates.markAccepted',
	'estimates.markSent',
	'estimates.notifyAcceptance',
	'estimates.resetAcceptance',
	'estimates.send',
	'estimates.update',
	'invoiceEstimateSettings.get',
	'invoicePayments.delete',
	'invoicePayments.get',
	'invoicePayments.record',
	'invoicePayments.sendReceipt',
	'invoicePayments.update',
	'invoices.approve',
	'invoices.clone',
	'invoices.create',
	'invoices.delete',
	'invoices.get',
	'invoices.list',
	'invoices.markSent',
	'invoices.send',
	'invoices.update',
	'moneyTransactions.create',
	'moneyTransactions.createMany',
	'products.archive',
	'products.create',
	'products.get',
	'products.list',
	'products.update',
	'provinces.get',
	'salesTaxes.archive',
	'salesTaxes.create',
	'salesTaxes.get',
	'salesTaxes.list',
	'salesTaxes.update',
	'users.getCurrent',
	'vendors.get',
	'vendors.list',
] as const;

export type WaveOperationId = (typeof WAVE_OPERATION_IDS)[number];

export type WaveAccountArchiveInputInput = {
	/** The unique identifier for the account. */
	id: string;
};

export type WaveAccountCreateInputInput = {
	/** The unique identifier for the business. */
	businessId: string;
	/** The account subtype classification. */
	subtype:
		| 'CASH_AND_BANK'
		| 'COST_OF_GOODS_SOLD'
		| 'CREDIT_CARD'
		| 'CUSTOMER_PREPAYMENTS_AND_CREDITS'
		| 'DEPRECIATION_AND_AMORTIZATION'
		| 'DISCOUNTS'
		| 'DUE_FOR_PAYROLL'
		| 'DUE_TO_YOU_AND_OTHER_OWNERS'
		| 'EXPENSE'
		| 'INCOME'
		| 'INVENTORY'
		| 'LOANS'
		| 'MONEY_IN_TRANSIT'
		| 'NON_RETAINED_EARNINGS'
		| 'OTHER_CURRENT_ASSETS'
		| 'OTHER_CURRENT_LIABILITY'
		| 'OTHER_INCOME'
		| 'OTHER_LONG_TERM_ASSETS'
		| 'OTHER_LONG_TERM_LIABILITY'
		| 'PAYABLE'
		| 'PAYMENT_PROCESSING_FEES'
		| 'PAYROLL_EXPENSES'
		| 'PROPERTY_PLANT_EQUIPMENT'
		| 'RECEIVABLE'
		| 'RETAINED_EARNINGS'
		| 'VENDOR_PREPAYMENTS_AND_CREDITS';
	/** Currency of the account. Will default to business's currency. */
	currency?:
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
		| 'BYR'
		| 'BZD'
		| 'CAD'
		| 'CDF'
		| 'CHF'
		| 'CLP'
		| 'CNY'
		| 'COP'
		| 'CRC'
		| 'CUP'
		| 'CVE'
		| 'CZK'
		| 'DJF'
		| 'DKK'
		| 'DOP'
		| 'DZD'
		| 'EEK'
		| 'EGP'
		| 'ERN'
		| 'ETB'
		| 'EUR'
		| 'FJD'
		| 'FKP'
		| 'GBP'
		| 'GEL'
		| 'GHS'
		| 'GIP'
		| 'GMD'
		| 'GNF'
		| 'GTQ'
		| 'GWP'
		| 'GYD'
		| 'HKD'
		| 'HNL'
		| 'HRK'
		| 'HTG'
		| 'HUF'
		| 'IDR'
		| 'ILS'
		| 'INR'
		| 'IQD'
		| 'IRR'
		| 'ISK'
		| 'JMD'
		| 'JOD'
		| 'JPY'
		| 'KES'
		| 'KGS'
		| 'KHR'
		| 'KMF'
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
		| 'SOS'
		| 'SRD'
		| 'SSP'
		| 'STD'
		| 'SVC'
		| 'SYP'
		| 'SZL'
		| 'THB'
		| 'TJS'
		| 'TMM'
		| 'TND'
		| 'TOP'
		| 'TRY'
		| 'TTD'
		| 'TWD'
		| 'TZS'
		| 'UAH'
		| 'UGX'
		| 'USD'
		| 'UYU'
		| 'UZS'
		| 'VEF'
		| 'VND'
		| 'VUV'
		| 'WST'
		| 'XAF'
		| 'XCD'
		| 'XOF'
		| 'XPF'
		| 'YER'
		| 'ZAR'
		| 'ZMK'
		| 'ZMW'
		| 'ZWD'
		| null;
	/** Name of the account. */
	name: string;
	/** User defined description for the account. */
	description?: string | null;
	/** User defined id for the account. */
	displayId?: string | null;
};

export type WaveAccountPatchInputInput = {
	/** The unique identifier for the account. */
	id: string;
	/** The most recent reversion you are aware of. As soon as something modifies an account, its sequence is incremented. */
	sequence: number;
	/** Name of the account. */
	name?: string | null;
	/** User defined description for the account. Use null to unset the current value. */
	description?: string | null;
	/** User defined id for the account. Use null to unset the current value. */
	displayId?: string | null;
};

export type WaveAddressInputInput = {
	/** Address line 1 (Street address/PO Box/Company name). */
	addressLine1?: string | null;
	/** Address line 2 (Apartment/Suite/Unit/Building). */
	addressLine2?: string | null;
	/** City/District/Suburb/Town/Village. */
	city?: string | null;
	/** State/County/Province/Region Code ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)). */
	provinceCode?: string | null;
	/** Country Code. */
	countryCode?:
		| 'AD'
		| 'AE'
		| 'AF'
		| 'AG'
		| 'AI'
		| 'AL'
		| 'AM'
		| 'AO'
		| 'AQ'
		| 'AR'
		| 'AS'
		| 'AT'
		| 'AU'
		| 'AW'
		| 'AX'
		| 'AZ'
		| 'BA'
		| 'BB'
		| 'BD'
		| 'BE'
		| 'BF'
		| 'BG'
		| 'BH'
		| 'BI'
		| 'BJ'
		| 'BL'
		| 'BM'
		| 'BN'
		| 'BO'
		| 'BQ'
		| 'BR'
		| 'BS'
		| 'BT'
		| 'BV'
		| 'BW'
		| 'BY'
		| 'BZ'
		| 'CA'
		| 'CC'
		| 'CD'
		| 'CF'
		| 'CG'
		| 'CH'
		| 'CI'
		| 'CK'
		| 'CL'
		| 'CM'
		| 'CN'
		| 'CO'
		| 'CR'
		| 'CU'
		| 'CV'
		| 'CW'
		| 'CX'
		| 'CY'
		| 'CZ'
		| 'DE'
		| 'DJ'
		| 'DK'
		| 'DM'
		| 'DO'
		| 'DZ'
		| 'EC'
		| 'EE'
		| 'EG'
		| 'EH'
		| 'ER'
		| 'ES'
		| 'ET'
		| 'FI'
		| 'FJ'
		| 'FK'
		| 'FM'
		| 'FO'
		| 'FR'
		| 'GA'
		| 'GB'
		| 'GD'
		| 'GE'
		| 'GF'
		| 'GG'
		| 'GH'
		| 'GI'
		| 'GL'
		| 'GM'
		| 'GN'
		| 'GP'
		| 'GQ'
		| 'GR'
		| 'GS'
		| 'GT'
		| 'GU'
		| 'GW'
		| 'GY'
		| 'HK'
		| 'HM'
		| 'HN'
		| 'HR'
		| 'HT'
		| 'HU'
		| 'ID'
		| 'IE'
		| 'IL'
		| 'IM'
		| 'IN'
		| 'IO'
		| 'IQ'
		| 'IR'
		| 'IS'
		| 'IT'
		| 'JE'
		| 'JM'
		| 'JO'
		| 'JP'
		| 'KE'
		| 'KG'
		| 'KH'
		| 'KI'
		| 'KM'
		| 'KN'
		| 'KP'
		| 'KR'
		| 'KW'
		| 'KY'
		| 'KZ'
		| 'LA'
		| 'LB'
		| 'LC'
		| 'LI'
		| 'LK'
		| 'LR'
		| 'LS'
		| 'LT'
		| 'LU'
		| 'LV'
		| 'LY'
		| 'MA'
		| 'MC'
		| 'MD'
		| 'ME'
		| 'MF'
		| 'MG'
		| 'MH'
		| 'MK'
		| 'ML'
		| 'MM'
		| 'MN'
		| 'MO'
		| 'MP'
		| 'MQ'
		| 'MR'
		| 'MS'
		| 'MT'
		| 'MU'
		| 'MV'
		| 'MW'
		| 'MX'
		| 'MY'
		| 'MZ'
		| 'NA'
		| 'NC'
		| 'NE'
		| 'NF'
		| 'NG'
		| 'NI'
		| 'NL'
		| 'NO'
		| 'NP'
		| 'NR'
		| 'NU'
		| 'NZ'
		| 'OM'
		| 'PA'
		| 'PE'
		| 'PF'
		| 'PG'
		| 'PH'
		| 'PK'
		| 'PL'
		| 'PM'
		| 'PN'
		| 'PR'
		| 'PS'
		| 'PT'
		| 'PW'
		| 'PY'
		| 'QA'
		| 'RE'
		| 'RO'
		| 'RS'
		| 'RU'
		| 'RW'
		| 'SA'
		| 'SB'
		| 'SC'
		| 'SD'
		| 'SE'
		| 'SG'
		| 'SH'
		| 'SI'
		| 'SJ'
		| 'SK'
		| 'SL'
		| 'SM'
		| 'SN'
		| 'SO'
		| 'SR'
		| 'SS'
		| 'ST'
		| 'SV'
		| 'SX'
		| 'SY'
		| 'SZ'
		| 'TC'
		| 'TD'
		| 'TF'
		| 'TG'
		| 'TH'
		| 'TJ'
		| 'TK'
		| 'TL'
		| 'TM'
		| 'TN'
		| 'TO'
		| 'TR'
		| 'TT'
		| 'TV'
		| 'TW'
		| 'TZ'
		| 'UA'
		| 'UG'
		| 'UM'
		| 'US'
		| 'UY'
		| 'UZ'
		| 'VA'
		| 'VC'
		| 'VE'
		| 'VG'
		| 'VI'
		| 'VN'
		| 'VU'
		| 'WF'
		| 'WS'
		| 'YE'
		| 'YT'
		| 'ZA'
		| 'ZM'
		| 'ZW'
		| null;
	/** Zip/Postal Code. */
	postalCode?: string | null;
};

export type WaveConvertEstimateToInvoiceInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
};

export type WaveCustomerCreateInputInput = {
	/** The unique identifier for the business. */
	businessId: string;
	/** Name or business name of the customer. */
	name: string;
	/** First name of the principal contact. */
	firstName?: string | null;
	/** Last name of the principal contact. */
	lastName?: string | null;
	/** Address */
	address?: WaveAddressInputInput | null;
	/** User defined id for the customer. */
	displayId?: string | null;
	/** Email of the principal contact. */
	email?: string | null;
	/** Mobile telephone number of the principal contact. */
	mobile?: string | null;
	/** Telephone number of the customer. */
	phone?: string | null;
	/** Fax number of the customer. */
	fax?: string | null;
	/** Toll-free number of the customer. */
	tollFree?: string | null;
	/** Website address of the customer. */
	website?: string | null;
	/** Internal notes about the customer. */
	internalNotes?: string | null;
	/** Default currency used by the customer. */
	currency?:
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
		| 'BYR'
		| 'BZD'
		| 'CAD'
		| 'CDF'
		| 'CHF'
		| 'CLP'
		| 'CNY'
		| 'COP'
		| 'CRC'
		| 'CUP'
		| 'CVE'
		| 'CZK'
		| 'DJF'
		| 'DKK'
		| 'DOP'
		| 'DZD'
		| 'EEK'
		| 'EGP'
		| 'ERN'
		| 'ETB'
		| 'EUR'
		| 'FJD'
		| 'FKP'
		| 'GBP'
		| 'GEL'
		| 'GHS'
		| 'GIP'
		| 'GMD'
		| 'GNF'
		| 'GTQ'
		| 'GWP'
		| 'GYD'
		| 'HKD'
		| 'HNL'
		| 'HRK'
		| 'HTG'
		| 'HUF'
		| 'IDR'
		| 'ILS'
		| 'INR'
		| 'IQD'
		| 'IRR'
		| 'ISK'
		| 'JMD'
		| 'JOD'
		| 'JPY'
		| 'KES'
		| 'KGS'
		| 'KHR'
		| 'KMF'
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
		| 'SOS'
		| 'SRD'
		| 'SSP'
		| 'STD'
		| 'SVC'
		| 'SYP'
		| 'SZL'
		| 'THB'
		| 'TJS'
		| 'TMM'
		| 'TND'
		| 'TOP'
		| 'TRY'
		| 'TTD'
		| 'TWD'
		| 'TZS'
		| 'UAH'
		| 'UGX'
		| 'USD'
		| 'UYU'
		| 'UZS'
		| 'VEF'
		| 'VND'
		| 'VUV'
		| 'WST'
		| 'XAF'
		| 'XCD'
		| 'XOF'
		| 'XPF'
		| 'YER'
		| 'ZAR'
		| 'ZMK'
		| 'ZMW'
		| 'ZWD'
		| null;
	/** Details for shipping to the customer. */
	shippingDetails?: WaveCustomerShippingDetailsInputInput | null;
};

export type WaveCustomerDeleteInputInput = {
	/** The unique identifier for the customer. */
	id: string;
};

export type WaveCustomerPatchInputInput = {
	/** The unique identifier for the customer. */
	id: string;
	/** Name or business name of the customer. */
	name?: string | null;
	/** First name of the principal contact. */
	firstName?: string | null;
	/** Last name of the principal contact. */
	lastName?: string | null;
	/** Address */
	address?: WaveAddressInputInput | null;
	/** User defined id for the customer. */
	displayId?: string | null;
	/** Email of the principal contact. */
	email?: string | null;
	/** Mobile telephone number of the principal contact. */
	mobile?: string | null;
	/** Telephone number of the customer. */
	phone?: string | null;
	/** Fax number of the customer. */
	fax?: string | null;
	/** Toll-free number of the customer. */
	tollFree?: string | null;
	/** Website address of the customer. */
	website?: string | null;
	/** Internal notes about the customer. */
	internalNotes?: string | null;
	/** Default currency used by the customer. */
	currency?:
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
		| 'BYR'
		| 'BZD'
		| 'CAD'
		| 'CDF'
		| 'CHF'
		| 'CLP'
		| 'CNY'
		| 'COP'
		| 'CRC'
		| 'CUP'
		| 'CVE'
		| 'CZK'
		| 'DJF'
		| 'DKK'
		| 'DOP'
		| 'DZD'
		| 'EEK'
		| 'EGP'
		| 'ERN'
		| 'ETB'
		| 'EUR'
		| 'FJD'
		| 'FKP'
		| 'GBP'
		| 'GEL'
		| 'GHS'
		| 'GIP'
		| 'GMD'
		| 'GNF'
		| 'GTQ'
		| 'GWP'
		| 'GYD'
		| 'HKD'
		| 'HNL'
		| 'HRK'
		| 'HTG'
		| 'HUF'
		| 'IDR'
		| 'ILS'
		| 'INR'
		| 'IQD'
		| 'IRR'
		| 'ISK'
		| 'JMD'
		| 'JOD'
		| 'JPY'
		| 'KES'
		| 'KGS'
		| 'KHR'
		| 'KMF'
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
		| 'SOS'
		| 'SRD'
		| 'SSP'
		| 'STD'
		| 'SVC'
		| 'SYP'
		| 'SZL'
		| 'THB'
		| 'TJS'
		| 'TMM'
		| 'TND'
		| 'TOP'
		| 'TRY'
		| 'TTD'
		| 'TWD'
		| 'TZS'
		| 'UAH'
		| 'UGX'
		| 'USD'
		| 'UYU'
		| 'UZS'
		| 'VEF'
		| 'VND'
		| 'VUV'
		| 'WST'
		| 'XAF'
		| 'XCD'
		| 'XOF'
		| 'XPF'
		| 'YER'
		| 'ZAR'
		| 'ZMK'
		| 'ZMW'
		| 'ZWD'
		| null;
	/** Details for shipping to the customer. */
	shippingDetails?: WaveCustomerPatchShippingDetailsInputInput | null;
};

export type WaveCustomerPatchShippingDetailsInputInput = {
	/** Name or business name of the customer. */
	name?: string | null;
	/** Address of the customer. */
	address?: WaveAddressInputInput | null;
	/** Telephone number of the customer. */
	phone?: string | null;
	/** Delivery instructions for handling. */
	instructions?: string | null;
};

export type WaveCustomerShippingDetailsInputInput = {
	/** Name or business name of the customer. */
	name?: string | null;
	/** Address of the customer. */
	address?: WaveAddressInputInput | null;
	/** Telephone number of the customer. */
	phone?: string | null;
	/** Delivery instructions for handling. */
	instructions?: string | null;
};

export type WaveEstimateApproveInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
};

export type WaveEstimateCloneInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
};

export type WaveEstimateCreateDiscountInputInput = {
	/** Discount amount (for FIXED-type discounts). */
	amount?: (string | number) | null;
	/** Discount name. */
	name?: string | null;
	/** Discount type. */
	discountType: 'FIXED' | 'PERCENTAGE';
	/** Discount percentage (for PERCENTAGE-type discounts). */
	percentage?: (string | number) | null;
};

export type WaveEstimateCreateInputInput = {
	/** The unique identifier for the business. */
	businessId: string;
	/** The customer identifier to associate with estimate. */
	customerId: string;
	/** Status of the estimate */
	status?: 'DRAFT' | null;
	/** Currency of the estimate. If not provided, will use the business's default currency. */
	currency?:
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
		| 'BYR'
		| 'BZD'
		| 'CAD'
		| 'CDF'
		| 'CHF'
		| 'CLP'
		| 'CNY'
		| 'COP'
		| 'CRC'
		| 'CUP'
		| 'CVE'
		| 'CZK'
		| 'DJF'
		| 'DKK'
		| 'DOP'
		| 'DZD'
		| 'EEK'
		| 'EGP'
		| 'ERN'
		| 'ETB'
		| 'EUR'
		| 'FJD'
		| 'FKP'
		| 'GBP'
		| 'GEL'
		| 'GHS'
		| 'GIP'
		| 'GMD'
		| 'GNF'
		| 'GTQ'
		| 'GWP'
		| 'GYD'
		| 'HKD'
		| 'HNL'
		| 'HRK'
		| 'HTG'
		| 'HUF'
		| 'IDR'
		| 'ILS'
		| 'INR'
		| 'IQD'
		| 'IRR'
		| 'ISK'
		| 'JMD'
		| 'JOD'
		| 'JPY'
		| 'KES'
		| 'KGS'
		| 'KHR'
		| 'KMF'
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
		| 'SOS'
		| 'SRD'
		| 'SSP'
		| 'STD'
		| 'SVC'
		| 'SYP'
		| 'SZL'
		| 'THB'
		| 'TJS'
		| 'TMM'
		| 'TND'
		| 'TOP'
		| 'TRY'
		| 'TTD'
		| 'TWD'
		| 'TZS'
		| 'UAH'
		| 'UGX'
		| 'USD'
		| 'UYU'
		| 'UZS'
		| 'VEF'
		| 'VND'
		| 'VUV'
		| 'WST'
		| 'XAF'
		| 'XCD'
		| 'XOF'
		| 'XPF'
		| 'YER'
		| 'ZAR'
		| 'ZMK'
		| 'ZMW'
		| 'ZWD'
		| null;
	/** Estimate title at the top of the document. If not provided, will use the business's default estimate title. */
	title?: string | null;
	/** Estimate subheading text. If not provided, will use the business's default estimate subheading. */
	subhead?: string | null;
	/** Unique number assigned to the estimate. If not provided, one will be system generated. */
	estimateNumber?: string | null;
	/** Purchase order or sales order number for the estimate. */
	poNumber?: string | null;
	/** Date when estimate is issued. If not provided, will use today's date */
	estimateDate?: string | null;
	/** Date when payment is due. If not provided, will apply the business's default estimate payment terms to `estimateDate` value. */
	dueDate?: string | null;
	/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
	exchangeRate?: (string | number) | null;
	/** The line items (product, unit and price) that make up the estimated sale. */
	items?: Array<WaveEstimateCreateItemInputInput> | null;
	/** The discounts applied to estimate. */
	discounts?: Array<WaveEstimateCreateDiscountInputInput> | null;
	/** List of attachment ids to be associated with the estimate. */
	attachmentIds?: Array<string> | null;
	/** Estimate memo (notes) text. If not provided, will use the business's default estimate memo. */
	memo?: string | null;
	/** Estimate footer text. If not provided, will use the business's default estimate footer. */
	footer?: string | null;
	/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by american express payment. If not provided, will use the business's default estimate settings american express payment state. */
	disableAmexPayments?: boolean | null;
	/** Within a business that is enabled to accept credit card payments, indicates if this individual estiamte has been marked to not be payable by card. If not provided, will use the business's default estimate credit card payment state. */
	disableCreditCardPayments?: boolean | null;
	/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. If not provided, will use the business's default estimate bank payment state. */
	disableBankPayments?: boolean | null;
	/** The label for the 'Item' column in the listing of line items on the estimate. If not provided, will use the business's default estimate column item title. */
	itemTitle?: string | null;
	/** The label for the 'Unit' column in the listing of line items on the estimate. If not provided, will use the business's default estimate column unit title. */
	unitTitle?: string | null;
	/** The label for the 'Price' column in the listing of line items on the estimate. If not provided, will use the business's default estimate column price title. */
	priceTitle?: string | null;
	/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. If not provided, will use the business's default estimate column amount title. */
	amountTitle?: string | null;
	/** Indicates whether item's product name in item column is hidden in the line items listing. If not provided, will use the business's default estimate item name visibility. */
	hideName?: boolean | null;
	/** Indicates whether item's description in item column is hidden in the line items listing. If not provided, will use the business's default estimate item description visibility. */
	hideDescription?: boolean | null;
	/** Indicates whether item's unit is hidden in the line items listing. If not provided, will use the business's default estimate item unit visibility. */
	hideUnit?: boolean | null;
	/** Indicates whether item's price is hidden in the line items listing. If not provided, will use the business's default estimate item price visibility. */
	hidePrice?: boolean | null;
	/** Indicates whether item's amount is hidden in the line items listing. If not provided, will use the business's default estimate item amount visibility. */
	hideAmount?: boolean | null;
	/** Indicates whether the customer is required to accept the terms of service. */
	requireTermsOfServiceAgreement?: boolean | null;
	/** Indicates whether the deposits can be accepted on the estimate */
	depositStatus?: 'DISABLED' | 'ENABLED_MANDATORY' | 'ENABLED_OPTIONAL' | null;
	/** Indicates the value of the deposit either amount in cents or percentage */
	depositValue?: (string | number) | null;
	/** Indicates the unit of the deposit value */
	depositUnit?: 'AMOUNT' | 'PERCENTAGE' | null;
	/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
	dontCarryOverNotesToInvoice?: boolean | null;
};

export type WaveEstimateCreateItemInputInput = {
	/** Associated product. */
	productId: string;
	/** Product's name. */
	name?: string | null;
	/** Override product's description. */
	description?: string | null;
	/** Number of units (rounded to nearest 8 decimal places with ties going away from zero). */
	quantity?: (string | number) | null;
	/** Override product's unitPrice. Price per unit in the major currency unit (rounded to nearest 8 decimal places with ties going away from zero). */
	unitPrice: string | number;
	/** Taxes. To have the product's default sales taxes applied, provide `undefined` as the value. */
	taxes?: Array<WaveEstimateCreateItemTaxInputInput> | null;
};

export type WaveEstimateCreateItemTaxInputInput = {
	/** Sales tax. */
	salesTaxId: string;
};

export type WaveEstimateDeleteInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
};

export type WaveEstimateDepositPaymentCreateManualInputInput = {
	/** The unique global identifier for the estimate. This encoded ID also contains the bizId. */
	estimateId: string;
	/** Actual payment date. */
	paymentDate: string;
	/** Payment amount in dollars and cents. eg 123.45 */
	amount: string | number;
	/** Payment method. */
	paymentMethod:
		| 'BANK_TRANSFER'
		| 'CASH'
		| 'CHEQUE'
		| 'CREDIT_CARD'
		| 'OTHER'
		| 'PAYPAL';
	/** The unique identifier for the payment account. */
	paymentAccountId?: string | null;
	/** Memo / Notes. */
	memo?: string | null;
};

export type WaveEstimateDepositPaymentReceiptSendInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
	/** The unique identifier for the estimate payment. */
	estimatePaymentId: string;
	/** Email addresses to receive an email. */
	to: Array<string>;
	/** Message body of the email. */
	message?: string | null;
	/** Subject of the email. */
	subject?: string | null;
	/** Include a PDF of the invoice as an attachment. */
	attachPdf?: boolean | null;
	/** Email addresses to receive an email. */
	ccMyself?: boolean | null;
	/** The address the email is from. */
	fromAddress?: string | null;
};

export type WaveEstimateDepositPaymentUpdateManualInputInput = {
	/** The unique identifier for the estimate payment. */
	id: string;
	/** The unique global identifier for the estimate. This encoded ID also contains the bizId. */
	estimateId: string;
	/** Actual payment date. */
	paymentDate?: string | null;
	/** Payment amount in dollars and cents. eg 123.45 */
	amount?: (string | number) | null;
	/** Payment method. */
	paymentMethod?:
		| 'BANK_TRANSFER'
		| 'CASH'
		| 'CHEQUE'
		| 'CREDIT_CARD'
		| 'OTHER'
		| 'PAYPAL'
		| null;
	/** The unique identifier for the payment account. */
	paymentAccountId?: string | null;
	/** Memo / Notes. */
	memo?: string | null;
};

export type WaveEstimateMarkAcceptedInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
};

export type WaveEstimateMarkSentInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
	/** How the estimate was sent. */
	sendMethod:
		| 'EXPORT_PDF'
		| 'GMAIL'
		| 'MARKED_SENT'
		| 'NOT_SENT'
		| 'OUTLOOK'
		| 'SHARED_LINK'
		| 'SKIPPED'
		| 'WAVE'
		| 'YAHOO';
	/** When the estimate was sent. */
	sentAt?: string | null;
};

export type WaveEstimatePatchInputInput = {
	/** Unique identifier for the estimate. */
	id: string;
	/** The customer identifier to associate with estimate. */
	customerId: string;
	/** Status of the Estimate. */
	status:
		| 'ACCEPTED'
		| 'APPROVED'
		| 'CONVERTED'
		| 'DELETED'
		| 'DRAFT'
		| 'EXPIRED'
		| 'REJECTED'
		| 'SENT'
		| 'VIEWED';
	/** Estimate title at the top of the document. */
	title: string;
	/** Estimate subheading text. */
	subhead?: string | null;
	/** Date when estimate is issued. */
	estimateDate: string;
	/** Currency of the estimate. */
	currency:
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
		| 'BYR'
		| 'BZD'
		| 'CAD'
		| 'CDF'
		| 'CHF'
		| 'CLP'
		| 'CNY'
		| 'COP'
		| 'CRC'
		| 'CUP'
		| 'CVE'
		| 'CZK'
		| 'DJF'
		| 'DKK'
		| 'DOP'
		| 'DZD'
		| 'EEK'
		| 'EGP'
		| 'ERN'
		| 'ETB'
		| 'EUR'
		| 'FJD'
		| 'FKP'
		| 'GBP'
		| 'GEL'
		| 'GHS'
		| 'GIP'
		| 'GMD'
		| 'GNF'
		| 'GTQ'
		| 'GWP'
		| 'GYD'
		| 'HKD'
		| 'HNL'
		| 'HRK'
		| 'HTG'
		| 'HUF'
		| 'IDR'
		| 'ILS'
		| 'INR'
		| 'IQD'
		| 'IRR'
		| 'ISK'
		| 'JMD'
		| 'JOD'
		| 'JPY'
		| 'KES'
		| 'KGS'
		| 'KHR'
		| 'KMF'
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
		| 'SOS'
		| 'SRD'
		| 'SSP'
		| 'STD'
		| 'SVC'
		| 'SYP'
		| 'SZL'
		| 'THB'
		| 'TJS'
		| 'TMM'
		| 'TND'
		| 'TOP'
		| 'TRY'
		| 'TTD'
		| 'TWD'
		| 'TZS'
		| 'UAH'
		| 'UGX'
		| 'USD'
		| 'UYU'
		| 'UZS'
		| 'VEF'
		| 'VND'
		| 'VUV'
		| 'WST'
		| 'XAF'
		| 'XCD'
		| 'XOF'
		| 'XPF'
		| 'YER'
		| 'ZAR'
		| 'ZMK'
		| 'ZMW'
		| 'ZWD';
	/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
	exchangeRate: string | number;
	/** Date when payment is due. */
	dueDate: string;
	/** The line items (product, unit and price) that make up the estimated sale. If provided, it would replace all items with given ones. */
	items?: Array<WaveEstimateCreateItemInputInput> | null;
	/** Estimate memo (notes) text. */
	memo?: string | null;
	/** Estimate footer text. */
	footer?: string | null;
	/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by american express payment. */
	disableAmexPayments?: boolean | null;
	/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
	disableCreditCardPayments?: boolean | null;
	/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
	disableBankPayments?: boolean | null;
	/** The label for the 'Item' column in the listing of line items on the estimate. */
	itemTitle?: string | null;
	/** The label for the 'Unit' column in the listing of line items on the estimate. */
	unitTitle?: string | null;
	/** The label for the 'Price' column in the listing of line items on the estimate. */
	priceTitle?: string | null;
	/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
	amountTitle?: string | null;
	/** Indicates whether item's product name in item column is hidden in the line items listing. */
	hideName?: boolean | null;
	/** Indicates whether item's description in item column is hidden in the line items listing. */
	hideDescription?: boolean | null;
	/** Indicates whether item's unit is hidden in the line items listing. */
	hideUnit?: boolean | null;
	/** Indicates whether item's price is hidden in the line items listing. */
	hidePrice?: boolean | null;
	/** Indicates whether item's amount is hidden in the line items listing. */
	hideAmount?: boolean | null;
	/** Purchase order or sales order number for the estimate. */
	poNumber?: string | null;
	/** Unique number assigned to the estimate. */
	estimateNumber?: string | null;
	/** The discounts applied to the estimate (currently limited to max 1). */
	discounts?: Array<WaveEstimateCreateDiscountInputInput> | null;
	/** List of attachment ids to be associated with the estimate. */
	attachmentIds?: Array<string> | null;
	/** Indicates whether the customer is required to accept the terms of service. */
	requireTermsOfServiceAgreement?: boolean | null;
	/** Indicates whether the deposits can be accepted on the estimate */
	depositStatus?: 'DISABLED' | 'ENABLED_MANDATORY' | 'ENABLED_OPTIONAL' | null;
	/** Indicates the value of the deposit either amount in cents or percentage */
	depositValue?: (string | number) | null;
	/** Indicates the unit of the deposit value */
	depositUnit?: 'AMOUNT' | 'PERCENTAGE' | null;
	/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
	dontCarryOverNotesToInvoice?: boolean | null;
};

export type WaveEstimatePaymentDeleteInputInput = {
	/** The unique identifier for the estimate payment. */
	id: string;
};

export type WaveEstimateResetAcceptanceInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
};

export type WaveEstimateSendAcceptanceCustomerEmailInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
};

export type WaveEstimateSendInputInput = {
	/** The unique identifier for the estimate. */
	estimateId: string;
	/** Email addresses to receive an email. */
	to: Array<string>;
	/** Subject line of the email. */
	subject?: string | null;
	/** Message body of the email. */
	message?: string | null;
	/** Include a PDF of the estimate as an attachment. */
	attachPDF: boolean;
	/** Email address from */
	fromAddress?: string | null;
	/** Carbon copy email. */
	ccMyself?: boolean | null;
	/** Hide grand total in the email. */
	hideGrandTotal?: boolean | null;
	/** Whether attachments should be included in the email. Defaults to false. */
	includeAttachments?: boolean | null;
};

export type WaveInvoiceApproveInputInput = {
	/** The unique identifier for the invoice. */
	invoiceId: string;
};

export type WaveInvoiceCloneInputInput = {
	/** The unique identifier for the invoice. */
	invoiceId: string;
};

export type WaveInvoiceCreateInputInput = {
	/** The unique identifier for the business. */
	businessId: string;
	/** The customer identifier to associate with invoice. */
	customerId: string;
	/** Status of the Invoice. */
	status?: 'DRAFT' | 'SAVED' | null;
	/** Currency of the invoice. If not provided, will use the business's default currency. */
	currency?:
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
		| 'BYR'
		| 'BZD'
		| 'CAD'
		| 'CDF'
		| 'CHF'
		| 'CLP'
		| 'CNY'
		| 'COP'
		| 'CRC'
		| 'CUP'
		| 'CVE'
		| 'CZK'
		| 'DJF'
		| 'DKK'
		| 'DOP'
		| 'DZD'
		| 'EEK'
		| 'EGP'
		| 'ERN'
		| 'ETB'
		| 'EUR'
		| 'FJD'
		| 'FKP'
		| 'GBP'
		| 'GEL'
		| 'GHS'
		| 'GIP'
		| 'GMD'
		| 'GNF'
		| 'GTQ'
		| 'GWP'
		| 'GYD'
		| 'HKD'
		| 'HNL'
		| 'HRK'
		| 'HTG'
		| 'HUF'
		| 'IDR'
		| 'ILS'
		| 'INR'
		| 'IQD'
		| 'IRR'
		| 'ISK'
		| 'JMD'
		| 'JOD'
		| 'JPY'
		| 'KES'
		| 'KGS'
		| 'KHR'
		| 'KMF'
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
		| 'SOS'
		| 'SRD'
		| 'SSP'
		| 'STD'
		| 'SVC'
		| 'SYP'
		| 'SZL'
		| 'THB'
		| 'TJS'
		| 'TMM'
		| 'TND'
		| 'TOP'
		| 'TRY'
		| 'TTD'
		| 'TWD'
		| 'TZS'
		| 'UAH'
		| 'UGX'
		| 'USD'
		| 'UYU'
		| 'UZS'
		| 'VEF'
		| 'VND'
		| 'VUV'
		| 'WST'
		| 'XAF'
		| 'XCD'
		| 'XOF'
		| 'XPF'
		| 'YER'
		| 'ZAR'
		| 'ZMK'
		| 'ZMW'
		| 'ZWD'
		| null;
	/** Invoice title at the top of the document. If not provided, will use the business's default invoice title. */
	title?: string | null;
	/** Invoice subheading text. If not provided, will use the business's default invoice subheading. */
	subhead?: string | null;
	/** Unique number assigned to the invoice. If not provided, will find the current largest invoice number and add 1. */
	invoiceNumber?: string | null;
	/** Purchase order or sales order number for the invoice. */
	poNumber?: string | null;
	/** Date when invoice is issued. If not provided, will use today's date. */
	invoiceDate?: string | null;
	/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
	exchangeRate?: (string | number) | null;
	/** Date when payment is due. If not provided, will apply the business's default invoice payment terms to `invoiceDate` value. */
	dueDate?: string | null;
	/** The line items (product, unit and price) that make up the invoiced sale. */
	items?: Array<WaveInvoiceCreateItemInputInput> | null;
	/** The discounts applied to the invoice (currently limited to max 1). */
	discounts?: Array<WaveInvoiceDiscountInputInput> | null;
	/** Invoice memo (notes) text. If not provided, will use the business's default invoice memo. */
	memo?: string | null;
	/** Invoice footer text. If not provided, will use the business's default invoice footer. */
	footer?: string | null;
	/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by american express payment. If not provided, will use the business's default invoice settings american express payment state. */
	disableAmexPayments?: boolean | null;
	/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. If not provided, will use the business's default invoice credit card payment state. */
	disableCreditCardPayments?: boolean | null;
	/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. If not provided, will use the business's default invoice bank payment state. */
	disableBankPayments?: boolean | null;
	/** The label for the 'Item' column in the listing of line items on the invoice. If not provided, will use the business's default invoice column item title. */
	itemTitle?: string | null;
	/** The label for the 'Unit' column in the listing of line items on the invoice. If not provided, will use the business's default invoice column unit title. */
	unitTitle?: string | null;
	/** The label for the 'Price' column in the listing of line items on the invoice. If not provided, will use the business's default invoice column price title. */
	priceTitle?: string | null;
	/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. If not provided, will use the business's default invoice column amount title. */
	amountTitle?: string | null;
	/** Indicates whether item's product name in item column is hidden in the line items listing. If not provided, will use the business's default invoice item name visibility. */
	hideName?: boolean | null;
	/** Indicates whether item's description in item column is hidden in the line items listing. If not provided, will use the business's default invoice item description visibility. */
	hideDescription?: boolean | null;
	/** Indicates whether item's unit is hidden in the line items listing. If not provided, will use the business's default invoice item unit visibility. */
	hideUnit?: boolean | null;
	/** Indicates whether item's price is hidden in the line items listing. If not provided, will use the business's default invoice item price visibility. */
	hidePrice?: boolean | null;
	/** Indicates whether item's amount is hidden in the line items listing. If not provided, will use the business's default invoice item amount visibility. */
	hideAmount?: boolean | null;
	/** Indicates whether the customer is required to accept the terms of service. */
	requireTermsOfServiceAgreement?: boolean | null;
};

export type WaveInvoiceCreateItemInputInput = {
	/** Associated product. */
	productId: string;
	/** Override product's description. */
	description?: string | null;
	/** Number of units (rounded to nearest 8 decimal places with ties going away from zero). */
	quantity?: (string | number) | null;
	/** Override product's unitPrice. Price per unit in the major currency unit (rounded to nearest 8 decimal places with ties going away from zero). */
	unitPrice?: (string | number) | null;
	/** Taxes. To have the product's default sales taxes applied, provide `undefined` as the value. */
	taxes?: Array<WaveInvoiceCreateItemTaxInputInput> | null;
};

export type WaveInvoiceCreateItemTaxInputInput = {
	/** Sales tax. */
	salesTaxId: string;
	/** *DEPRECATED - DO NOT USE* Sales Tax Amount is calculated by Wave using your Sales Tax settings. */
	amount?: (string | number) | null;
};

export type WaveInvoiceDeleteInputInput = {
	/** The unique identifier for the invoice. */
	invoiceId: string;
};

export type WaveInvoiceDiscountInputInput = {
	/** Discount amount (for FIXED-type discounts). */
	amount?: (string | number) | null;
	/** Discount name. */
	name?: string | null;
	/** Discount type. */
	discountType: 'FIXED' | 'PERCENTAGE';
	/** Discount percentage (for PERCENTAGE-type discounts). */
	percentage?: (string | number) | null;
};

export type WaveInvoiceMarkSentInputInput = {
	/** The unique identifier for the invoice. */
	invoiceId: string;
	/** How the invoice was sent. */
	sendMethod:
		| 'EXPORT_PDF'
		| 'GMAIL'
		| 'MARKED_SENT'
		| 'NOT_SENT'
		| 'OUTLOOK'
		| 'SHARED_LINK'
		| 'SKIPPED'
		| 'WAVE'
		| 'YAHOO';
	/** When the invoice was sent. */
	sentAt?: string | null;
};

export type WaveInvoicePatchInputInput = {
	/** Unique identifier for the invoice. */
	id: string;
	/** The customer identifier to associate with invoice. */
	customerId?: string | null;
	/** Status of the Invoice. */
	status?: 'DRAFT' | 'SAVED' | null;
	/** Invoice title at the top of the document. */
	title?: string | null;
	/** Invoice subheading text. */
	subhead?: string | null;
	/** Date when invoice is issued. */
	invoiceDate?: string | null;
	/** Currency of the invoice. */
	currency?:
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
		| 'BYR'
		| 'BZD'
		| 'CAD'
		| 'CDF'
		| 'CHF'
		| 'CLP'
		| 'CNY'
		| 'COP'
		| 'CRC'
		| 'CUP'
		| 'CVE'
		| 'CZK'
		| 'DJF'
		| 'DKK'
		| 'DOP'
		| 'DZD'
		| 'EEK'
		| 'EGP'
		| 'ERN'
		| 'ETB'
		| 'EUR'
		| 'FJD'
		| 'FKP'
		| 'GBP'
		| 'GEL'
		| 'GHS'
		| 'GIP'
		| 'GMD'
		| 'GNF'
		| 'GTQ'
		| 'GWP'
		| 'GYD'
		| 'HKD'
		| 'HNL'
		| 'HRK'
		| 'HTG'
		| 'HUF'
		| 'IDR'
		| 'ILS'
		| 'INR'
		| 'IQD'
		| 'IRR'
		| 'ISK'
		| 'JMD'
		| 'JOD'
		| 'JPY'
		| 'KES'
		| 'KGS'
		| 'KHR'
		| 'KMF'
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
		| 'SOS'
		| 'SRD'
		| 'SSP'
		| 'STD'
		| 'SVC'
		| 'SYP'
		| 'SZL'
		| 'THB'
		| 'TJS'
		| 'TMM'
		| 'TND'
		| 'TOP'
		| 'TRY'
		| 'TTD'
		| 'TWD'
		| 'TZS'
		| 'UAH'
		| 'UGX'
		| 'USD'
		| 'UYU'
		| 'UZS'
		| 'VEF'
		| 'VND'
		| 'VUV'
		| 'WST'
		| 'XAF'
		| 'XCD'
		| 'XOF'
		| 'XPF'
		| 'YER'
		| 'ZAR'
		| 'ZMK'
		| 'ZMW'
		| 'ZWD'
		| null;
	/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
	exchangeRate?: (string | number) | null;
	/** Date when payment is due. */
	dueDate?: string | null;
	/** The line items (product, unit and price) that make up the invoiced sale. If provided, it would replace all items with given ones. */
	items?: Array<WaveInvoiceCreateItemInputInput> | null;
	/** Invoice memo (notes) text. */
	memo?: string | null;
	/** Invoice footer text. */
	footer?: string | null;
	/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by american express payment. */
	disableAmexPayments?: boolean | null;
	/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
	disableCreditCardPayments?: boolean | null;
	/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
	disableBankPayments?: boolean | null;
	/** The label for the 'Item' column in the listing of line items on the invoice. */
	itemTitle?: string | null;
	/** The label for the 'Unit' column in the listing of line items on the invoice. */
	unitTitle?: string | null;
	/** The label for the 'Price' column in the listing of line items on the invoice. */
	priceTitle?: string | null;
	/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
	amountTitle?: string | null;
	/** Indicates whether item's product name in item column is hidden in the line items listing. */
	hideName?: boolean | null;
	/** Indicates whether item's description in item column is hidden in the line items listing. */
	hideDescription?: boolean | null;
	/** Indicates whether item's unit is hidden in the line items listing. */
	hideUnit?: boolean | null;
	/** Indicates whether item's price is hidden in the line items listing. */
	hidePrice?: boolean | null;
	/** Indicates whether item's amount is hidden in the line items listing. */
	hideAmount?: boolean | null;
	/** Purchase order or sales order number for the invoice. */
	poNumber?: string | null;
	/** Unique number assigned to the invoice. */
	invoiceNumber?: string | null;
	/** The discounts applied to the invoice (currently limited to max 1). */
	discounts?: Array<WaveInvoiceDiscountInputInput> | null;
	/** Indicates whether the customer is required to accept the terms of service. */
	requireTermsOfServiceAgreement?: boolean | null;
};

export type WaveInvoicePaymentCreateManualInputInput = {
	/** The unique identifier for the invoice. */
	invoiceId: string;
	/** The unique identifier for the payment account. */
	paymentAccountId: string;
	/** Payment amount. */
	amount: string | number;
	/** Actual payment date. */
	paymentDate: string;
	/** Payment method. */
	paymentMethod:
		| 'BANK_TRANSFER'
		| 'CASH'
		| 'CHEQUE'
		| 'CREDIT_CARD'
		| 'OTHER'
		| 'PAYPAL'
		| 'UNSPECIFIED';
	/** Exchange rate to payment account's currency from the invoice's currency. Only used if the invoice and payment accounts are in different currencies. */
	exchangeRate: string | number;
	/** Notes. */
	memo?: string | null;
};

export type WaveInvoicePaymentDeleteInputInput = {
	/** The unique identifier for the invoice payment. */
	id: string;
};

export type WaveInvoicePaymentPatchInputInput = {
	/** The unique identifier for the invoice payment. */
	id: string;
	/** The unique identifier for the payment account. */
	paymentAccountId?: string | null;
	/** Payment amount. */
	amount?: (string | number) | null;
	/** Actual payment date. */
	paymentDate?: string | null;
	/** Payment method. */
	paymentMethod?:
		| 'BANK_TRANSFER'
		| 'CASH'
		| 'CHEQUE'
		| 'CREDIT_CARD'
		| 'OTHER'
		| 'PAYPAL'
		| 'UNSPECIFIED'
		| null;
	/** Exchange rate to payment account's currency from the invoice's currency. Only used if the invoice and payment accounts are in different currencies. */
	exchangeRate?: (string | number) | null;
	/** Notes. */
	memo?: string | null;
};

export type WaveInvoicePaymentReceiptSendInputInput = {
	/** The unique identifier for the invoice. */
	invoiceId: string;
	/** The unique identifier for the invoice payment. */
	invoicePaymentId: string;
	/** Email addresses to receive an email. */
	to: Array<string>;
	/** Message body of the email. */
	message?: string | null;
	/** Subject of the email. */
	subject?: string | null;
	/** Include a PDF of the invoice as an attachment. */
	attachPdf?: boolean | null;
	/** Email addresses to receive an email. */
	ccMyself?: boolean | null;
	/** The address the email is from. */
	fromAddress?: string | null;
};

export type WaveInvoiceSendInputInput = {
	/** The unique identifier for the invoice. */
	invoiceId: string;
	/** Email addresses to receive an email. */
	to: Array<string>;
	/** Subject line of the email. */
	subject?: string | null;
	/** Message body of the email. */
	message?: string | null;
	/** Include a PDF of the invoice as an attachment. */
	attachPDF: boolean;
	/** Email address from */
	fromAddress?: string | null;
	/** Carbon copy email. */
	ccMyself?: boolean | null;
};

export type WaveMoneyTransactionCreateAnchorInputInput = {
	/** ID of the anchor account. */
	accountId: string;
	/** Amount of the transaction (unsigned). */
	amount: string | number;
	/** Direction of a transaction */
	direction: 'DEPOSIT' | 'WITHDRAWAL';
};

export type WaveMoneyTransactionCreateInputInput = {
	/** The unique identifier for the business. */
	businessId: string;
	/** ID of the transaction in an external system. If you don't have one, generate a UUID and provide it. */
	externalId: string;
	/** Date of the transaction. */
	date: string;
	/** Description for the transaction. */
	description: string;
	/** Extra notes about the transaction. */
	notes?: string | null;
	/** Anchor item. */
	anchor: WaveMoneyTransactionCreateAnchorInputInput;
	/** Line items. */
	lineItems: Array<WaveMoneyTransactionCreateLineItemInputInput>;
};

export type WaveMoneyTransactionCreateLineItemInputInput = {
	/** ID of the account associated with the line item. */
	accountId: string;
	/** Amount of the line item (unsigned). */
	amount: string | number;
	/** How the account should change in relation to the amount. */
	balance: 'CREDIT' | 'DEBIT' | 'DECREASE' | 'INCREASE';
	/** ID of the customer associated with the line item. */
	customerId?: string | null;
	/** Optional description for line item. */
	description?: string | null;
	/** Taxes applied to the line item. */
	taxes?: Array<WaveMoneyTransactionCreateSalesTaxInputInput> | null;
};

export type WaveMoneyTransactionCreateSalesTaxInputInput = {
	/** ID of the sales tax. */
	salesTaxId: string;
	/** Override the amount of the tax (unsigned). */
	amount: string | number;
};

export type WaveMoneyTransactionDetailsInput = {
	/** ID of the transaction in an external system. If you don't have one, generate a UUID and provide it. */
	externalId: string;
	/** Date of the transaction. */
	date: string;
	/** Description for the transaction. */
	description: string;
	/** Extra notes about the transaction. */
	notes?: string | null;
	/** Anchor item. */
	anchor: WaveMoneyTransactionCreateAnchorInputInput;
	/** Line items. */
	lineItems: Array<WaveMoneyTransactionCreateLineItemInputInput>;
};

export type WaveMoneyTransactionsCreateInputInput = {
	/** The unique identifier for the business. */
	businessId: string;
	/** Array of transactions to create. */
	transactions: Array<WaveMoneyTransactionDetailsInput>;
};

export type WaveProductArchiveInputInput = {
	/** The unique identifier for the product. */
	id: string;
};

export type WaveProductCreateInputInput = {
	/** The unique identifier for the business. */
	businessId: string;
	/** Name of the product. */
	name: string;
	/** Price per unit in the major currency unit (rounded to nearest 5 decimal places with ties going away from zero). */
	unitPrice: string | number;
	/** Product description. */
	description?: string | null;
	/** Default sales taxes to apply on product. */
	defaultSalesTaxIds?: Array<string> | null;
	/** Income account to associate with this product. Account must be one of subtypes: `INCOME`, `DISCOUNTS`, `OTHER_INCOME`. */
	incomeAccountId?: string | null;
	/** Expense account to associate with this product. Account must be one of subtypes: `EXPENSE`, `COST_OF_GOODS_SOLD`, `PAYMENT_PROCESSING_FEES`, `PAYROLL_EXPENSES`. */
	expenseAccountId?: string | null;
};

export type WaveProductPatchInputInput = {
	/** The unique identifier for the product. */
	id: string;
	/** Name of the product. */
	name?: string | null;
	/** Description of the product. */
	description?: string | null;
	/** Price per unit in the major currency unit (rounded to nearest 5 decimal places with ties going away from zero). */
	unitPrice?: (string | number) | null;
	/** Default sales taxes to apply on product. */
	defaultSalesTaxIds?: Array<string> | null;
	/** Income account to associate with this product. Account must be one of subtypes: `INCOME`, `DISCOUNTS`, `OTHER_INCOME`. */
	incomeAccountId?: string | null;
	/** Expense account to associate with this product. Account must be one of subtypes: `EXPENSE`, `COST_OF_GOODS_SOLD`, `PAYMENT_PROCESSING_FEES`, `PAYROLL_EXPENSES`. */
	expenseAccountId?: string | null;
};

export type WaveSalesTaxArchiveInputInput = {
	/** The unique identifier for the sales tax. */
	id: string;
};

export type WaveSalesTaxCreateInputInput = {
	/** The unique identifier for the business. */
	businessId: string;
	/** Name of the tax. */
	name: string;
	/** An short form or code representing the sales tax. Max 10 characters, and MUST BE UNIQUE within business. */
	abbreviation: string;
	/** The current rate, as a decimal (e.g. 0.15 represents 15%; rounded to nearest 6 decimal places with ties going away from zero). */
	rate: string | number;
	/** User defined description for the sales tax. */
	description?: string | null;
	/** The tax's issued identification number from a taxing authority. */
	taxNumber?: string | null;
	/** Display tax number beside the tax name on an invoice. */
	showTaxNumberOnInvoices?: boolean | null;
	/** Is a compound tax, or stacked tax. This tax is calculated on top of the subtotal and other tax amounts. */
	isCompound?: boolean | null;
	/** Is a recoverable tax. It is recoverable if you can deduct the tax that you as a business paid from the tax that you have collected. */
	isRecoverable?: boolean | null;
};

export type WaveSalesTaxPatchInputInput = {
	/** The unique identifier for the sales tax. */
	id: string;
	/** Name of the tax. */
	name?: string | null;
	/** An short form or code representing the sales tax */
	abbreviation?: string | null;
	/** User defined description for the sales tax. */
	description?: string | null;
	/** The tax's issued identification number from a taxing authority. */
	taxNumber?: string | null;
	/** Display tax number beside the tax name on an invoice. */
	showTaxNumberOnInvoices?: boolean | null;
	/** Tax rate information. */
	rates?: Array<WaveSalesTaxRateInputInput> | null;
};

export type WaveSalesTaxRateInputInput = {
	/** Date from which the sales tax rate applies. */
	effective: string;
	/** Tax rate applying from the effective date as a decimal (e.g. 0.15 represents 15%). */
	rate: string | number;
};

export type WaveOperationInputs = {
	'accounts.archive': {
		input: WaveAccountArchiveInputInput;
	};
	'accounts.create': {
		input: WaveAccountCreateInputInput;
	};
	'accounts.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** ID of account. */
		id: string;
	};
	'accounts.list': {
		/** The business that owns this resource. */
		businessId: string;
		/** 1-based page number to retrieve. */
		page?: number | null;
		/** Limit on how many items each page should return. */
		pageSize?: number | null;
		/** Find accounts matching one of these subtypes. */
		subtypes?: Array<
			| 'CASH_AND_BANK'
			| 'COST_OF_GOODS_SOLD'
			| 'CREDIT_CARD'
			| 'CUSTOMER_PREPAYMENTS_AND_CREDITS'
			| 'DEPRECIATION_AND_AMORTIZATION'
			| 'DISCOUNTS'
			| 'DUE_FOR_PAYROLL'
			| 'DUE_TO_YOU_AND_OTHER_OWNERS'
			| 'EXPENSE'
			| 'GAIN_ON_FOREIGN_EXCHANGE'
			| 'INCOME'
			| 'INVENTORY'
			| 'LOANS'
			| 'LOSS_ON_FOREIGN_EXCHANGE'
			| 'MONEY_IN_TRANSIT'
			| 'NON_RETAINED_EARNINGS'
			| 'OTHER_CURRENT_ASSETS'
			| 'OTHER_CURRENT_LIABILITY'
			| 'OTHER_INCOME'
			| 'OTHER_LONG_TERM_ASSETS'
			| 'OTHER_LONG_TERM_LIABILITY'
			| 'PAYABLE'
			| 'PAYABLE_BILLS'
			| 'PAYABLE_OTHER'
			| 'PAYMENT_PROCESSING_FEES'
			| 'PAYROLL_EXPENSES'
			| 'PROPERTY_PLANT_EQUIPMENT'
			| 'RECEIVABLE'
			| 'RECEIVABLE_INVOICES'
			| 'RECEIVABLE_OTHER'
			| 'RETAINED_EARNINGS'
			| 'SALES_TAX'
			| 'SYSTEM_CUSTOMER_CREDITS'
			| 'TRANSFERS'
			| 'UNCATEGORIZED_EXPENSE'
			| 'UNCATEGORIZED_INCOME'
			| 'UNKNOWN_ACCOUNT'
			| 'VENDOR_PREPAYMENTS_AND_CREDITS'
		> | null;
		/** Excludes accounts matching one of these subtypes. */
		excludedSubtypes?: Array<
			| 'CASH_AND_BANK'
			| 'COST_OF_GOODS_SOLD'
			| 'CREDIT_CARD'
			| 'CUSTOMER_PREPAYMENTS_AND_CREDITS'
			| 'DEPRECIATION_AND_AMORTIZATION'
			| 'DISCOUNTS'
			| 'DUE_FOR_PAYROLL'
			| 'DUE_TO_YOU_AND_OTHER_OWNERS'
			| 'EXPENSE'
			| 'GAIN_ON_FOREIGN_EXCHANGE'
			| 'INCOME'
			| 'INVENTORY'
			| 'LOANS'
			| 'LOSS_ON_FOREIGN_EXCHANGE'
			| 'MONEY_IN_TRANSIT'
			| 'NON_RETAINED_EARNINGS'
			| 'OTHER_CURRENT_ASSETS'
			| 'OTHER_CURRENT_LIABILITY'
			| 'OTHER_INCOME'
			| 'OTHER_LONG_TERM_ASSETS'
			| 'OTHER_LONG_TERM_LIABILITY'
			| 'PAYABLE'
			| 'PAYABLE_BILLS'
			| 'PAYABLE_OTHER'
			| 'PAYMENT_PROCESSING_FEES'
			| 'PAYROLL_EXPENSES'
			| 'PROPERTY_PLANT_EQUIPMENT'
			| 'RECEIVABLE'
			| 'RECEIVABLE_INVOICES'
			| 'RECEIVABLE_OTHER'
			| 'RETAINED_EARNINGS'
			| 'SALES_TAX'
			| 'SYSTEM_CUSTOMER_CREDITS'
			| 'TRANSFERS'
			| 'UNCATEGORIZED_EXPENSE'
			| 'UNCATEGORIZED_INCOME'
			| 'UNKNOWN_ACCOUNT'
			| 'VENDOR_PREPAYMENTS_AND_CREDITS'
		> | null;
		/** Find accounts matching one of these types. */
		types?: Array<
			'ASSET' | 'EQUITY' | 'EXPENSE' | 'INCOME' | 'LIABILITY'
		> | null;
		/** Find accounts matching isArchived. Use null to not filter. */
		isArchived?: boolean | null;
	};
	'accounts.listSubtypes': Record<string, never>;
	'accounts.listTypes': Record<string, never>;
	'accounts.update': {
		input: WaveAccountPatchInputInput;
	};
	'applications.getCurrent': Record<string, never>;
	'businesses.get': {
		/** ID of business. - If defined, it will fetch that business. - If not defined and the access token is restricted to a single business, it will fetch that business. - If not defined and the access token can access multiple businesses, it will fetch the user's default business. To set a default… */
		id?: string | null;
	};
	'businesses.list': {
		/** 1-based page number to retrieve. */
		page?: number | null;
		/** Limit on how many items each page should return. */
		pageSize?: number | null;
		/** Filter by archived status. If not provided, excludes archived businesses by default. */
		isArchived?: boolean | null;
	};
	'countries.get': {
		/** Code of country. */
		code:
			| 'AD'
			| 'AE'
			| 'AF'
			| 'AG'
			| 'AI'
			| 'AL'
			| 'AM'
			| 'AO'
			| 'AQ'
			| 'AR'
			| 'AS'
			| 'AT'
			| 'AU'
			| 'AW'
			| 'AX'
			| 'AZ'
			| 'BA'
			| 'BB'
			| 'BD'
			| 'BE'
			| 'BF'
			| 'BG'
			| 'BH'
			| 'BI'
			| 'BJ'
			| 'BL'
			| 'BM'
			| 'BN'
			| 'BO'
			| 'BQ'
			| 'BR'
			| 'BS'
			| 'BT'
			| 'BV'
			| 'BW'
			| 'BY'
			| 'BZ'
			| 'CA'
			| 'CC'
			| 'CD'
			| 'CF'
			| 'CG'
			| 'CH'
			| 'CI'
			| 'CK'
			| 'CL'
			| 'CM'
			| 'CN'
			| 'CO'
			| 'CR'
			| 'CU'
			| 'CV'
			| 'CW'
			| 'CX'
			| 'CY'
			| 'CZ'
			| 'DE'
			| 'DJ'
			| 'DK'
			| 'DM'
			| 'DO'
			| 'DZ'
			| 'EC'
			| 'EE'
			| 'EG'
			| 'EH'
			| 'ER'
			| 'ES'
			| 'ET'
			| 'FI'
			| 'FJ'
			| 'FK'
			| 'FM'
			| 'FO'
			| 'FR'
			| 'GA'
			| 'GB'
			| 'GD'
			| 'GE'
			| 'GF'
			| 'GG'
			| 'GH'
			| 'GI'
			| 'GL'
			| 'GM'
			| 'GN'
			| 'GP'
			| 'GQ'
			| 'GR'
			| 'GS'
			| 'GT'
			| 'GU'
			| 'GW'
			| 'GY'
			| 'HK'
			| 'HM'
			| 'HN'
			| 'HR'
			| 'HT'
			| 'HU'
			| 'ID'
			| 'IE'
			| 'IL'
			| 'IM'
			| 'IN'
			| 'IO'
			| 'IQ'
			| 'IR'
			| 'IS'
			| 'IT'
			| 'JE'
			| 'JM'
			| 'JO'
			| 'JP'
			| 'KE'
			| 'KG'
			| 'KH'
			| 'KI'
			| 'KM'
			| 'KN'
			| 'KP'
			| 'KR'
			| 'KW'
			| 'KY'
			| 'KZ'
			| 'LA'
			| 'LB'
			| 'LC'
			| 'LI'
			| 'LK'
			| 'LR'
			| 'LS'
			| 'LT'
			| 'LU'
			| 'LV'
			| 'LY'
			| 'MA'
			| 'MC'
			| 'MD'
			| 'ME'
			| 'MF'
			| 'MG'
			| 'MH'
			| 'MK'
			| 'ML'
			| 'MM'
			| 'MN'
			| 'MO'
			| 'MP'
			| 'MQ'
			| 'MR'
			| 'MS'
			| 'MT'
			| 'MU'
			| 'MV'
			| 'MW'
			| 'MX'
			| 'MY'
			| 'MZ'
			| 'NA'
			| 'NC'
			| 'NE'
			| 'NF'
			| 'NG'
			| 'NI'
			| 'NL'
			| 'NO'
			| 'NP'
			| 'NR'
			| 'NU'
			| 'NZ'
			| 'OM'
			| 'PA'
			| 'PE'
			| 'PF'
			| 'PG'
			| 'PH'
			| 'PK'
			| 'PL'
			| 'PM'
			| 'PN'
			| 'PR'
			| 'PS'
			| 'PT'
			| 'PW'
			| 'PY'
			| 'QA'
			| 'RE'
			| 'RO'
			| 'RS'
			| 'RU'
			| 'RW'
			| 'SA'
			| 'SB'
			| 'SC'
			| 'SD'
			| 'SE'
			| 'SG'
			| 'SH'
			| 'SI'
			| 'SJ'
			| 'SK'
			| 'SL'
			| 'SM'
			| 'SN'
			| 'SO'
			| 'SR'
			| 'SS'
			| 'ST'
			| 'SV'
			| 'SX'
			| 'SY'
			| 'SZ'
			| 'TC'
			| 'TD'
			| 'TF'
			| 'TG'
			| 'TH'
			| 'TJ'
			| 'TK'
			| 'TL'
			| 'TM'
			| 'TN'
			| 'TO'
			| 'TR'
			| 'TT'
			| 'TV'
			| 'TW'
			| 'TZ'
			| 'UA'
			| 'UG'
			| 'UM'
			| 'US'
			| 'UY'
			| 'UZ'
			| 'VA'
			| 'VC'
			| 'VE'
			| 'VG'
			| 'VI'
			| 'VN'
			| 'VU'
			| 'WF'
			| 'WS'
			| 'YE'
			| 'YT'
			| 'ZA'
			| 'ZM'
			| 'ZW';
	};
	'countries.list': Record<string, never>;
	'currencies.get': {
		/** Code of currency. */
		code:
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
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EEK'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'EUR'
			| 'FJD'
			| 'FKP'
			| 'GBP'
			| 'GEL'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GWP'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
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
			| 'SOS'
			| 'SRD'
			| 'SSP'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMM'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'USD'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWD';
	};
	'currencies.list': Record<string, never>;
	'customers.create': {
		input: WaveCustomerCreateInputInput;
	};
	'customers.delete': {
		input: WaveCustomerDeleteInputInput;
	};
	'customers.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** ID of customer. */
		id: string;
	};
	'customers.list': {
		/** The business that owns this resource. */
		businessId: string;
		/** 1-based page number to retrieve. */
		page?: number | null;
		/** Limit on how many items each page should return. */
		pageSize?: number | null;
		/** Order result by specified options. */
		sort?: Array<
			| 'CREATED_AT_ASC'
			| 'CREATED_AT_DESC'
			| 'MODIFIED_AT_ASC'
			| 'MODIFIED_AT_DESC'
			| 'NAME_ASC'
			| 'NAME_DESC'
		>;
		/** Find customers matching an email address. */
		email?: string | null;
		/** If passed will filter the customers by their archived state */
		isArchived?: boolean | null;
		/** Find customers that were modified after this date. */
		modifiedAtAfter?: string | null;
		/** Find customers that were modified before this date. */
		modifiedAtBefore?: string | null;
	};
	'customers.update': {
		input: WaveCustomerPatchInputInput;
	};
	'estimatePayments.delete': {
		input: WaveEstimatePaymentDeleteInputInput;
	};
	'estimatePayments.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** ID of estimate payment */
		id: string;
	};
	'estimatePayments.record': {
		input: WaveEstimateDepositPaymentCreateManualInputInput;
	};
	'estimatePayments.sendReceipt': {
		input: WaveEstimateDepositPaymentReceiptSendInputInput;
	};
	'estimatePayments.update': {
		input: WaveEstimateDepositPaymentUpdateManualInputInput;
	};
	'estimates.approve': {
		input: WaveEstimateApproveInputInput;
	};
	'estimates.clone': {
		input: WaveEstimateCloneInputInput;
	};
	'estimates.convertToInvoice': {
		input: WaveConvertEstimateToInvoiceInputInput;
	};
	'estimates.create': {
		input: WaveEstimateCreateInputInput;
	};
	'estimates.delete': {
		input: WaveEstimateDeleteInputInput;
	};
	'estimates.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** ID of estimate. */
		id: string;
		/** Embed attachments. */
		embedAttachments?: boolean | null;
		embedHistory?: boolean | null;
		embedDepositPayments?: boolean | null;
	};
	'estimates.list': {
		/** The business that owns this resource. */
		businessId: string;
		/** 1-based page number to retrieve. */
		page?: number | null;
		/** Limit on how many items each page should return. */
		pageSize?: number | null;
		/** Order result by specified option. */
		sort?:
			| 'AMOUNT_DUE_ASC'
			| 'AMOUNT_DUE_DESC'
			| 'AMOUNT_PAID_ASC'
			| 'AMOUNT_PAID_DESC'
			| 'CREATED_AT_ASC'
			| 'CREATED_AT_DESC'
			| 'CUSTOMER_NAME_ASC'
			| 'CUSTOMER_NAME_DESC'
			| 'DUE_AT_ASC'
			| 'DUE_AT_DESC'
			| 'ESTIMATE_DATE_ASC'
			| 'ESTIMATE_DATE_DESC'
			| 'ESTIMATE_NUMBER_ASC'
			| 'ESTIMATE_NUMBER_DESC'
			| 'MODIFIED_AT_ASC'
			| 'MODIFIED_AT_DESC'
			| 'STATUS_ASC'
			| 'STATUS_DESC'
			| 'TOTAL_ASC'
			| 'TOTAL_DESC';
		/** Find estimates by status. */
		status?:
			| 'ACCEPTED'
			| 'ACTIVE'
			| 'APPROVED'
			| 'CONVERTED'
			| 'DRAFT'
			| 'EXPIRED'
			| 'PAID'
			| 'PARTIAL'
			| 'REJECTED'
			| 'SENT'
			| 'UNPAID'
			| 'VIEWED'
			| null;
		/** Find estimates for a customer. */
		customerId?: string | null;
		/** Find estimates in a currency. */
		currency?:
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
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EEK'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'EUR'
			| 'FJD'
			| 'FKP'
			| 'GBP'
			| 'GEL'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GWP'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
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
			| 'SOS'
			| 'SRD'
			| 'SSP'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMM'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'USD'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWD'
			| null;
		/** Find estimates dated on or after this date. */
		estimateDateStart?: string | null;
		/** Find estimates dated before or on this date. */
		estimateDateEnd?: string | null;
		/** Find estimates that were modified after this date. */
		modifiedAtAfter?: string | null;
		/** Find estimates that were modified before this date. */
		modifiedAtBefore?: string | null;
		/** Find estimates with estimate number containing this string. Note that a query for `12` would find estimates with numbers `12`, `112`, `120`, `121`, `122`, etc. */
		estimateNumber?: string | null;
		/** Find estimates that have this exact amount due. */
		amountDue?: (string | number) | null;
	};
	'estimates.markAccepted': {
		input: WaveEstimateMarkAcceptedInputInput;
	};
	'estimates.markSent': {
		input: WaveEstimateMarkSentInputInput;
	};
	'estimates.notifyAcceptance': {
		input: WaveEstimateSendAcceptanceCustomerEmailInputInput;
	};
	'estimates.resetAcceptance': {
		input: WaveEstimateResetAcceptanceInputInput;
	};
	'estimates.send': {
		input: WaveEstimateSendInputInput;
	};
	'estimates.update': {
		input: WaveEstimatePatchInputInput;
	};
	'invoiceEstimateSettings.get': {
		/** The business that owns this resource. */
		businessId: string;
	};
	'invoicePayments.delete': {
		input: WaveInvoicePaymentDeleteInputInput;
	};
	'invoicePayments.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** ID of invoice payment */
		id: string;
	};
	'invoicePayments.record': {
		input: WaveInvoicePaymentCreateManualInputInput;
	};
	'invoicePayments.sendReceipt': {
		input: WaveInvoicePaymentReceiptSendInputInput;
	};
	'invoicePayments.update': {
		input: WaveInvoicePaymentPatchInputInput;
	};
	'invoices.approve': {
		input: WaveInvoiceApproveInputInput;
	};
	'invoices.clone': {
		input: WaveInvoiceCloneInputInput;
	};
	'invoices.create': {
		input: WaveInvoiceCreateInputInput;
	};
	'invoices.delete': {
		input: WaveInvoiceDeleteInputInput;
	};
	'invoices.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** ID of invoice. */
		id: string;
	};
	'invoices.list': {
		/** The business that owns this resource. */
		businessId: string;
		/** 1-based page number to retrieve. */
		page?: number | null;
		/** Limit on how many items each page should return. */
		pageSize?: number | null;
		/** Order result by specified options. */
		sort?: Array<
			| 'AMOUNT_DUE_ASC'
			| 'AMOUNT_DUE_DESC'
			| 'AMOUNT_PAID_ASC'
			| 'AMOUNT_PAID_DESC'
			| 'CREATED_AT_ASC'
			| 'CREATED_AT_DESC'
			| 'CUSTOMER_NAME_ASC'
			| 'CUSTOMER_NAME_DESC'
			| 'DUE_AT_ASC'
			| 'DUE_AT_DESC'
			| 'INVOICE_DATE_ASC'
			| 'INVOICE_DATE_DESC'
			| 'INVOICE_NUMBER_ASC'
			| 'INVOICE_NUMBER_DESC'
			| 'MODIFIED_AT_ASC'
			| 'MODIFIED_AT_DESC'
			| 'STATUS_ASC'
			| 'STATUS_DESC'
			| 'TOTAL_ASC'
			| 'TOTAL_DESC'
		>;
		/** Find invoices by status. */
		status?:
			| 'DRAFT'
			| 'OVERDUE'
			| 'OVERPAID'
			| 'PAID'
			| 'PARTIAL'
			| 'SAVED'
			| 'SENT'
			| 'UNPAID'
			| 'VIEWED'
			| null;
		/** Find invoices for a customer. */
		customerId?: string | null;
		/** Find invoices in a currency. */
		currency?:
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
			| 'BYR'
			| 'BZD'
			| 'CAD'
			| 'CDF'
			| 'CHF'
			| 'CLP'
			| 'CNY'
			| 'COP'
			| 'CRC'
			| 'CUP'
			| 'CVE'
			| 'CZK'
			| 'DJF'
			| 'DKK'
			| 'DOP'
			| 'DZD'
			| 'EEK'
			| 'EGP'
			| 'ERN'
			| 'ETB'
			| 'EUR'
			| 'FJD'
			| 'FKP'
			| 'GBP'
			| 'GEL'
			| 'GHS'
			| 'GIP'
			| 'GMD'
			| 'GNF'
			| 'GTQ'
			| 'GWP'
			| 'GYD'
			| 'HKD'
			| 'HNL'
			| 'HRK'
			| 'HTG'
			| 'HUF'
			| 'IDR'
			| 'ILS'
			| 'INR'
			| 'IQD'
			| 'IRR'
			| 'ISK'
			| 'JMD'
			| 'JOD'
			| 'JPY'
			| 'KES'
			| 'KGS'
			| 'KHR'
			| 'KMF'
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
			| 'SOS'
			| 'SRD'
			| 'SSP'
			| 'STD'
			| 'SVC'
			| 'SYP'
			| 'SZL'
			| 'THB'
			| 'TJS'
			| 'TMM'
			| 'TND'
			| 'TOP'
			| 'TRY'
			| 'TTD'
			| 'TWD'
			| 'TZS'
			| 'UAH'
			| 'UGX'
			| 'USD'
			| 'UYU'
			| 'UZS'
			| 'VEF'
			| 'VND'
			| 'VUV'
			| 'WST'
			| 'XAF'
			| 'XCD'
			| 'XOF'
			| 'XPF'
			| 'YER'
			| 'ZAR'
			| 'ZMK'
			| 'ZMW'
			| 'ZWD'
			| null;
		/** Find invoices that were created from a particular source. */
		sourceId?: string | null;
		/** Find invoices dated on or after this date. */
		invoiceDateStart?: string | null;
		/** Find invoices dated before or on this date. */
		invoiceDateEnd?: string | null;
		/** Find invoices that were modified after this date. */
		modifiedAtAfter?: string | null;
		/** Find invoices that were modified before this date. */
		modifiedAtBefore?: string | null;
		/** Find invoices with invoice number containing this string. Note that a query for `12` would find invoices with numbers `12`, `112`, `120`, `121`, `122`, etc. */
		invoiceNumber?: string | null;
		/** Find invoices that have this exact amount due. */
		amountDue?: (string | number) | null;
	};
	'invoices.markSent': {
		input: WaveInvoiceMarkSentInputInput;
	};
	'invoices.send': {
		input: WaveInvoiceSendInputInput;
	};
	'invoices.update': {
		input: WaveInvoicePatchInputInput;
	};
	'moneyTransactions.create': {
		input: WaveMoneyTransactionCreateInputInput;
	};
	'moneyTransactions.createMany': {
		input: WaveMoneyTransactionsCreateInputInput;
	};
	'products.archive': {
		input: WaveProductArchiveInputInput;
	};
	'products.create': {
		input: WaveProductCreateInputInput;
	};
	'products.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** ID of product. */
		id: string;
	};
	'products.list': {
		/** The business that owns this resource. */
		businessId: string;
		/** 1-based page number to retrieve. */
		page?: number | null;
		/** Limit on how many items each page should return. */
		pageSize?: number | null;
		/** Order result by specified options. */
		sort?: Array<
			| 'CREATED_AT_ASC'
			| 'CREATED_AT_DESC'
			| 'MODIFIED_AT_ASC'
			| 'MODIFIED_AT_DESC'
			| 'NAME_ASC'
			| 'NAME_DESC'
		>;
		/** Find products sold by the business. */
		isSold?: boolean | null;
		/** Find products bought by the business. */
		isBought?: boolean | null;
		/** Find products matching isArchived. Use null to not filter. */
		isArchived?: boolean | null;
		/** Find products that were modified after this date. */
		modifiedAtAfter?: string | null;
		/** Find products that were modified before this date. */
		modifiedAtBefore?: string | null;
	};
	'products.update': {
		input: WaveProductPatchInputInput;
	};
	'provinces.get': {
		/** Code of province. */
		code: string;
	};
	'salesTaxes.archive': {
		input: WaveSalesTaxArchiveInputInput;
	};
	'salesTaxes.create': {
		input: WaveSalesTaxCreateInputInput;
	};
	'salesTaxes.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** ID of sales tax. */
		id: string;
	};
	'salesTaxes.list': {
		/** The business that owns this resource. */
		businessId: string;
		/** Find sales taxes matching isArchived. Use null to not filter. */
		isArchived?: boolean | null;
		/** Find sales taxes that were modified after this date. */
		modifiedAtAfter?: string | null;
		/** Find sales taxes that were modified before this date. */
		modifiedAtBefore?: string | null;
		/** 1-based page number to retrieve. */
		page?: number | null;
		/** Limit on how many items each page should return. */
		pageSize?: number | null;
	};
	'salesTaxes.update': {
		input: WaveSalesTaxPatchInputInput;
	};
	'users.getCurrent': Record<string, never>;
	'vendors.get': {
		/** The business that owns this resource. */
		businessId: string;
		/** Id of vendor */
		id: string;
	};
	'vendors.list': {
		/** The business that owns this resource. */
		businessId: string;
		/** 1-based page number to retrieve. */
		page?: number | null;
		/** Limit on how many items each page should return. */
		pageSize?: number | null;
		/** Find vendors matching an email address. */
		email?: string | null;
		/** Find vendors that were modified after this date. */
		modifiedAtAfter?: string | null;
		/** Find vendors that were modified before this date. */
		modifiedAtBefore?: string | null;
	};
};

export type WaveOperationOutputs = {
	'accounts.archive': {
		/** Indicates whether the account was successfully archived. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'accounts.create': {
		/** Account that was created. */
		account?: {
			/** Unique identifier for the account. */
			id?: string | null;
			/** The classic primary key used internally at Wave. */
			classicId?: string | null;
			/** Name of the account. */
			name?: string | null;
			/** User defined description for the account. */
			description?: string | null;
			/** User defined id for the account. */
			displayId?: string | null;
			/** Currency of the account. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Account type. */
			type?: {
				/** Account type name. */
				name?: string | null;
				/** Normal balance type of the account type */
				normalBalanceType?: string | null;
				/** Account type value. */
				value?: string | null;
			} | null;
			/** The account subtype classification based on type. */
			subtype?: {
				/** Account subtype name. */
				name?: string | null;
				/** Account subtype value. */
				value?: string | null;
				/** Account type for the subtype. */
				type?: {
					/** Account type name. */
					name?: string | null;
					/** Normal balance type of the account type */
					normalBalanceType?: string | null;
					/** Account type value. */
					value?: string | null;
				} | null;
				/** Indicates if accounts of this subtype can be archived. */
				archivable?: boolean | null;
				/** Indicates if accounts of this subtype is system created accounts. */
				systemCreated?: boolean | null;
				/** Account subtype description. */
				description?: string | null;
			} | null;
			/** Credit or Debit. */
			normalBalanceType?: string | null;
			/** Indicates whether the account is hidden from view by default. */
			isArchived?: boolean | null;
			/** Numerically increasing version, each representing a revision of account data. As soon as something modifies an account, its sequence is incremented. */
			sequence?: number | null;
			/** The balance of the account as of the current date. */
			balance?: (string | number) | null;
			/** The balance of the account as of the current date in the business currency. */
			balanceInBusinessCurrency?: (string | number) | null;
		} | null;
		/** Indicates whether the account was successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'accounts.get': {
		/** Unique identifier for the account. */
		id?: string | null;
		/** The classic primary key used internally at Wave. */
		classicId?: string | null;
		/** Name of the account. */
		name?: string | null;
		/** User defined description for the account. */
		description?: string | null;
		/** User defined id for the account. */
		displayId?: string | null;
		/** Currency of the account. */
		currency?: {
			/** Currency code. */
			code?: string | null;
			/** Symbol used to denote that a number is a monetary value. */
			symbol?: string | null;
			/** Plain-language representation. */
			name?: string | null;
			/** Plural version of currency name. */
			plural?: string | null;
			/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
			exponent?: number | null;
		} | null;
		/** Account type. */
		type?: {
			/** Account type name. */
			name?: string | null;
			/** Normal balance type of the account type */
			normalBalanceType?: string | null;
			/** Account type value. */
			value?: string | null;
		} | null;
		/** The account subtype classification based on type. */
		subtype?: {
			/** Account subtype name. */
			name?: string | null;
			/** Account subtype value. */
			value?: string | null;
			/** Account type for the subtype. */
			type?: {
				/** Account type name. */
				name?: string | null;
				/** Normal balance type of the account type */
				normalBalanceType?: string | null;
				/** Account type value. */
				value?: string | null;
			} | null;
			/** Indicates if accounts of this subtype can be archived. */
			archivable?: boolean | null;
			/** Indicates if accounts of this subtype is system created accounts. */
			systemCreated?: boolean | null;
			/** Account subtype description. */
			description?: string | null;
		} | null;
		/** Credit or Debit. */
		normalBalanceType?: string | null;
		/** Indicates whether the account is hidden from view by default. */
		isArchived?: boolean | null;
		/** Numerically increasing version, each representing a revision of account data. As soon as something modifies an account, its sequence is incremented. */
		sequence?: number | null;
		/** The balance of the account as of the current date. */
		balance?: (string | number) | null;
		/** The balance of the account as of the current date in the business currency. */
		balanceInBusinessCurrency?: (string | number) | null;
	};
	'accounts.list': {
		/** List of accounts from the Chart of Accounts. */
		edges?: Array<{
			/** An account from the Chart of Accounts. */
			node?: {
				/** Unique identifier for the account. */
				id?: string | null;
				/** The classic primary key used internally at Wave. */
				classicId?: string | null;
				/** Name of the account. */
				name?: string | null;
				/** User defined description for the account. */
				description?: string | null;
				/** User defined id for the account. */
				displayId?: string | null;
				/** Currency of the account. */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
				/** Account type. */
				type?: {
					/** Account type name. */
					name?: string | null;
					/** Normal balance type of the account type */
					normalBalanceType?: string | null;
					/** Account type value. */
					value?: string | null;
				} | null;
				/** The account subtype classification based on type. */
				subtype?: {
					/** Account subtype name. */
					name?: string | null;
					/** Account subtype value. */
					value?: string | null;
					/** Account type for the subtype. */
					type?: {
						/** Account type name. */
						name?: string | null;
						/** Normal balance type of the account type */
						normalBalanceType?: string | null;
						/** Account type value. */
						value?: string | null;
					} | null;
					/** Indicates if accounts of this subtype can be archived. */
					archivable?: boolean | null;
					/** Indicates if accounts of this subtype is system created accounts. */
					systemCreated?: boolean | null;
					/** Account subtype description. */
					description?: string | null;
				} | null;
				/** Credit or Debit. */
				normalBalanceType?: string | null;
				/** Indicates whether the account is hidden from view by default. */
				isArchived?: boolean | null;
				/** Numerically increasing version, each representing a revision of account data. As soon as something modifies an account, its sequence is incremented. */
				sequence?: number | null;
				/** The balance of the account as of the current date. */
				balance?: (string | number) | null;
				/** The balance of the account as of the current date in the business currency. */
				balanceInBusinessCurrency?: (string | number) | null;
			} | null;
		}> | null;
		/** Information about pagination. */
		pageInfo?: {
			/** Current page number. */
			currentPage?: number | null;
			/** Total number of pages in the connection. */
			totalPages?: number | null;
			/** Total number of nodes in the connection. */
			totalCount?: number | null;
		} | null;
	};
	'accounts.listSubtypes': Array<{
		/** Account subtype name. */
		name?: string | null;
		/** Account subtype value. */
		value?: string | null;
		/** Account type for the subtype. */
		type?: {
			/** Account type name. */
			name?: string | null;
			/** Normal balance type of the account type */
			normalBalanceType?: string | null;
			/** Account type value. */
			value?: string | null;
		} | null;
		/** Indicates if accounts of this subtype can be archived. */
		archivable?: boolean | null;
		/** Indicates if accounts of this subtype is system created accounts. */
		systemCreated?: boolean | null;
		/** Account subtype description. */
		description?: string | null;
	}>;
	'accounts.listTypes': Array<{
		/** Account type name. */
		name?: string | null;
		/** Normal balance type of the account type */
		normalBalanceType?: string | null;
		/** Account type value. */
		value?: string | null;
	}>;
	'accounts.update': {
		/** Account that was patched. */
		account?: {
			/** Unique identifier for the account. */
			id?: string | null;
			/** The classic primary key used internally at Wave. */
			classicId?: string | null;
			/** Name of the account. */
			name?: string | null;
			/** User defined description for the account. */
			description?: string | null;
			/** User defined id for the account. */
			displayId?: string | null;
			/** Currency of the account. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Account type. */
			type?: {
				/** Account type name. */
				name?: string | null;
				/** Normal balance type of the account type */
				normalBalanceType?: string | null;
				/** Account type value. */
				value?: string | null;
			} | null;
			/** The account subtype classification based on type. */
			subtype?: {
				/** Account subtype name. */
				name?: string | null;
				/** Account subtype value. */
				value?: string | null;
				/** Account type for the subtype. */
				type?: {
					/** Account type name. */
					name?: string | null;
					/** Normal balance type of the account type */
					normalBalanceType?: string | null;
					/** Account type value. */
					value?: string | null;
				} | null;
				/** Indicates if accounts of this subtype can be archived. */
				archivable?: boolean | null;
				/** Indicates if accounts of this subtype is system created accounts. */
				systemCreated?: boolean | null;
				/** Account subtype description. */
				description?: string | null;
			} | null;
			/** Credit or Debit. */
			normalBalanceType?: string | null;
			/** Indicates whether the account is hidden from view by default. */
			isArchived?: boolean | null;
			/** Numerically increasing version, each representing a revision of account data. As soon as something modifies an account, its sequence is incremented. */
			sequence?: number | null;
			/** The balance of the account as of the current date. */
			balance?: (string | number) | null;
			/** The balance of the account as of the current date in the business currency. */
			balanceInBusinessCurrency?: (string | number) | null;
		} | null;
		/** Indicates whether the account was successfully patched. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'applications.getCurrent': {
		/** The unique identifier for the application. */
		id?: string | null;
		/** The name of the application. */
		name?: string | null;
		/** A description of the application. */
		description?: string | null;
		/** The client identifier issued to the client during the registration process. */
		clientId?: string | null;
		/** The URL to the application logo. */
		logoUrl?: string | null;
		/** When the application was created. */
		createdAt?: string | null;
		/** When the application was last modified. */
		modifiedAt?: string | null;
	};
	'businesses.get': {
		/** The unique identifier for the business. */
		id?: string | null;
		/** The name of the business. */
		name?: string | null;
		/** Is the business a personal one with limited functionality compared to regular businesses. */
		isPersonal?: boolean | null;
		/** The organization type of the business. */
		organizationalType?: string | null;
		/** The currency of the business. */
		currency?: {
			/** Currency code. */
			code?: string | null;
			/** Symbol used to denote that a number is a monetary value. */
			symbol?: string | null;
			/** Plain-language representation. */
			name?: string | null;
			/** Plural version of currency name. */
			plural?: string | null;
			/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
			exponent?: number | null;
		} | null;
		/** The timezone of the business. */
		timezone?: string | null;
		/** The toll free number of the business. */
		tollFree?: string | null;
		/** The website of the business. */
		website?: string | null;
		/** Is the business hidden from view by default. */
		isArchived?: boolean | null;
		/** When the business was created. */
		createdAt?: string | null;
		/** When the business was last modified. */
		modifiedAt?: string | null;
	};
	'businesses.list': {
		/** List of businesses. */
		edges?: Array<{
			/** A business. */
			node?: {
				/** The unique identifier for the business. */
				id?: string | null;
				/** The name of the business. */
				name?: string | null;
				/** Is the business a personal one with limited functionality compared to regular businesses. */
				isPersonal?: boolean | null;
				/** The organization type of the business. */
				organizationalType?: string | null;
				/** The currency of the business. */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
				/** The timezone of the business. */
				timezone?: string | null;
				/** The toll free number of the business. */
				tollFree?: string | null;
				/** The website of the business. */
				website?: string | null;
				/** Is the business hidden from view by default. */
				isArchived?: boolean | null;
				/** When the business was created. */
				createdAt?: string | null;
				/** When the business was last modified. */
				modifiedAt?: string | null;
			} | null;
		}> | null;
		/** Information about pagination. */
		pageInfo?: {
			/** Current page number. */
			currentPage?: number | null;
			/** Total number of pages in the connection. */
			totalPages?: number | null;
			/** Total number of nodes in the connection. */
			totalCount?: number | null;
		} | null;
	};
	'countries.get': {
		/** Country code. */
		code?: string | null;
		/** Plain-language representation. */
		name?: string | null;
		/** Name of the country with the appropriate article. */
		nameWithArticle?: string | null;
	};
	'countries.list': Array<{
		/** Country code. */
		code?: string | null;
		/** Plain-language representation. */
		name?: string | null;
		/** Name of the country with the appropriate article. */
		nameWithArticle?: string | null;
	}>;
	'currencies.get': {
		/** Currency code. */
		code?: string | null;
		/** Symbol used to denote that a number is a monetary value. */
		symbol?: string | null;
		/** Plain-language representation. */
		name?: string | null;
		/** Plural version of currency name. */
		plural?: string | null;
		/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
		exponent?: number | null;
	};
	'currencies.list': Array<{
		/** Currency code. */
		code?: string | null;
		/** Symbol used to denote that a number is a monetary value. */
		symbol?: string | null;
		/** Plain-language representation. */
		name?: string | null;
		/** Plural version of currency name. */
		plural?: string | null;
		/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
		exponent?: number | null;
	}>;
	'customers.create': {
		/** Customer that was created. */
		customer?: {
			/** Unique identifier for the customer. */
			id?: string | null;
			/** Name or business name of the customer. */
			name?: string | null;
			/** First name of the principal contact. */
			firstName?: string | null;
			/** Last name of the principal contact. */
			lastName?: string | null;
			/** User defined id for the customer. Commonly referred to as Account Number. */
			displayId?: string | null;
			/** Toll-free number of the customer. */
			tollFree?: string | null;
			/** Website address of the customer. */
			website?: string | null;
			/** Internal notes about the customer. */
			internalNotes?: string | null;
			/** When the customer was created. */
			createdAt?: string | null;
			/** When the customer was last modified. */
			modifiedAt?: string | null;
			/** Whether or not the customer is archived. */
			isArchived?: boolean | null;
			/** Whether or not the customer is active. If false the customer has been deleted */
			isActive?: boolean | null;
		} | null;
		/** Indicates whether the customer was successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'customers.delete': {
		/** Indicates whether the customer was successfully deleted. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'customers.get': {
		/** Unique identifier for the customer. */
		id?: string | null;
		/** Name or business name of the customer. */
		name?: string | null;
		/** First name of the principal contact. */
		firstName?: string | null;
		/** Last name of the principal contact. */
		lastName?: string | null;
		/** User defined id for the customer. Commonly referred to as Account Number. */
		displayId?: string | null;
		/** Toll-free number of the customer. */
		tollFree?: string | null;
		/** Website address of the customer. */
		website?: string | null;
		/** Internal notes about the customer. */
		internalNotes?: string | null;
		/** When the customer was created. */
		createdAt?: string | null;
		/** When the customer was last modified. */
		modifiedAt?: string | null;
		/** Whether or not the customer is archived. */
		isArchived?: boolean | null;
		/** Whether or not the customer is active. If false the customer has been deleted */
		isActive?: boolean | null;
	};
	'customers.list': {
		/** List of customers. */
		edges?: Array<{
			/** A customer. */
			node?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
		}> | null;
		/** Information about pagination. */
		pageInfo?: {
			/** Current page number. */
			currentPage?: number | null;
			/** Total number of pages in the connection. */
			totalPages?: number | null;
			/** Total number of nodes in the connection. */
			totalCount?: number | null;
		} | null;
	};
	'customers.update': {
		/** Customer that was patched. */
		customer?: {
			/** Unique identifier for the customer. */
			id?: string | null;
			/** Name or business name of the customer. */
			name?: string | null;
			/** First name of the principal contact. */
			firstName?: string | null;
			/** Last name of the principal contact. */
			lastName?: string | null;
			/** User defined id for the customer. Commonly referred to as Account Number. */
			displayId?: string | null;
			/** Toll-free number of the customer. */
			tollFree?: string | null;
			/** Website address of the customer. */
			website?: string | null;
			/** Internal notes about the customer. */
			internalNotes?: string | null;
			/** When the customer was created. */
			createdAt?: string | null;
			/** When the customer was last modified. */
			modifiedAt?: string | null;
			/** Whether or not the customer is archived. */
			isArchived?: boolean | null;
			/** Whether or not the customer is active. If false the customer has been deleted */
			isActive?: boolean | null;
		} | null;
		/** Indicates whether the customer was successfully patched. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimatePayments.delete': {
		/** Indicates whether the action was successful. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimatePayments.get': {
		/** Unique identifier for the estimate payment. */
		id?: string | null;
		/** Date payment was made for the Estimate associated with the estimate payment. */
		paymentDate?: string | null;
		/** When the payment was created. */
		createdAt?: string | null;
		/** When the payment was last modified. */
		modifiedAt?: string | null;
		/** Estimate Payment memo (notes) text. */
		memo?: string | null;
		/** Amount paid for the Estimate associated with the Estimate Payment. */
		amount?: string | null;
		/** AccountId from where the funds are sourced from payment. */
		paymentAccountId?: string | null;
		/** Method of payment used to make payments for the Estimate associated with the Estimate Payment. */
		paymentMethod?: string | null;
		/** Payment origin */
		origin?: string | null;
		/** Payment state */
		state?: string | null;
		/** Type of transaction */
		transactionType?: string | null;
		/** Payment provider */
		paymentProvider?: string | null;
		/** Payment method ID */
		paymentMethodId?: string | null;
		/** Active */
		active?: boolean | null;
		/** Payment platform ID */
		transactionId?: string | null;
		/** Confirmation code */
		confirmationCode?: string | null;
		/** Origin payment ID, set in case of a refund */
		originPaymentId?: string | null;
	};
	'estimatePayments.record': {
		/** Entity that was created. */
		estimatePayment?: {
			/** Unique identifier for the estimate payment. */
			id?: string | null;
			/** Date payment was made for the Estimate associated with the estimate payment. */
			paymentDate?: string | null;
			/** When the payment was created. */
			createdAt?: string | null;
			/** When the payment was last modified. */
			modifiedAt?: string | null;
			/** Estimate Payment memo (notes) text. */
			memo?: string | null;
			/** Amount paid for the Estimate associated with the Estimate Payment. */
			amount?: string | null;
			/** AccountId from where the funds are sourced from payment. */
			paymentAccountId?: string | null;
			/** Method of payment used to make payments for the Estimate associated with the Estimate Payment. */
			paymentMethod?: string | null;
			/** Payment origin */
			origin?: string | null;
			/** Payment state */
			state?: string | null;
			/** Type of transaction */
			transactionType?: string | null;
			/** Payment provider */
			paymentProvider?: string | null;
			/** Payment method ID */
			paymentMethodId?: string | null;
			/** Active */
			active?: boolean | null;
			/** Payment platform ID */
			transactionId?: string | null;
			/** Confirmation code */
			confirmationCode?: string | null;
			/** Origin payment ID, set in case of a refund */
			originPaymentId?: string | null;
		} | null;
		/** Indicates whether the action was successful. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimatePayments.sendReceipt': {
		/** Indicates whether the estimate deposit payment receipt was successfully queued for sending. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimatePayments.update': {
		/** Updated payment resource. */
		estimatePayment?: {
			/** Unique identifier for the estimate payment. */
			id?: string | null;
			/** Date payment was made for the Estimate associated with the estimate payment. */
			paymentDate?: string | null;
			/** When the payment was created. */
			createdAt?: string | null;
			/** When the payment was last modified. */
			modifiedAt?: string | null;
			/** Estimate Payment memo (notes) text. */
			memo?: string | null;
			/** Amount paid for the Estimate associated with the Estimate Payment. */
			amount?: string | null;
			/** AccountId from where the funds are sourced from payment. */
			paymentAccountId?: string | null;
			/** Method of payment used to make payments for the Estimate associated with the Estimate Payment. */
			paymentMethod?: string | null;
			/** Payment origin */
			origin?: string | null;
			/** Payment state */
			state?: string | null;
			/** Type of transaction */
			transactionType?: string | null;
			/** Payment provider */
			paymentProvider?: string | null;
			/** Payment method ID */
			paymentMethodId?: string | null;
			/** Active */
			active?: boolean | null;
			/** Payment platform ID */
			transactionId?: string | null;
			/** Confirmation code */
			confirmationCode?: string | null;
			/** Origin payment ID, set in case of a refund */
			originPaymentId?: string | null;
		} | null;
		/** Indicates whether the action was successful. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.approve': {
		/** Estimate that was approved. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully approved. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.clone': {
		/** Estimate that was cloned. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully deleted. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.convertToInvoice': {
		/** The unique identifier for the invoice that was created. */
		invoiceId?: string | null;
		/** Indicates whether the estimate was succesfully converted to an invoice. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.create': {
		/** Estimate that was created. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.delete': {
		/** Indicates whether the estimate was successfully deleted. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.get': {
		/** Customer the estimate is for. */
		customer?: {
			/** Unique identifier for the customer. */
			id?: string | null;
			/** Name or business name of the customer. */
			name?: string | null;
			/** First name of the principal contact. */
			firstName?: string | null;
			/** Last name of the principal contact. */
			lastName?: string | null;
			/** User defined id for the customer. Commonly referred to as Account Number. */
			displayId?: string | null;
			/** Toll-free number of the customer. */
			tollFree?: string | null;
			/** Website address of the customer. */
			website?: string | null;
			/** Internal notes about the customer. */
			internalNotes?: string | null;
			/** When the customer was created. */
			createdAt?: string | null;
			/** When the customer was last modified. */
			modifiedAt?: string | null;
			/** Whether or not the customer is archived. */
			isArchived?: boolean | null;
			/** Whether or not the customer is active. If false the customer has been deleted */
			isActive?: boolean | null;
		} | null;
		/** Unique identifier for the estimate. */
		id?: string | null;
		/** When the estimate was created. */
		createdAt?: string | null;
		/** When the estimate was last modified. */
		modifiedAt?: string | null;
		/** Status of the estimate. */
		status?: string | null;
		/** estimate title at the top of the document. */
		title?: string | null;
		/** estimate subheading text. */
		subhead?: string | null;
		/** Unique number assigned to the estimate. */
		estimateNumber?: string | null;
		/** Purchase order or sales order number for the estimate. */
		poNumber?: string | null;
		/** Date when estimate is issued. */
		estimateDate?: string | null;
		/** Date when payment is due. */
		dueDate?: string | null;
		/** estimate total less amount already paid. */
		amountDue?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Total of all payments so far made against this estimate. */
		amountPaid?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Total of all sales taxes on all line items within the estimate. */
		taxTotal?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Total value of the estimate including sales taxes. */
		total?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Total value of all discounts. */
		discountTotal?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Status of the deposit request. */
		depositStatus?: string | null;
		/** Unit of the deposit. */
		depositUnit?: string | null;
		/** Unit value of deposit requested. */
		depositValue?: (string | number) | null;
		/** Deposit payment status. */
		depositPaymentStatus?: string | null;
		/** Currency of the estimate. */
		currency?: {
			/** Currency code. */
			code?: string | null;
			/** Symbol used to denote that a number is a monetary value. */
			symbol?: string | null;
			/** Plain-language representation. */
			name?: string | null;
			/** Plural version of currency name. */
			plural?: string | null;
			/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
			exponent?: number | null;
		} | null;
		/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
		exchangeRate?: (string | number) | null;
		/** The line items (product, unit and price) that make up the estimated sale. */
		items?: Array<{
			/** Unique id for item. */
			id?: string | null;
			/** Detailed description. */
			description?: string | null;
			/** Number of units. */
			quantity?: (string | number) | null;
			/** Price per unit in the major currency unit. */
			unitPrice?: (string | number) | null;
		}> | null;
		/** estimate memo (notes) text. */
		memo?: string | null;
		/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
		dontCarryOverNotesToInvoice?: boolean | null;
		/** estimate footer text. */
		footer?: string | null;
		/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
		disableCreditCardPayments?: boolean | null;
		/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
		disableBankPayments?: boolean | null;
		/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
		disableAmexPayments?: boolean | null;
		/** The label for the 'Item' column in the line items listing. */
		itemTitle?: string | null;
		/** The label for the 'Unit' column in the listing of line items on the estimate. */
		unitTitle?: string | null;
		/** The label for the 'Price' column in the listing of line items on the estimate. */
		priceTitle?: string | null;
		/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
		amountTitle?: string | null;
		/** Indicates whether item's product name in item column is hidden in the line items listing. */
		hideName?: boolean | null;
		/** Indicates whether item's description in item column is hidden in the line items listing. */
		hideDescription?: boolean | null;
		/** Indicates whether item's unit is hidden in the line items listing. */
		hideUnit?: boolean | null;
		/** Indicates whether item's price is hidden in the line items listing. */
		hidePrice?: boolean | null;
		/** Indicates whether item's amount is hidden in the line items listing. */
		hideAmount?: boolean | null;
		/** When the estimate was last sent. */
		lastSentAt?: string | null;
		/** How the estimate was last sent. */
		lastSentVia?: string | null;
		/** When the estimate was last viewed by the customer. */
		lastViewedAt?: string | null;
		/** Indicates whether the customer is required to accept the terms of service. */
		requireTermsOfServiceAgreement?: boolean | null;
		/** Pretax total. */
		subtotal?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
	};
	'estimates.list': {
		/** List of estimates. */
		edges?: Array<{
			/** An estimate. */
			node?: {
				/** Customer the estimate is for. */
				customer?: {
					/** Unique identifier for the customer. */
					id?: string | null;
					/** Name or business name of the customer. */
					name?: string | null;
					/** First name of the principal contact. */
					firstName?: string | null;
					/** Last name of the principal contact. */
					lastName?: string | null;
					/** User defined id for the customer. Commonly referred to as Account Number. */
					displayId?: string | null;
					/** Toll-free number of the customer. */
					tollFree?: string | null;
					/** Website address of the customer. */
					website?: string | null;
					/** Internal notes about the customer. */
					internalNotes?: string | null;
					/** When the customer was created. */
					createdAt?: string | null;
					/** When the customer was last modified. */
					modifiedAt?: string | null;
					/** Whether or not the customer is archived. */
					isArchived?: boolean | null;
					/** Whether or not the customer is active. If false the customer has been deleted */
					isActive?: boolean | null;
				} | null;
				/** Unique identifier for the estimate. */
				id?: string | null;
				/** When the estimate was created. */
				createdAt?: string | null;
				/** When the estimate was last modified. */
				modifiedAt?: string | null;
				/** Status of the estimate. */
				status?: string | null;
				/** estimate title at the top of the document. */
				title?: string | null;
				/** estimate subheading text. */
				subhead?: string | null;
				/** Unique number assigned to the estimate. */
				estimateNumber?: string | null;
				/** Purchase order or sales order number for the estimate. */
				poNumber?: string | null;
				/** Date when estimate is issued. */
				estimateDate?: string | null;
				/** Date when payment is due. */
				dueDate?: string | null;
				/** estimate total less amount already paid. */
				amountDue?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Total of all payments so far made against this estimate. */
				amountPaid?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Total of all sales taxes on all line items within the estimate. */
				taxTotal?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Total value of the estimate including sales taxes. */
				total?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Total value of all discounts. */
				discountTotal?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Status of the deposit request. */
				depositStatus?: string | null;
				/** Unit of the deposit. */
				depositUnit?: string | null;
				/** Unit value of deposit requested. */
				depositValue?: (string | number) | null;
				/** Deposit payment status. */
				depositPaymentStatus?: string | null;
				/** Currency of the estimate. */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
				/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
				exchangeRate?: (string | number) | null;
				/** The line items (product, unit and price) that make up the estimated sale. */
				items?: Array<{
					/** Unique id for item. */
					id?: string | null;
					/** Detailed description. */
					description?: string | null;
					/** Number of units. */
					quantity?: (string | number) | null;
					/** Price per unit in the major currency unit. */
					unitPrice?: (string | number) | null;
				}> | null;
				/** estimate memo (notes) text. */
				memo?: string | null;
				/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
				dontCarryOverNotesToInvoice?: boolean | null;
				/** estimate footer text. */
				footer?: string | null;
				/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
				disableCreditCardPayments?: boolean | null;
				/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
				disableBankPayments?: boolean | null;
				/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
				disableAmexPayments?: boolean | null;
				/** The label for the 'Item' column in the line items listing. */
				itemTitle?: string | null;
				/** The label for the 'Unit' column in the listing of line items on the estimate. */
				unitTitle?: string | null;
				/** The label for the 'Price' column in the listing of line items on the estimate. */
				priceTitle?: string | null;
				/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
				amountTitle?: string | null;
				/** Indicates whether item's product name in item column is hidden in the line items listing. */
				hideName?: boolean | null;
				/** Indicates whether item's description in item column is hidden in the line items listing. */
				hideDescription?: boolean | null;
				/** Indicates whether item's unit is hidden in the line items listing. */
				hideUnit?: boolean | null;
				/** Indicates whether item's price is hidden in the line items listing. */
				hidePrice?: boolean | null;
				/** Indicates whether item's amount is hidden in the line items listing. */
				hideAmount?: boolean | null;
				/** When the estimate was last sent. */
				lastSentAt?: string | null;
				/** How the estimate was last sent. */
				lastSentVia?: string | null;
				/** When the estimate was last viewed by the customer. */
				lastViewedAt?: string | null;
				/** Indicates whether the customer is required to accept the terms of service. */
				requireTermsOfServiceAgreement?: boolean | null;
				/** Pretax total. */
				subtotal?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
			} | null;
		}> | null;
		/** Information about pagination. */
		pageInfo?: {
			/** Current page number. */
			currentPage?: number | null;
			/** Total number of pages in the connection. */
			totalPages?: number | null;
			/** Total number of nodes in the connection. */
			totalCount?: number | null;
		} | null;
	};
	'estimates.markAccepted': {
		/** Estimate that was marked as accepted. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully marked as accepted. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.markSent': {
		/** Estimate that was marked as sent. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully marked as sent. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.notifyAcceptance': {
		/** Estimate that was sent. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully queued for sending. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.resetAcceptance': {
		/** Estimate that was reset. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully reset. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.send': {
		/** Estimate that was sent. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully queued for sending. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'estimates.update': {
		/** Estimate that was updated. */
		estimate?: {
			/** Customer the estimate is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the estimate. */
			id?: string | null;
			/** When the estimate was created. */
			createdAt?: string | null;
			/** When the estimate was last modified. */
			modifiedAt?: string | null;
			/** Status of the estimate. */
			status?: string | null;
			/** estimate title at the top of the document. */
			title?: string | null;
			/** estimate subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the estimate. */
			estimateNumber?: string | null;
			/** Purchase order or sales order number for the estimate. */
			poNumber?: string | null;
			/** Date when estimate is issued. */
			estimateDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** estimate total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this estimate. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the estimate. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the estimate including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Status of the deposit request. */
			depositStatus?: string | null;
			/** Unit of the deposit. */
			depositUnit?: string | null;
			/** Unit value of deposit requested. */
			depositValue?: (string | number) | null;
			/** Deposit payment status. */
			depositPaymentStatus?: string | null;
			/** Currency of the estimate. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the estimate's currency. Used to value the estimate income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the estimated sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** estimate memo (notes) text. */
			memo?: string | null;
			/** Indicates whether the estimate memo (notes) should not be carried over when the estimate is converted to an invoice. */
			dontCarryOverNotesToInvoice?: boolean | null;
			/** estimate footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual estimate has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual estimate has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the estimate. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the estimate. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the estimate. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the estimate was last sent. */
			lastSentAt?: string | null;
			/** How the estimate was last sent. */
			lastSentVia?: string | null;
			/** When the estimate was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the estimate was successfully updated. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoiceEstimateSettings.get': {
		/** Settings applied to both invoices and estimates. */
		generalSettings?: {
			/** Logo of the business. */
			logoUrl?: string | null;
		} | null;
	};
	'invoicePayments.delete': {
		/** Indicates whether the action was successful. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoicePayments.get': {
		/** Unique identifier for the invoice payment. */
		id?: string | null;
		/** Date payment was made for the Invoice associated with the invoice payment. */
		paymentDate?: string | null;
		/** When the payment was created. */
		createdAt?: string | null;
		/** When the payment was last modified. */
		modifiedAt?: string | null;
		/** Invoice Payment memo (notes) text. */
		memo?: string | null;
		/** Amount paid for the Invoice associated with the Invoice Payment. */
		amount?: string | null;
		/** Exchange rate between invoice currency and business currency. */
		exchangeRate?: (string | number) | null;
		/** Method of payment used to make payments for the Invoice associated with the Invoice Payment. */
		paymentMethod?: string | null;
		/** Exchange rate to display */
		displayExchangeRate?: string | null;
		/** Payment origin */
		origin?: string | null;
		/** Payment state */
		state?: string | null;
		/** Type of transaction */
		transactionType?: string | null;
		/** Payment provider */
		paymentProvider?: string | null;
		/** Payment method ID */
		paymentMethodId?: string | null;
		/** Active */
		active?: boolean | null;
		/** Payment platform ID */
		transactionId?: string | null;
		/** Confirmation code */
		confirmationCode?: string | null;
		/** Institution name */
		institutionName?: string | null;
		/** Authorizer name */
		authorizerName?: string | null;
		/** Last 3 digits of the account number */
		accountNumberLast3?: string | null;
		/** Accounting Transaction ID */
		accountingTransactionId?: string | null;
	};
	'invoicePayments.record': {
		/** Entity that was created. */
		invoicePayment?: {
			/** Unique identifier for the invoice payment. */
			id?: string | null;
			/** Date payment was made for the Invoice associated with the invoice payment. */
			paymentDate?: string | null;
			/** When the payment was created. */
			createdAt?: string | null;
			/** When the payment was last modified. */
			modifiedAt?: string | null;
			/** Invoice Payment memo (notes) text. */
			memo?: string | null;
			/** Amount paid for the Invoice associated with the Invoice Payment. */
			amount?: string | null;
			/** Exchange rate between invoice currency and business currency. */
			exchangeRate?: (string | number) | null;
			/** Method of payment used to make payments for the Invoice associated with the Invoice Payment. */
			paymentMethod?: string | null;
			/** Exchange rate to display */
			displayExchangeRate?: string | null;
			/** Payment origin */
			origin?: string | null;
			/** Payment state */
			state?: string | null;
			/** Type of transaction */
			transactionType?: string | null;
			/** Payment provider */
			paymentProvider?: string | null;
			/** Payment method ID */
			paymentMethodId?: string | null;
			/** Active */
			active?: boolean | null;
			/** Payment platform ID */
			transactionId?: string | null;
			/** Confirmation code */
			confirmationCode?: string | null;
			/** Institution name */
			institutionName?: string | null;
			/** Authorizer name */
			authorizerName?: string | null;
			/** Last 3 digits of the account number */
			accountNumberLast3?: string | null;
			/** Accounting Transaction ID */
			accountingTransactionId?: string | null;
		} | null;
		/** Indicates whether the action was successful. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoicePayments.sendReceipt': {
		/** Indicates whether the invoice was successfully queued for sending. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoicePayments.update': {
		/** Entity that was created. */
		invoicePayment?: {
			/** Unique identifier for the invoice payment. */
			id?: string | null;
			/** Date payment was made for the Invoice associated with the invoice payment. */
			paymentDate?: string | null;
			/** When the payment was created. */
			createdAt?: string | null;
			/** When the payment was last modified. */
			modifiedAt?: string | null;
			/** Invoice Payment memo (notes) text. */
			memo?: string | null;
			/** Amount paid for the Invoice associated with the Invoice Payment. */
			amount?: string | null;
			/** Exchange rate between invoice currency and business currency. */
			exchangeRate?: (string | number) | null;
			/** Method of payment used to make payments for the Invoice associated with the Invoice Payment. */
			paymentMethod?: string | null;
			/** Exchange rate to display */
			displayExchangeRate?: string | null;
			/** Payment origin */
			origin?: string | null;
			/** Payment state */
			state?: string | null;
			/** Type of transaction */
			transactionType?: string | null;
			/** Payment provider */
			paymentProvider?: string | null;
			/** Payment method ID */
			paymentMethodId?: string | null;
			/** Active */
			active?: boolean | null;
			/** Payment platform ID */
			transactionId?: string | null;
			/** Confirmation code */
			confirmationCode?: string | null;
			/** Institution name */
			institutionName?: string | null;
			/** Authorizer name */
			authorizerName?: string | null;
			/** Last 3 digits of the account number */
			accountNumberLast3?: string | null;
			/** Accounting Transaction ID */
			accountingTransactionId?: string | null;
		} | null;
		/** Indicates whether the action was successful. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoices.approve': {
		/** Invoice that was approved. */
		invoice?: {
			/** Customer the invoice is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the invoice. */
			id?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** When the invoice was last modified. */
			modifiedAt?: string | null;
			/** Status of the Invoice. */
			status?: string | null;
			/** Invoice title at the top of the document. */
			title?: string | null;
			/** Invoice subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the invoice. */
			invoiceNumber?: string | null;
			/** Purchase order or sales order number for the invoice. */
			poNumber?: string | null;
			/** Date when invoice is issued. */
			invoiceDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** Invoice total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this invoice. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the invoice. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the invoice including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Currency of the invoice. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the invoiced sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** Invoice memo (notes) text. */
			memo?: string | null;
			/** Invoice footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the invoice. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the invoice. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the invoice was last sent. */
			lastSentAt?: string | null;
			/** How the invoice was last sent. */
			lastSentVia?: string | null;
			/** When the invoice was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the invoice was successfully approved. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoices.clone': {
		/** Invoice that was cloned. */
		invoice?: {
			/** Customer the invoice is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the invoice. */
			id?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** When the invoice was last modified. */
			modifiedAt?: string | null;
			/** Status of the Invoice. */
			status?: string | null;
			/** Invoice title at the top of the document. */
			title?: string | null;
			/** Invoice subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the invoice. */
			invoiceNumber?: string | null;
			/** Purchase order or sales order number for the invoice. */
			poNumber?: string | null;
			/** Date when invoice is issued. */
			invoiceDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** Invoice total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this invoice. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the invoice. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the invoice including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Currency of the invoice. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the invoiced sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** Invoice memo (notes) text. */
			memo?: string | null;
			/** Invoice footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the invoice. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the invoice. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the invoice was last sent. */
			lastSentAt?: string | null;
			/** How the invoice was last sent. */
			lastSentVia?: string | null;
			/** When the invoice was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the invoice was successfully cloned. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoices.create': {
		/** Invoice that was created. */
		invoice?: {
			/** Customer the invoice is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the invoice. */
			id?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** When the invoice was last modified. */
			modifiedAt?: string | null;
			/** Status of the Invoice. */
			status?: string | null;
			/** Invoice title at the top of the document. */
			title?: string | null;
			/** Invoice subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the invoice. */
			invoiceNumber?: string | null;
			/** Purchase order or sales order number for the invoice. */
			poNumber?: string | null;
			/** Date when invoice is issued. */
			invoiceDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** Invoice total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this invoice. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the invoice. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the invoice including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Currency of the invoice. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the invoiced sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** Invoice memo (notes) text. */
			memo?: string | null;
			/** Invoice footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the invoice. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the invoice. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the invoice was last sent. */
			lastSentAt?: string | null;
			/** How the invoice was last sent. */
			lastSentVia?: string | null;
			/** When the invoice was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the invoice was successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoices.delete': {
		/** Indicates whether the invoice was successfully deleted. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoices.get': {
		/** Customer the invoice is for. */
		customer?: {
			/** Unique identifier for the customer. */
			id?: string | null;
			/** Name or business name of the customer. */
			name?: string | null;
			/** First name of the principal contact. */
			firstName?: string | null;
			/** Last name of the principal contact. */
			lastName?: string | null;
			/** User defined id for the customer. Commonly referred to as Account Number. */
			displayId?: string | null;
			/** Toll-free number of the customer. */
			tollFree?: string | null;
			/** Website address of the customer. */
			website?: string | null;
			/** Internal notes about the customer. */
			internalNotes?: string | null;
			/** When the customer was created. */
			createdAt?: string | null;
			/** When the customer was last modified. */
			modifiedAt?: string | null;
			/** Whether or not the customer is archived. */
			isArchived?: boolean | null;
			/** Whether or not the customer is active. If false the customer has been deleted */
			isActive?: boolean | null;
		} | null;
		/** Unique identifier for the invoice. */
		id?: string | null;
		/** When the invoice was created. */
		createdAt?: string | null;
		/** When the invoice was last modified. */
		modifiedAt?: string | null;
		/** Status of the Invoice. */
		status?: string | null;
		/** Invoice title at the top of the document. */
		title?: string | null;
		/** Invoice subheading text. */
		subhead?: string | null;
		/** Unique number assigned to the invoice. */
		invoiceNumber?: string | null;
		/** Purchase order or sales order number for the invoice. */
		poNumber?: string | null;
		/** Date when invoice is issued. */
		invoiceDate?: string | null;
		/** Date when payment is due. */
		dueDate?: string | null;
		/** Invoice total less amount already paid. */
		amountDue?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Total of all payments so far made against this invoice. */
		amountPaid?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Total of all sales taxes on all line items within the invoice. */
		taxTotal?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Total value of the invoice including sales taxes. */
		total?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Total value of all discounts. */
		discountTotal?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
		/** Currency of the invoice. */
		currency?: {
			/** Currency code. */
			code?: string | null;
			/** Symbol used to denote that a number is a monetary value. */
			symbol?: string | null;
			/** Plain-language representation. */
			name?: string | null;
			/** Plural version of currency name. */
			plural?: string | null;
			/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
			exponent?: number | null;
		} | null;
		/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
		exchangeRate?: (string | number) | null;
		/** The line items (product, unit and price) that make up the invoiced sale. */
		items?: Array<{
			/** Unique id for item. */
			id?: string | null;
			/** Detailed description. */
			description?: string | null;
			/** Number of units. */
			quantity?: (string | number) | null;
			/** Price per unit in the major currency unit. */
			unitPrice?: (string | number) | null;
		}> | null;
		/** Invoice memo (notes) text. */
		memo?: string | null;
		/** Invoice footer text. */
		footer?: string | null;
		/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
		disableCreditCardPayments?: boolean | null;
		/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
		disableBankPayments?: boolean | null;
		/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by American Express. */
		disableAmexPayments?: boolean | null;
		/** The label for the 'Item' column in the line items listing. */
		itemTitle?: string | null;
		/** The label for the 'Unit' column in the listing of line items on the invoice. */
		unitTitle?: string | null;
		/** The label for the 'Price' column in the listing of line items on the invoice. */
		priceTitle?: string | null;
		/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
		amountTitle?: string | null;
		/** Indicates whether item's product name in item column is hidden in the line items listing. */
		hideName?: boolean | null;
		/** Indicates whether item's description in item column is hidden in the line items listing. */
		hideDescription?: boolean | null;
		/** Indicates whether item's unit is hidden in the line items listing. */
		hideUnit?: boolean | null;
		/** Indicates whether item's price is hidden in the line items listing. */
		hidePrice?: boolean | null;
		/** Indicates whether item's amount is hidden in the line items listing. */
		hideAmount?: boolean | null;
		/** When the invoice was last sent. */
		lastSentAt?: string | null;
		/** How the invoice was last sent. */
		lastSentVia?: string | null;
		/** When the invoice was last viewed by the customer. */
		lastViewedAt?: string | null;
		/** Indicates whether the customer is required to accept the terms of service. */
		requireTermsOfServiceAgreement?: boolean | null;
		/** Pretax total. */
		subtotal?: {
			/** Value represented in only the minor currency unit. */
			minorUnitValue?: (string | number) | null;
			/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
			value?: string | null;
			/** Currency */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
		} | null;
	};
	'invoices.list': {
		/** List of invoices. */
		edges?: Array<{
			/** An invoice. */
			node?: {
				/** Customer the invoice is for. */
				customer?: {
					/** Unique identifier for the customer. */
					id?: string | null;
					/** Name or business name of the customer. */
					name?: string | null;
					/** First name of the principal contact. */
					firstName?: string | null;
					/** Last name of the principal contact. */
					lastName?: string | null;
					/** User defined id for the customer. Commonly referred to as Account Number. */
					displayId?: string | null;
					/** Toll-free number of the customer. */
					tollFree?: string | null;
					/** Website address of the customer. */
					website?: string | null;
					/** Internal notes about the customer. */
					internalNotes?: string | null;
					/** When the customer was created. */
					createdAt?: string | null;
					/** When the customer was last modified. */
					modifiedAt?: string | null;
					/** Whether or not the customer is archived. */
					isArchived?: boolean | null;
					/** Whether or not the customer is active. If false the customer has been deleted */
					isActive?: boolean | null;
				} | null;
				/** Unique identifier for the invoice. */
				id?: string | null;
				/** When the invoice was created. */
				createdAt?: string | null;
				/** When the invoice was last modified. */
				modifiedAt?: string | null;
				/** Status of the Invoice. */
				status?: string | null;
				/** Invoice title at the top of the document. */
				title?: string | null;
				/** Invoice subheading text. */
				subhead?: string | null;
				/** Unique number assigned to the invoice. */
				invoiceNumber?: string | null;
				/** Purchase order or sales order number for the invoice. */
				poNumber?: string | null;
				/** Date when invoice is issued. */
				invoiceDate?: string | null;
				/** Date when payment is due. */
				dueDate?: string | null;
				/** Invoice total less amount already paid. */
				amountDue?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Total of all payments so far made against this invoice. */
				amountPaid?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Total of all sales taxes on all line items within the invoice. */
				taxTotal?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Total value of the invoice including sales taxes. */
				total?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Total value of all discounts. */
				discountTotal?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
				/** Currency of the invoice. */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
				/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
				exchangeRate?: (string | number) | null;
				/** The line items (product, unit and price) that make up the invoiced sale. */
				items?: Array<{
					/** Unique id for item. */
					id?: string | null;
					/** Detailed description. */
					description?: string | null;
					/** Number of units. */
					quantity?: (string | number) | null;
					/** Price per unit in the major currency unit. */
					unitPrice?: (string | number) | null;
				}> | null;
				/** Invoice memo (notes) text. */
				memo?: string | null;
				/** Invoice footer text. */
				footer?: string | null;
				/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
				disableCreditCardPayments?: boolean | null;
				/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
				disableBankPayments?: boolean | null;
				/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by American Express. */
				disableAmexPayments?: boolean | null;
				/** The label for the 'Item' column in the line items listing. */
				itemTitle?: string | null;
				/** The label for the 'Unit' column in the listing of line items on the invoice. */
				unitTitle?: string | null;
				/** The label for the 'Price' column in the listing of line items on the invoice. */
				priceTitle?: string | null;
				/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
				amountTitle?: string | null;
				/** Indicates whether item's product name in item column is hidden in the line items listing. */
				hideName?: boolean | null;
				/** Indicates whether item's description in item column is hidden in the line items listing. */
				hideDescription?: boolean | null;
				/** Indicates whether item's unit is hidden in the line items listing. */
				hideUnit?: boolean | null;
				/** Indicates whether item's price is hidden in the line items listing. */
				hidePrice?: boolean | null;
				/** Indicates whether item's amount is hidden in the line items listing. */
				hideAmount?: boolean | null;
				/** When the invoice was last sent. */
				lastSentAt?: string | null;
				/** How the invoice was last sent. */
				lastSentVia?: string | null;
				/** When the invoice was last viewed by the customer. */
				lastViewedAt?: string | null;
				/** Indicates whether the customer is required to accept the terms of service. */
				requireTermsOfServiceAgreement?: boolean | null;
				/** Pretax total. */
				subtotal?: {
					/** Value represented in only the minor currency unit. */
					minorUnitValue?: (string | number) | null;
					/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
					value?: string | null;
					/** Currency */
					currency?: {
						/** Currency code. */
						code?: string | null;
						/** Symbol used to denote that a number is a monetary value. */
						symbol?: string | null;
						/** Plain-language representation. */
						name?: string | null;
						/** Plural version of currency name. */
						plural?: string | null;
						/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
						exponent?: number | null;
					} | null;
				} | null;
			} | null;
		}> | null;
		/** Information about pagination. */
		pageInfo?: {
			/** Current page number. */
			currentPage?: number | null;
			/** Total number of pages in the connection. */
			totalPages?: number | null;
			/** Total number of nodes in the connection. */
			totalCount?: number | null;
		} | null;
	};
	'invoices.markSent': {
		/** Invoice that was marked as sent. */
		invoice?: {
			/** Customer the invoice is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the invoice. */
			id?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** When the invoice was last modified. */
			modifiedAt?: string | null;
			/** Status of the Invoice. */
			status?: string | null;
			/** Invoice title at the top of the document. */
			title?: string | null;
			/** Invoice subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the invoice. */
			invoiceNumber?: string | null;
			/** Purchase order or sales order number for the invoice. */
			poNumber?: string | null;
			/** Date when invoice is issued. */
			invoiceDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** Invoice total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this invoice. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the invoice. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the invoice including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Currency of the invoice. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the invoiced sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** Invoice memo (notes) text. */
			memo?: string | null;
			/** Invoice footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the invoice. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the invoice. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the invoice was last sent. */
			lastSentAt?: string | null;
			/** How the invoice was last sent. */
			lastSentVia?: string | null;
			/** When the invoice was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the invoice was successfully marked as sent. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoices.send': {
		/** Invoice that was sent. */
		invoice?: {
			/** Customer the invoice is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the invoice. */
			id?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** When the invoice was last modified. */
			modifiedAt?: string | null;
			/** Status of the Invoice. */
			status?: string | null;
			/** Invoice title at the top of the document. */
			title?: string | null;
			/** Invoice subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the invoice. */
			invoiceNumber?: string | null;
			/** Purchase order or sales order number for the invoice. */
			poNumber?: string | null;
			/** Date when invoice is issued. */
			invoiceDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** Invoice total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this invoice. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the invoice. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the invoice including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Currency of the invoice. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the invoiced sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** Invoice memo (notes) text. */
			memo?: string | null;
			/** Invoice footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the invoice. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the invoice. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the invoice was last sent. */
			lastSentAt?: string | null;
			/** How the invoice was last sent. */
			lastSentVia?: string | null;
			/** When the invoice was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the invoice was successfully queued for sending. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'invoices.update': {
		/** Invoice that was created. */
		invoice?: {
			/** Customer the invoice is for. */
			customer?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the customer. */
				name?: string | null;
				/** First name of the principal contact. */
				firstName?: string | null;
				/** Last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the customer. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the customer. */
				tollFree?: string | null;
				/** Website address of the customer. */
				website?: string | null;
				/** Internal notes about the customer. */
				internalNotes?: string | null;
				/** When the customer was created. */
				createdAt?: string | null;
				/** When the customer was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the customer is archived. */
				isArchived?: boolean | null;
				/** Whether or not the customer is active. If false the customer has been deleted */
				isActive?: boolean | null;
			} | null;
			/** Unique identifier for the invoice. */
			id?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** When the invoice was last modified. */
			modifiedAt?: string | null;
			/** Status of the Invoice. */
			status?: string | null;
			/** Invoice title at the top of the document. */
			title?: string | null;
			/** Invoice subheading text. */
			subhead?: string | null;
			/** Unique number assigned to the invoice. */
			invoiceNumber?: string | null;
			/** Purchase order or sales order number for the invoice. */
			poNumber?: string | null;
			/** Date when invoice is issued. */
			invoiceDate?: string | null;
			/** Date when payment is due. */
			dueDate?: string | null;
			/** Invoice total less amount already paid. */
			amountDue?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all payments so far made against this invoice. */
			amountPaid?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total of all sales taxes on all line items within the invoice. */
			taxTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of the invoice including sales taxes. */
			total?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Total value of all discounts. */
			discountTotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
			/** Currency of the invoice. */
			currency?: {
				/** Currency code. */
				code?: string | null;
				/** Symbol used to denote that a number is a monetary value. */
				symbol?: string | null;
				/** Plain-language representation. */
				name?: string | null;
				/** Plural version of currency name. */
				plural?: string | null;
				/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
				exponent?: number | null;
			} | null;
			/** Exchange rate to business's currency from the invoice's currency. Used to value the invoice income within Wave's accounting transactions. */
			exchangeRate?: (string | number) | null;
			/** The line items (product, unit and price) that make up the invoiced sale. */
			items?: Array<{
				/** Unique id for item. */
				id?: string | null;
				/** Detailed description. */
				description?: string | null;
				/** Number of units. */
				quantity?: (string | number) | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
			}> | null;
			/** Invoice memo (notes) text. */
			memo?: string | null;
			/** Invoice footer text. */
			footer?: string | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by card. */
			disableCreditCardPayments?: boolean | null;
			/** Within a business that is enabled to accept bank payments, indicates if this individual invoice has been marked to not be payable by bank payment. */
			disableBankPayments?: boolean | null;
			/** Within a business that is enabled to accept credit card payments, indicates if this individual invoice has been marked to not be payable by American Express. */
			disableAmexPayments?: boolean | null;
			/** The label for the 'Item' column in the line items listing. */
			itemTitle?: string | null;
			/** The label for the 'Unit' column in the listing of line items on the invoice. */
			unitTitle?: string | null;
			/** The label for the 'Price' column in the listing of line items on the invoice. */
			priceTitle?: string | null;
			/** The label for the 'Amount' (= unit x price) column in the listing of line items on the invoice. */
			amountTitle?: string | null;
			/** Indicates whether item's product name in item column is hidden in the line items listing. */
			hideName?: boolean | null;
			/** Indicates whether item's description in item column is hidden in the line items listing. */
			hideDescription?: boolean | null;
			/** Indicates whether item's unit is hidden in the line items listing. */
			hideUnit?: boolean | null;
			/** Indicates whether item's price is hidden in the line items listing. */
			hidePrice?: boolean | null;
			/** Indicates whether item's amount is hidden in the line items listing. */
			hideAmount?: boolean | null;
			/** When the invoice was last sent. */
			lastSentAt?: string | null;
			/** How the invoice was last sent. */
			lastSentVia?: string | null;
			/** When the invoice was last viewed by the customer. */
			lastViewedAt?: string | null;
			/** Indicates whether the customer is required to accept the terms of service. */
			requireTermsOfServiceAgreement?: boolean | null;
			/** Pretax total. */
			subtotal?: {
				/** Value represented in only the minor currency unit. */
				minorUnitValue?: (string | number) | null;
				/** Amount represented as a combination of the major and minor currency unit (uses a decimal separator). */
				value?: string | null;
				/** Currency */
				currency?: {
					/** Currency code. */
					code?: string | null;
					/** Symbol used to denote that a number is a monetary value. */
					symbol?: string | null;
					/** Plain-language representation. */
					name?: string | null;
					/** Plural version of currency name. */
					plural?: string | null;
					/** Expresses the relationship between a major currency unit and its minor currency unit. The number of digits found to the right of the decimal place to represent the fractional part of this currency (assumes a base of 10). */
					exponent?: number | null;
				} | null;
			} | null;
		} | null;
		/** Indicates whether the invoice was successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'moneyTransactions.create': {
		/** Created transaction. */
		transaction?: {
			/** Unique identifier for the transaction. */
			id?: string | null;
		} | null;
		/** Whether or not the transaction was successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'moneyTransactions.createMany': {
		/** Created transactions. */
		transactions?: Array<{
			/** Unique identifier for the transaction. */
			id?: string | null;
		}> | null;
		/** Whether or not all transactions were successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'products.archive': {
		/** Product that was archived. */
		product?: {
			/** Unique identifier for the product. */
			id?: string | null;
			/** Name of the product. */
			name?: string | null;
			/** Description of the product. */
			description?: string | null;
			/** Price per unit in the major currency unit. */
			unitPrice?: (string | number) | null;
			/** Is product sold by the business. Allow this product or service to be added to Invoices. */
			isSold?: boolean | null;
			/** Is product bought by the business. Allow this product or service to be added to Bills. */
			isBought?: boolean | null;
			/** Is the product hidden from view by default. */
			isArchived?: boolean | null;
			/** When the product was created. */
			createdAt?: string | null;
			/** When the product was last modified. */
			modifiedAt?: string | null;
		} | null;
		/** Indicates whether the product was successfully deleted. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'products.create': {
		/** Product that was created. */
		product?: {
			/** Unique identifier for the product. */
			id?: string | null;
			/** Name of the product. */
			name?: string | null;
			/** Description of the product. */
			description?: string | null;
			/** Price per unit in the major currency unit. */
			unitPrice?: (string | number) | null;
			/** Is product sold by the business. Allow this product or service to be added to Invoices. */
			isSold?: boolean | null;
			/** Is product bought by the business. Allow this product or service to be added to Bills. */
			isBought?: boolean | null;
			/** Is the product hidden from view by default. */
			isArchived?: boolean | null;
			/** When the product was created. */
			createdAt?: string | null;
			/** When the product was last modified. */
			modifiedAt?: string | null;
		} | null;
		/** Indicates whether the product was successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'products.get': {
		/** Unique identifier for the product. */
		id?: string | null;
		/** Name of the product. */
		name?: string | null;
		/** Description of the product. */
		description?: string | null;
		/** Price per unit in the major currency unit. */
		unitPrice?: (string | number) | null;
		/** Is product sold by the business. Allow this product or service to be added to Invoices. */
		isSold?: boolean | null;
		/** Is product bought by the business. Allow this product or service to be added to Bills. */
		isBought?: boolean | null;
		/** Is the product hidden from view by default. */
		isArchived?: boolean | null;
		/** When the product was created. */
		createdAt?: string | null;
		/** When the product was last modified. */
		modifiedAt?: string | null;
	};
	'products.list': {
		/** List of products. */
		edges?: Array<{
			/** A product. */
			node?: {
				/** Unique identifier for the product. */
				id?: string | null;
				/** Name of the product. */
				name?: string | null;
				/** Description of the product. */
				description?: string | null;
				/** Price per unit in the major currency unit. */
				unitPrice?: (string | number) | null;
				/** Is product sold by the business. Allow this product or service to be added to Invoices. */
				isSold?: boolean | null;
				/** Is product bought by the business. Allow this product or service to be added to Bills. */
				isBought?: boolean | null;
				/** Is the product hidden from view by default. */
				isArchived?: boolean | null;
				/** When the product was created. */
				createdAt?: string | null;
				/** When the product was last modified. */
				modifiedAt?: string | null;
			} | null;
		}> | null;
		/** Information about pagination. */
		pageInfo?: {
			/** Current page number. */
			currentPage?: number | null;
			/** Total number of pages in the connection. */
			totalPages?: number | null;
			/** Total number of nodes in the connection. */
			totalCount?: number | null;
		} | null;
	};
	'products.update': {
		/** Product that was updated. */
		product?: {
			/** Unique identifier for the product. */
			id?: string | null;
			/** Name of the product. */
			name?: string | null;
			/** Description of the product. */
			description?: string | null;
			/** Price per unit in the major currency unit. */
			unitPrice?: (string | number) | null;
			/** Is product sold by the business. Allow this product or service to be added to Invoices. */
			isSold?: boolean | null;
			/** Is product bought by the business. Allow this product or service to be added to Bills. */
			isBought?: boolean | null;
			/** Is the product hidden from view by default. */
			isArchived?: boolean | null;
			/** When the product was created. */
			createdAt?: string | null;
			/** When the product was last modified. */
			modifiedAt?: string | null;
		} | null;
		/** Indicates whether the product was successfully patched. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'provinces.get': {
		/** [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) identifier. */
		code?: string | null;
		/** Plain-lanuage representaton. */
		name?: string | null;
	};
	'salesTaxes.archive': {
		/** Sales tax that was archived. */
		salesTax?: {
			/** The unique identifier for the sales tax. */
			id?: string | null;
			/** Name of the tax. */
			name?: string | null;
			/** A short form or code representing the sales tax. */
			abbreviation?: string | null;
			/** User defined description for the sales tax. */
			description?: string | null;
			/** The tax's issued identification number from a taxing authority. */
			taxNumber?: string | null;
			/** Display tax number beside the tax name on an invoice. */
			showTaxNumberOnInvoices?: boolean | null;
			/** Is a compound tax, or stacked tax. This tax is calculated on top of the subtotal and other tax amounts. */
			isCompound?: boolean | null;
			/** Is a recoverable tax. It is recoverable if you can deduct the tax that you as a business paid from the tax that you have collected. */
			isRecoverable?: boolean | null;
			/** Is the sales tax hidden from view by default. */
			isArchived?: boolean | null;
			/** When the sales tax was created. */
			createdAt?: string | null;
			/** When the sales tax was last modified. */
			modifiedAt?: string | null;
		} | null;
		/** Indicates whether the sales tax was successfully deleted. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'salesTaxes.create': {
		/** Sales tax that was created. */
		salesTax?: {
			/** The unique identifier for the sales tax. */
			id?: string | null;
			/** Name of the tax. */
			name?: string | null;
			/** A short form or code representing the sales tax. */
			abbreviation?: string | null;
			/** User defined description for the sales tax. */
			description?: string | null;
			/** The tax's issued identification number from a taxing authority. */
			taxNumber?: string | null;
			/** Display tax number beside the tax name on an invoice. */
			showTaxNumberOnInvoices?: boolean | null;
			/** Is a compound tax, or stacked tax. This tax is calculated on top of the subtotal and other tax amounts. */
			isCompound?: boolean | null;
			/** Is a recoverable tax. It is recoverable if you can deduct the tax that you as a business paid from the tax that you have collected. */
			isRecoverable?: boolean | null;
			/** Is the sales tax hidden from view by default. */
			isArchived?: boolean | null;
			/** When the sales tax was created. */
			createdAt?: string | null;
			/** When the sales tax was last modified. */
			modifiedAt?: string | null;
		} | null;
		/** Indicates whether the sales tax was successfully created. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'salesTaxes.get': {
		/** The unique identifier for the sales tax. */
		id?: string | null;
		/** Name of the tax. */
		name?: string | null;
		/** A short form or code representing the sales tax. */
		abbreviation?: string | null;
		/** User defined description for the sales tax. */
		description?: string | null;
		/** The tax's issued identification number from a taxing authority. */
		taxNumber?: string | null;
		/** Display tax number beside the tax name on an invoice. */
		showTaxNumberOnInvoices?: boolean | null;
		/** Is a compound tax, or stacked tax. This tax is calculated on top of the subtotal and other tax amounts. */
		isCompound?: boolean | null;
		/** Is a recoverable tax. It is recoverable if you can deduct the tax that you as a business paid from the tax that you have collected. */
		isRecoverable?: boolean | null;
		/** Is the sales tax hidden from view by default. */
		isArchived?: boolean | null;
		/** When the sales tax was created. */
		createdAt?: string | null;
		/** When the sales tax was last modified. */
		modifiedAt?: string | null;
	};
	'salesTaxes.list': {
		/** List of sales taxes. */
		edges?: Array<{
			/** A sales tax. */
			node?: {
				/** The unique identifier for the sales tax. */
				id?: string | null;
				/** Name of the tax. */
				name?: string | null;
				/** A short form or code representing the sales tax. */
				abbreviation?: string | null;
				/** User defined description for the sales tax. */
				description?: string | null;
				/** The tax's issued identification number from a taxing authority. */
				taxNumber?: string | null;
				/** Display tax number beside the tax name on an invoice. */
				showTaxNumberOnInvoices?: boolean | null;
				/** Is a compound tax, or stacked tax. This tax is calculated on top of the subtotal and other tax amounts. */
				isCompound?: boolean | null;
				/** Is a recoverable tax. It is recoverable if you can deduct the tax that you as a business paid from the tax that you have collected. */
				isRecoverable?: boolean | null;
				/** Is the sales tax hidden from view by default. */
				isArchived?: boolean | null;
				/** When the sales tax was created. */
				createdAt?: string | null;
				/** When the sales tax was last modified. */
				modifiedAt?: string | null;
			} | null;
		}> | null;
		/** Information about pagination. */
		pageInfo?: {
			/** Current page number. */
			currentPage?: number | null;
			/** Total number of pages in the connection. */
			totalPages?: number | null;
			/** Total number of nodes in the connection. */
			totalCount?: number | null;
		} | null;
	};
	'salesTaxes.update': {
		/** Sales tax that was patched. */
		salesTax?: {
			/** The unique identifier for the sales tax. */
			id?: string | null;
			/** Name of the tax. */
			name?: string | null;
			/** A short form or code representing the sales tax. */
			abbreviation?: string | null;
			/** User defined description for the sales tax. */
			description?: string | null;
			/** The tax's issued identification number from a taxing authority. */
			taxNumber?: string | null;
			/** Display tax number beside the tax name on an invoice. */
			showTaxNumberOnInvoices?: boolean | null;
			/** Is a compound tax, or stacked tax. This tax is calculated on top of the subtotal and other tax amounts. */
			isCompound?: boolean | null;
			/** Is a recoverable tax. It is recoverable if you can deduct the tax that you as a business paid from the tax that you have collected. */
			isRecoverable?: boolean | null;
			/** Is the sales tax hidden from view by default. */
			isArchived?: boolean | null;
			/** When the sales tax was created. */
			createdAt?: string | null;
			/** When the sales tax was last modified. */
			modifiedAt?: string | null;
		} | null;
		/** Indicates whether the sales tax was successfully patched. */
		didSucceed?: boolean | null;
		/** Mutation validation errors. */
		inputErrors?: Array<{
			/** Path to the input value. */
			path?: Array<string> | null;
			/** Error message. */
			message?: string | null;
			/** Error code. */
			code?: string | null;
		}> | null;
	};
	'users.getCurrent': {
		/** The unique identifier for the user. */
		id?: string | null;
		/** The user's first name. */
		firstName?: string | null;
		/** The user's last name. */
		lastName?: string | null;
		/** When the user was created. */
		createdAt?: string | null;
		/** When the user was last modified. */
		modifiedAt?: string | null;
	};
	'vendors.get': {
		/** Unique identifier for the customer. */
		id?: string | null;
		/** Name or business name of the vendor. */
		name?: string | null;
		/** The first name of the principal contact. */
		firstName?: string | null;
		/** The last name of the principal contact. */
		lastName?: string | null;
		/** User defined id for the vendor. Commonly referred to as Account Number. */
		displayId?: string | null;
		/** Toll-free number of the vendor. */
		tollFree?: string | null;
		/** Website address of the vendor. */
		website?: string | null;
		/** Internal notes about the vendor. */
		internalNotes?: string | null;
		/** When the vendor was created. */
		createdAt?: string | null;
		/** When the vendor was last modified. */
		modifiedAt?: string | null;
		/** Whether or not the vendor is archived. */
		isArchived?: boolean | null;
	};
	'vendors.list': {
		/** List of vendors. */
		edges?: Array<{
			/** A vendor. */
			node?: {
				/** Unique identifier for the customer. */
				id?: string | null;
				/** Name or business name of the vendor. */
				name?: string | null;
				/** The first name of the principal contact. */
				firstName?: string | null;
				/** The last name of the principal contact. */
				lastName?: string | null;
				/** User defined id for the vendor. Commonly referred to as Account Number. */
				displayId?: string | null;
				/** Toll-free number of the vendor. */
				tollFree?: string | null;
				/** Website address of the vendor. */
				website?: string | null;
				/** Internal notes about the vendor. */
				internalNotes?: string | null;
				/** When the vendor was created. */
				createdAt?: string | null;
				/** When the vendor was last modified. */
				modifiedAt?: string | null;
				/** Whether or not the vendor is archived. */
				isArchived?: boolean | null;
			} | null;
		}> | null;
		/** Information about pagination. */
		pageInfo?: {
			/** Current page number. */
			currentPage?: number | null;
			/** Total number of pages in the connection. */
			totalPages?: number | null;
			/** Total number of nodes in the connection. */
			totalCount?: number | null;
		} | null;
	};
};
