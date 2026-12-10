// Generated from Tipalti's OpenAPI spec (https://documentation.tipalti.com/llms.txt (Tipalti REST API v1 reference pages, 36 of 36 routes),
// fetched 2026-12-10); tipalti-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type TipaltiJsonValue =
	| null
	| boolean
	| number
	| string
	| TipaltiJsonValue[]
	| { [key: string]: TipaltiJsonValue | undefined };

export const TIPALTI_OPERATION_IDS = [
	'customFields.createValueOption',
	'customFields.get',
	'customFields.getValueOption',
	'customFields.list',
	'customFields.listValueOptions',
	'customFields.updateValueOption',
	'glAccounts.get',
	'glAccounts.list',
	'invoiceBatches.create',
	'invoiceBatches.get',
	'invoices.get',
	'invoices.getLine',
	'invoices.list',
	'invoices.listLines',
	'payees.create',
	'payees.createInvitation',
	'payees.get',
	'payees.getInvitation',
	'payees.list',
	'payees.update',
	'payees.updatePaymentMethod',
	'payerEntities.get',
	'payerEntities.list',
	'paymentBatches.create',
	'paymentBatches.get',
	'paymentBatches.listInstructions',
	'paymentTerms.create',
	'paymentTerms.get',
	'paymentTerms.list',
	'paymentTerms.update',
	'payments.get',
	'payments.list',
	'taxCodes.create',
	'taxCodes.get',
	'taxCodes.list',
	'taxCodes.update',
] as const;

export type TipaltiOperationId = (typeof TIPALTI_OPERATION_IDS)[number];

export type TipaltiACHPaymentMethodInfoInput = {
	/** The name as it appears on the payee's bank statement. */
	nameOnAccount: string;
	/** The payee's bank account number. */
	accountNumber: string;
	/** A 9-digit number used to identify the payee's bank. */
	routingCode: string;
	/** The name of the payee's bank. */
	bankName: string;
	/** The type of bank account the payment method links to. */
	accountType: TipaltiEPaymentMethodAccountTypeInput;
};

/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
export type TipaltiACHTypeInput = 'ACH';

export type TipaltiAmountDataInput = {
	/** The model's amount. */
	amount?: number;
	/** The amount's currency, as per <a href="https://en.wikipedia.org/wiki/ISO_4217 " target="_blank">ISO 4217</a> standard. */
	currency?: string | null;
};

export type TipaltiBatchHeaderBaseInput = {
	/** Request type. */
	operationType: TipaltiBatchOperationTypeInput;
};

export type TipaltiBatchOperationTypeInput = 'CREATE';

export type TipaltiCheckPaymentMethodInfoInput = {
	/** Name as it appears on the payee's bank statement. */
	nameOnCheck?: string | null;
	/** The payee's address. */
	address?: string | null;
	/** The payee's address additional information (apartment, entrance, suite etc.). */
	address2?: string | null;
	/** The payee's city. */
	city?: string | null;
	/** The payee's ZIP code. */
	zip?: string | null;
	/** The payee's state code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	stateCode?: string | null;
};

export type TipaltiCheckTypeInput = 'CHECK';

export type TipaltiContactInformationModelInput = {
	/** The payee's email. */
	email?: string | null;
	/** The payee's first name. If the `entityType` is **INDIVIDUAL**, this field is required. */
	firstName?: string | null;
	/** The payee's middle name. */
	middleName?: string | null;
	/** The payee's last name. If the `entityType` is **INDIVIDUAL**, this field is required. */
	lastName?: string | null;
	/** The payee's company name. If the `entityType` is **COMPANY**, this field is required. */
	companyName?: string | null;
	/** An alternate name for the payee, if applicable. */
	alias?: string | null;
	/** The payee's address. */
	address?: string | null;
	/** The payee's additional address information (apartment, entrance, suite, etc.). */
	address2?: string | null;
	/** The payee's city. */
	city?: string | null;
	/** The payee's zip/ postal code. */
	zip?: string | null;
	/** The payee's state/ province code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	stateProvinceCode?: string | null;
	/** The payee's country code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	beneficiaryCountryCode?: string | null;
	/** The code of the country where the payee chooses to receive the payment as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	paymentCountryCode?: string | null;
	/** The payee's phone number without the country dialing code. Country code must be added in the `phoneCountryCode` field and match the specified country's phone number format. */
	phone?: string | null;
	/** This is required when the phone number is provided. The payee's phone number country code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	phoneCountryCode?: string | null;
	/** The payee's country of birth code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	countryOfBirthCode?: string | null;
	/** The payee's date of birth as per <a href="https://en.wikipedia.org/wiki/ISO_8601#Dates " target="_blank">ISO 8601</a> format standard. */
	dateOfBirth?: string | null;
	/** The payee's preferred language for communications as per <a href="https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes " target="_blank">ISO 639-1</a>, <a href="https://en.wikipedia.org/wiki/List_of_ISO_639-2_codes " target="_blank">ISO 639-2</a>, and <a… */
	languageCode?: string | null;
};

export type TipaltiCustomFieldPaymentInputModelInput = {
	/** The unique identifier of the custom field. */
	customFieldId: string;
	/** The value of the custom field (for custom field type TEXT). */
	value: string;
};

export type TipaltiCustomFieldResourceValuesInputModelInput = {
	/** The unique identifier of the custom field. */
	customFieldId: string;
	/** The IDs of the values in the value option list (for custom field of type LIST). */
	valuesIds?: Array<string> | null;
	/** The value of the custom field (for custom field of type TEXT). */
	value?: string | null;
};

export type TipaltiECheckPaymentMethodInfoInput = {
	/** The name as it appears on the payee's bank statement. */
	nameOnAccount?: string | null;
	/** The payee's bank account number. */
	accountNumber?: string | null;
	/** The name of the payee's bank. */
	bankName?: string | null;
	/** The type of bank account the payment method links to. */
	accountType?: TipaltiEPaymentMethodAccountTypeInput | null;
	/** The code of the payee's bank. */
	bankCode?: string | null;
	/** The bank account IBAN code of the payee. */
	iban?: string | null;
	/** The bank SWIFT code of the payee. */
	swift?: string | null;
	/** The IFSC (Indian Financial System Code) of the payee's bank. */
	ifsc?: string | null;
	/** The bank branch code of the payee. */
	branchCode?: string | null;
	/** The bankgiro number (for Swedish accounts) of the payee's bank. */
	bankGiroNumber?: string | null;
	/** The address, city, province and zip code of the payee's bank. */
	bankAddress?: string | null;
};

/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
export type TipaltiECheckTypeInput = 'E_CHECK';

export type TipaltiInvoiceLineRequestInput = {
	/** A description of the expense in the line. */
	description?: string | null;
	/** The quantity of the good or service purchased. */
	quantity?: number | null;
	/** The price of a single unit of the good or service purchased. */
	unitPrice?: number | null;
	/** The net amount of the invoice line. If quantity and unitPrice are also provided for this line, net amount must equal quantity multiplied by unitPrice. */
	netAmount: number;
	/** The tax amount of the invoice line. If provided, taxAmount must equal the line's netAmount multiplied by the tax rate of the taxCodeId. */
	taxAmount?: number | null;
	/** The unique identifier of the tax code in Tipalti. If either taxAmount or Tax code has a value, the other field must also have a value. */
	taxCodeId?: string | null;
	/** The unique identifier of the expense account (a GL account of types such as "Expense account", "Asset account" etc.) associated with the invoice line. */
	expenseAccountId?: string | null;
	/** The custom fields that will be included in each of the invoice lines. */
	customFieldValues: Array<TipaltiCustomFieldResourceValuesInputModelInput>;
	/** An external identifier for the invoice line, used to correlate with external systems. If provided, must be unique within the invoice and all lines must have this field or none. */
	externalLineId?: string | null;
};

export type TipaltiInvoiceWithLinesRequestInput = {
	/** The unique identifier of a specific invoice in the batch. Used to identify the invoice's creation result in the response. */
	batchItemId: string;
	/** The Invoice's unique reference code provided by the payer. In some flows, the reference code may be generated by Tipalti. */
	refCode: string;
	/** The invoice number. Usually unique per payee, unless it's a duplicate invoice. */
	invoiceNumber?: string | null;
	/** The invoice subject. A short description displayed at the top of the generated invoice. */
	subject: string;
	/** The payee's VAT number. */
	payeeVatNumber?: string | null;
	/** The date the invoice was issued by the payer's system in UTC time, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO-8601</a> standard. */
	invoiceDate: string;
	/** The invoice's due date in UTC time, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO-8601</a> standard. */
	dueDate?: string | null;
	/** The invoice amount's currency, as per <a href="https://en.wikipedia.org/wiki/ISO_4217 " target="_blank">ISO 4217</a> standard. Only Currencies that Tipalti supports. */
	currency: string;
	/** The unique identifier of the payee in Tipalti. */
	payeeId: string;
	/** The invoice description. Can be used for internal notes. */
	description?: string | null;
	/** The unique identifier of the subsidiary associated with the invoice. */
	payerEntityId: string;
	/** The unique identifier of the AP account (a GL account of type "AP account") associated with the invoice. */
	apAccountId: string;
	/** The invoice <a href="https://documentation.tipalti.com/docs/income-types" target="_blank">income type</a>. Required for tax purposes when using Tipalti's tax withholding (US only). */
	incomeType?: 'Patents' | 'Film&TV' | 'Copyrights' | 'OtherIncome' | null;
	/** The custom fields used on the invoice. To learn which custom fields are mandatory on your invoices go to Tipalti Hub, Administration -> Bill settings -> Bill field settings. */
	customFieldValues: Array<TipaltiCustomFieldResourceValuesInputModelInput>;
	/** The lines that will appear on the bill. At least a single line is required. The request is limited to 100 lines per invoice. */
	lines: Array<TipaltiInvoiceLineRequestInput>;
};

export type TipaltiPayPalPaymentMethodInfoInput = {
	/** The email address linked to the payee's PAYPAL account. */
	email: string;
};

/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
export type TipaltiPayPalTypeInput = 'PAYPAL';

/** PublicAPI- payments batch request model */
export type TipaltiPaymentLineModelInput = {
	/** The unique identifier of the payee receiving the payment. */
	payeeId: string;
	/** The amount submitted for payment. */
	amountSubmitted: TipaltiAmountDataInput;
	/** The payment's unique reference code provided by the payer. */
	refCode: string;
	/** The date and time the payment is scheduled to be made, as per <a href="https://en.wikipedia.org/wiki/ISO_8601#Dates " target="_blank">ISO 8601</a> format standard including a trailing Z offset. If NULL is retrieved, the payment is due immediately. */
	scheduledDate?: string | null;
	scheduleType?: TipaltiEScheduleTypeInput | null;
	/** Indicates whether the payee can view the scheduled payment's information in the iFrame or Tipalti Hub. */
	isVisibleToPayeeWhenScheduled?: boolean | null;
	/** In a case where the payment exceeds or doesn't meet the threshold, indicates whether the system ignores the payment threshold and executes the payment. */
	isThresholdIgnored?: boolean | null;
	/** In a case where the payee is unpayable due to an incomplete tax form, indicates whether the system will process a payment with the max withholding applicable to the relevant tax form. */
	isMaxWithholdingApplied?: boolean | null;
	/** If TIN (Tax identification number) validation is enabled and this field is set to TRUE, the result of the TIN validation is ignored. */
	isTaxValidationIgnored?: boolean | null;
	/** The payment's e-wallet message attached to the payment by the payer. */
	eWalletMessage?: string | null;
	/** The payment's banking message attached to the payment by the payer. */
	bankingMessage?: string | null;
	/** If provided, it overrides the email subject line defined in the "Payment - Paid" email template, otherwise, the eWalletMessage is used. */
	emailMessage?: string | null;
	/** The income type per payment. This is required when there are multiple income types per payment. */
	incomeType?: string | null;
	/** The additional percentage to be withheld from payments. Use only if an additional withholding module, such as State Withholding is supported. */
	additionalWithholding?: number | null;
	/** Relevant for Royalties income type, indicates the percentage of the payment that is U.S.-sourced and upon which withholding application will apply. */
	usSource?: number | null;
	/** The unique identifier of the payer entity who's sending the payment. **Note:** for payer entities with tax flows, the paying entity is the default payer entity, and it can't be changed. */
	payingEntityId?: string | null;
	/** The payment's custom fields values. */
	customFieldValues?: Array<TipaltiCustomFieldPaymentInputModelInput> | null;
};

/** The type of payee. See <a href="/reference/entity-types " target="_blank">Entity types</a> for more information. */
export type TipaltiEInputPayeeEntityTypeInput = 'INDIVIDUAL' | 'COMPANY';

/** The type of bank account the payment method links to. */
export type TipaltiEPaymentMethodAccountTypeInput =
	| 'CHECKING'
	| 'SAVINGS'
	| 'INTERNAL_VALUE';

/** Indicates whether a payment is scheduled based on the payment departure date (submission) or the estimated payment arrival date to the payee (not including holidays). */
export type TipaltiEScheduleTypeInput = 'ARRIVAL' | 'DEPARTURE';

/** The payee's current status. See <a href="/reference/statuses#payees-statuses " target="_blank">Payee's status</a> for more information. */
export type TipaltiEUpdatePayeeStatusInput = 'ACTIVE' | 'BLOCKED' | 'SUSPENDED';

export type TipaltiACHPaymentMethodInfo = {
	/** The name as it appears on the payee's bank statement. */
	nameOnAccount?: string | null;
	/** The payee's bank account number. */
	accountNumber?: string | null;
	/** A 9-digit number used to identify the payee's bank. */
	routingCode?: string | null;
	/** The name of the payee's bank. */
	bankName?: string | null;
	/** The type of bank account the payment method links to. */
	accountType?: TipaltiEPaymentMethodAccountType | null;
};

export type TipaltiAlertApiModel = {
	/** The alert code. See <a href="/reference/payment-batch-business-logic-errors " target="_blank">Payment error codes</a> for more information. */
	code?: string | null;
	/** A short description of the alert. */
	message?: string | null;
	/** The type of payment alert.<li><b>ERROR</b> - There is an issue with the payment that prevents it from being processed.</li><li><b>WARNING</b> - There is an issue with the payment, but it will still be processed.</li> */
	type?: TipaltiEPaymentAlertType | null;
	/** URL referencing the documentation of the specified alert. */
	docUrl?: string | null;
};

export type TipaltiAmountData = {
	/** The model's amount. */
	amount?: number | null;
	/** The amount's currency, as per <a href="https://en.wikipedia.org/wiki/ISO_4217 " target="_blank">ISO 4217</a> standard. */
	currency?: string | null;
};

export type TipaltiApiError = {
	/** Error identifier of the response. See <a href="/reference/http-status-codes-1#api-error-object " target="_blank">APIError object</a> for more information. */
	code?: string | null;
	/** Informative error message explaining the nature of the error. */
	message?: string | null;
	/** Link to a general error page or a resource error page. */
	docUrl?: string | null;
	/** Indicates the name of the invalid parameter in the request. */
	parameter?: string | null;
};

export type TipaltiBasePayeePaymentMethodUpdateResponse = {
	/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
	paymentMethodType?: TipaltiEUpdatePaymentMethodType | null;
	/** The payee's selected payment currency, as per <a href="https://en.wikipedia.org/wiki/ISO_4217 " target="_blank">ISO 4217</a> standard. */
	currency?: string | null;
};

export type TipaltiBatchHeader = {
	/** Request type. */
	operationType?: TipaltiBatchOperationType | null;
	/** Unique identifier of the batch. */
	id?: string | null;
	/** Status of the batch. See <a href="../reference/statuses" target="_blank">batch statuses</a> for more information. */
	status?: TipaltiBatchStatus | null;
	/** Date and time the batch was created. */
	timeCreated?: string | null;
	/** Date and time the batch processing was completed. If the process is not yet completed, this field will be empty. */
	timeCompleted?: string | null;
	/** Number of items successfully processed. */
	successfulItemsCount?: number | null;
	/** Number of items that failed processing. */
	failedItemsCount?: number | null;
};

export type TipaltiBatchItem = {
	/** Item ID provided by the payer when creating the batch. */
	batchItemId?: string | null;
	/** ID for each item within the batch generated by Tipalti upon batch creation. */
	id?: string | null;
	/** Processing status of an item within the batch. */
	status?: TipaltiBatchItemStatus | null;
	/** List of errors when an item status is FAILED. */
	errors?: Array<TipaltiApiError> | null;
};

export type TipaltiBatchItemIBatchResourceApiPage = {
	/** Details of the batch. */
	batchHeader?: TipaltiBatchHeader | null;
	/** Total number of items in the request. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** List of items in the batch. */
	items?: Array<TipaltiBatchItem> | null;
	/** List of errors when the batch status is FAILED. */
	batchErrors?: Array<TipaltiApiError> | null;
};

export type TipaltiBatchItemStatus = string;

export type TipaltiBatchOperationType = string;

export type TipaltiBatchStatus = string;

export type TipaltiCheckPaymentMethodInfo = {
	/** Name as it appears on the payee's bank statement. */
	nameOnCheck?: string | null;
	/** The payee's address. */
	address?: string | null;
	/** The payee's address additional information (apartment, entrance, suite etc.). */
	address2?: string | null;
	/** The payee's city. */
	city?: string | null;
	/** The payee's ZIP code. */
	zip?: string | null;
	/** The payee's state code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	stateCode?: string | null;
};

export type TipaltiContactInformationModel = {
	/** The payee's email. */
	email?: string | null;
	/** The payee's first name. If the `entityType` is **INDIVIDUAL**, this field is required. */
	firstName?: string | null;
	/** The payee's middle name. */
	middleName?: string | null;
	/** The payee's last name. If the `entityType` is **INDIVIDUAL**, this field is required. */
	lastName?: string | null;
	/** The payee's company name. If the `entityType` is **COMPANY**, this field is required. */
	companyName?: string | null;
	/** An alternate name for the payee, if applicable. */
	alias?: string | null;
	/** The payee's address. */
	address?: string | null;
	/** The payee's additional address information (apartment, entrance, suite, etc.). */
	address2?: string | null;
	/** The payee's city. */
	city?: string | null;
	/** The payee's zip/ postal code. */
	zip?: string | null;
	/** The payee's state/ province code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	stateProvinceCode?: string | null;
	/** The payee's country code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	beneficiaryCountryCode?: string | null;
	/** The code of the country where the payee chooses to receive the payment as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	paymentCountryCode?: string | null;
	/** The payee's phone number without the country dialing code. Country code must be added in the `phoneCountryCode` field and match the specified country's phone number format. */
	phone?: string | null;
	/** This is required when the phone number is provided. The payee's phone number country code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	phoneCountryCode?: string | null;
	/** The payee's country of birth code as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	countryOfBirthCode?: string | null;
	/** The payee's date of birth as per <a href="https://en.wikipedia.org/wiki/ISO_8601#Dates " target="_blank">ISO 8601</a> format standard. */
	dateOfBirth?: string | null;
	/** The payee's preferred language for communications as per <a href="https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes " target="_blank">ISO 639-1</a>, <a href="https://en.wikipedia.org/wiki/List_of_ISO_639-2_codes " target="_blank">ISO 639-2</a>, and <a… */
	languageCode?: string | null;
};

/** PublicAPI response for payments list creation request */
export type TipaltiCreateBatchPaymentsResponse = {
	/** The unique identifier of the payment batch in Tipalti. This ID is used in the Get payment batch summary to track the batch. */
	id?: string | null;
};

export type TipaltiCustomFieldAttribute = {
	/** The attribute's name. */
	name?: TipaltiECustomFieldAttributeType | null;
	/** The attribute's value. */
	value?: string | null;
};

export type TipaltiCustomFieldModel = {
	/** The unique identifier of the custom field in Tipalti. */
	id?: string | null;
	/** The unique identifier of the custom field as generated outside of Tipalti. */
	externalId?: string | null;
	/** The name of the custom field as displayed in Tipalti. */
	name?: string | null;
	/** The description of the custom field. */
	description?: string | null;
	/** The resources that the custom field belongs to. For more information see <a href="/reference/custom-fields " target="_blank">Custom fields</a>. */
	resources?: Array<TipaltiECustomFieldResource> | null;
	/** The custom field's value type. For more information see <a href="/docs/custom-fields " target="_blank">Custom fields</a>. */
	valueType?: TipaltiECustomFieldValueType | null;
	/** Indicates if the custom field is active. For more information see <a href="/reference/custom-fields " target="_blank">Custom fields</a>. */
	isActive?: boolean | null;
	/** Attributes that are relevant for a specific domain. For more information see <a href="/reference/custom-fields " target="_blank">Custom fields</a>. */
	attributes?: Array<TipaltiCustomFieldAttribute> | null;
};

export type TipaltiCustomFieldModelResourceApiPage = {
	/** The total number of custom fields that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of custom fields. */
	items?: Array<TipaltiCustomFieldModel> | null;
};

export type TipaltiCustomFieldPaymentValuesModel = {
	/** The unique identifier of the custom field. */
	customFieldId?: string | null;
	/** The value of the custom field (for custom field of type TEXT). */
	value?: string | null;
};

export type TipaltiCustomFieldResourceValuesModel = {
	/** The unique identifier of the custom field. */
	customFieldId?: string | null;
	/** The type of the custom field. */
	valueType?: TipaltiECustomFieldValueType | null;
	/** The IDs of the values in the value option list (for custom field of type LIST). */
	valuesIds?: Array<string> | null;
	/** The value of the custom field (for custom field of type TEXT). */
	value?: string | null;
};

export type TipaltiCustomFieldValueOptionModel = {
	/** The unique identifier of the custom field value option in Tipalti. */
	id?: string | null;
	/** The unique identifier of the custom field value option as generated outside of Tipalti. */
	externalId?: string | null;
	/** Indicates if the custom field value option is active. */
	isActive?: boolean | null;
	/** The IDs of the payer entities to which the custom field value option belongs. If the array is empty, it indicates that the value option is relevant to all payer entities. */
	payerEntityIds?: Array<string> | null;
	/** The value of the custom field value option. */
	value?: string | null;
};

export type TipaltiCustomFieldValueOptionModelResourceApiPage = {
	/** The total number of custom field value options that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of custom field value options. */
	items?: Array<TipaltiCustomFieldValueOptionModel> | null;
};

export type TipaltiECheckPaymentMethodInfo = {
	/** The name as it appears on the payee's bank statement. */
	nameOnAccount?: string | null;
	/** The payee's bank account number. */
	accountNumber?: string | null;
	/** The name of the payee's bank. */
	bankName?: string | null;
	/** The type of bank account the payment method links to. */
	accountType?: TipaltiEPaymentMethodAccountType | null;
	/** The code of the payee's bank. */
	bankCode?: string | null;
	/** The bank account IBAN code of the payee. */
	iban?: string | null;
	/** The bank SWIFT code of the payee. */
	swift?: string | null;
	/** The IFSC (Indian Financial System Code) of the payee's bank. */
	ifsc?: string | null;
	/** The bank branch code of the payee. */
	branchCode?: string | null;
	/** The bankgiro number (for Swedish accounts) of the payee's bank. */
	bankGiroNumber?: string | null;
	/** The address, city, province and zip code of the payee's bank. */
	bankAddress?: string | null;
};

export type TipaltiExchangeRateData = {
	/** The exchange rate's type.<li><b>SUBMITTED_CURRENCY_TO_PAYEE_CURRENCY</b> - The rate for converting the payment currency to the currency requested by the payee.</li><li><b>SUBMITTED_CURRENCY_TO_PAYER_ACCOUNT_CURRENCY</b> - The rate for converting the payment currency to the currency defined in… */
	type?: TipaltiEExchangeRateType | null;
	/** The exchange rate's value. */
	value?: number | null;
};

export type TipaltiFeeData = {
	/** The type of fee applied to the payment.<li><b>FX</b> - The fee applied for a currency conversion.</li><li><b>TRANSACTION</b> - The transaction fee.</li><li><b>PROVIDER</b> - The payment provider's processing fee.</li><li><b>LIFTING</b> - The transaction fee applied to the recipient by the… */
	type?: TipaltiEFeeType | null;
	/** The type of entity being charged with the related fee. */
	entityType?: TipaltiEEntityType | null;
	/** The fee amount. */
	amount?: TipaltiAmountData | null;
};

export type TipaltiFundsProviderSummaryApiData = {
	/** The name of the provider for this account, e.g., Wells Fargo, Paypal, or Tipalti for virtual accounts. */
	provider?: string | null;
	/** The total amount of payments submitted in the batch. */
	totalAmount?: Array<TipaltiAmountData> | null;
	/** The amount of all unscheduled payments. */
	immediateAmount?: Array<TipaltiAmountData> | null;
	/** The fee paid to Tipalti by the payer. This fee is applied on unscheduled payments only. */
	payerFees?: Array<TipaltiAmountData> | null;
	/** The amount for the scheduled payments in the payment instructions that don't have errors. */
	scheduledAmount?: Array<TipaltiAmountData> | null;
	/** The amount withheld from the payment (in the payment currency). */
	withholding?: Array<TipaltiAmountData> | null;
	/** The additional amount withheld from the payment as defined by the payer (in the payment currency). */
	additionalWithholding?: Array<TipaltiAmountData> | null;
	/** Additional fees that may be required by the provider for non-scheduled payments. */
	estimatedProviderFees?: Array<TipaltiAmountData> | null;
	/** The amount of funds required for the payment of the current batch. */
	fundsRequired?: Array<TipaltiAmountData> | null;
	/** Total amount of payments previously submitted for payment and not yet paid. */
	outstandingPaymentsAmount?: TipaltiAmountData | null;
	/** The total payable amount in payment instructions minus any withholding and additional withholding. */
	paymentAmount?: TipaltiAmountData | null;
};

export type TipaltiGlAccountResponse = {
	/** The unique identifier of the GL account in Tipalti. */
	id?: string | null;
	/** The unique identifier of the GL account in the ERP. */
	externalId?: string | null;
	/** The GL account's name. */
	name?: string | null;
	/** The GL account's number. */
	number?: string | null;
	/** A short description of the GL account. */
	description?: string | null;
	/** The GL account's selected payment currency, as per ISO 4217 standard. */
	currency?: string | null;
	/** Indicates if the GL account is closed. Closed accounts are not deleted from the system and can be displayed in certain searches. These accounts are uneditable. */
	isClosed?: boolean | null;
	/** The type of income for 1099 filling purposes, according to the box numbers of the Federal tax authorities. */
	report1099Type?: TipaltiEGlAccount1099Type | null;
	/** The GL account's category. */
	category?: TipaltiEGlAccountCategory | null;
	/** The GL account's type received from the ERP. */
	erpAccountType?: string | null;
	/** The payer entities assigned to the GL account. If the array is empty, it indicates that the GL account is relevant to all payer entities. */
	payerEntityIds?: Array<string> | null;
};

export type TipaltiGlAccountResponseResourceApiPage = {
	/** The total number of GL accounts that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of GL accounts. */
	items?: Array<TipaltiGlAccountResponse> | null;
};

export type TipaltiInvoiceLineResponse = {
	/** The unique identifier of the invoice line in Tipalti. */
	id?: string | null;
	/** A description of the expense in the line. */
	description?: string | null;
	/** The quantity of the good or service purchased. */
	quantity?: number | null;
	/** The price of a single unit of the good or service purchased. */
	unitPrice?: number | null;
	/** The net amount of the invoice line. If quantity and unitPrice are also provided for this line, net amount must equal quantity multiplied by unitPrice. */
	netAmount?: number | null;
	/** The tax amount of the invoice line. If provided, taxAmount must equal the line's netAmount multiplied by the tax rate of the taxCodeId. */
	taxAmount?: number | null;
	/** The total amount (net + tax) of the invoice line. */
	totalAmount?: number | null;
	/** The unique identifier of the tax code in Tipalti. If either taxAmount or Tax code has a value, the other field must also have a value. */
	taxCodeId?: string | null;
	/** The unique identifier of the expense account (a GL account of types such as "Expense account", "Asset account" etc.) associated with the invoice line. */
	expenseAccountId?: string | null;
	/** The custom fields that will be included in each of the invoice lines. */
	customFieldValues?: Array<TipaltiCustomFieldResourceValuesModel> | null;
};

export type TipaltiInvoiceLineResponseResourceApiPage = {
	/** The total number of invoice lines that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of invoice lines. */
	items?: Array<TipaltiInvoiceLineResponse> | null;
};

export type TipaltiInvoiceLinkModel = {
	/** The relation type of the linked resource. Either "payment" (a related payment) or "vendor-credit" (a related vendor credit). */
	rel?: string | null;
	/** The relative URL of the related resource. */
	href?: string | null;
};

export type TipaltiInvoiceResponse = {
	/** The unique identifier of the invoice in Tipalti. */
	id?: string | null;
	/** The invoice number. Usually unique per payee, unless it's a duplicate invoice. */
	invoiceNumber?: string | null;
	/** The invoice subject. A short description displayed at the top of the generated invoice. */
	subject?: string | null;
	/** The payee's VAT number. */
	payeeVatNumber?: string | null;
	/** The date the invoice was issued by the payer's system in UTC time, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO-8601</a> standard. */
	invoiceDate?: string | null;
	/** The invoice's due date in UTC time, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO-8601</a> standard. */
	dueDate?: string | null;
	/** The total net amount as presented on the invoice. The currency must be the same in all invoice amounts. */
	netAmount?: TipaltiAmountData | null;
	/** The total tax amount as presented on the invoice. The currency must be the same in all invoice amounts. */
	taxAmount?: TipaltiAmountData | null;
	/** The total invoice amount. Equal to the sum of net and tax amounts. The currency must be the same in all invoice amounts. */
	totalAmount?: TipaltiAmountData | null;
	/** The total amount paid on the invoice to date. The currency must be the same in all invoice amounts. */
	paidAmount?: TipaltiAmountData | null;
	/** The remaining amount of the invoice still outstanding. The currency must be the same in all invoice amounts. */
	unpaidAmount?: TipaltiAmountData | null;
	/** The unique identifier of the payee in Tipalti. */
	payeeId?: string | null;
	/** The invoice's creation date, automatically generated by Tipalti in UTC time, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO-8601</a> standard. */
	creationDate?: string | null;
	/** The invoice's last updated date, not including custom fields updates. Automatically generated by Tipalti in UTC time, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO-8601</a> standard. */
	updatedDate?: string | null;
	/** The invoice description. Can be used for internal notes. */
	description?: string | null;
	/** The invoice's unique reference code generated by Tipalti. */
	refCode?: string | null;
	/** The invoice's current processing status. */
	status?: TipaltiEInvoiceStatus | null;
	/** The unique identifier of the subsidiary associated with the invoice. */
	payerEntityId?: string | null;
	/** The unique identifier of the AP account (a GL account of type "AP account") associated with the invoice. */
	apAccountId?: string | null;
	/** The invoice <a href="https://documentation.tipalti.com/docs/income-types" target="_blank">income type</a>. Required for tax purposes when using Tipalti's tax withholding (US only). */
	incomeType?: string | null;
	/** The custom fields used on the invoice. To learn which custom fields are mandatory on your invoices go to Tipalti Hub, Administration -> Bill settings -> Bill field settings. */
	customFieldValues?: Array<TipaltiCustomFieldResourceValuesModel> | null;
	/** The invoice lines. Invoices may have up to 100 lines. */
	lines?: Array<TipaltiInvoiceLineResponse> | null;
	/** Related resource links for the invoice. Contains a "payment" entry per associated payment and a "vendor-credit" entry per associated vendor credit. Empty when there are no related resources. */
	links?: Array<TipaltiInvoiceLinkModel> | null;
};

export type TipaltiInvoiceResponseResourceApiPage = {
	/** The total number of invoices that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of invoices. */
	items?: Array<TipaltiInvoiceResponse> | null;
};

/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
export type TipaltiPageApiInfo = {
	/** Indicates whether there is another page or not. */
	hasNextPage?: boolean | null;
	/** Page cursor to use on the next API request call to retrieve next items. */
	nextPageCursor?: string | null;
};

export type TipaltiPayPalPaymentMethodInfo = {
	/** The email address linked to the payee's PAYPAL account. */
	email?: string | null;
};

export type TipaltiPayeeACHUpdateResponse =
	TipaltiBasePayeePaymentMethodUpdateResponse & {
		/** The information required to make payments via the payee's selected payment method. */
		paymentMethodInformation?: TipaltiACHPaymentMethodInfo | null;
	};

export type TipaltiPayeeCheckUpdateResponse =
	TipaltiBasePayeePaymentMethodUpdateResponse & {
		/** The information required to make payments via the payee's selected payment method. */
		paymentMethodInformation?: TipaltiCheckPaymentMethodInfo | null;
	};

export type TipaltiPayeeECheckUpdateResponse =
	TipaltiBasePayeePaymentMethodUpdateResponse & {
		/** The information required to make payments via the payee's selected payment method. */
		paymentMethodInformation?: TipaltiECheckPaymentMethodInfo | null;
	};

/** The payee resource's schema */
export type TipaltiPayeeModel = {
	/** The unique identifier of the payee in Tipalti. */
	id?: string | null;
	/** The payee's unique reference code provided by the payer. Across Tipalti system, refCode may be also referred to as IDAP or Payee ID. */
	refCode?: string | null;
	/** The unique identifier of the payer entity assigned to the payee. This ID is provided by the payer. */
	preferredPayerEntityId?: string | null;
	status?: TipaltiEPayeeStatus | null;
	/** The timestamp of the payee's latest status change in UTC time zone, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO 8601</a> standard. */
	statusChangeDateTimeUTC?: string | null;
	/** The reason for the payee's status (blocked, suspended or closed). Tipalti can set the reasons automatically, or you can set them yourself. */
	statusReason?: string | null;
	entityType?: TipaltiEPayeeEntityType | null;
	/** Indicates whether this payee account is closed. Closed accounts are not deleted from the system and can be displayed in certain searches. These accounts are uneditable. */
	isAccountClosed?: boolean | null;
	/** Indicates if the payee is currently payable. If false, check the unpayableReasons for details */
	isPayable?: boolean | null;
	/** The reasons why the payee can't be paid (isPayable property is set to false). View <a href="/reference/statuses#payee-unpayable-status-reason" target="_blank">reasons</a>. */
	unpayableReasons?: Array<string> | null;
	/** The timestamp of the payee's latest change in UTC time zone, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO 8601</a> standard. */
	lastChangeDateTimeUTC?: string | null;
	/** The unique identifier of the payee's AP account (a GL account of type <code>AP account</code>). */
	apAccountId?: string | null;
	/** The unique identifier of the payee's payment term. */
	paymentTermId?: string | null;
	/** The payee's contact information. */
	contactInformation?: TipaltiContactInformationModel | null;
	/** The payee's payment method information. */
	paymentMethod?: TipaltiPaymentMethodModel | null;
	/** The payee's custom fields values. */
	customFieldValues?: Array<TipaltiCustomFieldResourceValuesModel> | null;
};

export type TipaltiPayeeModelResourceApiPage = {
	/** The total number of payees that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of payees. */
	items?: Array<TipaltiPayeeModel> | null;
};

export type TipaltiPayeePayPalUpdateResponse =
	TipaltiBasePayeePaymentMethodUpdateResponse & {
		/** The information required to make payments via the payee's selected payment method. */
		paymentMethodInformation?: TipaltiPayPalPaymentMethodInfo | null;
	};

/** The Payer Entity resource's schema */
export type TipaltiPayerEntityModel = {
	/** The unique identifier of the payer entity in Tipalti. */
	id?: string | null;
	/** The name of the payer entity. */
	entityName?: string | null;
	/** The legal name of the payer entity, as officially registered. */
	legalName?: string | null;
	/** Indicates whether the payer entity is the default entity of the payer. */
	isDefault?: boolean | null;
	/** The name of the payer entity displayed to the payee. */
	brandName?: string | null;
	/** The ID of the payer entity in the payer's ERP. */
	externalId?: string | null;
	/** The <a href="/docs/income-types " target="_blank">income types</a> associated with the payer entity. Only applicable to payer entities collecting W8 tax forms. If null, indicates that the payer entity has no income type associated with it. */
	incomeTypes?: Array<string> | null;
};

export type TipaltiPayerEntityModelResourceApiPage = {
	/** The total number of payer entities that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of payer entities. */
	items?: Array<TipaltiPayerEntityModel> | null;
};

export type TipaltiPaymentInstructionResponse = {
	/** The unique identifier of the payment batch in Tipalti. If you're looking to get the payment ID, use the <a href="/reference/get_api-v1-payments ">Get List of Payments</a> endpoint. */
	id?: string | null;
	/** The reference code of the payment sent by the payer. */
	refCode?: string | null;
	/** The unique identifier of the payee receiving the payment */
	payeeId?: string | null;
	/** The amount submitted for payment. */
	amountSubmitted?: TipaltiAmountData | null;
	/** The date and time the payment is scheduled to be made, as per <a href="https://en.wikipedia.org/wiki/ISO_8601#Dates " target="_blank">ISO 8601</a> format standard. */
	scheduledDate?: string | null;
	/** Status of the uploaded instruction. See <a href="/reference/statuses#payment-batch-upload-statuses " target="_blank">Payment batch's instruction status</a> for more information. */
	instructionStatus?: TipaltiEInstructionStatus | null;
	alerts?: Array<TipaltiAlertApiModel> | null;
};

export type TipaltiPaymentInstructionResponseResourceApiPage = {
	/** The total number of payment instructions that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of payment instructions. */
	items?: Array<TipaltiPaymentInstructionResponse> | null;
};

/** The payee's payment method */
export type TipaltiPaymentMethodModel = {
	/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
	paymentMethodType?: TipaltiEPaymentMethodType | null;
	/** The payee's selected payment currency, as per <a href="https://en.wikipedia.org/wiki/ISO_4217 " target="_blank">ISO 4217</a> standard. */
	currency?: string | null;
	/** The information required to make payments via the payee's selected payment method. */
	paymentMethodInformation?: TipaltiJsonValue | null;
};

export type TipaltiPaymentModel = {
	/** The unique identifier of the payment in Tipalti. */
	id?: string | null;
	/** The payment batch's unique identifier generated by Tipalti. */
	batchId?: string | null;
	/** The unique identifier of the payee receiving the payment. */
	payeeId?: string | null;
	/** The unique identifier of the payer entity sending the payment. */
	payerEntityId?: string | null;
	/** The payment's unique reference code provided by the payer. */
	refCode?: string | null;
	/** The reference code of the payment as defined by the provider. */
	providerTransactionRefCode?: string | null;
	/** The payment's e-wallet message attached to the payment by the payer. */
	eWalletMessage?: string | null;
	/** The payment's banking message attached to the payment by the payer. */
	bankingMessage?: string | null;
	/** The email subject of the message attached to the payment by the payer. */
	emailSubject?: string | null;
	/** The date and time the payment was submitted to Tipalti, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO 8601</a> standard. */
	submissionDate?: string | null;
	/** The date and time the payment is scheduled to be made, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO 8601</a> standard. */
	scheduledDate?: string | null;
	/** The provider's estimated date and time that the payment will reach the payee, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO 8601</a> standard. */
	valueDate?: string | null;
	/** The date and time the payment is finalized according to the provider, as per <a href="https://en.wikipedia.org/wiki/ISO_8601 " target="_blank">ISO 8601</a> standard including a trailing Z offset. */
	transactionCompletionDate?: string | null;
	/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
	paymentMethod?: TipaltiEPaymentMethod | null;
	/** The payment's current status. See <a href="/reference/statuses#payment-statuses " target="_blank">Payment's status</a> for more information. */
	status?: TipaltiEPaymentStatus | null;
	detailedStatus?: TipaltiEPaymentStatus | null;
	/** The amount paid to the payee in the payment currency. */
	payeePaidAmount?: TipaltiAmountData | null;
	/** The total amount deducted, by Tipalti, from the payer account. */
	payerWithdrawAmount?: TipaltiAmountData | null;
	/** The amount submitted for payment. */
	amountSubmitted?: TipaltiAmountData | null;
	/** The amount (in the payer's account currency) paid to the payee. This amount includes foreign exchange fees if applicable. */
	payeeReceivedAmountInPayerAccountCurrency?: TipaltiAmountData | null;
	/** An array of all the payment's fee information. */
	fees?: Array<TipaltiFeeData> | null;
	/** An array of all the payment's exchange rate information. */
	exchangeRates?: Array<TipaltiExchangeRateData> | null;
	/** The payment's tax information. */
	tax?: TipaltiTaxData | null;
	/** The payment's custom fields values. */
	customFieldValues?: Array<TipaltiCustomFieldPaymentValuesModel> | null;
};

export type TipaltiPaymentModelResourceApiPage = {
	/** The total number of payments that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of payments. */
	items?: Array<TipaltiPaymentModel> | null;
};

export type TipaltiPaymentTermResponse = {
	/** The unique identifier of the payment term in Tipalti. */
	id?: string | null;
	/** The unique external ID of the payment terms from the ERP. If no ERP integration exists, this is a GUID. */
	externalId?: string | null;
	/** The name of the payment term. */
	name?: string | null;
	/** The number of business days added to the invoice date to determine the payment due date. */
	days?: number | null;
	/** This indicates if this is the default payment term. If isDefault=true, it's set as your default payment term. If isDefault=false, it's not a default payment term. */
	isDefault?: boolean | null;
};

export type TipaltiPaymentTermResponseResourceApiPage = {
	/** The total number of payment terms that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of payment terms. */
	items?: Array<TipaltiPaymentTermResponse> | null;
};

/** PublicAPI response for getting batch payments summary */
export type TipaltiPaymentsBatchSummaryModel = {
	/** The unique identifier of the payment batch in Tipalti. */
	id?: string | null;
	/** Indicates the upload status of the batch. For more information see <a href="/reference/statuses#payment-batch-upload-statuses " target="_blank">Payment batch upload status</a>. */
	status?: TipaltiEPaymentUploadStatus | null;
	/** The name of the batch displayed for the payer. */
	name?: string | null;
	/** The date and time the batch was submitted to Tipalti, as per <a href="https://en.wikipedia.org/wiki/ISO_8601#Dates " target="_blank">ISO 8601</a> format standard. */
	submissionDateTime?: string | null;
	/** Indicates whether the batch can be submitted to Tipalti systems. */
	isValidForSubmission?: boolean | null;
	/** A summary of the payments per payer's funding account. */
	fundsProvidersSummary?: Array<TipaltiFundsProviderSummaryApiData> | null;
	/** A percentage added on top of the exchange rate when the actual exchange rate used by the bank is higher than the actual rate charged. */
	exchangeRateCautionBufferPercentage?: number | null;
	/** The error message displayed to the payer when the payment batch upload status is **FAILURE**. */
	paymentsBatchErrors?: Array<TipaltiApiError> | null;
};

export type TipaltiSupplierPortalInvitationResponse = {
	/** The unique identifier of the payee in Tipalti. */
	payeeId?: string | null;
	/** The timestamp of the invite request. */
	sentTime?: string | null;
	/** The invitation current status. See <a href="/reference/statuses#supplier-hub-invitation-status " target="_blank">Supplier Hub invitation status</a> for more information. */
	status?: TipaltiESupplierPortalInvitationStatus | null;
};

export type TipaltiTaxCodeResponse = {
	/** The unique identifier of the tax code in Tipalti. */
	id?: string | null;
	/** The unique identifier of the tax code in the ERP. */
	externalId?: string | null;
	/** The tax code's name. */
	name?: string | null;
	/** The tax code's rate. */
	rate?: number | null;
	/** Indicates if the tax code is active. Inactive tax codes are not deleted from the system and can be displayed in certain searches. */
	isActive?: boolean | null;
	/** The payer entities assigned to the tax code. If the array is empty, it indicates the tax code is relevant to all payer entities. */
	payerEntityIds?: Array<string> | null;
};

export type TipaltiTaxCodeResponseResourceApiPage = {
	/** The total number of tax codes that matched the query. */
	totalCount?: number | null;
	/** The pagination details. It indicates whether there is a next page and the page cursor location. See <a href="/reference/pagination-1 " target="_blank">Pagination</a> for more information. */
	pageInfo?: TipaltiPageApiInfo | null;
	/** A list of tax codes. */
	items?: Array<TipaltiTaxCodeResponse> | null;
};

export type TipaltiTaxData = {
	/** Indicates the tax jurisdiction. For EU/ UK region, tax info is currently not available. */
	region?: TipaltiERegion | null;
	/** US tax details. */
	usTaxInfo?: TipaltiUSTaxData | null;
};

export type TipaltiUSTaxData = {
	/** The amount withheld from the payment (in the payment currency). */
	withholdingAmount?: TipaltiAmountData | null;
	/** The withholding rate percentage. Format example: 0.578 (means 57.8%). */
	taxWithholdingRate?: number | null;
	/** The treaty country code entered on the payee tax form, as per <a href="https://en.wikipedia.org/wiki/ISO_3166-2 " target="_blank">ISO 3166-2</a> standard. */
	treatyCountryCode?: string | null;
	/** The income short name associated with the <a href="/docs/income-types " target="_blank">income type</a>. */
	incomeTypes?: Array<string> | null;
};

/** The attribute's name. */
export type TipaltiECustomFieldAttributeType = string;

export type TipaltiECustomFieldResource = string;

/** The custom field's value type. For more information see <a href="/docs/custom-fields " target="_blank">Custom fields</a>. */
export type TipaltiECustomFieldValueType = string;

/** The type of entity being charged with the related fee. */
export type TipaltiEEntityType = string;

/** The exchange rate's type.<li><b>SUBMITTED_CURRENCY_TO_PAYEE_CURRENCY</b> - The rate for converting the payment currency to the currency requested by the payee.</li><li><b>SUBMITTED_CURRENCY_TO_PAYER_ACCOUNT_CURRENCY</b> - The rate for converting the payment currency to the currency defined in… */
export type TipaltiEExchangeRateType = string;

/** The type of fee applied to the payment.<li><b>FX</b> - The fee applied for a currency conversion.</li><li><b>TRANSACTION</b> - The transaction fee.</li><li><b>PROVIDER</b> - The payment provider's processing fee.</li><li><b>LIFTING</b> - The transaction fee applied to the recipient by the… */
export type TipaltiEFeeType = string;

export type TipaltiEGlAccount1099Type = string;

export type TipaltiEGlAccountCategory = string;

/** Status of the uploaded instruction. See <a href="/reference/statuses#payment-batch-upload-statuses " target="_blank">Payment batch's instruction status</a> for more information. */
export type TipaltiEInstructionStatus = string;

/** The invoice's current processing status. */
export type TipaltiEInvoiceStatus = string;

/** The type of payee. See <a href="/reference/entity-types " target="_blank">Entity types</a> for more information. */
export type TipaltiEPayeeEntityType = string;

/** The payee's current status. See <a href="/reference/statuses#payees-statuses " target="_blank">Payee's status</a> for more information. */
export type TipaltiEPayeeStatus = string;

/** The type of payment alert.<li><b>ERROR</b> - There is an issue with the payment that prevents it from being processed.</li><li><b>WARNING</b> - There is an issue with the payment, but it will still be processed.</li> */
export type TipaltiEPaymentAlertType = string;

/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
export type TipaltiEPaymentMethod = string;

/** The type of bank account the payment method links to. */
export type TipaltiEPaymentMethodAccountType = string;

/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
export type TipaltiEPaymentMethodType = string;

/** The payment's current status. See <a href="/reference/statuses#payment-statuses " target="_blank">Payment's status</a> for more information. */
export type TipaltiEPaymentStatus = string;

/** Indicates the upload status of the batch. For more information see <a href="/reference/statuses#payment-batch-upload-statuses " target="_blank">Payment batch upload status</a>. */
export type TipaltiEPaymentUploadStatus = string;

/** Indicates the tax jurisdiction. For EU/ UK region, tax info is currently not available. */
export type TipaltiERegion = string;

/** The invitation current status. See <a href="/reference/statuses#supplier-hub-invitation-status " target="_blank">Supplier Hub invitation status</a> for more information. */
export type TipaltiESupplierPortalInvitationStatus = string;

/** The payee's selected payment method. See <a href="/docs/payment-methods " target="_blank">Payment methods</a> for more information. */
export type TipaltiEUpdatePaymentMethodType = string;

export type TipaltiOperationInputs = {
	'customFields.createValueOption': {
		/** The unique identifier of the custom field in Tipalti. */
		id: string;
		/** The unique identifier of the custom field value option as generated outside of Tipalti. */
		externalId: string;
		/** The value of the custom field value option. */
		value: string;
		/** The IDs of the payer entities to which the custom field value option belongs. If the array is empty, it indicates that the value option is relevant to all payer entities. */
		payerEntityIds?: Array<string> | null;
	};
	'customFields.get': {
		/** The unique identifier of the custom field in Tipalti. */
		id: string;
	};
	'customFields.getValueOption': {
		/** The unique identifier of the custom field value option in Tipalti. */
		'option-id': string;
		/** The unique identifier of the custom field in Tipalti. */
		id: string;
	};
	'customFields.list': {
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'customFields.listValueOptions': {
		/** The unique identifier of the custom field in Tipalti. */
		id: string;
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'customFields.updateValueOption': {
		/** The unique identifier of the custom field value option in Tipalti. */
		'option-id': string;
		/** The unique identifier of the custom field in Tipalti. */
		id: string;
		/** The unique identifier of the custom field value option as generated outside of Tipalti. */
		externalId?: string | null;
		/** The value of the custom field value option. */
		value?: string | null;
		/** Indicates if the custom field value option is active. */
		isActive?: boolean | null;
		/** The IDs of the payer entities to which the custom field value option belongs. If the array is empty, it indicates that the value option is relevant to all payer entities. */
		payerEntityIds?: Array<string> | null;
	};
	'glAccounts.get': {
		/** The unique identifier of the GL account in Tipalti. */
		id: string;
	};
	'glAccounts.list': {
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'invoiceBatches.create': {
		batchHeader?: TipaltiBatchHeaderBaseInput | null;
		items?: Array<TipaltiInvoiceWithLinesRequestInput> | null;
	};
	'invoiceBatches.get': {
		/** The unique identifier of the invoice batch in Tipalti. */
		id: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'invoices.get': {
		/** The unique identifier of the invoice in Tipalti. */
		id: string;
	};
	'invoices.getLine': {
		/** The unique identifier of the invoice line in Tipalti. */
		'line-id': string;
		/** The unique identifier of the invoice in Tipalti. */
		id: string;
	};
	'invoices.list': {
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'invoices.listLines': {
		/** The unique identifier of the invoice in Tipalti. */
		id: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'payees.create': {
		/** The payee's unique reference code provided by the payer. */
		refCode: string;
		/** The unique identifier of the payer entity assigned to the payee. */
		preferredPayerEntityId?: string | null;
		entityType?: TipaltiEInputPayeeEntityTypeInput | null;
		/** The payee's contact information. */
		contactInformation?: TipaltiContactInformationModelInput | null;
		/** Represents the input model for custom field resource values. Values can be selected from a closed values list using their IDs or provided as free text. Either the ValuesIds or Value property must have a value. */
		customFieldValues?: Array<TipaltiCustomFieldResourceValuesInputModelInput> | null;
	};
	'payees.createInvitation': {
		/** The unique identifier of the payee in Tipalti. */
		id: string;
	};
	'payees.get': {
		/** The unique identifier of the payee in Tipalti. */
		id: string;
	};
	'payees.getInvitation': {
		/** The unique identifier of the payee in Tipalti. */
		id: string;
	};
	'payees.list': {
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'payees.update': {
		/** The unique identifier of the payee in Tipalti. */
		id: string;
		entityType?: TipaltiEInputPayeeEntityTypeInput;
		status?: TipaltiEUpdatePayeeStatusInput;
		/** The reason for the payee's status (blocked, suspended or closed). Tipalti can set the reasons automatically, or you can set them yourself. */
		statusReason?: string | null;
		/** Indicates whether this payee account is closed. Closed accounts are not deleted from the system and can be displayed in certain searches. These accounts are uneditable. */
		isAccountClosed?: boolean | null;
		/** The payee's contact information. */
		contactInformation?: TipaltiContactInformationModelInput;
		/** The input model for custom field resource values. Values can be selected from a closed values list using their IDs or provided as free text. To update a customFieldValue, provide the new value or valuesIds, not both. To delete a customFieldValue, send only the customFieldId (omit value/valueIds). */
		customFieldValues?: Array<TipaltiCustomFieldResourceValuesInputModelInput>;
	};
	'payees.updatePaymentMethod': {
		/** The unique identifier of the payee in Tipalti. */
		id: string;
		paymentMethodType:
			| TipaltiCheckTypeInput
			| TipaltiECheckTypeInput
			| TipaltiPayPalTypeInput
			| TipaltiACHTypeInput;
		paymentMethodInformation:
			| TipaltiCheckPaymentMethodInfoInput
			| TipaltiECheckPaymentMethodInfoInput
			| TipaltiPayPalPaymentMethodInfoInput
			| TipaltiACHPaymentMethodInfoInput;
	};
	'payerEntities.get': {
		/** The unique identifier of the payer entity in Tipalti. */
		id: string;
	};
	'payerEntities.list': {
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'paymentBatches.create': {
		/** An array of objects representing payment instructions. */
		paymentInstructions: Array<TipaltiPaymentLineModelInput>;
		/** The name of the payment batch that contains the payments. */
		name?: string | null;
	};
	'paymentBatches.get': {
		/** The unique identifier of the payment batch in Tipalti. */
		id: string;
	};
	'paymentBatches.listInstructions': {
		/** The unique identifier of the payment batch in Tipalti. */
		id: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'paymentTerms.create': {
		/** The unique external ID of the payment terms from the ERP. If no ERP integration exists, this is a GUID. */
		externalId: string;
		/** The name of the payment term. */
		name: string;
		/** The number of business days added to the invoice date to determine the payment due date. */
		days: number;
		/** Sets the default payment term. Only one term can be set to default. Creating a new term with isDefault=true will automatically change the previous default term to false. */
		isDefault?: boolean | null;
	};
	'paymentTerms.get': {
		/** The unique identifier of the payment term in Tipalti. */
		id: string;
	};
	'paymentTerms.list': {
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'paymentTerms.update': {
		/** The unique identifier of the payment term in Tipalti. */
		id: string;
		/** The name of the payment term. */
		name?: string | null;
		/** The number of business days added to the invoice date to determine the payment due date. */
		days?: number | null;
		/** Sets the default payment term. To change the default, set another term to isDefault=true. This automatically changes the previous default to false. If there's only one payment term, it can't be set to false. */
		isDefault?: boolean | null;
	};
	'payments.get': {
		/** The unique identifier of the payment in Tipalti. */
		id: string;
	};
	'payments.list': {
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'taxCodes.create': {
		/** The tax code's name. */
		name: string;
		/** Indicates if the tax code is active. Inactive tax codes are not deleted from the system and can be displayed in certain searches. */
		isActive: boolean;
		/** The tax code's rate. */
		rate: number;
		/** The unique identifier of the tax code in the ERP. */
		externalId: string;
		/** The payer entities assigned to the tax code. If the array is empty, it indicates the tax code is relevant to all payer entities. */
		payerEntityIds?: Array<string> | null;
	};
	'taxCodes.get': {
		/** The unique identifier of the tax code in Tipalti. */
		id: string;
	};
	'taxCodes.list': {
		/** The filter query string. See <a href="/reference/filtering-1 " target="_blank">Filtering</a> for query specifications. Available filterable parameters are described below. */
		filter?: string;
		/** The number of results displayed per page. See <a href="/reference/pagination-1 " target="_blank">Pagination - page size</a> for details and limitations. */
		'page-size'?: number;
		/** A cursor for pagination across multiple pages of results. See <a href="/reference/pagination-1 " target="_blank">Pagination - page cursor</a> for details and limitations. */
		'page-cursor'?: string;
	};
	'taxCodes.update': {
		/** The unique identifier of the tax code in Tipalti. */
		id: string;
		/** The tax code's name. */
		name?: string | null;
		/** Indicates if the tax code is active. Inactive tax codes are not deleted from the system and can be displayed in certain searches. */
		isActive?: boolean | null;
		/** The tax code's rate. */
		rate?: number | null;
		/** The payer entities assigned to the tax code. If the array is empty, it indicates the tax code is relevant to all payer entities. */
		payerEntityIds?: Array<string> | null;
	};
};

export type TipaltiOperationOutputs = {
	'customFields.createValueOption': TipaltiCustomFieldValueOptionModel;
	'customFields.get': TipaltiCustomFieldModel;
	'customFields.getValueOption': TipaltiCustomFieldValueOptionModel;
	'customFields.list': TipaltiCustomFieldModelResourceApiPage;
	'customFields.listValueOptions': TipaltiCustomFieldValueOptionModelResourceApiPage;
	'customFields.updateValueOption': TipaltiCustomFieldValueOptionModel;
	'glAccounts.get': TipaltiGlAccountResponse;
	'glAccounts.list': TipaltiGlAccountResponseResourceApiPage;
	'invoiceBatches.create': TipaltiBatchHeader;
	'invoiceBatches.get': TipaltiBatchItemIBatchResourceApiPage;
	'invoices.get': TipaltiInvoiceResponse;
	'invoices.getLine': TipaltiInvoiceLineResponse;
	'invoices.list': TipaltiInvoiceResponseResourceApiPage;
	'invoices.listLines': TipaltiInvoiceLineResponseResourceApiPage;
	'payees.create': TipaltiPayeeModel;
	'payees.createInvitation': TipaltiSupplierPortalInvitationResponse;
	'payees.get': TipaltiPayeeModel;
	'payees.getInvitation': TipaltiSupplierPortalInvitationResponse;
	'payees.list': TipaltiPayeeModelResourceApiPage;
	'payees.update': TipaltiPayeeModel;
	'payees.updatePaymentMethod':
		| TipaltiPayeeACHUpdateResponse
		| TipaltiPayeeCheckUpdateResponse
		| TipaltiPayeeECheckUpdateResponse
		| TipaltiPayeePayPalUpdateResponse;
	'payerEntities.get': TipaltiPayerEntityModel;
	'payerEntities.list': TipaltiPayerEntityModelResourceApiPage;
	'paymentBatches.create': TipaltiCreateBatchPaymentsResponse;
	'paymentBatches.get': TipaltiPaymentsBatchSummaryModel;
	'paymentBatches.listInstructions': TipaltiPaymentInstructionResponseResourceApiPage;
	'paymentTerms.create': TipaltiPaymentTermResponse;
	'paymentTerms.get': TipaltiPaymentTermResponse;
	'paymentTerms.list': TipaltiPaymentTermResponseResourceApiPage;
	'paymentTerms.update': TipaltiPaymentTermResponse;
	'payments.get': TipaltiPaymentModel;
	'payments.list': TipaltiPaymentModelResourceApiPage;
	'taxCodes.create': TipaltiTaxCodeResponse;
	'taxCodes.get': TipaltiTaxCodeResponse;
	'taxCodes.list': TipaltiTaxCodeResponseResourceApiPage;
	'taxCodes.update': TipaltiTaxCodeResponse;
};
