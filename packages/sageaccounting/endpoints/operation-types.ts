// Generated from SageAccounting's OpenAPI spec (https://developer.sage.com/accounting/apis/sagebusinesscloudaccounting/3.1.0/accounting.md,
// fetched 2026-12-12); sageaccounting-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type SageAccountingJsonValue =
	| null
	| boolean
	| number
	| string
	| SageAccountingJsonValue[]
	| { [key: string]: SageAccountingJsonValue | undefined };

export const SAGEACCOUNTING_OPERATION_IDS = [
	'addressRegions.get',
	'addressRegions.list',
	'addressTypes.get',
	'addressTypes.list',
	'addresses.create',
	'addresses.delete',
	'addresses.get',
	'addresses.list',
	'addresses.update',
	'analysisTypeCategories.create',
	'analysisTypeCategories.delete',
	'analysisTypeCategories.get',
	'analysisTypeCategories.list',
	'analysisTypeCategories.update',
	'analysisTypes.get',
	'analysisTypes.list',
	'analysisTypes.update',
	'artefactStatuses.get',
	'artefactStatuses.list',
	'attachmentContextTypes.get',
	'attachmentContextTypes.list',
	'attachments.create',
	'attachments.delete',
	'attachments.download',
	'attachments.get',
	'attachments.list',
	'attachments.update',
	'bankAccountTypes.get',
	'bankAccountTypes.list',
	'bankAccounts.create',
	'bankAccounts.delete',
	'bankAccounts.get',
	'bankAccounts.getBankFeed',
	'bankAccounts.list',
	'bankAccounts.update',
	'bankDeposits.create',
	'bankDeposits.delete',
	'bankDeposits.get',
	'bankDeposits.list',
	'bankOpeningBalances.create',
	'bankOpeningBalances.delete',
	'bankOpeningBalances.get',
	'bankOpeningBalances.list',
	'bankOpeningBalances.update',
	'bankReconciliations.create',
	'bankReconciliations.get',
	'bankReconciliations.list',
	'bankReconciliations.update',
	'bankTransfers.create',
	'bankTransfers.delete',
	'bankTransfers.get',
	'bankTransfers.list',
	'bankTransfers.update',
	'businessActivityTypes.get',
	'businessActivityTypes.list',
	'businessExchangeRates.create',
	'businessExchangeRates.delete',
	'businessExchangeRates.get',
	'businessExchangeRates.list',
	'businessExchangeRates.update',
	'businessSettings.get',
	'businessSettings.update',
	'businessTypes.get',
	'businessTypes.list',
	'businesses.get',
	'businesses.list',
	'businesses.update',
	'catalogItemTypes.get',
	'catalogItemTypes.list',
	'cisSettings.list',
	'cisSettings.update',
	'coaAccounts.get',
	'coaAccounts.list',
	'coaTemplates.get',
	'coaTemplates.list',
	'contactAllocations.create',
	'contactAllocations.delete',
	'contactAllocations.get',
	'contactAllocations.list',
	'contactAllocations.update',
	'contactOpeningBalanceTypes.get',
	'contactOpeningBalanceTypes.list',
	'contactOpeningBalances.create',
	'contactOpeningBalances.delete',
	'contactOpeningBalances.get',
	'contactOpeningBalances.list',
	'contactOpeningBalances.update',
	'contactPayments.create',
	'contactPayments.delete',
	'contactPayments.get',
	'contactPayments.list',
	'contactPayments.update',
	'contactPersonTypes.get',
	'contactPersonTypes.list',
	'contactPersons.create',
	'contactPersons.delete',
	'contactPersons.get',
	'contactPersons.list',
	'contactPersons.update',
	'contactTypes.get',
	'contactTypes.list',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'countries.get',
	'countries.list',
	'countriesOfRegistration.get',
	'countriesOfRegistration.list',
	'countryGroups.get',
	'countryGroups.list',
	'currencies.get',
	'currencies.list',
	'draftTaxReturns.create',
	'draftTaxReturns.delete',
	'draftTaxReturns.get',
	'draftTaxReturns.list',
	'emailSettings.get',
	'emailSettings.update',
	'euGoodsServicesTypes.get',
	'euGoodsServicesTypes.list',
	'euSalesDescriptions.get',
	'euSalesDescriptions.list',
	'exchangeRates.get',
	'exchangeRates.list',
	'financialSettings.get',
	'financialSettings.update',
	'hostedArtefactPaymentSettings.create',
	'hostedArtefactPaymentSettings.delete',
	'hostedArtefactPaymentSettings.get',
	'hostedArtefactPaymentSettings.list',
	'incomeTaxSettings.list',
	'invoiceSettings.get',
	'invoiceSettings.update',
	'journalCodeTypes.get',
	'journalCodeTypes.list',
	'journalCodes.create',
	'journalCodes.delete',
	'journalCodes.get',
	'journalCodes.list',
	'journalCodes.update',
	'journals.create',
	'journals.delete',
	'journals.get',
	'journals.list',
	'journals.reissue',
	'ledgerAccountClassifications.get',
	'ledgerAccountClassifications.list',
	'ledgerAccountOpeningBalances.create',
	'ledgerAccountOpeningBalances.delete',
	'ledgerAccountOpeningBalances.get',
	'ledgerAccountOpeningBalances.list',
	'ledgerAccountOpeningBalances.update',
	'ledgerAccountTypes.get',
	'ledgerAccountTypes.list',
	'ledgerAccounts.create',
	'ledgerAccounts.get',
	'ledgerAccounts.list',
	'ledgerAccounts.update',
	'ledgerEntries.get',
	'ledgerEntries.list',
	'legalFormTypes.get',
	'legalFormTypes.list',
	'liveExchangeRates.get',
	'liveExchangeRates.list',
	'openingBalanceJournals.create',
	'openingBalanceJournals.delete',
	'openingBalanceJournals.get',
	'openingBalanceJournals.list',
	'otherPayments.create',
	'otherPayments.delete',
	'otherPayments.get',
	'otherPayments.list',
	'otherPayments.update',
	'paymentMethods.get',
	'paymentMethods.list',
	'productSalesPriceTypes.create',
	'productSalesPriceTypes.delete',
	'productSalesPriceTypes.get',
	'productSalesPriceTypes.list',
	'productSalesPriceTypes.update',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.update',
	'purchaseCreditNotes.create',
	'purchaseCreditNotes.delete',
	'purchaseCreditNotes.get',
	'purchaseCreditNotes.list',
	'purchaseCreditNotes.release',
	'purchaseCreditNotes.update',
	'purchaseInvoices.create',
	'purchaseInvoices.delete',
	'purchaseInvoices.get',
	'purchaseInvoices.list',
	'purchaseInvoices.release',
	'purchaseInvoices.update',
	'purchaseQuickEntries.create',
	'purchaseQuickEntries.delete',
	'purchaseQuickEntries.get',
	'purchaseQuickEntries.list',
	'purchaseQuickEntries.update',
	'quickEntryTypes.get',
	'quickEntryTypes.list',
	'salesCreditNotes.create',
	'salesCreditNotes.delete',
	'salesCreditNotes.get',
	'salesCreditNotes.list',
	'salesCreditNotes.release',
	'salesCreditNotes.update',
	'salesEstimates.create',
	'salesEstimates.delete',
	'salesEstimates.get',
	'salesEstimates.list',
	'salesEstimates.update',
	'salesInvoices.create',
	'salesInvoices.delete',
	'salesInvoices.get',
	'salesInvoices.list',
	'salesInvoices.release',
	'salesInvoices.update',
	'salesQuickEntries.create',
	'salesQuickEntries.delete',
	'salesQuickEntries.get',
	'salesQuickEntries.list',
	'salesQuickEntries.update',
	'salesQuotes.create',
	'salesQuotes.delete',
	'salesQuotes.get',
	'salesQuotes.list',
	'salesQuotes.update',
	'serviceRateTypes.create',
	'serviceRateTypes.delete',
	'serviceRateTypes.get',
	'serviceRateTypes.list',
	'serviceRateTypes.update',
	'services.create',
	'services.delete',
	'services.get',
	'services.list',
	'services.update',
	'stockItems.create',
	'stockItems.delete',
	'stockItems.get',
	'stockItems.list',
	'stockItems.update',
	'stockMovementTypes.get',
	'stockMovementTypes.list',
	'stockMovements.create',
	'stockMovements.delete',
	'stockMovements.get',
	'stockMovements.list',
	'stockMovements.update',
	'taxDeterminations.list',
	'taxOffices.get',
	'taxOffices.list',
	'taxProfiles.get',
	'taxProfiles.list',
	'taxProfiles.update',
	'taxRates.create',
	'taxRates.delete',
	'taxRates.get',
	'taxRates.list',
	'taxRates.update',
	'taxReturnFrequencies.get',
	'taxReturnFrequencies.list',
	'taxReturns.get',
	'taxReturns.list',
	'taxReturns.requestObligationPeriods',
	'taxSchemes.get',
	'taxSchemes.list',
	'taxTypes.get',
	'taxTypes.list',
	'transactionTypes.get',
	'transactionTypes.list',
	'transactions.get',
	'transactions.list',
	'trialBalance.get',
	'unallocatedArtefacts.get',
	'unallocatedArtefacts.list',
	'user.get',
	'user.update',
] as const;

export type SageAccountingOperationId =
	(typeof SAGEACCOUNTING_OPERATION_IDS)[number];

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Contacts`: Restricted Access, Full Access */
export type SageAccountingAddress = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The first line of the address */
	address_line_1?: string | null;
	/** The second line of the address */
	address_line_2?: string | null;
	/** The address town/city */
	city?: string | null;
	/** The address postal code/zipcode */
	postal_code?: string | null;
	country?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	bank_account?: SageAccountingBase | null;
	contact?: SageAccountingBase | null;
	address_type?: SageAccountingBase | null;
	/** The custom name of the address */
	name?: string | null;
	/** The address state/province/region */
	region?: string | null;
	country_group?: SageAccountingBase | null;
	/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
	is_main_address?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 */
export type SageAccountingAddressRegion = {
	/** The unique identifier for the item */
	id?: string | null;
	/** Display text for the item */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The code of the address region */
	code?: string | null;
	/** The name of the address region */
	name?: string | null;
};

export type SageAccountingAllocatedArtefact = {
	/** The unique identifier for the item */
	id?: string | null;
	artefact?: SageAccountingGeneric | null;
	/** The allocated amount */
	amount?: number | null;
};

export type SageAccountingAllocatedPaymentArtefact = {
	/** The unique identifier for the item */
	id?: string | null;
	artefact?: SageAccountingGeneric | null;
	/** The allocated amount */
	amount?: number | null;
	/** The allocated discount */
	discount?: number | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Settings`: Full Access */
export type SageAccountingAnalysisType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The areas for which the analysis type is available */
	active_areas?: Array<SageAccountingJsonValue> | null;
	/** The analysis type level */
	analysis_type_level?: Array<SageAccountingJsonValue> | null;
	/** The analysis type categories for the analysis type */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeCategory> | null;
	/** The name of the analysis type */
	name?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Settings`: Full Access */
export type SageAccountingAnalysisTypeCategory = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The code for the analysis type category */
	code?: string | null;
	/** The name of the analysis type category */
	name?: string | null;
	/** The combined_id of the analysis type category */
	combined_id?: string | null;
	analysis_type?: SageAccountingBase | null;
};

export type SageAccountingAnalysisTypeLineItem = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	analysis_type?: SageAccountingAnalysisType | null;
};

export type SageAccountingArtefactDetailedTaxAnalysis = {
	tax_rates_breakdown?: SageAccountingArtefactDetailedTaxAnalysisBreakdown | null;
	/** The total net amount for all tax rates */
	total_net?: number | null;
	/** The total tax amount for all tax rates */
	total_tax?: number | null;
	/** The total amount for all tax rates */
	total?: number | null;
	/** The total amount relating to goods for all tax rates */
	total_goods_amount?: number | null;
	/** The total amount relating to services for all tax rates */
	total_services_amount?: number | null;
	/** The base currency total net amount for all tax rates */
	base_currency_total_net?: number | null;
	/** The base currency total tax amount for all tax rates */
	base_currency_total_tax?: number | null;
	/** The total base currency amount for all tax rates */
	base_currency_total?: number | null;
	/** The total base currency amount relating to goods for all tax rates */
	base_currency_total_goods_amount?: number | null;
	/** The total base currency amount relating to services for all tax rates */
	base_currency_total_services_amount?: number | null;
	/** The total retailer tax amount for all tax rates */
	total_retailer_tax?: number | null;
};

export type SageAccountingArtefactDetailedTaxAnalysisBreakdown = {
	tax_rate?: SageAccountingTaxRate | null;
	/** The tax rate name */
	name?: string | null;
	/** The tax rate percentage */
	percentage?: number | null;
	/** The net amount for the tax rate */
	net_amount?: number | null;
	/** The tax amount for the tax rate */
	tax_amount?: number | null;
	/** The retailer tax amount for the tax rate */
	retail_tax_amount?: number | null;
	/** The total amount for the tax rate */
	total_amount?: number | null;
	/** The total amount for the tax rate relating to goods */
	goods_amount?: number | null;
	/** The total amount for the tax rate relating to services */
	services_amount?: number | null;
	/** The base currency net amount for the tax rate */
	base_currency_net_amount?: number | null;
	/** The base currency tax amount for the tax rate */
	base_currency_tax_amount?: number | null;
	/** The base currency total amount for the tax rate */
	base_currency_total_amount?: number | null;
	/** The total base currency amount for the tax rate relating to goods */
	base_currency_goods_amount?: number | null;
	/** The total base currency amount for the tax rate relating to services */
	base_currency_services_amount?: number | null;
};

export type SageAccountingArtefactTaxAnalysis = {
	tax_rate?: SageAccountingBase | null;
	/** The net amount for the tax rate */
	net_amount?: number | null;
	/** The tax amount for the tax rate */
	tax_amount?: number | null;
	/** The total amount for the tax rate */
	total_amount?: number | null;
	/** The total amount for the tax rate relating to goods */
	goods_amount?: number | null;
	/** The total amount for the tax rate relating to services */
	service_amount?: number | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Sales`: Read Only, Restricted Access, Full Access *… */
export type SageAccountingAttachment = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The base64 encoded representation of the file */
	file?: string | null;
	/** The mime type of the attachment */
	mime_type?: string | null;
	/** The description of the attachment */
	description?: string | null;
	/** The file extension of the attachment */
	file_extension?: string | null;
	transaction?: SageAccountingBase | null;
	/** The file size of the attachment in Bytes */
	file_size?: number | null;
	/** The file name of the attachment */
	file_name?: string | null;
	/** The file path of the attachment */
	$file_path?: string | null;
	attachment_context_type?: SageAccountingBase | null;
	attachment_context?: SageAccountingBase | null;
	/** Flag to determine whether the attachment should be visible to customers */
	is_public?: boolean | null;
	/** The datetime when the attachment was created */
	created_at?: string | null;
	/** The datetime when the attachment was last updated */
	updated_at?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Bank`: Full Access */
export type SageAccountingBankAccount = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	bank_account_details?: SageAccountingBankAccountDetails | null;
	ledger_account?: SageAccountingBase | null;
	bank_account_type?: SageAccountingBase | null;
	/** The bank account balance */
	balance?: number | null;
	main_address?: SageAccountingAddress | null;
	main_contact_person?: SageAccountingBankAccountContact | null;
	/** The nominal code of the bank account */
	nominal_code?: number | null;
	/** Indicates whether or not the bank account can be edited */
	editable?: boolean | null;
	/** Indicates whether or not the bank account can be deleted */
	deletable?: boolean | null;
	journal_code?: SageAccountingJournalCode | null;
	default_payment_method?: SageAccountingBase | null;
	/** The GIFI code of the bank ledger account' GIFI is short for The General Index of Financial Information and it lets the CRA validate tax information electronically instead of manually. Information from financial statements is categorized under the appropriate 4-digit-long GIFI code and entered on… */
	gifi_code?: number | null;
	/** Indicates whether the Bank account is active or inactive. */
	is_active?: boolean | null;
	currency?: SageAccountingBase | null;
};

export type SageAccountingBankAccountContact = {
	/** The name of the contact */
	name?: string | null;
	/** The job title of the contact */
	job_title?: string | null;
	/** The telephone of the contact */
	telephone?: string | null;
	/** The mobile of the contact */
	mobile?: string | null;
	/** The email of the contact */
	email?: string | null;
	/** The fax number of the contact */
	fax?: string | null;
};

export type SageAccountingBankAccountDetails = {
	/** The account name */
	account_name?: string | null;
	/** The account number */
	account_number?: string | null;
	/** The sort code */
	sort_code?: string | null;
	/** The bic */
	bic?: string | null;
	/** The iban */
	iban?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Bank`: Full Access */
export type SageAccountingBankDeposit = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	from_bank_account?: SageAccountingBankAccount | null;
	to_bank_account?: SageAccountingBankAccount | null;
	/** User generated date of transaction, not necessarily when it was created */
	date?: string | null;
	/** Reference */
	reference?: string | null;
	/** Cash total in the deposit */
	cash_amount?: number | null;
	/** Cheque total in the deposit */
	cheque_amount?: number | null;
	/** Total of cash and cheques in the deposit */
	total_amount?: number | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the areas `Settings` and `Bank`: Full Access */
export type SageAccountingBankOpeningBalance = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	bank_account?: SageAccountingBase | null;
	/** The date of the opening balance */
	date?: string | null;
	/** The debit amount of the opening balance */
	debit?: number | null;
	/** The credit amount of the opening balance */
	credit?: number | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Bank`: Full Access */
export type SageAccountingBankReconciliation = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	bank_account?: SageAccountingBase | null;
	/** The date of the bank reconciliation */
	statement_date?: string | null;
	/** The statement end balance for the reconciliation */
	statement_end_balance?: number | null;
	/** A reference for the bank reconciliation */
	reference?: string | null;
	/** The total amount received */
	total_received?: number | null;
	/** The total amount paid */
	total_paid?: number | null;
	/** The starting balance of the bank reconciliation */
	starting_balance?: number | null;
	/** The closing balance of the bank reconciliation */
	closing_balance?: number | null;
	/** The reconciled balance of the bank reconciliation */
	reconciled_balance?: number | null;
	/** The difference between the statement end balance and the reconciled balance */
	balance_difference?: number | null;
	status?: SageAccountingBankReconciliationStatus | null;
};

export type SageAccountingBankReconciliationStatus = {
	/** The bank reconciliation status id */
	id?: string | null;
	/** The bank reconciliation status name */
	displayed_as?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Bank`: Full Access, Restricted Access */
export type SageAccountingBankTransfer = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	from_bank_account?: SageAccountingBankAccount | null;
	to_bank_account?: SageAccountingBankAccount | null;
	/** The date of the bank transfer */
	date?: string | null;
	/** The reference for the bank transfer */
	reference?: string | null;
	/** The amount of the bank transfer */
	amount?: number | null;
	/** The description for the bank transfer */
	description?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 */
export type SageAccountingBase = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
};

export type SageAccountingBaseJournalLine = {
	/** The unique identifier for the item */
	id?: string | null;
	ledger_account?: SageAccountingLedgerAccount | null;
	/** A description of the journal line */
	details?: string | null;
	/** The debit amount of the journal line */
	debit?: number | null;
	/** The credit amount of the journal line */
	credit?: number | null;
};

/** Returns all Businesses */
export type SageAccountingBusiness = {
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Display text for the item */
	displayed_as?: string | null;
	/** The unique identifier for the business */
	id?: string | null;
	/** The name of the business */
	name?: string | null;
	/** The first line of the business address */
	address_line_1?: string | null;
	/** The first line of the business address */
	address_line_2?: string | null;
	/** The business address town/city */
	city?: string | null;
	/** The business address postal code/zipcode */
	postal_code?: string | null;
	country?: SageAccountingCountry | null;
	/** The business address state/province/region */
	region?: string | null;
	/** The telephone of the business */
	telephone?: string | null;
	/** The mobile of the business */
	mobile?: string | null;
	/** The website of the business */
	website?: string | null;
	/** Indicates whether the business is for demo purposes */
	is_demo?: boolean | null;
	/** Identifies a business as being based in Northern Ireland. <i>only applicable to UK business</i> */
	ni_based?: boolean | null;
	/** The business subscriptions */
	subscriptions?: Array<SageAccountingSubscription> | null;
};

/** BusinessActivityType model */
export type SageAccountingBusinessActivityType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Settings`: Full Access */
export type SageAccountingBusinessExchangeRate = {
	/** Display text for the item */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The exchange rate */
	rate?: number | null;
	/** The inverse exchange rate */
	inverse_rate?: number | null;
	base_currency?: SageAccountingBase | null;
	currency?: SageAccountingBase | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Settings`: Full Access */
export type SageAccountingBusinessSettings = {
	/** The path for the resource */
	$path?: string | null;
	/** SIRET Number (France only) */
	siret?: string | null;
	/** Member of Approved Management Centres (France only) */
	management_centre_member?: boolean | null;
	/** RCS Number (France only) */
	rcs_number?: string | null;
	/** Share Capital (France only) */
	share_capital?: number | null;
	business_activity_type?: SageAccountingBusinessActivityType | null;
	legal_form_type?: SageAccountingLegalFormType | null;
	/** Auxiliary Accounts Visible (France & Spain only) */
	auxiliary_accounts_visible?: boolean | null;
	default_ledger_accounts?: SageAccountingDefaultLedgerAccounts | null;
	business_type?: SageAccountingBusinessType | null;
	country_of_registration?: SageAccountingBase | null;
	/** The timestamp on which the business was created. This can be the timestamp of the initial creation or the latest business reset. */
	business_created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Quick Start Wizard completion */
	wizard_complete?: boolean | null;
};

/** BusinessType model */
export type SageAccountingBusinessType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The name of the business type */
	name?: string | null;
	/** The description of the business type */
	description?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇬🇧, * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇬🇧, ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Settings`: Full Access */
export type SageAccountingCisSettings = {
	/** The path for the resource */
	$path?: string | null;
	/** Unique Tax Reference, format should match ########## (10 digits) e.g. 1234567890 */
	unique_tax_reference?: string | null;
	/** Contractor status */
	contractor?: boolean | null;
	/** Subcontractor status */
	subcontractor?: boolean | null;
	/** Accounts Office Reference, format should match ###PX???????? e.g. 123PA1234567A or 123PA12345678 */
	accounts_office_reference?: string | null;
	/** PAYE Reference, format should match ###/X?##### e.g. 123/A45678 or 123/AB45678 */
	paye_reference?: string | null;
	tax_rate?: SageAccountingBase | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 */
export type SageAccountingCoaAccount = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	ledger_account_group?: SageAccountingCoaGroupType | null;
	/** The name for the COA account */
	name?: string | null;
	/** The system control name for the COA account. System control names are used in Accounting to identify the correct ledger account for booking taxes etc. */
	control_name?: string | null;
	/** The nominal code of the COA account */
	nominal_code?: number | null;
	ledger_account_type?: SageAccountingBase | null;
	ledger_account_classification?: SageAccountingBase | null;
	tax_rate?: SageAccountingBase | null;
	/** Indicates whether the default tax rate is fixed or may be changed per transaction */
	fixed_tax_rate?: boolean | null;
	/** Indicates whether the COA account is flagged for CIS Materials */
	cis_materials?: boolean | null;
	/** Indicates whether the COA account is flagged for CIS Labour */
	cis_labour?: boolean | null;
};

export type SageAccountingCoaGroupType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 */
export type SageAccountingCoaTemplate = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name for the COA template */
	name?: string | null;
	country?: SageAccountingBase | null;
};

export type SageAccountingComponentTaxRate = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name of the tax rate */
	name?: string | null;
	/** The agency name (US Only) */
	agency?: string | null;
	/** The current tax rate percentage */
	percentage?: number | null;
	/** The tax rate percentage and date ranges they apply to */
	percentages?: Array<SageAccountingTaxRatePercentage> | null;
	/** Indicates whether the tax rate is displayed in the application */
	is_visible?: boolean | null;
	/** Indicates if tax rate is a retailer rate or not */
	retailer?: boolean | null;
	/** Indicates whether a tax rate can be edited */
	editable?: boolean | null;
	/** Indicates whether a tax rate can be deleted */
	deletable?: boolean | null;
	/** Indicates whether the tax rate is made up of component tax rates */
	is_combined_rate?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Contacts`: Restricted Access, Full Access */
export type SageAccountingContact = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The contact balance */
	balance?: number | null;
	/** The type of the contact. It has to be either CUSTOMER or VENDOR */
	contact_types?: Array<SageAccountingBase> | null;
	/** The contact's full name or business name */
	name?: string | null;
	/** Unique reference for the contact */
	reference?: string | null;
	default_sales_ledger_account?: SageAccountingLedgerAccount | null;
	default_sales_tax_rate?: SageAccountingBase | null;
	default_purchase_ledger_account?: SageAccountingLedgerAccount | null;
	/** The VAT registration number of the contact. The format will be validated. */
	tax_number?: string | null;
	/** The notes for the contact */
	notes?: string | null;
	/** The locale for the contact */
	locale?: string | null;
	main_address?: SageAccountingAddress | null;
	delivery_address?: SageAccountingAddress | null;
	main_contact_person?: SageAccountingContactPerson | null;
	bank_account_details?: SageAccountingBankAccountDetails | null;
	/** Custom credit limit amount for the contact <i>not applicable to Start</i> */
	credit_limit?: number | null;
	/** Custom credit days for the contact. If returned as null in a GET response, you may want to GET /invoice_settings and use 'customer_credit_days'/'vendor_credit_days' as default/fallback according to your use case. */
	credit_days?: number | null;
	/** Credit terms options determine how invoice due dates are calculated. Options include: end of next month, a delay of supplier credit_days and immediately. Only: month_end_invoice, date_from_invoice, immediate_invoice, month_end_payment, date_from_payment, immediate_payment are valid values. If… */
	credit_terms?: string | null;
	/** Custom terms and conditions for the contact. If set will override global /invoice_settings default terms and conditions. <i>Customers only</i> */
	credit_terms_and_conditions?: string | null;
	product_sales_price_type?: SageAccountingBase | null;
	/** Used when importing contacts from external sources */
	source_guid?: string | null;
	currency?: SageAccountingBase | null;
	/** Auxiliary reference. Previously used for German "Kreditorennummer" and "Debitorennummer" */
	aux_reference?: string | null;
	/** The registered number of the contact's business. Only used for German businesses and represents the "Steuernummer" there (not the "USt-ID"). */
	registered_number?: string | null;
	/** Indicates whether the contact can be deleted successfully */
	deletable?: boolean | null;
	tax_treatment?: SageAccountingContactTaxTreatment | null;
	/** The email address for the given contact */
	email?: string | null;
	/** <b>France:</b> The tax calculation method used to define tax treatment <i>Vendors only</i> <b>Spain:</b> Defines if contact is a retailer and tax is subject to Recargo de Equivalencia <i>Customers only</i> <b>United Kingdom:</b> Defines if contact tax treatment is domestic reverse charge… */
	tax_calculation?: string | null;
	/** Auxiliary account - used when auxiliary accounting is enabled in business settings. <i>Available only in Spain and France</i> */
	auxiliary_account?: string | null;
	/** General Data Protection Regulation (GDPR) came into effect on 25th May 2018. It introduces new rules for how business owners manage their contacts' personal data. When this field returns 'true', means that the contact has been requested to be obfuscated and you can not create any artifact (sales… */
	gdpr_obfuscated?: boolean | null;
	/** Identifies a contact as being a system contact used for processing specific transaction types and reserved specifically for those transaction types such as tax return payments/refunds. */
	system?: boolean | null;
	/** Indicates whether the contact is associated with any unfinished recurring invoices */
	has_unfinished_recurring_invoices?: boolean | null;
	/** Identifies a contact as being registered as CIS.<i>only applicable to UK business</i> */
	cis_registered?: boolean | null;
	/** Identifies a contact as being based in Northern Ireland. */
	ni_based?: boolean | null;
	/** Identifies a contact as being active */
	is_active?: boolean | null;
	/** Identifies a contact as being based in Great Britain. */
	gb_based?: boolean | null;
	cis_settings?: SageAccountingContactCisSettings | null;
	/** Identifies a contact should be blocked due to destination vat */
	destination_vat_blocking?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the areas `Sales`, `Purchases`, and `Contacts`: Full Access */
export type SageAccountingContactAllocation = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The date the allocation was made */
	date?: string | null;
	contact?: SageAccountingBase | null;
	/** The payment lines of the payment */
	allocated_artefacts?: Array<SageAccountingAllocatedArtefact> | null;
};

export type SageAccountingContactCisDeductionRate = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
};

export type SageAccountingContactCisSettings = {
	/** the CIS name for the Contact */
	registered_cis_name?: string | null;
	/** The CIS Verification number for the contact */
	subcontractor_verification_number?: string | null;
	deduction_rate?: SageAccountingContactCisDeductionRate | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the areas `Settings`, `Sales`, and `Purchases`: Full Access */
export type SageAccountingContactOpeningBalance = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	contact_opening_balance_type?: SageAccountingBase | null;
	contact?: SageAccountingBase | null;
	/** The date of the opening balance */
	date?: string | null;
	/** The reference for the opening balance */
	reference?: string | null;
	/** A description of the opening balance */
	details?: string | null;
	/** The net amount of the opening balance */
	net_amount?: number | null;
	tax_rate?: SageAccountingBase | null;
	/** The tax amount of the opening balance */
	tax_amount?: number | null;
	/** The tax breakdown for the opening balance */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount of the opening balance */
	total_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the opening balance */
	exchange_rate?: number | null;
	/** The net amount of the opening balance in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the opening balance in base currency */
	base_currency_tax_amount?: number | null;
	/** The tax breakdown for the opening balance in base currency */
	base_currency_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount of the opening balance in base currency */
	base_currency_total_amount?: number | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Bank`: Restricted Access, Full Access */
export type SageAccountingContactPayment = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	payment_method?: SageAccountingBase | null;
	contact?: SageAccountingBase | null;
	bank_account?: SageAccountingBase | null;
	/** The date the payment was made */
	date?: string | null;
	/** The net amount of the payment */
	net_amount?: number | null;
	/** The tax amount of the payment */
	tax_amount?: number | null;
	/** The total amount of the payment */
	total_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate of the payment */
	exchange_rate?: number | null;
	/** The net amount of the payment in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the payment in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the payment in base currency */
	base_currency_total_amount?: number | null;
	/** The currency conversion charges in base currency */
	base_currency_currency_charge?: number | null;
	/** A reference for the payment Note: An upper length limit of 25 or 40 characters is imposed conditionally and may not apply in every request. A hard upper limit of 255 characters is imposed by the storage layer, though. */
	reference?: string | null;
	/** The allocated artefacts */
	allocated_artefacts?: Array<SageAccountingAllocatedPaymentArtefact> | null;
	tax_rate?: SageAccountingBase | null;
	payment_on_account?: SageAccountingPaymentOnAccount | null;
	/** Indicates whether payment can be edited */
	editable?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Contacts`: Restricted Access, Full Access */
export type SageAccountingContactPerson = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The contact person types for the contact person. Get possible types by retrieving all available contact person types . */
	contact_person_types?: Array<SageAccountingContactPersonType> | null;
	/** The name of the contact person */
	name?: string | null;
	/** The job title of the contact person */
	job_title?: string | null;
	/** The telephone number of the contact person */
	telephone?: string | null;
	/** The mobile number of the contact person */
	mobile?: string | null;
	/** The email address of the contact person */
	email?: string | null;
	/** The fax number of the contact person */
	fax?: string | null;
	/** Indicates whether this is the main contact person. Per contact, only one main contact can be selected. */
	is_main_contact?: boolean | null;
	address?: SageAccountingBase | null;
	/** Indicates whether this contact person is a preferred contact */
	is_preferred_contact?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 */
export type SageAccountingContactPersonType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
};

export type SageAccountingContactTaxTreatment = {
	/** Indicates a contact where home country tax rules should be applied */
	home_tax?: boolean | null;
	/** Indicates a contact where EC tax rules should be applied */
	eu_tax_registered?: boolean | null;
	/** Indicates an EU contact without a tax number - home tax rules should be applied */
	eu_not_tax_registered?: boolean | null;
	/** Indicates a contact where rest of world tax rules should be applied */
	rest_of_world_tax?: boolean | null;
	/** Indicates a contact where import rules should be appliedOnly used for suppliers and FR, ES, IE and UK businesses */
	is_importer?: boolean | null;
};

export type SageAccountingCountry = {
	/** The unique identifier for the country */
	id?: string | null;
	/** Display text for the country */
	displayed_as?: string | null;
};

export type SageAccountingDefaultLedgerAccounts = {
	bank_charges_ledger_account?: SageAccountingBase | null;
	bank_interest_received_ledger_account?: SageAccountingBase | null;
	bank_interest_charges_paid_ledger_account?: SageAccountingBase | null;
	exchange_rate_gains_ledger_account?: SageAccountingBase | null;
	exchange_rate_losses_ledger_account?: SageAccountingBase | null;
	sales_ledger_account?: SageAccountingBase | null;
	sales_discount_ledger_account?: SageAccountingBase | null;
	purchase_ledger_account?: SageAccountingBase | null;
	purchase_discount_ledger_account?: SageAccountingBase | null;
	product_sales_ledger_account?: SageAccountingBase | null;
	product_purchase_ledger_account?: SageAccountingBase | null;
	service_sales_ledger_account?: SageAccountingBase | null;
	service_purchase_ledger_account?: SageAccountingBase | null;
	stock_purchase_ledger_account?: SageAccountingBase | null;
	other_receipt_ledger_account?: SageAccountingBase | null;
	other_payment_ledger_account?: SageAccountingBase | null;
	customer_receipt_discount_ledger_account?: SageAccountingBase | null;
	vendor_payment_discount_ledger_account?: SageAccountingBase | null;
	carriage_ledger_account?: SageAccountingBase | null;
};

export type SageAccountingDefaultMessages = {
	/** The message type defined against a given message (example of this is invoice) */
	message_type?: string | null;
	/** The locale for a given message */
	locale?: string | null;
	/** The message for a given message type and locale */
	message?: string | null;
};

/** DraftTaxReturn model */
export type SageAccountingDraftTaxReturn = {
	/** The unique identifier for the item */
	id?: string | null;
	/** Display text for the item, includes the period the tax return covers. */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The tax return number. */
	tax_return_number?: string | null;
	/** The tax return from date. This is the start date of the period the tax return covers. */
	period_start_date?: string | null;
	/** The tax return to date. This is the end date of the period the tax return covers. */
	period_end_date?: string | null;
	/** The tax return total amount. */
	total_amount?: number | null;
	/** The tax return paid status. */
	paid?: boolean | null;
	status?: SageAccountingTaxReturnStatus | null;
	tax_return_type?: SageAccountingTaxReturnType | null;
	/** The tax return id. */
	tax_return_id?: number | null;
	/** Date when the tax return was submitted */
	submitted_date?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Settings`: Full Access */
export type SageAccountingEmailSettings = {
	/** The default email messages for the businesses per message type and locale. */
	default_messages?: Array<SageAccountingDefaultMessages> | null;
	/** Indicates whether PDFs are always attached as part of sending emails for a business */
	pdf_attached?: boolean | null;
	/** Indicates whether the user should always be sent a copy when sending a document via email */
	send_bcc?: boolean | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 */
export type SageAccountingEuSalesDescription = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Settings`: Full Access */
export type SageAccountingFinancialSettings = {
	/** The api path for this item */
	$path?: string | null;
	/** The financial year end date of the business */
	year_end_date?: string | null;
	/** The year end lockdown date of the business */
	year_end_lockdown_date?: string | null;
	/** Indicates the accounting type of a business, it can be accrual or cash based */
	accounting_type?: string | null;
	/** The accounts start date of the business */
	accounts_start_date?: string | null;
	base_currency?: SageAccountingBase | null;
	/** Indicates whether multi-currency is enabled for the business */
	multi_currency_enabled?: boolean | null;
	/** Indicates whether to use live or business defined exchange rates */
	use_live_exchange_rates?: boolean | null;
	/** Indicates the UK Making Tax Digital for VAT activation status */
	mtd_activation_status?: string | null;
	/** Indicates whether UK Making Tax Digital for VAT is currently connected */
	mtd_connected?: boolean | null;
	/** Indicates when a UK business enabled UK Making Tax Digital for VAT, nil if not enabled or non-uk */
	mtd_authenticated_date?: string | null;
	tax_scheme?: SageAccountingTaxScheme | null;
	tax_return_frequency?: SageAccountingBase | null;
	/** The tax number */
	tax_number?: string | null;
	/** The number for various tax report submissions */
	general_tax_number?: string | null;
	tax_office?: SageAccountingBase | null;
	/** The default IRPF rate */
	default_irpf_rate?: number | null;
	/** The tax percentage that applies to flat rate tax schemes. */
	flat_rate_tax_percentage?: number | null;
	/** The partial recoverable tax rate (Canada only) */
	recoverable_percentage?: number | null;
	/** The method of collection for tax on sales. Allowed values - "invoice", "cash". */
	sales_tax_calculation?: string | null;
	/** The method of collection for tax on purchases. Allowed values - "invoice", "cash". */
	purchase_tax_calculation?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Indicates whether to use postponed accounting or not */
	postponed_accounting?: boolean | null;
	/** Indicates whether to use destination vat or not */
	destination_vat?: boolean | null;
};

export type SageAccountingFooterDetails = {
	/** The pdf footer details for column 1 */
	column_1?: string | null;
	/** The pdf footer details for column 2 */
	column_2?: string | null;
	/** The pdf footer details for column 3 */
	column_3?: string | null;
};

export type SageAccountingGeneric = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Sales`: Full Access, Restricted Access */
export type SageAccountingHostedArtefactPaymentSetting = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The sageone_guid of the object you are disabling card payments for. */
	object_guid?: string | null;
	/** The flag to disable online payments. */
	disable_payment?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Settings`: Full Access */
export type SageAccountingInvoiceSettings = {
	/** The path for the resource */
	$path?: string | null;
	/** The next invoice number */
	next_invoice_number?: number | null;
	/** The next credit note number */
	next_credit_note_number?: number | null;
	/** Indicates whether to use separate or combined number sequences for invoices and credit notes */
	separate_invoice_credit_note_numbering?: boolean | null;
	/** The prefix to use for sales invoices */
	sales_invoice_number_prefix?: string | null;
	/** The prefix to use for sales credit notes */
	sales_credit_note_number_prefix?: string | null;
	/** The default terms and conditions to include on invoices */
	invoice_terms_and_conditions?: string | null;
	/** The default notes to include on invoices */
	default_note_on_invoice?: string | null;
	/** The default notes to include on credit notes */
	default_note_on_credit_note?: string | null;
	/** The default notes to include on estimates */
	default_note_on_estimate?: string | null;
	/** The default notes to include on quotes */
	default_note_on_quote?: string | null;
	/** The next quote number */
	next_quote_number?: number | null;
	/** The prefix to use for sales quotes */
	quote_number_prefix?: string | null;
	/** The prefix to use for sales estimates */
	estimate_number_prefix?: string | null;
	/** The default number of days before quotes expire */
	quote_default_days_to_expiry?: number | null;
	/** The default number of days before estimates expire */
	estimate_default_days_to_expiry?: number | null;
	/** The default terms and conditions to include on quotes */
	quote_terms_and_conditions?: string | null;
	/** The default terms and conditions to include on estimates */
	estimate_terms_and_conditions?: string | null;
	/** The default terms and conditions to include on delivery notes */
	delivery_note_terms_and_conditions?: string | null;
	/** Indicates whether to include the signature lines on delivery notes */
	delivery_note_show_signature?: boolean | null;
	/** Indicates whether to include the picked column on delivery notes */
	delivery_note_show_picked?: boolean | null;
	/** Indicates whether to include the document notes on delivery notes */
	delivery_note_show_notes?: boolean | null;
	/** Indicates whether to include contact details on delivery notes */
	delivery_note_show_contact_details?: boolean | null;
	/** The prefix to use for quick entries */
	quick_entry_prefix?: string | null;
	/** The percentage charge applied to late payment of invoices (France only) */
	late_payment_percentage?: number | null;
	/** The percentage applied to late payment of invoices (France only) */
	prompt_payment_percentage?: number | null;
	/** Indicates whether to include auto entrepreneur details on invoices (France only) */
	show_auto_entrepreneur?: boolean | null;
	/** Indicates whether to include insurance details on invoices (France only) */
	show_insurance?: boolean | null;
	insurer?: SageAccountingContact | null;
	/** The insurance area to be displayed on invoices (France only) */
	insurance_area?: string | null;
	/** The insurance type to be displayed on invoices (France only) */
	insurance_type?: string | null;
	/** The insurance mention to be displayed on invoices (France only) */
	insurance_text?: string | null;
	payment_bank_account?: SageAccountingBase | null;
	/** The sales corrective invoice number prefix (Spain only) */
	sales_corrective_invoice_number_prefix?: string | null;
	/** The next sales corrective invoice number */
	next_sales_corrective_invoice_number?: number | null;
	document_headings?: SageAccountingInvoiceSettingsDocumentHeadings | null;
	line_item_titles?: SageAccountingInvoiceSettingsLineItemTitles | null;
	footer_details?: SageAccountingFooterDetails | null;
	print_contact_details?: SageAccountingPrintContactDetails | null;
	print_statements?: SageAccountingPrintStatements | null;
	/** The default delay within which the business' customer has to pay an invoice Prefer the (customer) contact's attribute 'credit_days' over this setting to calculate an invoice's date of payment; only if null, use this as default. */
	customer_credit_days?: number | null;
	/** The default delay within which the business has to pay any vendor's invoice Prefer the specific (vendor) contact's attribute 'credit_days' over this setting; only if null, use this as default. */
	vendor_credit_days?: number | null;
	/** The default credit terms options determine how invoice due dates are calculated. Options include: end of next month, a delay of customer credit_days and immediately. Only: month_end_invoice, date_from_invoice, immediate_invoice are valid values. Prefer the (customer) contact's credit terms over… */
	customer_credit_terms?: string | null;
	/** The default credit terms options determine how invoice due dates are calculated. Options include: end of next month, a delay of supplier credit_days and immediately. Only: month_end_payment, date_from_payment, immediate_payment are valid values. Prefer the (vendor) contact's credit terms over… */
	vendor_credit_terms?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
};

export type SageAccountingInvoiceSettingsDocumentHeadings = {
	/** The customisable sales invoice document header */
	sales_invoice?: string | null;
	/** The customisable sales credit note document header */
	sales_credit_note?: string | null;
	/** The customisable sales corrective invoice document header */
	sales_corrective_invoice?: string | null;
	/** The customisable sales quote document header */
	sales_quote?: string | null;
	/** The customisable sales estimate document header */
	sales_estimate?: string | null;
	/** The customisable pro forma document header */
	pro_forma?: string | null;
	/** The customisable remittance advice document header */
	remittance_advice?: string | null;
	/** The customisable statement document header */
	statement?: string | null;
	/** The customisable delivery note document header */
	delivery_note?: string | null;
};

export type SageAccountingInvoiceSettingsLineItemTitles = {
	/** The user defined description column title */
	description?: string | null;
	/** The user defined unit price column title */
	unit_price?: string | null;
	/** The user defined quantity column title */
	quantity?: string | null;
	/** The user defined discount column title */
	discount?: string | null;
};

/** ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Journals`: Full Access */
export type SageAccountingJournal = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The date of the journal */
	date?: string | null;
	/** A reference for the journal */
	reference?: string | null;
	/** A description of the journal */
	description?: string | null;
	/** The total for the journal */
	total?: number | null;
	journal_code?: SageAccountingJournalCode | null;
	/** The journal lines */
	journal_lines?: Array<SageAccountingJournalLine> | null;
	/** Indicates if the journal was migrated from another system. */
	migrated?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇫🇷 * Accounting Standard: 🇫🇷 * Accounting Start: 🇫🇷 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Settings`: Full Access */
export type SageAccountingJournalCode = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name of the journal code */
	name?: string | null;
	/** The code of the journal code */
	code?: string | null;
	journal_code_type?: SageAccountingJournalCodeType | null;
	/** The control name of the journal code Control names are identifiers for a journal codes with a specific meaning. Some examples are `AC` for purchases, `VE` for sales, `OD` for other transactions and `REPBAL` for opening balances. */
	control_name?: string | null;
	/** Indicates whether the journal code is reserved. Reserved journal codes cannot be deleted. A journal code is reserved when it has a control name. Please note that journal codes can also not be deleted when there is any journal that is using the code. */
	reserved?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 */
export type SageAccountingJournalCodeType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
};

export type SageAccountingJournalLine = {
	/** The unique identifier for the item */
	id?: string | null;
	ledger_account?: SageAccountingLedgerAccount | null;
	/** A description of the journal line */
	details?: string | null;
	/** The debit amount of the journal line */
	debit?: number | null;
	/** The credit amount of the journal line */
	credit?: number | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	/** Indicates whether the journal line should affect the tax return */
	include_on_tax_return?: boolean | null;
	/** Indicates if the journal line is tax reconciled or not. */
	tax_reconciled?: boolean | null;
	/** Indicates if the journal line is cleared or not. Will be true when a journal item has been matched with a bank feed or statement. */
	cleared?: boolean | null;
	/** Indicates if the journal line is bank reconciled or not. */
	bank_reconciled?: boolean | null;
	/** Indicates if the journal line is with a foreign currency bank account. */
	journal_line_foreign_currency?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇫🇷, 🇬🇧, 🇮🇪, 🇺🇸 * Accounting Standard: 🇨🇦, 🇫🇷, 🇬🇧, 🇮🇪, 🇺🇸 * Accounting Start: 🇨🇦, 🇫🇷, 🇬🇧, 🇮🇪, 🇺🇸 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Settings`: Full Access */
export type SageAccountingLedgerAccount = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	ledger_account_group?: SageAccountingCoaGroupType | null;
	/** The name for the ledger account. Changes to this field do not propagate to other resources, namely not to the name of the associated bank_account (unlike the behaviour of the UI). */
	name?: string | null;
	/** The display name for the ledger account */
	display_name?: string | null;
	/** The visible scopes for the ledger account. This indicates in which of the UI's areas the ledger account is displayed and available for user selection. Possible entries in this array are `bank`, `sales`, `purchasing`, `other_payment`, `other_receipt`, `reporting`, `journals`, `sales_eu`,… */
	visible_scopes?: Array<string> | null;
	/** Indicates whether the ledger account is included in the chart of accounts */
	included_in_chart?: boolean | null;
	/** The nominal code of the ledger account */
	nominal_code?: number | null;
	ledger_account_type?: SageAccountingBase | null;
	ledger_account_classification?: SageAccountingBase | null;
	tax_rate?: SageAccountingBase | null;
	/** Indicates whether the default tax rate is fixed or may be changed per transaction */
	fixed_tax_rate?: boolean | null;
	/** Indicates whether the ledger account is displayed in the banking area of the application */
	visible_in_banking?: boolean | null;
	/** Indicates whether the ledger account is displayed in the purchases area of the application */
	visible_in_expenses?: boolean | null;
	/** Indicates whether the ledger account is displayed in the journals area of the application */
	visible_in_journals?: boolean | null;
	/** Indicates whether the ledger account is displayed in the other payments area of the application */
	visible_in_other_payments?: boolean | null;
	/** Indicates whether the ledger account is displayed in the other receipts area of the application */
	visible_in_other_receipts?: boolean | null;
	/** Indicates whether the ledger account is displayed in the reporting area of the application */
	visible_in_reporting?: boolean | null;
	/** Indicates whether the ledger account is displayed in the sales area of the application */
	visible_in_sales?: boolean | null;
	balance_details?: SageAccountingLedgerAccountBalanceDetails | null;
	/** Indicates whether the ledger account is a control account. Control accounts cannot be removed. See also `control_name`. */
	is_control_account?: boolean | null;
	/** The control name for the ledger account. This is used internally by Accounting to identify the correct ledger account for booking taxes etc. You cannot add ledger accounts with control name and you cannot modify the control name of existing ledger accounts. */
	control_name?: string | null;
	/** The display name formatted based on coa_list_order in settings */
	display_formatted?: string | null;
	/** Indicates that transactions posted to this ledger account have part recoverable taxes (Canada only) */
	tax_recoverable?: boolean | null;
	/** The partial recoverable tax rate (Canada only) */
	recoverable_percentage?: number | null;
	non_recoverable_ledger_account?: SageAccountingLedgerAccount | null;
	/** Indicates whether the ledger account is flagged for CIS Materials */
	cis_materials?: boolean | null;
	/** Indicates whether the ledger account is flagged for Tax Intalment (Canada only) */
	tax_instalment?: boolean | null;
	/** Indicates whether the ledger account is flagged for CIS Labour */
	cis_labour?: boolean | null;
	/** The GIFI code of the ledger account. GIFI is short for The General Index of Financial Information and it lets the CRA validate tax information electronically instead of manually. Information from financial statements is categorized under the appropriate 4-digit-long GIFI code and entered on… */
	gifi_code?: number | null;
};

export type SageAccountingLedgerAccountBalanceDetails = {
	/** The account balance */
	balance?: number | null;
	/** Is the balance a debit or credit */
	credit_or_debit?: string | null;
	/** The credit balance */
	credits?: number | null;
	/** The debit balance */
	debits?: number | null;
	/** The from date filter */
	from_date?: string | null;
	/** The to date filter */
	to_date?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the areas `Sales`, `Purchases`, `Contacts`, `Journals`, `Settings`, `Bank`,… */
export type SageAccountingLedgerAccountOpeningBalance = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	ledger_account?: SageAccountingBase | null;
	/** A description of the opening balance */
	details?: string | null;
	/** The debit amount of the opening balance */
	debit?: number | null;
	/** The credit amount of the opening balance */
	credit?: number | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Journals`: Read Only, Full Access */
export type SageAccountingLedgerEntry = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The date of the ledger entry */
	date?: string | null;
	/** The credit amount of the ledger entry */
	credit?: number | null;
	/** The debit amount of the ledger entry */
	debit?: number | null;
	ledger_account?: SageAccountingLedgerAccount | null;
	transaction?: SageAccountingTransaction | null;
	contact?: SageAccountingContact | null;
	/** Indicates whether the ledger entry has been deleted or not */
	deleted?: boolean | null;
	tax_rate?: SageAccountingTaxRate | null;
	/** The ledger entry description */
	description?: string | null;
	journal_code?: SageAccountingJournalCode | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇫🇷 * Accounting Standard: 🇫🇷 * Accounting Start: 🇫🇷 */
export type SageAccountingLegalFormType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
};

export type SageAccountingLink = {
	/** The link path */
	href?: string | null;
	/** The relationship of the link to the resource */
	rel?: string | null;
	/** The content-type of the link */
	type?: string | null;
};

/** MtdObligationPeriod model */
export type SageAccountingMtdObligationPeriod = {
	/** The start date of this obligation period. */
	start_date?: string | null;
	/** The end date of this obligation period. */
	end_date?: string | null;
	/** The due date for this obligation period. */
	due_date?: string | null;
	/** The obligation received date, is returned when status is (F = Fulfilled). */
	received_date?: string | null;
	/** Which obligation statuses to return (O = Open, F = Fulfilled) */
	hmrc_status?: string | null;
	/** The ID code for the period that this obligation belongs to.The format is four alphanumeric characters. Occasionally the format includes the # symbol. */
	period_key?: string | null;
	/** The status of the obligation period, nil unless the period is already used in a VAT returnThe status is one of the following: Draft, Submitted, Submission Failed, Queued, Waiting */
	status?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the areas `Sales`, `Purchases`, `Contacts`, `Journals`, `Settings`, `Bank`,… */
export type SageAccountingOpeningBalanceJournal = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The date of the opening balance journal */
	date?: string | null;
	/** A reference for the opening balance journal */
	reference?: string | null;
	/** The journal lines */
	journal_lines?: Array<SageAccountingBaseJournalLine> | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Bank`: Restricted Access, Full Access */
export type SageAccountingOtherPayment = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The total amount of input tax credit in base currency for the Other Payment (Canada only) */
	base_currency_total_itc_amount?: number | null;
	/** The total amount of input tax credit for the Other Payment (Canada only) */
	total_itc_amount?: number | null;
	/** The total amount of input tax refund in base currency for the Other Payment (Canada only) */
	base_currency_total_itr_amount?: number | null;
	/** The total amount of input tax refund for the Other Payment (Canada only) */
	total_itr_amount?: number | null;
	/** Indicates if the Other Payment is part recoverable or not (Canada only) */
	part_recoverable?: boolean | null;
	payment_method?: SageAccountingBase | null;
	contact?: SageAccountingBase | null;
	bank_account?: SageAccountingBase | null;
	tax_address_region?: SageAccountingBase | null;
	/** The date of the payment */
	date?: string | null;
	/** The net amount of the payment */
	net_amount?: number | null;
	/** The tax amount of the payment */
	tax_amount?: number | null;
	/** The total amount of the payment */
	total_amount?: number | null;
	/** A reference of the payment Note: An upper length limit of 25 or 40 characters is imposed conditionally and may not apply in every request. A hard upper limit of 255 characters is imposed by the storage layer, though. */
	reference?: string | null;
	/** The payment lines of the payment */
	payment_lines?: Array<SageAccountingOtherPaymentLineItem> | null;
	/** Indicates whether or not the payment can be edited */
	editable?: boolean | null;
	/** Indicates whether or not the payment can be deleted */
	deletable?: boolean | null;
	/** IRPF withheld tax rate */
	withholding_tax_rate?: number | null;
	/** IRPF withheld tax amount */
	withholding_tax_amount?: number | null;
};

export type SageAccountingOtherPaymentLineItem = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	ledger_account?: SageAccountingBase | null;
	/** The details of the payment line */
	details?: string | null;
	tax_rate?: SageAccountingBase | null;
	/** The net amount of the payment line */
	net_amount?: number | null;
	/** The tax amount of the payment line */
	tax_amount?: number | null;
	/** The total amount of the payment line */
	total_amount?: number | null;
	/** The tax breakdown for the payment line */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** Identifies whether the line item is for resale. (Ireland only) */
	is_purchase_for_resale?: boolean | null;
	/** Whether the line item is marked as trade of asset. */
	trade_of_asset?: boolean | null;
	/** The gst or hst tax amount for the other payment */
	gst_amount?: number | null;
	/** The pst or qst tax amount for the other payment */
	pst_amount?: number | null;
	/** Indicates if the other payment is tax recoverable or not */
	tax_recoverable?: boolean | null;
};

export type SageAccountingPaymentAllocation = {
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** The date for the payment/allocation */
	date?: string | null;
	/** The type of the payment/allocation */
	type?: string | null;
	/** The reference for the payment/allocation */
	reference?: string | null;
	/** The allocated amount of the payment/allocation */
	amount?: number | null;
	/** The discount amount of the payment/allocation */
	discount?: number | null;
	stripe_transaction_id?: string | null;
	contact_allocation?: SageAccountingContactAllocation | null;
	artefact?: SageAccountingGeneric | null;
	contact_payment?: SageAccountingContactPayment | null;
	/** Display text for the item */
	displayed_as?: string | null;
	/** This is a negative payment */
	negative_payment?: boolean | null;
};

export type SageAccountingPaymentOnAccount = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name of the contact when the payment on account was created */
	contact_name?: string | null;
	/** The reference of the contact when the payment on account was created */
	contact_reference?: string | null;
	contact?: SageAccountingBase | null;
	/** The date of the payment on account */
	date?: string | null;
	/** The reference for the payment on account */
	reference?: string | null;
	/** The net amount of the payment on account */
	net_amount?: number | null;
	/** The tax amount of the payment on account */
	tax_amount?: number | null;
	/** The total amount of the payment on account */
	total_amount?: number | null;
	/** The outstanding amount of the payment on account */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the payment on account */
	exchange_rate?: number | null;
	/** The net amount of the payment on account in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the payment on account in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the payment on account in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the payment on account in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
};

export type SageAccountingPrintContactDetails = {
	/** Indicates whether business name is printed on the invoice */
	business_name?: boolean | null;
	/** Indicates whether website is printed on the invoice */
	website?: boolean | null;
	/** Indicates whether telephone is printed on the invoice */
	telephone?: boolean | null;
	/** Indicates whether mobile is printed on the invoice */
	mobile?: boolean | null;
	/** Indicates whether email address is printed on the invoice */
	email_address?: boolean | null;
	/** Indicates whether due date is printed on the invoice */
	due_date?: boolean | null;
	/** Indicates which contact address is used for the delivery address of the invoice. Valid options are: INVOICE_ADDRESS, CONTACT_DELIVERY_ADDRESS, NONE. */
	default_delivery_address?: string | null;
};

export type SageAccountingPrintStatements = {
	/** Indicates whether days of overdue are printed in the contact's statement */
	days_overdue?: boolean | null;
	/** Indicates whether table of balances is printed in the contact's statement */
	table_of_balances?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Products & Services`: Restricted Access, Full Access */
export type SageAccountingProduct = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** Indicates whether the product can be deleted */
	deletable?: boolean | null;
	/** Indicates whether the product can be deactivated */
	deactivatable?: boolean | null;
	/** Indicates whether the product has been used on a recurring invoice */
	used_on_recurring_invoice?: boolean | null;
	/** The item code for the product */
	item_code?: string | null;
	/** The product description */
	description?: string | null;
	/** The notes for the product */
	notes?: string | null;
	sales_ledger_account?: SageAccountingBase | null;
	sales_tax_rate?: SageAccountingBase | null;
	purchase_ledger_account?: SageAccountingBase | null;
	usual_supplier?: SageAccountingContact | null;
	purchase_tax_rate?: SageAccountingBase | null;
	/** The cost price of the product */
	cost_price?: number | null;
	/** The sales prices for the product */
	sales_prices?: Array<SageAccountingSalesPrice> | null;
	/** Used when importing products from external sources */
	source_guid?: string | null;
	/** The product purchase description */
	purchase_description?: string | null;
	/** Indicates whether the product is active */
	active?: boolean | null;
	catalog_item_type?: SageAccountingBase | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Products & Services`: Full Access */
export type SageAccountingProductSalesPriceType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name of the product sales price type */
	name?: string | null;
	/** Indicates whether the price type is displayed in the application */
	active?: boolean | null;
};

export type SageAccountingProfitAnalysis = {
	total?: SageAccountingProfitBreakdown | null;
	/** The breakdown of profit per line */
	line_breakdown?: Array<SageAccountingProfitBreakdown> | null;
};

export type SageAccountingProfitBreakdown = {
	/** The description */
	description?: string | null;
	/** The total cost */
	total_cost?: number | null;
	/** The total sale */
	total_sale?: number | null;
	/** The profit amount */
	profit?: number | null;
	/** The profit percentage */
	profit_percentage?: number | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇪🇸 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Purchases`: Full Access, Restricted Access */
export type SageAccountingPurchaseCorrectiveInvoice = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** Indicates whether artefact can be edited */
	editable?: boolean | null;
	/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
	vat_reverse_charge?: boolean | null;
	transaction?: SageAccountingTransaction | null;
	transaction_type?: SageAccountingBase | null;
	contact?: SageAccountingContact | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The name of the contact when the invoice was created */
	contact_name?: string | null;
	/** The reference of the contact when the invoice was created */
	contact_reference?: string | null;
	/** The date of the invoice */
	date?: string | null;
	/** The due date of the invoice */
	due_date?: string | null;
	/** The reference for the invoice */
	reference?: string | null;
	/** The vendor reference for the invoice */
	vendor_reference?: string | null;
	/** Invoice notes */
	notes?: string | null;
	/** The total quantity of the invoice */
	total_quantity?: number | null;
	/** The net amount of the invoice */
	net_amount?: number | null;
	/** The tax amount of the invoice */
	tax_amount?: number | null;
	/** The total amount of the invoice */
	total_amount?: number | null;
	/** The total amount of all payments and allocations */
	payments_allocations_total_amount?: number | null;
	/** The total discount of all payments and allocations */
	payments_allocations_total_discount?: number | null;
	/** The total paid amount of the invoice including any payments, allocations and discounts */
	total_paid?: number | null;
	/** The outstanding amount of the invoice */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the invoice */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the credit note */
	inverse_exchange_rate?: string | null;
	/** The net amount of the invoice in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the invoice in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the invoice in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the invoice in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
	/** The reason the invoice was voided */
	void_reason?: string | null;
	/** The invoice lines of the invoice */
	invoice_lines?: Array<SageAccountingPurchaseInvoiceLineItem> | null;
	/** The invoice tax analysis (Optional for Spain, restricted for all other regions) */
	tax_analysis?: Array<SageAccountingArtefactTaxAnalysis> | null;
	detailed_tax_analysis?: SageAccountingArtefactDetailedTaxAnalysis | null;
	/** The associated payments and allocations */
	payments_allocations?: Array<SageAccountingPaymentAllocation> | null;
	/** The date of the last payment */
	last_paid?: string | null;
	/** IRPF withheld Tax Rate (Spain only) */
	withholding_tax_rate?: number | null;
	/** IRPF withheld Tax Amount (Spain only) */
	withholding_tax_amount?: number | null;
	/** IRPF withheld Tax Amount (Spain only) in the base currency */
	base_currency_withholding_tax_amount?: number | null;
	original_invoice?: SageAccountingGeneric | null;
	/** The number relating to the original invoice (Spain only) */
	original_invoice_number?: string | null;
	/** The Invoice date relating to the original invoice (Spain only) */
	original_invoice_date?: string | null;
	/** Indicates if the artefact is tax reconciled or not. */
	tax_reconciled?: boolean | null;
	/** Indicates whether import rules are applied to the artefact. Only used for Accounting businesses, where the vendor is flagged as importer. */
	import?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇫🇷, 🇮🇪, 🇬🇧, 🇺🇸 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Purchases`: Full Access, Restricted Access */
export type SageAccountingPurchaseCreditNote = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** Indicates whether artefact can be edited */
	editable?: boolean | null;
	/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
	vat_reverse_charge?: boolean | null;
	transaction?: SageAccountingTransaction | null;
	transaction_type?: SageAccountingBase | null;
	/** Indicates whether postponed accounting rules are applied to the artefact. Only used for UK and IE accounting businesses, where the vendor is flagged as importer */
	postponed_accounting?: boolean | null;
	/** Indicates whether import rules are applied to the artefact. Only used for UK, IE, FR and ES Accounting businesses, where the vendor is flagged as importer. */
	import?: boolean | null;
	/** Indicates whether vat exempt import is applied to the artefact. Only used for a UK business, where the artefact has the consignment checkbox selected. */
	vat_exempt_consignment?: boolean | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** Identifies an artefact as CIS (Construction Industry Scheme) applicable - UK only */
	is_cis?: boolean | null;
	/** The total amount of CIS deductible labour - only applicable in UK */
	cis_applicable_amount?: number | null;
	/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
	base_currency_cis_applicable_amount?: number | null;
	/** The total of the artefact with the total of CIS deducted - only applicable in UK */
	total_after_cis_deduction?: number | null;
	/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
	base_currency_total_after_cis_deduction?: number | null;
	/** Identifies an artefact as having CIS Labour line items */
	has_cis_labour?: boolean | null;
	/** Identifies an artefact as having CIS Materials line items */
	has_cis_materials?: boolean | null;
	contact?: SageAccountingContact | null;
	/** The total amount of input tax credit in base currency for the purchase credit note (Canada only) */
	base_currency_total_itc_amount?: number | null;
	/** The total amount of input tax credit for the purchase credit note (Canada only) */
	total_itc_amount?: number | null;
	/** The total amount of input tax refund in base currency for the purchase credit note (Canada only) */
	base_currency_total_itr_amount?: number | null;
	/** The total amount of input tax refund for the purchase credit note (Canada only) */
	total_itr_amount?: number | null;
	/** Indicates if the purchase credit note is part recoverable or not (Canada only) */
	part_recoverable?: boolean | null;
	/** The name of the contact when the credit note was created */
	contact_name?: string | null;
	/** The reference of the contact when the credit note was created */
	contact_reference?: string | null;
	/** The date of the credit note */
	date?: string | null;
	/** The date of the original invoice */
	original_invoice_date?: string | null;
	/** The reference for the credit note */
	reference?: string | null;
	/** The vendor reference for the credit note */
	vendor_reference?: string | null;
	/** credit note notes */
	notes?: string | null;
	/** The total quantity of the credit note */
	total_quantity?: number | null;
	/** The net amount of the credit note */
	net_amount?: number | null;
	/** The tax amount of the credit note */
	tax_amount?: number | null;
	/** The total amount of the credit note */
	total_amount?: number | null;
	/** The total amount of all payments and allocations */
	payments_allocations_total_amount?: number | null;
	/** The total discount of all payments and allocations */
	payments_allocations_total_discount?: number | null;
	/** The total paid amount of the credit note including any payments, allocations and discounts */
	total_paid?: number | null;
	/** The outstanding amount of the credit note */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the credit note */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the credit note */
	inverse_exchange_rate?: string | null;
	/** The net amount of the credit note in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the credit note in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the credit note in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the credit note in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
	/** The reason the credit note was voided */
	void_reason?: string | null;
	/** The credit note lines of the credit note */
	credit_note_lines?: Array<SageAccountingPurchaseCreditNoteLineItem> | null;
	/** The credit note tax analysis */
	tax_analysis?: Array<SageAccountingArtefactTaxAnalysis> | null;
	detailed_tax_analysis?: SageAccountingArtefactDetailedTaxAnalysis | null;
	/** The associated payments and allocations */
	payments_allocations?: Array<SageAccountingPaymentAllocation> | null;
	/** The date of the last payment */
	last_paid?: string | null;
	tax_address_region?: SageAccountingBase | null;
	/** Indicates if the purchase credit note is tax reconciled or not. */
	tax_reconciled?: boolean | null;
	/** Indicates if the purchase credit note was migrated from another system. */
	migrated?: boolean | null;
	/** The tax calculation method, if applicable, for this purchase credit note, returns invoice or cash. */
	tax_calculation_method?: string | null;
	/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) */
	withholding_tax_rate?: number | null;
	/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) */
	withholding_tax_amount?: number | null;
	/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) */
	base_currency_withholding_tax_amount?: number | null;
};

export type SageAccountingPurchaseCreditNoteLineItem = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** Identifies whether the line item is for resale. (Ireland Only) */
	is_purchase_for_resale?: boolean | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	/** The description for the credit note line */
	description?: string | null;
	product?: SageAccountingProduct | null;
	service?: SageAccountingService | null;
	ledger_account?: SageAccountingBase | null;
	/** Whether the line item is marked as trade of asset. */
	trade_of_asset?: boolean | null;
	/** The quantity for the credit note line */
	quantity?: number | null;
	/** The unit price for the credit note line */
	unit_price?: number | null;
	/** The net amount for the credit note line */
	net_amount?: number | null;
	tax_rate?: SageAccountingBase | null;
	/** The tax amount for the credit note line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
	tax_amount?: number | null;
	/** The tax breakdown for the credit note line */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the credit note line */
	total_amount?: number | null;
	/** The unit price for the credit note line in base currency */
	base_currency_unit_price?: number | null;
	/** Defines whether the unit price includes tax */
	unit_price_includes_tax?: boolean | null;
	/** The net amount for the credit note line in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount for the credit note line in base currency */
	base_currency_tax_amount?: number | null;
	/** The tax breakdown for the credit note line in base currency */
	base_currency_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the credit note line in base currency */
	base_currency_total_amount?: number | null;
	eu_goods_services_type?: SageAccountingBase | null;
	/** The gst or hst tax amount for the credit note line */
	gst_amount?: number | null;
	/** The pst or qst tax amount for the credit note line */
	pst_amount?: number | null;
	/** Indicates if the credit note line is tax recoverable or not */
	tax_recoverable?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Purchases`: Full Access, Restricted Access */
export type SageAccountingPurchaseInvoice = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** Indicates whether artefact can be edited */
	editable?: boolean | null;
	/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
	vat_reverse_charge?: boolean | null;
	transaction?: SageAccountingTransaction | null;
	transaction_type?: SageAccountingBase | null;
	/** Indicates whether postponed accounting rules are applied to the artefact. Only used for UK and IE accounting businesses, where the vendor is flagged as importer */
	postponed_accounting?: boolean | null;
	/** Indicates whether import rules are applied to the artefact. Only used for UK, IE, FR and ES Accounting businesses, where the vendor is flagged as importer. */
	import?: boolean | null;
	/** Indicates whether vat exempt import is applied to the artefact. Only used for a UK business, where the artefact has the consignment checkbox selected. */
	vat_exempt_consignment?: boolean | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** Identifies an artefact as CIS (Construction Industry Scheme) applicable - UK only */
	is_cis?: boolean | null;
	/** The total amount of CIS deductible labour - only applicable in UK */
	cis_applicable_amount?: number | null;
	/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
	base_currency_cis_applicable_amount?: number | null;
	/** The total of the artefact with the total of CIS deducted - only applicable in UK */
	total_after_cis_deduction?: number | null;
	/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
	base_currency_total_after_cis_deduction?: number | null;
	/** Identifies an artefact as having CIS Labour line items */
	has_cis_labour?: boolean | null;
	/** Identifies an artefact as having CIS Materials line items */
	has_cis_materials?: boolean | null;
	contact?: SageAccountingContact | null;
	/** The total amount of input tax credit in base currency for the purchase invoice (Canada only) */
	base_currency_total_itc_amount?: number | null;
	/** The total amount of input tax credit for the purchase invoice (Canada only) */
	total_itc_amount?: number | null;
	/** The total amount of input tax refund in base currency for the purchase invoice (Canada only) */
	base_currency_total_itr_amount?: number | null;
	/** The total amount of input tax refund for the purchase invoice (Canada only) */
	total_itr_amount?: number | null;
	/** Indicates if the purchase invoice is part recoverable or not (Canada only) */
	part_recoverable?: boolean | null;
	/** The name of the contact when the invoice was created */
	contact_name?: string | null;
	/** The reference of the contact when the invoice was created */
	contact_reference?: string | null;
	/** The date of the invoice */
	date?: string | null;
	/** The due date of the invoice */
	due_date?: string | null;
	/** The reference for the invoice */
	reference?: string | null;
	/** The vendor reference for the invoice */
	vendor_reference?: string | null;
	/** Invoice notes */
	notes?: string | null;
	/** The total quantity of the invoice */
	total_quantity?: number | null;
	/** The net amount of the invoice */
	net_amount?: number | null;
	/** The tax amount of the invoice */
	tax_amount?: number | null;
	/** The total amount of the invoice */
	total_amount?: number | null;
	/** The total amount of all payments and allocations */
	payments_allocations_total_amount?: number | null;
	/** The total discount of all payments and allocations */
	payments_allocations_total_discount?: number | null;
	/** The total paid amount of the invoice including any payments, allocations and discounts */
	total_paid?: number | null;
	/** The outstanding amount of the invoice */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the invoice */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the invoice */
	inverse_exchange_rate?: number | null;
	/** The net amount of the invoice in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the invoice in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the invoice in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the invoice in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
	/** The reason the invoice was voided */
	void_reason?: string | null;
	/** The invoice lines of the invoice */
	invoice_lines?: Array<SageAccountingPurchaseInvoiceLineItem> | null;
	/** The invoice tax analysis (Optional for Spain, restricted for all other regions) */
	tax_analysis?: Array<SageAccountingArtefactTaxAnalysis> | null;
	detailed_tax_analysis?: SageAccountingArtefactDetailedTaxAnalysis | null;
	/** The associated payments and allocations */
	payments_allocations?: Array<SageAccountingPaymentAllocation> | null;
	/** The date of the last payment */
	last_paid?: string | null;
	tax_address_region?: SageAccountingBase | null;
	/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) and Spain (IRPF) */
	withholding_tax_rate?: number | null;
	/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
	withholding_tax_amount?: number | null;
	/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
	base_currency_withholding_tax_amount?: number | null;
	/** The corrective entries associated with the invoice */
	corrections?: Array<SageAccountingPurchaseCorrectiveInvoice> | null;
	/** Indicates if the purchase invoice is tax reconciled or not. */
	tax_reconciled?: boolean | null;
	/** Indicates if the purchase invoice was migrated from another system. */
	migrated?: boolean | null;
	/** The tax calculation method, if applicable, for this purchase invoice, returns invoice or cash. */
	tax_calculation_method?: string | null;
};

export type SageAccountingPurchaseInvoiceLineItem = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** Identifies whether the line item is for resale. (Ireland Only) */
	is_purchase_for_resale?: boolean | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	/** The description for the invoice line */
	description?: string | null;
	product?: SageAccountingProduct | null;
	service?: SageAccountingService | null;
	ledger_account?: SageAccountingBase | null;
	/** Whether the line item is marked as trade of asset. */
	trade_of_asset?: boolean | null;
	/** The quantity for the invoice line */
	quantity?: number | null;
	/** The unit price for the invoice line */
	unit_price?: number | null;
	/** The net amount for the invoice line */
	net_amount?: number | null;
	tax_rate?: SageAccountingBase | null;
	/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
	tax_amount?: number | null;
	/** The tax breakdown for the invoice line */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the invoice line */
	total_amount?: number | null;
	/** The unit price for the invoice line in base currency */
	base_currency_unit_price?: number | null;
	/** Defines whether the unit price includes tax */
	unit_price_includes_tax?: boolean | null;
	/** The net amount for the invoice line in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount for the invoice line in base currency */
	base_currency_tax_amount?: number | null;
	/** The tax breakdown for the invoice line in base currency */
	base_currency_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the invoice line in base currency */
	base_currency_total_amount?: number | null;
	eu_goods_services_type?: SageAccountingBase | null;
	/** The gst or hst tax amount for the invoice line */
	gst_amount?: number | null;
	/** The pst or qst tax amount for the invoice line */
	pst_amount?: number | null;
	/** Indicates if the invoice line is tax recoverable or not */
	tax_recoverable?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Purchases`: Full Access, Restricted Access */
export type SageAccountingPurchaseQuickEntry = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	quick_entry_type?: SageAccountingBase | null;
	/** The name of the contact when the quick entry was created */
	contact_name?: string | null;
	/** The reference of the contact when the quick entry was created */
	contact_reference?: string | null;
	contact?: SageAccountingBase | null;
	/** The date of the quick entry */
	date?: string | null;
	/** The due date of the quick entry */
	due_date?: string | null;
	/** The reference for the quick entry */
	reference?: string | null;
	ledger_account?: SageAccountingBase | null;
	/** A description of the quick entry */
	details?: string | null;
	/** The net amount of the quick entry */
	net_amount?: number | null;
	tax_rate?: SageAccountingBase | null;
	/** The tax amount of the quick entry */
	tax_amount?: number | null;
	/** The tax breakdown for the quick entry */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount of the quick entry */
	total_amount?: number | null;
	/** The outstanding amount of the quick entry */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the quick entry */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the quick entry */
	inverse_exchange_rate?: number | null;
	/** The net amount of the quick entry in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the quick entry in base currency */
	base_currency_tax_amount?: number | null;
	/** The tax breakdown for the quick entry in base currency */
	base_currency_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount of the quick entry in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the quick entry in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
	/** The associated payments and allocations */
	payments_allocations?: Array<SageAccountingPaymentAllocation> | null;
	tax_address_region?: SageAccountingBase | null;
	/** Indicates if the quick entry was migrated from another system. */
	migrated?: boolean | null;
	/** Whether the quick entry is marked as trade of asset. */
	trade_of_asset?: boolean | null;
	/** The gst or hst tax amount for the purchase quick entry */
	gst_amount?: number | null;
	/** The pst or qst tax amount for the purchase quick entry */
	pst_amount?: number | null;
	/** Indicates if the purchase quick entry is tax recoverable or not */
	tax_recoverable?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Sales`: Full Access, Restricted Access */
export type SageAccountingQuickEntry = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	transaction?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	quick_entry_type?: SageAccountingBase | null;
	/** The name of the contact when the quick entry was created */
	contact_name?: string | null;
	/** The reference of the contact when the quick entry was created */
	contact_reference?: string | null;
	contact?: SageAccountingBase | null;
	/** The date of the quick entry */
	date?: string | null;
	/** The due date of the quick entry */
	due_date?: string | null;
	/** The reference for the quick entry */
	reference?: string | null;
	ledger_account?: SageAccountingBase | null;
	/** A description of the quick entry */
	details?: string | null;
	/** The net amount of the quick entry */
	net_amount?: number | null;
	tax_rate?: SageAccountingBase | null;
	/** The tax amount of the quick entry */
	tax_amount?: number | null;
	/** The tax breakdown for the quick entry */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount of the quick entry */
	total_amount?: number | null;
	/** The outstanding amount of the quick entry */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the quick entry */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the quick entry */
	inverse_exchange_rate?: number | null;
	/** The net amount of the quick entry in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the quick entry in base currency */
	base_currency_tax_amount?: number | null;
	/** The tax breakdown for the quick entry in base currency */
	base_currency_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount of the quick entry in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the quick entry in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
	/** The associated payments and allocations */
	payments_allocations?: Array<SageAccountingPaymentAllocation> | null;
	tax_address_region?: SageAccountingBase | null;
	/** Indicates if the quick entry was migrated from another system. */
	migrated?: boolean | null;
	/** Whether the quick entry is marked as trade of asset. */
	trade_of_asset?: boolean | null;
};

export type SageAccountingQuoteStatus = {
	/** The quote status id */
	id?: string | null;
	/** The quote status name */
	displayed_as?: string | null;
};

export type SageAccountingRate = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name of the service rate */
	rate_name?: string | null;
	/** The rate amount */
	rate?: number | null;
	/** Indicates whether the rate already includes tax */
	rate_includes_tax?: boolean | null;
	service_rate_type?: SageAccountingBase | null;
};

export type SageAccountingRecurringSalesInvoice = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** The invoice recurrence frequency */
	frequency?: number | null;
	/** The invoice recurrence week day */
	on_week_day?: number | null;
	/** The invoice recurrence day */
	on_day_number?: number | null;
	/** The invoice recurrence type */
	recurrence_type?: string | null;
	/** The status of the recurrence */
	recurrence_status_identifier?: string | null;
};

export type SageAccountingSalesArtefactAddress = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The first line of the address */
	address_line_1?: string | null;
	/** The second line of the address */
	address_line_2?: string | null;
	/** The address town/city */
	city?: string | null;
	/** The address postal code/zipcode */
	postal_code?: string | null;
	country?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	address_type?: SageAccountingBase | null;
	/** The address state/province/region */
	region?: string | null;
	country_group?: SageAccountingBase | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇪🇸 * Accounting Standard: 🇪🇸 * Accounting Start: 🇪🇸 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Sales`: Full Access */
export type SageAccountingSalesCorrectiveInvoice = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** Indicates whether artefact can be edited */
	editable?: boolean | null;
	/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
	vat_reverse_charge?: boolean | null;
	/** The tax calculation method, if applicable, for this sales invoice, returns invoice, cash or retailer. */
	tax_calculation_method?: string | null;
	/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
	destination_consignment?: boolean | null;
	/** Indicates whether destination vat rates are in use */
	destination_vat_rates_in_use?: boolean | null;
	transaction?: SageAccountingTransaction | null;
	transaction_type?: SageAccountingBase | null;
	contact?: SageAccountingContact | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** The invoice number prefix */
	invoice_number_prefix?: string | null;
	/** The generated invoice number */
	invoice_number?: string | null;
	/** The name of the contact when the invoice was created */
	contact_name?: string | null;
	/** The reference of the contact when the invoice was created */
	contact_reference?: string | null;
	/** The date of the invoice */
	date?: string | null;
	/** The due date of the invoice */
	due_date?: string | null;
	/** The reference for the invoice */
	reference?: string | null;
	/** The free-form main address of the invoice Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	main_address_free_form?: string | null;
	main_address?: SageAccountingSalesArtefactAddress | null;
	/** The free-form delivery address of the invoice Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	delivery_address_free_form?: string | null;
	delivery_address?: SageAccountingSalesArtefactAddress | null;
	/** Invoice notes */
	notes?: string | null;
	/** Invoice terms and conditions */
	terms_and_conditions?: string | null;
	/** The net shipping amount */
	shipping_net_amount?: number | null;
	shipping_tax_rate?: SageAccountingBase | null;
	/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
	shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the invoice */
	shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount */
	shipping_total_amount?: number | null;
	/** The total quantity of the invoice */
	total_quantity?: number | null;
	/** The net amount of the invoice */
	net_amount?: number | null;
	/** The tax amount of the invoice */
	tax_amount?: number | null;
	/** The total amount of the invoice */
	total_amount?: number | null;
	/** The total amount of all payments and allocations */
	payments_allocations_total_amount?: number | null;
	/** The total discount of all payments and allocations */
	payments_allocations_total_discount?: number | null;
	/** The total paid amount of the invoice including any payments, allocations and discounts */
	total_paid?: number | null;
	/** The outstanding amount of the invoice */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the invoice */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the invoice */
	inverse_exchange_rate?: number | null;
	/** The net shipping amount in base currency */
	base_currency_shipping_net_amount?: number | null;
	/** The tax shipping amount in base currency */
	base_currency_shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the invoice in base currency */
	base_currency_shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount in base currency */
	base_currency_shipping_total_amount?: number | null;
	/** The discount amount on the invoice */
	total_discount_amount?: number | null;
	/** The discount amount on the invoice in base currency */
	base_currency_total_discount_amount?: number | null;
	/** The net amount of the invoice in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the invoice in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the invoice in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the invoice in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
	/** Indicates whether the invoice has been sent */
	sent?: boolean | null;
	/** Indicates whether the invoice has been emailed */
	sent_by_email?: boolean | null;
	/** The reason the invoice was voided */
	void_reason?: string | null;
	/** The invoice lines of the invoice */
	invoice_lines?: Array<SageAccountingSalesInvoiceLineItem> | null;
	/** The invoice tax analysis */
	tax_analysis?: Array<SageAccountingArtefactTaxAnalysis> | null;
	detailed_tax_analysis?: SageAccountingArtefactDetailedTaxAnalysis | null;
	/** The associated payments and allocations */
	payments_allocations?: Array<SageAccountingPaymentAllocation> | null;
	/** The date of the last payment */
	last_paid?: string | null;
	/** IRPF Witheld Tax Rate (Spain only) */
	withholding_tax_rate?: number | null;
	/** IRPF Witheld Tax Amount (Spain only) */
	withholding_tax_amount?: number | null;
	/** IRPF Witheld Tax Amount (Spain only) in the base currency */
	base_currency_withholding_tax_amount?: number | null;
	corrective_reason_code?: SageAccountingBase | null;
	original_invoice?: SageAccountingGeneric | null;
	/** The number relating to the original invoice */
	original_invoice_number?: string | null;
	/** The Invoice date relating to the original invoice */
	original_invoice_date?: string | null;
	/** The corrective invoice details */
	details?: string | null;
	/** Indicates if the artefact is tax reconciled or not. */
	tax_reconciled?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇫🇷, 🇮🇪, 🇬🇧, 🇺🇸 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Sales`: Full Access, Restricted Access */
export type SageAccountingSalesCreditNote = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** Indicates whether artefact can be edited */
	editable?: boolean | null;
	/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
	vat_reverse_charge?: boolean | null;
	/** The tax calculation method, if applicable, for this sales credit note, returns invoice or cash. */
	tax_calculation_method?: string | null;
	/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
	destination_consignment?: boolean | null;
	/** Indicates whether destination vat rates are in use */
	destination_vat_rates_in_use?: boolean | null;
	transaction?: SageAccountingTransaction | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** Identifies an artefact as CIS (Construction Industry Scheme) applicable - UK only */
	is_cis?: boolean | null;
	/** The total amount of CIS deductible labour - only applicable in UK */
	cis_applicable_amount?: number | null;
	/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
	base_currency_cis_applicable_amount?: number | null;
	/** The total of the artefact with the total of CIS deducted - only applicable in UK */
	total_after_cis_deduction?: number | null;
	/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
	base_currency_total_after_cis_deduction?: number | null;
	/** Identifies an artefact as having CIS Labour line items */
	has_cis_labour?: boolean | null;
	/** Identifies an artefact as having CIS Materials line items */
	has_cis_materials?: boolean | null;
	contact?: SageAccountingContact | null;
	/** The credit note number prefix */
	credit_note_number_prefix?: string | null;
	/** The generated credit note number */
	credit_note_number?: string | null;
	/** The name of the contact when the credit note was created */
	contact_name?: string | null;
	/** The reference of the contact when the credit note was created */
	contact_reference?: string | null;
	/** The date of the credit note */
	date?: string | null;
	/** The date of the original invoice */
	original_invoice_date?: string | null;
	/** The reference for the credit note */
	reference?: string | null;
	/** The free-form main address of the credit note Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	main_address_free_form?: string | null;
	main_address?: SageAccountingSalesArtefactAddress | null;
	/** The free-form delivery address of the credit note Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	delivery_address_free_form?: string | null;
	delivery_address?: SageAccountingSalesArtefactAddress | null;
	/** credit note notes */
	notes?: string | null;
	/** Credit note terms and conditions */
	terms_and_conditions?: string | null;
	/** The net shipping amount */
	shipping_net_amount?: number | null;
	shipping_tax_rate?: SageAccountingBase | null;
	/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
	shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the credit note */
	shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total quantity of the credit note */
	total_quantity?: number | null;
	/** The total shipping amount */
	shipping_total_amount?: number | null;
	/** The net amount of the credit note */
	net_amount?: number | null;
	/** The tax amount of the credit note */
	tax_amount?: number | null;
	/** The total amount of the credit note */
	total_amount?: number | null;
	/** The total amount of all payments and allocations */
	payments_allocations_total_amount?: number | null;
	/** The total discount of all payments and allocations */
	payments_allocations_total_discount?: number | null;
	/** The total paid amount of the credit note including any payments, allocations and discounts */
	total_paid?: number | null;
	/** The outstanding amount of the credit note */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the credit note */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the credit note */
	inverse_exchange_rate?: number | null;
	/** The net shipping amount in base currency */
	base_currency_shipping_net_amount?: number | null;
	/** The tax shipping amount in base currency */
	base_currency_shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the credit note in base currency */
	base_currency_shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount in base currency */
	base_currency_shipping_total_amount?: number | null;
	/** The discount amount on the credit note */
	total_discount_amount?: number | null;
	/** The discount amount on the credit note in base currency */
	base_currency_total_discount_amount?: number | null;
	/** The net amount of the credit note in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the credit note in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the credit note in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the credit note in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
	/** Indicates whether the credit note has been sent */
	sent?: boolean | null;
	/** Indicates whether the credit note has been emailed */
	sent_by_email?: boolean | null;
	/** The reason the credit note was voided */
	void_reason?: string | null;
	/** The credit note lines of the credit note */
	credit_note_lines?: Array<SageAccountingSalesCreditNoteLineItem> | null;
	/** The credit note tax analysis */
	tax_analysis?: Array<SageAccountingArtefactTaxAnalysis> | null;
	detailed_tax_analysis?: SageAccountingArtefactDetailedTaxAnalysis | null;
	/** The associated payments and allocations */
	payments_allocations?: Array<SageAccountingPaymentAllocation> | null;
	/** The date of the last payment */
	last_paid?: string | null;
	tax_address_region?: SageAccountingBase | null;
	/** Indicates if the sales credit note is tax reconciled or not. */
	tax_reconciled?: boolean | null;
	/** Indicates if the sales credit note was migrated from another system. */
	migrated?: boolean | null;
	/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) */
	withholding_tax_rate?: number | null;
	/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) */
	withholding_tax_amount?: number | null;
	/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) */
	base_currency_withholding_tax_amount?: number | null;
};

export type SageAccountingSalesCreditNoteLineItem = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	/** The description for the invoice line */
	description?: string | null;
	product?: SageAccountingProduct | null;
	service?: SageAccountingService | null;
	ledger_account?: SageAccountingBase | null;
	/** Whether the line item is marked as trade of asset. */
	trade_of_asset?: boolean | null;
	/** The quantity for the invoice line */
	quantity?: number | null;
	/** The unit price for the invoice line */
	unit_price?: number | null;
	/** The net amount for the invoice line */
	net_amount?: number | null;
	tax_rate?: SageAccountingBase | null;
	/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
	tax_amount?: number | null;
	/** The tax breakdown for the invoice line */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the invoice line */
	total_amount?: number | null;
	/** The unit price for the invoice line in base currency */
	base_currency_unit_price?: number | null;
	/** Defines whether the unit price includes tax */
	unit_price_includes_tax?: boolean | null;
	/** The net amount for the invoice line in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount for the invoice line in base currency */
	base_currency_tax_amount?: number | null;
	/** The tax breakdown for the invoice line in base currency */
	base_currency_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the invoice line in base currency */
	base_currency_total_amount?: number | null;
	eu_goods_services_type?: SageAccountingBase | null;
	/** The discount amount for the invoice line */
	discount_amount?: number | null;
	/** The discount amount for the invoice line in base currency */
	base_currency_discount_amount?: number | null;
	/** The discount percentage for the invoice line */
	discount_percentage?: number | null;
	eu_sales_description?: SageAccountingEuSalesDescription | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇫🇷, 🇮🇪, 🇬🇧, 🇺🇸 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Sales`: Full Access, Restricted Access */
export type SageAccountingSalesEstimate = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** Indicates whether artefact can be edited */
	editable?: boolean | null;
	/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
	vat_reverse_charge?: boolean | null;
	/** The tax calculation method, if applicable, for this sales invoice, returns invoice, cash or retailer. */
	tax_calculation_method?: string | null;
	/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
	destination_consignment?: boolean | null;
	/** Indicates whether destination vat rates are in use */
	destination_vat_rates_in_use?: boolean | null;
	contact?: SageAccountingContact | null;
	/** The estimate number prefix */
	estimate_number_prefix?: string | null;
	/** The generated estimate number */
	estimate_number?: string | null;
	/** The name of the contact when the estimate was created */
	contact_name?: string | null;
	/** The reference of the contact when the estimate was created */
	contact_reference?: string | null;
	/** The date of the estimate */
	date?: string | null;
	/** The expiry date of the estimate */
	expiry_date?: string | null;
	/** The reference for the estimate */
	reference?: string | null;
	/** The free-form main address of the estimate Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	main_address_free_form?: string | null;
	main_address?: SageAccountingSalesArtefactAddress | null;
	/** The free-form delivery address of the estimate Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	delivery_address_free_form?: string | null;
	delivery_address?: SageAccountingSalesArtefactAddress | null;
	/** Estimate notes */
	notes?: string | null;
	/** Estimate terms and conditions */
	terms_and_conditions?: string | null;
	/** The net shipping amount */
	shipping_net_amount?: number | null;
	shipping_tax_rate?: SageAccountingBase | null;
	/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
	shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the estimate */
	shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount */
	shipping_total_amount?: number | null;
	/** The net amount of the estimate */
	net_amount?: number | null;
	/** The tax amount of the estimate */
	tax_amount?: number | null;
	/** The total amount of the estimate */
	total_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the estimate */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the estimate */
	inverse_exchange_rate?: number | null;
	/** The net shipping amount in base currency */
	base_currency_shipping_net_amount?: number | null;
	/** The tax shipping amount in base currency */
	base_currency_shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the estimate in base currency */
	base_currency_shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount in base currency */
	base_currency_shipping_total_amount?: number | null;
	/** The total quantity of the estimate */
	total_quantity?: number | null;
	/** The discount amount on the estimate */
	total_discount_amount?: number | null;
	/** The discount amount on the estimate in base currency */
	base_currency_total_discount_amount?: number | null;
	/** The net amount of the estimate in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the estimate in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the estimate in base currency */
	base_currency_total_amount?: number | null;
	/** The total amount of all payments and allocations */
	payments_allocations_total_amount?: number | null;
	/** The total discount of all payments and allocations */
	payments_allocations_total_discount?: number | null;
	/** The total paid amount of the estimate including any payments, allocations and discounts */
	total_paid?: number | null;
	status?: SageAccountingQuoteStatus | null;
	/** Indicates whether the estimate has been sent */
	sent?: boolean | null;
	/** Indicates whether the estimate has been emailed */
	sent_by_email?: boolean | null;
	/** The estimate lines of the estimate */
	estimate_lines?: Array<SageAccountingSalesQuoteLineItem> | null;
	/** The estimate tax analysis */
	tax_analysis?: Array<SageAccountingArtefactTaxAnalysis> | null;
	detailed_tax_analysis?: SageAccountingArtefactDetailedTaxAnalysis | null;
	tax_address_region?: SageAccountingBase | null;
	/** IRPF withheld Tax Rate (Spain only) */
	withholding_tax_rate?: number | null;
	/** IRPF withheld Tax Amount (Spain only) */
	withholding_tax_amount?: number | null;
	/** IRPF withheld Tax Amount (Spain only) in the base currency */
	base_currency_withholding_tax_amount?: number | null;
	profit_analysis?: SageAccountingProfitAnalysis | null;
	/** Indicates if the quote/estimate is tax reconciled or not. */
	tax_reconciled?: boolean | null;
	invoice?: SageAccountingGeneric | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Sales`: Full Access, Restricted Access */
export type SageAccountingSalesInvoice = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** Indicates whether artefact can be edited */
	editable?: boolean | null;
	/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
	vat_reverse_charge?: boolean | null;
	/** The tax calculation method, if applicable, for this sales invoice, returns invoice, cash or retailer. */
	tax_calculation_method?: string | null;
	/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
	destination_consignment?: boolean | null;
	/** Indicates whether destination vat rates are in use */
	destination_vat_rates_in_use?: boolean | null;
	transaction?: SageAccountingTransaction | null;
	transaction_type?: SageAccountingBase | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** Identifies an artefact as CIS (Construction Industry Scheme) applicable - UK only */
	is_cis?: boolean | null;
	/** The total amount of CIS deductible labour - only applicable in UK */
	cis_applicable_amount?: number | null;
	/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
	base_currency_cis_applicable_amount?: number | null;
	/** The total of the artefact with the total of CIS deducted - only applicable in UK */
	total_after_cis_deduction?: number | null;
	/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
	base_currency_total_after_cis_deduction?: number | null;
	/** Identifies an artefact as having CIS Labour line items */
	has_cis_labour?: boolean | null;
	/** Identifies an artefact as having CIS Materials line items */
	has_cis_materials?: boolean | null;
	contact?: SageAccountingContact | null;
	recurring_invoice?: SageAccountingRecurringSalesInvoice | null;
	/** The invoice number prefix */
	invoice_number_prefix?: string | null;
	/** The generated invoice number */
	invoice_number?: string | null;
	/** The name of the contact when the invoice was created */
	contact_name?: string | null;
	/** The reference of the contact when the invoice was created */
	contact_reference?: string | null;
	/** The date of the invoice */
	date?: string | null;
	/** The due date of the invoice */
	due_date?: string | null;
	/** The reference for the invoice */
	reference?: string | null;
	/** The free-form main address of the invoice Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	main_address_free_form?: string | null;
	main_address?: SageAccountingSalesArtefactAddress | null;
	/** The free-form delivery address of the invoice Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	delivery_address_free_form?: string | null;
	delivery_address?: SageAccountingSalesArtefactAddress | null;
	/** Invoice notes */
	notes?: string | null;
	/** Invoice terms and conditions */
	terms_and_conditions?: string | null;
	/** The net shipping amount */
	shipping_net_amount?: number | null;
	shipping_tax_rate?: SageAccountingBase | null;
	/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
	shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the invoice */
	shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount */
	shipping_total_amount?: number | null;
	/** The net amount of the invoice */
	net_amount?: number | null;
	/** The tax amount of the invoice */
	tax_amount?: number | null;
	/** The total amount of the invoice */
	total_amount?: number | null;
	/** The total amount of all payments and allocations */
	payments_allocations_total_amount?: number | null;
	/** The total discount of all payments and allocations */
	payments_allocations_total_discount?: number | null;
	/** The total paid amount of the invoice including any payments, allocations and discounts */
	total_paid?: number | null;
	/** The outstanding amount of the invoice */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the invoice */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the invoice */
	inverse_exchange_rate?: number | null;
	/** The net shipping amount in base currency */
	base_currency_shipping_net_amount?: number | null;
	/** The tax shipping amount in base currency */
	base_currency_shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the invoice in base currency */
	base_currency_shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount in base currency */
	base_currency_shipping_total_amount?: number | null;
	/** The total quantity of the invoice */
	total_quantity?: number | null;
	/** The discount amount on the invoice */
	total_discount_amount?: number | null;
	/** The discount amount on the invoice in base currency */
	base_currency_total_discount_amount?: number | null;
	/** The net amount of the invoice in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the invoice in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the invoice in base currency */
	base_currency_total_amount?: number | null;
	/** The outstanding amount of the invoice in base currency */
	base_currency_outstanding_amount?: number | null;
	status?: SageAccountingBase | null;
	/** Indicates whether the invoice has been sent */
	sent?: boolean | null;
	/** Indicates whether the invoice has been emailed */
	sent_by_email?: boolean | null;
	/** The reason the invoice was voided */
	void_reason?: string | null;
	/** The invoice lines of the invoice */
	invoice_lines?: Array<SageAccountingSalesInvoiceLineItem> | null;
	/** The invoice tax analysis */
	tax_analysis?: Array<SageAccountingArtefactTaxAnalysis> | null;
	detailed_tax_analysis?: SageAccountingArtefactDetailedTaxAnalysis | null;
	/** The associated payments and allocations */
	payments_allocations?: Array<SageAccountingPaymentAllocation> | null;
	/** The date of the last payment */
	last_paid?: string | null;
	original_quote_estimate?: SageAccountingSalesInvoiceQuoteEstimate | null;
	tax_address_region?: SageAccountingBase | null;
	/** Delivery/Performance Date (Germany only) */
	delivery_performance_date?: string | null;
	/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) and Spain (IRPF) */
	withholding_tax_rate?: number | null;
	/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
	withholding_tax_amount?: number | null;
	/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
	base_currency_withholding_tax_amount?: number | null;
	/** The corrective entries associated with the invoice */
	corrections?: Array<SageAccountingSalesCorrectiveInvoice> | null;
	/** Indicates if the sales invoice is tax reconciled or not. */
	tax_reconciled?: boolean | null;
	/** Indicates if the sales invoice was migrated from another system. */
	migrated?: boolean | null;
};

export type SageAccountingSalesInvoiceLineItem = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	/** The description for the invoice line */
	description?: string | null;
	product?: SageAccountingProduct | null;
	service?: SageAccountingService | null;
	ledger_account?: SageAccountingBase | null;
	/** Whether the line item is marked as trade of asset. */
	trade_of_asset?: boolean | null;
	/** The quantity for the invoice line */
	quantity?: number | null;
	/** The unit price for the invoice line */
	unit_price?: number | null;
	/** The net amount for the invoice line */
	net_amount?: number | null;
	tax_rate?: SageAccountingBase | null;
	/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
	tax_amount?: number | null;
	/** The tax breakdown for the invoice line */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the invoice line */
	total_amount?: number | null;
	/** The unit price for the invoice line in base currency */
	base_currency_unit_price?: number | null;
	/** Defines whether the unit price includes tax */
	unit_price_includes_tax?: boolean | null;
	/** The net amount for the invoice line in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount for the invoice line in base currency */
	base_currency_tax_amount?: number | null;
	/** The tax breakdown for the invoice line in base currency */
	base_currency_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the invoice line in base currency */
	base_currency_total_amount?: number | null;
	eu_goods_services_type?: SageAccountingBase | null;
	/** The discount amount for the invoice line */
	discount_amount?: number | null;
	/** The discount amount for the invoice line in base currency */
	base_currency_discount_amount?: number | null;
	/** The discount percentage for the invoice line */
	discount_percentage?: number | null;
	eu_sales_description?: SageAccountingEuSalesDescription | null;
};

export type SageAccountingSalesInvoiceQuoteEstimate = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
};

export type SageAccountingSalesPrice = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name of the product sales price */
	price_name?: string | null;
	/** The sales price amount */
	price?: number | null;
	/** Indicates whether the sales price already includes tax */
	price_includes_tax?: boolean | null;
	product_sales_price_type?: SageAccountingBase | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Sales`: Full Access, Restricted Access */
export type SageAccountingSalesQuote = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** Indicates whether artefact can be edited */
	editable?: boolean | null;
	/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
	vat_reverse_charge?: boolean | null;
	/** The tax calculation method, if applicable, for this sales invoice, returns invoice, cash or retailer. */
	tax_calculation_method?: string | null;
	/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
	destination_consignment?: boolean | null;
	/** Indicates whether destination vat rates are in use */
	destination_vat_rates_in_use?: boolean | null;
	contact?: SageAccountingContact | null;
	/** The quote number prefix */
	quote_number_prefix?: string | null;
	/** The generated quote number */
	quote_number?: string | null;
	/** The name of the contact when the quote was created */
	contact_name?: string | null;
	/** The reference of the contact when the quote was created */
	contact_reference?: string | null;
	/** The date of the quote */
	date?: string | null;
	/** The expiry date of the quote */
	expiry_date?: string | null;
	/** The reference for the quote */
	reference?: string | null;
	/** The free-form main address of the quote Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	main_address_free_form?: string | null;
	main_address?: SageAccountingSalesArtefactAddress | null;
	/** The free-form delivery address of the quote Note: An upper length limit of 500 characters is imposed conditionally and may not apply in every request. A hard upper limit of 65535 characters is imposed by the storage layer, though. */
	delivery_address_free_form?: string | null;
	delivery_address?: SageAccountingSalesArtefactAddress | null;
	/** Quote notes */
	notes?: string | null;
	/** Quote terms and conditions */
	terms_and_conditions?: string | null;
	/** The net shipping amount */
	shipping_net_amount?: number | null;
	shipping_tax_rate?: SageAccountingBase | null;
	/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
	shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the quote */
	shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount */
	shipping_total_amount?: number | null;
	/** The net amount of the quote */
	net_amount?: number | null;
	/** The tax amount of the quote */
	tax_amount?: number | null;
	/** The total amount of the quote */
	total_amount?: number | null;
	currency?: SageAccountingBase | null;
	/** The exchange rate for the quote */
	exchange_rate?: number | null;
	/** The inverse exchange rate for the quote */
	inverse_exchange_rate?: number | null;
	/** The net shipping amount in base currency */
	base_currency_shipping_net_amount?: number | null;
	/** The tax shipping amount in base currency */
	base_currency_shipping_tax_amount?: number | null;
	/** The shipping tax breakdown for the quote in base currency */
	base_currency_shipping_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total shipping amount in base currency */
	base_currency_shipping_total_amount?: number | null;
	/** The total quantity of the quote */
	total_quantity?: number | null;
	/** The discount amount on the quote */
	total_discount_amount?: number | null;
	/** The discount amount on the quote in base currency */
	base_currency_total_discount_amount?: number | null;
	/** The net amount of the quote in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount of the quote in base currency */
	base_currency_tax_amount?: number | null;
	/** The total amount of the quote in base currency */
	base_currency_total_amount?: number | null;
	/** The total amount of all payments and allocations */
	payments_allocations_total_amount?: number | null;
	/** The total discount of all payments and allocations */
	payments_allocations_total_discount?: number | null;
	/** The total paid amount of the quote including any payments, allocations and discounts */
	total_paid?: number | null;
	status?: SageAccountingQuoteStatus | null;
	/** Indicates whether the quote has been sent */
	sent?: boolean | null;
	/** Indicates whether the quote has been emailed */
	sent_by_email?: boolean | null;
	/** The quote lines of the quote */
	quote_lines?: Array<SageAccountingSalesQuoteLineItem> | null;
	/** The quote tax analysis */
	tax_analysis?: Array<SageAccountingArtefactTaxAnalysis> | null;
	detailed_tax_analysis?: SageAccountingArtefactDetailedTaxAnalysis | null;
	tax_address_region?: SageAccountingBase | null;
	/** IRPF withheld Tax Rate (Spain only) */
	withholding_tax_rate?: number | null;
	/** IRPF withheld Tax Amount (Spain only) */
	withholding_tax_amount?: number | null;
	/** IRPF withheld Tax Amount (Spain only) in the base currency */
	base_currency_withholding_tax_amount?: number | null;
	profit_analysis?: SageAccountingProfitAnalysis | null;
	/** Indicates if the quote/estimate is tax reconciled or not. */
	tax_reconciled?: boolean | null;
	invoice?: SageAccountingGeneric | null;
};

export type SageAccountingSalesQuoteLineItem = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The analysis types information */
	analysis_type_categories?: Array<SageAccountingAnalysisTypeLineItem> | null;
	/** The description for the quote line */
	description?: string | null;
	product?: SageAccountingProduct | null;
	service?: SageAccountingService | null;
	ledger_account?: SageAccountingBase | null;
	/** Whether the line item is marked as trade of asset. */
	trade_of_asset?: boolean | null;
	/** The quantity for the quote line */
	quantity?: number | null;
	/** The unit price for the quote line */
	unit_price?: number | null;
	/** The net amount for the quote line */
	net_amount?: number | null;
	tax_rate?: SageAccountingBase | null;
	/** The tax amount for the quote line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you want… */
	tax_amount?: number | null;
	/** The tax breakdown for the quote line */
	tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the quote line */
	total_amount?: number | null;
	/** The unit price for the quote line in base currency */
	base_currency_unit_price?: number | null;
	/** Defines whether the unit price includes tax */
	unit_price_includes_tax?: boolean | null;
	/** The net amount for the quote line in base currency */
	base_currency_net_amount?: number | null;
	/** The tax amount for the quote line in base currency */
	base_currency_tax_amount?: number | null;
	/** The tax breakdown for the quote line in base currency */
	base_currency_tax_breakdown?: Array<SageAccountingTaxBreakdown> | null;
	/** The total amount for the quote line in base currency */
	base_currency_total_amount?: number | null;
	eu_goods_services_type?: SageAccountingBase | null;
	/** The discount amount for the quote line */
	discount_amount?: number | null;
	/** The discount amount for the quote line in base currency */
	base_currency_discount_amount?: number | null;
	/** The discount percentage for the quote line */
	discount_percentage?: number | null;
	eu_sales_description?: SageAccountingEuSalesDescription | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Products & Services`: Restricted Access, Full Access */
export type SageAccountingService = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** Indicates whether the service can be deleted */
	deletable?: boolean | null;
	/** Indicates whether the service can be deactivated */
	deactivatable?: boolean | null;
	/** Indicates whether the service has been used on a recurring invoice */
	used_on_recurring_invoice?: boolean | null;
	/** The item code for the service */
	item_code?: string | null;
	/** The service description */
	description?: string | null;
	/** The notes for the service */
	notes?: string | null;
	sales_ledger_account?: SageAccountingBase | null;
	purchase_ledger_account?: SageAccountingBase | null;
	sales_tax_rate?: SageAccountingBase | null;
	purchase_tax_rate?: SageAccountingBase | null;
	/** The sales rates for the service */
	sales_rates?: Array<SageAccountingRate> | null;
	/** Used when importing services from external sources */
	source_guid?: string | null;
	/** The service purchase description */
	purchase_description?: string | null;
	usual_supplier?: SageAccountingContact | null;
	/** Indicates whether the service is active */
	active?: boolean | null;
	/** The cost price of the service */
	cost_price?: number | null;
	/** Indicates whether the service is One Stop Shop */
	oss_service?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Products & Services`: Full Access */
export type SageAccountingServiceRateType = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name of the service rate type */
	name?: string | null;
	/** Indicates whether the rate type is displayed in the application */
	active?: boolean | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Products & Services`: Restricted Access, Full Access */
export type SageAccountingStockItem = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The datetime when the item was deleted */
	deleted_at?: string | null;
	/** Indicates whether the stock item can be deleted */
	deletable?: boolean | null;
	/** Indicates whether the stock item can be deactivated */
	deactivatable?: boolean | null;
	/** Indicates whether the stock item has been used on a recurring invoice */
	used_on_recurring_invoice?: boolean | null;
	/** The item code for the stock item */
	item_code?: string | null;
	/** The stock item description */
	description?: string | null;
	/** The notes for the stock item */
	notes?: string | null;
	sales_ledger_account?: SageAccountingBase | null;
	sales_tax_rate?: SageAccountingBase | null;
	purchase_ledger_account?: SageAccountingBase | null;
	usual_supplier?: SageAccountingContact | null;
	purchase_tax_rate?: SageAccountingBase | null;
	/** The cost price of the stock item */
	cost_price?: number | null;
	/** The sales prices for the stock item */
	sales_prices?: Array<SageAccountingSalesPrice> | null;
	/** Used when importing stock items from external sources */
	source_guid?: string | null;
	/** The stock item purchase description */
	purchase_description?: string | null;
	/** The reorder level for the stock item */
	reorder_level?: number | null;
	/** The reorder quantity for the stock item */
	reorder_quantity?: number | null;
	/** The location for the stock item */
	location?: string | null;
	/** The barcode for the stock item */
	barcode?: string | null;
	/** The supplier part number for stock item */
	supplier_part_number?: string | null;
	/** The weight of stock item */
	weight?: number | null;
	/** The unit of measure of weight for stock item */
	measurement_unit?: string | null;
	/** The weight of stock item converted to the lowest unit of measurement */
	weight_converted?: number | null;
	/** Indicates whether the stock item is active */
	active?: boolean | null;
	/** The current quantity of the stock item held by the business */
	quantity_in_stock?: number | null;
	/** The most recent 'purchase invoice' or 'adjustment in' price */
	last_cost_price?: number | null;
	/** The value of the current stock in terms of the last cost price */
	last_cost_price_stock_value?: number | null;
	/** The average price across all purchases of this stock item */
	average_cost_price?: number | null;
	/** The value of the current stock in terms of the average cost price */
	average_cost_price_stock_value?: number | null;
	/** The date on which the last cost price was last updated */
	cost_price_last_updated?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Products & Services`: Full Access */
export type SageAccountingStockMovement = {
	/** The unique identifier for the item */
	id?: string | null;
	/** Display text for the stock movement */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The movement number of the stock movement */
	movement_number?: string | null;
	/** The date the stock movement occurred */
	date?: string | null;
	/** The cost per unit of stock purchased */
	cost_price?: number | null;
	/** The quantity of the goods adjusted */
	quantity?: number | null;
	/** The transaction details of the stock movement */
	details?: string | null;
	/** The reference of the stock movement */
	reference?: string | null;
	stock_item?: SageAccountingStockItem | null;
};

export type SageAccountingSubscription = {
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Display text for the item */
	displayed_as?: string | null;
	/** The unique identifier for the subscription */
	id?: string | null;
	/** Indicates whether the subscription is active */
	active?: boolean | null;
	status?: string | null;
};

export type SageAccountingTaxBreakdown = {
	tax_rate?: SageAccountingBase | null;
	/** The tax rate percentage */
	percentage?: number | null;
	/** The tax amount for the given tax rate */
	amount?: number | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇩🇪 * Accounting Standard: 🇩🇪 * Accounting Start: 🇩🇪 */
export type SageAccountingTaxOffice = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The tax office number */
	office_number?: string | null;
	/** The tax office name */
	name?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦 * Accounting Standard: 🇨🇦 * Accounting Start: 🇨🇦 ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Settings`: Full Access */
export type SageAccountingTaxProfile = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	tax_type?: SageAccountingBase | null;
	/** The tax number */
	tax_number?: string | null;
	/** The tax number suffix */
	tax_number_suffix?: string | null;
	/** Indicates whether tax is collected for this tax type */
	collect_tax?: boolean | null;
	tax_return_frequency?: SageAccountingBase | null;
	address_region?: SageAccountingAddressRegion | null;
};

/** ### Access Control Restrictions Requires the authenticated user to have any mentioned role in one of the listed areas: * Area: `Settings`: Full Access */
export type SageAccountingTaxRate = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The name of the tax rate */
	name?: string | null;
	/** The agency name (US Only) */
	agency?: string | null;
	/** The current tax rate percentage */
	percentage?: number | null;
	/** The tax rate percentage and date ranges they apply to */
	percentages?: Array<SageAccountingTaxRatePercentage> | null;
	/** Indicates whether the tax rate is displayed in the application */
	is_visible?: boolean | null;
	/** Indicates if tax rate is a retailer rate or not */
	retailer?: boolean | null;
	/** Indicates whether a tax rate can be edited */
	editable?: boolean | null;
	/** Indicates whether a tax rate can be deleted */
	deletable?: boolean | null;
	/** Indicates whether the tax rate is made up of component tax rates */
	is_combined_rate?: boolean | null;
	/** The component tax rates which make up a combined rate */
	component_tax_rates?: Array<SageAccountingComponentTaxRate> | null;
};

export type SageAccountingTaxRatePercentage = {
	/** The percentage of the rate */
	percentage?: number | null;
	/** The start date for the rate */
	from_date?: string | null;
	/** The end date for the rate */
	to_date?: string | null;
};

/** TaxReturn model */
export type SageAccountingTaxReturn = {
	/** The unique identifier for the item */
	id?: string | null;
	/** Display text for the item, includes the period the tax return covers. */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The tax return number. */
	tax_return_number?: string | null;
	/** The tax return from date. This is the start date of the period the tax return covers. */
	period_start_date?: string | null;
	/** The tax return to date. This is the end date of the period the tax return covers. */
	period_end_date?: string | null;
	/** The tax return total amount. */
	total_amount?: number | null;
	/** The tax return paid status. */
	paid?: boolean | null;
	status?: SageAccountingTaxReturnStatus | null;
	tax_return_type?: SageAccountingTaxReturnType | null;
};

export type SageAccountingTaxReturnStatus = {
	/** The tax return status id */
	id?: string | null;
	/** The return status name */
	name?: string | null;
};

export type SageAccountingTaxReturnType = {
	/** The tax return status id */
	id?: string | null;
	/** The return status name */
	name?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇫🇷, 🇬🇧, 🇮🇪, 🇪🇸 * Accounting Standard: 🇫🇷, 🇬🇧, 🇮🇪, 🇪🇸 * Accounting Start: 🇫🇷, 🇬🇧, 🇮🇪, 🇪🇸 */
export type SageAccountingTaxScheme = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 */
export type SageAccountingTaxType = {
	/** The tax type id */
	id?: string | null;
	/** Display text for the item */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** Indicates whether this is a federal tax type */
	federal_tax?: boolean | null;
	country?: SageAccountingBase | null;
	/** The address regions the tax type relates to */
	address_regions?: Array<SageAccountingBase> | null;
	/** The tax rates related to the tax type */
	tax_rates?: Array<SageAccountingBase> | null;
};

/** ### Endpoint Availability * Accounting Plus: 🇨🇦, 🇬🇧, 🇮🇪 * Accounting Standard: 🇬🇧, 🇮🇪 * Accounting Start: 🇨🇦, 🇬🇧, 🇮🇪 ### Access Control Restrictions Requires the authenticated user to have any of the following roles in the area `Journals`: Read Only, Full Access */
export type SageAccountingTransaction = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** The date of the transaction */
	date?: string | null;
	/** Indicates whether the transaction has been deleted */
	deleted?: boolean | null;
	/** The transaction reference */
	reference?: string | null;
	/** The transaction total in the base currency */
	total?: number | null;
	/** The transaction total in the transaction's origin's currency. This is null for some origin types. */
	total_in_transaction_currency?: number | null;
	contact?: SageAccountingBase | null;
	transaction_type?: SageAccountingBase | null;
	origin?: SageAccountingTransactionOrigin | null;
	/** The original entity that generated the transaction */
	audit_trail_id?: string | null;
	/** The number of attachments related to the transaction */
	number_of_attachments?: string | null;
};

export type SageAccountingTransactionOrigin = {
	/** The unique identifier for the item */
	id?: string | null;
	/** The name of the resource */
	displayed_as?: string | null;
	/** The API path for the resource */
	$path?: string | null;
	/** Links for the resource */
	links?: Array<SageAccountingLink> | null;
	/** The due date of the associated item, e.g. an invoice This attribute is only part of the response when the GET paremeter `expand_origin=true` is set in the request URL. Even then, it is only available on transaction origins found at the following endpoints: ["/contact_opening_balance",… */
	due_date?: string | null;
	/** The outstanding amount of the associated item, e.g. an invoice This attribute is only part of the response when the GET paremeter `expand_origin=true` is set in the request URL. Even then, it is only available on transaction origins found at the following endpoints: ["/contact_opening_balance",… */
	outstanding_amount?: number | null;
	currency?: SageAccountingBase | null;
	status?: SageAccountingBase | null;
	/** Indicates whether the associated item, e.g. an invoice, has been sent. This attribute is only present for sales items (not purchase) This attribute is only part of the response when the GET paremeter `expand_origin=true` is set in the request URL. Even then, it is only available on transaction… */
	sent?: boolean | null;
};

/** Returns the User */
export type SageAccountingUser = {
	/** The datetime when the item was created */
	created_at?: string | null;
	/** The datetime when the item was last updated */
	updated_at?: string | null;
	/** Display text for the item */
	displayed_as?: string | null;
	/** The unique identifier for the user */
	id?: string | null;
	/** The first name of the user */
	first_name?: string | null;
	/** The last name of the user */
	last_name?: string | null;
	/** The initials of the user */
	initials?: string | null;
	/** The email address of the user */
	email?: string | null;
	/** The locale of the user */
	locale?: string | null;
};

export type SageAccountingOperationInputs = {
	'addressRegions.get': {
		/** The Address Region Key. */
		key: string;
		/** Specify the attributes that you want to expose for the State (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'addressRegions.list': {
		/** Returns the given number of States per request. */
		items_per_page?: number;
		/** Go to specific page of States */
		page?: number;
		/** Specify the attributes that you want to expose for the States (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Use this to filter by country id */
		country_id?: string;
	};
	'addressTypes.get': {
		/** The Address Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Address Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'addressTypes.list': {
		/** Returns the given number of Address Types per request. */
		items_per_page?: number;
		/** Go to specific page of Address Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Address Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'addresses.create': {
		address: {
			/** Defines the nature of the address (Shipping, Billing, Head Office etc.). Start defaults to "Sales" for Customers and "Purchasing" for Vendors */
			address_type_id: string;
			/** The custom name of the address */
			name: string;
			/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
			is_main_address: boolean;
			/** The first line of the address */
			address_line_1?: string;
			/** The second line of the address */
			address_line_2?: string;
			/** The address town/city */
			city?: string;
			/** The address postal code/zipcode */
			postal_code?: string;
			/** The ID of the Country. */
			country_id?: string;
			/** The related bank account of the address, if the address belongs to a bank account. */
			bank_account_id?: string;
			/** The related contact of the address, if the address belongs to a contact. */
			contact_id?: string;
			/** The address state/province/region */
			region?: string;
			/** The ID of the Country Group. */
			country_group_id?: string;
		};
	};
	'addresses.delete': {
		/** The Address Key. */
		key: string;
	};
	'addresses.get': {
		/** The Address Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Address (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Specify the attributes that you want to expose for the Address (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'addresses.list': {
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by bank account id */
		bank_account_id?: string;
		/** Use this to limit the response to Addresses changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Addresses deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Returns the given number of Addresses per request. */
		items_per_page?: number;
		/** Go to specific page of Addresses */
		page?: number;
		/** Specify the attributes that you want to expose for the Addresses (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'addresses.update': {
		/** The Address Key. */
		key: string;
		address: {
			/** Defines the nature of the address (Shipping, Billing, Head Office etc.). Start defaults to "Sales" for Customers and "Purchasing" for Vendors */
			address_type_id?: string;
			/** The custom name of the address */
			name?: string;
			/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
			is_main_address?: boolean;
			/** The first line of the address */
			address_line_1?: string;
			/** The second line of the address */
			address_line_2?: string;
			/** The address town/city */
			city?: string;
			/** The address postal code/zipcode */
			postal_code?: string;
			/** The ID of the Country. */
			country_id?: string;
			/** The related bank account of the address, if the address belongs to a bank account. */
			bank_account_id?: string;
			/** The related contact of the address, if the address belongs to a contact. */
			contact_id?: string;
			/** The address state/province/region */
			region?: string;
			/** The ID of the Country Group. */
			country_group_id?: string;
		};
	};
	'analysisTypeCategories.create': {
		analysis_type_category: {
			/** The code for the analysis type category */
			code?: string;
			/** The name of the analysis type category */
			name?: string;
			/** The combined_id of the analysis type category */
			combined_id?: string;
			/** The ID of the Analysis Type. */
			analysis_type_id?: string;
		};
	};
	'analysisTypeCategories.delete': {
		/** The Analysis Type Category Key. */
		key: string;
	};
	'analysisTypeCategories.get': {
		/** The Analysis Type Category Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Analysis Type Category (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'analysisTypeCategories.list': {
		/** Use this to limit the response to Analysis Type Categories changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to filter Analysis Type Categories by analysis_type_level */
		analysis_type_level?: 'TRANSACTION' | 'GROUP';
		/** Returns the given number of Analysis Type Categories per request. */
		items_per_page?: number;
		/** Go to specific page of Analysis Type Categories */
		page?: number;
		/** Specify the attributes that you want to expose for the Analysis Type Categories (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'analysisTypeCategories.update': {
		/** The Analysis Type Category Key. */
		key: string;
		analysis_type_category: {
			/** The code for the analysis type category */
			code?: string;
			/** The name of the analysis type category */
			name?: string;
			/** The combined_id of the analysis type category */
			combined_id?: string;
			/** The ID of the Analysis Type. */
			analysis_type_id?: string;
		};
	};
	'analysisTypes.get': {
		/** The Analysis Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Analysis Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'analysisTypes.list': {
		/** Use this to limit the response to Analysis Types changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to filter Analysis Types by analysis_type_level */
		analysis_type_level?: 'TRANSACTION' | 'GROUP';
		/** Use this to filter by the item code or description */
		search?: string;
		/** Returns the given number of Analysis Types per request. */
		items_per_page?: number;
		/** Go to specific page of Analysis Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Analysis Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'analysisTypes.update': {
		/** The Analysis Type Key. */
		key: string;
		analysis_type: {
			/** The areas for which the analysis type is available */
			active_areas?: Array<string>;
			/** The analysis type level */
			analysis_type_level?: Array<string>;
			/** The name of the analysis type */
			name?: string;
			analysis_type_categories?: Array<{
				/** The code for the analysis type category */
				code?: string;
				/** The name of the analysis type category */
				name?: string;
				/** The combined_id of the analysis type category */
				combined_id?: string;
				/** The ID of the Analysis Type. */
				analysis_type_id?: string;
			}>;
		};
	};
	'artefactStatuses.get': {
		/** The Artefact Status Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Artefact Status (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'artefactStatuses.list': {
		/** Returns the given number of Artefact Statuses per request. */
		items_per_page?: number;
		/** Go to specific page of Artefact Statuses */
		page?: number;
		/** Specify the attributes that you want to expose for the Artefact Statuses (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'attachmentContextTypes.get': {
		/** The Attachment Context Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Attachment Context Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'attachmentContextTypes.list': {
		/** Returns the given number of Attachment Context Types per request. */
		items_per_page?: number;
		/** Go to specific page of Attachment Context Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Attachment Context Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'attachments.create': {
		attachment: {
			/** The base64 encoded representation of the file */
			file: string;
			/** The file name of the attachment */
			file_name: string;
			/** The mime type of the attachment */
			mime_type: string;
			/** The description of the attachment */
			description?: string;
			/** The file extension of the attachment */
			file_extension?: string;
			/** The ID of the Transaction. */
			transaction_id?: string;
			/** The file size of the attachment in Bytes */
			file_size?: number;
			/** The ID of the Attachment Context Type. */
			attachment_context_type_id?: string;
			/** The ID of the Attachment Context. */
			attachment_context_id?: string;
			/** Flag to determine whether the attachment should be visible to customers */
			is_public?: boolean;
		};
	};
	'attachments.delete': {
		/** The Attachment Key. */
		key: string;
	};
	'attachments.download': {
		/** The Attachment Key. */
		key: string;
	};
	'attachments.get': {
		/** The Attachment Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Attachment (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'attachments.list': {
		/** Use this to filter Attachments by attachment_context_id. Requires filtering by attachment_context_type_id as well */
		attachment_context_id?: string;
		/** Use this to filter Attachments by attachment_context_type_id. Requires filtering by attachment_context_id as well */
		attachment_context_type_id?: string;
		legacy_attachment_context_type?: string;
		legacy_attachment_context_id?: number;
		/** Use this to limit the response to Attachments changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Attachments deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Returns the given number of Attachments per request. */
		items_per_page?: number;
		/** Go to specific page of Attachments */
		page?: number;
		/** Specify the attributes that you want to expose for the Attachments (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'attachments.update': {
		/** The Attachment Key. */
		key: string;
		attachment: {
			/** The base64 encoded representation of the file */
			file?: string;
			/** The file name of the attachment */
			file_name?: string;
			/** The mime type of the attachment */
			mime_type?: string;
			/** The description of the attachment */
			description?: string;
			/** The file extension of the attachment */
			file_extension?: string;
			/** The ID of the Transaction. */
			transaction_id?: string;
			/** The file size of the attachment in Bytes */
			file_size?: number;
			/** The ID of the Attachment Context Type. */
			attachment_context_type_id?: string;
			/** The ID of the Attachment Context. */
			attachment_context_id?: string;
			/** Flag to determine whether the attachment should be visible to customers */
			is_public?: boolean;
		};
	};
	'bankAccountTypes.get': {
		/** The Bank Account Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Account Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankAccountTypes.list': {
		/** Returns the given number of Account Types per request. */
		items_per_page?: number;
		/** Go to specific page of Account Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Account Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankAccounts.create': {
		bank_account: {
			/** The bank account type for the bank account */
			bank_account_type_id: string;
			/** The ID of the Ledger Account. */
			ledger_account_id?: string;
			/** The nominal code of the bank account */
			nominal_code?: number;
			/** The ID of the Default Payment Method. */
			default_payment_method_id?: string;
			/** The GIFI code of the bank ledger account' GIFI is short for The General Index of Financial Information and it lets the CRA validate tax information electronically instead of manually. Information from financial statements is categorized under the appropriate 4-digit-long GIFI code and entered on… */
			gifi_code?: number;
			/** Indicates whether the Bank account is active or inactive. */
			is_active?: boolean;
			/** The ID of the Currency. */
			currency_id?: string;
			bank_account_details?: {
				/** The account name */
				account_name: string;
				/** The account number */
				account_number?: string;
				/** The sort code */
				sort_code?: string;
				/** The bic */
				bic?: string;
				/** The iban */
				iban?: string;
			};
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Bank Account. */
				bank_account_id?: string;
				/** The ID of the Contact. */
				contact_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The custom name of the address */
				name?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
				/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
				is_main_address?: boolean;
			};
			main_contact_person?: {
				/** The name of the contact */
				name?: string;
				/** The job title of the contact */
				job_title?: string;
				/** The telephone of the contact */
				telephone?: string;
				/** The mobile of the contact */
				mobile?: string;
				/** The email of the contact */
				email?: string;
				/** The fax number of the contact */
				fax?: string;
			};
			journal_code?: {
				/** The name of the journal code */
				name?: string;
				/** The code of the journal code */
				code?: string;
				/** The ID of the Journal Code Type. */
				journal_code_type_id?: string;
				/** The control name of the journal code Control names are identifiers for a journal codes with a specific meaning. Some examples are `AC` for purchases, `VE` for sales, `OD` for other transactions and `REPBAL` for opening balances. */
				control_name?: string;
				/** Indicates whether the journal code is reserved. Reserved journal codes cannot be deleted. A journal code is reserved when it has a control name. Please note that journal codes can also not be deleted when there is any journal that is using the code. */
				reserved?: boolean;
			};
		};
	};
	'bankAccounts.delete': {
		/** The Bank Account Key. */
		key: string;
	};
	'bankAccounts.get': {
		/** The Bank Account Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Bank Account (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Specify the attributes that you want to expose for the Bank Account (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Include bank balance of only cleared transactions in the response. Will default to false if value is not set. */
		show_balance?: string;
	};
	'bankAccounts.getBankFeed': {
		/** The Bank Account GUID. */
		key: string;
	};
	'bankAccounts.list': {
		/** Use this to limit the response to Bank Accounts changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Bank Accounts deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Specify the attributes that you want to expose for nested entities of the Bank Accounts (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to filter out Stripe Bank Accounts */
		exclude_stripe?: boolean;
		/** Use this to filter inactive bank accounts */
		filter_inactive_bank_accounts?: boolean;
		/** The App Name */
		appName?: string;
		/** Returns the given number of Bank Accounts per request. */
		items_per_page?: number;
		/** Go to specific page of Bank Accounts */
		page?: number;
		/** Specify the attributes that you want to expose for the Bank Accounts (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankAccounts.update': {
		/** The Bank Account Key. */
		key: string;
		bank_account: {
			/** The bank account type for the bank account */
			bank_account_type_id?: string;
			/** The ID of the Ledger Account. */
			ledger_account_id?: string;
			/** The nominal code of the bank account */
			nominal_code?: number;
			/** The ID of the Default Payment Method. */
			default_payment_method_id?: string;
			/** The GIFI code of the bank ledger account' GIFI is short for The General Index of Financial Information and it lets the CRA validate tax information electronically instead of manually. Information from financial statements is categorized under the appropriate 4-digit-long GIFI code and entered on… */
			gifi_code?: number;
			/** Indicates whether the Bank account is active or inactive. */
			is_active?: boolean;
			/** The ID of the Currency. */
			currency_id?: string;
			bank_account_details?: {
				/** The account name */
				account_name?: string;
				/** The account number */
				account_number?: string;
				/** The sort code */
				sort_code?: string;
				/** The bic */
				bic?: string;
				/** The iban */
				iban?: string;
			};
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Bank Account. */
				bank_account_id?: string;
				/** The ID of the Contact. */
				contact_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The custom name of the address */
				name?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
				/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
				is_main_address?: boolean;
			};
			main_contact_person?: {
				/** The name of the contact */
				name?: string;
				/** The job title of the contact */
				job_title?: string;
				/** The telephone of the contact */
				telephone?: string;
				/** The mobile of the contact */
				mobile?: string;
				/** The email of the contact */
				email?: string;
				/** The fax number of the contact */
				fax?: string;
			};
			journal_code?: {
				/** The name of the journal code */
				name?: string;
				/** The code of the journal code */
				code?: string;
				/** The ID of the Journal Code Type. */
				journal_code_type_id?: string;
				/** The control name of the journal code Control names are identifiers for a journal codes with a specific meaning. Some examples are `AC` for purchases, `VE` for sales, `OD` for other transactions and `REPBAL` for opening balances. */
				control_name?: string;
				/** Indicates whether the journal code is reserved. Reserved journal codes cannot be deleted. A journal code is reserved when it has a control name. Please note that journal codes can also not be deleted when there is any journal that is using the code. */
				reserved?: boolean;
			};
		};
	};
	'bankDeposits.create': {
		bank_deposit: {
			/** From bank account - money leaves this account */
			from_bank_account_id: string;
			/** To bank account - money goes into this account */
			to_bank_account_id: string;
			/** User generated date of transaction, not necessarily when it was created */
			date: string;
			/** Reference */
			reference: string;
			/** Cash total in the deposit */
			cash_amount: number;
			/** Cheque total in the deposit */
			cheque_amount?: number;
			/** Total of cash and cheques in the deposit */
			total_amount?: number;
		};
	};
	'bankDeposits.delete': {
		/** The Bank Deposit Key. */
		key: string;
	};
	'bankDeposits.get': {
		/** The Bank Deposit Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Deposit (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Specify the attributes that you want to expose for the Deposit (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankDeposits.list': {
		/** Use this to limit the response to Deposits changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Deposits deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter by Deposits dates */
		from_date?: string;
		/** Use this to filter by Deposits dates */
		to_date?: string;
		/** Returns the given number of Deposits per request. */
		items_per_page?: number;
		/** Go to specific page of Deposits */
		page?: number;
		/** Specify the attributes that you want to expose for the Deposits (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'bankOpeningBalances.create': {
		bank_opening_balance: {
			/** The bank account the opening balance relates to */
			bank_account_id: string;
			/** The date of the opening balance */
			date: string;
			/** The debit amount of the opening balance */
			debit: number;
			/** The credit amount of the opening balance */
			credit: number;
			/** The ID of the Transaction Type. */
			transaction_type_id?: string;
		};
	};
	'bankOpeningBalances.delete': {
		/** The Bank Opening Balance Key. */
		key: string;
	};
	'bankOpeningBalances.get': {
		/** The Bank Opening Balance Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Bank Opening Balance (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankOpeningBalances.list': {
		/** Use this to limit the response to Bank Opening Balances changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to filter by bank account id */
		bank_account_id?: string;
		/** Returns the given number of Bank Opening Balances per request. */
		items_per_page?: number;
		/** Go to specific page of Bank Opening Balances */
		page?: number;
		/** Specify the attributes that you want to expose for the Bank Opening Balances (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankOpeningBalances.update': {
		/** The Bank Opening Balance Key. */
		key: string;
		bank_opening_balance: {
			/** The bank account the opening balance relates to */
			bank_account_id?: string;
			/** The date of the opening balance */
			date?: string;
			/** The debit amount of the opening balance */
			debit?: number;
			/** The credit amount of the opening balance */
			credit?: number;
			/** The ID of the Transaction Type. */
			transaction_type_id?: string;
		};
	};
	'bankReconciliations.create': {
		bank_reconciliation: {
			/** The bank account the reconciliation relates to */
			bank_account_id: string;
			/** The date of the bank reconciliation */
			statement_date?: string;
			/** The statement end balance for the reconciliation */
			statement_end_balance?: number;
			/** A reference for the bank reconciliation */
			reference?: string;
			/** The total amount received */
			total_received?: number;
			/** The total amount paid */
			total_paid?: number;
			/** The starting balance of the bank reconciliation */
			starting_balance?: number;
			/** The closing balance of the bank reconciliation */
			closing_balance?: number;
			/** The reconciled balance of the bank reconciliation */
			reconciled_balance?: number;
			/** The difference between the statement end balance and the reconciled balance */
			balance_difference?: number;
			/** The ID of the Status. */
			status_id?: string;
		};
	};
	'bankReconciliations.get': {
		/** The Bank Reconciliation Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Bank Reconciliation (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankReconciliations.list': {
		/** Use this to limit the response to Bank Reconciliations changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to filter by bank account id */
		bank_account_id?: string;
		/** Returns the given number of Bank Reconciliations per request. */
		items_per_page?: number;
		/** Go to specific page of Bank Reconciliations */
		page?: number;
		/** Specify the attributes that you want to expose for the Bank Reconciliations (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankReconciliations.update': {
		/** The Bank Reconciliation Key. */
		key: string;
		bank_reconciliation: {
			/** The bank account the reconciliation relates to */
			bank_account_id?: string;
			/** The date of the bank reconciliation */
			statement_date?: string;
			/** The statement end balance for the reconciliation */
			statement_end_balance?: number;
			/** A reference for the bank reconciliation */
			reference?: string;
			/** The total amount received */
			total_received?: number;
			/** The total amount paid */
			total_paid?: number;
			/** The starting balance of the bank reconciliation */
			starting_balance?: number;
			/** The closing balance of the bank reconciliation */
			closing_balance?: number;
			/** The reconciled balance of the bank reconciliation */
			reconciled_balance?: number;
			/** The difference between the statement end balance and the reconciled balance */
			balance_difference?: number;
			/** The ID of the Status. */
			status_id?: string;
		};
	};
	'bankTransfers.create': {
		bank_transfer: {
			/** The bank account that the money was transfered from */
			from_bank_account_id: string;
			/** The bank account that the money was transfered to */
			to_bank_account_id: string;
			/** The date of the bank transfer */
			date: string;
			/** The amount of the bank transfer */
			amount: number;
			/** The reference for the bank transfer */
			reference?: string;
			/** The description for the bank transfer */
			description?: string;
		};
	};
	'bankTransfers.delete': {
		/** The Bank Transfer Key. */
		key: string;
	};
	'bankTransfers.get': {
		/** The Bank Transfer Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Bank Transfer (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Specify the attributes that you want to expose for the Bank Transfer (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'bankTransfers.list': {
		/** Use this to limit the response to Bank Transfers changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Bank Transfers deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter by Bank Transfers dates */
		from_date?: string;
		/** Use this to filter by Bank Transfers dates */
		to_date?: string;
		/** Returns the given number of Bank Transfers per request. */
		items_per_page?: number;
		/** Go to specific page of Bank Transfers */
		page?: number;
		/** Specify the attributes that you want to expose for the Bank Transfers (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'bankTransfers.update': {
		/** The Bank Transfer Key. */
		key: string;
		bank_transfer: {
			/** The bank account that the money was transfered from */
			from_bank_account_id?: string;
			/** The bank account that the money was transfered to */
			to_bank_account_id?: string;
			/** The date of the bank transfer */
			date?: string;
			/** The amount of the bank transfer */
			amount?: number;
			/** The reference for the bank transfer */
			reference?: string;
			/** The description for the bank transfer */
			description?: string;
		};
	};
	'businessActivityTypes.get': {
		/** The Business Activity Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Business Classification (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'businessActivityTypes.list': {
		/** Returns the given number of Business Classifications per request. */
		items_per_page?: number;
		/** Go to specific page of Business Classifications */
		page?: number;
		/** Specify the attributes that you want to expose for the Business Classifications (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'businessExchangeRates.create': {
		business_exchange_rate: {
			/** The foreign currency */
			currency_id: string;
			/** The exchange rate */
			rate: number;
			/** The inverse exchange rate */
			inverse_rate?: number;
			/** The ID of the Base Currency. */
			base_currency_id?: string;
		};
	};
	'businessExchangeRates.delete': {
		/** The Business Exchange Rate Key. */
		key: string;
	};
	'businessExchangeRates.get': {
		/** The Business Exchange Rate Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Business Exchange Rate (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'businessExchangeRates.list': {
		/** Returns the given number of Business Exchange Rates per request. */
		items_per_page?: number;
		/** Go to specific page of Business Exchange Rates */
		page?: number;
		/** Specify the attributes that you want to expose for the Business Exchange Rates (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'businessExchangeRates.update': {
		/** The Business Exchange Rate Key. */
		key: string;
		business_exchange_rate: {
			/** The foreign currency */
			currency_id?: string;
			/** The exchange rate */
			rate?: number;
			/** The inverse exchange rate */
			inverse_rate?: number;
			/** The ID of the Base Currency. */
			base_currency_id?: string;
		};
	};
	'businessSettings.get': Record<string, never>;
	'businessSettings.update': {
		business_settings: {
			/** SIRET Number (France only) */
			siret?: string;
			/** Member of Approved Management Centres (France only) */
			management_centre_member?: boolean;
			/** RCS Number (France only) */
			rcs_number?: string;
			/** Share Capital (France only) */
			share_capital?: number;
			/** The ID of the Business Activity Type. */
			business_activity_type_id?: string;
			/** The ID of the Legal Form Type. */
			legal_form_type_id?: string;
			/** Auxiliary Accounts Visible (France & Spain only) */
			auxiliary_accounts_visible?: boolean;
			/** The ID of the Business Type. */
			business_type_id?: string;
			/** The ID of the Country Of Registration. */
			country_of_registration_id?: string;
			/** Quick Start Wizard completion */
			wizard_complete?: boolean;
			default_ledger_accounts?: {
				/** The ID of the Bank Charges Ledger Account. */
				bank_charges_ledger_account_id?: string;
				/** The ID of the Bank Interest Received Ledger Account. */
				bank_interest_received_ledger_account_id?: string;
				/** The ID of the Bank Interest Charges Paid Ledger Account. */
				bank_interest_charges_paid_ledger_account_id?: string;
				/** The ID of the Exchange Rate Gains Ledger Account. */
				exchange_rate_gains_ledger_account_id?: string;
				/** The ID of the Exchange Rate Losses Ledger Account. */
				exchange_rate_losses_ledger_account_id?: string;
				/** The ID of the Sales Ledger Account. */
				sales_ledger_account_id?: string;
				/** The ID of the Sales Discount Ledger Account. */
				sales_discount_ledger_account_id?: string;
				/** The ID of the Purchase Ledger Account. */
				purchase_ledger_account_id?: string;
				/** The ID of the Purchase Discount Ledger Account. */
				purchase_discount_ledger_account_id?: string;
				/** The ID of the Product Sales Ledger Account. */
				product_sales_ledger_account_id?: string;
				/** The ID of the Product Purchase Ledger Account. */
				product_purchase_ledger_account_id?: string;
				/** The ID of the Service Sales Ledger Account. */
				service_sales_ledger_account_id?: string;
				/** The ID of the Service Purchase Ledger Account. */
				service_purchase_ledger_account_id?: string;
				/** The ID of the Stock Purchase Ledger Account. */
				stock_purchase_ledger_account_id?: string;
				/** The ID of the Other Receipt Ledger Account. */
				other_receipt_ledger_account_id?: string;
				/** The ID of the Other Payment Ledger Account. */
				other_payment_ledger_account_id?: string;
				/** The ID of the Customer Receipt Discount Ledger Account. */
				customer_receipt_discount_ledger_account_id?: string;
				/** The ID of the Vendor Payment Discount Ledger Account. */
				vendor_payment_discount_ledger_account_id?: string;
				/** The ID of the Carriage Ledger Account. */
				carriage_ledger_account_id?: string;
			};
		};
	};
	'businessTypes.get': {
		/** The Business Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the For Business Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'businessTypes.list': {
		/** Returns the given number of For Business Types per request. */
		items_per_page?: number;
		/** Go to specific page of For Business Types */
		page?: number;
		/** Specify the attributes that you want to expose for the For Business Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'businesses.get': {
		/** The ID of the business. Use `lead` to get your lead business. */
		key: string;
	};
	'businesses.list': {
		/** Returns active businesses if set to true */
		active_only?: boolean;
		/** Use this to filter businesses by business name. A max string length of 255 is permitted */
		name?: string;
		/** Use this to filter businesses by product family. Valid values are sbc_payroll and sbc_accounting. */
		product_family?: string;
		/** Returns the given number of businesses per request. */
		items_per_page?: number;
		/** Go to specific page of businesses. The first page is 1. */
		page?: number;
	};
	'businesses.update': {
		key: string;
		business?: {
			/** The name of the business */
			name?: string;
			/** The first line of the business address */
			address_line_1?: string;
			/** The second line of the business address */
			address_line_2?: string;
			/** The business address town/city */
			city?: string;
			/** The business address state/province/region */
			region?: string;
			/** The business address postal code/zipcode */
			postal_code?: string;
			/** The telephone of the business */
			telephone?: string;
			/** The mobile of the business */
			mobile?: string;
			/** The website of the business */
			website?: string;
		};
	};
	'catalogItemTypes.get': {
		/** The Catalog Item Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Catalog Item Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'catalogItemTypes.list': {
		/** Returns the given number of Catalog Item Types per request. */
		items_per_page?: number;
		/** Go to specific page of Catalog Item Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Catalog Item Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'cisSettings.list': Record<string, never>;
	'cisSettings.update': {
		cis_settings: {
			/** Unique Tax Reference, format should match ########## (10 digits) e.g. 1234567890 */
			unique_tax_reference?: string;
			/** Contractor status */
			contractor?: boolean;
			/** Subcontractor status */
			subcontractor?: boolean;
			/** Accounts Office Reference, format should match ###PX???????? e.g. 123PA1234567A or 123PA12345678 */
			accounts_office_reference?: string;
			/** PAYE Reference, format should match ###/X?##### e.g. 123/A45678 or 123/AB45678 */
			paye_reference?: string;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
		};
	};
	'coaAccounts.get': {
		/** The Coa Account Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Coa Account (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'coaAccounts.list': {
		/** Use this to filter by COA Template */
		coa_template_id?: string;
		/** Use this to limit the response to Coa Accounts changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Returns the given number of Coa Accounts per request. */
		items_per_page?: number;
		/** Go to specific page of Coa Accounts */
		page?: number;
		/** Specify the attributes that you want to expose for the Coa Accounts (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'coaTemplates.get': {
		/** The Coa Template Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Coa Template (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'coaTemplates.list': {
		/** Returns the given number of Coa Templates per request. */
		items_per_page?: number;
		/** Go to specific page of Coa Templates */
		page?: number;
		/** Specify the attributes that you want to expose for the Coa Templates (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Use this to filter by country id */
		country_id?: string;
	};
	'contactAllocations.create': {
		contact_allocation: {
			/** The transaction type of the allocation */
			transaction_type_id: string;
			/** The contact that the allocation relates to */
			contact_id: string;
			/** The date the allocation was made */
			date?: string;
			/** The payment lines of the payment */
			allocated_artefacts: Array<{
				/** The ID of the Artefact. */
				artefact_id?: string;
				/** The allocated amount */
				amount?: number;
			}>;
		};
	};
	'contactAllocations.delete': {
		/** The Contact Allocation Key. */
		key: string;
	};
	'contactAllocations.get': {
		/** The Contact Allocation Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Allocation (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactAllocations.list': {
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by transaction type id */
		transaction_type_id?: string;
		/** Use this to limit the response to Allocations changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Allocations deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Returns the given number of Allocations per request. */
		items_per_page?: number;
		/** Go to specific page of Allocations */
		page?: number;
		/** Specify the attributes that you want to expose for the Allocations (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'contactAllocations.update': {
		/** The Contact Allocation Key. */
		key: string;
		contact_allocation: {
			/** The transaction type of the allocation */
			transaction_type_id?: string;
			/** The contact that the allocation relates to */
			contact_id?: string;
			/** The date the allocation was made */
			date?: string;
			allocated_artefacts?: Array<{
				/** The ID of the Artefact. */
				artefact_id?: string;
				/** The allocated amount */
				amount?: number;
			}>;
		};
	};
	'contactOpeningBalanceTypes.get': {
		/** The Contact Opening Balance Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Batch Entry Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactOpeningBalanceTypes.list': {
		/** Returns the given number of Batch Entry Types per request. */
		items_per_page?: number;
		/** Go to specific page of Batch Entry Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Batch Entry Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactOpeningBalances.create': {
		contact_opening_balance: {
			/** The type of contact opening balance e.g. invoice or credit note */
			contact_opening_balance_type_id: string;
			/** The date of the opening balance */
			date: string;
			/** The contact the opening balance relates to */
			contact_id: string;
			/** The reference for the opening balance */
			reference: string;
			/** The total amount of the opening balance */
			total_amount: number;
			/** The ID of the Transaction Type. */
			transaction_type_id?: string;
			/** A description of the opening balance */
			details?: string;
			/** The net amount of the opening balance */
			net_amount?: number;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			/** The tax amount of the opening balance */
			tax_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the opening balance */
			exchange_rate?: number;
			/** The net amount of the opening balance in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the opening balance in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the opening balance in base currency */
			base_currency_total_amount?: number;
		};
	};
	'contactOpeningBalances.delete': {
		/** The Contact Opening Balance Key. */
		key: string;
	};
	'contactOpeningBalances.get': {
		/** The Contact Opening Balance Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Batch Entry (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactOpeningBalances.list': {
		/** Use this to limit the response to Batch Entries changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Batch Entries deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter by contact type id */
		contact_type_id?: string;
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Returns the given number of Batch Entries per request. */
		items_per_page?: number;
		/** Go to specific page of Batch Entries */
		page?: number;
		/** Specify the attributes that you want to expose for the Batch Entries (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactOpeningBalances.update': {
		/** The Contact Opening Balance Key. */
		key: string;
		contact_opening_balance: {
			/** The type of contact opening balance e.g. invoice or credit note */
			contact_opening_balance_type_id?: string;
			/** The date of the opening balance */
			date?: string;
			/** The contact the opening balance relates to */
			contact_id?: string;
			/** The reference for the opening balance */
			reference?: string;
			/** The total amount of the opening balance */
			total_amount?: number;
			/** The ID of the Transaction Type. */
			transaction_type_id?: string;
			/** A description of the opening balance */
			details?: string;
			/** The net amount of the opening balance */
			net_amount?: number;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			/** The tax amount of the opening balance */
			tax_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the opening balance */
			exchange_rate?: number;
			/** The net amount of the opening balance in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the opening balance in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the opening balance in base currency */
			base_currency_total_amount?: number;
		};
	};
	'contactPayments.create': {
		contact_payment: {
			/** The transaction type of the payment */
			transaction_type_id: string;
			/** The contact of the payment */
			contact_id: string;
			/** The bank account of the payment */
			bank_account_id: string;
			/** The date the payment was made */
			date: string;
			/** The total amount of the payment */
			total_amount: number;
			/** The ID of the Payment Method. */
			payment_method_id?: string;
			/** The net amount of the payment */
			net_amount?: number;
			/** The tax amount of the payment */
			tax_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate of the payment */
			exchange_rate?: number;
			/** The net amount of the payment in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the payment in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the payment in base currency */
			base_currency_total_amount?: number;
			/** The currency conversion charges in base currency */
			base_currency_currency_charge?: number;
			/** A reference for the payment */
			reference?: string;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			allocated_artefacts?: Array<{
				/** The ID of the Artefact. */
				artefact_id?: string;
				/** The allocated amount */
				amount?: number;
				/** The allocated discount */
				discount?: number;
			}>;
			payment_on_account?: {
				/** The name of the contact when the payment on account was created */
				contact_name?: string;
				/** The reference of the contact when the payment on account was created */
				contact_reference?: string;
				/** The ID of the Contact. */
				contact_id?: string;
				/** The date of the payment on account */
				date?: string;
				/** The reference for the payment on account */
				reference?: string;
				/** The net amount of the payment on account */
				net_amount?: number;
				/** The tax amount of the payment on account */
				tax_amount?: number;
				/** The total amount of the payment on account */
				total_amount?: number;
				/** The outstanding amount of the payment on account */
				outstanding_amount?: number;
				/** The ID of the Currency. */
				currency_id?: string;
				/** The exchange rate for the payment on account */
				exchange_rate?: number;
				/** The net amount of the payment on account in base currency */
				base_currency_net_amount?: number;
				/** The tax amount of the payment on account in base currency */
				base_currency_tax_amount?: number;
				/** The total amount of the payment on account in base currency */
				base_currency_total_amount?: number;
				/** The outstanding amount of the payment on account in base currency */
				base_currency_outstanding_amount?: number;
				/** The ID of the Status. */
				status_id?: string;
			};
		};
	};
	'contactPayments.delete': {
		/** The Contact Payment Key. */
		key: string;
	};
	'contactPayments.get': {
		/** The Contact Payment Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Artefact Payment (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactPayments.list': {
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by bank account id */
		bank_account_id?: string;
		/** Use this to filter by transaction type id */
		transaction_type_id?: string;
		/** Use this to limit the response to Artefact Payments changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Artefact Payments deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter by Artefact Payments dates */
		from_date?: string;
		/** Use this to filter by Artefact Payments dates */
		to_date?: string;
		/** Returns the given number of Artefact Payments per request. */
		items_per_page?: number;
		/** Go to specific page of Artefact Payments */
		page?: number;
		/** Specify the attributes that you want to expose for the Artefact Payments (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'contactPayments.update': {
		/** The Contact Payment Key. */
		key: string;
		contact_payment: {
			/** The transaction type of the payment */
			transaction_type_id?: string;
			/** The contact of the payment */
			contact_id?: string;
			/** The bank account of the payment */
			bank_account_id?: string;
			/** The date the payment was made */
			date?: string;
			/** The total amount of the payment */
			total_amount?: number;
			/** The ID of the Payment Method. */
			payment_method_id?: string;
			/** The net amount of the payment */
			net_amount?: number;
			/** The tax amount of the payment */
			tax_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate of the payment */
			exchange_rate?: number;
			/** The net amount of the payment in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the payment in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the payment in base currency */
			base_currency_total_amount?: number;
			/** The currency conversion charges in base currency */
			base_currency_currency_charge?: number;
			/** A reference for the payment */
			reference?: string;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			allocated_artefacts?: Array<{
				/** The ID of the Artefact. */
				artefact_id?: string;
				/** The allocated amount */
				amount?: number;
				/** The allocated discount */
				discount?: number;
			}>;
			payment_on_account?: {
				/** The name of the contact when the payment on account was created */
				contact_name?: string;
				/** The reference of the contact when the payment on account was created */
				contact_reference?: string;
				/** The ID of the Contact. */
				contact_id?: string;
				/** The date of the payment on account */
				date?: string;
				/** The reference for the payment on account */
				reference?: string;
				/** The net amount of the payment on account */
				net_amount?: number;
				/** The tax amount of the payment on account */
				tax_amount?: number;
				/** The total amount of the payment on account */
				total_amount?: number;
				/** The outstanding amount of the payment on account */
				outstanding_amount?: number;
				/** The ID of the Currency. */
				currency_id?: string;
				/** The exchange rate for the payment on account */
				exchange_rate?: number;
				/** The net amount of the payment on account in base currency */
				base_currency_net_amount?: number;
				/** The tax amount of the payment on account in base currency */
				base_currency_tax_amount?: number;
				/** The total amount of the payment on account in base currency */
				base_currency_total_amount?: number;
				/** The outstanding amount of the payment on account in base currency */
				base_currency_outstanding_amount?: number;
				/** The ID of the Status. */
				status_id?: string;
			};
		};
	};
	'contactPersonTypes.get': {
		/** The Contact Person Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Contact Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactPersonTypes.list': {
		/** Returns the given number of Contact Types per request. */
		items_per_page?: number;
		/** Go to specific page of Contact Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Contact Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactPersons.create': {
		contact_person: {
			/** The address of the contact person */
			address_id: string;
			/** The name of the contact person */
			name: string;
			/** The IDs of the Contact Person Types. */
			contact_person_type_ids: Array<string>;
			/** The job title of the contact person */
			job_title?: string;
			/** The telephone number of the contact person */
			telephone?: string;
			/** The mobile number of the contact person */
			mobile?: string;
			/** The email address of the contact person */
			email?: string;
			/** The fax number of the contact person */
			fax?: string;
			/** Indicates whether this is the main contact person. Per contact, only one main contact can be selected. */
			is_main_contact?: boolean;
			/** Indicates whether this contact person is a preferred contact */
			is_preferred_contact?: boolean;
		};
	};
	'contactPersons.delete': {
		/** The Contact Person Key. */
		key: string;
	};
	'contactPersons.get': {
		/** The Contact Person Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Address Contact (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Specify the attributes that you want to expose for the Address Contact (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactPersons.list': {
		/** Use this to filter by address id */
		address_id?: string;
		/** Use this to limit the response to Address Contacts changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Address Contacts deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter by the contact person email address. */
		email?: string;
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Returns the given number of Address Contacts per request. */
		items_per_page?: number;
		/** Go to specific page of Address Contacts */
		page?: number;
		/** Specify the attributes that you want to expose for the Address Contacts (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactPersons.update': {
		/** The Contact Person Key. */
		key: string;
		contact_person: {
			/** The address of the contact person */
			address_id?: string;
			/** The name of the contact person */
			name?: string;
			/** The IDs of the Contact Person Types. */
			contact_person_type_ids?: Array<string>;
			/** The job title of the contact person */
			job_title?: string;
			/** The telephone number of the contact person */
			telephone?: string;
			/** The mobile number of the contact person */
			mobile?: string;
			/** The email address of the contact person */
			email?: string;
			/** The fax number of the contact person */
			fax?: string;
			/** Indicates whether this is the main contact person. Per contact, only one main contact can be selected. */
			is_main_contact?: boolean;
			/** Indicates whether this contact person is a preferred contact */
			is_preferred_contact?: boolean;
		};
	};
	'contactTypes.get': {
		/** The Contact Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Contact Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contactTypes.list': {
		/** Returns the given number of Contact Types per request. */
		items_per_page?: number;
		/** Go to specific page of Contact Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Contact Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contacts.create': {
		contact: {
			/** The contact's full name or business name */
			name: string;
			/** The IDs of the Contact Types. */
			contact_type_ids: Array<string>;
			/** Unique reference for the contact */
			reference?: string;
			/** The ID of the Default Sales Ledger Account. */
			default_sales_ledger_account_id?: string;
			/** The ID of the Default Sales Tax Rate. */
			default_sales_tax_rate_id?: string;
			/** The ID of the Default Purchase Ledger Account. */
			default_purchase_ledger_account_id?: string;
			/** The VAT registration number of the contact. The format will be validated. */
			tax_number?: string;
			/** The notes for the contact */
			notes?: string;
			/** The locale for the contact */
			locale?: string;
			/** Custom credit limit amount for the contact. <i>not applicable to Start</i> */
			credit_limit?: number;
			/** Custom credit days for the contact. If returned as null in a GET response, you may want to GET /invoice_settings and use 'customer_credit_days'/'vendor_credit_days' as default/fallback according to your use case. */
			credit_days?: number;
			/** Credit terms options determine how invoice due dates are calculated. Options include: end of next month, a delay of supplier credit_days and immediately. Only: month_end_invoice, date_from_invoice, immediate_invoice, month_end_payment, date_from_payment, immediate_payment are valid values. If… */
			credit_terms?:
				| 'month_end_invoice'
				| 'date_from_invoice'
				| 'immediate_invoice'
				| 'month_end_payment'
				| 'date_from_payment'
				| 'immediate_payment';
			/** Custom terms and conditions for the contact. If set will override global /invoice_settings default terms and conditions. <i>Customers only</i> */
			credit_terms_and_conditions?: string;
			/** The ID of the Product Sales Price Type. */
			product_sales_price_type_id?: string;
			/** Used when importing contacts from external sources */
			source_guid?: string;
			/** The ID of the Currency. */
			currency_id?: string;
			/** Auxiliary reference. Previously used for German "Kreditorennummer" and "Debitorennummer". */
			aux_reference?: string;
			/** The registered number of the contact's business. Only used for German businesses and represents the "Steuernummer" there (not the "USt-ID"). */
			registered_number?: string;
			/** <b>France:</b> The tax calculation method used to define tax treatment <i>Vendors only</i> <b>Spain:</b> Defines if contact is a retailer and tax is subject to Recargo de Equivalencia <i>Customers only</i> <b>United Kingdom:</b> Defines if contact tax treatment is domestic reverse charge… */
			tax_calculation?: string;
			/** Auxiliary account - used when auxiliary accounting is enabled in business settings. <i>Available only in Spain and France</i> */
			auxiliary_account?: string;
			/** Identifies a contact should be blocked due to destination vat */
			destination_vat_blocking?: boolean;
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Bank Account. */
				bank_account_id?: string;
				/** The ID of the Contact. */
				contact_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The custom name of the address */
				name?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
				/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
				is_main_address?: boolean;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Bank Account. */
				bank_account_id?: string;
				/** The ID of the Contact. */
				contact_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The custom name of the address */
				name?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
				/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
				is_main_address?: boolean;
			};
			main_contact_person?: {
				/** The IDs of the Contact Person Types. */
				contact_person_type_ids?: Array<string>;
				/** The name of the contact person */
				name?: string;
				/** The job title of the contact person */
				job_title?: string;
				/** The telephone number of the contact person */
				telephone?: string;
				/** The mobile number of the contact person */
				mobile?: string;
				/** The email address of the contact person */
				email?: string;
				/** The fax number of the contact person */
				fax?: string;
				/** Indicates whether this is the main contact person. Per contact, only one main contact can be selected. */
				is_main_contact?: boolean;
				/** The ID of the Address. */
				address_id?: string;
				/** Indicates whether this contact person is a preferred contact */
				is_preferred_contact?: boolean;
			};
			bank_account_details?: {
				/** The account name */
				account_name?: string;
				/** The account number */
				account_number?: string;
				/** The sort code */
				sort_code?: string;
				/** The bic */
				bic?: string;
				/** The iban */
				iban?: string;
			};
			tax_treatment?: {
				/** Indicates a contact where home country tax rules should be applied */
				home_tax?: boolean;
				/** Indicates a contact where EC tax rules should be applied */
				eu_tax_registered?: boolean;
				/** Indicates an EU contact without a tax number - home tax rules should be applied */
				eu_not_tax_registered?: boolean;
				/** Indicates a contact where rest of world tax rules should be applied */
				rest_of_world_tax?: boolean;
				/** Indicates a contact where import rules should be appliedOnly used for suppliers and FR, ES, IE and UK businesses */
				is_importer?: boolean;
			};
		};
	};
	'contacts.delete': {
		/** The Contact Key. */
		key: string;
	};
	'contacts.get': {
		/** The Contact Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Contact (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to display the balance for a contact. */
		show_balance?: boolean;
		/** Use this to determine the correct tax treatment for a contact on a given date. */
		context_date?: string;
		show_unfinished_recurring_invoices_status?: boolean;
		/** Specify the attributes that you want to expose for the Contact (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contacts.list': {
		/** Use this to limit the response to Contacts changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Contacts deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter by contact type id */
		contact_type_id?: string;
		/** Use this to filter out system entities, not applicable for transaction creation */
		exclude_system?: boolean;
		/** Use this to filter the response for contacts with the same country as the business. */
		home_contacts_only?: boolean;
		/** Specify the attributes that you want to expose for nested entities of the Contacts (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to display the balance for a contact. */
		show_balance?: boolean;
		/** Use this to determine the correct tax treatment for a contact on a given date. */
		context_date?: string;
		/** Use this to filter by the contact name, company name or reference. */
		search?: string;
		/** Use this to filter by the contact person email address. */
		email?: string;
		show_unfinished_recurring_invoices_status?: boolean;
		/** Use this to filter inactive contacts */
		filter_inactive_contacts?: boolean;
		/** Returns the given number of Contacts per request. */
		items_per_page?: number;
		/** Go to specific page of Contacts */
		page?: number;
		/** Specify the attributes that you want to expose for the Contacts (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'contacts.update': {
		/** The Contact Key. */
		key: string;
		contact: {
			/** The contact's full name or business name */
			name?: string;
			/** The IDs of the Contact Types. */
			contact_type_ids?: Array<string>;
			/** Unique reference for the contact */
			reference?: string;
			/** The ID of the Default Sales Ledger Account. */
			default_sales_ledger_account_id?: string;
			/** The ID of the Default Sales Tax Rate. */
			default_sales_tax_rate_id?: string;
			/** The ID of the Default Purchase Ledger Account. */
			default_purchase_ledger_account_id?: string;
			/** The VAT registration number of the contact. The format will be validated. */
			tax_number?: string;
			/** The notes for the contact */
			notes?: string;
			/** The locale for the contact */
			locale?: string;
			/** Custom credit limit amount for the contact <i>not applicable to Start</i> */
			credit_limit?: number;
			/** Custom credit days for the contact. If returned as null in a GET response, you may want to GET /invoice_settings and use 'customer_credit_days'/'vendor_credit_days' as default/fallback according to your use case. */
			credit_days?: number;
			/** Credit terms options determine how invoice due dates are calculated. Options include: end of next month, a delay of supplier credit_days and immediately. Only: month_end_invoice, date_from_invoice, immediate_invoice, month_end_payment, date_from_payment, immediate_payment are valid values. If… */
			credit_terms?:
				| 'month_end_invoice'
				| 'date_from_invoice'
				| 'immediate_invoice'
				| 'month_end_payment'
				| 'date_from_payment'
				| 'immediate_payment';
			/** Custom terms and conditions for the contact. If set will override global /invoice_settings default terms and conditions. <i>Customers only</i> */
			credit_terms_and_conditions?: string;
			/** The ID of the Product Sales Price Type. */
			product_sales_price_type_id?: string;
			/** Used when importing contacts from external sources */
			source_guid?: string;
			/** The ID of the Currency. */
			currency_id?: string;
			/** Auxiliary reference. Previously used for German "Kreditorennummer" and "Debitorennummer". */
			aux_reference?: string;
			/** The registered number of the contact's business. Only used for German businesses and represents the "Steuernummer" there (not the "USt-ID"). */
			registered_number?: string;
			/** <b>France:</b> The tax calculation method used to define tax treatment <i>Vendors only</i> <b>Spain:</b> Defines if contact is a retailer and tax is subject to Recargo de Equivalencia <i>Customers only</i> <b>United Kingdom:</b> Defines if contact tax treatment is domestic reverse charge… */
			tax_calculation?: string;
			/** Auxiliary account - used when auxiliary accounting is enabled in business settings. <i>Available only in Spain and France</i> */
			auxiliary_account?: string;
			/** Identifies a contact should be blocked due to destination vat */
			destination_vat_blocking?: boolean;
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Bank Account. */
				bank_account_id?: string;
				/** The ID of the Contact. */
				contact_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The custom name of the address */
				name?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
				/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
				is_main_address?: boolean;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Bank Account. */
				bank_account_id?: string;
				/** The ID of the Contact. */
				contact_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The custom name of the address */
				name?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
				/** Specifies the address as the contact's main address. Only a single address can exist for a contact in Start so this is always true when returned by the API but cannot be seen in the UI */
				is_main_address?: boolean;
			};
			main_contact_person?: {
				/** The IDs of the Contact Person Types. */
				contact_person_type_ids?: Array<string>;
				/** The name of the contact person */
				name?: string;
				/** The job title of the contact person */
				job_title?: string;
				/** The telephone number of the contact person */
				telephone?: string;
				/** The mobile number of the contact person */
				mobile?: string;
				/** The email address of the contact person */
				email?: string;
				/** The fax number of the contact person */
				fax?: string;
				/** Indicates whether this is the main contact person. Per contact, only one main contact can be selected. */
				is_main_contact?: boolean;
				/** The ID of the Address. */
				address_id?: string;
				/** Indicates whether this contact person is a preferred contact */
				is_preferred_contact?: boolean;
			};
			bank_account_details?: {
				/** The account name */
				account_name?: string;
				/** The account number */
				account_number?: string;
				/** The sort code */
				sort_code?: string;
				/** The bic */
				bic?: string;
				/** The iban */
				iban?: string;
			};
			tax_treatment?: {
				/** Indicates a contact where home country tax rules should be applied */
				home_tax?: boolean;
				/** Indicates a contact where EC tax rules should be applied */
				eu_tax_registered?: boolean;
				/** Indicates an EU contact without a tax number - home tax rules should be applied */
				eu_not_tax_registered?: boolean;
				/** Indicates a contact where rest of world tax rules should be applied */
				rest_of_world_tax?: boolean;
				/** Indicates a contact where import rules should be appliedOnly used for suppliers and FR, ES, IE and UK businesses */
				is_importer?: boolean;
			};
		};
	};
	'countries.get': {
		/** The Country Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Country (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'countries.list': {
		/** Returns the given number of Countries per request. */
		items_per_page?: number;
		/** Go to specific page of Countries */
		page?: number;
		/** Specify the attributes that you want to expose for the Countries (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'countriesOfRegistration.get': {
		/** The Country Of Registration Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Registered Country (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'countriesOfRegistration.list': {
		/** Returns the given number of Registered Countries per request. */
		items_per_page?: number;
		/** Go to specific page of Registered Countries */
		page?: number;
		/** Specify the attributes that you want to expose for the Registered Countries (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'countryGroups.get': {
		/** The Country Group Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Country Group (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'countryGroups.list': {
		/** Returns the given number of Country Groups per request. */
		items_per_page?: number;
		/** Go to specific page of Country Groups */
		page?: number;
		/** Specify the attributes that you want to expose for the Country Groups (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'currencies.get': {
		/** The Currency Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Currency (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'currencies.list': {
		/** Returns the given number of Currencies per request. */
		items_per_page?: number;
		/** Go to specific page of Currencies */
		page?: number;
		/** Specify the attributes that you want to expose for the Currencies (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'draftTaxReturns.create': {
		/** Require idempotency key to be passed in the request header. */
		idempotencyKey: string;
	};
	'draftTaxReturns.delete': {
		/** The Draft Tax Return Key. */
		key: string;
	};
	'draftTaxReturns.get': {
		/** The Draft Tax Return Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Tax Return (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'draftTaxReturns.list': {
		/** Returns the given number of Tax Returns per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Returns */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Returns (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'emailSettings.get': Record<string, never>;
	'emailSettings.update': {
		email_settings: {
			/** Indicates whether PDFs are always attached as part of sending emails for a business */
			pdf_attached?: boolean;
			/** Indicates whether the user should always be sent a copy when sending a document via email */
			send_bcc?: boolean;
			default_messages?: Array<{
				/** The message type defined against a given message (example of this is invoice) */
				message_type?: string;
				/** The locale for a given message */
				locale?: string;
				/** The message for a given message type and locale */
				message?: string;
			}>;
		};
	};
	'euGoodsServicesTypes.get': {
		/** The EU Goods Services Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the EU Goods Services Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'euGoodsServicesTypes.list': {
		/** Returns the given number of EU Goods Services Types per request. */
		items_per_page?: number;
		/** Go to specific page of EU Goods Services Types */
		page?: number;
		/** Specify the attributes that you want to expose for the EU Goods Services Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'euSalesDescriptions.get': {
		/** The EU Sales Description Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Ec Sales Description (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'euSalesDescriptions.list': {
		/** Returns the given number of Ec Sales Descriptions per request. */
		items_per_page?: number;
		/** Go to specific page of Ec Sales Descriptions */
		page?: number;
		/** Specify the attributes that you want to expose for the Ec Sales Descriptions (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'exchangeRates.get': {
		/** The Exchange Rate Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Currency (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'exchangeRates.list': {
		/** Returns the given number of Currencies per request. */
		items_per_page?: number;
		/** Go to specific page of Currencies */
		page?: number;
		/** Specify the attributes that you want to expose for the Currencies (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'financialSettings.get': Record<string, never>;
	'financialSettings.update': {
		financial_settings: {
			/** The financial year end date of the business */
			year_end_date?: string;
			/** The year end lockdown date of the business */
			year_end_lockdown_date?: string;
			/** Indicates the accounting type of a business, it can be accrual or cash based */
			accounting_type?: string;
			/** The accounts start date of the business */
			accounts_start_date?: string;
			/** The ID of the Base Currency. */
			base_currency_id?: string;
			/** Indicates whether multi-currency is enabled for the business */
			multi_currency_enabled?: boolean;
			/** Indicates whether to use live or business defined exchange rates */
			use_live_exchange_rates?: boolean;
			/** Indicates the UK Making Tax Digital for VAT activation status */
			mtd_activation_status?: string;
			/** Indicates whether UK Making Tax Digital for VAT is currently connected */
			mtd_connected?: boolean;
			/** Indicates when a UK business enabled UK Making Tax Digital for VAT, nil if not enabled or non-uk */
			mtd_authenticated_date?: string;
			/** The ID of the Tax Scheme. */
			tax_scheme_id?: string;
			/** The ID of the Tax Return Frequency. */
			tax_return_frequency_id?: string;
			/** The tax number */
			tax_number?: string;
			/** The number for various tax report submissions */
			general_tax_number?: string;
			/** The ID of the Tax Office. */
			tax_office_id?: string;
			/** The default IRPF rate */
			default_irpf_rate?: number;
			/** The tax percentage that applies to flat rate tax schemes. */
			flat_rate_tax_percentage?: number;
			/** The partial recoverable tax rate (Canada only) */
			recoverable_percentage?: number;
			/** The method of collection for tax on sales. Allowed values - "invoice", "cash". */
			sales_tax_calculation?: string;
			/** The method of collection for tax on purchases. Allowed values - "invoice", "cash". */
			purchase_tax_calculation?: string;
			/** Indicates whether to use postponed accounting or not */
			postponed_accounting?: boolean;
			/** Indicates whether to use destination vat or not */
			destination_vat?: boolean;
		};
	};
	'hostedArtefactPaymentSettings.create': {
		hosted_artefact_payment_setting: {
			/** The sageone_guid of the object you are disabling card payments for. */
			object_guid?: string;
			/** The flag to disable online payments. */
			disable_payment?: boolean;
		};
	};
	'hostedArtefactPaymentSettings.delete': {
		/** The Hosted Artefact Payment Setting Key. */
		key: string;
	};
	'hostedArtefactPaymentSettings.get': {
		/** The Hosted Artefact Payment Setting Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Hosted Artefact Payment Setting (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'hostedArtefactPaymentSettings.list': {
		/** Use this to filter out hosted artefact payment settings by the guid of the object it is associated to. */
		object_guid?: string;
		/** Returns the given number of Hosted Artefact Payment Settings per request. */
		items_per_page?: number;
		/** Go to specific page of Hosted Artefact Payment Settings */
		page?: number;
		/** Specify the attributes that you want to expose for the Hosted Artefact Payment Settings (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'incomeTaxSettings.list': Record<string, never>;
	'invoiceSettings.get': Record<string, never>;
	'invoiceSettings.update': {
		invoice_settings: {
			/** The next invoice number */
			next_invoice_number?: number;
			/** The next credit note number */
			next_credit_note_number?: number;
			/** Indicates whether to use separate or combined number sequences for invoices and credit notes */
			separate_invoice_credit_note_numbering?: boolean;
			/** The prefix to use for sales invoices */
			sales_invoice_number_prefix?: string;
			/** The prefix to use for sales credit notes */
			sales_credit_note_number_prefix?: string;
			/** The default terms and conditions to include on invoices */
			invoice_terms_and_conditions?: string;
			/** The default notes to include on invoices */
			default_note_on_invoice?: string;
			/** The default notes to include on credit notes */
			default_note_on_credit_note?: string;
			/** The default notes to include on estimates */
			default_note_on_estimate?: string;
			/** The default notes to include on quotes */
			default_note_on_quote?: string;
			/** The next quote number */
			next_quote_number?: number;
			/** The prefix to use for sales quotes */
			quote_number_prefix?: string;
			/** The prefix to use for sales estimates */
			estimate_number_prefix?: string;
			/** The default number of days before quotes expire */
			quote_default_days_to_expiry?: number;
			/** The default number of days before estimates expire */
			estimate_default_days_to_expiry?: number;
			/** The default terms and conditions to include on quotes */
			quote_terms_and_conditions?: string;
			/** The default terms and conditions to include on estimates */
			estimate_terms_and_conditions?: string;
			/** The default terms and conditions to include on delivery notes */
			delivery_note_terms_and_conditions?: string;
			/** Indicates whether to include the signature lines on delivery notes */
			delivery_note_show_signature?: boolean;
			/** Indicates whether to include the picked column on delivery notes */
			delivery_note_show_picked?: boolean;
			/** Indicates whether to include the document notes on delivery notes */
			delivery_note_show_notes?: boolean;
			/** Indicates whether to include contact details on delivery notes */
			delivery_note_show_contact_details?: boolean;
			/** The prefix to use for quick entries */
			quick_entry_prefix?: string;
			/** The percentage charge applied to late payment of invoices (France only) */
			late_payment_percentage?: number;
			/** The percentage applied to late payment of invoices (France only) */
			prompt_payment_percentage?: number;
			/** Indicates whether to include auto entrepreneur details on invoices (France only) */
			show_auto_entrepreneur?: boolean;
			/** Indicates whether to include insurance details on invoices (France only) */
			show_insurance?: boolean;
			/** The ID of the Insurer. (France only) */
			insurer_id?: string;
			/** The insurance area to be displayed on invoices (France only) */
			insurance_area?: string;
			/** The insurance type to be displayed on invoices (France only) */
			insurance_type?: string;
			/** The insurance mention to be displayed on invoices (France only) */
			insurance_text?: string;
			/** The ID of the Payment Bank Account. */
			payment_bank_account_id?: string;
			/** The sales corrective invoice number prefix (Spain only) */
			sales_corrective_invoice_number_prefix?: string;
			/** The next sales corrective invoice number */
			next_sales_corrective_invoice_number?: number;
			/** The default delay within which the business' customer has to pay an invoice Prefer the (customer) contact's attribute 'credit_days' over this setting to calculate an invoice's date of payment; only if null, use this as default. */
			customer_credit_days?: number;
			/** The default delay within which the business has to pay any vendor's invoice Prefer the specific (vendor) contact's attribute 'credit_days' over this setting; only if null, use this as default. */
			vendor_credit_days?: number;
			/** The default credit terms options determine how invoice due dates are calculated. Options include: end of next month, a delay of customer credit_days and immediately. Only: month_end_invoice, date_from_invoice, immediate_invoice are valid values. Prefer the (customer) contact's credit terms over… */
			customer_credit_terms?:
				| 'month_end_invoice'
				| 'date_from_invoice'
				| 'immediate_invoice';
			/** The default credit terms options determine how invoice due dates are calculated. Options include: end of next month, a delay of supplier credit_days and immediately. Only: month_end_payment, date_from_payment, immediate_payment are valid values. Prefer the (vendor) contact's credit terms over… */
			vendor_credit_terms?:
				| 'month_end_payment'
				| 'date_from_payment'
				| 'immediate_payment';
			document_headings?: {
				/** The customisable sales invoice document header */
				sales_invoice?: string;
				/** The customisable sales credit note document header */
				sales_credit_note?: string;
				/** The customisable sales corrective invoice document header */
				sales_corrective_invoice?: string;
				/** The customisable sales quote document header */
				sales_quote?: string;
				/** The customisable sales estimate document header */
				sales_estimate?: string;
				/** The customisable pro forma document header */
				pro_forma?: string;
				/** The customisable remittance advice document header */
				remittance_advice?: string;
				/** The customisable statement document header */
				statement?: string;
				/** The customisable delivery note document header */
				delivery_note?: string;
			};
			line_item_titles?: {
				/** The user defined description column title */
				description?: string;
				/** The user defined unit price column title */
				unit_price?: string;
				/** The user defined quantity column title */
				quantity?: string;
				/** The user defined discount column title */
				discount?: string;
			};
			footer_details?: {
				/** The pdf footer details for column 1 */
				column_1?: string;
				/** The pdf footer details for column 2 */
				column_2?: string;
				/** The pdf footer details for column 3 */
				column_3?: string;
			};
			print_contact_details?: {
				/** Indicates whether business name is printed on the invoice */
				business_name?: boolean;
				/** Indicates whether website is printed on the invoice */
				website?: boolean;
				/** Indicates whether telephone is printed on the invoice */
				telephone?: boolean;
				/** Indicates whether mobile is printed on the invoice */
				mobile?: boolean;
				/** Indicates whether email address is printed on the invoice */
				email_address?: boolean;
				/** Indicates whether due date is printed on the invoice */
				due_date?: boolean;
				/** Indicates which contact address is used for the delivery address of the invoice. Valid options are: INVOICE_ADDRESS, CONTACT_DELIVERY_ADDRESS, NONE. */
				default_delivery_address?: string;
			};
			print_statements?: {
				/** Indicates whether days of overdue are printed in the contact's statement */
				days_overdue?: boolean;
				/** Indicates whether table of balances is printed in the contact's statement */
				table_of_balances?: boolean;
			};
		};
	};
	'journalCodeTypes.get': {
		/** The Journal Code Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Country Journal Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'journalCodeTypes.list': {
		/** Returns the given number of Country Journal Types per request. */
		items_per_page?: number;
		/** Go to specific page of Country Journal Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Country Journal Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'journalCodes.create': {
		journal_code: {
			/** The name of the journal code */
			name: string;
			/** The code of the journal code */
			code: string;
			/** The journal code type of the journal code */
			journal_code_type_id: string;
			/** The control name of the journal code Control names are identifiers for a journal codes with a specific meaning. Some examples are `AC` for purchases, `VE` for sales, `OD` for other transactions and `REPBAL` for opening balances. */
			control_name?: string;
			/** Indicates whether the journal code is reserved. Reserved journal codes cannot be deleted. A journal code is reserved when it has a control name. Please note that journal codes can also not be deleted when there is any journal that is using the code. */
			reserved?: boolean;
		};
	};
	'journalCodes.delete': {
		/** The Journal Code Key. */
		key: string;
	};
	'journalCodes.get': {
		/** The Journal Code Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Journal Code (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'journalCodes.list': {
		/** Use this to limit the response to Journal Codes changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Returns the given number of Journal Codes per request. */
		items_per_page?: number;
		/** Go to specific page of Journal Codes */
		page?: number;
		/** Specify the attributes that you want to expose for the Journal Codes (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'journalCodes.update': {
		/** The Journal Code Key. */
		key: string;
		journal_code: {
			/** The name of the journal code */
			name?: string;
			/** The code of the journal code */
			code?: string;
			/** The journal code type of the journal code */
			journal_code_type_id?: string;
			/** The control name of the journal code Control names are identifiers for a journal codes with a specific meaning. Some examples are `AC` for purchases, `VE` for sales, `OD` for other transactions and `REPBAL` for opening balances. */
			control_name?: string;
			/** Indicates whether the journal code is reserved. Reserved journal codes cannot be deleted. A journal code is reserved when it has a control name. Please note that journal codes can also not be deleted when there is any journal that is using the code. */
			reserved?: boolean;
		};
	};
	'journals.create': {
		journal: {
			/** The date of the journal */
			date: string;
			/** A reference for the journal */
			reference: string;
			/** A description of the journal */
			description?: string;
			/** The total for the journal */
			total?: number;
			journal_code?: {
				/** The name of the journal code */
				name?: string;
				/** The code of the journal code */
				code?: string;
				/** The ID of the Journal Code Type. */
				journal_code_type_id?: string;
				/** The control name of the journal code Control names are identifiers for a journal codes with a specific meaning. Some examples are `AC` for purchases, `VE` for sales, `OD` for other transactions and `REPBAL` for opening balances. */
				control_name?: string;
				/** Indicates whether the journal code is reserved. Reserved journal codes cannot be deleted. A journal code is reserved when it has a control name. Please note that journal codes can also not be deleted when there is any journal that is using the code. */
				reserved?: boolean;
			};
			/** The journal lines */
			journal_lines: Array<{
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The debit amount of the journal line */
				debit: number;
				/** The credit amount of the journal line */
				credit: number;
				/** A description of the journal line */
				details?: string;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** Indicates whether the journal line should affect the tax return */
				include_on_tax_return?: boolean;
			}>;
		};
	};
	'journals.delete': {
		/** The Journal Key. */
		key: string;
	};
	'journals.get': {
		/** The Journal Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Journal (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to show the line item analysis types */
		show_analysis_types?: boolean;
		/** Specify the attributes that you want to expose for the Journal (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'journals.list': {
		/** Use this to limit the response to Journals changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Journals deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Returns the given number of Journals per request. */
		items_per_page?: number;
		/** Go to specific page of Journals */
		page?: number;
		/** Specify the attributes that you want to expose for the Journals (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'journals.reissue': {
		/** The Journal GUID. */
		key: string;
	};
	'ledgerAccountClassifications.get': {
		/** The Ledger Account Classification Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Ledger Account Classification (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'ledgerAccountClassifications.list': {
		/** Use this to filter by ledger account type id */
		ledger_account_type_id?: string;
		/** Returns the given number of Ledger Account Classifications per request. */
		items_per_page?: number;
		/** Go to specific page of Ledger Account Classifications */
		page?: number;
		/** Specify the attributes that you want to expose for the Ledger Account Classifications (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'ledgerAccountOpeningBalances.create': {
		ledger_account_opening_balance: {
			/** The ledger account the opening balance relates to */
			ledger_account_id: string;
			/** The debit amount of the opening balance */
			debit: number;
			/** The credit amount of the opening balance */
			credit: number;
			/** A description of the opening balance */
			details?: string;
		};
	};
	'ledgerAccountOpeningBalances.delete': {
		/** The Ledger Account Opening Balance Key. */
		key: string;
	};
	'ledgerAccountOpeningBalances.get': {
		/** The Ledger Account Opening Balance Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Journal Opening Balance Line (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'ledgerAccountOpeningBalances.list': {
		/** Use this to limit the response to Journal Opening Balance Lines changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Returns the given number of Journal Opening Balance Lines per request. */
		items_per_page?: number;
		/** Go to specific page of Journal Opening Balance Lines */
		page?: number;
		/** Specify the attributes that you want to expose for the Journal Opening Balance Lines (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'ledgerAccountOpeningBalances.update': {
		/** The Ledger Account Opening Balance Key. */
		key: string;
		ledger_account_opening_balance: {
			/** The ledger account the opening balance relates to */
			ledger_account_id?: string;
			/** The debit amount of the opening balance */
			debit?: number;
			/** The credit amount of the opening balance */
			credit?: number;
			/** A description of the opening balance */
			details?: string;
		};
	};
	'ledgerAccountTypes.get': {
		/** The Ledger Account Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Ledger Account Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'ledgerAccountTypes.list': {
		/** Use this to filter by ledger account classification id */
		ledger_account_classification_id?: string;
		/** Returns the given number of Ledger Account Types per request. */
		items_per_page?: number;
		/** Go to specific page of Ledger Account Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Ledger Account Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'ledgerAccounts.create': {
		ledger_account: {
			/** The ledger account type for the ledger account */
			ledger_account_type_id: string;
			/** Indicates whether the ledger account is included in the chart of accounts */
			included_in_chart: boolean;
			/** The name for the ledger account. Changes to this field do not propagate to other resources, namely not to the name of the associated bank_account (unlike the behaviour of the UI). */
			name: string;
			/** The display name for the ledger account */
			display_name: string;
			/** The nominal code of the ledger account */
			nominal_code: number;
			/** The ID of the Ledger Account Classification. */
			ledger_account_classification_id?: string;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			/** Indicates whether the default tax rate is fixed or may be changed per transaction */
			fixed_tax_rate?: boolean;
			/** Indicates whether the ledger account is displayed in the banking area of the application */
			visible_in_banking?: boolean;
			/** Indicates whether the ledger account is displayed in the purchases area of the application */
			visible_in_expenses?: boolean;
			/** Indicates whether the ledger account is displayed in the journals area of the application */
			visible_in_journals?: boolean;
			/** Indicates whether the ledger account is displayed in the other payments area of the application */
			visible_in_other_payments?: boolean;
			/** Indicates whether the ledger account is displayed in the other receipts area of the application */
			visible_in_other_receipts?: boolean;
			/** Indicates whether the ledger account is displayed in the reporting area of the application */
			visible_in_reporting?: boolean;
			/** Indicates whether the ledger account is displayed in the sales area of the application */
			visible_in_sales?: boolean;
			/** The control name for the ledger account. This is used internally by Accounting to identify the correct ledger account for booking taxes etc. You cannot add ledger accounts with control name and you cannot modify the control name of existing ledger accounts. */
			control_name?: string;
			/** Indicates that transactions posted to this ledger account have part recoverable taxes (Canada only) */
			tax_recoverable?: boolean;
			/** The partial recoverable tax rate (Canada only) */
			recoverable_percentage?: number;
			/** The ID of the Non Recoverable Ledger Account. */
			non_recoverable_ledger_account_id?: string;
			/** Indicates whether the ledger account is flagged for CIS Materials */
			cis_materials?: boolean;
			/** Indicates whether the ledger account is flagged for CIS Labour */
			cis_labour?: boolean;
			/** The GIFI code of the ledger account. GIFI is short for The General Index of Financial Information and it lets the CRA validate tax information electronically instead of manually. Information from financial statements is categorized under the appropriate 4-digit-long GIFI code and entered on… */
			gifi_code?: number;
		};
	};
	'ledgerAccounts.get': {
		/** The Ledger Account Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Ledger Account (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to display the balance details for ledger accounts between a date range (requires from_date and to_date). */
		show_balance_details?: boolean;
		/** Exclude deleted ledger entries. */
		exclude_deleted_entries?: boolean;
		/** Calculate balances from this date. */
		from_date?: string;
		/** Calculate balances to this date. */
		to_date?: string;
		/** Specify the attributes that you want to expose for the Ledger Account (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'ledgerAccounts.list': {
		/** Use this to limit the response to Ledger Accounts changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to ledger account types visible in a specific area. Valid values are: banking, sales, expenses, other_payments, other_receipts, journals and reporting */
		visible_in?:
			| 'sales'
			| 'banking'
			| 'expenses'
			| 'other_payments'
			| 'other_receipts'
			| 'journals'
			| 'reporting';
		/** Use this to limit the response to ledger account types not visible in a specific area. */
		not_visible_in?:
			| 'sales'
			| 'banking'
			| 'expenses'
			| 'other_payments'
			| 'other_receipts'
			| 'journals'
			| 'reporting';
		/** Use this to limit the response to ledger accounts that are/are not included in the chart */
		show_included_in_chart?: boolean;
		/** Use this to limit the response to ledger accounts that are/are not control accounts */
		show_control_accounts?: boolean;
		/** Use this to filter by ledger account classification id */
		ledger_account_classification_id?: string;
		/** Use this to display the balance details for ledger accounts between a date range (requires from_date and to_date). */
		show_balance_details?: boolean;
		/** Exclude deleted ledger entries. */
		exclude_deleted_entries?: boolean;
		/** Calculate balances from this date. */
		from_date?: string;
		/** Calculate balances to this date. */
		to_date?: string;
		/** Use this to filter by the item code or description */
		search?: string;
		/** Use this to enable ordering ledger accounts according to user settings. Defaulted to 'false'. */
		sort_order_from_user_setting?: boolean;
		/** Use this to filter inactive bank accounts */
		filter_inactive_bank_accounts?: boolean;
		/** Returns the given number of Ledger Accounts per request. */
		items_per_page?: number;
		/** Go to specific page of Ledger Accounts */
		page?: number;
		/** Specify the attributes that you want to expose for the Ledger Accounts (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Use this to filter by ledger account type id */
		ledger_account_type_id?: string;
	};
	'ledgerAccounts.update': {
		/** The Ledger Account Key. */
		key: string;
		ledger_account: {
			/** The ledger account type for the ledger account */
			ledger_account_type_id?: string;
			/** Indicates whether the ledger account is included in the chart of accounts */
			included_in_chart?: boolean;
			/** The name for the ledger account. Changes to this field do not propagate to other resources, namely not to the name of the associated bank_account (unlike the behaviour of the UI). */
			name?: string;
			/** The display name for the ledger account */
			display_name?: string;
			/** The nominal code of the ledger account */
			nominal_code?: number;
			/** The ID of the Ledger Account Classification. */
			ledger_account_classification_id?: string;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			/** Indicates whether the default tax rate is fixed or may be changed per transaction */
			fixed_tax_rate?: boolean;
			/** Indicates whether the ledger account is displayed in the banking area of the application */
			visible_in_banking?: boolean;
			/** Indicates whether the ledger account is displayed in the purchases area of the application */
			visible_in_expenses?: boolean;
			/** Indicates whether the ledger account is displayed in the journals area of the application */
			visible_in_journals?: boolean;
			/** Indicates whether the ledger account is displayed in the other payments area of the application */
			visible_in_other_payments?: boolean;
			/** Indicates whether the ledger account is displayed in the other receipts area of the application */
			visible_in_other_receipts?: boolean;
			/** Indicates whether the ledger account is displayed in the reporting area of the application */
			visible_in_reporting?: boolean;
			/** Indicates whether the ledger account is displayed in the sales area of the application */
			visible_in_sales?: boolean;
			/** The control name for the ledger account. This is used internally by Accounting to identify the correct ledger account for booking taxes etc. You cannot add ledger accounts with control name and you cannot modify the control name of existing ledger accounts. */
			control_name?: string;
			/** Indicates that transactions posted to this ledger account have part recoverable taxes (Canada only) */
			tax_recoverable?: boolean;
			/** The partial recoverable tax rate (Canada only) */
			recoverable_percentage?: number;
			/** The ID of the Non Recoverable Ledger Account. */
			non_recoverable_ledger_account_id?: string;
			/** Indicates whether the ledger account is flagged for CIS Materials */
			cis_materials?: boolean;
			/** Indicates whether the ledger account is flagged for CIS Labour */
			cis_labour?: boolean;
			/** The GIFI code of the ledger account. GIFI is short for The General Index of Financial Information and it lets the CRA validate tax information electronically instead of manually. Information from financial statements is categorized under the appropriate 4-digit-long GIFI code and entered on… */
			gifi_code?: number;
		};
	};
	'ledgerEntries.get': {
		/** The Ledger Entry Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Ledger Entry (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Specify the attributes that you want to expose for the Ledger Entry (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'ledgerEntries.list': {
		/** Use this to filter by Ledger Entries dates */
		from_date?: string;
		/** Use this to filter by Ledger Entries dates */
		to_date?: string;
		/** Use this to filter by transaction id */
		transaction_id?: string;
		/** Use this to filter by transaction type id */
		transaction_type_id?: string;
		/** Use this to filter by journal code id */
		journal_code_id?: string;
		/** Use this to limit the response to Ledger Entries changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Returns the given number of Ledger Entries per request. */
		items_per_page?: number;
		/** Go to specific page of Ledger Entries */
		page?: number;
		/** Specify the attributes that you want to expose for the Ledger Entries (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Use this to filter by ledger account id */
		ledger_account_id?: string;
	};
	'legalFormTypes.get': {
		/** The Legal Form Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Business Classification (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'legalFormTypes.list': {
		/** Returns the given number of Business Classifications per request. */
		items_per_page?: number;
		/** Go to specific page of Business Classifications */
		page?: number;
		/** Specify the attributes that you want to expose for the Business Classifications (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'liveExchangeRates.get': {
		/** The Live Exchange Rate Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Currency (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'liveExchangeRates.list': {
		/** Returns the given number of Currencies per request. */
		items_per_page?: number;
		/** Go to specific page of Currencies */
		page?: number;
		/** Specify the attributes that you want to expose for the Currencies (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'openingBalanceJournals.create': {
		opening_balance_journal: {
			/** The date of the opening balance journal */
			date?: string;
			/** A reference for the opening balance journal */
			reference?: string;
			/** The journal lines */
			journal_lines: Array<{
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The debit amount of the journal line */
				debit: number;
				/** The credit amount of the journal line */
				credit: number;
				/** A description of the journal line */
				details?: string;
			}>;
		};
	};
	'openingBalanceJournals.delete': {
		/** The Opening Balance Journal Key. */
		key: string;
	};
	'openingBalanceJournals.get': {
		/** The Opening Balance Journal Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Journal Opening Balance (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'openingBalanceJournals.list': {
		/** Returns the given number of Journal Opening Balances per request. */
		items_per_page?: number;
		/** Go to specific page of Journal Opening Balances */
		page?: number;
		/** Specify the attributes that you want to expose for the Journal Opening Balances (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'otherPayments.create': {
		other_payment: {
			/** The transaction type of the payment */
			transaction_type_id: string;
			/** The date of the payment */
			date: string;
			/** The total amount of the payment */
			total_amount: number;
			/** The total amount of input tax credit in base currency for the Other Payment (Canada only) */
			base_currency_total_itc_amount?: number;
			/** The total amount of input tax credit for the Other Payment (Canada only) */
			total_itc_amount?: number;
			/** The total amount of input tax refund in base currency for the Other Payment (Canada only) */
			base_currency_total_itr_amount?: number;
			/** The total amount of input tax refund for the Other Payment (Canada only) */
			total_itr_amount?: number;
			/** Indicates if the Other Payment is part recoverable or not (Canada only) */
			part_recoverable?: boolean;
			/** The ID of the Payment Method. */
			payment_method_id?: string;
			/** The ID of the Contact. */
			contact_id?: string;
			/** The ID of the Bank Account. */
			bank_account_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** The net amount of the payment */
			net_amount?: number;
			/** The tax amount of the payment */
			tax_amount?: number;
			/** A reference of the payment */
			reference?: string;
			/** IRPF withheld tax rate */
			withholding_tax_rate?: number;
			/** IRPF withheld tax amount */
			withholding_tax_amount?: number;
			/** The payment lines of the payment */
			payment_lines: Array<{
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The total amount of the payment line */
				total_amount: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The details of the payment line */
				details?: string;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount of the payment line */
				net_amount?: number;
				/** The tax amount of the payment line */
				tax_amount?: number;
				/** Identifies whether the line item is for resale. (Ireland only) */
				is_purchase_for_resale?: boolean;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The gst or hst tax amount for the other payment */
				gst_amount?: number;
				/** The pst or qst tax amount for the other payment */
				pst_amount?: number;
				/** Indicates if the other payment is tax recoverable or not */
				tax_recoverable?: boolean;
			}>;
		};
	};
	'otherPayments.delete': {
		/** The Other Payment Key. */
		key: string;
	};
	'otherPayments.get': {
		/** The Other Payment Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Payment (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to show the line item analysis types */
		show_analysis_types?: boolean;
		/** Specify the attributes that you want to expose for the Payment (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'otherPayments.list': {
		/** Use this to filter by bank account id */
		bank_account_id?: string;
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to limit the response to Payments deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter by Payments dates */
		from_date?: string;
		/** Use this to filter Payments by whether they have attachments or not */
		has_attachments?: boolean;
		/** Use this to filter by Payments dates */
		to_date?: string;
		/** Use this to filter by transaction type id */
		transaction_type_id?: string;
		/** Use this to limit the response to Payments changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Returns the given number of Payments per request. */
		items_per_page?: number;
		/** Go to specific page of Payments */
		page?: number;
		/** Specify the attributes that you want to expose for the Payments (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'otherPayments.update': {
		/** The Other Payment Key. */
		key: string;
		other_payment: {
			/** The transaction type of the payment */
			transaction_type_id?: string;
			/** The date of the payment */
			date?: string;
			/** The total amount of the payment */
			total_amount?: number;
			/** The total amount of input tax credit in base currency for the Other Payment (Canada only) */
			base_currency_total_itc_amount?: number;
			/** The total amount of input tax credit for the Other Payment (Canada only) */
			total_itc_amount?: number;
			/** The total amount of input tax refund in base currency for the Other Payment (Canada only) */
			base_currency_total_itr_amount?: number;
			/** The total amount of input tax refund for the Other Payment (Canada only) */
			total_itr_amount?: number;
			/** Indicates if the Other Payment is part recoverable or not (Canada only) */
			part_recoverable?: boolean;
			/** The ID of the Payment Method. */
			payment_method_id?: string;
			/** The ID of the Contact. */
			contact_id?: string;
			/** The ID of the Bank Account. */
			bank_account_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** The net amount of the payment */
			net_amount?: number;
			/** The tax amount of the payment */
			tax_amount?: number;
			/** A reference of the payment */
			reference?: string;
			/** IRPF withheld tax rate */
			withholding_tax_rate?: number;
			/** IRPF withheld tax amount */
			withholding_tax_amount?: number;
			payment_lines?: Array<{
				/** The ID of the Ledger Account. */
				ledger_account_id?: string;
				/** The total amount of the payment line */
				total_amount?: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The details of the payment line */
				details?: string;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount of the payment line */
				net_amount?: number;
				/** The tax amount of the payment line */
				tax_amount?: number;
				/** Identifies whether the line item is for resale. (Ireland only) */
				is_purchase_for_resale?: boolean;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The gst or hst tax amount for the other payment */
				gst_amount?: number;
				/** The pst or qst tax amount for the other payment */
				pst_amount?: number;
				/** Indicates if the other payment is tax recoverable or not */
				tax_recoverable?: boolean;
			}>;
		};
	};
	'paymentMethods.get': {
		/** The Payment Method Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Payment Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'paymentMethods.list': {
		/** Returns the given number of Payment Types per request. */
		items_per_page?: number;
		/** Go to specific page of Payment Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Payment Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'productSalesPriceTypes.create': {
		product_sales_price_type: {
			/** The name of the product sales price type */
			name: string;
			/** Indicates whether the price type is displayed in the application */
			active: boolean;
		};
	};
	'productSalesPriceTypes.delete': {
		/** The Product Sales Price Type Key. */
		key: string;
	};
	'productSalesPriceTypes.get': {
		/** The Product Sales Price Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Product Price (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'productSalesPriceTypes.list': {
		/** Use this to only return active or inactive items */
		active?: boolean;
		/** Returns the given number of Product Prices per request. */
		items_per_page?: number;
		/** Go to specific page of Product Prices */
		page?: number;
		/** Specify the attributes that you want to expose for the Product Prices (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'productSalesPriceTypes.update': {
		/** The Product Sales Price Type Key. */
		key: string;
		product_sales_price_type: {
			/** The name of the product sales price type */
			name?: string;
			/** Indicates whether the price type is displayed in the application */
			active?: boolean;
		};
	};
	'products.create': {
		product: {
			/** The product description */
			description: string;
			/** The sales ledger account for the product */
			sales_ledger_account_id: string;
			/** The purchase ledger account for the product */
			purchase_ledger_account_id: string;
			/** The item code for the product */
			item_code?: string;
			/** The notes for the product */
			notes?: string;
			/** The ID of the Sales Tax Rate. */
			sales_tax_rate_id?: string;
			/** The ID of the Usual Supplier. */
			usual_supplier_id?: string;
			/** The ID of the Purchase Tax Rate. */
			purchase_tax_rate_id?: string;
			/** The cost price of the product */
			cost_price?: number;
			/** Used when importing products from external sources */
			source_guid?: string;
			/** The product purchase description */
			purchase_description?: string;
			/** Indicates whether the product is active */
			active?: boolean;
			/** The ID of the Catalog Item Type. */
			catalog_item_type_id?: string;
			sales_prices?: Array<{
				/** The name of the product sales price */
				price_name?: string;
				/** The sales price amount */
				price?: number;
				/** Indicates whether the sales price already includes tax */
				price_includes_tax?: boolean;
				/** The ID of the Product Sales Price Type. */
				product_sales_price_type_id?: string;
			}>;
		};
	};
	'products.delete': {
		/** The Product Key. */
		key: string;
	};
	'products.get': {
		/** The Product Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Product (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'products.list': {
		/** Use this to filter by the item code or description. */
		search?: string;
		/** Use this to limit the response to Products changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Products deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to only return active or inactive items */
		active?: boolean;
		/** Returns the given number of Products per request. */
		items_per_page?: number;
		/** Go to specific page of Products */
		page?: number;
		/** Specify the attributes that you want to expose for the Products (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'products.update': {
		/** The Product Key. */
		key: string;
		product: {
			/** The product description */
			description?: string;
			/** The sales ledger account for the product */
			sales_ledger_account_id?: string;
			/** The purchase ledger account for the product */
			purchase_ledger_account_id?: string;
			/** The item code for the product */
			item_code?: string;
			/** The notes for the product */
			notes?: string;
			/** The ID of the Sales Tax Rate. */
			sales_tax_rate_id?: string;
			/** The ID of the Usual Supplier. */
			usual_supplier_id?: string;
			/** The ID of the Purchase Tax Rate. */
			purchase_tax_rate_id?: string;
			/** The cost price of the product */
			cost_price?: number;
			/** Used when importing products from external sources */
			source_guid?: string;
			/** The product purchase description */
			purchase_description?: string;
			/** Indicates whether the product is active */
			active?: boolean;
			/** The ID of the Catalog Item Type. */
			catalog_item_type_id?: string;
			sales_prices?: Array<{
				/** The name of the product sales price */
				price_name?: string;
				/** The sales price amount */
				price?: number;
				/** Indicates whether the sales price already includes tax */
				price_includes_tax?: boolean;
				/** The ID of the Product Sales Price Type. */
				product_sales_price_type_id?: string;
			}>;
		};
	};
	'purchaseCreditNotes.create': {
		purchase_credit_note: {
			/** The contact the purchase credit note relates to */
			contact_id: string;
			/** The date of the credit note */
			date: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether postponed accounting rules are applied to the artefact. Only used for UK and IE accounting businesses, where the vendor is flagged as importer */
			postponed_accounting?: boolean;
			/** Indicates whether vat exempt import is applied to the artefact. Only used for a UK business, where the artefact has the consignment checkbox selected. */
			vat_exempt_consignment?: boolean;
			/** The total amount of CIS deductible labour - only applicable in UK */
			cis_applicable_amount?: number;
			/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
			base_currency_cis_applicable_amount?: number;
			/** The total of the artefact with the total of CIS deducted - only applicable in UK */
			total_after_cis_deduction?: number;
			/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
			base_currency_total_after_cis_deduction?: number;
			/** The total amount of input tax credit in base currency for the purchase credit note (Canada only) */
			base_currency_total_itc_amount?: number;
			/** The total amount of input tax credit for the purchase credit note (Canada only) */
			total_itc_amount?: number;
			/** The total amount of input tax refund in base currency for the purchase credit note (Canada only) */
			base_currency_total_itr_amount?: number;
			/** The total amount of input tax refund for the purchase credit note (Canada only) */
			total_itr_amount?: number;
			/** Indicates if the purchase credit note is part recoverable or not (Canada only) */
			part_recoverable?: boolean;
			/** The name of the contact when the credit note was created */
			contact_name?: string;
			/** The reference of the contact when the credit note was created */
			contact_reference?: string;
			/** The date of the original invoice */
			original_invoice_date?: string;
			/** The reference for the credit note */
			reference?: string;
			/** The vendor reference for the credit note */
			vendor_reference?: string;
			/** credit note notes */
			notes?: string;
			/** The total quantity of the credit note */
			total_quantity?: number;
			/** The net amount of the credit note */
			net_amount?: number;
			/** The tax amount of the credit note */
			tax_amount?: number;
			/** The total amount of the credit note */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the credit note */
			exchange_rate?: number;
			/** The inverse exchange rate for the credit note */
			inverse_exchange_rate?: string;
			/** The net amount of the credit note in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the credit note in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the credit note in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) */
			withholding_tax_rate?: number;
			/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) */
			withholding_tax_amount?: number;
			/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) */
			base_currency_withholding_tax_amount?: number;
			/** The credit note lines of the credit note */
			credit_note_lines: Array<{
				/** The description for the credit note line */
				description: string;
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The quantity for the credit note line */
				quantity: number;
				/** The unit price for the credit note line */
				unit_price: number;
				/** Identifies whether the line item is for resale. (Ireland Only) */
				is_purchase_for_resale?: boolean;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The net amount for the credit note line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the credit note line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
				tax_amount?: number;
				/** The total amount for the credit note line */
				total_amount?: number;
				/** The unit price for the credit note line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the credit note line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the credit note line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the credit note line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The gst or hst tax amount for the credit note line */
				gst_amount?: number;
				/** The pst or qst tax amount for the credit note line */
				pst_amount?: number;
				/** Indicates if the credit note line is tax recoverable or not */
				tax_recoverable?: boolean;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'purchaseCreditNotes.delete': {
		/** The Purchase Credit Note Key. */
		key: string;
	};
	'purchaseCreditNotes.get': {
		/** The Purchase Credit Note Key. */
		key: string;
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Specify the attributes that you want to expose for nested entities of the Purchase Credit Note (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to show the line item analysis types */
		show_analysis_types?: boolean;
		/** Specify the attributes that you want to expose for the Purchase Credit Note (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'purchaseCreditNotes.list': {
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Use this to filter by the credit note reference or contact name. */
		search?: string;
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by status id */
		status_id?: string;
		/** Use this to filter by Purchase Credit Notes dates */
		from_date?: string;
		/** Use this to filter by Purchase Credit Notes dates */
		to_date?: string;
		/** Use this to limit the response to Purchase Credit Notes changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Purchase Credit Notes deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter Purchase Credit Notes by whether they have attachments or not */
		has_attachments?: boolean;
		/** Returns the given number of Purchase Credit Notes per request. */
		items_per_page?: number;
		/** Go to specific page of Purchase Credit Notes */
		page?: number;
		/** Specify the attributes that you want to expose for the Purchase Credit Notes (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'purchaseCreditNotes.release': {
		/** The Purchase Credit Note Key. */
		key: string;
	};
	'purchaseCreditNotes.update': {
		/** The Purchase Credit Note Key. */
		key: string;
		purchase_credit_note: {
			/** The contact the purchase credit note relates to */
			contact_id?: string;
			/** The date of the credit note */
			date?: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether postponed accounting rules are applied to the artefact. Only used for UK and IE accounting businesses, where the vendor is flagged as importer */
			postponed_accounting?: boolean;
			/** Indicates whether vat exempt import is applied to the artefact. Only used for a UK business, where the artefact has the consignment checkbox selected. */
			vat_exempt_consignment?: boolean;
			/** The total amount of CIS deductible labour - only applicable in UK */
			cis_applicable_amount?: number;
			/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
			base_currency_cis_applicable_amount?: number;
			/** The total of the artefact with the total of CIS deducted - only applicable in UK */
			total_after_cis_deduction?: number;
			/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
			base_currency_total_after_cis_deduction?: number;
			/** The total amount of input tax credit in base currency for the purchase credit note (Canada only) */
			base_currency_total_itc_amount?: number;
			/** The total amount of input tax credit for the purchase credit note (Canada only) */
			total_itc_amount?: number;
			/** The total amount of input tax refund in base currency for the purchase credit note (Canada only) */
			base_currency_total_itr_amount?: number;
			/** The total amount of input tax refund for the purchase credit note (Canada only) */
			total_itr_amount?: number;
			/** Indicates if the purchase credit note is part recoverable or not (Canada only) */
			part_recoverable?: boolean;
			/** The name of the contact when the credit note was created */
			contact_name?: string;
			/** The reference of the contact when the credit note was created */
			contact_reference?: string;
			/** The date of the original invoice */
			original_invoice_date?: string;
			/** The reference for the credit note */
			reference?: string;
			/** The vendor reference for the credit note */
			vendor_reference?: string;
			/** credit note notes */
			notes?: string;
			/** The total quantity of the credit note */
			total_quantity?: number;
			/** The net amount of the credit note */
			net_amount?: number;
			/** The tax amount of the credit note */
			tax_amount?: number;
			/** The total amount of the credit note */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the credit note */
			exchange_rate?: number;
			/** The inverse exchange rate for the credit note */
			inverse_exchange_rate?: string;
			/** The net amount of the credit note in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the credit note in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the credit note in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) */
			withholding_tax_rate?: number;
			/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) */
			withholding_tax_amount?: number;
			/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) */
			base_currency_withholding_tax_amount?: number;
			credit_note_lines?: Array<{
				/** The description for the credit note line */
				description?: string;
				/** The ID of the Ledger Account. */
				ledger_account_id?: string;
				/** The quantity for the credit note line */
				quantity?: number;
				/** The unit price for the credit note line */
				unit_price?: number;
				/** Identifies whether the line item is for resale. (Ireland Only) */
				is_purchase_for_resale?: boolean;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The net amount for the credit note line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the credit note line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
				tax_amount?: number;
				/** The total amount for the credit note line */
				total_amount?: number;
				/** The unit price for the credit note line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the credit note line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the credit note line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the credit note line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The gst or hst tax amount for the credit note line */
				gst_amount?: number;
				/** The pst or qst tax amount for the credit note line */
				pst_amount?: number;
				/** Indicates if the credit note line is tax recoverable or not */
				tax_recoverable?: boolean;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'purchaseInvoices.create': {
		purchase_invoice: {
			/** The contact the purchase invoice relates to */
			contact_id: string;
			/** The date of the invoice */
			date: string;
			/** The due date of the invoice */
			due_date: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether postponed accounting rules are applied to the artefact. Only used for UK and IE accounting businesses, where the vendor is flagged as importer */
			postponed_accounting?: boolean;
			/** Indicates whether vat exempt import is applied to the artefact. Only used for a UK business, where the artefact has the consignment checkbox selected. */
			vat_exempt_consignment?: boolean;
			/** The total amount of CIS deductible labour - only applicable in UK */
			cis_applicable_amount?: number;
			/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
			base_currency_cis_applicable_amount?: number;
			/** The total of the artefact with the total of CIS deducted - only applicable in UK */
			total_after_cis_deduction?: number;
			/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
			base_currency_total_after_cis_deduction?: number;
			/** The total amount of input tax credit in base currency for the purchase invoice (Canada only) */
			base_currency_total_itc_amount?: number;
			/** The total amount of input tax credit for the purchase invoice (Canada only) */
			total_itc_amount?: number;
			/** The total amount of input tax refund in base currency for the purchase invoice (Canada only) */
			base_currency_total_itr_amount?: number;
			/** The total amount of input tax refund for the purchase invoice (Canada only) */
			total_itr_amount?: number;
			/** Indicates if the purchase invoice is part recoverable or not (Canada only) */
			part_recoverable?: boolean;
			/** The name of the contact when the invoice was created */
			contact_name?: string;
			/** The reference of the contact when the invoice was created */
			contact_reference?: string;
			/** The reference for the invoice */
			reference?: string;
			/** The vendor reference for the invoice */
			vendor_reference?: string;
			/** Invoice notes */
			notes?: string;
			/** The total quantity of the invoice */
			total_quantity?: number;
			/** The net amount of the invoice */
			net_amount?: number;
			/** The tax amount of the invoice */
			tax_amount?: number;
			/** The total amount of the invoice */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the invoice */
			exchange_rate?: number;
			/** The inverse exchange rate for the invoice */
			inverse_exchange_rate?: number;
			/** The net amount of the invoice in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the invoice in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the invoice in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) and Spain (IRPF) */
			withholding_tax_rate?: number;
			/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
			withholding_tax_amount?: number;
			/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
			base_currency_withholding_tax_amount?: number;
			/** The invoice lines of the invoice */
			invoice_lines: Array<{
				/** The description for the invoice line */
				description: string;
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The quantity for the invoice line */
				quantity: number;
				/** The unit price for the invoice line */
				unit_price: number;
				/** Identifies whether the line item is for resale. (Ireland Only) */
				is_purchase_for_resale?: boolean;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The net amount for the invoice line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
				tax_amount?: number;
				/** The total amount for the invoice line */
				total_amount?: number;
				/** The unit price for the invoice line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the invoice line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the invoice line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the invoice line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The gst or hst tax amount for the invoice line */
				gst_amount?: number;
				/** The pst or qst tax amount for the invoice line */
				pst_amount?: number;
				/** Indicates if the invoice line is tax recoverable or not */
				tax_recoverable?: boolean;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'purchaseInvoices.delete': {
		/** The Purchase Invoice Key. */
		key: string;
	};
	'purchaseInvoices.get': {
		/** The Purchase Invoice Key. */
		key: string;
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Use this to show the artefact's associated corrections */
		show_corrections?: boolean;
		/** Specify the attributes that you want to expose for nested entities of the Purchase Invoice (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to show the line item analysis types */
		show_analysis_types?: boolean;
		/** Specify the attributes that you want to expose for the Purchase Invoice (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'purchaseInvoices.list': {
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Use this to filter by the invoice reference or contact name. */
		search?: string;
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by status id */
		status_id?: string;
		/** Use this to filter by Purchase Invoices dates */
		from_date?: string;
		/** Use this to filter by Purchase Invoices dates */
		to_date?: string;
		/** Use this to limit the response to Purchase Invoices changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Purchase Invoices deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter Purchase Invoices by whether they have attachments or not */
		has_attachments?: boolean;
		/** Use this to generate an api_filter_url to view a collection of filtered items in the application */
		generate_filter_url?: boolean;
		/** Return url to copilot vat page */
		copilot_vat_back_url?: string;
		/** Returns the given number of Purchase Invoices per request. */
		items_per_page?: number;
		/** Go to specific page of Purchase Invoices */
		page?: number;
		/** Specify the attributes that you want to expose for the Purchase Invoices (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date, due_date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'purchaseInvoices.release': {
		/** The Purchase Invoice Key. */
		key: string;
	};
	'purchaseInvoices.update': {
		/** The Purchase Invoice Key. */
		key: string;
		purchase_invoice: {
			/** The contact the purchase invoice relates to */
			contact_id?: string;
			/** The date of the invoice */
			date?: string;
			/** The due date of the invoice */
			due_date?: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether postponed accounting rules are applied to the artefact. Only used for UK and IE accounting businesses, where the vendor is flagged as importer */
			postponed_accounting?: boolean;
			/** Indicates whether vat exempt import is applied to the artefact. Only used for a UK business, where the artefact has the consignment checkbox selected. */
			vat_exempt_consignment?: boolean;
			/** The total amount of CIS deductible labour - only applicable in UK */
			cis_applicable_amount?: number;
			/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
			base_currency_cis_applicable_amount?: number;
			/** The total of the artefact with the total of CIS deducted - only applicable in UK */
			total_after_cis_deduction?: number;
			/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
			base_currency_total_after_cis_deduction?: number;
			/** The total amount of input tax credit in base currency for the purchase invoice (Canada only) */
			base_currency_total_itc_amount?: number;
			/** The total amount of input tax credit for the purchase invoice (Canada only) */
			total_itc_amount?: number;
			/** The total amount of input tax refund in base currency for the purchase invoice (Canada only) */
			base_currency_total_itr_amount?: number;
			/** The total amount of input tax refund for the purchase invoice (Canada only) */
			total_itr_amount?: number;
			/** Indicates if the purchase invoice is part recoverable or not (Canada only) */
			part_recoverable?: boolean;
			/** The name of the contact when the invoice was created */
			contact_name?: string;
			/** The reference of the contact when the invoice was created */
			contact_reference?: string;
			/** The reference for the invoice */
			reference?: string;
			/** The vendor reference for the invoice */
			vendor_reference?: string;
			/** Invoice notes */
			notes?: string;
			/** The total quantity of the invoice */
			total_quantity?: number;
			/** The net amount of the invoice */
			net_amount?: number;
			/** The tax amount of the invoice */
			tax_amount?: number;
			/** The total amount of the invoice */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the invoice */
			exchange_rate?: number;
			/** The inverse exchange rate for the invoice */
			inverse_exchange_rate?: number;
			/** The net amount of the invoice in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the invoice in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the invoice in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) and Spain (IRPF) */
			withholding_tax_rate?: number;
			/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
			withholding_tax_amount?: number;
			/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
			base_currency_withholding_tax_amount?: number;
			invoice_lines?: Array<{
				/** The description for the invoice line */
				description?: string;
				/** The ID of the Ledger Account. */
				ledger_account_id?: string;
				/** The quantity for the invoice line */
				quantity?: number;
				/** The unit price for the invoice line */
				unit_price?: number;
				/** Identifies whether the line item is for resale. (Ireland Only) */
				is_purchase_for_resale?: boolean;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The net amount for the invoice line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
				tax_amount?: number;
				/** The total amount for the invoice line */
				total_amount?: number;
				/** The unit price for the invoice line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the invoice line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the invoice line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the invoice line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The gst or hst tax amount for the invoice line */
				gst_amount?: number;
				/** The pst or qst tax amount for the invoice line */
				pst_amount?: number;
				/** Indicates if the invoice line is tax recoverable or not */
				tax_recoverable?: boolean;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'purchaseQuickEntries.create': {
		purchase_quick_entry: {
			/** The type of quick entry e.g. invoice or credit note */
			quick_entry_type_id: string;
			/** The date of the quick entry */
			date: string;
			/** The contact the quick entry relates to */
			contact_id: string;
			/** The reference for the quick entry */
			reference: string;
			/** The associated ledger account */
			ledger_account_id: string;
			/** The name of the contact when the quick entry was created */
			contact_name?: string;
			/** The reference of the contact when the quick entry was created */
			contact_reference?: string;
			/** A description of the quick entry */
			details?: string;
			/** The net amount of the quick entry */
			net_amount?: number;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			/** The tax amount of the quick entry */
			tax_amount?: number;
			/** The total amount of the quick entry */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the quick entry */
			exchange_rate?: number;
			/** The inverse exchange rate for the quick entry */
			inverse_exchange_rate?: number;
			/** The net amount of the quick entry in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the quick entry in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the quick entry in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** Whether the quick entry is marked as trade of asset. */
			trade_of_asset?: boolean;
			/** The gst or hst tax amount for the purchase quick entry */
			gst_amount?: number;
			/** The pst or qst tax amount for the purchase quick entry */
			pst_amount?: number;
			/** Indicates if the purchase quick entry is tax recoverable or not */
			tax_recoverable?: boolean;
			analysis_type_categories?: Array<{
				/** The ID of the Analysis Type. */
				analysis_type_id?: string;
			}>;
		};
	};
	'purchaseQuickEntries.delete': {
		/** The Purchase Quick Entry Key. */
		key: string;
	};
	'purchaseQuickEntries.get': {
		/** The Purchase Quick Entry Key. */
		key: string;
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Specify the attributes that you want to expose for nested entities of the Purchase Batch Entry (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to show the line item analysis types */
		show_analysis_types?: boolean;
		/** Specify the attributes that you want to expose for the Purchase Batch Entry (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'purchaseQuickEntries.list': {
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by the quick entry reference or contact name. */
		search?: string;
		/** Use this to filter by status id */
		status_id?: string;
		/** Use this to filter by Purchase Batch Entries dates */
		from_date?: string;
		/** Use this to filter by Purchase Batch Entries dates */
		to_date?: string;
		/** Use this to limit the response to Purchase Batch Entries changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Purchase Batch Entries deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Use this to filter Purchase Batch Entries by whether they have attachments or not */
		has_attachments?: boolean;
		/** Returns the given number of Purchase Batch Entries per request. */
		items_per_page?: number;
		/** Go to specific page of Purchase Batch Entries */
		page?: number;
		/** Specify the attributes that you want to expose for the Purchase Batch Entries (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'purchaseQuickEntries.update': {
		/** The Purchase Quick Entry Key. */
		key: string;
		purchase_quick_entry: {
			/** The type of quick entry e.g. invoice or credit note */
			quick_entry_type_id?: string;
			/** The date of the quick entry */
			date?: string;
			/** The contact the quick entry relates to */
			contact_id?: string;
			/** The reference for the quick entry */
			reference?: string;
			/** The associated ledger account */
			ledger_account_id?: string;
			/** The name of the contact when the quick entry was created */
			contact_name?: string;
			/** The reference of the contact when the quick entry was created */
			contact_reference?: string;
			/** A description of the quick entry */
			details?: string;
			/** The net amount of the quick entry */
			net_amount?: number;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			/** The tax amount of the quick entry */
			tax_amount?: number;
			/** The total amount of the quick entry */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the quick entry */
			exchange_rate?: number;
			/** The inverse exchange rate for the quick entry */
			inverse_exchange_rate?: number;
			/** The net amount of the quick entry in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the quick entry in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the quick entry in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** Whether the quick entry is marked as trade of asset. */
			trade_of_asset?: boolean;
			/** The gst or hst tax amount for the purchase quick entry */
			gst_amount?: number;
			/** The pst or qst tax amount for the purchase quick entry */
			pst_amount?: number;
			/** Indicates if the purchase quick entry is tax recoverable or not */
			tax_recoverable?: boolean;
			analysis_type_categories?: Array<{
				/** The ID of the Analysis Type. */
				analysis_type_id?: string;
			}>;
		};
	};
	'quickEntryTypes.get': {
		/** The Quick Entry Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Batch Entry Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'quickEntryTypes.list': {
		/** Returns the given number of Batch Entry Types per request. */
		items_per_page?: number;
		/** Go to specific page of Batch Entry Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Batch Entry Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'salesCreditNotes.create': {
		sales_credit_note: {
			/** The contact the sales credit note relates to */
			contact_id: string;
			/** The date of the credit note */
			date: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
			destination_consignment?: boolean;
			/** The total amount of CIS deductible labour - only applicable in UK */
			cis_applicable_amount?: number;
			/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
			base_currency_cis_applicable_amount?: number;
			/** The total of the artefact with the total of CIS deducted - only applicable in UK */
			total_after_cis_deduction?: number;
			/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
			base_currency_total_after_cis_deduction?: number;
			/** The credit note number prefix */
			credit_note_number_prefix?: string;
			/** The generated credit note number */
			credit_note_number?: string;
			/** The name of the contact when the credit note was created */
			contact_name?: string;
			/** The reference of the contact when the credit note was created */
			contact_reference?: string;
			/** The date of the original invoice */
			original_invoice_date?: string;
			/** The reference for the credit note */
			reference?: string;
			/** credit note notes */
			notes?: string;
			/** Credit note terms and conditions */
			terms_and_conditions?: string;
			/** The net shipping amount */
			shipping_net_amount?: number;
			/** The ID of the Shipping Tax Rate. */
			shipping_tax_rate_id?: string;
			/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
			shipping_tax_amount?: number;
			/** The total quantity of the credit note */
			total_quantity?: number;
			/** The total shipping amount */
			shipping_total_amount?: number;
			/** The net amount of the credit note */
			net_amount?: number;
			/** The tax amount of the credit note */
			tax_amount?: number;
			/** The total amount of the credit note */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the credit note */
			exchange_rate?: number;
			/** The inverse exchange rate for the credit note */
			inverse_exchange_rate?: number;
			/** The net shipping amount in base currency */
			base_currency_shipping_net_amount?: number;
			/** The tax shipping amount in base currency */
			base_currency_shipping_tax_amount?: number;
			/** The total shipping amount in base currency */
			base_currency_shipping_total_amount?: number;
			/** The discount amount on the credit note */
			total_discount_amount?: number;
			/** The discount amount on the credit note in base currency */
			base_currency_total_discount_amount?: number;
			/** The net amount of the credit note in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the credit note in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the credit note in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** Indicates whether the credit note has been sent */
			sent?: boolean;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) */
			withholding_tax_rate?: number;
			/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) */
			withholding_tax_amount?: number;
			/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) */
			base_currency_withholding_tax_amount?: number;
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			/** The credit note lines of the credit note */
			credit_note_lines: Array<{
				/** The description for the invoice line */
				description: string;
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The unit price for the invoice line */
				unit_price: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The quantity for the invoice line */
				quantity?: number;
				/** The net amount for the invoice line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
				tax_amount?: number;
				/** The total amount for the invoice line */
				total_amount?: number;
				/** The unit price for the invoice line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the invoice line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the invoice line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the invoice line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The discount amount for the invoice line */
				discount_amount?: number;
				/** The discount amount for the invoice line in base currency */
				base_currency_discount_amount?: number;
				/** The discount percentage for the invoice line */
				discount_percentage?: number;
				/** The ID of the EU Sales Description. Only applies to transactions being sold to or purchased from a VAT registered Northern Irish Business */
				eu_sales_description_id?: string;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'salesCreditNotes.delete': {
		/** The Sales Credit Note Key. */
		key: string;
		/** The reason the Sales Credit Note is being voided (required unless status is DRAFT). */
		void_reason?: string;
	};
	'salesCreditNotes.get': {
		/** The Sales Credit Note Key. */
		key: string;
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Specify the attributes that you want to expose for nested entities of the Sales Credit Note (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to mark/not mark the artefact as sent. Defaulted to 'true'. */
		mark_as_sent?: boolean;
		/** Use this to show the line item analysis types */
		show_analysis_types?: boolean;
		/** Specify the attributes that you want to expose for the Sales Credit Note (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'salesCreditNotes.list': {
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Use this to filter by the credit note reference or contact name. */
		search?: string;
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by status id */
		status_id?: string;
		/** Use this to filter by Sales Credit Notes dates */
		from_date?: string;
		/** Use this to filter by Sales Credit Notes dates */
		to_date?: string;
		/** Use this to limit the response to Sales Credit Notes changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Sales Credit Notes deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter Sales Credit Notes by whether they have attachments or not */
		has_attachments?: boolean;
		/** Returns the given number of Sales Credit Notes per request. */
		items_per_page?: number;
		/** Go to specific page of Sales Credit Notes */
		page?: number;
		/** Specify the attributes that you want to expose for the Sales Credit Notes (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'salesCreditNotes.release': {
		/** The Sales Credit Note Key. */
		key: string;
	};
	'salesCreditNotes.update': {
		/** The Sales Credit Note Key. */
		key: string;
		sales_credit_note: {
			/** The contact the sales credit note relates to */
			contact_id?: string;
			/** The date of the credit note */
			date?: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
			destination_consignment?: boolean;
			/** The total amount of CIS deductible labour - only applicable in UK */
			cis_applicable_amount?: number;
			/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
			base_currency_cis_applicable_amount?: number;
			/** The total of the artefact with the total of CIS deducted - only applicable in UK */
			total_after_cis_deduction?: number;
			/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
			base_currency_total_after_cis_deduction?: number;
			/** The credit note number prefix */
			credit_note_number_prefix?: string;
			/** The generated credit note number */
			credit_note_number?: string;
			/** The name of the contact when the credit note was created */
			contact_name?: string;
			/** The reference of the contact when the credit note was created */
			contact_reference?: string;
			/** The date of the original invoice */
			original_invoice_date?: string;
			/** The reference for the credit note */
			reference?: string;
			/** credit note notes */
			notes?: string;
			/** Credit note terms and conditions */
			terms_and_conditions?: string;
			/** The net shipping amount */
			shipping_net_amount?: number;
			/** The ID of the Shipping Tax Rate. */
			shipping_tax_rate_id?: string;
			/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
			shipping_tax_amount?: number;
			/** The total quantity of the credit note */
			total_quantity?: number;
			/** The total shipping amount */
			shipping_total_amount?: number;
			/** The net amount of the credit note */
			net_amount?: number;
			/** The tax amount of the credit note */
			tax_amount?: number;
			/** The total amount of the credit note */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the credit note */
			exchange_rate?: number;
			/** The inverse exchange rate for the credit note */
			inverse_exchange_rate?: number;
			/** The net shipping amount in base currency */
			base_currency_shipping_net_amount?: number;
			/** The tax shipping amount in base currency */
			base_currency_shipping_tax_amount?: number;
			/** The total shipping amount in base currency */
			base_currency_shipping_total_amount?: number;
			/** The discount amount on the credit note */
			total_discount_amount?: number;
			/** The discount amount on the credit note in base currency */
			base_currency_total_discount_amount?: number;
			/** The net amount of the credit note in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the credit note in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the credit note in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** Indicates whether the credit note has been sent */
			sent?: boolean;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) */
			withholding_tax_rate?: number;
			/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) */
			withholding_tax_amount?: number;
			/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) */
			base_currency_withholding_tax_amount?: number;
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			credit_note_lines?: Array<{
				/** The description for the invoice line */
				description?: string;
				/** The ID of the Ledger Account. */
				ledger_account_id?: string;
				/** The unit price for the invoice line */
				unit_price?: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The quantity for the invoice line */
				quantity?: number;
				/** The net amount for the invoice line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
				tax_amount?: number;
				/** The total amount for the invoice line */
				total_amount?: number;
				/** The unit price for the invoice line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the invoice line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the invoice line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the invoice line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The discount amount for the invoice line */
				discount_amount?: number;
				/** The discount amount for the invoice line in base currency */
				base_currency_discount_amount?: number;
				/** The discount percentage for the invoice line */
				discount_percentage?: number;
				/** The ID of the EU Sales Description. Only applies to transactions being sold to or purchased from a VAT registered Northern Irish Business */
				eu_sales_description_id?: string;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'salesEstimates.create': {
		sales_estimate: {
			/** The contact the estimate relates to */
			contact_id: string;
			/** The date of the estimate */
			date: string;
			/** The expiry date of the estimate */
			expiry_date: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
			destination_consignment?: boolean;
			/** The estimate number prefix */
			estimate_number_prefix?: string;
			/** The generated estimate number */
			estimate_number?: string;
			/** The name of the contact when the estimate was created */
			contact_name?: string;
			/** The reference of the contact when the estimate was created */
			contact_reference?: string;
			/** The reference for the estimate */
			reference?: string;
			/** Estimate notes */
			notes?: string;
			/** Estimate terms and conditions */
			terms_and_conditions?: string;
			/** The net shipping amount */
			shipping_net_amount?: number;
			/** The ID of the Shipping Tax Rate. */
			shipping_tax_rate_id?: string;
			/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
			shipping_tax_amount?: number;
			/** The total shipping amount */
			shipping_total_amount?: number;
			/** The net amount of the estimate */
			net_amount?: number;
			/** The tax amount of the estimate */
			tax_amount?: number;
			/** The total amount of the estimate */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the estimate */
			exchange_rate?: number;
			/** The inverse exchange rate for the estimate */
			inverse_exchange_rate?: number;
			/** The net shipping amount in base currency */
			base_currency_shipping_net_amount?: number;
			/** The tax shipping amount in base currency */
			base_currency_shipping_tax_amount?: number;
			/** The total shipping amount in base currency */
			base_currency_shipping_total_amount?: number;
			/** The total quantity of the estimate */
			total_quantity?: number;
			/** The discount amount on the estimate */
			total_discount_amount?: number;
			/** The discount amount on the estimate in base currency */
			base_currency_total_discount_amount?: number;
			/** The net amount of the estimate in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the estimate in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the estimate in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** Indicates whether the estimate has been sent */
			sent?: boolean;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** IRPF withheld Tax Rate (Spain only) */
			withholding_tax_rate?: number;
			/** IRPF withheld Tax Amount (Spain only) */
			withholding_tax_amount?: number;
			/** IRPF withheld Tax Amount (Spain only) in the base currency */
			base_currency_withholding_tax_amount?: number;
			/** The ID of the Invoice. */
			invoice_id?: string;
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			/** The estimate lines of the estimate */
			estimate_lines: Array<{
				/** The description for the quote line */
				description: string;
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The quantity for the quote line */
				quantity: number;
				/** The unit price for the quote line */
				unit_price: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The net amount for the quote line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the quote line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you want… */
				tax_amount?: number;
				/** The total amount for the quote line */
				total_amount?: number;
				/** The unit price for the quote line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the quote line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the quote line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the quote line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The discount amount for the quote line */
				discount_amount?: number;
				/** The discount amount for the quote line in base currency */
				base_currency_discount_amount?: number;
				/** The discount percentage for the quote line */
				discount_percentage?: number;
				/** The ID of the EU Sales Description. Only applies to transactions being sold to or purchased from a VAT registered Northern Irish Business */
				eu_sales_description_id?: string;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'salesEstimates.delete': {
		/** The Sales Estimate Key. */
		key: string;
	};
	'salesEstimates.get': {
		/** The Sales Estimate Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Sales Estimate (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Specify the attributes that you want to expose for the Sales Estimate (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'salesEstimates.list': {
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by the estimate reference or contact name. */
		search?: string;
		/** Use this to filter by status id */
		status_id?: string;
		/** Use this to filter by Sales Estimates dates */
		from_date?: string;
		/** Use this to filter by Sales Estimates dates */
		to_date?: string;
		/** Use this to limit the response to Sales Estimates changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to filter Sales Estimates by whether they have attachments or not */
		has_attachments?: boolean;
		/** Returns the given number of Sales Estimates per request. */
		items_per_page?: number;
		/** Go to specific page of Sales Estimates */
		page?: number;
		/** Specify the attributes that you want to expose for the Sales Estimates (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'salesEstimates.update': {
		/** The Sales Estimate Key. */
		key: string;
		sales_estimate: {
			/** The contact the estimate relates to */
			contact_id?: string;
			/** The date of the estimate */
			date?: string;
			/** The expiry date of the estimate */
			expiry_date?: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
			destination_consignment?: boolean;
			/** The estimate number prefix */
			estimate_number_prefix?: string;
			/** The generated estimate number */
			estimate_number?: string;
			/** The name of the contact when the estimate was created */
			contact_name?: string;
			/** The reference of the contact when the estimate was created */
			contact_reference?: string;
			/** The reference for the estimate */
			reference?: string;
			/** Estimate notes */
			notes?: string;
			/** Estimate terms and conditions */
			terms_and_conditions?: string;
			/** The net shipping amount */
			shipping_net_amount?: number;
			/** The ID of the Shipping Tax Rate. */
			shipping_tax_rate_id?: string;
			/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
			shipping_tax_amount?: number;
			/** The total shipping amount */
			shipping_total_amount?: number;
			/** The net amount of the estimate */
			net_amount?: number;
			/** The tax amount of the estimate */
			tax_amount?: number;
			/** The total amount of the estimate */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the estimate */
			exchange_rate?: number;
			/** The inverse exchange rate for the estimate */
			inverse_exchange_rate?: number;
			/** The net shipping amount in base currency */
			base_currency_shipping_net_amount?: number;
			/** The tax shipping amount in base currency */
			base_currency_shipping_tax_amount?: number;
			/** The total shipping amount in base currency */
			base_currency_shipping_total_amount?: number;
			/** The total quantity of the estimate */
			total_quantity?: number;
			/** The discount amount on the estimate */
			total_discount_amount?: number;
			/** The discount amount on the estimate in base currency */
			base_currency_total_discount_amount?: number;
			/** The net amount of the estimate in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the estimate in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the estimate in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** Indicates whether the estimate has been sent */
			sent?: boolean;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** IRPF withheld Tax Rate (Spain only) */
			withholding_tax_rate?: number;
			/** IRPF withheld Tax Amount (Spain only) */
			withholding_tax_amount?: number;
			/** IRPF withheld Tax Amount (Spain only) in the base currency */
			base_currency_withholding_tax_amount?: number;
			/** The ID of the Invoice. */
			invoice_id?: string;
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			estimate_lines?: Array<{
				/** The description for the quote line */
				description?: string;
				/** The ID of the Ledger Account. */
				ledger_account_id?: string;
				/** The quantity for the quote line */
				quantity?: number;
				/** The unit price for the quote line */
				unit_price?: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The net amount for the quote line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the quote line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you want… */
				tax_amount?: number;
				/** The total amount for the quote line */
				total_amount?: number;
				/** The unit price for the quote line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the quote line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the quote line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the quote line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The discount amount for the quote line */
				discount_amount?: number;
				/** The discount amount for the quote line in base currency */
				base_currency_discount_amount?: number;
				/** The discount percentage for the quote line */
				discount_percentage?: number;
				/** The ID of the EU Sales Description. Only applies to transactions being sold to or purchased from a VAT registered Northern Irish Business */
				eu_sales_description_id?: string;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'salesInvoices.create': {
		sales_invoice: {
			/** The contact the sales invoice relates to */
			contact_id: string;
			/** The date of the invoice */
			date: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
			destination_consignment?: boolean;
			/** The total amount of CIS deductible labour - only applicable in UK */
			cis_applicable_amount?: number;
			/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
			base_currency_cis_applicable_amount?: number;
			/** The total of the artefact with the total of CIS deducted - only applicable in UK */
			total_after_cis_deduction?: number;
			/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
			base_currency_total_after_cis_deduction?: number;
			/** The invoice number prefix */
			invoice_number_prefix?: string;
			/** The generated invoice number */
			invoice_number?: string;
			/** The name of the contact when the invoice was created */
			contact_name?: string;
			/** The reference of the contact when the invoice was created */
			contact_reference?: string;
			/** The due date of the invoice */
			due_date?: string;
			/** The reference for the invoice */
			reference?: string;
			/** Invoice notes */
			notes?: string;
			/** Invoice terms and conditions */
			terms_and_conditions?: string;
			/** The net shipping amount */
			shipping_net_amount?: number;
			/** The ID of the Shipping Tax Rate. */
			shipping_tax_rate_id?: string;
			/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
			shipping_tax_amount?: number;
			/** The total shipping amount */
			shipping_total_amount?: number;
			/** The net amount of the invoice */
			net_amount?: number;
			/** The tax amount of the invoice */
			tax_amount?: number;
			/** The total amount of the invoice */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the invoice */
			exchange_rate?: number;
			/** The inverse exchange rate for the invoice */
			inverse_exchange_rate?: number;
			/** The net shipping amount in base currency */
			base_currency_shipping_net_amount?: number;
			/** The tax shipping amount in base currency */
			base_currency_shipping_tax_amount?: number;
			/** The total shipping amount in base currency */
			base_currency_shipping_total_amount?: number;
			/** The total quantity of the invoice */
			total_quantity?: number;
			/** The discount amount on the invoice */
			total_discount_amount?: number;
			/** The discount amount on the invoice in base currency */
			base_currency_total_discount_amount?: number;
			/** The net amount of the invoice in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the invoice in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the invoice in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** Indicates whether the invoice has been sent */
			sent?: boolean;
			/** The ID of the Original Quote Estimate. */
			original_quote_estimate_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** Delivery/Performance Date (Germany only) */
			delivery_performance_date?: string;
			/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) and Spain (IRPF) */
			withholding_tax_rate?: number;
			/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
			withholding_tax_amount?: number;
			/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
			base_currency_withholding_tax_amount?: number;
			recurring_invoice?: {
				/** The invoice recurrence frequency */
				frequency?: number;
				/** The invoice recurrence week day */
				on_week_day?: number;
				/** The invoice recurrence day */
				on_day_number?: number;
				/** The invoice recurrence type */
				recurrence_type?: string;
				/** The status of the recurrence */
				recurrence_status_identifier?: string;
			};
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			/** The invoice lines of the invoice */
			invoice_lines: Array<{
				/** The description for the invoice line */
				description: string;
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The unit price for the invoice line */
				unit_price: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The quantity for the invoice line */
				quantity?: number;
				/** The net amount for the invoice line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
				tax_amount?: number;
				/** The total amount for the invoice line */
				total_amount?: number;
				/** The unit price for the invoice line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the invoice line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the invoice line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the invoice line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The discount amount for the invoice line */
				discount_amount?: number;
				/** The discount amount for the invoice line in base currency */
				base_currency_discount_amount?: number;
				/** The discount percentage for the invoice line */
				discount_percentage?: number;
				/** The ID of the EU Sales Description. Only applies to transactions being sold to or purchased from a VAT registered Northern Irish Business */
				eu_sales_description_id?: string;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'salesInvoices.delete': {
		/** The Sales Invoice Key. */
		key: string;
		/** The reason the Sales Invoice is being voided (required unless status is DRAFT). */
		void_reason?: string;
	};
	'salesInvoices.get': {
		/** The Sales Invoice Key. */
		key: string;
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Use this to show the artefact's associated corrections */
		show_corrections?: boolean;
		/** Specify the attributes that you want to expose for nested entities of the Sales Invoice (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to mark/not mark the artefact as sent. Defaulted to 'true'. */
		mark_as_sent?: boolean;
		/** Use this to show the artefact's associated recurring invoice template if present */
		show_recurring_invoice?: boolean;
		/** Use this to show the line item analysis types */
		show_analysis_types?: boolean;
		/** Specify the attributes that you want to expose for the Sales Invoice (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'salesInvoices.list': {
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Use this to filter by the invoice reference or contact name. */
		search?: string;
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by status id */
		status_id?: string;
		/** Use this to filter by Sales Invoices dates */
		from_date?: string;
		/** Use this to filter by Sales Invoices dates */
		to_date?: string;
		/** Use this to limit the response to Sales Invoices changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Sales Invoices deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to filter Sales Invoices by whether they have attachments or not */
		has_attachments?: boolean;
		/** Use this to generate an api_filter_url to view a collection of filtered items in the application */
		generate_filter_url?: boolean;
		/** Return url to copilot vat page */
		copilot_vat_back_url?: string;
		/** Returns the given number of Sales Invoices per request. */
		items_per_page?: number;
		/** Go to specific page of Sales Invoices */
		page?: number;
		/** Specify the attributes that you want to expose for the Sales Invoices (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date, due_date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'salesInvoices.release': {
		/** The Sales Invoice Key. */
		key: string;
	};
	'salesInvoices.update': {
		/** The Sales Invoice Key. */
		key: string;
		sales_invoice: {
			/** The contact the sales invoice relates to */
			contact_id?: string;
			/** The date of the invoice */
			date?: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
			destination_consignment?: boolean;
			/** The total amount of CIS deductible labour - only applicable in UK */
			cis_applicable_amount?: number;
			/** The total amount of CIS deductible labour in the base currency - only applicable in UK */
			base_currency_cis_applicable_amount?: number;
			/** The total of the artefact with the total of CIS deducted - only applicable in UK */
			total_after_cis_deduction?: number;
			/** The total of the artefact with the total of CIS deducted in the base currency - only applicable in UK */
			base_currency_total_after_cis_deduction?: number;
			/** The invoice number prefix */
			invoice_number_prefix?: string;
			/** The generated invoice number */
			invoice_number?: string;
			/** The name of the contact when the invoice was created */
			contact_name?: string;
			/** The reference of the contact when the invoice was created */
			contact_reference?: string;
			/** The due date of the invoice */
			due_date?: string;
			/** The reference for the invoice */
			reference?: string;
			/** Invoice notes */
			notes?: string;
			/** Invoice terms and conditions */
			terms_and_conditions?: string;
			/** The net shipping amount */
			shipping_net_amount?: number;
			/** The ID of the Shipping Tax Rate. */
			shipping_tax_rate_id?: string;
			/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
			shipping_tax_amount?: number;
			/** The total shipping amount */
			shipping_total_amount?: number;
			/** The net amount of the invoice */
			net_amount?: number;
			/** The tax amount of the invoice */
			tax_amount?: number;
			/** The total amount of the invoice */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the invoice */
			exchange_rate?: number;
			/** The inverse exchange rate for the invoice */
			inverse_exchange_rate?: number;
			/** The net shipping amount in base currency */
			base_currency_shipping_net_amount?: number;
			/** The tax shipping amount in base currency */
			base_currency_shipping_tax_amount?: number;
			/** The total shipping amount in base currency */
			base_currency_shipping_total_amount?: number;
			/** The total quantity of the invoice */
			total_quantity?: number;
			/** The discount amount on the invoice */
			total_discount_amount?: number;
			/** The discount amount on the invoice in base currency */
			base_currency_total_discount_amount?: number;
			/** The net amount of the invoice in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the invoice in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the invoice in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** Indicates whether the invoice has been sent */
			sent?: boolean;
			/** The ID of the Original Quote Estimate. */
			original_quote_estimate_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** Delivery/Performance Date (Germany only) */
			delivery_performance_date?: string;
			/** The withheld Tax Rate - only applicable in UK (CIS subcontractor tax rate) and Spain (IRPF) */
			withholding_tax_rate?: number;
			/** The withheld Tax Amount - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
			withholding_tax_amount?: number;
			/** The withheld Tax Amount in the base currency - only applicable in UK (CIS subcontractor tax) and Spain (IRPF) */
			base_currency_withholding_tax_amount?: number;
			recurring_invoice?: {
				/** The invoice recurrence frequency */
				frequency?: number;
				/** The invoice recurrence week day */
				on_week_day?: number;
				/** The invoice recurrence day */
				on_day_number?: number;
				/** The invoice recurrence type */
				recurrence_type?: string;
				/** The status of the recurrence */
				recurrence_status_identifier?: string;
			};
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			invoice_lines?: Array<{
				/** The description for the invoice line */
				description?: string;
				/** The ID of the Ledger Account. */
				ledger_account_id?: string;
				/** The unit price for the invoice line */
				unit_price?: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The quantity for the invoice line */
				quantity?: number;
				/** The net amount for the invoice line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the invoice line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you… */
				tax_amount?: number;
				/** The total amount for the invoice line */
				total_amount?: number;
				/** The unit price for the invoice line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the invoice line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the invoice line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the invoice line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The discount amount for the invoice line */
				discount_amount?: number;
				/** The discount amount for the invoice line in base currency */
				base_currency_discount_amount?: number;
				/** The discount percentage for the invoice line */
				discount_percentage?: number;
				/** The ID of the EU Sales Description. Only applies to transactions being sold to or purchased from a VAT registered Northern Irish Business */
				eu_sales_description_id?: string;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'salesQuickEntries.create': {
		sales_quick_entry: {
			/** The type of quick entry e.g. invoice or credit note */
			quick_entry_type_id: string;
			/** The date of the quick entry */
			date: string;
			/** The contact the quick entry relates to */
			contact_id: string;
			/** The reference for the quick entry */
			reference: string;
			/** The associated ledger account */
			ledger_account_id: string;
			/** The name of the contact when the quick entry was created */
			contact_name?: string;
			/** The reference of the contact when the quick entry was created */
			contact_reference?: string;
			/** A description of the quick entry */
			details?: string;
			/** The net amount of the quick entry */
			net_amount?: number;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			/** The tax amount of the quick entry */
			tax_amount?: number;
			/** The total amount of the quick entry */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the quick entry */
			exchange_rate?: number;
			/** The inverse exchange rate for the quick entry */
			inverse_exchange_rate?: number;
			/** The net amount of the quick entry in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the quick entry in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the quick entry in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** Whether the quick entry is marked as trade of asset. */
			trade_of_asset?: boolean;
			analysis_type_categories?: Array<{
				/** The ID of the Analysis Type. */
				analysis_type_id?: string;
			}>;
		};
	};
	'salesQuickEntries.delete': {
		/** The Sales Quick Entry Key. */
		key: string;
	};
	'salesQuickEntries.get': {
		/** The Sales Quick Entry Key. */
		key: string;
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Specify the attributes that you want to expose for nested entities of the Sales Batch Entry (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Use this to show the line item analysis types */
		show_analysis_types?: boolean;
		/** Specify the attributes that you want to expose for the Sales Batch Entry (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'salesQuickEntries.list': {
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by the quick entry reference or contact name. */
		search?: string;
		/** Use this to filter by status id */
		status_id?: string;
		/** Use this to filter by Sales Batch Entries dates */
		from_date?: string;
		/** Use this to filter by Sales Batch Entries dates */
		to_date?: string;
		/** Use this to limit the response to Sales Batch Entries changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Sales Batch Entries deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to show the artefact's payments and allocations */
		show_payments_allocations?: boolean;
		/** Use this to filter Sales Batch Entries by whether they have attachments or not */
		has_attachments?: boolean;
		/** Returns the given number of Sales Batch Entries per request. */
		items_per_page?: number;
		/** Go to specific page of Sales Batch Entries */
		page?: number;
		/** Specify the attributes that you want to expose for the Sales Batch Entries (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'salesQuickEntries.update': {
		/** The Sales Quick Entry Key. */
		key: string;
		sales_quick_entry: {
			/** The type of quick entry e.g. invoice or credit note */
			quick_entry_type_id?: string;
			/** The date of the quick entry */
			date?: string;
			/** The contact the quick entry relates to */
			contact_id?: string;
			/** The reference for the quick entry */
			reference?: string;
			/** The associated ledger account */
			ledger_account_id?: string;
			/** The name of the contact when the quick entry was created */
			contact_name?: string;
			/** The reference of the contact when the quick entry was created */
			contact_reference?: string;
			/** A description of the quick entry */
			details?: string;
			/** The net amount of the quick entry */
			net_amount?: number;
			/** The ID of the Tax Rate. */
			tax_rate_id?: string;
			/** The tax amount of the quick entry */
			tax_amount?: number;
			/** The total amount of the quick entry */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the quick entry */
			exchange_rate?: number;
			/** The inverse exchange rate for the quick entry */
			inverse_exchange_rate?: number;
			/** The net amount of the quick entry in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the quick entry in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the quick entry in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** Whether the quick entry is marked as trade of asset. */
			trade_of_asset?: boolean;
			analysis_type_categories?: Array<{
				/** The ID of the Analysis Type. */
				analysis_type_id?: string;
			}>;
		};
	};
	'salesQuotes.create': {
		sales_quote: {
			/** The contact the quote relates to */
			contact_id: string;
			/** The date of the quote */
			date: string;
			/** The expiry date of the quote */
			expiry_date: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
			destination_consignment?: boolean;
			/** The quote number prefix */
			quote_number_prefix?: string;
			/** The generated quote number */
			quote_number?: string;
			/** The name of the contact when the quote was created */
			contact_name?: string;
			/** The reference of the contact when the quote was created */
			contact_reference?: string;
			/** The reference for the quote */
			reference?: string;
			/** Quote notes */
			notes?: string;
			/** Quote terms and conditions */
			terms_and_conditions?: string;
			/** The net shipping amount */
			shipping_net_amount?: number;
			/** The ID of the Shipping Tax Rate. */
			shipping_tax_rate_id?: string;
			/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
			shipping_tax_amount?: number;
			/** The total shipping amount */
			shipping_total_amount?: number;
			/** The net amount of the quote */
			net_amount?: number;
			/** The tax amount of the quote */
			tax_amount?: number;
			/** The total amount of the quote */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the quote */
			exchange_rate?: number;
			/** The inverse exchange rate for the quote */
			inverse_exchange_rate?: number;
			/** The net shipping amount in base currency */
			base_currency_shipping_net_amount?: number;
			/** The tax shipping amount in base currency */
			base_currency_shipping_tax_amount?: number;
			/** The total shipping amount in base currency */
			base_currency_shipping_total_amount?: number;
			/** The total quantity of the quote */
			total_quantity?: number;
			/** The discount amount on the quote */
			total_discount_amount?: number;
			/** The discount amount on the quote in base currency */
			base_currency_total_discount_amount?: number;
			/** The net amount of the quote in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the quote in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the quote in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** Indicates whether the quote has been sent */
			sent?: boolean;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** IRPF withheld Tax Rate (Spain only) */
			withholding_tax_rate?: number;
			/** IRPF withheld Tax Amount (Spain only) */
			withholding_tax_amount?: number;
			/** IRPF withheld Tax Amount (Spain only) in the base currency */
			base_currency_withholding_tax_amount?: number;
			/** The ID of the Invoice. */
			invoice_id?: string;
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			/** The quote lines of the quote */
			quote_lines: Array<{
				/** The description for the quote line */
				description: string;
				/** The ID of the Ledger Account. */
				ledger_account_id: string;
				/** The quantity for the quote line */
				quantity: number;
				/** The unit price for the quote line */
				unit_price: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The net amount for the quote line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the quote line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you want… */
				tax_amount?: number;
				/** The total amount for the quote line */
				total_amount?: number;
				/** The unit price for the quote line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the quote line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the quote line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the quote line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The discount amount for the quote line */
				discount_amount?: number;
				/** The discount amount for the quote line in base currency */
				base_currency_discount_amount?: number;
				/** The discount percentage for the quote line */
				discount_percentage?: number;
				/** The ID of the EU Sales Description. Only applies to transactions being sold to or purchased from a VAT registered Northern Irish Business */
				eu_sales_description_id?: string;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'salesQuotes.delete': {
		/** The Sales Quote Key. */
		key: string;
	};
	'salesQuotes.get': {
		/** The Sales Quote Key. */
		key: string;
		/** Specify the attributes that you want to expose for nested entities of the Sales Quote (expose all nested attributes with 'all'). These are in addition to the base attributes (name, path) */
		nested_attributes?: string;
		/** Specify the attributes that you want to expose for the Sales Quote (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'salesQuotes.list': {
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by the quote reference or contact name. */
		search?: string;
		/** Use this to filter by status id */
		status_id?: string;
		/** Use this to filter by Sales Quotes dates */
		from_date?: string;
		/** Use this to filter by Sales Quotes dates */
		to_date?: string;
		/** Use this to limit the response to Sales Quotes changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to filter Sales Quotes by whether they have attachments or not */
		has_attachments?: boolean;
		/** Use this to generate an api_filter_url to view a collection of filtered items in the application */
		generate_filter_url?: boolean;
		/** Return url to copilot vat page */
		copilot_vat_back_url?: string;
		/** Returns the given number of Sales Quotes per request. */
		items_per_page?: number;
		/** Go to specific page of Sales Quotes */
		page?: number;
		/** Specify the attributes that you want to expose for the Sales Quotes (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Order by a given attribute (required) and direction (optional; `asc` or `desc`; defaults to `asc`). Available attributes are: created_at, updated_at, date, expiry_date Example: `sort=created_at` or `sort=created_at:desc` */
		sort?: string;
	};
	'salesQuotes.update': {
		/** The Sales Quote Key. */
		key: string;
		sales_quote: {
			/** The contact the quote relates to */
			contact_id?: string;
			/** The date of the quote */
			date?: string;
			/** The expiry date of the quote */
			expiry_date?: string;
			/** Indicates whether Domestic Reverser Charge is applied to the artefact. Only used for a UK business. */
			vat_reverse_charge?: boolean;
			/** Indicates whether consignment checkbox for destination VAT is checked on the artefact. Only used for an UK business, where destination VAT was enabled in the settings. */
			destination_consignment?: boolean;
			/** The quote number prefix */
			quote_number_prefix?: string;
			/** The generated quote number */
			quote_number?: string;
			/** The name of the contact when the quote was created */
			contact_name?: string;
			/** The reference of the contact when the quote was created */
			contact_reference?: string;
			/** The reference for the quote */
			reference?: string;
			/** Quote notes */
			notes?: string;
			/** Quote terms and conditions */
			terms_and_conditions?: string;
			/** The net shipping amount */
			shipping_net_amount?: number;
			/** The ID of the Shipping Tax Rate. */
			shipping_tax_rate_id?: string;
			/** The tax shipping amount. NOTE: This is not required for POST/PUT requests as the shipping tax is calculated based on the shipping_net_amount and the shipping_tax_rate. */
			shipping_tax_amount?: number;
			/** The total shipping amount */
			shipping_total_amount?: number;
			/** The net amount of the quote */
			net_amount?: number;
			/** The tax amount of the quote */
			tax_amount?: number;
			/** The total amount of the quote */
			total_amount?: number;
			/** The ID of the Currency. */
			currency_id?: string;
			/** The exchange rate for the quote */
			exchange_rate?: number;
			/** The inverse exchange rate for the quote */
			inverse_exchange_rate?: number;
			/** The net shipping amount in base currency */
			base_currency_shipping_net_amount?: number;
			/** The tax shipping amount in base currency */
			base_currency_shipping_tax_amount?: number;
			/** The total shipping amount in base currency */
			base_currency_shipping_total_amount?: number;
			/** The total quantity of the quote */
			total_quantity?: number;
			/** The discount amount on the quote */
			total_discount_amount?: number;
			/** The discount amount on the quote in base currency */
			base_currency_total_discount_amount?: number;
			/** The net amount of the quote in base currency */
			base_currency_net_amount?: number;
			/** The tax amount of the quote in base currency */
			base_currency_tax_amount?: number;
			/** The total amount of the quote in base currency */
			base_currency_total_amount?: number;
			/** The ID of the Status. */
			status_id?: string;
			/** Indicates whether the quote has been sent */
			sent?: boolean;
			/** The ID of the Tax Address Region. (Canada only) */
			tax_address_region_id?: string;
			/** IRPF withheld Tax Rate (Spain only) */
			withholding_tax_rate?: number;
			/** IRPF withheld Tax Amount (Spain only) */
			withholding_tax_amount?: number;
			/** IRPF withheld Tax Amount (Spain only) in the base currency */
			base_currency_withholding_tax_amount?: number;
			/** The ID of the Invoice. */
			invoice_id?: string;
			main_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			delivery_address?: {
				/** The first line of the address */
				address_line_1?: string;
				/** The second line of the address */
				address_line_2?: string;
				/** The address town/city */
				city?: string;
				/** The address postal code/zipcode */
				postal_code?: string;
				/** The ID of the Country. */
				country_id?: string;
				/** The ID of the Address Type. */
				address_type_id?: string;
				/** The address state/province/region */
				region?: string;
				/** The ID of the Country Group. */
				country_group_id?: string;
			};
			quote_lines?: Array<{
				/** The description for the quote line */
				description?: string;
				/** The ID of the Ledger Account. */
				ledger_account_id?: string;
				/** The quantity for the quote line */
				quantity?: number;
				/** The unit price for the quote line */
				unit_price?: number;
				/** The analysis types information */
				analysis_type_categories?: Array<string>;
				/** The ID of the Product. */
				product_id?: string;
				/** The ID of the Service. */
				service_id?: string;
				/** Whether the line item is marked as trade of asset. */
				trade_of_asset?: boolean;
				/** The net amount for the quote line */
				net_amount?: number;
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The tax amount for the quote line". This attribute is required in v3.1, unless the tax rate is of a "zero", "exempt" or "no_tax" type. Then the tax_amount is infered as 0.0. In v3, this attribute is optional, but you should still set, as it defaults to 0.0 in any case. This is not what you want… */
				tax_amount?: number;
				/** The total amount for the quote line */
				total_amount?: number;
				/** The unit price for the quote line in base currency */
				base_currency_unit_price?: number;
				/** Defines whether the unit price includes tax */
				unit_price_includes_tax?: boolean;
				/** The net amount for the quote line in base currency */
				base_currency_net_amount?: number;
				/** The tax amount for the quote line in base currency */
				base_currency_tax_amount?: number;
				/** The total amount for the quote line in base currency */
				base_currency_total_amount?: number;
				/** The ID of the EU Goods Services Type. */
				eu_goods_services_type_id?: string;
				/** The discount amount for the quote line */
				discount_amount?: number;
				/** The discount amount for the quote line in base currency */
				base_currency_discount_amount?: number;
				/** The discount percentage for the quote line */
				discount_percentage?: number;
				/** The ID of the EU Sales Description. Only applies to transactions being sold to or purchased from a VAT registered Northern Irish Business */
				eu_sales_description_id?: string;
			}>;
			tax_analysis?: Array<{
				/** The ID of the Tax Rate. */
				tax_rate_id?: string;
				/** The net amount for the tax rate */
				net_amount?: number;
				/** The tax amount for the tax rate */
				tax_amount?: number;
				/** The total amount for the tax rate */
				total_amount?: number;
				/** The total amount for the tax rate relating to goods */
				goods_amount?: number;
				/** The total amount for the tax rate relating to services */
				service_amount?: number;
			}>;
		};
	};
	'serviceRateTypes.create': {
		service_rate_type: {
			/** The name of the service rate type */
			name: string;
			/** Indicates whether the rate type is displayed in the application */
			active: boolean;
		};
	};
	'serviceRateTypes.delete': {
		/** The Service Rate Type Key. */
		key: string;
	};
	'serviceRateTypes.get': {
		/** The Service Rate Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Service Rate (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'serviceRateTypes.list': {
		/** Use this to limit the response to Service Rates changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to only return active or inactive items */
		active?: boolean;
		/** Returns the given number of Service Rates per request. */
		items_per_page?: number;
		/** Go to specific page of Service Rates */
		page?: number;
		/** Specify the attributes that you want to expose for the Service Rates (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'serviceRateTypes.update': {
		/** The Service Rate Type Key. */
		key: string;
		service_rate_type: {
			/** The name of the service rate type */
			name?: string;
			/** Indicates whether the rate type is displayed in the application */
			active?: boolean;
		};
	};
	'services.create': {
		service: {
			/** The service description */
			description: string;
			/** The sales ledger account for the service */
			sales_ledger_account_id: string;
			/** The item code for the service */
			item_code?: string;
			/** The notes for the service */
			notes?: string;
			/** The ID of the Purchase Ledger Account. */
			purchase_ledger_account_id?: string;
			/** The ID of the Sales Tax Rate. */
			sales_tax_rate_id?: string;
			/** The ID of the Purchase Tax Rate. */
			purchase_tax_rate_id?: string;
			/** Used when importing services from external sources */
			source_guid?: string;
			/** The service purchase description */
			purchase_description?: string;
			/** The ID of the Usual Supplier. */
			usual_supplier_id?: string;
			/** Indicates whether the service is active */
			active?: boolean;
			/** The cost price of the service */
			cost_price?: number;
			/** Indicates whether the service is One Stop Shop */
			oss_service?: boolean;
			sales_rates?: Array<{
				/** The name of the service rate */
				rate_name?: string;
				/** The rate amount */
				rate?: number;
				/** Indicates whether the rate already includes tax */
				rate_includes_tax?: boolean;
				/** The ID of the Service Rate Type. */
				service_rate_type_id?: string;
			}>;
		};
	};
	'services.delete': {
		/** The Service Key. */
		key: string;
	};
	'services.get': {
		/** The Service Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Service (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'services.list': {
		/** Use this to filter by the item code or description. */
		search?: string;
		/** Use this to limit the response to Services changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Services deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to only return active or inactive items */
		active?: boolean;
		/** Returns the given number of Services per request. */
		items_per_page?: number;
		/** Go to specific page of Services */
		page?: number;
		/** Specify the attributes that you want to expose for the Services (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'services.update': {
		/** The Service Key. */
		key: string;
		service: {
			/** The service description */
			description?: string;
			/** The sales ledger account for the service */
			sales_ledger_account_id?: string;
			/** The item code for the service */
			item_code?: string;
			/** The notes for the service */
			notes?: string;
			/** The ID of the Purchase Ledger Account. */
			purchase_ledger_account_id?: string;
			/** The ID of the Sales Tax Rate. */
			sales_tax_rate_id?: string;
			/** The ID of the Purchase Tax Rate. */
			purchase_tax_rate_id?: string;
			/** Used when importing services from external sources */
			source_guid?: string;
			/** The service purchase description */
			purchase_description?: string;
			/** The ID of the Usual Supplier. */
			usual_supplier_id?: string;
			/** Indicates whether the service is active */
			active?: boolean;
			/** The cost price of the service */
			cost_price?: number;
			/** Indicates whether the service is One Stop Shop */
			oss_service?: boolean;
			sales_rates?: Array<{
				/** The name of the service rate */
				rate_name?: string;
				/** The rate amount */
				rate?: number;
				/** Indicates whether the rate already includes tax */
				rate_includes_tax?: boolean;
				/** The ID of the Service Rate Type. */
				service_rate_type_id?: string;
			}>;
		};
	};
	'stockItems.create': {
		stock_item: {
			/** The item code for the stock item */
			item_code: string;
			/** The stock item description */
			description: string;
			/** The sales ledger account for the stock item */
			sales_ledger_account_id: string;
			/** The purchase ledger account for the stock item */
			purchase_ledger_account_id: string;
			/** The notes for the stock item */
			notes?: string;
			/** The ID of the Sales Tax Rate. */
			sales_tax_rate_id?: string;
			/** The ID of the Usual Supplier. */
			usual_supplier_id?: string;
			/** The ID of the Purchase Tax Rate. */
			purchase_tax_rate_id?: string;
			/** The cost price of the stock item */
			cost_price?: number;
			/** Used when importing stock items from external sources */
			source_guid?: string;
			/** The stock item purchase description */
			purchase_description?: string;
			/** The reorder level for the stock item */
			reorder_level?: number;
			/** The reorder quantity for the stock item */
			reorder_quantity?: number;
			/** The location for the stock item */
			location?: string;
			/** The barcode for the stock item */
			barcode?: string;
			/** The supplier part number for stock item */
			supplier_part_number?: string;
			/** The weight of stock item */
			weight?: number;
			/** The unit of measure of weight for stock item */
			measurement_unit?: string;
			/** The weight of stock item converted to the lowest unit of measurement */
			weight_converted?: number;
			/** Indicates whether the stock item is active */
			active?: boolean;
			/** The current quantity of the stock item held by the business */
			quantity_in_stock?: number;
			/** The most recent 'purchase invoice' or 'adjustment in' price */
			last_cost_price?: number;
			/** The value of the current stock in terms of the last cost price */
			last_cost_price_stock_value?: number;
			/** The average price across all purchases of this stock item */
			average_cost_price?: number;
			/** The value of the current stock in terms of the average cost price */
			average_cost_price_stock_value?: number;
			/** The date on which the last cost price was last updated */
			cost_price_last_updated?: string;
			sales_prices?: Array<{
				/** The name of the product sales price */
				price_name?: string;
				/** The sales price amount */
				price?: number;
				/** Indicates whether the sales price already includes tax */
				price_includes_tax?: boolean;
				/** The ID of the Product Sales Price Type. */
				product_sales_price_type_id?: string;
			}>;
		};
	};
	'stockItems.delete': {
		/** The Stock Item Key. */
		key: string;
	};
	'stockItems.get': {
		/** The Stock Item Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Stock Item (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'stockItems.list': {
		/** Use this to filter by the item code or description. */
		search?: string;
		/** Use this to limit the response to Stock Items changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to limit the response to Stock Items deleted since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Not inclusive of the passed timestamp. */
		deleted_since?: string;
		/** Use this to only return active or inactive items */
		active?: boolean;
		/** Use this to filter by the Stock Items that are out of stock */
		out_of_stock?: boolean;
		/** Use this to filter by the Stock Items that are below the reorder level */
		below_reorder_level?: boolean;
		/** Returns the given number of Stock Items per request. */
		items_per_page?: number;
		/** Go to specific page of Stock Items */
		page?: number;
		/** Specify the attributes that you want to expose for the Stock Items (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'stockItems.update': {
		/** The Stock Item Key. */
		key: string;
		stock_item: {
			/** The item code for the stock item */
			item_code?: string;
			/** The stock item description */
			description?: string;
			/** The sales ledger account for the stock item */
			sales_ledger_account_id?: string;
			/** The purchase ledger account for the stock item */
			purchase_ledger_account_id?: string;
			/** The notes for the stock item */
			notes?: string;
			/** The ID of the Sales Tax Rate. */
			sales_tax_rate_id?: string;
			/** The ID of the Usual Supplier. */
			usual_supplier_id?: string;
			/** The ID of the Purchase Tax Rate. */
			purchase_tax_rate_id?: string;
			/** The cost price of the stock item */
			cost_price?: number;
			/** Used when importing stock items from external sources */
			source_guid?: string;
			/** The stock item purchase description */
			purchase_description?: string;
			/** The reorder level for the stock item */
			reorder_level?: number;
			/** The reorder quantity for the stock item */
			reorder_quantity?: number;
			/** The location for the stock item */
			location?: string;
			/** The barcode for the stock item */
			barcode?: string;
			/** The supplier part number for stock item */
			supplier_part_number?: string;
			/** The weight of stock item */
			weight?: number;
			/** The unit of measure of weight for stock item */
			measurement_unit?: string;
			/** The weight of stock item converted to the lowest unit of measurement */
			weight_converted?: number;
			/** Indicates whether the stock item is active */
			active?: boolean;
			/** The current quantity of the stock item held by the business */
			quantity_in_stock?: number;
			/** The most recent 'purchase invoice' or 'adjustment in' price */
			last_cost_price?: number;
			/** The value of the current stock in terms of the last cost price */
			last_cost_price_stock_value?: number;
			/** The average price across all purchases of this stock item */
			average_cost_price?: number;
			/** The value of the current stock in terms of the average cost price */
			average_cost_price_stock_value?: number;
			/** The date on which the last cost price was last updated */
			cost_price_last_updated?: string;
			sales_prices?: Array<{
				/** The name of the product sales price */
				price_name?: string;
				/** The sales price amount */
				price?: number;
				/** Indicates whether the sales price already includes tax */
				price_includes_tax?: boolean;
				/** The ID of the Product Sales Price Type. */
				product_sales_price_type_id?: string;
			}>;
		};
	};
	'stockMovementTypes.get': {
		/** The Catalog Item Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Catalog Item Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'stockMovementTypes.list': {
		/** Returns the given number of Stock Movement Types per request. */
		items_per_page?: number;
		/** Go to specific page of Stock Movement Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Catalog Item Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'stockMovements.create': {
		stock_movement: {
			/** The stock item of the stock movement */
			stock_item_id: string;
			/** The date the stock movement occurred */
			date: string;
			/** The quantity of the goods adjusted */
			quantity: number;
			/** The cost per unit of stock purchased */
			cost_price: number;
			/** The transaction details of the stock movement */
			details: string;
			/** The movement number of the stock movement */
			movement_number?: string;
			/** The reference of the stock movement */
			reference?: string;
		};
	};
	'stockMovements.delete': {
		/** The Stock Movement Key. */
		key: string;
	};
	'stockMovements.get': {
		/** The Stock Movement Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Stock Movement (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Returns the artefact_id and line_item_id associated with the stock_movement. The artefact could relate to an invoice or credit and needs to be used in conjunction with the reference. */
		show_artefact_id?: boolean;
	};
	'stockMovements.list': {
		/** Use this to filter by the details */
		search?: string;
		/** Use this to filter by stock_item_id */
		stock_item_id?: string;
		/** Use this to filter by Stock Movements dates */
		from_date?: string;
		/** Use this to filter by Stock Movements dates */
		to_date?: string;
		/** Use this to limit the response to Stock Movements changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the timestamp passed. */
		updated_or_created_since?: string;
		/** Use this to filter by Stock Movement type id */
		movement_type_id?: string;
		/** Set the value to true to return the artefact_id and line_item_id that created the stock_movement */
		show_artefact_id?: boolean;
		/** Returns the given number of Stock Movements per request. */
		items_per_page?: number;
		/** Go to specific page of Stock Movements */
		page?: number;
		/** Specify the attributes that you want to expose for the Stock Movements (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'stockMovements.update': {
		/** The Stock Movement Key. */
		key: string;
		stock_movement: {
			/** The stock item of the stock movement */
			stock_item_id?: string;
			/** The date the stock movement occurred */
			date?: string;
			/** The quantity of the goods adjusted */
			quantity?: number;
			/** The cost per unit of stock purchased */
			cost_price?: number;
			/** The transaction details of the stock movement */
			details?: string;
			/** The movement number of the stock movement */
			movement_number?: string;
			/** The reference of the stock movement */
			reference?: string;
		};
	};
	'taxDeterminations.list': {
		/** The artefact id */
		artefact_id?: string;
		/** The artefact line amount */
		artefact_line_amount?: number;
		/** The artefact line description */
		artefact_line_description?: string;
		/** The artefact line goods and service type */
		artefact_line_goods_services_type?: 'GOODS' | 'SERVICES';
		/** The artefact line id */
		artefact_line_id?: string;
		/** The artefact line includes tax */
		artefact_line_tax_included?: string;
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to return results on a specified date. */
		date?: string;
		/** Include destination vat */
		include_destination_vat?: boolean;
		/** Include line determination */
		include_line_determination?: boolean;
		/** Display recargo retailer rates */
		retailer_rates?: boolean;
		/** Tax rates with the intended usage */
		usage: 'sales' | 'purchases';
		/** Returns the given number of Tax Rates per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Rates */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Rates (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxOffices.get': {
		/** The Tax Office Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Tax Office (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxOffices.list': {
		/** Returns the given number of Tax Offices per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Offices */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Offices (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxProfiles.get': {
		/** The Tax Profile Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Tax Profile (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxProfiles.list': {
		/** Use this to limit the response to Tax Profiles changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Returns the given number of Tax Profiles per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Profiles */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Profiles (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxProfiles.update': {
		/** The Tax Profile Key. */
		key: string;
		tax_profile: {
			/** The ID of the Tax Type. */
			tax_type_id?: string;
			/** The tax number */
			tax_number?: string;
			/** The tax number suffix */
			tax_number_suffix?: string;
			/** Indicates whether tax is collected for this tax type */
			collect_tax?: boolean;
			/** The ID of the Tax Return Frequency. */
			tax_return_frequency_id?: string;
			address_region?: {
				/** The name of the address region */
				name?: string;
				/** The code of the address region */
				code?: string;
			};
		};
	};
	'taxRates.create': {
		tax_rate: {
			/** The name of the tax rate */
			name: string;
			/** The agency name (US Only) */
			agency?: string;
			/** Indicates whether the tax rate is visible in the application */
			is_visible?: boolean;
			component_tax_rate?: Array<{
				/** The name of the tax rate */
				name: string;
				/** The agency name (US Only) */
				agency?: string;
				/** The tax rate percentage */
				percentage?: number;
			}>;
		};
	};
	'taxRates.delete': {
		/** The Tax Rate key. */
		key: string;
	};
	'taxRates.get': {
		/** The Tax Rate Key. */
		key: string;
		/** Use this to show the tax rate percentage on the given date */
		date?: string;
		/** Specify the attributes that you want to expose for the Tax Rate (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxRates.list': {
		/** Use this to limit the response to Tax Rates changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** possible values are `sales` and `purchase` */
		usage?: string;
		/** Use this to filter by address region id */
		address_region_id?: string;
		/** Use this to return results on a specified date. */
		date?: string;
		/** Use this to include historical data in the response */
		include_historical_data?: boolean;
		/** Include vat destination tax rates */
		include_destination_vat_rates?: boolean;
		/** Use this to filter Tax Rates to CIS only records */
		cis_only?: boolean;
		/** Returns the given number of Tax Rates per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Rates */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Rates (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxRates.update': {
		/** The Tax Rate key. */
		key: string;
		tax_rate: {
			/** The name of the tax rate */
			name?: string;
			/** The date from which the tax rate applies */
			from_date?: string;
			/** The agency name (US Only) */
			agency?: string;
			/** The tax rate percentage */
			percentage?: number;
			/** Indicates whether the tax rate is visible in the application */
			is_visible?: boolean;
		};
	};
	'taxReturnFrequencies.get': {
		/** The Tax Return Frequency Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Tax Submission Frequency Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxReturnFrequencies.list': {
		/** Use this to filter Tax Submission Frequency Types by tax_type_id (Canada only) */
		tax_type_id?:
			| 'CA_GST_HST'
			| 'CA_PST_BC'
			| 'CA_PST_MB'
			| 'CA_QST'
			| 'CA_PST_SK';
		/** Returns the given number of Tax Submission Frequency Types per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Submission Frequency Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Submission Frequency Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxReturns.get': {
		/** The Tax Return Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Tax Return (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxReturns.list': {
		/** Use this to filter tax returns by the tax return period start date */
		from_period_start_date?: string;
		/** Use this to filter tax returns by the tax return period start date */
		to_period_start_date?: string;
		/** Use this to limit the response to Tax Returns changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Returns the given number of Tax Returns per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Returns */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Returns (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxReturns.requestObligationPeriods': {
		/** Require idempotency key to be passed in the request header. */
		idempotencyKey: string;
	};
	'taxSchemes.get': {
		/** The Tax Scheme Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Tax Scheme (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxSchemes.list': {
		/** Returns the given number of Tax Schemes per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Schemes */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Schemes (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxTypes.get': {
		/** The Tax Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Tax Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'taxTypes.list': {
		/** Returns the given number of Tax Types per request. */
		items_per_page?: number;
		/** Go to specific page of Tax Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Tax Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'transactionTypes.get': {
		/** The Transaction Type Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Transaction Type (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'transactionTypes.list': {
		/** Use this to filter the transaction types to a business's locale and service */
		valid_for_business?: boolean;
		/** Returns the given number of Transaction Types per request. */
		items_per_page?: number;
		/** Go to specific page of Transaction Types */
		page?: number;
		/** Specify the attributes that you want to expose for the Transaction Types (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'transactions.get': {
		/** The Transaction Key. */
		key: string;
		expand_origin?: boolean;
		/** Specify the attributes that you want to expose for the Transaction (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'transactions.list': {
		/** Use this to limit the response to Transactions changed since a given date (format: YYYY-MM-DDT(+|-)hh:mm) or date-time (format: YYYY-MM-DDThh:mm:ss(+|-)hh:mm). Inclusive of the passed timestamp. */
		updated_or_created_since?: string;
		/** Use this to filter by Transactions dates */
		from_date?: string;
		/** Use this to filter by Transactions dates */
		to_date?: string;
		/** Use this to filter Transactions by the date they were last updated */
		updated_from_date?: string;
		/** Use this to filter Transactions by the date they were last updated */
		updated_to_date?: string;
		/** Use this to filter Transactions by whether they have attachments or not */
		has_attachments?: boolean;
		/** Returns the given number of Transactions per request. */
		items_per_page?: number;
		/** Go to specific page of Transactions */
		page?: number;
		/** Specify the attributes that you want to expose for the Transactions (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Use this to filter by transaction type id */
		transaction_type_id?: string;
	};
	'trialBalance.get': {
		/** The first day in the date range to query the balance from. */
		from_date: string;
		/** The last day in the date range to query the balance from. */
		to_date: string;
	};
	'unallocatedArtefacts.get': {
		/** The Unallocated Artefact Key. */
		key: string;
		/** Specify the attributes that you want to expose for the Base Artefact (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
	};
	'unallocatedArtefacts.list': {
		/** Use this to filter by contact id */
		contact_id?: string;
		/** Use this to filter by the contact identifier. */
		search?: string;
		/** Specify the attributes that you want to expose for the Base Artefacts (expose all attributes with 'all'). These are in addition to the base attributes (name, path) */
		attributes?: string;
		/** Returns the given number of Base Artefacts per request. */
		items_per_page?: number;
		/** Go to specific page of Base Artefacts */
		page?: number;
	};
	'user.get': Record<string, never>;
	'user.update': {
		user?: {
			/** The first name of the user */
			first_name?: string;
			/** The last name of the user */
			last_name?: string;
			/** The initials of the use */
			initials?: string;
			/** The locale of the user */
			locale?:
				| 'en-GB'
				| 'en-IE'
				| 'en-US'
				| 'es-US'
				| 'en-CA'
				| 'fr-CA'
				| 'fr-FR'
				| 'de-DE'
				| 'es-ES';
		};
	};
};

export type SageAccountingOperationOutputs = {
	'addressRegions.get': SageAccountingJsonValue;
	'addressRegions.list': SageAccountingJsonValue;
	'addressTypes.get': SageAccountingJsonValue;
	'addressTypes.list': SageAccountingJsonValue;
	'addresses.create': SageAccountingAddress;
	'addresses.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'addresses.get': SageAccountingJsonValue;
	'addresses.list': SageAccountingJsonValue;
	'addresses.update': SageAccountingAddress;
	'analysisTypeCategories.create': SageAccountingAnalysisTypeCategory;
	'analysisTypeCategories.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'analysisTypeCategories.get': SageAccountingJsonValue;
	'analysisTypeCategories.list': SageAccountingJsonValue;
	'analysisTypeCategories.update': SageAccountingAnalysisTypeCategory;
	'analysisTypes.get': SageAccountingJsonValue;
	'analysisTypes.list': SageAccountingJsonValue;
	'analysisTypes.update': SageAccountingAnalysisType;
	'artefactStatuses.get': SageAccountingBase;
	'artefactStatuses.list': Array<SageAccountingBase>;
	'attachmentContextTypes.get': SageAccountingBase;
	'attachmentContextTypes.list': Array<SageAccountingBase>;
	'attachments.create': SageAccountingAttachment;
	'attachments.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.download': FileOutput;
	'attachments.get': SageAccountingAttachment;
	'attachments.list': Array<SageAccountingAttachment>;
	'attachments.update': SageAccountingAttachment;
	'bankAccountTypes.get': SageAccountingBase;
	'bankAccountTypes.list': Array<SageAccountingBase>;
	'bankAccounts.create': SageAccountingBankAccount;
	'bankAccounts.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'bankAccounts.get': SageAccountingBankAccount;
	'bankAccounts.getBankFeed': SageAccountingBase;
	'bankAccounts.list': Array<SageAccountingBankAccount>;
	'bankAccounts.update': SageAccountingBankAccount;
	'bankDeposits.create': SageAccountingBankDeposit;
	'bankDeposits.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'bankDeposits.get': SageAccountingBankDeposit;
	'bankDeposits.list': Array<SageAccountingBankDeposit>;
	'bankOpeningBalances.create': SageAccountingBankOpeningBalance;
	'bankOpeningBalances.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'bankOpeningBalances.get': SageAccountingBankOpeningBalance;
	'bankOpeningBalances.list': Array<SageAccountingBankOpeningBalance>;
	'bankOpeningBalances.update': SageAccountingBankOpeningBalance;
	'bankReconciliations.create': SageAccountingBankReconciliation;
	'bankReconciliations.get': SageAccountingBankReconciliation;
	'bankReconciliations.list': Array<SageAccountingBankReconciliation>;
	'bankReconciliations.update': SageAccountingBankReconciliation;
	'bankTransfers.create': SageAccountingBankTransfer;
	'bankTransfers.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'bankTransfers.get': SageAccountingBankTransfer;
	'bankTransfers.list': Array<SageAccountingBankTransfer>;
	'bankTransfers.update': SageAccountingBankTransfer;
	'businessActivityTypes.get': SageAccountingBusinessActivityType;
	'businessActivityTypes.list': Array<SageAccountingBusinessActivityType>;
	'businessExchangeRates.create': SageAccountingBusinessExchangeRate;
	'businessExchangeRates.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'businessExchangeRates.get': SageAccountingJsonValue;
	'businessExchangeRates.list': Array<SageAccountingBusinessExchangeRate>;
	'businessExchangeRates.update': SageAccountingBusinessExchangeRate;
	'businessSettings.get': SageAccountingJsonValue;
	'businessSettings.update': SageAccountingBusinessSettings;
	'businessTypes.get': SageAccountingJsonValue;
	'businessTypes.list': SageAccountingJsonValue;
	'businesses.get': SageAccountingBusiness;
	'businesses.list': SageAccountingJsonValue;
	'businesses.update': SageAccountingJsonValue;
	'catalogItemTypes.get': SageAccountingJsonValue;
	'catalogItemTypes.list': SageAccountingJsonValue;
	'cisSettings.list': SageAccountingCisSettings;
	'cisSettings.update': SageAccountingCisSettings;
	'coaAccounts.get': SageAccountingCoaAccount;
	'coaAccounts.list': Array<SageAccountingCoaAccount>;
	'coaTemplates.get': SageAccountingCoaTemplate;
	'coaTemplates.list': Array<SageAccountingCoaTemplate>;
	'contactAllocations.create': SageAccountingContactAllocation;
	'contactAllocations.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'contactAllocations.get': SageAccountingJsonValue;
	'contactAllocations.list': SageAccountingJsonValue;
	'contactAllocations.update': SageAccountingContactAllocation;
	'contactOpeningBalanceTypes.get': SageAccountingJsonValue;
	'contactOpeningBalanceTypes.list': SageAccountingJsonValue;
	'contactOpeningBalances.create': SageAccountingContactOpeningBalance;
	'contactOpeningBalances.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'contactOpeningBalances.get': SageAccountingJsonValue;
	'contactOpeningBalances.list': SageAccountingJsonValue;
	'contactOpeningBalances.update': SageAccountingContactOpeningBalance;
	'contactPayments.create': SageAccountingContactPayment;
	'contactPayments.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'contactPayments.get': SageAccountingJsonValue;
	'contactPayments.list': SageAccountingJsonValue;
	'contactPayments.update': SageAccountingContactPayment;
	'contactPersonTypes.get': SageAccountingJsonValue;
	'contactPersonTypes.list': SageAccountingJsonValue;
	'contactPersons.create': SageAccountingContactPerson;
	'contactPersons.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'contactPersons.get': SageAccountingJsonValue;
	'contactPersons.list': SageAccountingJsonValue;
	'contactPersons.update': SageAccountingContactPerson;
	'contactTypes.get': SageAccountingJsonValue;
	'contactTypes.list': SageAccountingJsonValue;
	'contacts.create': SageAccountingContact;
	'contacts.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': SageAccountingJsonValue;
	'contacts.list': SageAccountingJsonValue;
	'contacts.update': SageAccountingContact;
	'countries.get': SageAccountingJsonValue;
	'countries.list': SageAccountingJsonValue;
	'countriesOfRegistration.get': SageAccountingJsonValue;
	'countriesOfRegistration.list': SageAccountingJsonValue;
	'countryGroups.get': SageAccountingJsonValue;
	'countryGroups.list': SageAccountingJsonValue;
	'currencies.get': SageAccountingJsonValue;
	'currencies.list': SageAccountingJsonValue;
	'draftTaxReturns.create':
		| SageAccountingDraftTaxReturn
		| {
				/** SageAccounting accepted the call; it answered with no body. */ success: true;
		  };
	'draftTaxReturns.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'draftTaxReturns.get': SageAccountingDraftTaxReturn;
	'draftTaxReturns.list': Array<SageAccountingDraftTaxReturn>;
	'emailSettings.get': SageAccountingEmailSettings;
	'emailSettings.update': SageAccountingEmailSettings;
	'euGoodsServicesTypes.get': SageAccountingBase;
	'euGoodsServicesTypes.list': Array<SageAccountingBase>;
	'euSalesDescriptions.get': SageAccountingEuSalesDescription;
	'euSalesDescriptions.list': Array<SageAccountingEuSalesDescription>;
	'exchangeRates.get': SageAccountingJsonValue;
	'exchangeRates.list': SageAccountingJsonValue;
	'financialSettings.get': SageAccountingJsonValue;
	'financialSettings.update': SageAccountingFinancialSettings;
	'hostedArtefactPaymentSettings.create': SageAccountingHostedArtefactPaymentSetting;
	'hostedArtefactPaymentSettings.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'hostedArtefactPaymentSettings.get': SageAccountingHostedArtefactPaymentSetting;
	'hostedArtefactPaymentSettings.list': Array<SageAccountingHostedArtefactPaymentSetting>;
	'incomeTaxSettings.list': SageAccountingJsonValue;
	'invoiceSettings.get': SageAccountingJsonValue;
	'invoiceSettings.update': SageAccountingInvoiceSettings;
	'journalCodeTypes.get': SageAccountingJournalCodeType;
	'journalCodeTypes.list': Array<SageAccountingJournalCodeType>;
	'journalCodes.create': SageAccountingJournalCode;
	'journalCodes.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'journalCodes.get': SageAccountingJournalCode;
	'journalCodes.list': Array<SageAccountingJournalCode>;
	'journalCodes.update': SageAccountingJournalCode;
	'journals.create': SageAccountingJournal;
	'journals.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'journals.get': SageAccountingJournal;
	'journals.list': Array<SageAccountingJournal>;
	'journals.reissue': SageAccountingJournal;
	'ledgerAccountClassifications.get': SageAccountingBase;
	'ledgerAccountClassifications.list': Array<SageAccountingBase>;
	'ledgerAccountOpeningBalances.create': SageAccountingLedgerAccountOpeningBalance;
	'ledgerAccountOpeningBalances.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'ledgerAccountOpeningBalances.get': SageAccountingLedgerAccountOpeningBalance;
	'ledgerAccountOpeningBalances.list': Array<SageAccountingLedgerAccountOpeningBalance>;
	'ledgerAccountOpeningBalances.update': SageAccountingLedgerAccountOpeningBalance;
	'ledgerAccountTypes.get': SageAccountingBase;
	'ledgerAccountTypes.list': Array<SageAccountingBase>;
	'ledgerAccounts.create': SageAccountingLedgerAccount;
	'ledgerAccounts.get': SageAccountingLedgerAccount;
	'ledgerAccounts.list': Array<SageAccountingLedgerAccount>;
	'ledgerAccounts.update': SageAccountingLedgerAccount;
	'ledgerEntries.get': SageAccountingLedgerEntry;
	'ledgerEntries.list': Array<SageAccountingLedgerEntry>;
	'legalFormTypes.get': SageAccountingLegalFormType;
	'legalFormTypes.list': Array<SageAccountingLegalFormType>;
	'liveExchangeRates.get': SageAccountingJsonValue;
	'liveExchangeRates.list': SageAccountingJsonValue;
	'openingBalanceJournals.create': SageAccountingOpeningBalanceJournal;
	'openingBalanceJournals.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'openingBalanceJournals.get': SageAccountingOpeningBalanceJournal;
	'openingBalanceJournals.list': Array<SageAccountingOpeningBalanceJournal>;
	'otherPayments.create': SageAccountingOtherPayment;
	'otherPayments.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'otherPayments.get': SageAccountingJsonValue;
	'otherPayments.list': SageAccountingJsonValue;
	'otherPayments.update': SageAccountingOtherPayment;
	'paymentMethods.get': SageAccountingJsonValue;
	'paymentMethods.list': SageAccountingJsonValue;
	'productSalesPriceTypes.create': SageAccountingProductSalesPriceType;
	'productSalesPriceTypes.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'productSalesPriceTypes.get': SageAccountingJsonValue;
	'productSalesPriceTypes.list': SageAccountingJsonValue;
	'productSalesPriceTypes.update': SageAccountingProductSalesPriceType;
	'products.create': SageAccountingProduct;
	'products.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': SageAccountingJsonValue;
	'products.list': SageAccountingJsonValue;
	'products.update': SageAccountingProduct;
	'purchaseCreditNotes.create': SageAccountingPurchaseCreditNote;
	'purchaseCreditNotes.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseCreditNotes.get': SageAccountingJsonValue;
	'purchaseCreditNotes.list': SageAccountingJsonValue;
	'purchaseCreditNotes.release': SageAccountingPurchaseCreditNote;
	'purchaseCreditNotes.update': SageAccountingPurchaseCreditNote;
	'purchaseInvoices.create': SageAccountingPurchaseInvoice;
	'purchaseInvoices.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseInvoices.get': SageAccountingJsonValue;
	'purchaseInvoices.list': SageAccountingJsonValue;
	'purchaseInvoices.release': SageAccountingPurchaseInvoice;
	'purchaseInvoices.update': SageAccountingPurchaseInvoice;
	'purchaseQuickEntries.create': SageAccountingPurchaseQuickEntry;
	'purchaseQuickEntries.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseQuickEntries.get': SageAccountingJsonValue;
	'purchaseQuickEntries.list': SageAccountingJsonValue;
	'purchaseQuickEntries.update': SageAccountingPurchaseQuickEntry;
	'quickEntryTypes.get': SageAccountingBase;
	'quickEntryTypes.list': Array<SageAccountingBase>;
	'salesCreditNotes.create': SageAccountingSalesCreditNote;
	'salesCreditNotes.delete': SageAccountingSalesCreditNote;
	'salesCreditNotes.get': SageAccountingSalesCreditNote;
	'salesCreditNotes.list': Array<SageAccountingSalesCreditNote>;
	'salesCreditNotes.release': SageAccountingSalesCreditNote;
	'salesCreditNotes.update': SageAccountingSalesCreditNote;
	'salesEstimates.create': SageAccountingSalesEstimate;
	'salesEstimates.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'salesEstimates.get': SageAccountingSalesEstimate;
	'salesEstimates.list': Array<SageAccountingSalesEstimate>;
	'salesEstimates.update': SageAccountingSalesEstimate;
	'salesInvoices.create': SageAccountingSalesInvoice;
	'salesInvoices.delete': SageAccountingSalesInvoice;
	'salesInvoices.get': SageAccountingSalesInvoice;
	'salesInvoices.list': Array<SageAccountingSalesInvoice>;
	'salesInvoices.release': SageAccountingSalesInvoice;
	'salesInvoices.update': SageAccountingSalesInvoice;
	'salesQuickEntries.create': SageAccountingQuickEntry;
	'salesQuickEntries.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'salesQuickEntries.get': SageAccountingQuickEntry;
	'salesQuickEntries.list': Array<SageAccountingQuickEntry>;
	'salesQuickEntries.update': SageAccountingQuickEntry;
	'salesQuotes.create': SageAccountingSalesQuote;
	'salesQuotes.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'salesQuotes.get': SageAccountingSalesQuote;
	'salesQuotes.list': Array<SageAccountingSalesQuote>;
	'salesQuotes.update': SageAccountingSalesQuote;
	'serviceRateTypes.create': SageAccountingServiceRateType;
	'serviceRateTypes.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'serviceRateTypes.get': SageAccountingJsonValue;
	'serviceRateTypes.list': SageAccountingJsonValue;
	'serviceRateTypes.update': SageAccountingServiceRateType;
	'services.create': SageAccountingService;
	'services.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'services.get': SageAccountingJsonValue;
	'services.list': SageAccountingJsonValue;
	'services.update': SageAccountingService;
	'stockItems.create': SageAccountingStockItem;
	'stockItems.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'stockItems.get': SageAccountingJsonValue;
	'stockItems.list': SageAccountingJsonValue;
	'stockItems.update': SageAccountingStockItem;
	'stockMovementTypes.get': SageAccountingJsonValue;
	'stockMovementTypes.list': SageAccountingJsonValue;
	'stockMovements.create': SageAccountingStockMovement;
	'stockMovements.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'stockMovements.get': SageAccountingJsonValue;
	'stockMovements.list': SageAccountingJsonValue;
	'stockMovements.update': SageAccountingStockMovement;
	'taxDeterminations.list': Array<SageAccountingTaxRate>;
	'taxOffices.get': SageAccountingTaxOffice;
	'taxOffices.list': Array<SageAccountingTaxOffice>;
	'taxProfiles.get': SageAccountingTaxProfile;
	'taxProfiles.list': Array<SageAccountingTaxProfile>;
	'taxProfiles.update': SageAccountingTaxProfile;
	'taxRates.create': SageAccountingTaxRate;
	'taxRates.delete': {
		/** SageAccounting accepted the call; it answered with no body. */
		success: true;
	};
	'taxRates.get': SageAccountingTaxRate;
	'taxRates.list': Array<SageAccountingTaxRate>;
	'taxRates.update': SageAccountingTaxRate;
	'taxReturnFrequencies.get': SageAccountingBase;
	'taxReturnFrequencies.list': Array<SageAccountingBase>;
	'taxReturns.get': SageAccountingTaxReturn;
	'taxReturns.list': Array<SageAccountingTaxReturn>;
	'taxReturns.requestObligationPeriods':
		| SageAccountingMtdObligationPeriod
		| {
				/** SageAccounting accepted the call; it answered with no body. */ success: true;
		  };
	'taxSchemes.get': SageAccountingTaxScheme;
	'taxSchemes.list': Array<SageAccountingTaxScheme>;
	'taxTypes.get': SageAccountingTaxType;
	'taxTypes.list': Array<SageAccountingTaxType>;
	'transactionTypes.get': SageAccountingBase;
	'transactionTypes.list': Array<SageAccountingBase>;
	'transactions.get': SageAccountingTransaction;
	'transactions.list': Array<SageAccountingTransaction>;
	'trialBalance.get': SageAccountingJsonValue;
	'unallocatedArtefacts.get': SageAccountingJsonValue;
	'unallocatedArtefacts.list': SageAccountingJsonValue;
	'user.get': SageAccountingJsonValue;
	'user.update': SageAccountingUser;
};
