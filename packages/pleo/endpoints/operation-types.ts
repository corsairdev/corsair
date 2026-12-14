import type { FileOutput } from 'corsair/http';
// Generated from Pleo's OpenAPI spec (https://developers.pleo.io/llms.txt,
// fetched 2026-12-11); pleo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PleoJsonValue =
	| null
	| boolean
	| number
	| string
	| PleoJsonValue[]
	| { [key: string]: PleoJsonValue | undefined };

export const PLEO_OPERATION_IDS = [
	'accountingEntries.get',
	'accountingEntries.search',
	'accounts.create',
	'accounts.createMany',
	'accounts.delete',
	'accounts.get',
	'accounts.search',
	'accounts.update',
	'bookkeepingAggregations.list',
	'bookkeepingCategories.create',
	'bookkeepingCategories.delete',
	'bookkeepingCategories.get',
	'bookkeepingCategories.search',
	'bookkeepingCategories.update',
	'bookkeepingGroups.create',
	'bookkeepingGroups.delete',
	'bookkeepingGroups.get',
	'bookkeepingGroups.search',
	'bookkeepingGroups.update',
	'companies.get',
	'companies.getBalance',
	'companies.list',
	'credentials.inspect',
	'employees.create',
	'employees.delete',
	'employees.get',
	'employees.list',
	'employees.update',
	'exportItems.list',
	'exportJobs.create',
	'exportJobs.get',
	'exportJobs.getItem',
	'exportJobs.list',
	'exportJobs.listItems',
	'exportJobs.recordEvent',
	'exportJobs.updateItems',
	'receipts.download',
	'receipts.list',
	'receipts.search',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.listActivities',
	'subscriptions.update',
	'tagAggregations.getGroup',
	'tagAggregations.listGroups',
	'tagAggregations.searchTags',
	'tagDimensions.create',
	'tagDimensions.delete',
	'tagDimensions.get',
	'tagDimensions.list',
	'tagDimensions.update',
	'tagGroupDimensions.create',
	'tagGroupDimensions.delete',
	'tagGroupDimensions.get',
	'tagGroupDimensions.list',
	'tagGroupDimensions.update',
	'tagGroups.create',
	'tagGroups.delete',
	'tagGroups.get',
	'tagGroups.list',
	'tagGroups.update',
	'tags.archiveMany',
	'tags.create',
	'tags.delete',
	'tags.deleteMany',
	'tags.get',
	'tags.listInGroup',
	'tags.search',
	'tags.update',
	'taxCodes.create',
	'taxCodes.delete',
	'taxCodes.get',
	'taxCodes.search',
	'taxCodes.update',
	'teams.addMembers',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.removeMember',
	'teams.update',
	'vendors.activate',
	'vendors.archive',
	'vendors.create',
	'vendors.get',
	'vendors.search',
	'vendors.update',
] as const;

export type PleoOperationId = (typeof PLEO_OPERATION_IDS)[number];

/** List of bookkeeping accounts to be created. The number of accounts in the batch must be between 1 and 1000. */
export type PleoChartofAccountsAPIBookkeepingAccountBatchRequestItemV1Input = {
	/** Boolean flag used to determine if the account is archived. */
	archived: boolean;
	/** Account code or number used in the accounting system's chart of accounts. Maximum length: 255 characters. */
	code?: string | null;
	/** Non empty unique external identifier of the account, assigned in the external ERP/accounting system. Can be the same as code if no other identifier is available. Maximum length: 255 characters. */
	externalId: string;
	/** Place for API users to store flexible data. */
	metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
	/** Name of the account. Maximum length: 255 characters. */
	name: string;
	/** The identifier in **the target system** for the tax code the account is associated with. - This is NOT the tax percentage (e.g. 20%) - This is NOT the Pleo UUID of the tax code */
	taxCodeExternalId?: string | null;
};

/** Bookkeeping category group types supported by Pleo. Used to classify category groups in frontend. */
export type PleoChartofAccountsAPIBookkeepingCategoryGroupTypeRestModelV5Input =
	| 'ENTERTAINMENT'
	| 'EQUIPMENT_AND_HARDWARE'
	| 'MARKETING_AND_ADVERTISING'
	| 'MEALS_AND_DRINKS'
	| 'OFFICE_EXPENSES'
	| 'PHONE_AND_INTERNET'
	| 'SERVICES_AND_CONSULTANCY'
	| 'SOFTWARE'
	| 'SUPPLIES'
	| 'TRAVEL'
	| 'OTHER'
	| 'NO_SUITABLE_CATEGORY';

export type PleoChartofAccountsAPIPageOrderInput =
	| 'ASC'
	| 'ASC_NULLS_FIRST'
	| 'ASC_NULLS_LAST'
	| 'DESC'
	| 'DESC_NULLS_FIRST'
	| 'DESC_NULLS_LAST';

/** | Value | Description | | ------ | ----------- | | started | The integration has started processing the job. | | failed | The job has failed due to a connection error, authentication failure, or similar issue. | | completed | The job has been successfully processed. | | completed_with_errors |… */
export type PleoExportAPIExportJobEventTypeInput =
	| 'started'
	| 'failed'
	| 'completed'
	| 'completed_with_errors';

/** | Value | Description | | ------ | ----------- | | invalid_configuration | This would define a failure reason pertaining to invalid configuration needed to complete the export job or interact with the accounting system. | | missing_configuration | This would define a failure reason pertaining to… */
export type PleoExportAPIExportJobFailureReasonTypeInput =
	| 'invalid_configuration'
	| 'missing_configuration'
	| 'authentication_failure'
	| 'accounting_system_authentication_failure'
	| 'pleo_rate_limit'
	| 'accounting_system_rate_limit'
	| 'service_unreachable'
	| 'accounting_system_unreachable'
	| 'validation_failure'
	| 'authorization_failure'
	| 'integration_unusable'
	| 'job_expired'
	| 'service_timeout'
	| 'accounting_system_timeout'
	| 'canceled_by_user';

/** | Value | Description | | ------ | ----------- | | receipt_upload_failure | An error occurred while uploading the receipt file to the accounting system. | | receipt_download_failure | An error occurred while downloading the receipt file from Pleo. | | receipt_file_size_limit_exceeded | If the… */
export type PleoExportAPIExportJobItemFailureReasonTypeInput =
	| 'receipt_upload_failure'
	| 'receipt_download_failure'
	| 'receipt_file_size_limit_exceeded'
	| 'receipt_conversion_failure'
	| 'unexpected_failure'
	| 'invalid_configuration'
	| 'missing_configuration'
	| 'accounting_system_authentication_failure'
	| 'accounting_system_rate_limit'
	| 'accounting_system_unreachable'
	| 'validation_failure'
	| 'accounting_system_validation_failure'
	| 'authorization_failure'
	| 'accounting_system_timeout'
	| 'vendor_unknown'
	| 'account_unknown'
	| 'tax_code_unknown'
	| 'tag_unknown';

/** | Value | Description | | ------ | ----------- | | pending | The export job item is selected for export, yet it is waiting to be exported. | | in_progress | The export job item is currently being exported to the ERP/accounting system. | | failed | The export job item could not be exported to the… */
export type PleoExportAPIExportJobItemStatusInput =
	| 'pending'
	| 'in_progress'
	| 'failed'
	| 'successful'
	| 'abandoned';

export type PleoExportAPIExportJobStatusInput =
	| 'pending'
	| 'in_progress'
	| 'failed'
	| 'completed'
	| 'completed_with_errors';

/** Provides additional configurations for the export job. */
export type PleoExportAPIOptionsInput = {
	/** When enabled, the export items will include vendor and bookkeeping data. */
	vendorBasedBookkeeping?: boolean | null;
} | null;

export type PleoExportAPIPageOrderInput =
	| 'ASC'
	| 'ASC_NULLS_FIRST'
	| 'ASC_NULLS_LAST'
	| 'DESC'
	| 'DESC_NULLS_FIRST'
	| 'DESC_NULLS_LAST';

export type PleoExportAPIUpdateExportJobItemV3Input = {
	/** ID of the accounting entry being updated. */
	accountingEntryId: string;
	/** Date and time when the export job was initiated. */
	exportedAt?: string;
	/** The accounting system identifier of the entry after export. */
	externalId?: string;
	/** URL to access the resource of the entry in the accounting system. */
	externalUrl?: string;
	/** Detailed message explaining the failure. */
	failureReason?: string;
	failureReasonType?: PleoExportAPIExportJobItemFailureReasonTypeInput;
	status: PleoExportAPIExportJobItemStatusInput;
};

export type PleoGjollAPIAccountingEntriesSortingKeysInput =
	| 'settledAt'
	| 'performedAt'
	| 'id'
	| 'bookkeepingDate';

/** `BALANCE_AMENDMENT`: Represents manual wallet balance adjustments, often through human intervention. `BILL_INVOICE`: Represents an invoice issued to the company. If payment of the invoice is made via Pleo, the payment is recorded separately, using the `BILL_INVOICE_PAYMENT` family.… */
export type PleoGjollAPIAccountingEntryFamilyInput =
	| 'BALANCE_AMENDMENT'
	| 'BILL_INVOICE'
	| 'CARD_PURCHASE'
	| 'CASHBACK'
	| 'CREDIT_NOTE'
	| 'MILEAGE'
	| 'OUT_OF_POCKET'
	| 'OVERDRAFT'
	| 'PER_DIEM'
	| 'PLEO_INVOICE'
	| 'REIMBURSEMENT'
	| 'WALLET'
	| 'BILL_INVOICE_PAYMENT';

/** `DRAFT`: The accounting entry is still in a work-in-progress stage; the details might change. `PENDING`: Payment is in progress. The transaction amount in the specific currency is final, yet the funds have not yet been settled.> ⚠️ **Note**: The customer can no longer cancel this expense. >… */
export type PleoGjollAPIAccountingEntryStatusInput =
	| 'DRAFT'
	| 'PENDING'
	| 'COMPLETED'
	| 'COMPLETED_EXTERNALLY'
	| 'CANCELLED'
	| 'REJECTED'
	| 'ERROR';

/** Not every accounting entry has a sub-family. The `subFamily` property is `null` when none applies, for example on a `CARD_PURCHASE` chargeback. Clients should treat `null` as no sub-family and tolerate values not listed here, as new sub-families may be added. `ATM`: A `CARD_PURCHASE` that was… */
export type PleoGjollAPIAccountingEntrySubFamilyInput =
	| 'ATM'
	| 'IN_STORE'
	| 'ONLINE'
	| 'PLEO_INVOICE'
	| 'PLEO_INVOICE_REFUND'
	| 'REIMBURSEMENT_TO_COMPANY'
	| 'REIMBURSEMENT_TO_EMPLOYEE'
	| 'REIMBURSEMENT_TO_EMPLOYEE_REFUND'
	| 'LOAD'
	| 'UNLOAD'
	| 'WITHDRAWAL'
	| 'FEE'
	| 'INTEREST'
	| 'BILL_INVOICE_PAYMENT_RETURNED'
	| 'BILL_INVOICE_PAYMENT_RECEIVED';

/** `CREATED`: The accounting entry has been created. `EXPORTED`: The accounting entry has been exported. `EXPORTING`: The accounting entry is in the process of being exported. `QUEUED`: The accounting entry is in the queue to be exported. */
export type PleoGjollAPIExportStatusInput =
	| 'CREATED'
	| 'EXPORTED'
	| 'EXPORTING'
	| 'NOT_CREATED'
	| 'NOT_EXPORTED'
	| 'QUEUED';

export type PleoGjollAPIPageOrderInput =
	| 'ASC'
	| 'ASC_NULLS_FIRST'
	| 'ASC_NULLS_LAST'
	| 'DESC'
	| 'DESC_NULLS_FIRST'
	| 'DESC_NULLS_LAST';

/** `ORIGINAL`: The original file as it was uploaded. `THUMBNAIL`: Representation of the original file in a small image. `PREVIEW`: Display of the original file in a concise format. */
export type PleoGjollAPIReceiptFileTypeInput =
	| 'EMBED'
	| 'ORIGINAL'
	| 'THUMBNAIL'
	| 'PREVIEW';

/** `unknown`: The MIME type of the file is unknown. `application/pdf`: The receipt file is a PDF file. `application/postscript`: The receipt file is a PostScript file. `application/xml`: The receipt file is a xml e-invoice. `image/jpeg`: The receipt file is a JPEG image. `image/png`: The receipt… */
export type PleoGjollAPIReceiptMimeTypeInput =
	| 'unknown'
	| 'application/pdf'
	| 'application/postscript'
	| 'application/xml'
	| 'image/jpeg'
	| 'image/png'
	| 'image/heic'
	| 'image/heif'
	| 'image/gif'
	| 'text/xml';

/** `APP_SHARE`: The receipt was uploaded via the share to Pleo mobile app function. `BOLT`: The receipt was retrieved from Bolt mobile app. `CAMERA`: The receipt was uploaded via the camera in the Pleo mobile app. `CASHBACK`: The receipt was generated by the Cashback feature. `EMAIL_FETCHING`: The… */
export type PleoGjollAPIReceiptSourceInput =
	| 'APP_SHARE'
	| 'BOLT'
	| 'CAMERA'
	| 'CASHBACK'
	| 'EMAIL_FETCHING'
	| 'EMAIL_FETCHING_BATCHED'
	| 'EMAIL_FORWARDING'
	| 'GENERATED_RECEIPT'
	| 'LOST_RECEIPT'
	| 'ROGER'
	| 'STOREBOX'
	| 'STRIPE'
	| 'TRAVELPERK'
	| 'USER';

export type PleoGjollAPIReceiptsSortingKeysInput = 'createdAt' | 'id' | 'size';

/** `NOT_OK`: The accounting entry has been reviewed as `Not OK`. `NOT_REQUIRED`: The accounting entry does not require review. `NOT_SET`: The accounting entry has not been reviewed yet. `OK`: The accounting entry has been reviewed as `OK`. `WAITING_FOR_EXPENSE_OWNER`: The accounting entry is… */
export type PleoGjollAPIReviewStatusInput =
	| 'NOT_OK'
	| 'NOT_REQUIRED'
	| 'NOT_SET'
	| 'OK'
	| 'WAITING_FOR_EXPENSE_OWNER'
	| 'WAITING_FOR_REVIEWER'
	| 'WAITING_FOR_COMPANY_REVIEWER'
	| 'WAITING_FOR_TEAM_REVIEWER'
	| 'WAITING_FOR_TAG_REVIEWER';

/** Classification of this tax code. Exclusive tax codes are not currently supported. */
export type PleoGjollAPITaxCodeTypeModelInput =
	| 'inclusive'
	| 'exclusive'
	| 'reverse';

export type PleoOberonAPIPageOrderInput =
	| 'ASC'
	| 'ASC_NULLS_FIRST'
	| 'ASC_NULLS_LAST'
	| 'DESC'
	| 'DESC_NULLS_FIRST'
	| 'DESC_NULLS_LAST';

/** Country of registration of the Vendor (ISO 3166-1 alpha-2 country code (2 letters)) */
export type PleoVendorsAPICountryCodeInput =
	| 'UNDEFINED'
	| 'AC'
	| 'AD'
	| 'AE'
	| 'AF'
	| 'AG'
	| 'AI'
	| 'AL'
	| 'AM'
	| 'AN'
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
	| 'BU'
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
	| 'CP'
	| 'CR'
	| 'CS'
	| 'CU'
	| 'CV'
	| 'CW'
	| 'CX'
	| 'CY'
	| 'CZ'
	| 'DE'
	| 'DG'
	| 'DJ'
	| 'DK'
	| 'DM'
	| 'DO'
	| 'DZ'
	| 'EA'
	| 'EC'
	| 'EE'
	| 'EG'
	| 'EH'
	| 'ER'
	| 'ES'
	| 'ET'
	| 'EU'
	| 'EZ'
	| 'FI'
	| 'FJ'
	| 'FK'
	| 'FM'
	| 'FO'
	| 'FR'
	| 'FX'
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
	| 'IC'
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
	| 'NT'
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
	| 'SF'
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
	| 'SU'
	| 'SV'
	| 'SX'
	| 'SY'
	| 'SZ'
	| 'TA'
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
	| 'TP'
	| 'TR'
	| 'TT'
	| 'TV'
	| 'TW'
	| 'TZ'
	| 'UA'
	| 'UG'
	| 'UK'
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
	| 'XI'
	| 'XU'
	| 'XK'
	| 'YE'
	| 'YT'
	| 'YU'
	| 'ZA'
	| 'ZM'
	| 'ZR'
	| 'ZW';

export type PleoVendorsAPIPageOrderInput =
	| 'ASC'
	| 'ASC_NULLS_FIRST'
	| 'ASC_NULLS_LAST'
	| 'DESC'
	| 'DESC_NULLS_FIRST'
	| 'DESC_NULLS_LAST';

/** Current state of the Vendor. ACTIVE means the vendor is in-sync with target ERP/accounting system. DRAFT means the vendor needs to be created in the target ERP/accounting system. */
export type PleoVendorsAPIVendorStateInput = 'DRAFT' | 'ACTIVE' | 'ARCHIVED';

/** Authentication credentials */
export type PleoWebhookSubscriptionsAPIAuthCredentialInput = {
	/** Password for basic authentication */
	password?: string;
	/** Token for bearer authentication */
	token?: string;
	/** Username for basic authentication */
	username?: string;
};

/** Authentication details for the endpoint */
export type PleoWebhookSubscriptionsAPIEndpointAuthInput = {
	credentials?: PleoWebhookSubscriptionsAPIAuthCredentialInput;
	/** Authentication type for the endpoint. Default is NONE */
	type?: 'NONE' | 'BASIC';
};

export type PleoWebhookSubscriptionsAPIPageOrderInput =
	| 'ASC'
	| 'ASC_NULLS_FIRST'
	| 'ASC_NULLS_LAST'
	| 'DESC'
	| 'DESC_NULLS_FIRST'
	| 'DESC_NULLS_LAST';

export type PleoAppMarketplaceAPIExternalClientModel = {
	/** The name of the application this client belongs to. */
	applicationName?: string | null;
	/** The authentication method of the application for which the authentication was created. */
	authMethod?: string | null;
	/** The clientId used in obtaining the authentication. */
	clientId?: string | null;
	/** The scope of the application for which the authentication was created. */
	scope?: string | null;
	/** The subject URN for which the authentication was created. */
	subjectURN?: string | null;
};

export type PleoAppMarketplaceAPIExternalClientModelDetails = {
	data?: PleoAppMarketplaceAPIExternalClientModel | null;
};

/** The bookkeeping account the bookkeeping category is associated with. */
export type PleoChartofAccountsAPIAggregatedBookkeepingCategoryGroupCategoryAccountRestModelV1 =
	{
		/** Boolean flag used to determine if the bookkeeping account is archived. */
		archived?: boolean | null;
		/** Account code or number used in the accounting system's chart of accounts. */
		code?: string | null;
		/** Unique external identifier for the bookkeeping account. Can be the same as code if no other identifier is available. */
		externalId?: string | null;
		/** Pleo's internal identifier of the bookkeeping account. */
		id?: string | null;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the bookkeeping account. */
		name?: string | null;
		/** The identifier in **the target system** for the tax code the bookkeeping account is associated with. */
		taxCodeExternalId?: string | null;
	} | null;

/** List of all bookkeeping categories in the bookkeeping category group. */
export type PleoChartofAccountsAPIAggregatedBookkeepingCategoryGroupCategoryRestModelV1 =
	{
		account?: PleoChartofAccountsAPIAggregatedBookkeepingCategoryGroupCategoryAccountRestModelV1 | null;
		/** Boolean flag used to determine if the bookkeeping category is archived. */
		archived?: boolean | null;
		/** Pleo's internal identifier of the bookkeeping category. */
		id?: string | null;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the bookkeeping category. */
		name?: string | null;
		/** The tax code the bookkeeping category is associated with. */
		taxCodeId?: string | null;
	};

export type PleoChartofAccountsAPIAggregatedBookkeepingCategoryGroupRestModelV1 =
	{
		/** Boolean flag used to determine if the bookkeeping category group is archived. */
		archived?: boolean | null;
		/** List of all bookkeeping categories in the bookkeeping category group. */
		categories?: Array<PleoChartofAccountsAPIAggregatedBookkeepingCategoryGroupCategoryRestModelV1> | null;
		/** Pleo's internal identifier of the company the bookkeeping category group is associated with. */
		companyId?: string | null;
		/** Pleo's internal identifier of the bookkeeping category group. */
		id?: string | null;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the bookkeeping category group. */
		name?: string | null;
		/** This can be one of AggregatedBookkeepingCategoryGroupTypeRestModelV1 values */
		type?: string | null;
	};

/** Response for batch account creation operation. */
export type PleoChartofAccountsAPIBookkeepingAccountBatchCreateResponseV1 = {
	/** List of successfully created accounts. */
	created?: Array<PleoChartofAccountsAPIBookkeepingAccountRestModelV1> | null;
	/** List of accounts that failed to be created, including the reasons for failure. */
	failed?: Array<PleoChartofAccountsAPIBookkeepingAccountBatchFailedItemV1> | null;
};

/** Represents a failed account creation in a batch operation. */
export type PleoChartofAccountsAPIBookkeepingAccountBatchFailedItemV1 = {
	/** List of reasons why the account creation failed. */
	reasons?: Array<string> | null;
	request?: PleoChartofAccountsAPIBookkeepingAccountBatchRequestItemV1 | null;
};

/** List of bookkeeping accounts to be created. The number of accounts in the batch must be between 1 and 1000. */
export type PleoChartofAccountsAPIBookkeepingAccountBatchRequestItemV1 = {
	/** Boolean flag used to determine if the account is archived. */
	archived?: boolean | null;
	/** Account code or number used in the accounting system's chart of accounts. Maximum length: 255 characters. */
	code?: string | null;
	/** Non empty unique external identifier of the account, assigned in the external ERP/accounting system. Can be the same as code if no other identifier is available. Maximum length: 255 characters. */
	externalId?: string | null;
	/** Place for API users to store flexible data. */
	metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
	/** Name of the account. Maximum length: 255 characters. */
	name?: string | null;
	/** The identifier in **the target system** for the tax code the account is associated with. - This is NOT the tax percentage (e.g. 20%) - This is NOT the Pleo UUID of the tax code */
	taxCodeExternalId?: string | null;
};

/** Represents an account in Pleo. */
export type PleoChartofAccountsAPIBookkeepingAccountRestModelV1 = {
	/** Boolean flag used to determine if the account is archived. */
	archived?: boolean | null;
	/** Account code or number used in the accounting system's chart of accounts. */
	code?: string | null;
	/** Pleo's internal identifier of the company the account is associated with. */
	companyId?: string | null;
	/** Unique external identifier of the account, assigned in the external ERP/accounting system. Can be the same as code if no other identifier is available. */
	externalId?: string | null;
	/** Pleo's internal identifier of the account. */
	id?: string | null;
	/** Place for API users to store flexible data. */
	metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
	/** Name of the account. */
	name?: string | null;
	/** The identifier in **the target system** for the tax code the account is associated with. */
	taxCodeExternalId?: string | null;
};

export type PleoChartofAccountsAPIBookkeepingCategoryGroupRestModelV5 = {
	/** Boolean flag used to determine if the bookkeeping category group is archived. */
	archived?: boolean | null;
	/** Pleo's internal identifier of the company the bookkeeping category group is associated with. */
	companyId?: string | null;
	/** Pleo's internal identifier of the bookkeeping category group. */
	id?: string | null;
	/** Place for API users to store flexible data. */
	metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
	/** Name of the bookkeeping category group. */
	name?: string | null;
	/** This can be one of BookkeepingCategoryGroupTypeRestModelV5 values */
	type?: string | null;
};

/** Represents a bookkeeping category in Pleo. */
export type PleoChartofAccountsAPIBookkeepingCategoryRestModelV4 = {
	/** Pleo's internal identifier of the bookkeeping account the bookkeeping category is associated with. */
	accountId?: string | null;
	/** Boolean flag used to determine if the bookkeeping category is archived. */
	archived?: boolean | null;
	/** Pleo's internal identifier of the bookkeeping category group the bookkeeping category is associated with. */
	categoryGroupId?: string | null;
	/** Pleo's internal identifier of the company the bookkeeping category is associated with. */
	companyId?: string | null;
	/** Pleo's internal identifier of the bookkeeping category. */
	id?: string | null;
	/** Place for API users to store flexible data. */
	metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
	/** Name of the bookkeeping category. */
	name?: string | null;
	/** Pleo's internal identifier of the tax code the bookkeeping category is associated with. */
	taxCodeId?: string | null;
};

export type PleoChartofAccountsAPICursorPageCurrentRequestInfo = {
	after?: string | null;
	before?: string | null;
	limit?: number | null;
	offset?: number | null;
	parameters?: Record<string, Array<string>> | null;
	sortingKeys?: Array<string> | null;
	sortingOrder?: Array<PleoChartofAccountsAPIPageOrder> | null;
};

export type PleoChartofAccountsAPICursorPageInfo = {
	currentRequestPagination?: PleoChartofAccountsAPICursorPageCurrentRequestInfo | null;
	endCursor?: string | null;
	hasNextPage?: boolean | null;
	hasPreviousPage?: boolean | null;
	startCursor?: string | null;
	total?: number | null;
};

export type PleoChartofAccountsAPICursorPaginatedResponseBookkeepingAccountRestModelV1 =
	{
		data?: Array<PleoChartofAccountsAPIBookkeepingAccountRestModelV1> | null;
		pagination?: PleoChartofAccountsAPICursorPageInfo | null;
	};

export type PleoChartofAccountsAPICursorPaginatedResponseBookkeepingCategoryGroupRestModelV5 =
	{
		data?: Array<PleoChartofAccountsAPIBookkeepingCategoryGroupRestModelV5> | null;
		pagination?: PleoChartofAccountsAPICursorPageInfo | null;
	};

export type PleoChartofAccountsAPICursorPaginatedResponseBookkeepingCategoryRestModelV4 =
	{
		data?: Array<PleoChartofAccountsAPIBookkeepingCategoryRestModelV4> | null;
		pagination?: PleoChartofAccountsAPICursorPageInfo | null;
	};

export type PleoChartofAccountsAPIDataResponseBookkeepingAccountBatchCreateResponseV1 =
	{
		data?: PleoChartofAccountsAPIBookkeepingAccountBatchCreateResponseV1 | null;
	};

export type PleoChartofAccountsAPIDataResponseBookkeepingAccountRestModelV1 = {
	data?: PleoChartofAccountsAPIBookkeepingAccountRestModelV1 | null;
};

export type PleoChartofAccountsAPIDataResponseBookkeepingCategoryGroupRestModelV5 =
	{
		data?: PleoChartofAccountsAPIBookkeepingCategoryGroupRestModelV5 | null;
	};

export type PleoChartofAccountsAPIDataResponseBookkeepingCategoryRestModelV4 = {
	data?: PleoChartofAccountsAPIBookkeepingCategoryRestModelV4 | null;
};

export type PleoChartofAccountsAPIDataResponseListAggregatedBookkeepingCategoryGroupRestModelV1 =
	{
		data?: Array<PleoChartofAccountsAPIAggregatedBookkeepingCategoryGroupRestModelV1> | null;
	};

export type PleoChartofAccountsAPIPageOrder = string;

/** List of account balances for the company */
export type PleoEMoneyRecordsHubAPIExternalAccountBalance = {
	balance?: PleoEMoneyRecordsHubAPIExternalBalance | null;
	/** Unique identifier of the account */
	id?: string | null;
	/** Whether the account is the primary/default account for the company */
	isPrimary?: boolean | null;
};

/** Balance of the account */
export type PleoEMoneyRecordsHubAPIExternalBalance = {
	available?: PleoEMoneyRecordsHubAPIMoney | null;
	current?: PleoEMoneyRecordsHubAPIMoney | null;
	overdraftLimit?: PleoEMoneyRecordsHubAPIMoney | null;
	pendingDebits?: PleoEMoneyRecordsHubAPIMoney | null;
	usedOverdraft?: PleoEMoneyRecordsHubAPIMoney | null;
};

/** Company balance data */
export type PleoEMoneyRecordsHubAPIExternalCompanyBalance = {
	/** List of account balances for the company */
	accounts?: Array<PleoEMoneyRecordsHubAPIExternalAccountBalance> | null;
	/** Identifier of the company */
	companyId?: string | null;
};

export type PleoEMoneyRecordsHubAPIExternalCompanyBalanceResponse = {
	data?: PleoEMoneyRecordsHubAPIExternalCompanyBalance | null;
};

/** A monetary value expressed as an ISO 4217 currency and an integer value in minor units of that currency */
export type PleoEMoneyRecordsHubAPIMoney = {
	/** ISO 4217 currency code. See CurrencyCode for known values. */
	currency?: string | null;
	/** Value in minor units of the currency */
	value?: number | null;
};

/** Specific General Ledger (GL) account allocated to the export item - the account code, the identifier, or both are mentioned, if any GL account is allocated. */
export type PleoExportAPIAccountV3 = {
	/** Account code or number. */
	code?: string | null;
	/** Account identifier assigned by Pleo. */
	id?: string | null;
	/** Account identifier assigned by the ERP/accounting system. */
	identifier?: string | null;
	/** Name of the account as set on the Pleo UI. */
	name?: string | null;
} | null;

/** A participant who attended the spend, either an employee or an external contact. */
export type PleoExportAPIAttendeeV3 = {
	/** Name of the company the attendee belongs to. */
	companyName?: string | null;
	/** First name of the attendee. */
	firstName?: string | null;
	/** Pleo internal identifier of the attendee. */
	id?: string | null;
	/** Last name of the attendee. */
	lastName?: string | null;
};

/** Structured attendee data, including name and company, for participants at the time of the spend. */
export type PleoExportAPIAttendeesV3 = {
	/** External contacts who attended the spend. */
	contacts?: Array<PleoExportAPIAttendeeV3> | null;
	/** Company employees who attended the spend. */
	employees?: Array<PleoExportAPIAttendeeV3> | null;
} | null;

/** Bookkeeping related configurations for an accounting entry. */
export type PleoExportAPIBookkeepingV3 = {
	/** This can be one of BookkeepingMethodV3 values */
	method?: string | null;
} | null;

/** Account in the ERP/accounting system corresponding to each account of the customer in Pleo. */
export type PleoExportAPIContraAccount = {
	/** Contra account code or number. */
	code?: string | null;
	/** Contra account identifier assigned by Pleo. */
	id?: string | null;
	/** Contra account identifier assigned by the ERP/accounting system. */
	identifier?: string | null;
	/** Contra account name as specified in the Pleo app. */
	name?: string | null;
} | null;

/** Country of registration of the vendor (ISO 3166-1 alpha-2 country code (2 letters)) */
export type PleoExportAPICountryCode = string;

/** Allocations linking this credit note to one or more invoices. Can be empty if the credit note is not allocated to any invoice. */
export type PleoExportAPICreditNoteAllocationV3 = {
	allocatedAmount?: PleoExportAPIMoneyModel | null;
	/** Identifier of the employee who performed the allocation. */
	allocatedBy?: string | null;
	/** Unique identifier of the allocation. */
	id?: string | null;
	/** The ID of the invoice this allocation applies to. */
	invoiceId?: string | null;
	invoiceInformation?: PleoExportAPIInvoiceInformationV3 | null;
};

/** Credit note details, if applicable. Only included for credit note entries. */
export type PleoExportAPICreditNoteInformationV3 = {
	/** Allocations linking this credit note to one or more invoices. Can be empty if the credit note is not allocated to any invoice. */
	allocations?: Array<PleoExportAPICreditNoteAllocationV3> | null;
	/** Credit note identifier/number. */
	creditNoteNumber?: string | null;
	/** Date the credit note was issued. */
	issuingDate?: string | null;
} | null;

export type PleoExportAPICursorPageCurrentRequestInfo = {
	after?: string | null;
	before?: string | null;
	limit?: number | null;
	offset?: number | null;
	parameters?: Record<string, Array<string>> | null;
	sortingKeys?: Array<string> | null;
	sortingOrder?: Array<PleoExportAPIPageOrder> | null;
};

export type PleoExportAPICursorPageInfo = {
	currentRequestPagination?: PleoExportAPICursorPageCurrentRequestInfo | null;
	endCursor?: string | null;
	hasNextPage?: boolean | null;
	hasPreviousPage?: boolean | null;
	startCursor?: string | null;
	total?: number | null;
};

export type PleoExportAPICursorPaginatedResponseExportItemV3 = {
	data?: Array<PleoExportAPIExportItemV3> | null;
	pagination?: PleoExportAPICursorPageInfo | null;
};

export type PleoExportAPICursorPaginatedResponseExportJobItemV3 = {
	data?: Array<PleoExportAPIExportJobItemV3> | null;
	pagination?: PleoExportAPICursorPageInfo | null;
};

export type PleoExportAPICursorPaginatedResponseExportJobV3 = {
	data?: Array<PleoExportAPIExportJobV3> | null;
	pagination?: PleoExportAPICursorPageInfo | null;
};

export type PleoExportAPIDataResponseExportJobItemV3 = {
	data?: PleoExportAPIExportJobItemV3 | null;
};

export type PleoExportAPIDataResponseExportJobV3 = {
	data?: PleoExportAPIExportJobV3 | null;
};

/** Additional information applicable to this accounting entry. */
export type PleoExportAPIExportItemAdditionalInformationV3 = {
	/** Indicates attendance of participants at the time of the spend. For example, if an employee took clients to dinner, this attribute indicates who were present at the dinner. */
	attendees?: Array<string | null> | null;
	attendeesData?: PleoExportAPIAttendeesV3 | null;
	creditNoteInformation?: PleoExportAPICreditNoteInformationV3 | null;
	invoiceInformation?: PleoExportAPIInvoiceInformationV3 | null;
	/** A list of reconciliation IDs for reimbursement expenses that are settled by this reimbursement. Only included for reimbursement transactions. */
	reconciledEntries?: Array<string | null> | null;
	/** Identifier used to reconcile between Pleo and the accounting system. Also known in Pleo as the book ID. */
	reconciliationId?: string | null;
};

/** Export item amount. */
export type PleoExportAPIExportItemAmountV3 = {
	inSupplierCurrency?: PleoExportAPIMoneyModel | null;
	inWalletCurrency?: PleoExportAPIMoneyModel | null;
};

/** Files that have been attached to this accounting entry. */
export type PleoExportAPIExportItemFile = {
	/** Size of the file in bytes. */
	size?: number | null;
	/** Type of file, usually represented similar to mime type. */
	type?: string | null;
	/** URL to retrieve the file attachment from. This URL is active for a limited time (24 Hours) from the time the export item is fetched. */
	url?: string | null;
} | null;

/** Amount of the specific accounting entry line. */
export type PleoExportAPIExportItemLineAmountV3 = {
	inSupplierCurrency?: PleoExportAPIMoneyModel | null;
	inWalletCurrency?: PleoExportAPIMoneyModel | null;
};

/** An accounting entry is represented with either a single line or multiple lines that explain the details. So, if the accounting entry is split into multiple lines, each line has a unique ID. */
export type PleoExportAPIExportItemLineV3 = {
	account?: PleoExportAPIAccountV3 | null;
	/** ID of the specific line. */
	accountingEntryLineId?: string | null;
	invoiceLineItem?: PleoExportAPIInvoiceLineItemV3 | null;
	lineAmount?: PleoExportAPIExportItemLineAmountV3 | null;
	netAmount?: PleoExportAPIExportItemNetAmountV3 | null;
	/** Tags are cost centres allocated to an export item. */
	tags?: Array<PleoExportAPITagV3> | null;
	tax?: PleoExportAPITaxV3 | null;
};

/** Amount either including or excluding tax. This depends on the tax code, represented in the tax type attribute. */
export type PleoExportAPIExportItemNetAmountV3 = {
	inSupplierCurrency?: PleoExportAPIMoneyModel | null;
	inWalletCurrency?: PleoExportAPIMoneyModel | null;
};

/** This applies to the person that initiated the spend. In most cases this would be the employee. */
export type PleoExportAPIExportItemUserV3 = {
	/** This would usually represent the employee code. */
	code?: string | null;
	/** Pleo internal identifier of the user. */
	id?: string | null;
	/** Full name of the user. */
	name?: string | null;
} | null;

export type PleoExportAPIExportItemV3 = {
	_links?: PleoExportAPILinksResponse | null;
	/** Pleo internal identifier of the export item (identifier of the expense). */
	accountingEntryId?: string | null;
	/** An accounting entry is represented with either a single line or multiple lines that explain the details. So, if the accounting entry is split into multiple lines, each line has a unique ID. */
	accountingEntryLines?: Array<PleoExportAPIExportItemLineV3> | null;
	additionalInformation?: PleoExportAPIExportItemAdditionalInformationV3 | null;
	amount?: PleoExportAPIExportItemAmountV3 | null;
	bookkeeping?: PleoExportAPIBookkeepingV3 | null;
	/** Pleo company identifier this export item belongs to. */
	companyId?: string | null;
	contraAccount?: PleoExportAPIContraAccount | null;
	/** The date when the export item was book kept. */
	date?: string | null;
	/** Files that have been attached to this accounting entry. */
	files?: Array<PleoExportAPIExportItemFile> | null;
	/** Additional comments potentially describing the accounting entry. */
	note?: string | null;
	servicePeriod?: PleoExportAPIServicePeriodV3 | null;
	/** This can be one of ExportItemSubTypeV3 values */
	subType?: string | null;
	supplier?: PleoExportAPISupplierV3 | null;
	team?: PleoExportAPITeamV3 | null;
	/** This can be one of ExportItemTypeV3 values */
	type?: string | null;
	user?: PleoExportAPIExportItemUserV3 | null;
	vendor?: PleoExportAPIVendorV3 | null;
};

/** If any errors occurred in updating the export job items, they will be listed here. */
export type PleoExportAPIExportJobItemUpdateErrorV3 = {
	/** Accounting entry ID for which this error occurred. */
	accountingEntryId?: string | null;
	/** Descriptive error message. */
	message?: string | null;
	/** This can be one of ExportJobItemUpdateErrorType values */
	type?: string | null;
};

export type PleoExportAPIExportJobItemUpdateV3 = {
	data?: Array<PleoExportAPIExportJobItemV3> | null;
	/** If any errors occurred in updating the export job items, they will be listed here. */
	errors?: Array<PleoExportAPIExportJobItemUpdateErrorV3> | null;
};

export type PleoExportAPIExportJobItemV3 = {
	/** The accounting entry identifier being exported. */
	accountingEntryId?: string | null;
	/** The export job identifier for which this item belongs to. */
	exportJobId?: string | null;
	/** Date and time the item was exported. */
	exportedAt?: string | null;
	/** This is an external identifier of the corresponding accounting entry in the accounting system after export. */
	externalId?: string | null;
	/** This is the external URL pointing to the accounting entry resource in the accounting system after the export. */
	externalUrl?: string | null;
	/** Reason why the export of this item failed in the case of a failure. */
	failureReason?: string | null;
	/** This can be one of ExportJobItemFailureReasonType values */
	failureReasonType?: string | null;
	/** This can be one of ExportJobItemStatus values */
	status?: string | null;
};

export type PleoExportAPIExportJobV3 = {
	/** The Pleo unique identifier of the company the export job belongs to. */
	companyId?: string | null;
	/** Date and time when the export job was completed. */
	completedAt?: string | null;
	/** Date and time when the export job was initiated by the user, that is, when the user clicked the Export button in the Pleo application. */
	createdAt?: string | null;
	/** This is the Pleo unique identifier of the user that initiated the export job. */
	createdBy?: string | null;
	/** Date and time when the export job expired. */
	expiredAt?: string | null;
	/** The time in seconds when the job will expire; calculated since the last action. The last time an action was taken on the job is reflected in the `lastUpdatedAt` attribute. */
	expiresIn?: number | null;
	/** Reason why the job failed in the case of a failure. */
	failureReason?: string | null;
	/** This can be one of ExportJobFailureReasonType values */
	failureReasonType?: string | null;
	/** The unique identifier generated by Pleo for the export job. */
	id?: string | null;
	/** Indicates whether the export job was initiated by a user or by the system. */
	isInteractive?: boolean | null;
	/** Last time the job was updated or action on the job was taken. */
	lastUpdatedAt?: string | null;
	/** Number of accounting entries that were selected for processing. */
	numberOfItems?: number | null;
	/** Date and time when the export job was started - this indicates the time when the export job event was triggered to change the status of the export job to in_progress. */
	startedAt?: string | null;
	/** This can be one of ExportJobStatus values */
	status?: string | null;
	/** The target system (ERP/accounting system or payroll provider) the export job's accounting entries were recorded against. */
	targetSystem?: string | null;
	/** When enabled, the export items would include vendor and bookkeeping data */
	vendorBasedBookkeeping?: boolean | null;
};

/** For an invoice, additional information related to the invoice is specified in this attribute. */
export type PleoExportAPIInvoiceInformationV3 = {
	discountAmount?: PleoExportAPIMoneyModel | null;
	/** The early-payment (Skonto) discount percentage applied to this payment, if any. */
	discountPercentage?: number | null;
	/** Date the payment is due. */
	dueDate?: string | null;
	/** Date the invoice was issued. */
	invoiceDate?: string | null;
	/** The invoice number. */
	invoiceNumber?: string | null;
	/** Date the invoice was paid if the status is paid. */
	paymentDate?: string | null;
	/** This can be one of InvoiceInformationStatusV3 values */
	status?: string | null;
	supplierBankAccount?: PleoExportAPISupplierBankAccount | null;
} | null;

/** A line item of an invoice. */
export type PleoExportAPIInvoiceLineItemV3 = {
	/** Name of the invoice line item, e.g. "MacBook". */
	name?: string | null;
	/** Number of units of the invoice line item, e.g. 3. */
	quantity?: number | null;
	unitPrice?: PleoExportAPIMoneyModel | null;
} | null;

/** Contains links relevant to the export item. */
export type PleoExportAPILinksResponse = {
	api?: Record<string, string> | null;
	mobile?: Record<string, string> | null;
	web?: Record<string, string> | null;
};

/** The total amount paid or owed to the supplier/vendor, in the currency the supplier/vendor operates in. */
export type PleoExportAPIMoneyModel = {
	/** Represents the currency code (ISO 4217) of the supplier. */
	currency?: string | null;
	/** Represents the amount in cents (amount/100). For example, 896.96 SEK is represented as 89696. */
	value?: number | null;
};

export type PleoExportAPIPageOrder = string;

/** The period during which a service was provided, goods were delivered, or an expense was incurred. */
export type PleoExportAPIServicePeriodV3 = {
	/** The start of the service period in ISO 8601 datetime format. */
	from?: string | null;
	/** The end of the service period in ISO 8601 datetime format. */
	to?: string | null;
} | null;

/** Bank account information of the supplier. */
export type PleoExportAPISupplierBankAccount = {
	/** Bank account number. */
	accountNumber?: string | null;
	/** Bank code. */
	bankCode?: string | null;
	/** Name of the bank. */
	bankName?: string | null;
	/** Branch information. */
	bic?: string | null;
	/** Country the bank is located in. This is an ISO 3166-1 alpha-2 country code. */
	country?: string | null;
	/** Unique international bank account number. */
	iban?: string | null;
} | null;

/** The supplier or merchant involved. */
export type PleoExportAPISupplierV3 = {
	/** Supplier account code in the accounting system. */
	account?: string | null;
	/** Category code that describes the merchant/supplier's activity. */
	categoryCode?: string | null;
	/** Identifier of the supplier in the accounting system. */
	code?: string | null;
	/** The ISO 3166-1 alpha-2 country code the merchant or supplier operates in. */
	country?: string | null;
	/** Name of the supplier or merchant. */
	name?: string | null;
	/** Tax identification of the supplier in their country of operation. */
	taxIdentifier?: string | null;
} | null;

/** Tags are cost centres allocated to an export item. */
export type PleoExportAPITagV3 = {
	/** Unique identifier of the tag allocated to the export item. */
	code?: string | null;
	/** Unique identifier of the tag group (a tag group is a collection of tags). */
	groupCode?: string | null;
	/** Pleo internal identifier of the tag. */
	id?: string | null;
} | null;

/** Amount spent for tax. */
export type PleoExportAPITaxAmountV3 = {
	inSupplierCurrency?: PleoExportAPIMoneyModel | null;
	inWalletCurrency?: PleoExportAPIMoneyModel | null;
};

/** Tax details applicable to this accounting entry line. The tax details usually have the code, the identifier, or both. */
export type PleoExportAPITaxV3 = {
	amount?: PleoExportAPITaxAmountV3 | null;
	/** Tax code. */
	code?: string | null;
	/** Pleo internal identifier of the tax code. */
	id?: string | null;
	/** Ingoing tax account used alongside tax codes or for reverse charge VAT. */
	ingoingTaxAccount?: string | null;
	/** Outgoing tax account used alongside tax codes or for reverse charge VAT. */
	outgoingTaxAccount?: string | null;
	/** Tax rate. Represented as a decimal, not as a percentage, e.g. a 20% tax rate would be 0.20. */
	rate?: number | null;
	/** This can be one of TaxTypeV3 values */
	type?: string | null;
} | null;

/** Teams are assigned to an export item for categorisation or association with a specific team. */
export type PleoExportAPITeamV3 = {
	/** Team code, usually the unique identifier of the team in the accounting system. */
	code?: string | null;
	/** Pleo internal identifier of the team. */
	id?: string | null;
	/** Name of the team. */
	name?: string | null;
} | null;

/** The vendor associated with the accounting entry. */
export type PleoExportAPIVendorV3 = {
	/** Unique identifier assigned to the vendor in the target ERP/accounting system for aiding users in identifying the correct record. */
	code?: string | null;
	country?: PleoExportAPICountryCode | null;
	/** Default currency in which the vendor’s financial operations, such as purchases, payments, or invoices, are primarily conducted. (ISO 4217 currency code (3 letters)) */
	defaultCurrency?: string | null;
	/** Unique external identifier of the vendor, assigned by the target ERP/accounting system, used by the client for identification. Can be the same as code if no other identifier is available. */
	externalId?: string | null;
	/** Pleo's internal identifier for the vendor */
	id?: string | null;
	/** The name field represents the official name of the vendor as it is recorded in the target ERP/accounting system. This name is used to uniquely identify the vendor within the accounting workflow and is visible to the Pleo bookkeeper. */
	name?: string | null;
	/** Unique identification of a registered vendor in a country */
	registrationNumber?: string | null;
	/** VAT/GST/Tax ID number of the vendor */
	taxRegistrationNumber?: string | null;
} | null;

/** Merchant the transaction was executed at. */
export type PleoGjollAPIAccountingEntryMerchantV1 = {
	/** Address of the merchant */
	address?: Record<string, string> | null;
	/** Payment processor's merchant identifier */
	externalMerchantId?: string | null;
	/** A four-digit number in ISO 18245, used to classify a business by the types of goods and services it provides. */
	merchantCategoryCode?: string | null;
	/** Name of the merchant */
	name?: string | null;
};

export type PleoGjollAPIAccountingEntrySupplier = {
	cif?: string | null;
	documentNumber?: string | null;
	/** This can be one of `SupplierDocumentType` values. */
	documentType?: string | null;
	externalAccountNumber?: string | null;
	externalSupplierId?: string | null;
};

/** A list of `AccountingEntryTagV1` objects representing the tags associated with the split item. */
export type PleoGjollAPIAccountingEntryTagV1 = {
	/** The unique identifier of the tag group to which the tag belongs. */
	tagGroupId?: string | null;
	/** The unique identifier of the tag. If `I don't know` is selected, then in the API endpoint response, `"00000000-0000-0000-0000-000000000000"` is returned. */
	tagId?: string | null;
};

export type PleoGjollAPIAccountingEntryV1 = {
	/** The account code allocated to the specific accounting entry. For example, an expense incurred for meals and drinks account would have a specific account code. */
	accountCode?: string | null;
	/** Unique identification number of the account (Category) allocated to the transaction. If `I don't know` is selected, then in the API endpoint response, `"00000000-0000-0000-0000-000000000000"` is returned, implying no category is yet selected for the specific accounting entry. */
	accountId?: string | null;
	/** A list of attendee objects associated with the accounting entry. For example, in the case of a business meal expense, attendees would be the people who attended the meal. Each attendee is represented as an `AttendeeV1` object containing identifying information for either an employee or a contact. */
	attendees?: Array<PleoGjollAPIAttendeeV1> | null;
	/** The date when the transaction was settled, except for out of pocket expenses; for out of pocket expense, the bookkeeping date is when the purchase was done. */
	bookkeepingDate?: string | null;
	/** The unique identifier of the company that to which the accounting entry belongs. */
	companyId?: string | null;
	/** The date and time when the specific accounting entry is created. */
	createdAt?: string | null;
	/** If the accounting entry is deleted, this field specifies the date and time of deletion. */
	deletedAt?: string | null;
	/** The unique identifier of the employee who incurred the expense. */
	employeeId?: string | null;
	/** This can be one of `ExportStatus` values. `CREATED`: The accounting entry has been created. `EXPORTED`: The accounting entry has been exported. `EXPORTING`: The accounting entry is in the process of being exported. `QUEUED`: The accounting entry is in the queue to be exported. */
	exportStatus?: string | null;
	/** This can be one of `AccountingEntryFamily` values. `BALANCE_AMENDMENT`: Represents manual wallet balance adjustments, often through human intervention. `BILL_INVOICE`: Represents an invoice issued to the company. If payment of the invoice is made via Pleo, the payment is recorded separately,… */
	family?: string | null;
	/** This is an auto-generated ID that populates when the Accounting Entries API endpoints interact with other Pleo APIs. */
	foreignExtensionId?: string | null;
	/** The unique identifier of the specific accounting entry. */
	id?: string | null;
	/** Merchant the transaction was executed at. */
	merchant?: PleoGjollAPIAccountingEntryMerchantV1 | null;
	/** An optional note that can be added to the accounting entry. */
	note?: string | null;
	/** The date and time when the transaction was performed. */
	performedAt?: string | null;
	/** IDs of any receipts associated with the specific accounting entry. */
	receiptIds?: Array<string> | null;
	/** The accounting entries linked to this per diem, for example the meals and hotels of the trip. Only set for accounting entries with family PER_DIEM. An empty list means that nothing is linked. Entries that are deleted or hidden are left out. These entries are only returned one level deep: an… */
	relatedAccountingEntries?: Array<PleoGjollAPIAccountingEntryV1> | null;
	/** This can be one of `ReviewStatus` values. `NOT_OK`: The accounting entry has been reviewed as `Not OK`. `NOT_REQUIRED`: The accounting entry does not require review. `NOT_SET`: The accounting entry has not been reviewed yet. `OK`: The accounting entry has been reviewed as `OK`.… */
	reviewStatus?: string | null;
	/** The date and time when the transaction was settled. For example in the case of a card purchase, the date when the transaction was finalized. */
	settledAt?: string | null;
	/** A list of `SplitItemV1` objects associated with the accounting entry. The list is empty when the entry has not been split. When the entry is split, the list contains the resulting split items. */
	splitItems?: Array<PleoGjollAPISplitItemV1> | null;
	/** This can be one of `AccountingEntryStatus` values. `DRAFT`: The accounting entry is still in a work-in-progress stage; the details might change. `PENDING`: Payment is in progress. The transaction amount in the specific currency is final, yet the funds have not yet been settled.> ⚠️ **Note**: The… */
	status?: string | null;
	/** This can be one of `AccountingEntrySubFamily` values. Not every accounting entry has a sub-family. The `subFamily` property is `null` when none applies, for example on a `CARD_PURCHASE` chargeback. Clients should treat `null` as no sub-family and tolerate values not listed here, as new… */
	subFamily?: string | null;
	supplier?: PleoGjollAPIAccountingEntrySupplier | null;
	/** A list of `AccountingEntryTagV1` objects representing the tags associated with the accounting entry. */
	tags?: Array<PleoGjollAPIAccountingEntryTagV1> | null;
	/** A unique identifier that references the specific `TaxCode` applied to the specific accounting entry. */
	taxCodeId?: string | null;
	/** A unique identifier of the team to which the accounting entry belongs. For example, an accounting entry is associated with the Design team of a company. So, the entry specifies the Design Team ID */
	teamId?: string | null;
	/** The billed value of the transaction used for accounting purposes, represented as a `Money` object in the company’s default currency. */
	totalBillValue?: PleoGjollAPIMoney | null;
	/** The transaction amount in the currency in which the payment was made, represented as a `Money` object. For example, if an expense is incurred in France, the value is returned in EUR. */
	transactionValue?: PleoGjollAPIMoney | null;
	/** Specifies the date and time when details of the specific accounting entry is modified. */
	updatedAt?: string | null;
};

/** List of all the dimensions associated with this tag group. */
export type PleoGjollAPIAggregatedTagGroupDimensionModel = {
	/** Code used in the external ERP/accounting system to identify the tag group dimension. */
	code?: string | null;
	/** Creation date and time. */
	createdAt?: string | null;
	/** Numerical value assigned to the tag group dimension to determine the display position. */
	displayOrder?: number | null;
	/** Unique identifier of the tag group dimension. */
	id?: string | null;
	/** User readable name of the tag group dimension. */
	name?: string | null;
	/** Date and time of the last update. */
	updatedAt?: string | null;
	/** Determines if this dimension is displayed in the UI. */
	visible?: boolean | null;
};

export type PleoGjollAPIAggregatedTagGroupModel = {
	/** Boolean flag used to determine whether the tag group is archived. */
	archived?: boolean | null;
	/** Code used in the external ERP/accounting system to identify the tag group. */
	code?: string | null;
	/** Unique identifier of the company the tag group belongs to. */
	companyId?: string | null;
	/** Creation date and time. */
	createdAt?: string | null;
	/** List of all the dimensions associated with this tag group. */
	dimensions?: Array<PleoGjollAPIAggregatedTagGroupDimensionModel> | null;
	/** Unique identifier of the tag group. */
	id?: string | null;
	/** User readable name of the tag group. */
	name?: string | null;
	/** Date and time of the last update. */
	updatedAt?: string | null;
};

export type PleoGjollAPIAggregatedTagModel = {
	/** Boolean flag used to determine whether the tag is archived. */
	archived?: boolean | null;
	/** Code used in the external ERP/accounting system to identify the tag. */
	code?: string | null;
	/** Unique identifier of the company the tag belongs to. */
	companyId?: string | null;
	/** Creation date and time. */
	createdAt?: string | null;
	/** List of all the dimensions and dimension values associated with the tag. */
	dimensions?: Array<PleoGjollAPIAggregatedTagTagDimensionModel> | null;
	group?: PleoGjollAPIAggregatedTagTagGroupModel | null;
	/** Unique identifier of the tag. */
	id?: string | null;
	/** User readable name of the tag. */
	name?: string | null;
	/** Date and time of the last update. */
	updatedAt?: string | null;
};

/** List of all the dimensions and dimension values associated with the tag. */
export type PleoGjollAPIAggregatedTagTagDimensionModel = {
	/** Code used in the external ERP/accounting system to identify the tag group dimension. */
	code?: string | null;
	/** Numerical value assigned to the dimension to determine the display position. Starts from 1. */
	displayOrder?: number | null;
	/** Unique identifier of the tag group dimension. */
	id?: string | null;
	/** User readable name of the tag group dimension. */
	name?: string | null;
	/** Value of the given dimension for the given tag. */
	value?: string | null;
	/** Determines if this dimension is displayed in the UI. */
	visible?: boolean | null;
};

/** Details of the tag group the tag belongs to. */
export type PleoGjollAPIAggregatedTagTagGroupModel = {
	/** Code used in the external ERP/accounting system to identify the tag group. */
	code?: string | null;
	/** Unique identifier of the tag group. */
	id?: string | null;
	/** Unique identifier of the company the tag group belongs to. */
	name?: string | null;
};

/** A list of attendee objects associated with the accounting entry. For example, in the case of a business meal expense, attendees would be the people who attended the meal. Each attendee is represented as an `AttendeeV1` object containing identifying information for either an employee or a contact. */
export type PleoGjollAPIAttendeeV1 = {
	attendableId?: string | null;
	/** This can be one of `AccountingEntryAttendeeType` values. */
	attendableType?: string | null;
	id?: string | null;
};

export type PleoGjollAPICursorPageCurrentRequestInfo = {
	after?: string | null;
	before?: string | null;
	limit?: number | null;
	offset?: number | null;
	parameters?: Record<string, Array<string>> | null;
	sortingKeys?: Array<string> | null;
	sortingOrder?: Array<PleoGjollAPIPageOrder> | null;
};

export type PleoGjollAPICursorPageInfo = {
	currentRequestPagination?: PleoGjollAPICursorPageCurrentRequestInfo | null;
	endCursor?: string | null;
	hasNextPage?: boolean | null;
	hasPreviousPage?: boolean | null;
	startCursor?: string | null;
	total?: number | null;
};

export type PleoGjollAPICursorPaginatedResponseAccountingEntryV1 = {
	data?: Array<PleoGjollAPIAccountingEntryV1> | null;
	pagination?: PleoGjollAPICursorPageInfo | null;
};

export type PleoGjollAPICursorPaginatedResponseAggregatedTagModel = {
	data?: Array<PleoGjollAPIAggregatedTagModel> | null;
	pagination?: PleoGjollAPICursorPageInfo | null;
};

export type PleoGjollAPICursorPaginatedResponseReceiptModel = {
	data?: Array<PleoGjollAPIReceiptModel> | null;
	pagination?: PleoGjollAPICursorPageInfo | null;
};

export type PleoGjollAPICursorPaginatedResponseTagModel = {
	data?: Array<PleoGjollAPITagModel> | null;
	pagination?: PleoGjollAPICursorPageInfo | null;
};

export type PleoGjollAPICursorPaginatedResponseTaxCodeModel = {
	data?: Array<PleoGjollAPITaxCodeModel> | null;
	pagination?: PleoGjollAPICursorPageInfo | null;
};

export type PleoGjollAPIDataResponseAccountingEntryV1 = {
	data?: PleoGjollAPIAccountingEntryV1 | null;
};

export type PleoGjollAPIDataResponseAggregatedTagGroupModel = {
	data?: PleoGjollAPIAggregatedTagGroupModel | null;
};

export type PleoGjollAPIDataResponseListAggregatedTagGroupModel = {
	data?: Array<PleoGjollAPIAggregatedTagGroupModel> | null;
};

export type PleoGjollAPIDataResponseListTagDimensionValueModel = {
	data?: Array<PleoGjollAPITagDimensionValueModel> | null;
};

export type PleoGjollAPIDataResponseListTagGroupDimensionModel = {
	data?: Array<PleoGjollAPITagGroupDimensionModel> | null;
};

export type PleoGjollAPIDataResponseListTagGroupModel = {
	data?: Array<PleoGjollAPITagGroupModel> | null;
};

export type PleoGjollAPIDataResponseListTagModel = {
	data?: Array<PleoGjollAPITagModel> | null;
};

export type PleoGjollAPIDataResponseReceiptModel = {
	data?: PleoGjollAPIReceiptModel | null;
};

export type PleoGjollAPIDataResponseTagDimensionValueModel = {
	data?: PleoGjollAPITagDimensionValueModel | null;
};

export type PleoGjollAPIDataResponseTagGroupDimensionModel = {
	data?: PleoGjollAPITagGroupDimensionModel | null;
};

export type PleoGjollAPIDataResponseTagGroupModel = {
	data?: PleoGjollAPITagGroupModel | null;
};

export type PleoGjollAPIDataResponseTagModel = {
	data?: PleoGjollAPITagModel | null;
};

export type PleoGjollAPIDataResponseTaxCodeModel = {
	data?: PleoGjollAPITaxCodeModel | null;
};

export type PleoGjollAPIMoney = {
	/** The currency codes followed in Pleo conforms with ISO 4217. */
	currency?: string | null;
	/** The transaction amount is represented in smallest denomination in a specific currency. For example: - A transaction amount is £65.80 in Great Britain Pounds (GBP); this represented as `6580`. - A transaction amount is 1500 ISK in Icelandic Króna (ISK); this is represented as `1500`. */
	minors?: number | null;
};

export type PleoGjollAPIPageOrder = string;

export type PleoGjollAPIReceiptModel = {
	/** The ID of accounting entry that this receipt belongs to. */
	accountingEntryId?: string | null;
	/** The time when the receipt was uploaded. */
	createdAt?: string | null;
	/** This can be one of `ReceiptFileType` values. `ORIGINAL`: The original file as it was uploaded. `THUMBNAIL`: Representation of the original file in a small image. `PREVIEW`: Display of the original file in a concise format. */
	fileType?: string | null;
	/** This can be one of `GeneratedReceiptType` values. `HOSPITALITY`: The receipt was generated for a hospitality expense. `MILEAGE`: The receipt was generated for a mileage expense. `PER_DIEM`: The receipt was generated for a per diem expense. `MERCHANT`: The receipt was generated from merchant… */
	generatedType?: string | null;
	/** The ID of the receipt. */
	id?: string | null;
	/** This can be one of `ReceiptMimeType` values. `unknown`: The MIME type of the file is unknown. `application/pdf`: The receipt file is a PDF file. `application/postscript`: The receipt file is a PostScript file. `application/xml`: The receipt file is a xml e-invoice. `image/jpeg`: The receipt file… */
	mimeType?: string | null;
	/** The ID of the OCR document that might be linked to this receipt. */
	ocrDocumentId?: string | null;
	/** The size of the file in bytes. */
	sizeInBytes?: number | null;
	/** This can be one of `ReceiptSource` values. `APP_SHARE`: The receipt was uploaded via the share to Pleo mobile app function. `BOLT`: The receipt was retrieved from Bolt mobile app. `CAMERA`: The receipt was uploaded via the camera in the Pleo mobile app. `CASHBACK`: The receipt was generated by… */
	source?: string | null;
	/** A URL with an expiry period of 24 hours for accessing the receipt file. */
	url?: string | null;
};

/** A list of `SplitItemV1` objects associated with the accounting entry. The list is empty when the entry has not been split. When the entry is split, the list contains the resulting split items. */
export type PleoGjollAPISplitItemV1 = {
	/** The account code picked for the specific split item. If this is not null, it should be used instead of the account code from the `accountId` field. */
	accountCode?: string | null;
	/** The id of the account (Category) allocated to the transaction. If `I don't know` is selected, then in the API endpoint response, `"00000000-0000-0000-0000-000000000000"` is returned. */
	accountId?: string | null;
	/** The time when the split item was created. This is in ISO 8601 format. For example, `2024-01-01T12:00:00Z`. */
	createdAt?: string | null;
	/** Unique identifier of the split item */
	id?: string | null;
	/** A list of `AccountingEntryTagV1` objects representing the tags associated with the split item. */
	tags?: Array<PleoGjollAPIAccountingEntryTagV1> | null;
	/** A unique identifier that references the specific `TaxCode` applied to the specific split item. */
	taxCodeId?: string | null;
	/** The portion of the transaction amount assigned to this split item, represented as a `Money` object in the company's default currency. */
	totalBillValue?: PleoGjollAPIMoney | null;
	/** The transaction amount in the currency in which the payment was made, represented as a `Money` object. For example, if an expense is incurred in France, the value is returned in EUR. */
	transactionValue?: PleoGjollAPIMoney | null;
	/** The time when the split item was last updated. This is in ISO 8601 format. For example, `2024-01-01T12:00:00Z`. */
	updatedAt?: string | null;
};

export type PleoGjollAPITagDimensionValueModel = {
	/** Creation date and time. */
	createdAt?: string | null;
	/** Unique identifier of the tag group dimension this dimension value is associated with. */
	dimensionId?: string | null;
	/** Unique identifier of the tag this dimension value belongs to. */
	tagId?: string | null;
	/** Date and time of the last update. */
	updatedAt?: string | null;
	/** Value of the given dimension for the given tag. */
	value?: string | null;
};

export type PleoGjollAPITagGroupDimensionModel = {
	/** Code used in the external ERP/accounting system to identify the tag group dimension. */
	code?: string | null;
	/** Creation date and time. */
	createdAt?: string | null;
	/** Numerical value assigned to the tag group dimension to determine the display position. */
	displayOrder?: number | null;
	/** Unique identifier of the tag group this dimension belongs to. */
	groupId?: string | null;
	/** Unique identifier of the tag group dimension. */
	id?: string | null;
	/** User readable name of the tag group dimension. */
	name?: string | null;
	/** Date and time of the last update. */
	updatedAt?: string | null;
	/** Determines if this tag group dimension is displayed in the UI. */
	visible?: boolean | null;
};

export type PleoGjollAPITagGroupModel = {
	/** Boolean flag used to determine whether the tag group is archived. */
	archived?: boolean | null;
	/** Code used in the external ERP/accounting system to identify the tag group. */
	code?: string | null;
	/** Unique identifier of the company the tag group belongs to. */
	companyId?: string | null;
	/** Creation date and time. */
	createdAt?: string | null;
	/** Unique identifier of the tag group. */
	id?: string | null;
	/** Place to store additional information about the tag group. */
	metadata?: Record<string, string> | null;
	/** User readable name of the tag group. */
	name?: string | null;
	/** Total number of Tags belonging to this TagGroup. */
	totalTagsCount?: number | null;
	/** Date and time of the last update. */
	updatedAt?: string | null;
};

export type PleoGjollAPITagModel = {
	/** Boolean flag used to determine whether the tag is archived. */
	archived?: boolean | null;
	/** Code used in the external ERP/accounting system to identify the tag. */
	code?: string | null;
	/** Creation date and time. */
	createdAt?: string | null;
	/** Unique identifier of the tag group this tag belongs to. */
	groupId?: string | null;
	/** Unique identifier of the tag. */
	id?: string | null;
	/** User readable name of the tag. */
	name?: string | null;
	/** Date and time of the last update. */
	updatedAt?: string | null;
};

export type PleoGjollAPITaxCodeModel = {
	/** Accounting integration system */
	accountingIntegrationSystem?: string | null;
	/** Boolean flag used to archive or unarchive an account (when set to true, account is not visible or usable on the platform) */
	archived?: boolean | null;
	/** The accounting system's internal identifier of the tax code */
	code?: string | null;
	/** The Pleo unique identifier of the company the tax code belongs to */
	companyId?: string | null;
	/** Date and time the tax code was created */
	createdAt?: string | null;
	/** The unique identifier generated by Pleo for the tax code */
	id?: string | null;
	/** Ingoing tax account usually used to account for reverse VAT */
	ingoingTaxAccount?: string | null;
	/** Name of the tax code */
	name?: string | null;
	/** Outgoing tax account usually used to account for reverse VAT */
	outgoingTaxAccount?: string | null;
	/** Percentage rate applied for this tax code (This is represented in decimals and not the percentage. e.g. 20% tax rate would be 0.20) */
	rate?: number | null;
	type?: PleoGjollAPITaxCodeTypeModel | null;
	/** Date and time the tax code was last updated */
	updatedAt?: string | null;
};

/** Classification of this tax code. Exclusive tax codes are not currently supported. */
export type PleoGjollAPITaxCodeTypeModel = string;

export type PleoOberonAPIAvatar = {
	url?: string | null;
};

export type PleoOberonAPICursorPageCurrentRequestInfo = {
	after?: string | null;
	before?: string | null;
	limit?: number | null;
	offset?: number | null;
	parameters?: Record<string, Array<string>> | null;
	sortingKeys?: Array<string> | null;
	sortingOrder?: Array<PleoOberonAPIPageOrder> | null;
};

export type PleoOberonAPICursorPageInfo = {
	currentRequestPagination?: PleoOberonAPICursorPageCurrentRequestInfo | null;
	endCursor?: string | null;
	hasNextPage?: boolean | null;
	hasPreviousPage?: boolean | null;
	startCursor?: string | null;
	total?: number | null;
};

export type PleoOberonAPICursorPaginatedResponseExternalCompanyResponseModel = {
	data?: Array<PleoOberonAPIExternalCompanyResponseModel> | null;
	pagination?: PleoOberonAPICursorPageInfo | null;
};

export type PleoOberonAPICursorPaginatedResponseExternalEmployeeResponseModel =
	{
		data?: Array<PleoOberonAPIExternalEmployeeResponseModel> | null;
		pagination?: PleoOberonAPICursorPageInfo | null;
	};

export type PleoOberonAPICursorPaginatedResponseExternalTeamResponseModel = {
	data?: Array<PleoOberonAPIExternalTeamResponseModel> | null;
	pagination?: PleoOberonAPICursorPageInfo | null;
};

export type PleoOberonAPIDataResponseExternalCompanyResponseModel = {
	data?: PleoOberonAPIExternalCompanyResponseModel | null;
};

export type PleoOberonAPIDataResponseExternalEmployeeResponseModel = {
	data?: PleoOberonAPIExternalEmployeeResponseModel | null;
};

export type PleoOberonAPIDataResponseExternalTeamResponseModel = {
	data?: PleoOberonAPIExternalTeamResponseModel | null;
};

export type PleoOberonAPIDataResponseListExternalTeamMemberResponseModel = {
	data?: Array<PleoOberonAPIExternalTeamMemberResponseModel> | null;
};

/** Address of the company */
export type PleoOberonAPIExternalAddressResponseModel = {
	/** Line 1 of the company address. */
	addressLine1?: string | null;
	/** Line 2 of the company address. */
	addressLine2?: string | null;
	/** Country of the company. */
	country?: string | null;
	/** Locality of the company address. */
	locality?: string | null;
	/** Postal code of the company address. */
	postalCode?: string | null;
	/** Region of the company. */
	region?: string | null;
};

export type PleoOberonAPIExternalCompanyResponseModel = {
	address?: PleoOberonAPIExternalAddressResponseModel | null;
	/** ID of the Company */
	id?: string | null;
	/** Name of the Company */
	name?: string | null;
	/** Organisation ID of the Company */
	organizationId?: string | null;
	/** Registration number of the company */
	registrationNumber?: string | null;
};

export type PleoOberonAPIExternalEmployeeResponseModel = {
	avatar?: PleoOberonAPIAvatar | null;
	/** External ID of the Employee */
	code?: string | null;
	/** Company ID of the Employee */
	companyId?: string | null;
	/** Email of the Employee. For deleted employees, the email is prefixed with __xxxxxx__ (6 characters). */
	email?: string | null;
	/** First name of the Employee */
	firstName?: string | null;
	/** ID of the Employee */
	id?: string | null;
	/** Whether the Employee is deleted. Always false unless the search is performed with includeDeleted=true. */
	isDeleted?: boolean | null;
	/** Job title of the Employee */
	jobTitle?: string | null;
	/** Last name of the Employee */
	lastName?: string | null;
	/** Phone number of the Employee */
	phone?: string | null;
	/** Role of the Employee */
	role?: string | null;
};

export type PleoOberonAPIExternalTeamMemberResponseModel = {
	employeeId?: string | null;
	error?: string | null;
	success?: boolean | null;
};

export type PleoOberonAPIExternalTeamResponseModel = {
	/** External ID of the Team */
	code?: string | null;
	/** Company ID of the Team */
	companyId?: string | null;
	/** Creation date of the Team */
	createdAt?: string | null;
	/** Employee IDs of the Team's employees */
	employees?: Array<string> | null;
	/** ID of the Team */
	id?: string | null;
	/** Name of the Team */
	name?: string | null;
	/** Organisation ID of the Team */
	organizationId?: string | null;
	/** Last update date of the Team */
	updatedAt?: string | null;
};

export type PleoOberonAPIPageOrder = string;

/** Country of registration of the Vendor (ISO 3166-1 alpha-2 country code (2 letters)) */
export type PleoVendorsAPICountryCode = string;

export type PleoVendorsAPICursorPageCurrentRequestInfo = {
	after?: string | null;
	before?: string | null;
	limit?: number | null;
	offset?: number | null;
	parameters?: Record<string, Array<string>> | null;
	sortingKeys?: Array<string> | null;
	sortingOrder?: Array<PleoVendorsAPIPageOrder> | null;
};

export type PleoVendorsAPICursorPageInfo = {
	currentRequestPagination?: PleoVendorsAPICursorPageCurrentRequestInfo | null;
	endCursor?: string | null;
	hasNextPage?: boolean | null;
	hasPreviousPage?: boolean | null;
	startCursor?: string | null;
	total?: number | null;
};

export type PleoVendorsAPICursorPaginatedResponseVendorResponse = {
	data?: Array<PleoVendorsAPIVendorResponse> | null;
	pagination?: PleoVendorsAPICursorPageInfo | null;
};

export type PleoVendorsAPIDataResponseVendorResponse = {
	data?: PleoVendorsAPIVendorResponse | null;
};

export type PleoVendorsAPIPageOrder = string;

export type PleoVendorsAPIVendorResponse = {
	/** The target ERP/accounting system the Vendor is associated with. */
	accountingSystem?: string | null;
	/** Account code assigned to the vendor in the target ERP/accounting system for aiding users in identifying the correct record. */
	code?: string | null;
	/** Pleo's internal identifier for the company the Vendor is associated with. */
	companyId?: string | null;
	country?: PleoVendorsAPICountryCode | null;
	/** The date and time when the vendor was created in Pleo. */
	createdAt?: string | null;
	/** Default currency in which the vendor's financial operations,such as purchases, payments, or invoices, are primarily conducted. (ISO 4217 currency code (3 letters)) */
	defaultCurrency?: string | null;
	/** Unique external identifier of the vendor, assigned by the target ERP/accounting system, used by the client for identification. Can be the same as code if no other identifier is available. */
	externalId?: string | null;
	/** Pleo's internal identifier of the vendor. */
	id?: string | null;
	/** The name field represents the official name of the Vendor as it is recorded in the target ERP/accounting system. This name is used to uniquely identify the vendor within the accounting workflow and is visible to the Pleo bookkeeper. */
	name?: string | null;
	/** Unique identification of a registered vendor in a country. */
	registrationNumber?: string | null;
	state?: PleoVendorsAPIVendorState | null;
	/** VAT/GST/TaxId number of the Vendor. */
	taxRegistrationNumber?: string | null;
	/** The date and time when the vendor details were updated (initially same as createdAt). */
	updatedAt?: string | null;
};

/** Current state of the Vendor. ACTIVE means the vendor is in-sync with target ERP/accounting system. DRAFT means the vendor needs to be created in the target ERP/accounting system. */
export type PleoVendorsAPIVendorState = string;

/** Authentication credentials */
export type PleoWebhookSubscriptionsAPIAuthCredential = {
	/** Password for basic authentication */
	password?: string | null;
	/** Token for bearer authentication */
	token?: string | null;
	/** Username for basic authentication */
	username?: string | null;
};

export type PleoWebhookSubscriptionsAPICursorPageCurrentRequestInfo = {
	after?: string | null;
	before?: string | null;
	limit?: number | null;
	offset?: number | null;
	parameters?: Record<string, Array<string>> | null;
	sortingKeys?: Array<string> | null;
	sortingOrder?: Array<PleoWebhookSubscriptionsAPIPageOrder> | null;
};

export type PleoWebhookSubscriptionsAPICursorPageInfo = {
	currentRequestPagination?: PleoWebhookSubscriptionsAPICursorPageCurrentRequestInfo | null;
	endCursor?: string | null;
	hasNextPage?: boolean | null;
	hasPreviousPage?: boolean | null;
	startCursor?: string | null;
	total?: number | null;
};

export type PleoWebhookSubscriptionsAPICursorPaginatedResponseSubscriptionActivityModel =
	{
		data?: Array<PleoWebhookSubscriptionsAPISubscriptionActivityModel> | null;
		pagination?: PleoWebhookSubscriptionsAPICursorPageInfo | null;
	};

export type PleoWebhookSubscriptionsAPICursorPaginatedResponseSubscriptionModel =
	{
		data?: Array<PleoWebhookSubscriptionsAPISubscriptionModel> | null;
		pagination?: PleoWebhookSubscriptionsAPICursorPageInfo | null;
	};

/** Authentication details for the endpoint */
export type PleoWebhookSubscriptionsAPIEndpointAuth = {
	credentials?: PleoWebhookSubscriptionsAPIAuthCredential | null;
	/** Authentication type for the endpoint. Default is NONE */
	type?: string | null;
};

export type PleoWebhookSubscriptionsAPIPageOrder = string;

export type PleoWebhookSubscriptionsAPISubscriptionActivityModel = {
	/** The identifier of the user who performed the activity */
	actorUrn?: string | null;
	/** The time when the subscription activity was created */
	createdAt?: string | null;
	/** The description of the activity */
	description?: string | null;
	/** The unique identifier of the subscription activity */
	id?: string | null;
	/** The type of the activity performed */
	operationType?: string | null;
	/** The unique identifier of the subscription */
	subscriptionId?: string | null;
};

export type PleoWebhookSubscriptionsAPISubscriptionModel = {
	/** The time when the subscription was created */
	createdAt?: string | null;
	/** Key values as headers to be sent to the webhooks vendor */
	customHeaders?: Record<string, string> | null;
	/** The time when the subscription was deleted */
	deletedAt?: string | null;
	/** The identifier of the user who deleted the subscription */
	deletedBy?: string | null;
	endpointAuth?: PleoWebhookSubscriptionsAPIEndpointAuth | null;
	/** The URL where the events should be sent */
	endpointUrl?: string | null;
	/** The type of the event */
	eventTypes?: Array<string> | null;
	/** The unique identifier of the subscription */
	id?: string | null;
	/** The status of the subscription */
	status?: string | null;
	/** The last time the subscription was updated */
	updatedAt?: string | null;
};

export type PleoWebhookSubscriptionsAPISubscriptionResponse = {
	data?: PleoWebhookSubscriptionsAPISubscriptionModel | null;
};

export type PleoOperationInputs = {
	'accountingEntries.get': {
		/** The specific accounting entry ID that you are looking for. */
		accountingEntryId: string;
		/** Set this to true if you want to include deleted accounting entries. */
		include_deleted?: boolean;
		/** Set this to true to include the accounting entries linked to a per diem in its relatedAccountingEntries. Only applies to accounting entries with family PER_DIEM. */
		include_per_diem_related_entries?: boolean;
	};
	'accountingEntries.search': {
		/** Only return accounting entries that have the specific company ID. Required if partner_id or organization_id is not provided. */
		company_id?: string;
		/** Only return accounting entries that belong to the companies associated. to the given Organization Id. Required if company_id or partner_id is not provided. */
		organization_id?: string;
		/** Lower bound of the page of data to return (cannot be used together with [after]) */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before]) */
		after?: string;
		/** The maximum amount of items to return. Never returns more than 100 items */
		limit?: number;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoGjollAPIPageOrderInput>;
		/** The keys to sort the results by */
		sorting_keys?: Array<PleoGjollAPIAccountingEntriesSortingKeysInput>;
		/** Only return accounting entries that match with the given account IDs. */
		accountIds?: Array<string>;
		/** Return accounting entries that have been recorded prior to the specific bookkeeping date. This value cannot be used with other date search criteria. */
		bookkeepingDateEnd?: string;
		/** Return accounting entries that have been recorded after the specific bookkeeping date. This value cannot be used with any other date search criteria. */
		bookkeepingDateStart?: string;
		/** Only return accounting entries that match with the specific Employee ID. */
		employeeIds?: Array<string>;
		/** Only return accounting entries that match with the specific export status. */
		exportStatus?: Array<PleoGjollAPIExportStatusInput>;
		/** Only return accounting entries that belong to the specific accounting entry families */
		families?: Array<PleoGjollAPIAccountingEntryFamilyInput>;
		/** Only return accounting entries with the given `foreignExtensionId`. This is an auto-generated ID that populates when the Accounting Entries API endpoints interact with other Pleo APIs.' */
		foreignExtensionIds?: Array<string>;
		/** Only return accounting entries with an Account ID assigned */
		hasAccount?: boolean;
		/** Only return Accounting Entries that have bookkeeping date set */
		hasBookkeepingDate?: boolean;
		/** Return accounting entries that have a note */
		hasNote?: boolean;
		/** Include deleted accounting entries */
		includeDeleted: boolean;
		/** Only return accounting entries performed before this date. Cannot be used with any other date filters */
		performedAtEnd?: string;
		/** Only return accounting entries performed after this date. Cannot be used with any other date filters */
		performedAtStart?: string;
		/** Only return accounting entries that match with the specific review status. */
		reviewStatus?: Array<PleoGjollAPIReviewStatusInput>;
		/** Only return accounting entries that have a settled status. */
		settled?: boolean;
		/** Only return accounting entries settled before this date. Cannot be used with any other date filters */
		settledAtEnd?: string;
		/** Only return accounting entries settled after this date. Cannot be used with any other date filters */
		settledAtStart?: string;
		/** Only return accounting entries that match with the specific accounting entry status. */
		status?: Array<PleoGjollAPIAccountingEntryStatusInput>;
		/** Only return accounting entries that belong to the specific sub family. */
		subFamilies?: Array<PleoGjollAPIAccountingEntrySubFamilyInput>;
		/** Only return accounting entries where the given Tag Group IDs do not have a tag value set. */
		tagGroupIdsUnset?: Array<string>;
		/** Only return accounting entries with the given Tag ID. */
		tagRowIds?: Array<string>;
		/** Only return accounting entries that match with the specific tax code IDs */
		taxCodeIds?: Array<string>;
		/** Only return accounting entries with the given Team ID. The Team ID is not the one allocated to an employee, It is allocated to a team of a company. For example, an accounting entry contains the team ID of Design team as the specific entry is associated with the Design team */
		teamIds?: Array<string>;
		/** Only return accounting entries with the given transaction currency codes (ISO 4217). Filters on the original transaction currency of the expense. */
		transactionValueCurrencies?: Array<string>;
	};
	'accounts.create': {
		/** Boolean flag used to determine if the account is archived. */
		archived: boolean;
		/** Account code or number used in the accounting system's chart of accounts. Maximum length: 255 characters. */
		code?: string | null;
		/** Pleo's internal identifier for the company the account is associated with. */
		companyId: string;
		/** Non empty unique external identifier of the account, assigned in the external ERP/accounting system. Can be the same as code if no other identifier is available. Maximum length: 255 characters. */
		externalId: string;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the account. Maximum length: 255 characters. */
		name: string;
		/** The identifier in **the target system** for the tax code the account is associated with. - This is NOT the tax percentage (e.g. 20%) - This is NOT the Pleo UUID of the tax code */
		taxCodeExternalId?: string | null;
	};
	'accounts.createMany': {
		/** Pleo's internal identifier for the company the accounts are associated with. */
		companyId: string;
		/** List of bookkeeping accounts to be created. The number of accounts in the batch must be between 1 and 1000. */
		items: Array<PleoChartofAccountsAPIBookkeepingAccountBatchRequestItemV1Input>;
	};
	'accounts.delete': {
		/** ID of the account to delete. */
		accountId: string;
	};
	'accounts.get': {
		/** ID of the account to retrieve. */
		accountId: string;
	};
	'accounts.search': {
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoChartofAccountsAPIPageOrderInput>;
		/** Filter by archived status. */
		archived?: boolean | null;
		/** Search by code. */
		code?: string | null;
		/** Search by a list of codes. */
		codes?: Array<string | null> | null;
		/** Filter by company ID. */
		companyId: string;
		/** Exclude bookkeeping accounts assigned to a bookkeeping category. */
		excludeIfAssignedToCategory: boolean;
		/** Exclude bookkeeping accounts assigned to a contra account. */
		excludeIfAssignedToContraAccount: boolean;
		/** Search by external id. */
		externalId?: string | null;
		/** Filter by a list of account IDs. */
		ids?: Array<string | null> | null;
		/** Search by name. */
		name?: string | null;
	};
	'accounts.update': {
		/** ID of the account to update. */
		accountId: string;
		/** Boolean flag used to determine if the account is archived. */
		archived: boolean;
		/** Account code or number used in the accounting system's chart of accounts. Maximum length: 255 characters. */
		code?: string | null;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the account. Maximum length: 255 characters. */
		name: string;
		/** The identifier in **the target system** for the tax code the account is associated with. - This is NOT the tax percentage (e.g. 20%) - This is NOT the Pleo UUID of the tax code */
		taxCodeExternalId?: string | null;
	};
	'bookkeepingAggregations.list': {
		/** The company ID */
		company_id: string;
		/** Filter by archived status */
		archived?: boolean;
		/** Whether to include archived bookkeeping categories */
		include_archived_categories?: boolean;
	};
	'bookkeepingCategories.create': {
		/** Pleo's internal identifier of the bookkeeping account the bookkeeping category is associated with. */
		accountId?: string | null;
		/** Boolean flag used to determine if the bookkeeping category is archived. */
		archived: boolean;
		/** Pleo's internal identifier of the bookkeeping category group the bookkeeping category is associated with. */
		categoryGroupId: string;
		/** Pleo's internal identifier of the company the bookkeeping category is associated with. */
		companyId: string;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the bookkeeping category. */
		name: string;
		/** Pleo's internal identifier of the tax code the bookkeeping category is associated with. */
		taxCodeId?: string | null;
	};
	'bookkeepingCategories.delete': {
		/** ID of the bookkeeping category to delete. */
		categoryId: string;
	};
	'bookkeepingCategories.get': {
		/** ID of the bookkeeping category to retrieve. */
		categoryId: string;
	};
	'bookkeepingCategories.search': {
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoChartofAccountsAPIPageOrderInput>;
		/** Filter by a list of bookkeeping account IDs. */
		accountIds?: Array<string | null> | null;
		/** Filter by archived status. */
		archived?: boolean | null;
		/** Filter by a list of bookkeeping category group IDs. */
		categoryGroupIds?: Array<string | null> | null;
		/** Filter by company ID. */
		companyId: string;
		/** Filter by a list of bookkeeping category IDs. */
		ids?: Array<string | null> | null;
		/** Search by bookkeeping category name. */
		name?: string | null;
	};
	'bookkeepingCategories.update': {
		/** ID of the bookkeeping category to update. */
		categoryId: string;
		/** Pleo's internal identifier of the bookkeeping account the bookkeeping category is associated with. */
		accountId?: string | null;
		/** Boolean flag used to determine if the bookkeeping category is archived. */
		archived: boolean;
		/** Pleo's internal identifier of the bookkeeping category group the bookkeeping category is associated with. */
		categoryGroupId: string;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the bookkeeping category. */
		name: string;
		/** Pleo's internal identifier of the tax code the bookkeeping category is associated with. */
		taxCodeId?: string | null;
	};
	'bookkeepingGroups.create': {
		/** Boolean flag used to archive or unarchive a bookkeeping category group (when set to true, bookkeeping category group is neither visible nor usable on the platform). */
		archived: boolean;
		/** Pleo's internal identifier of the company the bookkeeping category group is associated with. */
		companyId: string;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the bookkeeping category group. */
		name: string;
		type: PleoChartofAccountsAPIBookkeepingCategoryGroupTypeRestModelV5Input;
	};
	'bookkeepingGroups.delete': {
		/** ID of the bookkeeping category group to delete. */
		categoryGroupId: string;
	};
	'bookkeepingGroups.get': {
		/** ID of the bookkeeping category group to retrieve. */
		categoryGroupId: string;
	};
	'bookkeepingGroups.search': {
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoChartofAccountsAPIPageOrderInput>;
		/** Filter by archived status. */
		archived?: boolean | null;
		/** Filter by company ID. */
		companyId: string;
		/** Filter by a list of bookkeeping category group IDs. */
		ids?: Array<string | null> | null;
		/** Search by name. */
		name?: string | null;
		/** Filter by a list of bookkeeping category group types. */
		types?: Array<PleoChartofAccountsAPIBookkeepingCategoryGroupTypeRestModelV5Input> | null;
	};
	'bookkeepingGroups.update': {
		/** ID of the bookkeeping category group to update. */
		categoryGroupId: string;
		/** Boolean flag used to archive or unarchive a bookkeeping category group (when set to true, bookkeeping category group is neither visible nor usable on the platform). */
		archived: boolean;
		/** Place for API users to store flexible data. */
		metadata?: Record<string, Record<string, PleoJsonValue> | null> | null;
		/** Name of the bookkeeping category group. */
		name: string;
		type: PleoChartofAccountsAPIBookkeepingCategoryGroupTypeRestModelV5Input;
	};
	'companies.get': {
		/** Enter the company ID. */
		companyId: string;
	};
	'companies.getBalance': {
		/** Identifier of the company for which the balance is being fetched */
		companyId: string;
	};
	'companies.list': {
		/** Enter the organisation ID of the companies you are searching for. Ensure that the access token used for authentication has the correct permissions to search for companies in the given organisation. */
		organization_id?: string;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoOberonAPIPageOrderInput>;
	};
	'credentials.inspect': Record<string, never>;
	'employees.create': {
		/** External ID of the Employee. */
		code?: string;
		/** ID of the company the Employee is created in. Taken from the access token when the token is scoped to a single company, in which case it can be omitted. Required when the token is scoped to an organisation. */
		companyId?: string;
		/** Email of the Employee. The invitation to join Pleo is sent to this address. */
		email: string;
		/** First name of the Employee. Defaults to the email when omitted. */
		firstName?: string;
		/** Whether the Employee can have cards. When true, the company's default spending limits are applied to the Employee. Defaults to false. */
		hasCardAccess?: boolean;
		/** Job title of the Employee. */
		jobTitle?: string;
		/** Last name of the Employee. */
		lastName?: string;
		/** Phone number of the Employee. */
		phone?: string;
	};
	'employees.delete': {
		/** Enter the employee ID. */
		employeeId: string;
	};
	'employees.get': {
		/** Enter the employee ID. */
		employeeId: string;
	};
	'employees.list': {
		/** Enter the company ID of the employees you are searching for. This is not a mandatory parameter; hence, if you do not know the company ID, the response message contains details of all employees to which you have access. If you are searching for employees at the organisation level, ensure that the… */
		companyId?: string;
		/** The email of the Employee you are searching for. */
		email?: string;
		/** The external ID of the Employee you are searching for. */
		code?: string;
		/** Set to true to also return deleted employees. Deleted employees are returned alongside active employees and can be identified by the isDeleted field in the response. The email of a deleted employee is returned with a prefix of the form __xxxxxx__ (for example __abc123__jane@example.com), so… */
		includeDeleted?: boolean;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoOberonAPIPageOrderInput>;
	};
	'employees.update': {
		/** Enter the employee ID. */
		employeeId: string;
		/** External ID of the Employee. Left unchanged when omitted. */
		code?: string;
		/** Email of the Employee. Left unchanged when omitted. */
		email?: string;
		/** First name of the Employee. Left unchanged when omitted. */
		firstName?: string;
		/** Job title of the Employee. Left unchanged when omitted. */
		jobTitle?: string;
		/** Last name of the Employee. Left unchanged when omitted. */
		lastName?: string;
		/** Phone number of the Employee. Left unchanged when omitted. */
		phone?: string;
		/** Role of the Employee. Company employees can be changed between member and owner, bookkeepers between bookkeeper-basic and bookkeeper-extended. Left unchanged when omitted. */
		role?: 'member' | 'owner' | 'bookkeeper-extended' | 'bookkeeper-basic';
	};
	'exportItems.list': {
		/** The Export Job ID in which the accounting entries have been included for export. */
		job_id?: string;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoExportAPIPageOrderInput>;
	};
	'exportJobs.create': {
		/** The IDs of accounting entries that you want to include in the export job for transmission. */
		accountingEntryIds: Array<string>;
		/** The unique company ID for which you want to create the export job. */
		companyId: string;
		/** This is the Pleo unique identifier of the user that initiated the export job. For requests authenticated as an end user, this must be the caller's own employee ID (otherwise the request is rejected with 400 Bad Request); if omitted, it is set to the caller's own employee ID. */
		employeeId?: string | null;
		/** Non-interactive jobs are jobs that are not initiated by a user. These jobs are usually triggered in the background and require no user interaction. Interactive jobs are the opposite. Set this flag to true if the export job is to be initiated by a user. By default, this is set to true. Only… */
		isInteractive?: boolean | null;
		options?: PleoExportAPIOptionsInput;
		/** The target system for this export job, for example, an ERP system or another integrated system. Must match an active Pleo App marketplace installation or currently connected integration for the company; the value is case-insensitive. If omitted, the target system is inferred automatically. */
		targetSystem?: string | null;
	};
	'exportJobs.get': {
		/** Enter the specific export job ID that you are looking for. */
		jobId: string;
	};
	'exportJobs.getItem': {
		company_id?: string;
		accounting_entry_id?: string;
		target_system?: string;
	};
	'exportJobs.list': {
		/** Enter the company ID for which you want to retrieve the list of export jobs processed previously. */
		company_id?: string;
		/** Fetch a list of jobs in specific states. */
		statuses?: Array<PleoExportAPIExportJobStatusInput>;
		/** Restrict the returned export jobs to those recorded against any of the named target systems; the value is case-insensitive. */
		target_systems?: Array<string>;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoExportAPIPageOrderInput>;
	};
	'exportJobs.listItems': {
		/** Enter the specific export job ID to retrieve details about the job items included in this export job. */
		jobId: string;
		/** Enter a status to retrieve a list of export job items in the specified state. */
		status?: PleoExportAPIExportJobItemStatusInput;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoExportAPIPageOrderInput>;
	};
	'exportJobs.recordEvent': {
		event: PleoExportAPIExportJobEventTypeInput;
		/** Reason why the job failed in the case of a failure. Include this only when the export job event has a `failed` status. */
		failureReason?: string;
		failureReasonType?: PleoExportAPIExportJobFailureReasonTypeInput;
		/** Identifier of the job the event is to be processed for. */
		jobId: string;
	};
	'exportJobs.updateItems': {
		/** Export Job ID */
		jobId: string;
		items: Array<PleoExportAPIUpdateExportJobItemV3Input>;
	};
	'receipts.download': {
		/** The specific accounting entry ID that you are looking for. */
		accountingEntryId: string;
		/** The specific receipt ID that you are looking for. */
		receiptId: string;
		file_type?: PleoGjollAPIReceiptFileTypeInput;
	};
	'receipts.list': {
		accountingEntryId: string;
		/** Only return Receipts with the given source. Useful for fetching a list of receipts uploaded via particular sources. */
		source?: Array<PleoGjollAPIReceiptSourceInput>;
		/** Return all receipts with the presigned URL generated for the given file type. Used for fetching receipts with a presigned URL other than the default (ORIGINAL). */
		file_type?: PleoGjollAPIReceiptFileTypeInput;
		/** Lower bound of the page of data to return (cannot be used together with [after]) */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before]) */
		after?: string;
		/** The maximum amount of items to return. Never returns more than 100 items */
		limit?: number;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoGjollAPIPageOrderInput>;
		/** The keys to sort the results by */
		sorting_keys?: Array<PleoGjollAPIReceiptsSortingKeysInput>;
	};
	'receipts.search': {
		/** Return only receipts of the given Company Id. Required if `partner_id` or `organization_id` is not provided. */
		company_id?: string;
		/** Return only receipts of the specific companies associated with the given Partner ID. Required if `company_id` or `organization_id` is not provided. */
		partner_id?: string;
		/** Return only receipts of the specific companies associated with the given Organization ID. Required if `company_id` or `partner_id` is not provided. */
		organization_id?: string;
		/** Lower bound of the page of data to return (cannot be used together with [after]) */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before]) */
		after?: string;
		/** The maximum amount of items to return. Never returns more than 100 items */
		limit?: number;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoGjollAPIPageOrderInput>;
		/** The keys to sort the results by */
		sorting_keys?: Array<PleoGjollAPIReceiptsSortingKeysInput>;
		/** Only return receipts for the given accounting entry ID. */
		accountingEntryIds?: Array<string>;
		/** Only return receipts for the given Employee ID. */
		employeeIds?: Array<string>;
		fileType?: PleoGjollAPIReceiptFileTypeInput;
		/** Include deleted receipts */
		includeDeleted: boolean;
		/** Only return receipts with the given mime type. Useful for fetching a list of receipts uploaded with particular mime types. */
		mimeType?: Array<PleoGjollAPIReceiptMimeTypeInput>;
		/** Only return receipts that are uploaded from the specific source. Useful for fetching a list of receipts uploaded via particular sources. */
		source?: Array<PleoGjollAPIReceiptSourceInput>;
	};
	'subscriptions.create': {
		/** Key values as headers to be sent to the webhooks vendor */
		customHeaders?: Record<string, string>;
		endpointAuth?: PleoWebhookSubscriptionsAPIEndpointAuthInput;
		/** The URL where the events should be sent */
		endpointUrl: string;
		/** Name of the event types you wish to subscribe to. Possible values can be found in the EventType enum. */
		eventTypes: Array<string>;
		/** Status of subscription */
		status?: 'INACTIVE' | 'ACTIVE';
	};
	'subscriptions.delete': {
		/** The unique identifier of the subscription */
		id: string;
	};
	'subscriptions.get': {
		/** The unique identifier of the subscription */
		id: string;
	};
	'subscriptions.list': {
		/** Filters subscriptions by status. If the value is null, all subscriptions for the specific event types (registered for the specific company or organisation by the third party application) are returned. */
		status?: string;
		/** Filters subscriptions by versioned event types. If the value is null, all subscriptions for the specific event types (registered for the specific company or organisation by the third party application) are returned. */
		event_types?: Array<string>;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoWebhookSubscriptionsAPIPageOrderInput>;
	};
	'subscriptions.listActivities': {
		/** The unique identifier of the subscription */
		id: string;
		/** Filters subscriptions by operationTypes. If the value is null, all subscription activities for the specified subscriptionId are returned. */
		operation_types?: Array<'CREATE' | 'UPDATE' | 'DELETE'>;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoWebhookSubscriptionsAPIPageOrderInput>;
	};
	'subscriptions.update': {
		/** The unique identifier of the subscription */
		id: string;
		/** Key values as headers to be sent to the webhooks vendor */
		customHeaders?: Record<string, string>;
		endpointAuth?: PleoWebhookSubscriptionsAPIEndpointAuthInput;
		/** The URL where the events should be sent */
		endpointUrl: string;
		/** Name of the event types you wish to subscribe to. Possible values can be found in the EventType enum. */
		eventTypes: Array<string>;
		/** Status of subscription */
		status?: 'INACTIVE' | 'ACTIVE';
	};
	'tagAggregations.getGroup': {
		/** Unique identifier of the tag group to retrieve. */
		groupId: string;
	};
	'tagAggregations.listGroups': {
		/** Enter the company ID whose tag groups you are searching for. Required if organization_id is not provided. If you enter both company_id and organization_id, the company_id is used to filter the tag groups. */
		company_id?: string;
		/** Enter the organization ID whose tag groups you are searching for. Required if company_id is not provided. If you enter both company_id and organization_id, the company_id is used to filter the tag groups. */
		organization_id?: string;
		/** Enter the list of tag groups IDs that you are searching for. */
		tag_group_ids?: Array<string>;
	};
	'tagAggregations.searchTags': {
		/** Unique identifier of the company whose tags you are searching for. */
		company_id?: string;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoGjollAPIPageOrderInput>;
		/** True if only archived tags should be returned, False if only non-archived tags should be returned. if provided, includeArchived flag will be ignored. If not provided or null, archived and non-archived tags will be returned depending on the includeArchived flag. */
		archived?: boolean;
		/** Boolean flag to determine whether archived tags should be included. If not provided, only non-archived tags will be returned. */
		includeArchived?: boolean;
		/** List of tag group IDs that you are searching for. */
		tagGroupIds?: Array<string>;
		/** List of tag IDs that you are searching for. */
		tagIds?: Array<string>;
		/** Free text search for tags by name. */
		textSearch?: string;
	};
	'tagDimensions.create': {
		tagId: string;
		dimensionId: string;
		value: string;
	};
	'tagDimensions.delete': {
		tagId: string;
		dimensionId: string;
	};
	'tagDimensions.get': {
		tagId: string;
		dimensionId: string;
	};
	'tagDimensions.list': {
		tagId: string;
	};
	'tagDimensions.update': {
		tagId: string;
		dimensionId: string;
		value: string;
	};
	'tagGroupDimensions.create': {
		/** Unique identifier of the tag group this dimension will be associated with. */
		groupId: string;
		/** Code used in the external ERP/accounting system to identify the tag group dimension. */
		code: string;
		/** This field is no longer in use. The display order of a new tag group dimension is now managed by the highest column order value. */
		displayOrder?: number | null;
		/** User readable name of the tag group dimension. */
		name: string;
		/** Determines if this tag group dimension is displayed in the UI. */
		visible: boolean;
	};
	'tagGroupDimensions.delete': {
		/** Unique identifier of the tag group this dimension belongs to. */
		groupId: string;
		/** Unique identifier of the tag group dimension to be deleted. */
		dimensionId: string;
	};
	'tagGroupDimensions.get': {
		/** Unique identifier of the tag group this dimension belongs to. */
		groupId: string;
		/** Unique identifier of the tag group dimension to be retrieved. */
		dimensionId: string;
	};
	'tagGroupDimensions.list': {
		/** Unique identifier of the tag group to fetch dimensions for. */
		groupId: string;
	};
	'tagGroupDimensions.update': {
		/** Unique identifier of the tag group this dimension belongs to. */
		groupId: string;
		/** Unique identifier of the tag group dimension to be updated. */
		dimensionId: string;
		/** Code used in the external ERP/accounting system to identify the tag group dimension. */
		code: string;
		/** Numerical value assigned to the tag group dimension to determine the display position. */
		displayOrder: number;
		/** User readable name of the tag group dimension. */
		name: string;
		/** Determines if this tag group dimension is displayed in the UI. */
		visible: boolean;
	};
	'tagGroups.create': {
		/** Unique identifier of the company the tag group will be associated with. */
		company_id?: string;
		/** Boolean flag used to determine whether the tag group is archived. */
		archived: boolean;
		/** Code used in the external ERP/accounting system to identify the tag group. */
		code: string;
		/** Place to store additional information about the tag group. */
		metadata?: Record<string, string>;
		/** User readable name of the tag group. */
		name: string;
	};
	'tagGroups.delete': {
		/** Unique identifier of the tag group to delete. */
		groupId: string;
	};
	'tagGroups.get': {
		/** Unique identifier of the tag group to retrieve. */
		groupId: string;
	};
	'tagGroups.list': {
		/** Enter the company ID whose tag groups you are searching for. Required if organization_id is not provided. If you enter both company_id and organization_id, the company_id is used to filter the tag groups. */
		company_id?: string;
		/** Enter the organization ID whose tag groups you are searching for. Required if company_id is not provided. If you enter both company_id and organization_id, the company_id is used to filter the tag groups. */
		organization_id?: string;
		include_archived?: boolean;
		include_tags_count?: boolean;
	};
	'tagGroups.update': {
		/** Unique identifier of the tag group to update. */
		groupId: string;
		/** Boolean flag used to determine whether the tag group is archived. */
		archived: boolean;
		/** Code used in the external ERP/accounting system to identify the tag group. */
		code: string;
		/** Place to store additional information about the tag group. */
		metadata: Record<string, string>;
		/** User readable name of the tag group. */
		name: string;
	};
	'tags.archiveMany': {
		archived: boolean;
		companyId: string;
		/** IDs of tags to update */
		tagIds: Array<string>;
	};
	'tags.create': {
		/** Unique identifier of the tag group. */
		groupId: string;
		/** Boolean flag used to determine whether the tag is archived. */
		archived: boolean;
		/** Code used in the external ERP/accounting system to identify the tag. */
		code: string;
		/** User readable name of the tag. */
		name?: string;
		/** Dimension values outside the two main dimensions ordered by display order. Values not provided will be given empty values.Values will be ignored if there is not enough dimensions to add them to. */
		otherDimensionValues?: Array<string>;
	};
	'tags.delete': {
		/** Unique identifier of the tag to delete. */
		tagId: string;
	};
	'tags.deleteMany': {
		companyId: string;
		/** IDs of tags to delete */
		tagIds: Array<string>;
	};
	'tags.get': {
		/** Unique identifier of the tag to retrieve. */
		tagId: string;
	};
	'tags.listInGroup': {
		/** Unique identifier of the tag group. */
		groupId: string;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoGjollAPIPageOrderInput>;
		/** Boolean flag to determine whether archived tags should be included. */
		include_archived?: boolean;
	};
	'tags.search': {
		/** Unique identifier of the company whose tags you are searching for. */
		company_id?: string;
		organization_id?: string;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoGjollAPIPageOrderInput>;
		/** True if only archived tags should be returned, False if only non-archived tags should be returned. if provided, includeArchived flag will be ignored. If not provided or null, archived and non-archived tags will be returned depending on the includeArchived flag. */
		archived?: boolean;
		/** Boolean flag to determine whether archived tags should be included. If not provided, only non-archived tags will be returned. */
		includeArchived?: boolean;
		/** List of tag group IDs that you are searching for. */
		tagGroupIds?: Array<string>;
		/** List of tag IDs that you are searching for. */
		tagIds?: Array<string>;
		/** Free text search for tags by name. */
		textSearch?: string;
	};
	'tags.update': {
		/** Unique identifier of the tag to update. */
		tagId: string;
		/** Boolean flag used to determine whether the tag is archived. */
		archived: boolean;
		/** Code used in the external ERP/accounting system to identify the tag. */
		code: string;
		/** User readable name of the tag. */
		name?: string;
		/** Dimension values outside the two main dimensions ordered by display order. Values not provided will not be changed.Values will be ignored if there is not enough dimensions to add them to */
		otherDimensionValues?: Array<string>;
	};
	'taxCodes.create': {
		/** Boolean flag used to archive or unarchive a category (when set to true, account is not visible or usable on the platform) */
		archived: boolean;
		/** The accounting system's internal identifier of the tax code */
		code?: string | null;
		/** Company ID the tax code is being created/updated for */
		companyId: string;
		/** Ingoing tax account usually used to account for reverse VAT */
		ingoingTaxAccount?: string | null;
		/** Name of the tax code */
		name: string;
		/** Outgoing tax account usually used to account for reverse VAT */
		outgoingTaxAccount?: string | null;
		/** Percentage rate applied for this tax code (This is represented in decimals and not the percentage. e.g. 20% tax rate would be 0.20) */
		rate: number;
		type: PleoGjollAPITaxCodeTypeModelInput;
	};
	'taxCodes.delete': {
		/** Tax code ID to delete */
		taxCodeId: string;
	};
	'taxCodes.get': {
		/** Tax code ID to fetch */
		taxCodeId: string;
	};
	'taxCodes.search': {
		/** Fetch a list of tax codes for a given company */
		company_id?: string;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoGjollAPIPageOrderInput>;
		/** If set to true will only return tax codes that have been archived, if set to false will only return tax codes that have not been archived. By default,both archived and non-archived tax codes will be returned. */
		archived?: boolean;
		/** Filter by code. */
		code?: string;
		/** Useful for fetching a list of tax codes given a specific list of IDs. */
		taxCodeIds?: Array<string>;
		type?: PleoGjollAPITaxCodeTypeModelInput;
	};
	'taxCodes.update': {
		/** Tax code ID to update */
		taxCodeId: string;
		/** Boolean flag used to archive or unarchive a category (when set to true, account is not visible or usable on the platform) */
		archived: boolean;
		/** The accounting system's internal identifier of the tax code */
		code?: string | null;
		/** Company ID the tax code is being created/updated for */
		companyId: string;
		/** Ingoing tax account usually used to account for reverse VAT */
		ingoingTaxAccount?: string | null;
		/** Name of the tax code */
		name: string;
		/** Outgoing tax account usually used to account for reverse VAT */
		outgoingTaxAccount?: string | null;
		/** Percentage rate applied for this tax code (This is represented in decimals and not the percentage. e.g. 20% tax rate would be 0.20) */
		rate: number;
		type: PleoGjollAPITaxCodeTypeModelInput;
	};
	'teams.addMembers': {
		/** Enter the team ID. */
		teamId: string;
		/** IDs of the Employees to add to the Team. */
		employeeIds: Array<string>;
	};
	'teams.create': {
		/** External ID of the Team */
		code?: string;
		/** ID of the Company to create the Team under. Defaults to the company the access token is scoped to if omitted. Ignored if organizationId is provided. */
		companyId?: string;
		/** Name of the Team */
		name: string;
		/** ID of the Organisation to create the Team under. The access token must be scoped to this organisation. Takes precedence over companyId if both are provided. */
		organizationId?: string;
	};
	'teams.delete': {
		/** Enter the team ID. */
		teamId: string;
	};
	'teams.get': {
		/** Enter the team ID. */
		teamId: string;
	};
	'teams.list': {
		/** Enter the company ID of the teams you are searching for. Ensure that the access token used for authentication has the correct permissions to search for teams in the given company. */
		companyId?: string;
		/** Enter the organisation ID of the teams you are searching for. Ensure that the access token used for authentication has the correct permissions to search for teams in the given organisation. */
		organizationId?: string;
		/** Search for teams that have the given Employee IDs as members. */
		employeeId?: Array<string>;
		/** Search for teams with the given Team IDs. */
		teamId?: Array<string>;
		/** When used along side organizationId, returns all teams in the organisation and all companies in the organisation. */
		includeCompanyTeams?: boolean;
		/** Filter teams by a partial match on the team name. */
		query?: string;
		/** Whether to include the total count of teams matching the search in the response. */
		includeTotal?: boolean;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoOberonAPIPageOrderInput>;
	};
	'teams.removeMember': {
		/** Enter the team ID. */
		teamId: string;
		/** Enter the employee ID. */
		employeeId: string;
	};
	'teams.update': {
		/** Enter the team ID. */
		teamId: string;
		/** External ID of the Team. Set to an empty string ("") to delete the code. Omit the field, or send null, to leave the current code unchanged. */
		code?: string;
		/** Name of the Team. Omit to leave the current name unchanged. */
		name?: string;
	};
	'vendors.activate': {
		/** Pleo's internal identifier of the vendor. */
		id: string;
		/** Account code assigned to the vendor in the target ERP/accounting system for aiding users in identifying the correct record. */
		code?: string;
		/** Unique external identifier of the vendor, assigned by the target ERP/accounting system, used by the client for identification. Can be the same as code if no other identifier is available. */
		externalId: string;
	};
	'vendors.archive': {
		/** Pleo's internal identifier of the vendor. */
		id: string;
	};
	'vendors.create': {
		/** Account code assigned to the vendor in the target ERP/accounting system for aiding users in identifying the correct record. */
		code?: string;
		/** Pleo's internal identifier for the company the Vendor is associated with. */
		companyId: string;
		country?: PleoVendorsAPICountryCodeInput;
		/** Default currency in which the vendor's financial operations,such as purchases, payments, or invoices, are primarily conducted. (ISO 4217 currency code (3 letters)) */
		defaultCurrency: string;
		/** Unique external identifier of the vendor, assigned by the target ERP/accounting system, used by the client for identification. Can be the same as code if no other identifier is available. */
		externalId?: string;
		/** The name field represents the official name of the Vendor as it is recorded in the target ERP/accounting system. This name is used to uniquely identify the vendor within the accounting workflow and is visible to the Pleo bookkeeper. */
		name: string;
		/** Unique identification of a registered vendor in a country. */
		registrationNumber?: string;
		/** VAT/GST/TaxId number of the Vendor. */
		taxRegistrationNumber?: string;
	};
	'vendors.get': {
		/** Enter the specific vendor ID of the record that you want to view in detail. */
		id: string;
	};
	'vendors.search': {
		/** Pleo's internal identifier for the company the Vendor is associated with. */
		company_id: string;
		/** Lower bound of the page of data to return (cannot be used together with [after] or [offset]). */
		before?: string;
		/** Upper bound of the page of data to return (cannot be used together with [before] or [offset]). */
		after?: string;
		/** Offset of the page of data to return (cannot be used together with [before] or [after]). */
		offset?: number;
		/** The maximum amount of items to return. */
		limit?: number;
		/** The keys to sort the results by. */
		sorting_keys?: Array<string>;
		/** The order to sort the results by. Must be the same length as [sortingKeys]; one order per key. */
		sorting_order?: Array<PleoVendorsAPIPageOrderInput>;
		/** Only return Vendors linked to the given target ERP/accounting systems. */
		accountingSystems?: Array<string>;
		/** Only return Vendors with the given vendor codes. */
		codes?: Array<string>;
		/** Only return Vendors with the given country codes. */
		countries?: Array<PleoVendorsAPICountryCodeInput>;
		/** Only return Vendors with the given vendor external ids. */
		externalIds?: Array<string>;
		/** Only return Vendors with the given Vendor Ids. */
		ids?: Array<string>;
		/** The name field represents the official name of the Vendor as it is recorded in the target ERP/accounting system. This name is used to uniquely identify the vendor within the accounting workflow and is visible to the Pleo bookkeeper. */
		name?: string;
		/** Only return Vendors with the given states. */
		states?: Array<PleoVendorsAPIVendorStateInput>;
		/** Only return Vendors with the given Tax Registration Numbers. */
		taxRegistrationNumbers?: Array<string>;
	};
	'vendors.update': {
		/** Pleo's internal identifier of the vendor. */
		id: string;
		/** Account code assigned to the vendor in the target ERP/accounting system for aiding users in identifying the correct record. */
		code?: string;
		/** Pleo's internal identifier for the company the Vendor is associated with. */
		companyId: string;
		country?: PleoVendorsAPICountryCodeInput;
		/** Default currency in which the vendor's financial operations,such as purchases, payments, or invoices, are primarily conducted. (ISO 4217 currency code (3 letters)) */
		defaultCurrency: string;
		/** Unique external identifier of the vendor, assigned by the target ERP/accounting system, used by the client for identification. Can be the same as code if no other identifier is available. */
		externalId: string;
		/** The name field represents the official name of the Vendor as it is recorded in the target ERP/accounting system. This name is used to uniquely identify the vendor within the accounting workflow and is visible to the Pleo bookkeeper. */
		name: string;
		/** Unique identification of a registered vendor in a country. */
		registrationNumber?: string;
		state: PleoVendorsAPIVendorStateInput;
		/** VAT/GST/TaxId number of the Vendor. */
		taxRegistrationNumber?: string;
	};
};

type PleoDocumentedOutputs = {
	'accountingEntries.get': PleoGjollAPIDataResponseAccountingEntryV1;
	'accountingEntries.search': PleoGjollAPICursorPaginatedResponseAccountingEntryV1;
	'accounts.create': PleoChartofAccountsAPIDataResponseBookkeepingAccountRestModelV1;
	'accounts.createMany': PleoChartofAccountsAPIDataResponseBookkeepingAccountBatchCreateResponseV1;
	'accounts.delete': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': PleoChartofAccountsAPIDataResponseBookkeepingAccountRestModelV1;
	'accounts.search': PleoChartofAccountsAPICursorPaginatedResponseBookkeepingAccountRestModelV1;
	'accounts.update': PleoChartofAccountsAPIDataResponseBookkeepingAccountRestModelV1;
	'bookkeepingAggregations.list': PleoChartofAccountsAPIDataResponseListAggregatedBookkeepingCategoryGroupRestModelV1;
	'bookkeepingCategories.create': PleoChartofAccountsAPIDataResponseBookkeepingCategoryRestModelV4;
	'bookkeepingCategories.delete': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'bookkeepingCategories.get': PleoChartofAccountsAPIDataResponseBookkeepingCategoryRestModelV4;
	'bookkeepingCategories.search': PleoChartofAccountsAPICursorPaginatedResponseBookkeepingCategoryRestModelV4;
	'bookkeepingCategories.update': PleoChartofAccountsAPIDataResponseBookkeepingCategoryRestModelV4;
	'bookkeepingGroups.create': PleoChartofAccountsAPIDataResponseBookkeepingCategoryGroupRestModelV5;
	'bookkeepingGroups.delete': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'bookkeepingGroups.get': PleoChartofAccountsAPIDataResponseBookkeepingCategoryGroupRestModelV5;
	'bookkeepingGroups.search': PleoChartofAccountsAPICursorPaginatedResponseBookkeepingCategoryGroupRestModelV5;
	'bookkeepingGroups.update': PleoChartofAccountsAPIDataResponseBookkeepingCategoryGroupRestModelV5;
	'companies.get': PleoOberonAPIDataResponseExternalCompanyResponseModel;
	'companies.getBalance': PleoEMoneyRecordsHubAPIExternalCompanyBalanceResponse;
	'companies.list': PleoOberonAPICursorPaginatedResponseExternalCompanyResponseModel;
	'credentials.inspect': PleoAppMarketplaceAPIExternalClientModelDetails;
	'employees.create': PleoOberonAPIDataResponseExternalEmployeeResponseModel;
	'employees.delete': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'employees.get': PleoOberonAPIDataResponseExternalEmployeeResponseModel;
	'employees.list': PleoOberonAPICursorPaginatedResponseExternalEmployeeResponseModel;
	'employees.update': PleoOberonAPIDataResponseExternalEmployeeResponseModel;
	'exportItems.list': PleoExportAPICursorPaginatedResponseExportItemV3;
	'exportJobs.create': PleoExportAPIDataResponseExportJobV3;
	'exportJobs.get': PleoExportAPIDataResponseExportJobV3;
	'exportJobs.getItem': PleoExportAPIDataResponseExportJobItemV3;
	'exportJobs.list': PleoExportAPICursorPaginatedResponseExportJobV3;
	'exportJobs.listItems': PleoExportAPICursorPaginatedResponseExportJobItemV3;
	'exportJobs.recordEvent': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'exportJobs.updateItems': PleoExportAPIExportJobItemUpdateV3;
	'receipts.download': FileOutput;
	'receipts.list': PleoGjollAPICursorPaginatedResponseReceiptModel;
	'receipts.search': PleoGjollAPICursorPaginatedResponseReceiptModel;
	'subscriptions.create': PleoWebhookSubscriptionsAPISubscriptionResponse;
	'subscriptions.delete': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.get': PleoWebhookSubscriptionsAPISubscriptionResponse;
	'subscriptions.list': PleoWebhookSubscriptionsAPICursorPaginatedResponseSubscriptionModel;
	'subscriptions.listActivities': PleoWebhookSubscriptionsAPICursorPaginatedResponseSubscriptionActivityModel;
	'subscriptions.update': PleoWebhookSubscriptionsAPISubscriptionResponse;
	'tagAggregations.getGroup': PleoGjollAPIDataResponseAggregatedTagGroupModel;
	'tagAggregations.listGroups': PleoGjollAPIDataResponseListAggregatedTagGroupModel;
	'tagAggregations.searchTags': PleoGjollAPICursorPaginatedResponseAggregatedTagModel;
	'tagDimensions.create': PleoGjollAPIDataResponseTagDimensionValueModel;
	'tagDimensions.delete': PleoGjollAPIDataResponseTagDimensionValueModel;
	'tagDimensions.get': PleoGjollAPIDataResponseTagDimensionValueModel;
	'tagDimensions.list': PleoGjollAPIDataResponseListTagDimensionValueModel;
	'tagDimensions.update': PleoGjollAPIDataResponseTagDimensionValueModel;
	'tagGroupDimensions.create': PleoGjollAPIDataResponseTagGroupDimensionModel;
	'tagGroupDimensions.delete': PleoJsonValue;
	'tagGroupDimensions.get': PleoGjollAPIDataResponseTagGroupDimensionModel;
	'tagGroupDimensions.list': PleoGjollAPIDataResponseListTagGroupDimensionModel;
	'tagGroupDimensions.update': PleoGjollAPIDataResponseTagGroupDimensionModel;
	'tagGroups.create': PleoGjollAPIDataResponseTagGroupModel;
	'tagGroups.delete': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'tagGroups.get': PleoGjollAPIDataResponseTagGroupModel;
	'tagGroups.list': PleoGjollAPIDataResponseListTagGroupModel;
	'tagGroups.update': PleoGjollAPIDataResponseTagGroupModel;
	'tags.archiveMany': PleoGjollAPIDataResponseListTagModel;
	'tags.create': PleoGjollAPIDataResponseTagModel;
	'tags.delete': PleoJsonValue;
	'tags.deleteMany': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': PleoGjollAPIDataResponseTagModel;
	'tags.listInGroup': PleoGjollAPICursorPaginatedResponseTagModel;
	'tags.search': PleoGjollAPICursorPaginatedResponseTagModel;
	'tags.update': PleoGjollAPIDataResponseTagModel;
	'taxCodes.create': PleoGjollAPIDataResponseTaxCodeModel;
	'taxCodes.delete': PleoJsonValue;
	'taxCodes.get': PleoGjollAPIDataResponseTaxCodeModel;
	'taxCodes.search': PleoGjollAPICursorPaginatedResponseTaxCodeModel;
	'taxCodes.update': PleoGjollAPIDataResponseTaxCodeModel;
	'teams.addMembers': PleoOberonAPIDataResponseListExternalTeamMemberResponseModel;
	'teams.create': PleoOberonAPIDataResponseExternalTeamResponseModel;
	'teams.delete': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': PleoOberonAPIDataResponseExternalTeamResponseModel;
	'teams.list': PleoOberonAPICursorPaginatedResponseExternalTeamResponseModel;
	'teams.removeMember': boolean;
	'teams.update': PleoOberonAPIDataResponseExternalTeamResponseModel;
	'vendors.activate': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'vendors.archive': {
		/** Pleo accepted the call; it answered with no body. */
		success: true;
	};
	'vendors.create': PleoVendorsAPIDataResponseVendorResponse;
	'vendors.get': PleoVendorsAPIDataResponseVendorResponse;
	'vendors.search': PleoVendorsAPICursorPaginatedResponseVendorResponse;
	'vendors.update': PleoVendorsAPIDataResponseVendorResponse;
};

/** A successful call with an empty body, or a write with an unexpected response. */
export type PleoCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
};
export type PleoOperationOutputs = {
	[Id in PleoOperationId]: PleoDocumentedOutputs[Id] | PleoCompletedResponse;
};
