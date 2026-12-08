// Generated from Plaid's OpenAPI spec (https://github.com/plaid/plaid-openapi/blob/099b26e9895f8b6b99bbc675b066fb505f8bcfb2/2020-09-14.yml,
// fetched 2026-12-08); plaid-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type PlaidJsonValue =
	| null
	| boolean
	| number
	| string
	| PlaidJsonValue[]
	| { [key: string]: PlaidJsonValue | undefined };

export const PLAID_OPERATION_IDS = [
	'accounts.balance.get',
	'accounts.get',
	'assetReport.auditCopy.create',
	'assetReport.auditCopy.remove',
	'assetReport.create',
	'assetReport.filter',
	'assetReport.get',
	'assetReport.pdf.get',
	'assetReport.refresh',
	'assetReport.remove',
	'auth.get',
	'auth.verify',
	'bankTransfer.event.list',
	'bankTransfer.event.sync',
	'beta.webhookEvents.list',
	'consent.events.get',
	'cra.checkReport.create',
	'cra.checkReportBaseReport.get',
	'cra.checkReportIncomeInsights.get',
	'cra.report.create',
	'cra.report.get',
	'cra.servicingSubscription.create',
	'cra.servicingSubscription.delete',
	'cra.servicingSubscription.get',
	'cra.servicingSubscription.list',
	'cra.servicingSubscription.update',
	'credit.bankIncome.get',
	'credit.bankIncomePdf.get',
	'credit.bankStatementsUploads.get',
	'credit.employment.get',
	'credit.payrollIncome.get',
	'credit.payrollIncome.refresh',
	'credit.payrollIncomeParsingConfig.update',
	'credit.payrollIncomeRiskSignals.get',
	'credit.relay.create',
	'credit.relay.get',
	'credit.relay.refresh',
	'credit.relay.remove',
	'credit.sessions.get',
	'dashboardUser.get',
	'dashboardUser.list',
	'identity.documentsUploads.get',
	'identity.get',
	'identity.listMatches',
	'identity.match',
	'identityVerification.create',
	'identityVerification.get',
	'identityVerification.list',
	'identityVerification.retry',
	'institutions.getById',
	'institutions.list',
	'institutions.search',
	'investments.auth.get',
	'investments.holdings.get',
	'investments.refresh',
	'investments.transactions.get',
	'item.accessToken.invalidate',
	'item.get',
	'item.publicToken.exchange',
	'item.remove',
	'item.webhook.update',
	'liabilities.get',
	'link.token.create',
	'link.token.get',
	'oauth.introspect',
	'oauth.revoke',
	'oauth.token',
	'paymentInitiation.consent.create',
	'paymentInitiation.consent.get',
	'paymentInitiation.consent.revoke',
	'paymentInitiation.consentPayment.execute',
	'paymentInitiation.payment.create',
	'paymentInitiation.payment.get',
	'paymentInitiation.payment.list',
	'paymentInitiation.payment.reverse',
	'paymentInitiation.recipient.create',
	'paymentInitiation.recipient.get',
	'paymentInitiation.recipient.list',
	'processor.stripeBankAccountToken.create',
	'processor.token.create',
	'processor.tokenPermissions.get',
	'processor.tokenPermissions.set',
	'processor.tokenWebhook.update',
	'sandbox.craCashflowUpdates.update',
	'sandbox.craServicing.simulate',
	'sandbox.income.fireWebhook',
	'sandbox.item.fireWebhook',
	'sandbox.item.resetLogin',
	'sandbox.item.setVerificationStatus',
	'sandbox.payment.simulate',
	'sandbox.processorToken.create',
	'sandbox.publicToken.create',
	'sandbox.transactions.create',
	'sandbox.transfer.fireWebhook',
	'sandbox.transfer.simulate',
	'sandbox.transferLedger.simulateAvailable',
	'sandbox.transferLedgerDeposit.simulate',
	'sandbox.transferLedgerWithdraw.simulate',
	'sandbox.transferRefund.simulate',
	'sandbox.transferTestClock.advance',
	'sandbox.transferTestClock.create',
	'sandbox.transferTestClock.get',
	'sandbox.transferTestClock.list',
	'sandbox.user.fireWebhook',
	'sandbox.user.resetLogin',
	'session.token.create',
	'signal.decision.report',
	'signal.evaluate',
	'signal.prepare',
	'signal.return.report',
	'statements.download',
	'statements.list',
	'statements.refresh',
	'transactions.enrich',
	'transactions.get',
	'transactions.recurring.get',
	'transactions.refresh',
	'transactions.sync',
	'transfer.authorization.cancel',
	'transfer.authorization.create',
	'transfer.cancel',
	'transfer.capabilities.get',
	'transfer.configuration.get',
	'transfer.create',
	'transfer.event.list',
	'transfer.event.sync',
	'transfer.get',
	'transfer.intent.create',
	'transfer.intent.get',
	'transfer.ledger.deposit',
	'transfer.ledger.distribute',
	'transfer.ledger.get',
	'transfer.ledger.withdraw',
	'transfer.ledgerEvent.list',
	'transfer.list',
	'transfer.metrics.get',
	'transfer.migrateAccount',
	'transfer.originator.get',
	'transfer.originator.list',
	'transfer.originatorFundingAccount.create',
	'transfer.platformOriginator.create',
	'transfer.platformPerson.create',
	'transfer.platformRequirement.submit',
	'transfer.recurring.cancel',
	'transfer.recurring.create',
	'transfer.recurring.get',
	'transfer.recurring.list',
	'transfer.refund.cancel',
	'transfer.refund.create',
	'transfer.refund.get',
	'transfer.sweep.get',
	'transfer.sweep.list',
	'user.create',
	'user.get',
	'user.items.associate',
	'user.items.get',
	'user.items.remove',
	'user.products.terminate',
	'user.transferLimits.get',
	'user.update',
	'userAccount.session.get',
	'wallet.create',
	'wallet.get',
	'wallet.list',
	'wallet.transaction.execute',
	'wallet.transaction.get',
	'wallet.transaction.list',
	'watchlistScreening.entity.create',
	'watchlistScreening.entity.get',
	'watchlistScreening.entity.list',
	'watchlistScreening.entity.update',
	'watchlistScreening.entityHistory.list',
	'watchlistScreening.entityHit.list',
	'watchlistScreening.entityProgram.get',
	'watchlistScreening.entityProgram.list',
	'watchlistScreening.entityReview.create',
	'watchlistScreening.entityReview.list',
	'watchlistScreening.individual.create',
	'watchlistScreening.individual.get',
	'watchlistScreening.individual.list',
	'watchlistScreening.individual.update',
	'watchlistScreening.individualHistory.list',
	'watchlistScreening.individualHit.list',
	'watchlistScreening.individualProgram.get',
	'watchlistScreening.individualProgram.list',
	'watchlistScreening.individualReview.create',
	'watchlistScreening.individualReview.list',
	'webhookVerificationKey.get',
] as const;

export type PlaidOperationId = (typeof PLAID_OPERATION_IDS)[number];

/** Specifies the use case of the transfer. Required for transfers on an ACH network. For more details, see [ACH SEC codes](https://plaid.com/docs/transfer/creating-transfers/#ach-sec-codes). Codes supported for credits: `ccd`, `ppd` Codes supported for debits: `ccd`, `ppd`, `tel`, `web` `"ccd"` -… */
export type PlaidACHClassInput = 'ccd' | 'ppd' | 'tel' | 'web';

/** The access token associated with the Item for which data is being requested. */
export type PlaidAccessTokenInput = string;

/** Optional parameters to `/accounts/balance/get`. */
export type PlaidAccountsBalanceGetRequestOptionsInput = {
	/** A list of `account_ids` to retrieve for the Item. The default value is `null`. Note: An error will be returned if a provided `account_id` is not associated with the Item. */
	account_ids?: Array<string>;
	min_last_updated_datetime?: PlaidMinLastUpdatedDatetimeInput;
};

/** An optional object to filter `/accounts/get` results. */
export type PlaidAccountsGetRequestOptionsInput = {
	/** An array of `account_ids` to retrieve for the Account. */
	account_ids?: Array<string>;
};

/** Data about the components comprising an address. */
export type PlaidAddressDataInput = {
	/** The full city name */
	city: string | null;
	/** The region or state. In API versions 2018-05-22 and earlier, this field is called `state`. Example: `"NC"` */
	region: string | null;
	/** The full street address Example: `"564 Main Street, APT 15"` */
	street: string | null;
	/** The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`. */
	postal_code: string | null;
	/** The ISO 3166-1 alpha-2 country code */
	country: string | null;
};

/** Data about the components comprising an address. */
export type PlaidAddressDataNotRequiredInput = {
	/** The full city name */
	city?: string | null;
	/** The region or state. In API versions 2018-05-22 and earlier, this field is called `state`. Example: `"NC"` */
	region?: string | null;
	/** The full street address Example: `"564 Main Street, APT 15"` */
	street?: string | null;
	/** The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`. */
	postal_code?: string | null;
	/** The ISO 3166-1 alpha-2 country code */
	country?: string | null;
};

/** Data about the components comprising an address. */
export type PlaidAddressDataNullableNoRequiredFieldsInput =
	| (PlaidAddressDataNotRequiredInput & Record<string, PlaidJsonValue>)
	| null;

/** Add-ons that should be included in the Asset Report. `investments`: The Investments add-on `fast_assets`: The Fast Assets add-on */
export type PlaidAssetReportAddOnsInput = 'investments' | 'fast_assets';

/** An optional object to filter `/asset_report/create` results. If provided, must be non-`null`. The optional `user` object is required for the report to be eligible for Fannie Mae's Day 1 Certainty program. */
export type PlaidAssetReportCreateRequestOptionsInput = {
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
	/** URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready. */
	webhook?: string | null;
	/** true to return balance and identity earlier as a fast report. Defaults to false if omitted. */
	include_fast_report?: boolean | null;
	/** Additional information that can be included in the asset report. Possible values: `"investments"` */
	products?: Array<string>;
	/** A list of add-ons that should be included in the Asset Report. When Fast Assets is requested, Plaid will create two versions of the Asset Report: the Fast Asset Report, which will contain only Identity and Balance information, and the Full Asset Report, which will also contain Transactions… */
	add_ons?: Array<PlaidAssetReportAddOnsInput>;
	user?: PlaidAssetReportUserInput;
	/** By default (`true`), the asynchronous report generation fails unless all Items extract successfully. If set to `false`, the report will still be generated as long as at least one Item extracts successfully; extraction failures on the remaining Items are tolerated. This setting applies only to… */
	require_all_items?: boolean | null;
};

/** An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`. */
export type PlaidAssetReportGetRequestOptionsInput = {
	/** The maximum number of days of history to include in the Asset Report. */
	days_to_include?: number | null;
};

/** An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`. */
export type PlaidAssetReportPDFGetRequestOptionsInput = {
	/** The maximum integer number of days of history to include in the Asset Report. */
	days_to_include?: number | null;
};

/** The `asset_report_token` returned by the original call to `/asset_report/create` */
export type PlaidAssetReportRefreshAssetReportTokenInput = string;

/** An optional object to filter `/asset_report/refresh` results. If provided, cannot be `null`. If not specified, the `options` from the original call to `/asset_report/create` will be used. */
export type PlaidAssetReportRefreshRequestOptionsInput = {
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
	/** URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready. */
	webhook?: string | null;
	user?: PlaidAssetReportUserInput;
};

/** A token that can be provided to endpoints such as `/asset_report/get` or `/asset_report/pdf/get` to fetch or update an Asset Report. */
export type PlaidAssetReportTokenInput = string;

/** A token that can be provided to endpoints such as `/asset_report/get` or `/asset_report/pdf/get` to fetch or update an Asset Report. */
export type PlaidAssetReportTokenNullableInput = string;

/** The user object allows you to provide additional information about the user to be appended to the Asset Report. All fields are optional. The `first_name`, `last_name`, and `ssn` fields are required if you would like the Report to be eligible for Fannie Mae's Day 1 Certainty™ program. */
export type PlaidAssetReportUserInput = {
	/** An identifier you determine and submit for the user. */
	client_user_id?: string | null;
	/** The user's first name. Required for the Fannie Mae Day 1 Certainty™ program. */
	first_name?: string | null;
	/** The user's middle name */
	middle_name?: string | null;
	/** The user's last name. Required for the Fannie Mae Day 1 Certainty™ program. */
	last_name?: string | null;
	/** The user's Social Security Number. Required for the Fannie Mae Day 1 Certainty™ program. Format: "ddd-dd-dddd" */
	ssn?: string | null;
	/** The user's phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis. */
	phone_number?: string | null;
	/** The user's email address. */
	email?: string | null;
};

/** An optional object to filter `/auth/get` results. */
export type PlaidAuthGetRequestOptionsInput = {
	/** A list of `account_ids` to retrieve for the Item. Note: An error will be returned if a provided `account_id` is not associated with the Item. */
	account_ids?: Array<string>;
};

/** ACH numbers for verification via Database Auth */
export type PlaidAuthVerifyNumbersACHInput = {
	/** Account's account number */
	account: string;
	/** Account's routing number */
	routing: string;
};

/** An object containing identifying account numbers for verification via Database Auth */
export type PlaidAuthVerifyRequestNumbersInput = {
	ach: PlaidAuthVerifyNumbersACHInput;
};

/** The type of bank transfer. This will be either `debit` or `credit`. A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account. */
export type PlaidBankTransferEventListBankTransferTypeInput =
	| 'debit'
	| 'credit'
	| null;

/** Indicates the direction of the transfer: `outbound`: for API-initiated transfers `inbound`: for payments received by the FBO account. */
export type PlaidBankTransferEventListDirectionInput =
	| 'inbound'
	| 'outbound'
	| null;

/** The type of event that this bank transfer represents. `pending`: A new transfer was created; it is in the pending state. `cancelled`: The transfer was cancelled by the client. `failed`: The transfer failed, no funds were moved. `posted`: The transfer has been successfully submitted to the… */
export type PlaidBankTransferEventTypeInput =
	| 'pending'
	| 'cancelled'
	| 'failed'
	| 'posted'
	| 'reversed';

/** The version of the Base Report to use. `V1` and `V2` are supported. Defaults to `V1`. */
export type PlaidBaseReportVersionInput = 'V1' | 'V2' | null;

/** Webhook code for a Cash Flow Updates event. */
export type PlaidCashFlowUpdatesEventWebhookCodesInput =
	| 'LARGE_DEPOSIT_DETECTED'
	| 'LOW_BALANCE_DETECTED'
	| 'NEW_LOAN_PAYMENT_DETECTED'
	| 'NSF_OVERDRAFT_DETECTED';

/** The version of cashflow attributes. Required if using Cash Flow Insights. */
export type PlaidCashflowAttributesVersionInput =
	| 'v1.0'
	| 'v2.0'
	| 'CFI1'
	| null;

/** City from the address. A string with at least one non-whitespace alphabetical character, with a max length of 100 characters. */
export type PlaidCityNullableInput = string | null;

/** A client-provided transaction for Plaid to enrich. */
export type PlaidClientProvidedTransactionInput = {
	/** A unique ID for the transaction used to help you tie data back to your systems. */
	id: string;
	/** The Plaid generated ID that identifies the end user for whom you would like to enrich transactions. */
	user_id?: string;
	/** A unique user id used to group transactions for a given user, as a unique identifier from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. */
	client_user_id?: string;
	/** A unique account id used to group transactions for a given account, as a unique identifier from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_account_id`. */
	client_account_id?: string;
	/** The account type associated with the transaction. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
	account_type?: string;
	/** The account subtype associated with the transaction. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
	account_subtype?: string;
	/** The raw description of the transaction. If you have location data in available an unstructured format, it may be appended to the `description` field. */
	description: string;
	/** The absolute value of the transaction (>= 0). When testing Enrich, note that `amount` data should be realistic. Unrealistic or inaccurate `amount` data may result in reduced quality output. */
	amount: number;
	direction: PlaidEnrichTransactionDirectionInput;
	/** The ISO-4217 currency code of the transaction e.g. USD. */
	iso_currency_code: string;
	location?: PlaidClientProvidedTransactionLocationInput;
	/** Merchant category codes (MCCs) are four-digit numbers that describe a merchant's primary business activities. */
	mcc?: string;
	/** The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. */
	date_posted?: string;
};

/** A representation of where a transaction took place. Use this field to pass in structured location information you may have about your transactions. Providing location data is optional but can increase result quality. If you have unstructured location information, it may be appended to the… */
export type PlaidClientProvidedTransactionLocationInput = {
	/** The country where the transaction occurred, formatted as an ISO 3166-1 alpha-2 country code ("US" or "CA"). */
	country?: string;
	/** The region or state where the transaction occurred, formatted as the official two-letter US state or Canadian province postal code, e.g. "CT" or "QC". */
	region?: string;
	/** The city where the transaction occurred. */
	city?: string;
	/** The street address where the transaction occurred. */
	address?: string;
	/** The postal code where the transaction occurred. */
	postal_code?: string;
};

/** A unique ID that identifies the end user in your system. Either a `user_id` or the `client_user_id` must be provided. This ID can also be used to associate user-specific data from other Plaid products. Financial Account Matching requires this field and the `/link/token/create` `client_user_id`… */
export type PlaidClientUserIDInput = string;

/** The identity fields associated with a user. For a user to be eligible for a Plaid Check Consumer Report, all fields are required except `id_numbers`. Providing a partial SSN is strongly recommended, and improves the accuracy of matching user records during compliance processes such as file… */
export type PlaidClientUserIdentityInput = {
	name?: PlaidClientUserIdentityNameInput;
	/** The user's date of birth, to be provided in the format "yyyy-mm-dd". */
	date_of_birth?: string | null;
	/** The user's emails. */
	emails?: Array<PlaidClientUserIdentityEmailInput>;
	/** The user's phone numbers, in E.164 format: +{countrycode}{number}. For example: "+14157452130". Phone numbers provided in other formats will be parsed on a best-effort basis. Phone number input is validated against valid number ranges; number strings that do not match a real-world phone… */
	phone_numbers?: Array<PlaidClientUserIdentityPhoneNumberInput>;
	/** The user's addresses. */
	addresses?: Array<PlaidClientUserIdentityAddressInput>;
	/** The user's ID numbers. */
	id_numbers?: Array<PlaidUserIDNumberInput>;
} | null;

/** User address information. */
export type PlaidClientUserIdentityAddressInput = {
	/** First line of street address. */
	street_1?: string | null;
	/** Second line of street address. */
	street_2?: string | null;
	/** City name. */
	city?: string | null;
	/** State, province or region. */
	region?: string | null;
	/** Country code. */
	country: string;
	/** Postal or ZIP code. */
	postal_code?: string | null;
	/** Indicates whether this is the primary address for the User. */
	primary: boolean;
};

/** User email information. */
export type PlaidClientUserIdentityEmailInput = {
	/** User's email. */
	data: string;
	/** Indicates whether this is the primary email for the User. */
	primary: boolean;
};

/** User name information. */
export type PlaidClientUserIdentityNameInput = {
	/** User's given name. */
	given_name: string;
	/** User's family name. */
	family_name: string;
} | null;

/** User phone number information. */
export type PlaidClientUserIdentityPhoneNumberInput = {
	/** User's phone number. */
	data: string;
	/** Indicates whether this is the primary phone number for the User. */
	primary: boolean;
};

/** A random key provided by the client, per unique consent payment. Maximum of 128 characters. The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a consent payment fails due to a network connection error, you… */
export type PlaidConsentPaymentIdempotencyKeyInput = string;

/** Describes the reason you are generating a Consumer Report for this user. When calling `/link/token/create`, this field is required when using Plaid Check (CRA) products; invalid if not using Plaid Check (CRA) products. `ACCOUNT_REVIEW_CREDIT`: In connection with a consumer credit transaction for… */
export type PlaidConsumerReportPermissiblePurposeInput =
	| 'ACCOUNT_REVIEW_CREDIT'
	| 'ACCOUNT_REVIEW_NON_CREDIT'
	| 'EXTENSION_OF_CREDIT'
	| 'LEGITIMATE_BUSINESS_NEED_TENANT_SCREENING'
	| 'LEGITIMATE_BUSINESS_NEED_OTHER'
	| 'WRITTEN_INSTRUCTION_PREQUALIFICATION'
	| 'WRITTEN_INSTRUCTION_OTHER'
	| 'ELIGIBILITY_FOR_GOVT_BENEFITS'
	| 'INSURANCE_UNDERWRITING'
	| 'SECONDARY_INVESTOR';

/** This field is only used by integrations created before December 10, 2025. All other integrations must use the `identity` object instead. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis). To create a Plaid Check Consumer Report for a user when using a… */
export type PlaidConsumerReportUserIdentityInput = {
	/** The user's first name */
	first_name: string;
	/** The user's last name */
	last_name: string;
	/** The user's phone number, in E.164 format: +{countrycode}{number}. For example: "+14157452130". Phone numbers provided in other formats will be parsed on a best-effort basis. Phone number input is validated against valid number ranges; number strings that do not match a real-world phone numbering… */
	phone_numbers: Array<string>;
	/** The user's emails */
	emails: Array<string>;
	/** The user's full Social Security number. This field should only be provided by lenders intending to share the resulting consumer report with a Government-Sponsored Enterprise (GSE), such as Fannie Mae or Freddie Mac. Format: "ddd-dd-dddd" */
	ssn_full?: string | null;
	/** The last 4 digits of the user's Social Security number. */
	ssn_last_4?: string | null;
	/** To be provided in the format "yyyy-mm-dd". This field is required for all Plaid Check customers. */
	date_of_birth: string | null;
	primary_address: PlaidAddressDataInput;
} | null;

/** ISO-3166-1 alpha-2 country code standard. */
export type PlaidCountryCodeInput =
	| 'US'
	| 'GB'
	| 'ES'
	| 'NL'
	| 'FR'
	| 'IE'
	| 'CA'
	| 'DE'
	| 'IT'
	| 'PL'
	| 'DK'
	| 'NO'
	| 'SE'
	| 'EE'
	| 'LT'
	| 'LV'
	| 'PT'
	| 'BE'
	| 'AT'
	| 'FI';

/** Names the Base Report product at a given version. */
export type PlaidCraBaseReportProductInput = {
	/** The Base Report product discriminator. */
	product: 'cra_base_report';
	version: PlaidCraProductVersionInput;
};

/** The Base Report product at a given version. Base Report accepts no additional configuration today. */
export type PlaidCraBaseReportProductConfigInput = {
	/** The Base Report product discriminator. */
	product: 'cra_base_report';
	version: PlaidCraProductVersionInput;
};

/** Names the Cashflow Insights product at a given version. */
export type PlaidCraCashflowInsightsProductInput = {
	/** The Cashflow Insights product discriminator. */
	product: 'cra_cashflow_insights';
	version: PlaidCraProductVersionInput;
};

/** Defines configuration options to generate a Base Report */
export type PlaidCraCheckReportCreateBaseReportOptionsInput = {
	/** Client-generated identifier, which can be used by lenders to track loan applications. This field is deprecated. Use the `client_report_id` field at the top level of the request instead. */
	client_report_id?: string | null;
	gse_options?: PlaidCraCheckReportGSEOptionsInput;
	/** Indicates that the report must include identity information. If identity information is not available, the report will fail. */
	require_identity?: boolean | null;
	home_lending_report_options?: PlaidCraCheckReportHomeLendingReportOptionsInput;
	/** When set to `true`, this option excludes account transaction records from the Base Report before it is stored. In the `/cra/check_report/base_report/get` response, each account's `transactions` field remains present as an empty array. This option does not affect insight calculations. Omitting… */
	exclude_transactions?: boolean | null;
	base_report_version?: PlaidBaseReportVersionInput;
} | null;

/** Defines configuration options to generate Cashflow Insights */
export type PlaidCraCheckReportCreateCashflowInsightsOptionsInput = {
	attributes_version?: PlaidCashflowAttributesVersionInput;
} | null;

/** Defines configuration options for the Employment Refresh Report. */
export type PlaidCraCheckReportCreateEmploymentRefreshOptionsInput = {
	/** The number of days of data to request for the report. This field is required if an Employment Refresh Report is requested. Maximum is 731. */
	days_requested: number;
} | null;

/** Defines configuration options to generate Income Insights. */
export type PlaidCraCheckReportCreateIncomeInsightsOptionsInput = {
	income_insights_filter?: PlaidIncomeInsightsFilterInput;
	income_insights_version: PlaidIncomeInsightsVersionInput;
} | null;

/** Defines configuration options to generate the LendScore */
export type PlaidCraCheckReportCreateLendScoreOptionsInput = {
	lend_score_version?: PlaidPlaidLendScoreVersionInput;
} | null;

/** Defines configuration options to generate Network Insights */
export type PlaidCraCheckReportCreateNetworkInsightsOptionsInput = {
	network_insights_version?: PlaidNetworkInsightsVersionInput;
} | null;

/** Defines configuration to generate Partner Insights. */
export type PlaidCraCheckReportCreatePartnerInsightsOptionsInput = {
	prism_versions?: PlaidPrismVersionsInput;
	fico?: PlaidCraPartnerInsightsFicoInputInput;
} | null;

/** Specifies options for creating reports that can be shared with GSEs for mortgage verification. */
export type PlaidCraCheckReportGSEOptionsInput = {
	/** Specifies which types of reports should be made available to GSEs. */
	report_types: Array<PlaidGSEReportTypeInput>;
} | null;

/** Options for configuring Home Lending Report (Verification Report) generation. */
export type PlaidCraCheckReportHomeLendingReportOptionsInput = {
	/** Specifies which types of home lending reports to generate. */
	reports_requested: Array<PlaidCraCheckReportVerificationGetReportTypeInput>;
	employment_refresh_options?: PlaidCraCheckReportCreateEmploymentRefreshOptionsInput;
} | null;

/** Deprecated. This field is no longer accepted for new clients (created on or after 2026-07-01). New clients should specify required products when creating the Consumer Report. Existing integrations may continue to pass `options`. */
export type PlaidCraCheckReportIncomeInsightsGetOptionsInput = {
	income_insights_filter?: PlaidIncomeInsightsFilterInput;
	income_insights_version: PlaidIncomeInsightsVersionInput;
} | null;

/** The permissible purpose under the FCRA for retrieving this consumer report. Restricted to permissible purposes related to loan servicing only. Required when `report_id` is provided. */
export type PlaidCraCheckReportPermissiblePurposeInput =
	| 'ACCOUNT_REVIEW_CREDIT'
	| 'ACCOUNT_REVIEW_NON_CREDIT'
	| 'WRITTEN_INSTRUCTION_OTHER'
	| 'SECONDARY_INVESTOR';

/** Type of home lending report. */
export type PlaidCraCheckReportVerificationGetReportTypeInput =
	| 'VOA'
	| 'EMPLOYMENT_REFRESH'
	| 'INCOME';

/** Names the Home Lending product at a given version. */
export type PlaidCraHomeLendingProductInput = {
	/** The Home Lending product discriminator. */
	product: 'cra_home_lending';
	version: PlaidCraProductVersionInput;
};

/** Names the Home Lending VOA product at a given version, with options for selecting the report format. */
export type PlaidCraHomeLendingVoaProductInput = {
	/** The Home Lending VOA product discriminator. */
	product: 'cra_home_lending_voa';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportGetHomeLendingVoaOptionsInput;
};

/** The Home Lending VOA report format. `VOA`: A Verification of Assets report that includes balances, historical balances, owners, transaction history, and report-level attributes. `EMPLOYMENT_REFRESH`: An Employment Refresh report that contains only deposit transactions and basic account information. */
export type PlaidCraHomeLendingVoaReportFormatInput =
	| 'VOA'
	| 'EMPLOYMENT_REFRESH';

/** Names the Income Complete product bundle at a given version. */
export type PlaidCraIncomeCompleteBundleProductInput = {
	/** The Income Complete product discriminator. */
	product: 'cra_income_complete';
	version: PlaidCraProductVersionInput;
};

/** Names the Income Insights product at a given version. */
export type PlaidCraIncomeInsightsProductInput = {
	/** The Income Insights product discriminator. */
	product: 'cra_income_insights';
	version: PlaidCraProductVersionInput;
};

/** The Income Insights product at a given version, together with options for additional configuration. */
export type PlaidCraIncomeInsightsProductConfigInput = {
	/** The Income Insights product discriminator. */
	product: 'cra_income_insights';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraCheckReportCreateIncomeInsightsOptionsInput;
};

/** Names the LendScore Complete product bundle at a given version, with options for selecting LendScore variants. */
export type PlaidCraLendScoreCompleteBundleProductInput = {
	/** The LendScore Complete product discriminator. */
	product: 'cra_lend_score_complete';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportGetLendScoreCompleteOptionsInput;
};

/** Names the LendScore product at a given version, with options for selecting variants. */
export type PlaidCraLendScoreProductInput = {
	/** The LendScore product discriminator. */
	product: 'cra_lend_score';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportGetLendScoreOptionsInput;
};

/** The variant identifier for a LendScore result. */
export type PlaidCraLendScoreVariantInput =
	| 'GENERALIST'
	| 'AUTO'
	| 'MORTGAGE'
	| 'SHORT_TERM_LOANS'
	| 'ARC';

/** Names the Network Insights product at a given version. */
export type PlaidCraNetworkInsightsProductInput = {
	/** The Network Insights product discriminator. */
	product: 'cra_network_insights';
	version: PlaidCraProductVersionInput;
};

/** Details about the base FICO score associated with an UltraFICO® scoring request. */
export type PlaidCraPartnerInsightsBaseFicoScoreInput = {
	bureau: PlaidCraPartnerInsightsBureauInput;
	/** Numeric value of the base FICO score. */
	score: number;
	/** Reason codes associated with the score, in priority order. May contain up to 4 items. */
	reason_codes?: Array<string>;
	/** Deprecated. Use `reason_codes` instead. The first reason code associated with the score. */
	reason_code_1?: string | null;
	/** Deprecated. Use `reason_codes` instead. The second reason code associated with the score. */
	reason_code_2?: string | null;
	/** Deprecated. Use `reason_codes` instead. The third reason code associated with the score. */
	reason_code_3?: string | null;
	/** Deprecated. Use `reason_codes` instead. The fourth reason code associated with the score. */
	reason_code_4?: string | null;
	/** Whether inquiries adversely affected the score but were not represented in one of the four reason codes. Sometimes referred to as the FACTA Flag. */
	did_inquiries_adversely_affect_score?: boolean | null;
	base_fico_score_version: PlaidCraPartnerInsightsBaseFicoScoreVersionInput;
};

/** The version of the base FICO score model. */
export type PlaidCraPartnerInsightsBaseFicoScoreVersionInput =
	| '8'
	| '9'
	| '10'
	| '10T';

/** The credit bureau that provided the base FICO score. */
export type PlaidCraPartnerInsightsBureauInput =
	| 'EQUIFAX'
	| 'EXPERIAN'
	| 'TRANSUNION';

/** Configuration for the FICO products used in the Partner Insights product. */
export type PlaidCraPartnerInsightsFicoInputInput = {
	/** ID provided by FICO that uniquely identifies the lender. Required for UltraFICO® score generation. Sometimes referred to as Lender Org ID. */
	fico_lender_id: string;
	/** Client-generated identifier that uniquely identifies the FICO Application across FICO systems. */
	lender_application_id: string;
	/** A list of UltraFICO® scoring requests. Each request contains all configuration required to generate an UltraFICO score. */
	ultrafico_score_requests: Array<PlaidCraPartnerInsightsUltraFicoScoreRequestInput>;
} | null;

/** Configuration required to generate a single UltraFICO® score. */
export type PlaidCraPartnerInsightsUltraFicoScoreRequestInput = {
	ultrafico_score_version: PlaidCraPartnerInsightsUltraFicoScoreVersionInput;
	/** FICO identifier for a particular scoring request. Should only be provided by FICO as part of the FICO-led flow. */
	fico_scoring_request_id?: string;
	/** Client-generated identifier that can be used to correlate scoring requests with their scoring results. */
	request_correlation_id?: string;
	base_fico_score: PlaidCraPartnerInsightsBaseFicoScoreInput;
};

/** The version of the UltraFICO® score. */
export type PlaidCraPartnerInsightsUltraFicoScoreVersionInput = '1.0';

/** Names the Prism product at a given version. */
export type PlaidCraPrismProductInput = {
	/** The Prism product discriminator. */
	product: 'cra_prism';
	version: PlaidCraProductVersionInput;
};

/** A string that specifies a particular version of a CRA product. */
export type PlaidCraProductVersionInput = string;

/** Names the Qualify product at a given version. */
export type PlaidCraQualifyProductInput = {
	/** The Qualify product discriminator. */
	product: 'cra_qualify';
	version: PlaidCraProductVersionInput;
};

/** The Qualify product at a given version. Qualify accepts no additional configuration today. */
export type PlaidCraQualifyProductConfigInput = {
	/** The Qualify product discriminator. */
	product: 'cra_qualify';
	version: PlaidCraProductVersionInput;
};

/** Configures how the Base Report product is generated. */
export type PlaidCraReportCreateBaseReportOptionsInput = {
	/** Require the report to include identity information. If identity information is not available, report generation fails. */
	require_identity?: boolean | null;
	/** Exclude transactions from the Base Report. Each account's `transactions` field is returned as an empty array. Insights and other products in the report are not affected. */
	exclude_transactions?: boolean | null;
} | null;

/** Requests the given version of the Base Report product, optionally configuring how it is generated. */
export type PlaidCraReportCreateBaseReportProductConfigInput = {
	/** Set to `cra_base_report` to request the Base Report product. */
	product: 'cra_base_report';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportCreateBaseReportOptionsInput;
};

/** Requests the given version of the Cashflow Insights product. Cashflow Insights accepts no additional configuration today. */
export type PlaidCraReportCreateCashflowInsightsProductConfigInput = {
	/** Set to `cra_cashflow_insights` to request the Cashflow Insights product. */
	product: 'cra_cashflow_insights';
	version: PlaidCraProductVersionInput;
};

/** Requests the given version of the Home Lending product. Home Lending accepts no additional configuration today. */
export type PlaidCraReportCreateHomeLendingProductConfigInput = {
	/** Set to `cra_home_lending` to request the Home Lending product. */
	product: 'cra_home_lending';
	version: PlaidCraProductVersionInput;
};

/** Configures how the Home Lending VOA product is generated. */
export type PlaidCraReportCreateHomeLendingVoaOptionsInput = {
	/** The requested report format. Defaults to `VOA` when omitted. */
	report_format?: PlaidCraHomeLendingVoaReportFormatInput;
} | null;

/** Requests the given version of the Home Lending VOA product, optionally configuring how it is generated. */
export type PlaidCraReportCreateHomeLendingVoaProductConfigInput = {
	/** Set to `cra_home_lending_voa` to request the Home Lending VOA product. */
	product: 'cra_home_lending_voa';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportCreateHomeLendingVoaOptionsInput;
};

/** Requests the given version of the Income Complete product bundle, optionally configuring how it is generated. Income Complete bundles Income Insights with the Items and accounts used to generate it, which are returned only when the report's `scope` is `CLIENT_USER`. */
export type PlaidCraReportCreateIncomeCompleteBundleProductConfigInput = {
	/** Set to `cra_income_complete` to request the Income Complete product bundle. */
	product: 'cra_income_complete';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportCreateIncomeCompleteOptionsInput;
};

/** Configures how the Income Complete product bundle is generated. */
export type PlaidCraReportCreateIncomeCompleteOptionsInput = {
	income_insights_filter?: PlaidIncomeInsightsFilterInput;
} | null;

/** Configures how the Income Insights product is generated. */
export type PlaidCraReportCreateIncomeInsightsOptionsInput = {
	income_insights_filter?: PlaidIncomeInsightsFilterInput;
} | null;

/** Requests the given version of the Income Insights product, optionally configuring how it is generated. */
export type PlaidCraReportCreateIncomeInsightsProductConfigInput = {
	/** Set to `cra_income_insights` to request the Income Insights product. */
	product: 'cra_income_insights';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportCreateIncomeInsightsOptionsInput;
};

/** Requests the given version of the LendScore Complete product bundle, which combines LendScore with the Cashflow Insights and Network Insights attributes it was computed from. The Items and accounts used to generate it are returned only when the report's `scope` is `CLIENT_USER`. */
export type PlaidCraReportCreateLendScoreCompleteBundleProductConfigInput = {
	/** Set to `cra_lend_score_complete` to request the LendScore Complete product bundle. */
	product: 'cra_lend_score_complete';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportCreateLendScoreCompleteOptionsInput;
};

/** Configures how the LendScore Complete product bundle is generated. */
export type PlaidCraReportCreateLendScoreCompleteOptionsInput = {
	/** The LendScore variants to generate. If omitted or empty, only `GENERALIST` is generated. When specified, `GENERALIST` must be included. A variant listed more than once is generated once. Only supported for LendScore Complete version `V2`. */
	variants?: Array<PlaidCraLendScoreVariantInput>;
} | null;

/** Configures how the LendScore product is generated. */
export type PlaidCraReportCreateLendScoreOptionsInput = {
	/** The LendScore variants to generate. If omitted or empty, only `GENERALIST` is generated. When specified, `GENERALIST` must be included. A variant listed more than once is generated once. Only supported for version `V2`. */
	variants?: Array<PlaidCraLendScoreVariantInput>;
} | null;

/** Requests the given version of the LendScore product, optionally configuring how it is generated. */
export type PlaidCraReportCreateLendScoreProductConfigInput = {
	/** Set to `cra_lend_score` to request the LendScore product. */
	product: 'cra_lend_score';
	version: PlaidCraProductVersionInput;
	options?: PlaidCraReportCreateLendScoreOptionsInput;
};

/** Requests the given version of the Network Insights product. Network Insights accepts no additional configuration today. */
export type PlaidCraReportCreateNetworkInsightsProductConfigInput = {
	/** Set to `cra_network_insights` to request the Network Insights product. */
	product: 'cra_network_insights';
	version: PlaidCraProductVersionInput;
};

/** The version of Prism CashScore to evaluate. Omit to not evaluate CashScore. */
export type PlaidCraReportCreatePrismCashScoreVersionInput =
	| '4.1'
	| '4'
	| '3'
	| null;

/** The version of Prism Detect to evaluate. Omit to not evaluate Detect. */
export type PlaidCraReportCreatePrismDetectVersionInput = '4.1' | '4' | null;

/** The version of Prism Extend to evaluate. Omit to not evaluate Extend. */
export type PlaidCraReportCreatePrismExtendVersionInput = '4.1' | '4' | null;

/** The version of Prism Insights to evaluate. Omit to not evaluate Insights. */
export type PlaidCraReportCreatePrismInsightsVersionInput =
	| '4.1'
	| '4'
	| '3'
	| null;

/** Selects which Prism products to evaluate and at which version. A product whose version is omitted is not evaluated, so at least one version must be set. */
export type PlaidCraReportCreatePrismOptionsInput = {
	cashscore?: PlaidCraReportCreatePrismCashScoreVersionInput;
	insights?: PlaidCraReportCreatePrismInsightsVersionInput;
	detect?: PlaidCraReportCreatePrismDetectVersionInput;
	extend?: PlaidCraReportCreatePrismExtendVersionInput;
};

/** Requests the given version of the Prism product and selects which Prism products to evaluate. */
export type PlaidCraReportCreatePrismProductConfigInput = {
	/** Set to `cra_prism` to request the Prism product. */
	product: 'cra_prism';
	version: PlaidCraProductVersionInput;
	options: PlaidCraReportCreatePrismOptionsInput;
};

/** Requests the given version of the Qualify product. Qualify accepts no additional configuration today. */
export type PlaidCraReportCreateQualifyProductConfigInput = {
	/** Set to `cra_qualify` to request the Qualify product. */
	product: 'cra_qualify';
	version: PlaidCraProductVersionInput;
};

/** The base FICO score used for an UltraFICO scoring request. */
export type PlaidCraReportCreateUltraFicoBaseFicoScoreInput = {
	bureau: PlaidCraUltraFicoBureauInput;
	/** The numeric base FICO score. */
	score: number;
	/** The reason codes associated with the score, in priority order. */
	reason_codes: Array<string>;
	/** Whether inquiries adversely affected the score but were not represented in the reason codes. Sometimes referred to as the FACTA Flag. */
	did_inquiries_adversely_affect_score?: boolean | null;
	base_fico_score_version: PlaidCraUltraFicoBaseFicoScoreVersionInput;
};

/** Configures the UltraFICO scores to generate. */
export type PlaidCraReportCreateUltraFicoOptionsInput = {
	/** The FICO-provided identifier for the lender, sometimes called the Lender Org ID. */
	fico_lender_id: string;
	/** Client-generated identifier for the application across FICO systems. */
	lender_application_id: string;
	/** The UltraFICO scoring requests to evaluate. */
	ultrafico_score_requests: Array<PlaidCraReportCreateUltraFicoScoreRequestInput>;
};

/** Requests the given version of the UltraFICO product and configures the scores to generate. */
export type PlaidCraReportCreateUltraFicoProductConfigInput = {
	/** Set to `cra_ultrafico` to request UltraFICO. */
	product: 'cra_ultrafico';
	version: PlaidCraProductVersionInput;
	options: PlaidCraReportCreateUltraFicoOptionsInput;
};

/** Configuration for one UltraFICO scoring request. */
export type PlaidCraReportCreateUltraFicoScoreRequestInput = {
	ultrafico_score_version: PlaidCraUltraFicoScoreVersionInput;
	/** Client-generated identifier used to correlate a scoring request with its result. */
	request_correlation_id?: string;
	/** FICO-provided identifier for a scoring request. Only provide this for a FICO-led flow. */
	fico_scoring_request_id?: string;
	base_fico_score: PlaidCraReportCreateUltraFicoBaseFicoScoreInput;
};

/** The stage in the credit or other eligibility decisioning lifecycle for which a given report will be utilized. Allowable permissible purposes for `PREQUALIFICATION`: - `WRITTEN_INSTRUCTION_PREQUALIFICATION` Allowable permissible purposes for `DECISIONING`: - `ELIGIBILITY_FOR_GOVT_BENEFITS` -… */
export type PlaidCraReportDecisionStageInput =
	| 'PREQUALIFICATION'
	| 'DECISIONING'
	| 'SERVICING';

/** Configures which Home Lending VOA report format is retrieved. Omit when retrieving a report generated by `/cra/report/create` or `/link/token/create`; the report is returned with the options it was generated with. */
export type PlaidCraReportGetHomeLendingVoaOptionsInput = {
	/** The requested report format. Defaults to `VOA` when omitted. */
	report_format?: PlaidCraHomeLendingVoaReportFormatInput;
} | null;

/** Configures which LendScore variants are retrieved with the LendScore Complete product bundle. Omit when retrieving a report generated by `/cra/report/create` or `/link/token/create`; the report is returned with the options it was generated with. */
export type PlaidCraReportGetLendScoreCompleteOptionsInput = {
	/** The LendScore variants to retrieve. If omitted or empty, `GENERALIST` is returned. When specified, `GENERALIST` must be included. A variant listed more than once is returned once. Only supported for LendScore Complete version `V2`. */
	variants?: Array<PlaidCraLendScoreVariantInput>;
} | null;

/** Configures which LendScore variants are retrieved. Omit when retrieving a report generated by `/cra/report/create` or `/link/token/create`; the report is returned with the options it was generated with. */
export type PlaidCraReportGetLendScoreOptionsInput = {
	/** The LendScore variants to retrieve. If omitted or empty, `GENERALIST` is returned. When specified, `GENERALIST` must be included. A variant listed more than once is returned once. Only supported for version `V2`. */
	variants?: Array<PlaidCraLendScoreVariantInput>;
} | null;

/** CraReportGetRequestProduct specifies one product and version requested from `/cra/report/get`, selected by the `product` discriminator. */
export type PlaidCraReportGetRequestProductInput =
	| PlaidCraQualifyProductInput
	| PlaidCraIncomeInsightsProductInput
	| PlaidCraHomeLendingProductInput
	| PlaidCraHomeLendingVoaProductInput
	| PlaidCraBaseReportProductInput
	| PlaidCraLendScoreProductInput
	| PlaidCraCashflowInsightsProductInput
	| PlaidCraNetworkInsightsProductInput
	| PlaidCraLendScoreCompleteBundleProductInput
	| PlaidCraIncomeCompleteBundleProductInput
	| PlaidCraPrismProductInput
	| PlaidCraUltraFicoProductInput;

/** A unique ID identifying a Consumer Report. Like all Plaid identifiers, this ID is case sensitive. */
export type PlaidCraReportIdInput = string;

/** A Plaid Check product and version to generate for the report, with the options that apply to that product, selected by the `product` field. */
export type PlaidCraReportProductInput =
	| PlaidCraReportCreateBaseReportProductConfigInput
	| PlaidCraReportCreateCashflowInsightsProductConfigInput
	| PlaidCraReportCreateHomeLendingProductConfigInput
	| PlaidCraReportCreateHomeLendingVoaProductConfigInput
	| PlaidCraReportCreateIncomeInsightsProductConfigInput
	| PlaidCraReportCreateLendScoreProductConfigInput
	| PlaidCraReportCreateNetworkInsightsProductConfigInput
	| PlaidCraReportCreatePrismProductConfigInput
	| PlaidCraReportCreateUltraFicoProductConfigInput
	| PlaidCraReportCreateQualifyProductConfigInput
	| PlaidCraReportCreateLendScoreCompleteBundleProductConfigInput
	| PlaidCraReportCreateIncomeCompleteBundleProductConfigInput;

/** Determines whose items are used. `PLAID_NETWORK` (default) uses the Plaid Network view of the user's profile. `CLIENT_USER` uses only the items linked by this client. */
export type PlaidCraReportScopeInput = 'PLAID_NETWORK' | 'CLIENT_USER';

/** The name of a field that can be reset back to its default value. */
export type PlaidCraServicingSubscriptionUpdateRequestResettableFieldInput =
	'webhook';

/** A list of fields to reset back to their default value. Fields named here take precedence over any value provided for the same field elsewhere in the request. */
export type PlaidCraServicingSubscriptionUpdateRequestResettableFieldListInput =
	Array<PlaidCraServicingSubscriptionUpdateRequestResettableFieldInput> | null;

/** The cadence at which products are generated and webhooks are fired. Required when `scope` is `CLIENT_USER`; must be null or omitted when `scope` is `PLAID_NETWORK`. If the Qualify product is requested, cadence must be null or omitted, because Qualify's generation cadence is controlled by Plaid. */
export type PlaidCraSubscriptionCadenceInput = 'DAILY' | null;

/** A CRA servicing subscription identifier, in the format `cra-sub-<environment>-<uuid>`. */
export type PlaidCraSubscriptionIDInput = string;

/** A product and its configuration, for use with CRA servicing subscription endpoints. */
export type PlaidCraSubscriptionProductConfigInput =
	| PlaidCraQualifyProductConfigInput
	| PlaidCraBaseReportProductConfigInput
	| PlaidCraIncomeInsightsProductConfigInput;

/** The version of the base FICO score model. */
export type PlaidCraUltraFicoBaseFicoScoreVersionInput =
	| '8'
	| '9'
	| '10'
	| '10T';

/** The credit bureau that provided the base FICO score. */
export type PlaidCraUltraFicoBureauInput =
	| 'EQUIFAX'
	| 'EXPERIAN'
	| 'TRANSUNION';

/** Names the UltraFICO product at a given version. */
export type PlaidCraUltraFicoProductInput = {
	/** The UltraFICO product discriminator. */
	product: 'cra_ultrafico';
	version: PlaidCraProductVersionInput;
};

/** The version of the UltraFICO score. */
export type PlaidCraUltraFicoScoreVersionInput = '1.0';

/** The tier of the user. */
export type PlaidCraUserTierInput = 'free' | 'paid' | null;

/** Valid account subtypes for credit accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-credit). */
export type PlaidCreditAccountSubtypeInput = 'credit card' | 'paypal' | 'all';

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidCreditAccountSubtypesInput =
	Array<PlaidCreditAccountSubtypeInput>;

/** An optional object for `/credit/bank_income/get` request options. */
export type PlaidCreditBankIncomeGetRequestOptionsInput = {
	/** How many Bank Income Reports should be fetched. Multiple reports may be available if the report has been re-created or refreshed. If more than one report is available, the most recent reports will be returned first. */
	count?: number;
};

/** An optional object for `/credit/bank_statements/uploads/get` request options. */
export type PlaidCreditBankStatementsUploadsGetRequestOptionsInput = {
	/** An array of `item_id`s whose bank statements information is returned. Each `item_id` should uniquely identify a bank statements uploaded item. If this field is not provided, all `item_id`s associated with the user will be returned in the response. */
	item_ids?: Array<string>;
};

/** A filter to apply to `credit`-type accounts */
export type PlaidCreditFilterInput = {
	account_subtypes: PlaidCreditAccountSubtypesInput;
};

/** An optional object for `/credit/payroll_income/get` request options. */
export type PlaidCreditPayrollIncomeGetRequestOptionsInput = {
	/** An array of `item_id`s whose payroll information is returned. Each `item_id` should uniquely identify a payroll income item. If this field is not provided, all `item_id`s associated with the user will be returned in the response. */
	item_ids?: Array<string>;
};

/** An optional object for `/credit/payroll_income/refresh` request options. */
export type PlaidCreditPayrollIncomeRefreshRequestOptionsInput = {
	/** An array of `item_id`s to be refreshed. Each `item_id` should uniquely identify a payroll income item. If this field is not provided, all `item_id`s associated with the user will be refreshed. */
	item_ids?: Array<string>;
	/** The URL where Plaid will send the payroll income refresh webhook. */
	webhook?: string;
};

/** An identifier that determines which page of results you receive. */
export type PlaidCursorInput = string | null;

/** Data to populate as test transaction data. */
export type PlaidCustomSandboxTransactionInput = {
	/** The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Transaction date must be the present date or a date up to 730 days in the past. Future dates are not allowed. */
	date_transacted: string;
	/** The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Posted date must be the present date or a date up to 730 days in the past. Future dates are not allowed. */
	date_posted: string;
	/** The transaction amount. Can be negative. */
	amount: number;
	/** The transaction description. */
	description: string;
	/** The ISO-4217 format currency code for the transaction. Defaults to USD. */
	iso_currency_code?: string;
	/** The `account_id` of the account to add the transaction to, as returned by `/accounts/get`. If omitted, the transaction is added to the Item's checking account, or, for a custom Sandbox user, to the first depository account listed in its `override_accounts`, or its first account if it has no… */
	account_id?: string;
};

/** ID of the associated user. To retrieve the email address or other details of the person corresponding to this ID, use `/dashboard_user/get`. */
export type PlaidDashboardUserIDInput = string;

/** Valid account subtypes for depository accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-depository). */
export type PlaidDepositoryAccountSubtypeInput =
	| 'checking'
	| 'savings'
	| 'hsa'
	| 'cd'
	| 'money market'
	| 'paypal'
	| 'prepaid'
	| 'cash management'
	| 'ebt'
	| 'limited purpose checking'
	| 'all';

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidDepositoryAccountSubtypesInput =
	Array<PlaidDepositoryAccountSubtypeInput>;

/** A filter to apply to `depository`-type accounts */
export type PlaidDepositoryFilterInput = {
	account_subtypes: PlaidDepositoryAccountSubtypesInput;
	limited_purpose_types?: PlaidLimitedPurposeTypesInput;
};

/** Specifying `user.client_user_id` is deprecated. Please provide `client_user_id` at the root level instead. */
export type PlaidDeprecatedClientUserIDInput = string | null;

/** A valid email address. Must not have leading or trailing spaces and address must be RFC compliant. For more information, see [RFC 3696](https://datatracker.ietf.org/doc/html/rfc3696). */
export type PlaidEmailAddressInput = string;

/** A valid email address. Must not have leading or trailing spaces and address must be RFC compliant. For more information, see [RFC 3696](https://datatracker.ietf.org/doc/html/rfc3696). */
export type PlaidEmailAddressNullableInput = string | null;

/** The types of source employment data that users should be able to share */
export type PlaidEmploymentSourceTypeInput = 'bank' | 'payroll';

/** The direction of the transaction from the perspective of the account holder: `OUTFLOW` - Includes outgoing transfers, purchases, and fees. (Typically represented as a negative value on checking accounts and debit cards and a positive value on credit cards.) `INFLOW` - Includes incoming… */
export type PlaidEnrichTransactionDirectionInput = 'INFLOW' | 'OUTFLOW';

/** ID of the associated entity program. */
export type PlaidEntityWatchlistProgramIDInput = string;

/** ID of the associated entity screening hit. */
export type PlaidEntityWatchlistScreeningHitIDInput = string;

/** ID of the associated entity screening. */
export type PlaidEntityWatchlistScreeningIDInput = string;

/** The name of the organization being screened. Must have at least one alphabetical character, have a maximum length of 100 characters, and not include leading or trailing spaces. */
export type PlaidEntityWatchlistScreeningNameInput = string;

/** Search inputs for creating an entity watchlist screening */
export type PlaidEntityWatchlistSearchTermsInput = {
	entity_watchlist_program_id: PlaidEntityWatchlistProgramIDInput;
	legal_name: PlaidEntityWatchlistScreeningNameInput;
	document_number?: PlaidWatchlistScreeningDocumentValueNullableInput;
	email_address?: PlaidEmailAddressNullableInput;
	country?: PlaidGenericCountryCodeNullableInput;
	phone_number?: PlaidWatchlistScreeningPhoneNumberNullableInput;
	url?: PlaidURLNullableInput;
};

/** (Deprecated) Additional payment consent options. Please use `payer_details` to specify the account. */
export type PlaidExternalPaymentInitiationConsentOptionsInput = {
	/** When `true`, Plaid will attempt to request refund details from the payee's financial institution. Support varies between financial institutions and will not always be available. If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response. */
	request_refund_details?: boolean | null;
	/** The International Bank Account Number (IBAN) for the payer's account. Where possible, the end user will be able to set up payment consent using only the specified bank account if provided. */
	iban?: string | null;
	bacs?: PlaidPaymentInitiationOptionalRestrictionBacsInput;
} | null;

/** Additional payment options */
export type PlaidExternalPaymentOptionsInput = {
	/** When `true`, Plaid will attempt to request refund details from the payee's financial institution. Support varies between financial institutions and will not always be available. If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response. */
	request_refund_details?: boolean | null;
	/** The International Bank Account Number (IBAN) for the payer's account. Where possible, the end user will be able to send payments only from the specified bank account if provided. */
	iban?: string | null;
	bacs?: PlaidPaymentInitiationOptionalRestrictionBacsInput;
	scheme?: PlaidPaymentSchemeInput;
} | null;

/** The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once. */
export type PlaidExternalPaymentScheduleBaseInput = {
	interval?: PlaidPaymentScheduleIntervalInput;
	/** The day of the interval on which to schedule the payment. If the payment interval is weekly, `interval_execution_day` should be an integer from 1 (Monday) to 7 (Sunday). If the payment interval is monthly, `interval_execution_day` should be an integer indicating which day of the month to make… */
	interval_execution_day?: number;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will begin on the first `interval_execution_day` on or after the `start_date`. If the first `interval_execution_day` on or after the start date is also the same day that… */
	start_date?: string;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will end on the last `interval_execution_day` on or before the `end_date`. If the only `interval_execution_day` between the start date and the end date (inclusive) is also the same day that… */
	end_date?: string | null;
	/** The start date sent to the bank after adjusting for holidays or weekends. Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, this field will be `null`. */
	adjusted_start_date?: string | null;
} | null;

/** The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once. */
export type PlaidExternalPaymentScheduleRequestInput =
	PlaidExternalPaymentScheduleBaseInput & Record<string, PlaidJsonValue>;

/** A string with at least one non-whitespace character, with a max length of 100 characters. */
export type PlaidFamilyNameFieldInput = string;

/** The types of GSE Reports supported by the Plaid API */
export type PlaidGSEReportTypeInput = 'VOA' | 'EMPLOYMENT_REFRESH';

/** Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form. */
export type PlaidGenericCountryCodeInput = string;

/** Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form. */
export type PlaidGenericCountryCodeNullableInput = string | null;

/** A string with at least one non-whitespace character, with a max length of 100 characters. */
export type PlaidGivenNameFieldInput = string;

/** URI that Hosted Link will redirect to upon completion of the Link flow. This will only occur in Hosted Link sessions, not in other implementation methods. */
export type PlaidHostedLinkCompletionRedirectURIInput = string;

/** How Plaid should deliver the Plaid Link session to the customer. Only available to customers enabled for Link Delivery (beta). To request Link Delivery access, contact your account manager. `sms` will deliver via SMS. Must pass `user.phone_number`. `email` will deliver via email. Must pass… */
export type PlaidHostedLinkDeliveryMethodInput = 'sms' | 'email';

/** This indicates whether the client is opening Hosted Link in a mobile app in an `AsWebAuthenticationSession` or Chrome custom tab. */
export type PlaidHostedLinkIsMobileAppInput = boolean;

/** How many seconds the link will be valid for. Must be positive. Cannot be longer than 21 days. The default lifetime is 7 days for links delivered by email, 1 day for links delivered via SMS, and 30 minutes for links not sent via Plaid Link delivery. This parameter will override the value of all… */
export type PlaidHostedLinkURLLifetimeSecondsInput = number;

/** A globally unique and human readable ID type, specific to the country and document category. For more context on this field, see [Input Validation Rules](https://plaid.com/docs/identity-verification/hybrid-input-validation/#id-numbers). */
export type PlaidIDNumberTypeInput =
	| 'ar_dni'
	| 'au_drivers_license'
	| 'au_passport'
	| 'br_cpf'
	| 'ca_sin'
	| 'cl_run'
	| 'cn_resident_card'
	| 'co_nit'
	| 'dk_cpr'
	| 'eg_national_id'
	| 'es_dni'
	| 'es_nie'
	| 'hk_hkid'
	| 'in_pan'
	| 'in_epic'
	| 'it_cf'
	| 'jo_civil_id'
	| 'jp_my_number'
	| 'ke_huduma_namba'
	| 'kw_civil_id'
	| 'mx_curp'
	| 'mx_rfc'
	| 'my_nric'
	| 'ng_nin'
	| 'nz_drivers_license'
	| 'om_civil_id'
	| 'ph_psn'
	| 'pl_pesel'
	| 'ro_cnp'
	| 'sa_national_id'
	| 'se_pin'
	| 'sg_nric'
	| 'tr_tc_kimlik'
	| 'us_ssn'
	| 'us_ssn_last_4'
	| 'za_smart_id';

/** Value of the identity document typed in by the user. Alpha-numeric, with all formatting characters stripped. For specific format requirements by ID type, see [Input Validation Rules](https://plaid.com/docs/identity-verification/hybrid-input-validation/#id-numbers). */
export type PlaidIDNumberValueInput = string;

/** An IPv4 or IPv6 address. */
export type PlaidIPAddressInput = string | null;

/** A date in the format YYYY-MM-DD (RFC 3339 Section 5.6). */
export type PlaidISO8601DateInput = string;

/** An optional flag specifying how you would like Plaid to handle attempts to create an Identity Verification when an Identity Verification already exists for the provided `client_user_id` and/or `user_id`, and `template_id`. If idempotency is enabled, Plaid will return the existing Identity… */
export type PlaidIdempotencyFlagInput = boolean | null;

/** An optional object to filter `/identity/documents/uploads/get` results. */
export type PlaidIdentityDocumentsUploadsGetRequestOptionsInput = {
	/** A list of `account_ids` to retrieve for the Item. Note: An error will be returned if a provided `account_id` is not associated with the Item. */
	account_ids?: Array<string>;
};

/** An optional object to filter `/identity/get` results. */
export type PlaidIdentityGetRequestOptionsInput = {
	/** A list of `account_ids` to retrieve for the Item. Note: An error will be returned if a provided `account_id` is not associated with the Item. */
	account_ids?: Array<string>;
};

/** An optional object to filter `/identity/match` results */
export type PlaidIdentityMatchRequestOptionsInput = {
	/** An array of `account_ids` to perform fuzzy match */
	account_ids?: Array<string>;
};

/** The user's legal name, phone number, email address and address used to perform fuzzy match. If Financial Account Matching is enabled in the Identity Verification product, leave this field empty to automatically match against PII collected from the Identity Verification checks. */
export type PlaidIdentityMatchUserInput = {
	/** The user's full legal name. */
	legal_name?: string | null;
	/** The user's phone number, in E.164 format: +{countrycode}{number}. For example: "+14157452130". Phone numbers provided in other formats will be parsed on a best-effort basis. */
	phone_number?: string | null;
	/** The user's email address. */
	email_address?: string | null;
	address?: PlaidAddressDataNullableNoRequiredFieldsInput;
};

/** A flag specifying whether the end user has already agreed to a privacy policy specifying that their data will be shared with Plaid for verification purposes. If `gave_consent` is set to `true`, the `accept_tos` step will be marked as `skipped` and the end user's session will start at the next… */
export type PlaidIdentityVerificationConsentInput = boolean;

/** User information collected outside of Link, most likely via your own onboarding process. Each of the following identity fields are optional: `email_address` `phone_number` `date_of_birth` `name` `address` `id_number` Specifically, these fields are optional in that they can either be fully… */
export type PlaidIdentityVerificationCreateRequestUserInput = {
	email_address?: PlaidEmailAddressInput;
	phone_number?: PlaidIdentityVerificationUserPhoneNumberInput;
	date_of_birth?: PlaidISO8601DateInput;
	name?: PlaidIdentityVerificationRequestUserNameInput;
	address?: PlaidUserAddressInput;
	id_number?: PlaidUserIDNumberInput;
	client_user_id?: PlaidDeprecatedClientUserIDInput;
	ip_address?: PlaidIPAddressInput;
} | null;

/** ID of the associated Identity Verification attempt. */
export type PlaidIdentityVerificationIDInput = string;

/** The language shown when the user starts this identity verification. If omitted or null, the language is detected from the user's browser settings, with English as the fallback. The user can select a different language during the session. An idempotent request that returns an existing identity… */
export type PlaidIdentityVerificationLanguageInput =
	| 'en-US'
	| 'es-ES'
	| 'es-US'
	| 'fr-CA'
	| 'ja-JP'
	| 'pt-BR'
	| 'pt-PT'
	| null;

/** User information collected outside of Link, most likely via your own onboarding process. Each of the following identity fields are optional: `email_address` `phone_number` `date_of_birth` `name` `address` `id_number` Specifically, these fields are optional in that they can either be fully… */
export type PlaidIdentityVerificationRequestUserInput = {
	email_address?: PlaidEmailAddressInput;
	phone_number?: PlaidIdentityVerificationUserPhoneNumberInput;
	date_of_birth?: PlaidISO8601DateInput;
	name?: PlaidIdentityVerificationRequestUserNameInput;
	address?: PlaidUserAddressInput;
	id_number?: PlaidUserIDNumberInput;
} | null;

/** You can use this field to pre-populate the user's legal name; if it is provided here, they will not be prompted to enter their name in the identity verification attempt. */
export type PlaidIdentityVerificationRequestUserNameInput = {
	given_name: PlaidGivenNameFieldInput;
	family_name: PlaidFamilyNameFieldInput;
} | null;

/** Instructions for the `custom` retry strategy specifying which steps should be required or skipped. Note: This field must be provided when the retry strategy is `custom` and must be omitted otherwise. Custom retries override settings in your Plaid Template. For example, if your Plaid Template has… */
export type PlaidIdentityVerificationRetryRequestStepsObjectInput = {
	/** A boolean field specifying whether the new session should require or skip the `verify_sms` step. */
	verify_sms: boolean;
	/** A boolean field specifying whether the new session should require or skip the `kyc_check` (Data Source Verification) step. */
	kyc_check: boolean;
	/** A boolean field specifying whether the new session should require or skip the `documentary_verification` step. */
	documentary_verification: boolean;
	/** A boolean field specifying whether the new session should require or skip the `selfie_check` step. If a previous session has already passed the `selfie_check` step, the new selfie check will be a Selfie Reauthentication check, in which the selfie is tested for liveness and for consistency with… */
	selfie_check: boolean;
} | null;

/** ID of the associated Identity Verification template. Like all Plaid identifiers, this is case-sensitive. */
export type PlaidIdentityVerificationTemplateIDInput = string;

/** A valid phone number in E.164 format. */
export type PlaidIdentityVerificationUserPhoneNumberInput = string | null;

/** Filters the returned income streams based on the specified income categories. If no filters are requested, streams from the following default set of categories are returned: - `EARNED_INCOME.*` (`EARNED_INCOME.SALARY`, `EARNED_INCOME.GIG_ECONOMY`, `EARNED_INCOME.SELF_EMPLOYED`) -… */
export type PlaidIncomeInsightsFilterInput = {
	/** Includes income streams matching the specified categories. */
	included_categories: Array<string>;
	/** Excludes income streams matching the specified categories. */
	excluded_categories?: Array<string>;
} | null;

/** The version of Income Insights to generate. `II2` is the only value you can set. If your integration has a default Income Insights version configured (integrations that started on Income Insights V1 keep V1 by default), omit this field to keep receiving that version, and set `II2` only when you… */
export type PlaidIncomeInsightsVersionInput = 'II2' | null;

/** Analysis options to enable for document parsing */
export type PlaidIncomeVerificationDocParsingConfigInput =
	| 'ocr'
	| 'risk_signals';

/** Flow types to retrieve payroll income data */
export type PlaidIncomeVerificationPayrollFlowTypeInput =
	| 'payroll_digital_income'
	| 'payroll_document_income';

/** The types of source income data that users should be able to share */
export type PlaidIncomeVerificationSourceTypeInput = 'bank' | 'payroll';

/** Specifies optional parameters for `/institutions/get_by_id`. If provided, must not be `null`. */
export type PlaidInstitutionsGetByIdRequestOptionsInput = {
	/** When `true`, return an institution's logo, brand color, and URL. When available, the bank's logo is returned as a base64 encoded 152x152 PNG, the brand color is in hexadecimal format. The default value is `false`. Note that Plaid does not own any of the logos shared by the API and that by… */
	include_optional_metadata?: boolean;
	/** If `true`, the response will include status information about the institution. Default value is `false`. */
	include_status?: boolean;
	/** When `true`, returns metadata related to the Auth product indicating which auth methods are supported. */
	include_auth_metadata?: boolean;
	/** When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported. */
	include_payment_initiation_metadata?: boolean;
};

/** An optional object to filter `/institutions/get` results. */
export type PlaidInstitutionsGetRequestOptionsInput = {
	/** Filter the Institutions based on which products they support. Will only return institutions that support all listed products. When filtering based on `auth`, an institution must support Instant Auth to match the criterion. To filter for Signal Transaction Scores support, use `balance`. To filter… */
	products?: Array<PlaidProductsInput> | null;
	/** Specify an array of routing numbers to filter institutions. The response will only return institutions that match all of the routing numbers in the array. Routing number records used for this matching are generally comprehensive; however, failure to match a given routing number to an institution… */
	routing_numbers?: Array<string> | null;
	/** Limit results to institutions with or without OAuth login flows. Note that institutions will have `oauth` set to `true` if some Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth will have the `oauth` attribute set to `true`. */
	oauth?: boolean | null;
	/** When `true`, return the institution's homepage URL, logo and primary brand color. Not all institutions' logos are available. Note that Plaid does not own any of the logos shared by the API, and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if… */
	include_optional_metadata?: boolean;
	/** When `true`, returns metadata related to the Auth product indicating which auth methods are supported. */
	include_auth_metadata?: boolean;
	/** When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported. */
	include_payment_initiation_metadata?: boolean;
};

/** Additional options that will be used to filter institutions by various Payment Initiation configurations. */
export type PlaidInstitutionsSearchPaymentInitiationOptionsInput = {
	/** A unique ID identifying the payment */
	payment_id?: string | null;
	/** A unique ID identifying the payment consent */
	consent_id?: string | null;
} | null;

/** An optional object to filter `/institutions/search` results. */
export type PlaidInstitutionsSearchRequestOptionsInput = {
	/** Limit results to institutions with or without OAuth login flows. Note that institutions will have `oauth` set to `true` if some Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth will have the `oauth` attribute set to `true`. */
	oauth?: boolean | null;
	/** When true, return the institution's homepage URL, logo and primary brand color. */
	include_optional_metadata?: boolean;
	/** When `true`, returns metadata related to the Auth product indicating which auth methods are supported. */
	include_auth_metadata?: boolean | null;
	/** When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported. */
	include_payment_initiation_metadata?: boolean | null;
	payment_initiation?: PlaidInstitutionsSearchPaymentInitiationOptionsInput;
};

/** Valid account subtypes for investment accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-investment). */
export type PlaidInvestmentAccountSubtypeInput =
	| '529'
	| '530a'
	| '401a'
	| '401k'
	| '403B'
	| '457b'
	| 'brokerage'
	| 'cash isa'
	| 'crypto exchange'
	| 'education savings account'
	| 'fhsa'
	| 'fixed annuity'
	| 'gic'
	| 'health reimbursement arrangement'
	| 'hsa'
	| 'ira'
	| 'isa'
	| 'keogh'
	| 'lif'
	| 'life insurance'
	| 'line of credit'
	| 'lira'
	| 'lrif'
	| 'lrsp'
	| 'mutual fund'
	| 'non-custodial wallet'
	| 'non-taxable brokerage account'
	| 'other'
	| 'other annuity'
	| 'other insurance'
	| 'pension'
	| 'prediction market'
	| 'prif'
	| 'profit sharing plan'
	| 'qshr'
	| 'rdsp'
	| 'resp'
	| 'retirement'
	| 'rlif'
	| 'roth'
	| 'roth 401k'
	| 'roth 403B'
	| 'roth 457b'
	| 'roth pension'
	| 'roth profit sharing plan'
	| 'roth thrift savings plan'
	| 'rrif'
	| 'rrsp'
	| 'sarsep'
	| 'sep ira'
	| 'simple ira'
	| 'sipp'
	| 'stock plan'
	| 'thrift savings plan'
	| 'tfsa'
	| 'trust'
	| 'ugma'
	| 'utma'
	| 'variable annuity'
	| 'all';

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidInvestmentAccountSubtypesInput =
	Array<PlaidInvestmentAccountSubtypeInput>;

/** A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier). */
export type PlaidInvestmentFilterInput = {
	account_subtypes: PlaidInvestmentAccountSubtypesInput;
};

/** An optional object to filter `/investments/holdings/get` results. If provided, must not be `null`. */
export type PlaidInvestmentHoldingsGetRequestOptionsInput = {
	/** An array of `account_id`s to retrieve for the Item. An error will be returned if a provided `account_id` is not associated with the Item. */
	account_ids?: Array<string>;
};

/** An optional object to filter `/investments/auth/get` results. */
export type PlaidInvestmentsAuthGetRequestOptionsInput = {
	/** An array of `account_id`s to retrieve for the Item. An error will be returned if a provided `account_id` is not associated with the Item. */
	account_ids?: Array<string>;
};

/** An optional object to filter `/investments/transactions/get` results. If provided, must be non-`null`. */
export type PlaidInvestmentsTransactionsGetRequestOptionsInput = {
	/** An array of `account_ids` to retrieve for the Item. */
	account_ids?: Array<string>;
	/** The number of transactions to fetch. */
	count?: number;
	/** The number of transactions to skip when fetching transaction history */
	offset?: number;
	/** If the Item was not initialized with the investments product via the `products`, `required_if_supported_products`, or `optional_products` array when calling `/link/token/create`, and `async_update` is set to true, the initial Investments extraction will happen asynchronously. Plaid will… */
	async_update?: boolean;
};

/** The `item_id` of the Item associated with this webhook, warning, or error */
export type PlaidItemIdInput = string;

/** The reason for removing the Item `FRAUD_FIRST_PARTY`: The end user who owns the connected bank account committed fraud `FRAUD_FALSE_IDENTITY`: The end user created the connection using false identity information or stolen credentials `FRAUD_ABUSE`: The end user is abusing the client's service or… */
export type PlaidItemRemoveReasonCodeInput =
	| 'FRAUD_FIRST_PARTY'
	| 'FRAUD_FALSE_IDENTITY'
	| 'FRAUD_ABUSE'
	| 'FRAUD_OTHER'
	| 'CONNECTION_IS_NON_FUNCTIONAL'
	| 'OTHER'
	| null;

/** A unique key provided by the client, per unique ledger deposit. Maximum of 50 characters. The API supports idempotency for safely retrying the request without accidentally performing the same operation twice. For example, if a request to create a ledger deposit fails due to a network connection… */
export type PlaidLedgerDepositIdempotencyKeyInput = string;

/** A unique key provided by the client, per unique ledger distribute. Maximum of 50 characters. The API supports idempotency for safely retrying the request without accidentally performing the same operation twice. For example, if a request to create a ledger distribute fails due to a network… */
export type PlaidLedgerDistributeIdempotencyKeyInput = string;

/** Source of the ledger event. `"TRANSFER"` - The source of the ledger event is a transfer `"SWEEP"` - The source of the ledger event is a sweep `"REFUND"` - The source of the ledger event is a refund */
export type PlaidLedgerEventSourceTypeInput =
	| 'TRANSFER'
	| 'SWEEP'
	| 'REFUND'
	| null;

/** A unique key provided by the client, per unique ledger withdraw. Maximum of 50 characters. The API supports idempotency for safely retrying the request without accidentally performing the same operation twice. For example, if a request to create a ledger withdraw fails due to a network… */
export type PlaidLedgerWithdrawIdempotencyKeyInput = string;

/** An optional object to filter `/liabilities/get` results. If provided, `options` cannot be null. */
export type PlaidLiabilitiesGetRequestOptionsInput = {
	/** A list of accounts to retrieve for the Item. An error will be returned if a provided `account_id` is not associated with the Item */
	account_ids?: Array<string>;
};

/** A specific use case for a limited purpose checking account. Limited purpose checking accounts will reject or return ACH transactions that aren't for eligible use cases. For example, a `RENT_MORTGAGE` limited purpose checking account will reject ACH transactions that are not specifically rent or… */
export type PlaidLimitedPurposeTypeInput =
	| 'RENT_MORTGAGE'
	| 'AUTO_LOAN'
	| 'GENERAL_PURPOSE';

/** An array of limited purpose types. Restricts which kinds of limited purpose checking accounts may be connected in Link to prevent users from connecting them for unsupported use cases. Only allowed when `limited purpose checking` is in `account_subtypes`. If omitted or empty while `limited… */
export type PlaidLimitedPurposeTypesInput = Array<PlaidLimitedPurposeTypeInput>;

/** By default, Link will provide limited account filtering: it will only display Institutions that are compatible with all products supplied in the `products` parameter of `/link/token/create`, and, if `auth` is specified in the `products` array, will also filter out accounts other than `checking`,… */
export type PlaidLinkTokenAccountFiltersInput = {
	depository?: PlaidDepositoryFilterInput;
	credit?: PlaidCreditFilterInput;
	loan?: PlaidLoanFilterInput;
	investment?: PlaidInvestmentFilterInput;
	other?: PlaidOtherFilterInput;
};

/** Configuration parameters for the Cashflow Report product. Currently in closed beta. */
export type PlaidLinkTokenCashflowReportInput = {
	/** Number of days of transaction history to request in the Cashflow Report product. */
	days_requested?: number;
};

/** A map containing data to pass in for the Card Switch flow. */
export type PlaidLinkTokenCreateCardSwitchInput = {
	/** The BIN (Bank Identification Number) of the card to switch. */
	card_bin: string;
};

/** Configuration parameters for Hosted Link. To enable the session for Hosted Link, send this object in the request. It can be empty. */
export type PlaidLinkTokenCreateHostedLinkInput = {
	delivery_method?: PlaidHostedLinkDeliveryMethodInput;
	completion_redirect_uri?: PlaidHostedLinkCompletionRedirectURIInput;
	url_lifetime_seconds?: PlaidHostedLinkURLLifetimeSecondsInput;
	is_mobile_app?: PlaidHostedLinkIsMobileAppInput;
};

/** Identity object used to specify document upload */
export type PlaidLinkTokenCreateIdentityInput = {
	/** Used to specify whether the Link session is Identity Document Upload */
	is_document_upload?: boolean;
	/** An array of `account_ids`. Currently can only contain one `account_id`. Must be populated if using Document Upload. */
	account_ids?: Array<string>;
	/** An array of parsing configurations. Valid parsing configurations are `ocr` and `risk_signals`. If parsing configurations are omitted, defaults to `ocr` */
	parsing_configs?: Array<PlaidIncomeVerificationDocParsingConfigInput>;
};

/** A map containing data used to highlight institutions in Link. */
export type PlaidLinkTokenCreateInstitutionDataInput = {
	/** The routing number of the bank to highlight in Link. Note: in rare cases, a single routing number can be associated with multiple institutions, e.g. due to a brokerage using another institution to manage ACH on its sweep accounts. If this happens, the bank will not be highlighted in Link even if… */
	routing_number?: string;
	/** The Plaid institution ID of the institution to highlight in Link, such as `ins_56`. Takes precedence over `routing_number`; will fall back to `routing_number` (if provided) if the institution ID is unknown or unavailable for this Link session. This feature is in closed beta, please contact your… */
	institution_id?: string;
};

/** Enum representing the desired appearance mode for Link, used to force light or dark modes or set Link to change depending on user system settings. Currently in closed beta. */
export type PlaidLinkTokenCreateRequestAppearanceModeInput =
	| 'LIGHT'
	| 'DARK'
	| 'SYSTEM'
	| null;

/** Specifies options for initializing Link for use with the Auth product. This field can be used to enable or disable extended Auth flows for the resulting Link session. Omitting any field will result in a default that can be configured by your account manager. The default behavior described in the… */
export type PlaidLinkTokenCreateRequestAuthInput = {
	/** Specifies whether Auth Type Select is enabled for the Link session, allowing the end user to choose between linking via a credentials-based flow (i.e. Instant Auth, Instant Match, Automated Micro-deposits) or a manual flow that does not require login (all other Auth flows) prior to selecting… */
	auth_type_select_enabled?: boolean;
	/** Specifies whether the Link session is enabled for the Automated Micro-deposits flow. Default behavior is `false`. */
	automated_microdeposits_enabled?: boolean;
	/** Specifies whether the Link session is enabled for the Instant Match flow. Instant Match is enabled by default. Instant Match can be disabled by setting this field to `false`. */
	instant_match_enabled?: boolean;
	/** Specifies whether the Link session is enabled for the Same-Day Micro-deposits flow. Default behavior is `false`. */
	same_day_microdeposits_enabled?: boolean;
	/** Specifies whether the Link session is enabled for the Instant Micro-deposits flow. Default behavior for Plaid teams created after November 2023 is `false`; default behavior for Plaid teams created before that date is `true`. */
	instant_microdeposits_enabled?: boolean;
	/** Specifies what type of [Reroute to Credentials](https://plaid.com/docs/auth/coverage/flow-options/#removing-manual-verification-entry-points-with-reroute-to-credentials) pane should be used in the Link session for the Same-Day Micro-deposits flow. Default behavior is `OPTIONAL`. */
	reroute_to_credentials?: 'OFF' | 'OPTIONAL' | 'FORCED';
	/** Database Match has been deprecated and replaced with Database Auth. Use the [Account Verification Dashboard](https://dashboard.plaid.com/account-verification) to enable Database Auth. */
	database_match_enabled?: boolean;
	/** Database Insights has been deprecated and replaced with Database Auth. Use the [Account Verification Dashboard](https://dashboard.plaid.com/account-verification) to enable Database Auth. */
	database_insights_enabled?: boolean;
	/** This field has been deprecated in favor of `auth_type_select_enabled`. */
	flow_type?: 'FLEXIBLE_AUTH';
	/** Specifies whether the Link session is enabled for SMS micro-deposits verification. Default behavior is `true`. */
	sms_microdeposits_verification_enabled?: boolean;
};

/** Specifies options for initializing Link for use with the Base Report product. This field is required if `assets` is included in the `products` array and the client is CRA-enabled. */
export type PlaidLinkTokenCreateRequestBaseReportInput = {
	/** The maximum integer number of days of history to include in the Base Report. */
	days_requested: number;
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
};

/** Specifies options for initializing Link for use with Plaid Check products */
export type PlaidLinkTokenCreateRequestCraOptionsInput = {
	/** The number of days of history to include in Plaid Check products. Maximum is 731; minimum is 180. If a value lower than 180 is provided, a minimum of 180 days of history will be requested. */
	days_requested: number;
	/** The minimum number of days of data required for the report to be successfully generated. */
	days_required?: number;
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
	partner_insights?: PlaidLinkTokenCreateRequestCraOptionsPartnerInsightsInput;
	base_report?: PlaidLinkTokenCreateRequestCraOptionsBaseReportInput;
	cashflow_insights?: PlaidLinkTokenCreateRequestCraOptionsCashflowInsightsInput;
	lend_score?: PlaidLinkTokenCreateRequestCraOptionsLendScoreInput;
	network_insights?: PlaidLinkTokenCreateRequestCraOptionsNetworkInsightsInput;
	/** Indicates that investment data should be extracted from the linked account(s). */
	include_investments?: boolean | null;
	income_insights?: PlaidLinkTokenCreateRequestCraOptionsIncomeInsightsInput;
};

/** Specifies options for initializing Link for use with the Base Report product, specifically the `client_report_id`. */
export type PlaidLinkTokenCreateRequestCraOptionsBaseReportInput = {
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
	gse_options?: PlaidLinkTokenCreateRequestCraOptionsBaseReportGSEOptionsInput;
	/** Indicates that the report must include identity information. If identity information is not available, the report will fail. */
	require_identity?: boolean | null;
	home_lending_report_options?: PlaidCraCheckReportHomeLendingReportOptionsInput;
	/** When set to `true`, this option excludes account transaction records from the Base Report before it is stored. In the `/cra/check_report/base_report/get` response, each account's `transactions` field remains present as an empty array. This option does not affect insight calculations. Omitting… */
	exclude_transactions?: boolean | null;
	base_report_version?: PlaidBaseReportVersionInput;
};

/** Specifies options for initializing Link to create reports that can be shared with GSEs for mortgage verification. */
export type PlaidLinkTokenCreateRequestCraOptionsBaseReportGSEOptionsInput = {
	/** Specifies which types of reports should be made available to GSEs. */
	report_types: Array<PlaidGSEReportTypeInput>;
} | null;

/** Specifies options for initializing Link for use with the Cashflow Insights product. */
export type PlaidLinkTokenCreateRequestCraOptionsCashflowInsightsInput = {
	attributes_version?: PlaidCashflowAttributesVersionInput;
};

/** Specifies options for initializing Link for use with the CRA Income Insights product. */
export type PlaidLinkTokenCreateRequestCraOptionsIncomeInsightsInput = {
	income_insights_filter?: PlaidIncomeInsightsFilterInput;
	income_insights_version: PlaidIncomeInsightsVersionInput;
};

/** Specifies options for initializing Link for use with the CRA LendScore product. */
export type PlaidLinkTokenCreateRequestCraOptionsLendScoreInput = {
	lend_score_version?: PlaidPlaidLendScoreVersionInput;
};

/** Specifies options for initializing Link for use with the CRA Network Insights product. */
export type PlaidLinkTokenCreateRequestCraOptionsNetworkInsightsInput = {
	network_insights_version?: PlaidNetworkInsightsVersionInput;
};

/** Specifies options for initializing Link for use with the Credit Partner Insights product. */
export type PlaidLinkTokenCreateRequestCraOptionsPartnerInsightsInput = {
	prism_versions?: PlaidPrismVersionsInput;
	fico?: PlaidCraPartnerInsightsFicoInputInput;
};

/** Specifies the report parameters for Plaid Check products, mirroring the parameters accepted on `/cra/report/create`. */
export type PlaidLinkTokenCreateRequestCraReportParameterInput = {
	scope: PlaidCraReportScopeInput & PlaidJsonValue;
	decision_stage: PlaidCraReportDecisionStageInput;
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
	/** The number of days of history to include in Plaid Check products. Maximum is 731. If a value lower than 180 is provided, a minimum of 180 days of history will be requested. */
	days_requested?: number | null;
	/** The minimum number of days of data required for the report to be successfully generated. */
	days_required?: number | null;
	/** Indicates that investment data should be extracted from the linked account(s). */
	include_investments?: boolean | null;
	/** Indicates that identity match results should be included for all products in the report that contain identity information. Defaults to `false`. */
	include_identity_match?: boolean | null;
	/** The Plaid Check products, versions, and options to generate for the report. */
	products?: Array<PlaidCraReportProductInput>;
};

/** Specifies options for initializing Link for use with the Credit Partner Insights product. */
export type PlaidLinkTokenCreateRequestCreditPartnerInsightsInput = {
	/** The maximum integer number of days of history to compute Credit Partner Insights. Defaults to 180 if not specified */
	days_requested?: number;
};

/** Specifies options for initializing Link for use with the Employment product. This field is required if `employment` is included in the `products` array. */
export type PlaidLinkTokenCreateRequestEmploymentInput = {
	/** The types of source employment data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options. */
	employment_source_types?: Array<PlaidEmploymentSourceTypeInput>;
	bank_employment?: PlaidLinkTokenCreateRequestEmploymentBankIncomeInput;
};

/** Specifies options for initializing Link for use with Bank Employment. This field is required if `employment` is included in the `products` array and `bank` is specified in `employment_source_types`. */
export type PlaidLinkTokenCreateRequestEmploymentBankIncomeInput = {
	/** The number of days of data to request for the Bank Employment product. */
	days_requested: number;
};

/** Specifies option for initializing Link for use with the Identity Verification product. */
export type PlaidLinkTokenCreateRequestIdentityVerificationInput = {
	template_id: PlaidIdentityVerificationTemplateIDInput;
	consent?: PlaidIdentityVerificationConsentInput;
	gave_consent?: PlaidIdentityVerificationConsentInput;
};

/** Specifies options for initializing Link for use with the Income product. This field is required if `income_verification` is included in the `products` array. */
export type PlaidLinkTokenCreateRequestIncomeVerificationInput = {
	/** The `income_verification_id` of the verification instance, as provided by `/income/verification/create`. Replaced by the user token. */
	income_verification_id?: string;
	/** The `asset_report_id` of an asset report associated with the user, as provided by `/asset_report/create`. Providing an `asset_report_id` is optional and can be used to verify the user through a streamlined flow. If provided, the bank linking flow will be skipped. */
	asset_report_id?: string;
	/** An array of access tokens corresponding to Items that a user has previously connected with. Data from these institutions will be cross-referenced with document data received during the Document Income flow to help verify that the uploaded documents are accurate. If the `transactions` product was… */
	access_tokens?: Array<PlaidAccessTokenInput> | null;
	/** The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options. */
	income_source_types?: Array<PlaidIncomeVerificationSourceTypeInput>;
	bank_income?: PlaidLinkTokenCreateRequestIncomeVerificationBankIncomeInput;
	payroll_income?: PlaidLinkTokenCreateRequestIncomeVerificationPayrollIncomeInput;
	/** A list of user stated income sources */
	stated_income_sources?: Array<PlaidLinkTokenCreateRequestUserStatedIncomeSourceInput>;
};

/** Specifies options for initializing Link for use with Bank Income. This field is required if `income_verification` is included in the `products` array and `bank` is specified in `income_source_types`. */
export type PlaidLinkTokenCreateRequestIncomeVerificationBankIncomeInput = {
	/** The number of days of data to request for the Bank Income product */
	days_requested: number;
	/** Whether to enable multiple Items to be added in the Link session. This setting is deprecated and has been replaced by the more general `enable_multi_item_link` setting, which supports all products. */
	enable_multiple_items?: boolean | null;
};

/** Specifies options for initializing Link for use with Payroll Income (including Document Income). Further customization options for Document Income, such as customizing which document types may be uploaded, are also available via the [Link Customization pane](https://dashboard.plaid.com/link) in… */
export type PlaidLinkTokenCreateRequestIncomeVerificationPayrollIncomeInput = {
	/** The types of payroll income verification to enable for the Link session. If none are specified, then users will see both document and digital payroll income. */
	flow_types?: Array<PlaidIncomeVerificationPayrollFlowTypeInput> | null;
	/** An identifier to indicate whether the income verification Link token will be used for update mode. This field is only relevant for participants in the Payroll Income Refresh beta. */
	is_update_mode?: boolean;
	/** Uniquely identify a payroll income Item to update with. This field is only relevant for participants in the Payroll Income Refresh beta. */
	item_id_to_update?: string | null;
	/** The types of analysis to enable for document uploads. If this field is not provided, then docs will undergo OCR parsing only. */
	parsing_config?: Array<PlaidIncomeVerificationDocParsingConfigInput> | null;
};

/** Specifies options for initializing Link for use with the Pay By Bank flow. This is an optional field to configure the user experience, and currently requires the amount field to be set. */
export type PlaidLinkTokenCreateRequestPaymentConfigurationInput = {
	/** The amount of the transfer (decimal string with two digits of precision e.g. "10.00"). */
	amount: string;
	/** The description of the transfer that provides the payment context. The max length is 256. */
	description?: string;
};

/** Specifies options for initializing Link for use with the Payment Initiation (Europe) product. This field is required if `payment_initiation` is included in the `products` array. Either `payment_id` or `consent_id` must be provided. */
export type PlaidLinkTokenCreateRequestPaymentInitiationInput = {
	/** The `payment_id` provided by the `/payment_initiation/payment/create` endpoint. */
	payment_id?: string;
	/** The `consent_id` provided by the `/payment_initiation/consent/create` endpoint. */
	consent_id?: string;
};

/** A URI indicating the destination where a user should be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or another app. The `redirect_uri` should not contain any query parameters. When used in Production, must be an https… */
export type PlaidLinkTokenCreateRequestRedirectUriInput = string;

/** Specifies options for initializing Link for use with the Statements product. This field is required for the statements product. */
export type PlaidLinkTokenCreateRequestStatementsInput = {
	/** The start date for statements, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) "YYYY-MM-DD" format, e.g. "2020-10-30". */
	start_date: string;
	/** The end date for statements, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) "YYYY-MM-DD" format, e.g. "2020-10-30". You can request up to two years of data. */
	end_date: string;
};

/** Specifies options for initializing Link for use with the Transfer product. */
export type PlaidLinkTokenCreateRequestTransferInput = {
	/** The `id` returned by the `/transfer/intent/create` endpoint. */
	intent_id?: string;
	/** The `id` returned by the `/transfer/authorization/create` endpoint. Used to indicate Link session to complete required user action in order to make a decision for the authorization. If set, `access_token` can be omitted. */
	authorization_id?: string;
	/** The `payment_profile_token` returned by the `/payment_profile/create` endpoint. */
	payment_profile_token?: string;
};

/** Specifies options for initializing Link for [update mode](https://plaid.com/docs/link/update-mode). */
export type PlaidLinkTokenCreateRequestUpdateInput = {
	/** If `true`, enables [update mode with Account Select](https://plaid.com/docs/link/update-mode/#using-update-mode-to-request-new-accounts) for institutions in the US and Canada that do not use OAuth, or that use OAuth but do not have their own account selection flow. For institutions in the US… */
	account_selection_enabled?: boolean;
	/** Note: this field is not currently used. Plaid may enable this field in the future if 1033-related expiration begins to be enforced. By default, Plaid will enable the reauthorization flow during update mode for an Item enabled for [Data Transparency… */
	reauthorization_enabled?: boolean;
	/** If `true`, a `user_token` or `user_id` must also be provided, and Link will open in update mode for the given user. */
	user?: boolean;
	/** An array of `item_id`s associated with the user to be updated in update mode. If empty or `null`, this field will default to initializing update mode for the most recent unhealthy Item associated with the user. A `user_token` or `user_id` must also be provided, and `update.user` must be `true`.… */
	item_ids?: Array<PlaidItemIdInput> | null;
};

/** An object specifying information about the end user who will be linking their account. **Required** if `user_id` isn't included. */
export type PlaidLinkTokenCreateRequestUserInput = {
	/** A unique ID representing the end user. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. It is currently used as a means of searching logs for the given user in… */
	client_user_id: string;
	/** The user's full legal name, used for [micro-deposit based verification flows](https://plaid.com/docs/auth/coverage/). For a small number of customers on legacy flows, providing this field is required to enable micro-deposit-based flows. For all other customers, this field is optional. Providing… */
	legal_name?: string;
	name?: PlaidIdentityVerificationRequestUserNameInput & PlaidJsonValue;
	/** The user's phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format. If supplied, will be used when applicable to prefill phone number fields in Link for the [returning user flow](https://plaid.com/docs/link/returning-user) and the [Identity Verification… */
	phone_number?: string;
	/** The date and time the phone number was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to… */
	phone_number_verified_time?: string | null;
	/** The user's email address. Can be used to prefill Link fields when used with [Identity Verification](https://plaid.com/docs/identity-verification). */
	email_address?: string;
	/** The date and time the email address was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to… */
	email_address_verified_time?: string | null;
	/** Deprecated and not currently used, use the `id_number` field instead. */
	ssn?: string;
	/** To be provided in the format "yyyy-mm-dd". Can be used to prefill Link fields when used with Identity Verification. */
	date_of_birth?: string | null;
	address?: PlaidUserAddressInput & PlaidJsonValue;
	id_number?: PlaidUserIDNumberInput & PlaidJsonValue;
};

/** Specifies user stated income sources for the Income product */
export type PlaidLinkTokenCreateRequestUserStatedIncomeSourceInput = {
	/** The employer corresponding to an income source specified by the user */
	employer?: string;
	category?: PlaidUserStatedIncomeSourceCategoryInput;
	/** The income amount paid per cycle for a specified income source */
	pay_per_cycle?: number;
	/** The income amount paid annually for a specified income source */
	pay_annual?: number;
	pay_type?: PlaidUserStatedIncomeSourcePayTypeInput;
	pay_frequency?: PlaidUserStatedIncomeSourceFrequencyInput;
};

/** Configuration parameters for EU flows */
export type PlaidLinkTokenEUConfigInput = {
	/** If `true`, open Link without an initial UI. Defaults to `false`. */
	headless?: boolean;
};

/** Configuration parameters for the Investments product */
export type PlaidLinkTokenInvestmentsInput = {
	/** If `true`, allow self-custody crypto wallets to be added without requiring signature verification. Defaults to `false`. */
	allow_unverified_crypto_wallets?: boolean;
	/** If `true`, allow users to manually enter Investments account and holdings information. Defaults to `false`. */
	allow_manual_entry?: boolean;
	/** If `true`, only a 30-day initial history of investment transactions is pulled synchronously before the Link session completes, with the full history being pulled asynchronously after Link. When the full history is available, an `INVESTMENTS_TRANSACTIONS: HISTORICAL_UPDATE` webhook will be sent.… */
	async_update?: boolean | null;
};

/** Configuration parameters for the Investments Move product. Masked Number Match and Stated Account Number default to `true` when omitted. Manual Entry defaults to `false`. */
export type PlaidLinkTokenInvestmentsAuthInput = {
	/** If `true`, show institutions that use the manual entry fallback flow. If omitted, this defaults to `false`. */
	manual_entry_enabled?: boolean | null;
	/** If `true`, show institutions that use the masked number match fallback flow. If omitted, this defaults to `true`. */
	masked_number_match_enabled?: boolean | null;
	/** If `true`, show institutions that use the stated account number fallback flow. If omitted, this defaults to `true`. */
	stated_account_number_enabled?: boolean | null;
	/** If `true`, the fee and contribution details for 401k accounts will be returned. */
	rollover_401k_enabled?: boolean | null;
};

/** Configuration parameters for the Transactions product */
export type PlaidLinkTokenTransactionsInput = {
	/** The maximum number of days of transaction history to request for the Transactions product. The more transaction history is requested, the longer the historical update poll will take. The default value is 90 days. In Production, if a value under 30 is provided, a minimum of 30 days of history… */
	days_requested?: number;
};

/** Valid account subtypes for loan accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-loan). */
export type PlaidLoanAccountSubtypeInput =
	| 'auto'
	| 'business'
	| 'commercial'
	| 'commercial line of credit'
	| 'construction'
	| 'consumer'
	| 'home equity'
	| 'home equity loan'
	| 'loan'
	| 'mortgage'
	| 'overdraft'
	| 'line of credit'
	| 'student'
	| 'other'
	| 'all';

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidLoanAccountSubtypesInput = Array<PlaidLoanAccountSubtypeInput>;

/** A filter to apply to `loan`-type accounts */
export type PlaidLoanFilterInput = {
	account_subtypes: PlaidLoanAccountSubtypesInput;
};

/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the oldest acceptable balance when making a request to `/accounts/balance/get`. This field is only necessary when the institution is `ins_128026` (Capital One), *and* the Item has one or more… */
export type PlaidMinLastUpdatedDatetimeInput = string;

/** The version of Network Insights. Required if using Network Insights. */
export type PlaidNetworkInsightsVersionInput = 'NI1' | null;

/** A unique user identifier, created by `/user/create`. Integrations that began using `/user/create` after December 10, 2025 use this field to identify a user instead of the `user_token`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis). */
export type PlaidNewUserIDInput = string;

/** A unique user identifier, created by `/user/create`. Integrations that began using `/user/create` after December 10, 2025 use this field to identify a user instead of the `user_token`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis). */
export type PlaidNewUserIDNullableInput = string | null;

/** International Bank Account Number (IBAN). */
export type PlaidNumbersIBANInput = string;

/** International Bank Account Number (IBAN). */
export type PlaidNumbersIBANNullableInput = PlaidNumbersIBANInput | null;

/** An OAuth token of any type (`refresh_token`, `access_token`, etc) */
export type PlaidOAuthAnyTokenInput = string;

/** The type of OAuth grant being requested: `client_credentials` allows exchanging a client id and client secret for a refresh and access token. `refresh_token` allows refreshing an access token using a refresh token. When using this grant type, only the `refresh_token` field is required (along… */
export type PlaidOAuthGrantTypeInput =
	| 'refresh_token'
	| 'urn:ietf:params:oauth:grant-type:token-exchange'
	| 'client_credentials';

/** Refresh token for OAuth */
export type PlaidOAuthRefreshTokenInput = string;

/** A space-separated list of scopes associated with this token, in the format described in [https://datatracker.ietf.org/doc/html/rfc6749#section-3.3](https://datatracker.ietf.org/doc/html/rfc6749#section-3.3). Currently accepted values are: `user:read` allows reading user data. `user:write` allows… */
export type PlaidOAuthScopeInput = string;

/** The type of the subject token. `urn:plaid:params:tokens:user` allows exchanging a Plaid-issued user token for an OAuth token. When using this token type, `audience` must be the same as the `client_id`. `subject_token` must be a Plaid-issued user token issued from the `/user/create` endpoint.… */
export type PlaidOAuthSubjectTokenTypeInput =
	| 'urn:plaid:params:tokens:user'
	| 'urn:plaid:params:oauth:user-token'
	| 'urn:plaid:params:credit:multi-user';

/** Your Plaid API `secret`. The `secret` is required and may be provided either in the `PLAID-SECRET` header or as part of a request body as either `secret` or `client_secret`. */
export type PlaidOauthAPISecretInput = string;

/** The original source of the funds. This field is required by local regulation for certain businesses (e.g. money remittance) to send payouts to recipients in the EU and UK. */
export type PlaidOriginatingFundSourceInput = {
	/** The full name associated with the source of the funds. */
	full_name: string;
	address: PlaidPaymentInitiationAddressInput;
	/** The account number from which the funds are sourced. */
	account_number: string;
	/** The Business Identifier Code, also known as SWIFT code, for this bank account. */
	bic: string;
} | null;

/** Valid account subtypes for other accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-other). */
export type PlaidOtherAccountSubtypeInput = 'other' | 'all';

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidOtherAccountSubtypesInput =
	Array<PlaidOtherAccountSubtypeInput>;

/** A filter to apply to `other`-type accounts */
export type PlaidOtherFilterInput = {
	account_subtypes: PlaidOtherAccountSubtypesInput;
};

/** The amount and currency of a payment */
export type PlaidPaymentAmountInput = {
	currency: PlaidPaymentAmountCurrencyInput;
	/** The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`. */
	value: number;
};

/** The ISO-4217 currency code of the payment. For standing orders and payment consents, `"GBP"` must be used. For Poland, Denmark, Sweden and Norway, only the local currency is currently supported. */
export type PlaidPaymentAmountCurrencyInput =
	| 'GBP'
	| 'EUR'
	| 'PLN'
	| 'SEK'
	| 'DKK'
	| 'NOK';

/** The amount and currency of a payment */
export type PlaidPaymentAmountNullableInput = {
	currency: PlaidPaymentAmountCurrencyInput;
	/** The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. */
	value: number;
} | null;

/** The amount and currency of a payment */
export type PlaidPaymentAmountToRefundInput = PlaidPaymentAmountNullableInput &
	Record<string, PlaidJsonValue>;

/** Maximum amount of a single payment initiated using the payment consent. */
export type PlaidPaymentConsentMaxPaymentAmountInput = PlaidPaymentAmountInput;

/** Where the payment consent period should start. If the institution is Monzo, only `CONSENT` alignments are supported. `CALENDAR`: line up with a calendar. `CONSENT`: on the date of consent creation. */
export type PlaidPaymentConsentPeriodicAlignmentInput = 'CALENDAR' | 'CONSENT';

/** Defines consent payments limitations per period. */
export type PlaidPaymentConsentPeriodicAmountInput = {
	amount: PlaidPaymentConsentPeriodicAmountAmountInput;
	interval: PlaidPaymentConsentPeriodicIntervalInput;
	alignment: PlaidPaymentConsentPeriodicAlignmentInput;
};

/** Maximum cumulative amount for all payments in the specified interval. */
export type PlaidPaymentConsentPeriodicAmountAmountInput =
	PlaidPaymentAmountInput;

/** Payment consent periodic interval. */
export type PlaidPaymentConsentPeriodicIntervalInput =
	| 'DAY'
	| 'WEEK'
	| 'MONTH'
	| 'YEAR';

/** Life span for the payment consent. After the `to` date the payment consent expires and can no longer be used for payment initiation. */
export type PlaidPaymentConsentValidDateTimeInput = {
	/** The date and time from which the consent should be active, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	from?: string | null;
	/** The date and time at which the consent expires, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	to?: string | null;
} | null;

/** The optional address of the payment recipient's bank account. Required by most institutions outside of the UK. */
export type PlaidPaymentInitiationAddressInput = {
	/** An array of length 1-2 representing the street address where the recipient is located. Maximum of 70 characters. */
	street: Array<string>;
	/** The city where the recipient is located. Maximum of 35 characters. */
	city: string;
	/** The postal code where the recipient is located. Maximum of 16 characters. */
	postal_code: string;
	/** The ISO 3166-1 alpha-2 country code where the recipient is located. */
	country: string;
} | null;

/** Limitations that will be applied to payments initiated using the payment consent. */
export type PlaidPaymentInitiationConsentConstraintsInput = {
	valid_date_time?: PlaidPaymentConsentValidDateTimeInput;
	max_payment_amount: PlaidPaymentConsentMaxPaymentAmountInput;
	/** A list of amount limitations per period of time. */
	periodic_amounts: Array<PlaidPaymentConsentPeriodicAmountInput>;
};

/** An object representing the payment consent payer details. Payer `name` and account `numbers` are required to lock the account to which the consent can be created. */
export type PlaidPaymentInitiationConsentPayerDetailsInput = {
	/** The name of the payer as it appears in their bank account */
	name: string;
	numbers: PlaidPaymentInitiationConsentPayerNumbersInput;
	address?: PlaidPaymentInitiationAddressInput;
	/** The payer's birthdate, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. */
	date_of_birth?: string | null;
	/** The payer's phone numbers in E.164 format: +{countrycode}{number} */
	phone_numbers?: Array<string>;
	/** The payer's emails */
	emails?: Array<string>;
} | null;

/** The payer's bank account numbers. Exactly one of IBAN or Bacs data is required. */
export type PlaidPaymentInitiationConsentPayerNumbersInput = {
	bacs?: PlaidPaymentInitiationOptionalRestrictionBacsInput;
	iban?: PlaidNumbersIBANNullableInput;
};

/** Decides the mode under which the payment processing should be performed, using `IMMEDIATE` as default. `IMMEDIATE`: Will immediately execute the payment, waiting for a response from the ASPSP before returning the result of the payment initiation. This is ideal for user-present flows. `ASYNC`:… */
export type PlaidPaymentInitiationConsentProcessingModeInput =
	| 'ASYNC'
	| 'IMMEDIATE';

/** This field is deprecated in favor of the consent `type` field. Consents are required to have a single type. Payment consent scope. Defines possible directions for payments made with the given consent. `ME_TO_ME`: Allows moving money between accounts owned by the same user. `EXTERNAL`: Allows… */
export type PlaidPaymentInitiationConsentScopeInput = 'ME_TO_ME' | 'EXTERNAL';

/** Payment consent type. Defines possible use case for payments made with the given consent. `SWEEPING`: Allows moving money between accounts owned by the same user. `COMMERCIAL`: Allows initiating payments from the user's account to third parties. */
export type PlaidPaymentInitiationConsentTypeInput = 'SWEEPING' | 'COMMERCIAL';

/** An optional object used to restrict the accounts used for payments. If provided, the end user will be able to send payments only from the specified bank account. */
export type PlaidPaymentInitiationOptionalRestrictionBacsInput =
	| (PlaidRecipientBACSInput & Record<string, PlaidJsonValue>)
	| null;

/** A payment profile token associated with the Payment Profile data that is being requested. */
export type PlaidPaymentProfileTokenInput = string;

/** The frequency interval of the payment. */
export type PlaidPaymentScheduleIntervalInput = 'WEEKLY' | 'MONTHLY';

/** Payment scheme. If not specified - the default in the region will be used (e.g. `SEPA_CREDIT_TRANSFER` for EU). In responses, if the scheme is not explicitly specified in the request, this field is omitted. Using unsupported values will result in a failed payment. `LOCAL_DEFAULT`: The default… */
export type PlaidPaymentSchemeInput =
	| 'LOCAL_DEFAULT'
	| 'LOCAL_INSTANT'
	| 'SEPA_CREDIT_TRANSFER'
	| 'SEPA_CREDIT_TRANSFER_INSTANT'
	| null;

/** Indicates which version of the personal finance category taxonomy is being used. [View PFCv2 and PFCv1 taxonomies](https://plaid.com/documents/pfc-taxonomy-all.csv). If you enabled Transactions or Enrich before December 3, 2025 you will receive the `v1` taxonomy by default and may request `v2`… */
export type PlaidPersonalFinanceCategoryVersionInput = 'v1' | 'v2';

/** The version of the LendScore to use. Required if using LendScore. */
export type PlaidPlaidLendScoreVersionInput = 'v2.0' | 'LS1' | null;

/** Unique user identifier, created by calling `/user/create`. Either a `user_id` or the `client_user_id` must be provided. The `user_id` may only be used instead of the `client_user_id` if you were not a pre-existing user of `/user/create` as of December 10, 2025, or if you have since [migrated to… */
export type PlaidPlaidUserIDInput = string;

/** The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits. */
export type PlaidPostalCodeInput = string | null;

/** The version of Prism CashScore. If `prism_versions` is omitted entirely, your client's configured default Prism version is used (v3 if none is configured). If other Prism versions are specified but this one is not, this product is not generated. */
export type PlaidPrismCashScoreVersionInput =
	| '4.1'
	| '4'
	| '3_lite'
	| '3'
	| null;

/** The version of Prism Detect */
export type PlaidPrismDetectVersionInput = '4.1' | '4' | null;

/** The version of Prism Extend */
export type PlaidPrismExtendVersionInput = '4.1' | '4' | null;

/** The version of Prism FirstDetect. If `prism_versions` is omitted entirely, FirstDetect v3 is generated when your client's configured default Prism version is v3 or no default is configured; it is not generated if the default is v4 or v4.1. If other Prism versions are specified but this one is… */
export type PlaidPrismFirstDetectVersionInput = '3' | null;

/** The version of Prism Insights. If `prism_versions` is omitted entirely, your client's configured default Prism version is used (v3 if none is configured). If other Prism versions are specified but this one is not, this product is not generated. */
export type PlaidPrismInsightsVersionInput = '4.1' | '4' | '3' | null;

/** The versions of Prism products to evaluate */
export type PlaidPrismVersionsInput = {
	firstdetect?: PlaidPrismFirstDetectVersionInput;
	detect?: PlaidPrismDetectVersionInput;
	cashscore?: PlaidPrismCashScoreVersionInput;
	extend?: PlaidPrismExtendVersionInput;
	insights?: PlaidPrismInsightsVersionInput;
} | null;

/** The processor token obtained from the Plaid integration partner. Processor tokens are in the format: `processor-<environment>-<identifier>` */
export type PlaidProcessorTokenInput = string;

/** A list of products that an institution can support. All Items must be initialized with at least one product. The Balance product is always available and does not need to be specified during initialization. */
export type PlaidProductsInput =
	| 'assets'
	| 'auth'
	| 'balance'
	| 'balance_plus'
	| 'beacon'
	| 'identity'
	| 'identity_match'
	| 'investments'
	| 'investments_auth'
	| 'liabilities'
	| 'payment_initiation'
	| 'identity_verification'
	| 'transactions'
	| 'credit_details'
	| 'income'
	| 'income_verification'
	| 'standing_orders'
	| 'transfer'
	| 'employment'
	| 'recurring_transactions'
	| 'transactions_refresh'
	| 'signal'
	| 'statements'
	| 'processor_payments'
	| 'processor_identity'
	| 'profile'
	| 'cra_base_report'
	| 'cra_income_insights'
	| 'cra_partner_insights'
	| 'cra_network_insights'
	| 'cra_cashflow_insights'
	| 'cra_monitoring'
	| 'cra_lend_score'
	| 'cra_plaid_credit_score'
	| 'cra_qualify'
	| 'cra_home_lending'
	| 'cra_lend_score_complete'
	| 'cra_income_complete'
	| 'cra_home_lending_voa'
	| 'layer'
	| 'pay_by_bank'
	| 'protect_linked_bank'
	| 'protect_transactions';

/** The reason for terminating products. `FRAUD_FIRST_PARTY`: The end user who owns the connected bank account committed fraud using their real identity `FRAUD_FALSE_IDENTITY`: The connection was created using a false or stolen identity `FRAUD_ABUSE`: The end user is abusing the client's service or… */
export type PlaidProductsTerminateReasonCodeInput =
	| 'FRAUD_FIRST_PARTY'
	| 'FRAUD_FALSE_IDENTITY'
	| 'FRAUD_ABUSE'
	| 'FRAUD_OTHER'
	| 'FRAUD_TRANSACTION'
	| 'CONSUMER_LOAN_PAID_OFF'
	| 'CONSUMER_ACCOUNT_CLOSED'
	| 'CONSUMER_CHARGE_OFF'
	| 'CONSUMER_PAYMENT_METHOD_SWITCHED'
	| 'USER_OFFBOARDING'
	| 'DUPLICATE_ITEM'
	| 'BILLING_TERMINATION'
	| 'OTHER';

/** Specifies the reason for cancelling transfer. This is required for RfP transfers, and will be ignored for other networks. `"AC03"` - Invalid Creditor Account Number `"AM09"` - Incorrect Amount `"CUST"` - Requested By Customer - Cancellation requested `"DUPL"` - Duplicate Payment `"FRAD"` -… */
export type PlaidReasonCodeInput =
	| 'AC03'
	| 'AM09'
	| 'CUST'
	| 'DUPL'
	| 'FRAD'
	| 'TECH'
	| 'UPAY'
	| 'AC14'
	| 'AM06'
	| 'BE05'
	| 'FOCR'
	| 'MS02'
	| 'MS03'
	| 'RR04'
	| 'RUTA';

/** An object containing a Bacs account number and sort code. If an IBAN is not provided or if you need to accept domestic GBP-denominated payments, Bacs data is required. */
export type PlaidRecipientBACSInput = {
	/** The account number of the account. Maximum of 10 characters. */
	account?: string;
	/** The 6-character sort code of the account. */
	sort_code?: string;
} | null;

/** An object containing a Bacs account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, Bacs data is required. */
export type PlaidRecipientBACSNullableInput =
	| (PlaidRecipientBACSInput & Record<string, PlaidJsonValue>)
	| null;

/** Plaid's unique identifier for a recurring transfer. */
export type PlaidRecurringTransferIDInput = string;

/** A subdivision code. "Subdivision" is a generic term for "state", "province", "prefecture", "zone", etc. For the list of valid codes, see [country subdivision codes](https://plaid.com/documents/country_subdivision_codes.json). Country prefixes are omitted, since they are inferred from the… */
export type PlaidRegionInput = string | null;

/** The report type. It can be `asset`. Income report types are not yet supported. */
export type PlaidReportTypeInput = 'asset';

/** A comment submitted by a team member as part of reviewing a watchlist screening. */
export type PlaidReviewCommentInput = string | null;

/** If set, skip report generation and instead fire a `CRA_REPORT_UPDATED` error webhook carrying this code. The accepted values depend on the `scope` of the subscription being simulated, since a simulation can only fire a webhook that scope would send in Production. A `CLIENT_USER` subscription… */
export type PlaidSandboxCraServicingSimulateErrorWebhookCodeInput =
	| 'USER_NOT_FOUND'
	| 'PRODUCT_GENERATION_FAILED'
	| 'UNMATCH'
	| 'DATA_UNAVAILABLE'
	| 'NO_ELIGIBLE_ITEMS_ON_PROFILE'
	| null;

/** Optional parameters controlling the simulated report. */
export type PlaidSandboxCraServicingSimulateRequestOptionsInput = {
	/** The end of the synthesized transaction window ("the present"), as a YYYY-MM-DD date. Accepts past or future dates up to 180 days ahead; defaults to today. A later value appends newer transactions without churning earlier ones. */
	transactions_end_date?: string | null;
	error_webhook_code?: PlaidSandboxCraServicingSimulateErrorWebhookCodeInput;
} | null;

/** The webhook codes that can be fired by this test endpoint. */
export type PlaidSandboxIncomeWebhookFireRequestWebhookCodeInput =
	| 'INCOME_VERIFICATION'
	| 'USER_INCOME_VERIFICATION'
	| 'INCOME_VERIFICATION_RISK_SIGNALS'
	| 'USER_INCOME_VERIFICATION_RISK_SIGNALS';

/** Values to set on the fired webhook's payload. Each field is named after the webhook field it sets. If specified, must not be `null`. */
export type PlaidSandboxItemFireWebhookRequestOptionsInput = {
	/** The value to send as `new_transactions` in a `TRANSACTIONS` `DEFAULT_UPDATE` webhook. Defaults to 0. Only valid when `webhook_type` is `TRANSACTIONS` and `webhook_code` is `DEFAULT_UPDATE`. */
	new_transactions?: number;
};

/** Test password to use for the creation of the Sandbox Item. Default value is `pass_good`. You can also use a custom test user — reference one configured in the Dashboard via `override_username`, or set `override_username` to `user_custom` and pass the JSON-stringified custom user configuration… */
export type PlaidSandboxOverridePasswordInput = string | null;

/** Test username to use for the creation of the Sandbox Item. Default value is `user_good`. You can also use a custom test user — either set this to the username of a custom user configured in the Dashboard, or set it to `user_custom` and pass the JSON-stringified custom user configuration object… */
export type PlaidSandboxOverrideUsernameInput = string | null;

/** An optional set of options to be used when configuring the Item. If specified, must not be `null`. */
export type PlaidSandboxProcessorTokenCreateRequestOptionsInput = {
	override_username?: PlaidSandboxOverrideUsernameInput;
	override_password?: PlaidSandboxOverridePasswordInput;
};

/** Specifies options for Bank Income. This field is required if `income_verification` is included in the `initial_products` array and `bank` is specified in `income_source_types`. */
export type PlaidSandboxPublicTokenCreateRequestIncomeVerificationBankIncomeInput =
	{
		/** The number of days of data to request for the Bank Income product */
		days_requested?: number;
	};

/** An optional set of options to be used when configuring the Item. If specified, must not be `null`. */
export type PlaidSandboxPublicTokenCreateRequestOptionsInput = {
	/** Specify a webhook to associate with the new Item. */
	webhook?: string;
	override_username?: PlaidSandboxOverrideUsernameInput;
	override_password?: PlaidSandboxOverridePasswordInput;
	transactions?: PlaidSandboxPublicTokenCreateRequestOptionsTransactionsInput;
	statements?: PlaidSandboxPublicTokenCreateRequestOptionsStatementsInput;
	income_verification?: PlaidSandboxPublicTokenCreateRequestOptionsIncomeVerificationInput;
};

/** A set of parameters for income verification options. This field is required if `income_verification` is included in the `initial_products` array. */
export type PlaidSandboxPublicTokenCreateRequestOptionsIncomeVerificationInput =
	{
		/** The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options. */
		income_source_types?: Array<PlaidIncomeVerificationSourceTypeInput>;
		bank_income?: PlaidSandboxPublicTokenCreateRequestIncomeVerificationBankIncomeInput;
	};

/** An optional set of parameters corresponding to statements options. */
export type PlaidSandboxPublicTokenCreateRequestOptionsStatementsInput = {
	/** The earliest date for which to fetch statements history. Dates should be formatted as YYYY-MM-DD. */
	start_date: string;
	/** The most recent date for which to fetch statements history. Dates should be formatted as YYYY-MM-DD. */
	end_date: string;
} | null;

/** An optional set of parameters corresponding to transactions options. */
export type PlaidSandboxPublicTokenCreateRequestOptionsTransactionsInput = {
	/** Use `days_requested` instead. This field has no effect on the amount of transaction history available on the Item. */
	start_date?: string;
	/** Use `days_requested` instead. This field has no effect on the amount of transaction history available on the Item. */
	end_date?: string;
	/** The maximum number of days of transaction history to request for the Transactions product, matching [`transactions.days_requested`](https://plaid.com/docs/api/link/#link-token-create-request-transactions-days-requested) on `/link/token/create`. If no value is specified, this defaults to 90 days.… */
	days_requested?: number;
} | null;

/** The webhook codes that can be fired by this test endpoint. */
export type PlaidSandboxUserFireWebhookCodeInput =
	| 'USER_CHECK_REPORT_READY'
	| 'USER_CHECK_REPORT_FAILED'
	| 'CHECK_REPORT_READY'
	| 'CHECK_REPORT_FAILED';

/** The webhook types that can be fired by this test endpoint. */
export type PlaidSandboxUserFireWebhookTypeInput = 'CHECK_REPORT';

/** Details about the end user. Required if a root-level `user_id` is not provided. */
export type PlaidSessionTokenCreateRequestUserInput = {
	/** A unique ID representing the end user. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. It is currently used as a means of searching logs for the given user in… */
	client_user_id: string;
	user_id?: PlaidUserIdInput & string;
};

/** Data about the components comprising an address. */
export type PlaidSignalAddressDataInput = {
	/** The full city name */
	city?: string;
	/** The region or state Example: `"NC"` */
	region?: string | null;
	/** The full street address Example: `"564 Main Street, APT 15"` */
	street?: string;
	/** The postal code */
	postal_code?: string | null;
	/** The ISO 3166-1 alpha-2 country code */
	country?: string | null;
} | null;

/** The payment decision from the risk assessment. `APPROVE`: approve the transaction without requiring further actions from your customers. For example, use this field if you are placing a standard hold for all the approved transactions before making funds available to your customers. You should… */
export type PlaidSignalDecisionOutcomeInput =
	| 'APPROVE'
	| 'REVIEW'
	| 'REJECT'
	| 'TAKE_OTHER_RISK_MEASURES'
	| 'NOT_EVALUATED'
	| null;

/** Details about the end user's device. These fields are optional, but strongly recommended to increase the accuracy of results when using Signal Transaction Scores. When using a Balance-only ruleset, these fields are ignored. */
export type PlaidSignalDeviceInput = {
	/** The IP address of the device that initiated the transaction */
	ip_address?: string | null;
	/** The user agent of the device that initiated the transaction (e.g. "Mozilla/5.0") */
	user_agent?: string | null;
};

/** The payment method to complete the transaction after the risk assessment. It may be different from the default payment method. `SAME_DAY_ACH`: Same Day ACH by Nacha. The debit transaction is processed and settled on the same day. `STANDARD_ACH`: Standard ACH by Nacha. `MULTIPLE_PAYMENT_METHODS`:… */
export type PlaidSignalPaymentMethodInput =
	| 'SAME_DAY_ACH'
	| 'NEXT_DAY_ACH'
	| 'STANDARD_ACH'
	| 'MULTIPLE_PAYMENT_METHODS'
	| null;

/** The user's legal name */
export type PlaidSignalPersonNameInput = {
	/** The user's name prefix (e.g. "Mr.") */
	prefix?: string | null;
	/** The user's given name. If the user has a one-word name, it should be provided in this field. */
	given_name?: string | null;
	/** The user's middle name */
	middle_name?: string | null;
	/** The user's family name / surname */
	family_name?: string | null;
	/** The user's name suffix (e.g. "II") */
	suffix?: string | null;
} | null;

/** Details about the end user initiating the transaction (i.e., the account holder). These fields are optional, but strongly recommended to increase the accuracy of results when using Signal Transaction Scores. When using a Balance-only ruleset, these fields are ignored. */
export type PlaidSignalUserInput = {
	name?: PlaidSignalPersonNameInput;
	/** The user's phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567" */
	phone_number?: string | null;
	/** The user's email address. */
	email_address?: string | null;
	address?: PlaidSignalAddressDataInput;
};

/** An instruction specifying what steps the new Identity Verification attempt should require the user to complete: `reset` - Restart the user at the beginning of the session, regardless of whether they successfully completed part of their previous session. `incomplete` - Start the new session at… */
export type PlaidStrategyInput = 'reset' | 'incomplete' | 'infer' | 'custom';

/** Extra street information, like an apartment or suite number. If provided, a string with at least one non-whitespace character, with a max length of 50 characters. */
export type PlaidStreet2Input = string | null;

/** The primary street portion of an address. If an address is provided, this field will always be filled. A string with at least one non-whitespace alphabetical character, with a max length of 80 characters. */
export type PlaidStreetNullableInput = string | null;

/** The description of the deposit that will be passed to the receiving bank (up to 10 characters). Note that banks utilize this field differently, and may or may not show it on the bank statement. */
export type PlaidSweepDescriptionInput = string | null;

/** The status of a sweep transfer `"pending"` - The sweep is currently pending `"posted"` - The sweep has been posted `"settled"` - The sweep has settled. This is the terminal state of a successful credit sweep. `"returned"` - The sweep has been returned. This is the terminal state of a returned… */
export type PlaidSweepStatusInput =
	| 'pending'
	| 'posted'
	| 'settled'
	| 'funds_available'
	| 'returned'
	| 'failed'
	| null;

/** The trigger of the sweep `"manual"` - The sweep is created manually by the customer `"incoming"` - The sweep is created by incoming funds flow (e.g. Incoming Wire) `"balance_threshold"` - The sweep is created by balance threshold setting `"automatic_aggregate"` - The sweep is created by the… */
export type PlaidSweepTriggerInput =
	| 'manual'
	| 'incoming'
	| 'balance_threshold'
	| 'automatic_aggregate'
	| null;

/** The third-party user token associated with the requested User data. */
export type PlaidThirdPartyUserTokenInput = string;

/** An optional object to be used with the request. */
export type PlaidTransactionsEnrichRequestOptionsInput = {
	/** Include `legacy_category` and `legacy_category_id` in the response (in addition to the default `personal_finance_category`). Categories are based on Plaid's legacy taxonomy. For a full list of legacy categories, see… */
	include_legacy_category?: boolean;
	personal_finance_category_version?: PlaidPersonalFinanceCategoryVersionInput;
};

/** An optional object to be used with the request. If specified, `options` must not be `null`. */
export type PlaidTransactionsGetRequestOptionsInput = {
	/** A list of `account_ids` to retrieve for the Item Note: An error will be returned if a provided `account_id` is not associated with the Item. */
	account_ids?: Array<string>;
	/** The number of transactions to fetch. */
	count?: number;
	/** The number of transactions to skip. The default value is 0. */
	offset?: number;
	/** Include the raw unparsed transaction description from the financial institution. */
	include_original_description?: boolean | null;
	/** Personal finance categories are now returned by default. */
	include_personal_finance_category_beta?: boolean;
	/** Personal finance categories are now returned by default. */
	include_personal_finance_category?: boolean;
	/** Counterparties and extra merchant fields are now returned by default. */
	include_logo_and_counterparty_beta?: boolean;
	personal_finance_category_version?: PlaidPersonalFinanceCategoryVersionInput;
	/** This field only applies to calls for Items where the Transactions product has not already been initialized (i.e. by specifying `transactions` in the `products`, `optional_products`, or `required_if_supported_products` array when calling `/link/token/create` or by making a previous call to… */
	days_requested?: number;
};

/** An optional object to be used with the request. If specified, `options` must not be `null`. */
export type PlaidTransactionsRecurringGetRequestOptionsInput = {
	/** Personal finance categories are now returned by default. */
	include_personal_finance_category?: boolean;
	personal_finance_category_version?: PlaidPersonalFinanceCategoryVersionInput;
};

/** An optional object to be used with the request. If specified, `options` must not be `null`. */
export type PlaidTransactionsSyncRequestOptionsInput = {
	/** Include the raw unparsed transaction description from the financial institution. */
	include_original_description?: boolean | null;
	/** Personal finance categories are now returned by default. */
	include_personal_finance_category?: boolean;
	/** Counterparties and extra merchant fields are now returned by default. */
	include_logo_and_counterparty_beta?: boolean;
	personal_finance_category_version?: PlaidPersonalFinanceCategoryVersionInput;
	/** This field only applies to calls for Items where the Transactions product has not already been initialized (i.e., by specifying `transactions` in the `products`, `required_if_supported_products`, or `optional_products` array when calling `/link/token/create` or by making a previous call to… */
	days_requested?: number;
	/** If provided, the returned updates and cursor will only reflect the specified account's transactions. Omitting `account_id` returns updates for all accounts under the Item. Note that specifying an `account_id` effectively creates a separate incremental update stream -- and therefore a separate… */
	account_id?: string;
};

/** The ACH networks used for the funds flow. For requests submitted as either `ach` or `same-day-ach` the cutoff for Same Day ACH is 3:00 PM Eastern Time and the cutoff for Standard ACH transfers is 8:30 PM Eastern Time. It is recommended to submit a request at least 15 minutes before the cutoff… */
export type PlaidTransferACHNetworkInput = 'ach' | 'same-day-ach';

/** The Plaid `access_token` for the account that will be debited or credited. */
export type PlaidTransferAccessTokenInput = string;

/** The Plaid `account_id` corresponding to the end-user account that will be debited or credited. */
export type PlaidTransferAccountIDInput = string;

/** The amount of the transfer (decimal string with two digits of precision e.g. "10.00"). When calling `/transfer/authorization/create`, specify the maximum amount to authorize. When calling `/transfer/create`, specify the exact amount of the transfer, up to a maximum of the amount authorized. If… */
export type PlaidTransferAmountInput = string;

/** A free-form map of client-supplied risk-relevant context for this authorization. Plaid may use these attributes to inform future versions of our risk models. The following limitations apply: Keys must match the regular expression `^[A-Za-z0-9_.-]{1,40}$` Values must be strings (no nested… */
export type PlaidTransferAuthorizationCustomAttributesInput = {
	[key: string]: string;
} | null;

/** Information about the device being used to initiate the authorization. These fields are not currently incorporated into the risk check. */
export type PlaidTransferAuthorizationDeviceInput = {
	/** The IP address of the device being used to initiate the authorization. */
	ip_address?: string;
	/** The user agent of the device being used to initiate the authorization. */
	user_agent?: string;
};

/** Plaid's unique identifier for a transfer authorization. */
export type PlaidTransferAuthorizationIDInput = string;

/** A random key provided by the client, per unique authorization, which expires after 48 hours. Maximum of 50 characters. The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create an authorization fails… */
export type PlaidTransferAuthorizationIdempotencyKeyInput = string | null;

/** Typed attributes of the end user that Plaid models directly in transfer authorization decisioning. Use `custom_attributes` for any other risk-relevant context. */
export type PlaidTransferAuthorizationUserAttributesInput = {
	/** The date and time the end user created their account on your platform, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). This is the user's account with you, not a Plaid `account_id`. */
	account_created_time?: string | null;
	/** The total number of payments the end user has successfully completed on your platform since their account was created, across all payment methods. Excludes the payment being authorized, and excludes payments that were returned, charged back, or subsequently failed. */
	successful_payment_count?: number | null;
} | null;

/** The legal name and other information for the account holder. If the account has multiple account holders, provide the information for the account holder on whose behalf the authorization is being requested. The `user.legal_name` field is required. Other fields are optional (for `rfp` transfers,… */
export type PlaidTransferAuthorizationUserInRequestInput = {
	/** The user's legal name. If the user is a business, provide the business name. */
	legal_name: string;
	/** The user's phone number. */
	phone_number?: string;
	/** The user's email address. */
	email_address?: string;
	address?: PlaidTransferUserAddressInRequestInput;
};

/** Deprecated. `authorization_id` is now used as idempotency instead. A random key provided by the client, per unique transfer. Maximum of 50 characters. The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to… */
export type PlaidTransferCreateIdempotencyKeyInput = string;

/** This field is now deprecated. You may ignore it for transfers created on and after 12/01/2023. Specifies the source of funds for the transfer. Only valid for `credit` transfers, and defaults to `sweep` if not specified. This field is not specified for `debit` transfers. `sweep` - Sweep funds… */
export type PlaidTransferCreditFundsSourceInput =
	| 'sweep'
	| 'prefunded_rtp_credits'
	| 'prefunded_ach_credits'
	| null;

/** Information about the device being used to initiate the authorization. */
export type PlaidTransferDeviceInput = {
	/** The IP address of the device being used to initiate the authorization. */
	ip_address: string;
	/** The user agent of the device being used to initiate the authorization. */
	user_agent: string;
};

/** The type of transfer. This will be either `debit` or `credit`. A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account. */
export type PlaidTransferEventListTransferTypeInput = 'debit' | 'credit' | null;

/** The type of event that this transfer represents. Event types with prefix `sweep` represent events for Plaid Ledger sweeps. `pending`: A new transfer was created; it is in the pending state. `cancelled`: The transfer was cancelled by the client. `failed`: The transfer failed, no funds were moved.… */
export type PlaidTransferEventTypeInput =
	| 'pending'
	| 'cancelled'
	| 'failed'
	| 'posted'
	| 'settled'
	| 'funds_available'
	| 'guaranteed'
	| 'returned'
	| 'adjustment'
	| 'guarantee_reimbursed'
	| 'client_return_recovered'
	| 'plaid_return_recovered'
	| 'swept'
	| 'swept_settled'
	| 'return_swept'
	| 'sweep.pending'
	| 'sweep.posted'
	| 'sweep.settled'
	| 'sweep.returned'
	| 'sweep.failed'
	| 'sweep.funds_available'
	| 'refund.pending'
	| 'refund.cancelled'
	| 'refund.failed'
	| 'refund.posted'
	| 'refund.settled'
	| 'refund.returned'
	| 'refund.swept'
	| 'refund.return_swept';

/** The amount to deduct from `transfer.amount` and distribute to the platform's Ledger balance as a facilitator fee (decimal string with two digits of precision e.g. "10.00"). The remainder will go to the end-customer's Ledger balance. This must be value greater than 0 and less than the… */
export type PlaidTransferFacilitatorFeeInput = string;

/** The failure reason if the event type for a transfer is `"failed"` or `"returned"`, or the adjustment reason if the event type is `"adjustment"`. Null value otherwise. */
export type PlaidTransferFailureInput = {
	/** The failure code, e.g. `R01`. A failure code will be provided if the transfer status is `returned`, and may also be provided if the transfer status is `failed`. See [ACH return codes](https://plaid.com/docs/errors/transfer/#ach-return-codes) for a full listing of ACH return codes and [RTP/RfP… */
	failure_code?: string | null;
	/** The ACH return code, e.g. `R01`. A return code will be provided if the transfer status is `returned`, and may also be provided if the transfer status is `failed`. For a full listing of ACH return codes, see [Transfer errors](https://plaid.com/docs/errors/transfer/#ach-return-codes). */
	ach_return_code?: string | null;
	/** A human-readable description of the reason for the failure, reversal, or adjustment. */
	description?: string;
} | null;

/** The originator's funding account, linked with Plaid Link or `/transfer/migrate_account`. */
export type PlaidTransferFundingAccountInput = {
	access_token: PlaidAccessTokenInput;
	/** The Plaid `account_id` for the newly created Item. */
	account_id: string;
};

/** The originator's funding account, linked with Plaid Link or `/transfer/migrate_account`. */
export type PlaidTransferFundingAccountWithDisplayNameInput =
	PlaidTransferFundingAccountInput & {
		/** The name for the funding account that is displayed in the Plaid dashboard. */
		display_name?: string;
	};

/** Plaid's unique identifier for a transfer. */
export type PlaidTransferIDInput = string;

/** The ID of the transfer to refund. */
export type PlaidTransferIDForRefundInput = string;

/** The direction of the flow of transfer funds. `PAYMENT`: Transfers funds from an end user's account to your business account. `DISBURSEMENT`: Transfers funds from your business account to an end user's account. */
export type PlaidTransferIntentCreateModeInput = 'PAYMENT' | 'DISBURSEMENT';

/** The network or rails used for the transfer. Defaults to `same-day-ach`. For transfers submitted using `ach`, the Standard ACH cutoff is 8:30 PM Eastern Time. For transfers submitted using `same-day-ach`, the Same Day ACH cutoff is 3:00 PM Eastern Time. It is recommended to send the request 15… */
export type PlaidTransferIntentCreateNetworkInput =
	| 'ach'
	| 'same-day-ach'
	| 'rtp';

/** Specify which funding account to use. Customers can find a list of `funding_account_id`s in the Accounts page of the Plaid Dashboard, under the "Account ID" column. If this field is left blank, the funding account associated with the specified Ledger will be used. If an `originator_client_id` is… */
export type PlaidTransferLedgerFundingAccountIDRequestInput = string | null;

/** The asynchronous event to be simulated. May be: `sweep.posted`, `sweep.settled`, `sweep.failed`, `sweep.returned`, or `sweep.funds_available` (deposits only). An error will be returned if the event type is incompatible with the current ledger sweep status. Compatible status --> event type… */
export type PlaidTransferLedgerSweepSimulateEventTypeInput =
	| 'sweep.posted'
	| 'sweep.settled'
	| 'sweep.returned'
	| 'sweep.failed'
	| 'sweep.funds_available';

/** The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply: The JSON values must be Strings (no nested JSON objects allowed) Only ASCII characters may be used Maximum of 50 key/value pairs Maximum key length of 40 characters Maximum… */
export type PlaidTransferMetadataInput = { [key: string]: string } | null;

/** Specify the account used to fund the transfer. Should be specified if using legacy funding methods only. If using Plaid Ledger, leave this field blank. Customers can find a list of `funding_account_id`s in the Accounts page of your Plaid Dashboard, under the "Account ID" column. If this field is… */
export type PlaidTransferMigratedFundingAccountIDRequestInput = string | null;

/** The network or rails used for the transfer. For transfers submitted as `ach` or `same-day-ach`, the Standard ACH cutoff is 8:30 PM Eastern Time. For transfers submitted as `same-day-ach`, the Same Day ACH cutoff is 3:00 PM Eastern Time. It is recommended to send the request 15 minutes prior to… */
export type PlaidTransferNetworkInput =
	| 'ach'
	| 'same-day-ach'
	| 'rtp'
	| 'wire'
	| 'rfp';

/** Client ID of the customer that owns the Ledger balance. This is so Plaid knows which of your customers to pay out to or collect funds from. Only applicable for [Platform customers](https://plaid.com/docs/transfer/application/#originators-vs-platforms). Do not include if you're paying out to… */
export type PlaidTransferOriginatorClientIDInput = string | null;

/** The payment profile token associated with the Payment Profile that will be debited or credited. Required if not using `access_token`. */
export type PlaidTransferPaymentProfileTokenInput = string;

/** The client ID of the originator */
export type PlaidTransferPlatformOriginatorClientIDInput = string;

/** Home address of a person */
export type PlaidTransferPlatformPersonAddressInput = {
	/** The full city name. */
	city: string;
	/** Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form. */
	country: string;
	/** The postal code of the address. */
	postal_code: string;
	/** An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc. */
	region: string;
	/** The primary street portion of an address. A string with at least one non-whitespace alphabetical character, with a max length of 80 characters. */
	street: string;
	/** Extra street information, like an apartment or suite number. If provided, a string with at least one non-whitespace character, with a max length of 50 characters. */
	street2?: string;
};

/** ID number of the person */
export type PlaidTransferPlatformPersonIDNumberInput = {
	/** Value of the person's ID Number. Alpha-numeric, with all formatting characters stripped. */
	value: string;
	type: PlaidIDNumberTypeInput;
};

/** The person's legal name */
export type PlaidTransferPlatformPersonNameInput = {
	given_name: PlaidGivenNameFieldInput;
	family_name: PlaidFamilyNameFieldInput;
};

/** A single requirement submission */
export type PlaidTransferPlatformRequirementSubmissionInput = {
	/** The type of requirement being submitted. See [Requirement type schema documentation](https://docs.google.com/document/d/1NEQkTD0sVK50iAQi6xHigrexDUxZ4QxXqSEfV_FFTiU/) for a list of requirement types and possible values. */
	requirement_type: string;
	/** The value of the requirement, which can be a string or an object depending on the `requirement_type`. If it is an object, the object should be JSON marshaled into a string. See [Requirement type schema… */
	value: string;
	/** The `person_id` of the person the requirement submission is related to. A `person_id` is returned by `/transfer/platform/person/create`. This field should not be included for requirements that are not related to a person. */
	person_id?: string;
};

/** Metadata related to the acceptance of Terms of Service */
export type PlaidTransferPlatformTOSAcceptanceMetadataInput = {
	/** Indicates whether the TOS agreement was accepted */
	agreement_accepted: boolean;
	/** The IP address of the originator when they accepted the TOS. Formatted as an IPv4 or IPv6 IP address */
	originator_ip_address: string;
	/** ISO8601 timestamp indicating when the originator accepted the TOS */
	agreement_accepted_at: string;
};

/** A random key provided by the client, per unique recurring transfer. Maximum of 50 characters. The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a recurring transfer fails due to a network… */
export type PlaidTransferRecurringIdempotencyKeyInput = string;

/** Networks eligible for recurring transfers. */
export type PlaidTransferRecurringNetworkInput = 'ach' | 'same-day-ach' | 'rtp';

/** The schedule that the recurring transfer will be executed on. */
export type PlaidTransferRecurringScheduleInput = {
	interval_unit: PlaidTransferScheduleIntervalUnitInput;
	interval_count: PlaidTransferScheduleIntervalCountInput;
	/** The day of the interval on which to schedule the transfer. If the `interval_unit` is `week`, `interval_execution_day` should be an integer from 1 (Monday) to 5 (Friday). If the `interval_unit` is `month`, `interval_execution_day` should be an integer indicating which day of the month to make the… */
	interval_execution_day: number;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will begin on the first `interval_execution_day` on or after the `start_date`. For `rtp` recurring transfers, `start_date` must be in the future. Otherwise, if the first `interval_execution_day`… */
	start_date: string;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will end on the last `interval_execution_day` on or before the `end_date`. If the `interval_execution_day` between the start date and the end date (inclusive) is also the same day that… */
	end_date?: string | null;
};

/** The amount of the refund (decimal string with two digits of precision e.g. "10.00"). */
export type PlaidTransferRefundAmountInput = string;

/** Plaid's unique identifier for a refund. */
export type PlaidTransferRefundIDInput = string;

/** A random key provided by the client, per unique refund. Maximum of 50 characters. The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a refund fails due to a network connection error, you can… */
export type PlaidTransferRefundIdempotencyKeyInput = string;

/** The number of recurring `interval_units` between originations. The recurring interval (before holiday adjustment) is calculated by multiplying `interval_unit` and `interval_count`. For example, to schedule a recurring transfer which originates once every two weeks, set `interval_unit` = `week`… */
export type PlaidTransferScheduleIntervalCountInput = number;

/** The unit of the recurring interval. */
export type PlaidTransferScheduleIntervalUnitInput = 'week' | 'month';

/** Plaid's unique identifier for a sweep. */
export type PlaidTransferSweepIDInput = string;

/** Plaid's unique identifier for a test clock. For more details, see [Simulating recurring transfers](https://plaid.com/docs/transfer/sandbox/#simulating-recurring-transfers). */
export type PlaidTransferTestClockIDInput = string;

/** The type of transfer. This will be either `debit` or `credit`. A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account. */
export type PlaidTransferTypeInput = 'debit' | 'credit';

/** The address associated with the account holder. */
export type PlaidTransferUserAddressInRequestInput = {
	/** The street number and name (i.e., "100 Market St."). */
	street?: string;
	/** Ex. "San Francisco" */
	city?: string;
	/** The state or province (e.g., "CA"). */
	region?: string;
	/** The postal code (e.g., "94103"). */
	postal_code?: string;
	/** A two-letter country code (e.g., "US"). */
	country?: string;
};

/** The legal name and other information for the account holder. */
export type PlaidTransferUserInRequestInput = {
	/** The user's legal name. */
	legal_name: string;
	/** The user's phone number. Phone number input may be validated against valid number ranges; number strings that do not match a real-world phone numbering scheme may cause the request to fail, even in the Sandbox test environment. */
	phone_number?: string;
	/** The user's email address. */
	email_address?: string;
	address?: PlaidTransferUserAddressInRequestInput;
};

/** The legal name and other information for the account holder. */
export type PlaidTransferUserInRequestDeprecatedInput = {
	/** The user's legal name. */
	legal_name?: string;
	/** The user's phone number. */
	phone_number?: string;
	/** The user's email address. */
	email_address?: string;
	address?: PlaidTransferUserAddressInRequestInput;
} | null;

/** Information specific to wire transfers. */
export type PlaidTransferWireDetailsInput = {
	/** Additional information from the wire originator to the beneficiary. Max 140 characters; no single word may exceed 35 characters. */
	message_to_beneficiary?: string | null;
	/** The fee amount deducted from the original transfer during a wire return, if applicable. */
	wire_return_fee?: string | null;
} | null;

/** An 'http' or 'https' URL (must begin with either of those). */
export type PlaidURLInput = string;

/** An 'http' or 'https' URL (must begin with either of those). */
export type PlaidURLNullableInput = string | null;

/** Search terms for editing an entity watchlist screening */
export type PlaidUpdateEntityScreeningRequestSearchTermsInput = {
	entity_watchlist_program_id: PlaidEntityWatchlistProgramIDInput;
	legal_name?: PlaidEntityWatchlistScreeningNameInput;
	document_number?: PlaidWatchlistScreeningDocumentValueInput;
	email_address?: PlaidEmailAddressInput;
	country?: PlaidGenericCountryCodeInput;
	phone_number?: PlaidWatchlistScreeningPhoneNumberInput;
	url?: PlaidURLInput;
} | null;

/** Search terms for editing an individual watchlist screening */
export type PlaidUpdateIndividualScreeningRequestSearchTermsInput = {
	watchlist_program_id?: PlaidWatchlistProgramIDInput;
	legal_name?: PlaidWatchlistScreeningIndividualNameInput;
	date_of_birth?: PlaidISO8601DateInput;
	document_number?: PlaidWatchlistScreeningDocumentValueInput;
	country?: PlaidGenericCountryCodeInput;
} | null;

/** Home address for the user. Supported values are: not provided, address with only country code or full address. For more context on this field, see [Input Validation by Country](https://plaid.com/docs/identity-verification/hybrid-input-validation/#input-validation-by-country). */
export type PlaidUserAddressInput = {
	street?: PlaidStreetNullableInput;
	street2?: PlaidStreet2Input;
	city?: PlaidCityNullableInput;
	region?: PlaidRegionInput;
	postal_code?: PlaidPostalCodeInput;
	country: PlaidGenericCountryCodeInput;
} | null;

/** ID number submitted by the user. If the user has not submitted this data yet, this field will be `null`. Otherwise, both fields are guaranteed to be filled. */
export type PlaidUserIDNumberInput = {
	value: PlaidIDNumberValueInput;
	type: PlaidIDNumberTypeInput;
} | null;

/** The Plaid `user_id` of the User associated with this webhook, warning, or error. */
export type PlaidUserIdInput = string;

/** The income category for a specified income source */
export type PlaidUserStatedIncomeSourceCategoryInput =
	| 'OTHER'
	| 'SALARY'
	| 'UNEMPLOYMENT'
	| 'CASH'
	| 'GIG_ECONOMY'
	| 'RENTAL'
	| 'CHILD_SUPPORT'
	| 'MILITARY'
	| 'RETIREMENT'
	| 'LONG_TERM_DISABILITY'
	| 'BANK_INTEREST';

/** The pay frequency of a specified income source */
export type PlaidUserStatedIncomeSourceFrequencyInput =
	| 'UNKNOWN'
	| 'WEEKLY'
	| 'BIWEEKLY'
	| 'SEMI_MONTHLY'
	| 'MONTHLY';

/** The pay type - `GROSS`, `NET`, or `UNKNOWN` for a specified income source */
export type PlaidUserStatedIncomeSourcePayTypeInput =
	| 'UNKNOWN'
	| 'GROSS'
	| 'NET';

/** The user token associated with the user for which data is being requested. This field is used only by customers with pre-existing integrations that already use the `user_token` field. All other customers should use the `user_id` instead. For more details, see [New User… */
export type PlaidUserTokenInput = string;

/** The virtual timestamp on the test clock. This will be of the form `2006-01-02T15:04:05Z`. */
export type PlaidVirtualTimeInput = string;

/** An ISO-4217 currency code, used with e-wallets and transactions. */
export type PlaidWalletISOCurrencyCodeInput = 'GBP' | 'EUR';

/** The amount and currency of a transaction */
export type PlaidWalletTransactionAmountInput = {
	iso_currency_code: PlaidWalletISOCurrencyCodeInput;
	/** The amount of the transaction. Must contain at most two digits of precision e.g. `1.23`. */
	value: number;
};

/** An object representing the e-wallet transaction's counterparty */
export type PlaidWalletTransactionCounterpartyInput = {
	/** The name of the counterparty */
	name: string;
	numbers: PlaidWalletTransactionCounterpartyNumbersInput;
	address?: PlaidPaymentInitiationAddressInput;
	/** The counterparty's birthdate, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. */
	date_of_birth?: string | null;
	holder_category?: PlaidWalletTransactionCounterpartyHolderCategoryInput;
	/** Set to `true` if you have already verified that this counterparty owns the account, either through your own checks or through Plaid Auth or Identity. Plaid then skips its payee verification check. Whether Plaid runs a check is determined by Plaid configuration, so this field can only suppress a… */
	is_verified?: boolean;
};

/** The account number and sort code of the counterparty's account. The account number must be exactly 8 characters. */
export type PlaidWalletTransactionCounterpartyBACSInput =
	PlaidRecipientBACSInput & Record<string, PlaidJsonValue>;

/** Whether the counterparty is a personal or a business account holder. Payee verification schemes match a different set of identifiers for a natural person and a legal entity. `personal`: the counterparty is an individual. `business`: the counterparty is a company. If this is omitted, a payee… */
export type PlaidWalletTransactionCounterpartyHolderCategoryInput =
	| 'personal'
	| 'business';

/** International Bank Account Number for a Wallet Transaction */
export type PlaidWalletTransactionCounterpartyInternationalInput = {
	iban?: PlaidNumbersIBANInput;
} | null;

/** The counterparty's bank account numbers. Exactly one of IBAN or Bacs data is required. */
export type PlaidWalletTransactionCounterpartyNumbersInput = {
	bacs?: PlaidWalletTransactionCounterpartyBACSInput;
	international?: PlaidWalletTransactionCounterpartyInternationalInput;
};

/** A random key provided by the client, per unique wallet transaction. Maximum of 128 characters. The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a wallet transaction fails due to a network connection error,… */
export type PlaidWalletTransactionIdempotencyKeyInput = string;

/** Additional wallet transaction options */
export type PlaidWalletTransactionListRequestOptionsInput = {
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date. */
	start_time?: string;
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date. */
	end_time?: string;
} | null;

/** ID of the associated program. */
export type PlaidWatchlistProgramIDInput = string;

/** The numeric or alphanumeric identifier associated with this document. Must be between 4 and 32 characters long, and cannot have leading or trailing spaces. */
export type PlaidWatchlistScreeningDocumentValueInput = string;

/** The numeric or alphanumeric identifier associated with this document. Must be between 4 and 32 characters long, and cannot have leading or trailing spaces. */
export type PlaidWatchlistScreeningDocumentValueNullableInput = string | null;

/** The name of a field that can be reset back to null */
export type PlaidWatchlistScreeningEntityUpdateRequestResettableFieldInput =
	'assignee';

/** A list of fields to reset back to null */
export type PlaidWatchlistScreeningEntityUpdateRequestResettableFieldListInput =
	Array<PlaidWatchlistScreeningEntityUpdateRequestResettableFieldInput> | null;

/** ID of the associated screening hit. */
export type PlaidWatchlistScreeningHitIDInput = string;

/** ID of the associated screening. */
export type PlaidWatchlistScreeningIndividualIDInput = string;

/** The legal name of the individual being screened. Must have at least one alphabetical character, have a maximum length of 100 characters, and not include leading or trailing spaces. */
export type PlaidWatchlistScreeningIndividualNameInput = string;

/** The name of a field that can be reset back to null */
export type PlaidWatchlistScreeningIndividualUpdateRequestResettableFieldInput =
	'assignee';

/** A list of fields to reset back to null */
export type PlaidWatchlistScreeningIndividualUpdateRequestResettableFieldListInput =
	Array<PlaidWatchlistScreeningIndividualUpdateRequestResettableFieldInput> | null;

/** A phone number in E.164 format. */
export type PlaidWatchlistScreeningPhoneNumberInput = string;

/** A phone number in E.164 format. */
export type PlaidWatchlistScreeningPhoneNumberNullableInput = string | null;

/** Search inputs for creating a watchlist screening */
export type PlaidWatchlistScreeningRequestSearchTermsInput = {
	watchlist_program_id: PlaidWatchlistProgramIDInput;
	legal_name: PlaidWatchlistScreeningIndividualNameInput;
	date_of_birth?: PlaidISO8601DateInput;
	document_number?: PlaidWatchlistScreeningDocumentValueInput;
	country?: PlaidGenericCountryCodeInput;
};

/** A status enum indicating whether a screening is still pending review, has been rejected, or has been cleared. */
export type PlaidWatchlistScreeningStatusInput =
	| 'rejected'
	| 'pending_review'
	| 'cleared';

/** The current delivery status of the webhook. `PENDING`: Plaid hasn't recorded a successful delivery and may retry. The webhook may have been delivered even if its status is `PENDING`. `DELIVERED`: Your endpoint returned a 2xx response. `FAILED`: Plaid stopped retrying without receiving a 2xx… */
export type PlaidWebhookEventDeliveryStatusInput =
	| 'PENDING'
	| 'DELIVERED'
	| 'FAILED';

/** The webhook types that can be fired by this test endpoint. */
export type PlaidWebhookTypeInput =
	| 'AUTH'
	| 'HOLDINGS'
	| 'INVESTMENTS_TRANSACTIONS'
	| 'ITEM'
	| 'LIABILITIES'
	| 'TRANSACTIONS'
	| 'ASSETS'
	| 'IDENTITY';

/** Analyzed AAMVA data for the associated hit. Note: This field is only available for U.S. driver's licenses issued by participating states. */
export type PlaidAAMVAAnalysis = {
	/** The overall outcome of checking the associated hit against the issuing state database. */
	is_verified?: boolean | null;
	id_number?: PlaidAAMVAMatchResult | null;
	id_issue_date?: PlaidAAMVAMatchResult | null;
	id_expiration_date?: PlaidAAMVAMatchResult | null;
	street?: PlaidAAMVADetailedMatchResult | null;
	city?: PlaidAAMVAMatchResult | null;
	postal_code?: PlaidAAMVADetailedMatchResult | null;
	date_of_birth?: PlaidAAMVAMatchResult | null;
	gender?: PlaidAAMVAMatchResult | null;
	height?: PlaidAAMVAMatchResult | null;
	eye_color?: PlaidAAMVAMatchResult | null;
	first_name?: PlaidAAMVADetailedMatchResult | null;
	middle_name?: PlaidAAMVADetailedMatchResult | null;
	last_name?: PlaidAAMVADetailedMatchResult | null;
} | null;

/** The outcome of checking the associated hit against state databases. `match` - The field is an exact match with the state database. `partial_match` - The field is a partial match with the state database. `no_match` - The field is not an exact match with the state database. `no_data` - The field… */
export type PlaidAAMVADetailedMatchResult = string;

/** The outcome of checking the particular field against state databases. `match` - The field is an exact match with the state database. `no_match` - The field is not an exact match with the state database. `no_data` - The field was unable to be checked against state databases. */
export type PlaidAAMVAMatchResult = string;

/** Specifies the use case of the transfer. Required for transfers on an ACH network. For more details, see [ACH SEC codes](https://plaid.com/docs/transfer/creating-transfers/#ach-sec-codes). Codes supported for credits: `ccd`, `ppd` Codes supported for debits: `ccd`, `ppd`, `tel`, `web` `"ccd"` -… */
export type PlaidACHClass = string;

/** Your Plaid API `client_id`. The `client_id` is required and may be provided either in the `PLAID-CLIENT-ID` header or as part of a request body. */
export type PlaidAPIClientID = string;

/** Information about the APR on the account. */
export type PlaidAPR = {
	/** Annual Percentage Rate applied. */
	apr_percentage?: number | null;
	/** The type of balance to which the APR applies. */
	apr_type?: string | null;
	/** Amount of money that is subjected to the APR if a balance was carried beyond payment due date. How it is calculated can vary by card issuer. It is often calculated as an average daily balance. */
	balance_subject_to_apr?: number | null;
	/** Amount of money charged due to interest from last statement. */
	interest_charge_amount?: number | null;
};

/** The access token associated with the Item for which data is being requested. */
export type PlaidAccessToken = string;

/** Asset information about an account */
export type PlaidAccountAssets = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the… */
	account_id?: string | null;
	balances?: PlaidAssetReportAccountBalance | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself */
	name?: string | null;
	/** The official name of the account as given by the financial institution */
	official_name?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	/** The current verification status of an Auth Item initiated through Automated or Manual micro-deposits. Returned for Auth Items only. `pending_automatic_verification`: The Item is pending automatic verification. `pending_manual_verification`: The Item is pending manual micro-deposit verification.… */
	verification_status?: string | null;
	/** A unique and persistent identifier for accounts that can be used to trace multiple instances of the same account across different Items for depository accounts. This is currently an opt-in field and only supported for Chase Items. */
	persistent_account_id?: string | null;
	/** The duration of transaction history available within this report for this Item, typically defined as the time since the date of the earliest transaction in that account. */
	days_available?: number | null;
	/** Transaction history associated with the account. */
	transactions?: Array<PlaidAssetReportTransaction> | null;
	investments?: PlaidAssetReportInvestments | null;
	/** Data returned by the financial institution about the account owner or owners. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner`… */
	owners?: Array<PlaidOwner> | null;
	ownership_type?: PlaidOwnershipType | null;
	/** Calculated data about the historical balances on the account. Available for `credit` and `depository` type accounts. */
	historical_balances?: Array<PlaidHistoricalBalance> | null;
	account_insights?: PlaidAccountInsights | null;
};

/** A set of fields describing the balance for an account. For real-time values, use `/accounts/balance/get` or `/signal/evaluate` (with a Balance-only ruleset), which are fetched live from the institution at request time. Values returned by other endpoints may be cached, or adjusted by Plaid to… */
export type PlaidAccountBalance = {
	/** The amount of funds available to be withdrawn from the account, as determined by the financial institution. For `credit`-type accounts, the `available` balance typically equals the `limit` less the `current` balance, less any pending outflows plus any pending inflows. For `depository`-type… */
	available?: number | null;
	/** The total amount of funds in or owed by the account. For `credit`-type accounts, a positive balance indicates the amount owed; a negative amount indicates the lender owing the account holder. For `loan`-type accounts, the current balance is the principal remaining on the loan, except in the case… */
	current?: number | null;
	/** For `credit`-type accounts, this represents the credit limit. For `depository`-type accounts, this represents the pre-arranged overdraft limit, which is common for current (checking) accounts in Europe. In North America, this field is typically only available for `credit`-type accounts. */
	limit?: number | null;
	/** The ISO-4217 currency code of the balance. Always null if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the balance. Always null if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** Timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time the balance was updated. This field is returned only when the institution is `ins_128026` (Capital One) or `ins_136439` (Apple Card). */
	last_updated_datetime?: string | null;
};

/** A single account at a financial institution. */
export type PlaidAccountBase = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the… */
	account_id?: string | null;
	balances?: PlaidAccountBalance | null;
	/** The last 2-4 alphanumeric characters of either the account's displayed mask or the account's official account number. Note that the mask may be non-unique between an Item's accounts. */
	mask?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself */
	name?: string | null;
	/** The official name of the account as given by the financial institution */
	official_name?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	/** Indicates an Item's micro-deposit-based verification or database verification status. This field is only populated when using Auth and falling back to micro-deposit or database verification. Possible values are: `pending_automatic_verification`: The Item is pending automatic verification.… */
	verification_status?: string | null;
	/** The account holder name that was used for micro-deposit and/or database verification. Only returned for Auth Items created via micro-deposit or database verification. This name was manually-entered by the user during Link, unless it was otherwise provided via the `user.legal_name` request field… */
	verification_name?: string | null;
	verification_insights?: PlaidAccountVerificationInsights | null;
	/** A unique and persistent identifier for accounts that can be used to trace multiple instances of the same account across different Items for depository accounts. This field is currently supported only for Items at institutions that use Tokenized Account Numbers (i.e., Chase, PNC, and US Bank).… */
	persistent_account_id?: string | null;
	/** The annual percentage yield (APY) on an interest-bearing deposit account, expressed as a percentage (e.g. `4.25` means 4.25%). In the event that the APY is not provided by the financial institution, Plaid will return a value of `null`. */
	apy?: number | null;
	holder_category?: PlaidAccountHolderCategory | null;
	/** The `account_id` of the account on the paired Item (see `paired_item_id`) that represents the same bank account as this one. For an account on a Plaid Inc Item, this is the matching account on its paired Plaid Check Item, and the reverse for an account on a Plaid Check Item. Only returned for… */
	paired_account_id?: string | null;
};

/** The `account_filters` specified in the original call to `/link/token/create`. */
export type PlaidAccountFiltersResponse = {
	depository?: PlaidDepositoryFilter | null;
	credit?: PlaidCreditFilter | null;
	loan?: PlaidLoanFilter | null;
	investment?: PlaidInvestmentFilter | null;
};

/** Indicates the account's categorization as either a personal or a business account. This field is currently in beta; to request access, contact your account manager. Coverage varies by institution, with approximately 70% of accounts populated overall. */
export type PlaidAccountHolderCategory = string | null;

/** Identity information about an account */
export type PlaidAccountIdentity = PlaidAccountBase & {
	/** The name of the account, either assigned by the user or by the financial institution itself */
	name?: string | null;
	/** The official name of the account as given by the financial institution */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of either the account's displayed mask or the account's official account number. Note that the mask may be non-unique between an Item's accounts. */
	mask?: string | null;
	/** The account holder name that was used for micro-deposit and/or database verification. Only returned for Auth Items created via micro-deposit or database verification. This name was manually-entered by the user during Link, unless it was otherwise provided via the `user.legal_name` request field… */
	verification_name?: string | null;
	/** Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. To determine whether the… */
	owners?: Array<PlaidOwner> | null;
};

/** Identity information about an account */
export type PlaidAccountIdentityDocumentUpload = PlaidAccountBase & {
	/** Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. To determine whether the… */
	owners?: Array<PlaidOwner> | null;
	/** Data about the documents that were uploaded as proof of account ownership. */
	documents?: Array<PlaidIdentityDocumentUpload> | null;
};

/** Identity match scores for an account */
export type PlaidAccountIdentityMatchScore = PlaidAccountBase & {
	/** The name of the account, either assigned by the user or by the financial institution itself */
	name?: string | null;
	/** The official name of the account as given by the financial institution */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of either the account's displayed mask or the account's official account number. Note that the mask may be non-unique between an Item's accounts. */
	mask?: string | null;
	/** The account holder name that was used for micro-deposit and/or database verification. Only returned for Auth Items created via micro-deposit or database verification. This name was manually-entered by the user during Link, unless it was otherwise provided via the `user.legal_name` request field… */
	verification_name?: string | null;
	legal_name?: PlaidNameMatchScore | null;
	phone_number?: PlaidPhoneNumberMatchScore | null;
	email_address?: PlaidEmailAddressMatchScore | null;
	address?: PlaidAddressMatchScore | null;
};

/** This is a container object for all lending-related insights. This field will be returned only for European customers. */
export type PlaidAccountInsights = {
	risk?: PlaidRiskIndicators | null;
	affordability?: PlaidAffordabilityInsights | null;
} | null;

/** See the [Account type schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full listing of account types and corresponding subtypes. */
export type PlaidAccountSubtype = string | null;

/** `investment:` Investment account. In API versions 2018-05-22 and earlier, this type is called `brokerage` instead. `credit:` Credit card `depository:` Depository account `loan:` Loan account `payroll:` Payroll account `other:` Non-specified account type See the [Account type… */
export type PlaidAccountType = string;

/** Insights from performing database verification for the account. Only returned for Auth Items using Database Auth. */
export type PlaidAccountVerificationInsights = {
	/** Indicates the score of the name match between the given name provided during database verification (available in the [`verification_name`](https://plaid.com/docs/api/products/auth/#auth-get-response-accounts-verification-name) field if using standard Database Auth, or provided in the request if… */
	name_match_score?: number | null;
	network_status?: PlaidAccountVerificationInsightsNetworkStatus | null;
	previous_returns?: PlaidAccountVerificationInsightsPreviousReturns | null;
	account_number_format?: PlaidAccountVerificationInsightsAccountNumberFormat | null;
};

/** Indicator of account number format validity for institution. `valid`: indicates that the account number has a correct format for the institution. `invalid`: indicates that the account number has an incorrect format for the institution. `unknown`: indicates that there was not enough information… */
export type PlaidAccountVerificationInsightsAccountNumberFormat = string;

/** Status information about the account and routing number in the Plaid network. */
export type PlaidAccountVerificationInsightsNetworkStatus = {
	/** Indicates whether we found at least one matching account for the ACH account and routing number. */
	has_numbers_match?: boolean | null;
	/** Indicates if at least one matching account for the ACH account and routing number is already verified. */
	is_numbers_match_verified?: boolean | null;
};

/** Information about known ACH returns for the account and routing number. */
export type PlaidAccountVerificationInsightsPreviousReturns = {
	/** Indicates whether Plaid's data sources include a known administrative ACH return for this account and routing number. */
	has_previous_administrative_return?: boolean | null;
};

/** AccountsGetResponse defines the response schema for `/accounts/get` and `/accounts/balance/get`. */
export type PlaidAccountsGetResponse = {
	/** An array of financial institution accounts associated with the Item. If `/accounts/balance/get` was called, each account will include real-time balance information. */
	accounts?: Array<PlaidAccountBase> | null;
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
};

/** A physical mailing address. */
export type PlaidAddress = {
	data?: PlaidAddressData | null;
	/** When `true`, identifies the address as the primary address on an account. */
	primary?: boolean | null;
};

/** Data about the components comprising an address. */
export type PlaidAddressData = {
	/** The full city name */
	city?: string | null;
	/** The region or state. In API versions 2018-05-22 and earlier, this field is called `state`. Example: `"NC"` */
	region?: string | null;
	/** The full street address Example: `"564 Main Street, APT 15"` */
	street?: string | null;
	/** The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`. */
	postal_code?: string | null;
	/** The ISO 3166-1 alpha-2 country code */
	country?: string | null;
};

/** Score found by matching address provided by the API with the address on the account at the financial institution. The score can range from 0 to 100 where 100 is a perfect match and 0 is a no match. If the account contains multiple owners, the maximum match score is filled. */
export type PlaidAddressMatchScore = {
	/** Match score for address. 100 is a perfect match, 99-90 is a strong match, 89-70 is a partial match, anything below 70 is considered a weak match. Typically, the match threshold should be set to a score of 70 or higher. If the address is missing from either the API or financial institution, this… */
	score?: number | null;
	/** postal code was provided for both and was a match */
	is_postal_code_match?: boolean | null;
};

/** Field describing whether the associated address is being used for commercial or residential purposes. Note: This value will be `no_data` when Plaid does not have sufficient data to determine the address's use. */
export type PlaidAddressPurposeLabel = string;

/** Affordability insights focus on providing signal on the ability of a borrower to repay their loan without experiencing financial strain. It provides insights on factors such as a user's monthly income and expenses, disposable income, average expenditure, etc., helping lenders gauge the level of… */
export type PlaidAffordabilityInsights = {
	expenditure?: PlaidExpenditureInsights | null;
	income?: PlaidIncomeInsights | null;
} | null;

/** A monetary amount with its associated currency information, supporting both official and unofficial currency codes. */
export type PlaidAmountWithCurrency = {
	/** If the parent object represents a category of transactions, such as `total_amount`, `transfers_in`, `total_income`, etc. the `amount` represents the sum of all of the transactions in the group. If the parent object is `cash_flow`, the `amount` represents the total value of all the inflows minus… */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
} | null;

/** Represents an amount and a monthly average */
export type PlaidAmountWithCurrencyWithMonthlyAverage = {
	/** If the parent object represents a category of transactions, such as `total_amount`, `transfers_in`, `total_income`, etc. the `amount` represents the sum of all of the transactions in the group. If the parent object is `cash_flow`, the `amount` represents the total value of all the inflows minus… */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
	monthly_average?: PlaidMonthlyAverage | null;
} | null;

/** An object representing an Asset Report */
export type PlaidAssetReport = {
	asset_report_id?: PlaidAssetReportId | null;
	insights?: PlaidAccountInsights | null;
	/** An identifier you determine and submit for the Asset Report. */
	client_report_id?: string | null;
	/** The date and time when the Asset Report was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z"). */
	date_generated?: string | null;
	/** The duration of transaction history you requested */
	days_requested?: number | null;
	user?: PlaidAssetReportUser | null;
	/** Data returned by Plaid about each of the Items included in the Asset Report. */
	items?: Array<PlaidAssetReportItem> | null;
};

/** A set of fields describing the balance for an account. Balance information may be cached unless the balance object was returned by `/accounts/balance/get`. */
export type PlaidAssetReportAccountBalance = {
	/** The amount of funds available to be withdrawn from the account, as determined by the financial institution. For `credit`-type accounts, the `available` balance typically equals the `limit` less the `current` balance, less any pending outflows plus any pending inflows. For `depository`-type… */
	available?: number | null;
	/** The total amount of funds in or owed by the account. For `credit`-type accounts, a positive balance indicates the amount owed; a negative amount indicates the lender owing the account holder. For `loan`-type accounts, the current balance is the principal remaining on the loan, except in the case… */
	current?: number | null;
	/** For `credit`-type accounts, this represents the credit limit. For `depository`-type accounts, this represents the pre-arranged overdraft limit, which is common for current (checking) accounts in Europe. In North America, this field is typically only available for `credit`-type accounts. */
	limit?: number | null;
	/** The total amount of borrowed funds in the account, as determined by the financial institution. For investment-type accounts, the margin balance is the total value of borrowed assets in the account, as presented by the institution. This is commonly referred to as margin or a loan. */
	margin_loan_amount?: number | null;
	/** The ISO-4217 currency code of the balance. Always null if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the balance. Always null if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** Timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the oldest acceptable balance when making a request to `/accounts/balance/get`. This field is only used and expected when the institution is `ins_128026` (Capital One) and the Item contains… */
	last_updated_datetime?: string | null;
};

/** AssetReportAuditCopyCreateResponse defines the response schema for `/asset_report/audit_copy/create` */
export type PlaidAssetReportAuditCopyCreateResponse = {
	/** A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely. */
	audit_copy_token?: string | null;
	request_id?: PlaidRequestID | null;
};

/** AssetReportAuditCopyRemoveResponse defines the response schema for `/asset_report/audit_copy/remove` */
export type PlaidAssetReportAuditCopyRemoveResponse = {
	/** `true` if the Audit Copy was successfully removed. */
	removed?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** AssetReportCreateResponse defines the response schema for `/asset_report/create` */
export type PlaidAssetReportCreateResponse = {
	asset_report_token?: PlaidAssetReportToken | null;
	asset_report_id?: PlaidAssetReportId | null;
	request_id?: PlaidRequestID | null;
};

/** AssetReportFilterResponse defines the response schema for `/asset_report/filter` */
export type PlaidAssetReportFilterResponse = {
	asset_report_token?: PlaidAssetReportToken | null;
	asset_report_id?: PlaidAssetReportId | null;
	request_id?: PlaidRequestID | null;
};

/** AssetReportGetResponse defines the response schema for `/asset_report/get` */
export type PlaidAssetReportGetResponse = {
	report?: PlaidAssetReport | null;
	/** If the Asset Report generation was successful but identity information cannot be returned, this array will contain information about the errors causing identity information to be missing */
	warnings?: Array<PlaidWarning> | null;
	request_id?: PlaidRequestID | null;
};

/** A unique ID identifying an Asset Report. Like all Plaid identifiers, this ID is case sensitive. */
export type PlaidAssetReportId = string;

/** A securities holding at an institution. */
export type PlaidAssetReportInvestmentHolding = {
	/** The Plaid `account_id` associated with the holding. */
	account_id?: string | null;
	/** The Plaid `security_id` associated with the holding. Security data is not specific to a user's account; any user who held the same security at the same financial institution at the same time would have identical security data. The `security_id` for the same security will typically be the same… */
	security_id?: string | null;
	/** The holding's trading symbol for publicly traded holdings, and otherwise a short identifier if available. */
	ticker_symbol?: string | null;
	/** The name of the security. */
	name?: string | null;
	/** The last price given by the institution for this security. */
	institution_price?: number | null;
	/** The date at which `institution_price` was current. */
	institution_price_as_of?: string | null;
	/** The value of the holding, as reported by the institution. */
	institution_value?: number | null;
	/** The total quantity of the asset held, as reported by the financial institution. If the security is an option, `quantity` will reflect the total number of options (typically the number of contracts multiplied by 100), not the number of contracts. */
	quantity?: number | null;
	/** The total quantity of vested assets held, as reported by the financial institution. Vested assets are only associated with [equities](https://plaid.com/docs/api/products/investments/#investments-holdings-get-response-securities-type). */
	vested_quantity?: number | null;
	/** The value of the vested holdings as reported by the institution. */
	vested_value?: number | null;
	/** The ISO-4217 currency code of the holding. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** Per-lot acquisition data for this holding. This field is absent when lot-level data is not available for the holding — either the institution does not provide it, or the report was generated before lot-level data was supported. Refresh the report if you expect lots. */
	tax_lots?: Array<PlaidHoldingTaxLot> | null;
};

/** Investment security associated with the account. */
export type PlaidAssetReportInvestmentSecurity = {
	/** A unique, Plaid-specific identifier for the security, used to associate securities with holdings. Like all Plaid identifiers, the `security_id` is case sensitive. The `security_id` may change if inherent details of the security change due to a corporate action, for example, in the event of a… */
	security_id?: string | null;
	/** A descriptive name for the security, suitable for display. */
	name?: string | null;
	/** The security's trading symbol for publicly traded securities, and otherwise a short identifier if available. */
	ticker_symbol?: string | null;
	/** The security type of the holding. Valid security types are: `cash`: Cash, currency, and money market funds `cryptocurrency`: Digital or virtual currencies `derivative`: Options, warrants, and other derivative instruments `equity`: Domestic and foreign equities `etf`: Multi-asset exchange-traded… */
	type?: string | null;
};

/** A transaction within an investment account. */
export type PlaidAssetReportInvestmentTransaction = {
	/** The ID of the Investment transaction, unique across all Plaid transactions. Like all Plaid identifiers, the `investment_transaction_id` is case sensitive. */
	investment_transaction_id?: string | null;
	/** The `account_id` of the account against which this transaction posted. */
	account_id?: string | null;
	/** The `security_id` to which this transaction is related. */
	security_id?: string | null;
	/** The [ISO 8601](https://wikipedia.org/wiki/ISO_8601) posting date for the transaction. */
	date?: string | null;
	/** The institution's description of the transaction. */
	name?: string | null;
	/** The number of units of the security involved in this transaction. Positive for buy transactions; negative for sell transactions. */
	quantity?: number | null;
	/** The complete value of the transaction. Positive values when cash is debited, e.g. purchases of stock; negative values when cash is credited, e.g. sales of stock. Treatment remains the same for cash-only movements unassociated with securities. For transactions representing a simultaneous cash… */
	amount?: number | null;
	/** The price of the security at which this transaction occurred. */
	price?: number | null;
	/** The combined value of all fees applied to this transaction */
	fees?: number | null;
	type?: PlaidInvestmentTransactionType | null;
	subtype?: PlaidInvestmentTransactionSubtype | null;
	/** The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency… */
	unofficial_currency_code?: string | null;
};

/** A set of fields describing the investments data on an account. */
export type PlaidAssetReportInvestments = {
	/** Quantities and values of securities held in the investment account. Map to the `securities` array for security details. */
	holdings?: Array<PlaidAssetReportInvestmentHolding> | null;
	/** Details of specific securities held in on the investment account. */
	securities?: Array<PlaidAssetReportInvestmentSecurity> | null;
	/** Transaction history on the investment account. */
	transactions?: Array<PlaidAssetReportInvestmentTransaction> | null;
};

/** A representation of an Item within an Asset Report. */
export type PlaidAssetReportItem = {
	item_id?: PlaidItemId | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	/** The id of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The date and time when this Item's data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	date_last_updated?: string | null;
	/** Data about each of the accounts open on the Item. */
	accounts?: Array<PlaidAccountAssets> | null;
};

/** AssetReportRefreshResponse defines the response schema for `/asset_report/refresh` */
export type PlaidAssetReportRefreshResponse = {
	asset_report_id?: PlaidAssetReportId | null;
	asset_report_token?: PlaidAssetReportToken | null;
	request_id?: PlaidRequestID | null;
};

/** AssetReportRemoveResponse defines the response schema for `/asset_report/remove` */
export type PlaidAssetReportRemoveResponse = {
	/** `true` if the Asset Report was successfully removed. */
	removed?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** A token that can be provided to endpoints such as `/asset_report/get` or `/asset_report/pdf/get` to fetch or update an Asset Report. */
export type PlaidAssetReportToken = string;

/** A transaction on the asset report */
export type PlaidAssetReportTransaction = {
	/** The ID of the account in which this transaction occurred. */
	account_id?: string | null;
	/** The settled value of the transaction, denominated in the transaction's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card… */
	amount?: number | null;
	/** The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency… */
	unofficial_currency_code?: string | null;
	/** The string returned by the financial institution to describe the transaction. */
	original_description?: string | null;
	/** A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). This field will only appear in an Asset Report with Insights. */
	category?: Array<string> | null;
	/** The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). This field will only appear in an Asset Report with Insights. */
	category_id?: string | null;
	credit_category?: PlaidCreditCategory | null;
	/** The check number of the transaction. This field is only populated for check transactions. */
	check_number?: string | null;
	/** For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ). */
	date?: string | null;
	/** The date on which the transaction took place, in ISO 8601 format. */
	date_transacted?: string | null;
	location?: PlaidLocation | null;
	/** The merchant name or transaction description. This is a legacy field that is no longer maintained. For merchant name, use the `merchant_name` field. For description, use the `original_description` field. This field will only appear in an Asset Report with Insights. */
	name?: string | null;
	/** The merchant name, as enriched by Plaid. This is typically a more human-readable version of the merchant counterparty in the transaction. For some bank transactions (such as checks or account transfers) where there is no meaningful merchant name, this value will be `null`. */
	merchant_name?: string | null;
	payment_meta?: PlaidPaymentMeta | null;
	/** When `true`, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled. */
	pending?: boolean | null;
	/** The ID of a posted transaction's associated pending transaction, where applicable. */
	pending_transaction_id?: string | null;
	/** The name of the account owner. This field is not typically populated and only relevant when dealing with sub-accounts. */
	account_owner?: string | null;
	/** The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive. */
	transaction_id?: string | null;
	transaction_type?: PlaidAssetReportTransactionType | null;
	/** A unique identifier for an income source. */
	income_source_id?: string | null;
};

/** `digital:` transactions that took place online. `place:` transactions that were made at a physical location. `special:` transactions that relate to banks, e.g. fees or deposits. `unresolved:` transactions that do not fit into the other three types. */
export type PlaidAssetReportTransactionType = string;

/** The user object allows you to provide additional information about the user to be appended to the Asset Report. All fields are optional. The `first_name`, `last_name`, and `ssn` fields are required if you would like the Report to be eligible for Fannie Mae's Day 1 Certainty™ program. */
export type PlaidAssetReportUser = {
	/** An identifier you determine and submit for the user. */
	client_user_id?: string | null;
	/** The user's first name. Required for the Fannie Mae Day 1 Certainty™ program. */
	first_name?: string | null;
	/** The user's middle name */
	middle_name?: string | null;
	/** The user's last name. Required for the Fannie Mae Day 1 Certainty™ program. */
	last_name?: string | null;
	/** The user's Social Security Number. Required for the Fannie Mae Day 1 Certainty™ program. Format: "ddd-dd-dddd" */
	ssn?: string | null;
	/** The user's phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis. */
	phone_number?: string | null;
	/** The user's email address. */
	email?: string | null;
};

/** An object containing identifying numbers used for making electronic transfers to and from the `accounts`. The identifying number type (ACH, EFT, IBAN, or Bacs) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type… */
export type PlaidAuthGetNumbers = {
	/** An array of ACH numbers identifying accounts. */
	ach?: Array<PlaidNumbersACH> | null;
	/** An array of EFT numbers identifying accounts. */
	eft?: Array<PlaidNumbersEFT> | null;
	/** An array of IBAN numbers identifying accounts. */
	international?: Array<PlaidNumbersInternational> | null;
	/** An array of Bacs numbers identifying accounts. */
	bacs?: Array<PlaidNumbersBACS> | null;
};

/** AuthGetResponse defines the response schema for `/auth/get` */
export type PlaidAuthGetResponse = {
	/** The Item's accounts, or the accounts specified in `options.account_ids`. Accounts that don't support Auth, such as credit, loan, or investment accounts, are included but have no entry in `numbers`. */
	accounts?: Array<PlaidAccountBase> | null;
	numbers?: PlaidAuthGetNumbers | null;
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
};

/** Metadata that captures information about the Auth features of an institution. */
export type PlaidAuthMetadata = {
	supported_methods?: PlaidAuthSupportedMethods | null;
} | null;

/** Metadata specifically related to which auth methods an institution supports. */
export type PlaidAuthSupportedMethods = {
	/** Indicates if instant auth is supported. */
	instant_auth?: boolean | null;
	/** Indicates if instant match is supported. */
	instant_match?: boolean | null;
	/** Indicates if automated micro-deposits are supported. */
	automated_micro_deposits?: boolean | null;
	/** Indicates if instant micro-deposits are supported. */
	instant_micro_deposits?: boolean | null;
} | null;

/** AuthVerifyResponse defines the response schema for `/auth/verify` */
export type PlaidAuthVerifyResponse = {
	request_id?: PlaidRequestID | null;
	/** The `item_id` value of the Item created for verification. If numbers data provided is invalid, an Item may not be created. */
	item_id?: string | null;
	/** Indicates the Item's database verification status. Possible values are: `database_insights_fail`: The Item's numbers have been verified using Plaid's data sources and have signal for being invalid and/or have no signal for being valid. Typically this indicates that the routing number is invalid,… */
	verification_status?: string | null;
	verification_insights?: PlaidAccountVerificationInsights | null;
};

/** Adaptive guarantee details for a transfer authorization, including the guarantee outcome and settlement schedule. Omitted when no guarantee was attempted. */
export type PlaidAuthorizationGuaranteeDetails = {
	outcome?: PlaidTransferGuaranteeOutcome | null;
	/** The adaptive guarantee settlement schedule for this authorization. */
	schedule?: Array<PlaidAuthorizationGuaranteeScheduleItem> | null;
} | null;

/** A single entry in an authorization's adaptive guarantee settlement schedule, describing one tranche of guaranteed funds. */
export type PlaidAuthorizationGuaranteeScheduleItem = {
	/** The guaranteed amount for this schedule entry (decimal string with two digits of precision e.g. "10.00"). */
	amount?: string | null;
	/** The number of business days in the observation window for this tranche. `0` when the tranche is not subject to an observation window. */
	observation_window_business_days?: number | null;
};

/** The object contains a risk score and a risk tier that evaluate the transaction return risk because an account is overdrawn or because an ineligible account is used. Common return codes in this category include: "R01", "R02", "R03", "R04", "R06", "R08", "R09", "R13", "R16", "R17", "R20", "R23".… */
export type PlaidBankInitiatedReturnRisk = {
	score?: PlaidSignalScore | null;
	risk_tier?: PlaidBankInitiatedRiskTier | null;
};

/** DEPRECATED. Use Signal Rules instead to transform the `score` into a useful action. In the `bank_initiated_return_risk` object, there are eight risk tiers corresponding to the scores: 1: Predicted bank-initiated return incidence rate between 0.0% - 0.5% 2: Predicted bank-initiated return… */
export type PlaidBankInitiatedRiskTier = number;

/** Insights into bank penalties and fees, including overdraft fees, NSF fees, and other bank-imposed charges. */
export type PlaidBankPenaltiesIndicators = {
	/** The total value of outflow transactions categorized as `BANK_PENALTIES`, across all the accounts in the report within the requested time window. */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
	monthly_average?: PlaidMonthlyAverage | null;
	/** Detailed categories view of all the transactions that fall into the `BANK_PENALTIES` credit category within the given time window, across all the accounts in the report. */
	category_details?: Array<PlaidCategoryExpenses> | null;
	/** The total number of transactions that fall into the `BANK_PENALTIES` credit category, across all the accounts in the report. */
	transactions_count?: number | null;
	/** The monthly summaries of the transactions that fall into the `BANK_PENALTIES` credit category within the given time window, across all the accounts in the report. */
	monthly_summaries?: Array<PlaidMonthlySummary> | null;
	/** The number of days since the last transaction that falls into the `BANK_PENALTIES` credit category, across all the accounts in the report. */
	days_since_last_occurrence?: number | null;
	/** The percentage of the user's monthly inflows that was spent on transactions that fall into the `BANK_PENALTIES` credit category within the given time window, across all the accounts in the report. For example, a value of 100 represents that 100% of the inflows were spent on transactions that… */
	percentage_of_income?: number | null;
} | null;

/** Indicates the direction of the transfer: `outbound` for API-initiated transfers, or `inbound` for payments received by the FBO account. */
export type PlaidBankTransferDirection = string | null;

/** Represents an event in the Bank Transfers API. */
export type PlaidBankTransferEvent = {
	/** Plaid's unique identifier for this event. IDs are sequential unsigned 64-bit integers. */
	event_id?: number | null;
	/** The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`. */
	timestamp?: string | null;
	event_type?: PlaidBankTransferEventType | null;
	/** The account ID associated with the bank transfer. */
	account_id?: string | null;
	bank_transfer_id?: PlaidBankTransferID | null;
	/** The ID of the origination account that this balance belongs to. */
	origination_account_id?: string | null;
	bank_transfer_type?: PlaidBankTransferType | null;
	/** The bank transfer amount. */
	bank_transfer_amount?: string | null;
	/** The currency of the bank transfer amount. */
	bank_transfer_iso_currency_code?: string | null;
	failure_reason?: PlaidBankTransferFailure | null;
	direction?: PlaidBankTransferDirection | null;
	receiver_details?: PlaidReceiverDetails | null;
};

/** Defines the response schema for `/bank_transfer/event/list` */
export type PlaidBankTransferEventListResponse = {
	bank_transfer_events?: Array<PlaidBankTransferEvent> | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/bank_transfer/event/sync` */
export type PlaidBankTransferEventSyncResponse = {
	bank_transfer_events?: Array<PlaidBankTransferEvent> | null;
	request_id?: PlaidRequestID | null;
};

/** The type of event that this bank transfer represents. `pending`: A new transfer was created; it is in the pending state. `cancelled`: The transfer was cancelled by the client. `failed`: The transfer failed, no funds were moved. `posted`: The transfer has been successfully submitted to the… */
export type PlaidBankTransferEventType = string;

/** The failure reason if the type of this transfer is `"failed"` or `"reversed"`. Null value otherwise. */
export type PlaidBankTransferFailure = {
	/** The ACH return code, e.g. `R01`. A return code will be provided if and only if the transfer status is `reversed`. For a full listing of ACH return codes, see [Bank Transfers errors](https://plaid.com/docs/errors/bank-transfers/#ach-return-codes). */
	ach_return_code?: string | null;
	/** A human-readable description of the reason for the failure or reversal. */
	description?: string | null;
} | null;

/** Plaid's unique identifier for a bank transfer. */
export type PlaidBankTransferID = string;

/** The type of bank transfer. This will be either `debit` or `credit`. A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account. */
export type PlaidBankTransferType = string;

/** An object representing a Base Report */
export type PlaidBaseReport = {
	report_id?: PlaidBaseReportId | null;
	/** The date and time when the Base Report was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z"). */
	date_generated?: string | null;
	/** The number of days of transaction history requested. */
	days_requested?: number | null;
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
	/** Data returned by Plaid about each of the Items included in the Base Report. */
	items?: Array<PlaidBaseReportItem> | null;
	attributes?: PlaidBaseReportUserAttributes | null;
};

/** Base Report information about an account */
export type PlaidBaseReportAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the… */
	account_id?: string | null;
	balances?: PlaidBaseReportAccountBalances | null;
	/** The information about previously submitted valid dispute statements by the consumer */
	consumer_disputes?: Array<PlaidConsumerDispute> | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	metadata?: PlaidBaseReportAccountMetadata | null;
	/** The name of the account, either assigned by the user or by the financial institution itself */
	name?: string | null;
	/** The official name of the account as given by the financial institution */
	official_name?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	/** The duration of transaction history available within this report for this Item, typically defined as the time since the date of the earliest transaction in that account. */
	days_available?: number | null;
	/** Transaction history associated with the account. Transaction history returned by endpoints such as `/transactions/get` or `/investments/transactions/get` will be returned in the top-level `transactions` field instead. Some transactions may have their details masked in accordance with the FCRA.… */
	transactions?: Array<PlaidBaseReportTransaction> | null;
	/** Data returned by the financial institution about the account owner or owners. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner`… */
	owners?: Array<PlaidOwner> | null;
	holder_category?: (PlaidAccountHolderCategory & PlaidJsonValue) | null;
	ownership_type?: PlaidOwnershipType | null;
	/** This field contains investment data only for investment accounts when `include_investments` in `/cra/check_report/create` or `cra_options.include_investments` in `/link/token/create` is set to `true`. This field may be omitted if recent investment data was unavailable at report generation. The… */
	investments?: PlaidBaseReportInvestments | null;
	/** Calculated data about the historical balances on the account. Currently not supported by `brokerage` or `investment` accounts. */
	historical_balances?: Array<PlaidBaseReportHistoricalBalance> | null;
	account_insights?: PlaidBaseReportAccountInsights | null;
	attributes?: PlaidBaseReportAttributes | null;
};

/** Information about an account's balances. */
export type PlaidBaseReportAccountBalances = {
	/** The amount of funds available to be withdrawn from the account, as determined by the financial institution. For `credit`-type accounts, the `available` balance typically equals the `limit` less the `current` balance, less any pending outflows plus any pending inflows. For `depository`-type… */
	available?: number | null;
	/** The total amount of funds in or owed by the account. For `credit`-type accounts, a positive balance indicates the amount owed; a negative amount indicates the lender owing the account holder. For `loan`-type accounts, the current balance is the principal remaining on the loan, except in the case… */
	current?: number | null;
	/** For `credit`-type accounts, this represents the credit limit. For `depository`-type accounts, this represents the pre-arranged overdraft limit, which is common for current (checking) accounts in Europe. In North America, this field is typically only available for `credit`-type accounts. */
	limit?: number | null;
	/** The ISO-4217 currency code of the balance. Always null if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the balance. Always null if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** Timestamp in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the oldest acceptable balance when making a request to `/accounts/balance/get`. This field is only used and expected when the institution is `ins_128026` (Capital One) and the Item contains… */
	last_updated_datetime?: string | null;
	/** The average historical balance for the entire report */
	average_balance?: number | null;
	/** The average historical balance of each calendar month */
	average_monthly_balances?: Array<PlaidBaseReportAverageMonthlyBalances> | null;
	/** The average historical balance from the most recent 30 days */
	most_recent_thirty_day_average_balance?: number | null;
};

/** Calculated insights derived from transaction-level data. This field has been deprecated in favor of [Base Report attributes aggregated across accounts](https://plaid.com/docs/api/products/check-legacy/#cra-check_report-base_report-get-response-report-attributes) and will be removed in a future… */
export type PlaidBaseReportAccountInsights = {
	/** Date of the earliest transaction for the account. */
	oldest_transaction_date?: string | null;
	/** Date of the most recent transaction for the account. */
	most_recent_transaction_date?: string | null;
	/** Number of days available for the account. */
	days_available?: number | null;
	/** Average number of days between sequential transactions */
	average_days_between_transactions?: number | null;
	/** Longest gap between sequential transactions in a time period. This array can include multiple time periods. */
	longest_gaps_between_transactions?: Array<PlaidBaseReportLongestGapInsights> | null;
	/** The number of transactions that moved money into the account. This array will be empty for non-depository accounts. */
	number_of_inflows?: Array<PlaidBaseReportNumberFlowInsights> | null;
	/** Average amount of transactions that moved money into the account in a time period. This array will be empty for non-depository accounts. This field only takes into account USD transactions from the account. */
	average_inflow_amounts?: Array<PlaidBaseReportAverageFlowInsights> | null;
	/** The number of outflows from the account. This array will be empty for non-depository accounts. */
	number_of_outflows?: Array<PlaidBaseReportNumberFlowInsights> | null;
	/** Average amount of transactions out of the account in a time period. This array will be empty for non-depository accounts. This field only takes into account USD transactions from the account. */
	average_outflow_amounts?: Array<PlaidBaseReportAverageFlowInsights> | null;
	/** Number of days with no transactions */
	number_of_days_no_transactions?: number | null;
};

/** Metadata about the extracted account. */
export type PlaidBaseReportAccountMetadata = {
	/** The beginning of the range of the financial institution provided data for the account, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd"). */
	start_date?: string | null;
	/** The end of the range of the financial institution provided data for the account, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd"). */
	end_date?: string | null;
};

/** Calculated attributes derived from transaction-level data. */
export type PlaidBaseReportAttributes = {
	/** Prediction indicator of whether the account is a primary account. Only one account per account type across the items connected will have a value of true. */
	is_primary_account?: boolean | null;
	/** Value ranging from 0-1. The higher the score, the more confident we are of the account being the primary account. */
	primary_account_score?: number | null;
	/** The number of net NSF fee transactions for a given account within the report time range (not counting any fees that were reversed within the time range). */
	nsf_overdraft_transactions_count?: number | null;
	/** The number of net NSF fee transactions within the last 30 days for a given account (not counting any fees that were reversed within the time range). */
	nsf_overdraft_transactions_count_30d?: number | null;
	/** The number of net NSF fee transactions within the last 60 days for a given account (not counting any fees that were reversed within the time range). */
	nsf_overdraft_transactions_count_60d?: number | null;
	/** The number of net NSF fee transactions within the last 90 days for a given account (not counting any fees that were reversed within the time range). */
	nsf_overdraft_transactions_count_90d?: number | null;
	total_inflow_amount?: PlaidTotalInflowAmount | null;
	total_inflow_amount_30d?: PlaidTotalInflowAmount30d | null;
	total_inflow_amount_60d?: PlaidTotalInflowAmount60d | null;
	total_inflow_amount_90d?: PlaidTotalInflowAmount90d | null;
	total_outflow_amount?: PlaidTotalOutflowAmount | null;
	total_outflow_amount_30d?: PlaidTotalOutflowAmount30d | null;
	total_outflow_amount_60d?: PlaidTotalOutflowAmount60d | null;
	total_outflow_amount_90d?: PlaidTotalOutflowAmount90d | null;
};

/** The average amount of inflow or outflow transactions on the account in one calendar month. This field will only be included for depository accounts. */
export type PlaidBaseReportAverageFlowInsights = {
	/** The start date of this time period. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end date of this time period. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	total_amount?: PlaidCreditAmountWithCurrency | null;
};

/** Average balance in dollar amount per month */
export type PlaidBaseReportAverageMonthlyBalances = {
	/** The start date of this time period. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end date of this time period. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	average_balance?: PlaidCreditAmountWithCurrency | null;
};

/** An object representing a balance held by an account in the past */
export type PlaidBaseReportHistoricalBalance = {
	/** The date of the calculated historical balance, in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD) */
	date?: string | null;
	/** The total amount of funds in the account, calculated from the `current` balance in the `balance` object by subtracting inflows and adding back outflows according to the posted date of each transaction. If the account has any pending transactions, historical balance amounts on or before the date… */
	current?: number | null;
	/** The ISO-4217 currency code of the balance. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the balance. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
};

/** A unique ID identifying a Base Report. Like all Plaid identifiers, this ID is case sensitive. */
export type PlaidBaseReportId = string;

/** A securities holding at an institution. */
export type PlaidBaseReportInvestmentHolding = {
	/** The Plaid `account_id` associated with the holding. */
	account_id?: string | null;
	/** The Plaid `security_id` associated with the holding. Security data is not specific to a user's account; any user who held the same security at the same financial institution at the same time would have identical security data. The `security_id` for the same security will typically be the same… */
	security_id?: string | null;
	/** The last price given by the institution for this security. */
	institution_price?: number | null;
	/** The date at which `institution_price` was current. */
	institution_price_as_of?: string | null;
	/** The value of the holding, as reported by the institution. */
	institution_value?: number | null;
	/** The original total value of the holding. This field is calculated by Plaid as the sum of the purchase price of all of the shares in the holding. */
	cost_basis?: number | null;
	/** The total quantity of the asset held, as reported by the financial institution. If the security is an option, `quantity` will reflect the total number of options (typically the number of contracts multiplied by 100), not the number of contracts. */
	quantity?: number | null;
	/** The ISO-4217 currency code of the holding. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** Per-lot acquisition data for this holding. This field is absent when lot-level data is not available for the holding — either the institution does not provide it, or the report was generated before lot-level data was supported. Refresh the report if you expect lots. */
	tax_lots?: Array<PlaidHoldingTaxLot> | null;
};

/** Investment security associated with the account. */
export type PlaidBaseReportInvestmentSecurity = {
	/** A unique, Plaid-specific identifier for the security, used to associate securities with holdings. Like all Plaid identifiers, the `security_id` is case sensitive. The `security_id` may change if inherent details of the security change due to a corporate action, for example, in the event of a… */
	security_id?: string | null;
	/** A descriptive name for the security, suitable for display. */
	name?: string | null;
	/** 12-character ISIN, a globally unique securities identifier. A verified CUSIP Global Services license is required to receive this data. This field will be null by default for new customers, and null for existing customers starting March 12, 2024. If you would like access to this field, please… */
	isin?: string | null;
	/** 9-character CUSIP, an identifier assigned to North American securities. A verified CUSIP Global Services license is required to receive this data. This field will be null by default for new customers, and null for existing customers starting March 12, 2024. If you would like access to this… */
	cusip?: string | null;
	/** An identifier given to the security by the institution. */
	institution_security_id?: string | null;
	/** If `institution_security_id` is present, this field indicates the Plaid `institution_id` of the institution to whom the identifier belongs. */
	institution_id?: string | null;
	/** The security's trading symbol for publicly traded securities, and otherwise a short identifier if available. */
	ticker_symbol?: string | null;
	/** The security type of the holding. Valid security types are: `cash`: Cash, currency, and money market funds `cryptocurrency`: Digital or virtual currencies `derivative`: Options, warrants, and other derivative instruments `equity`: Domestic and foreign equities `etf`: Multi-asset exchange-traded… */
	type?: string | null;
};

/** A transaction within an investment account. */
export type PlaidBaseReportInvestmentTransaction = {
	/** The ID of the Investment transaction, unique across all Plaid transactions. Like all Plaid identifiers, the `investment_transaction_id` is case sensitive. */
	investment_transaction_id?: string | null;
	/** The `account_id` of the account against which this transaction posted. */
	account_id?: string | null;
	/** The `security_id` to which this transaction is related. */
	security_id?: string | null;
	/** The [ISO 8601](https://wikipedia.org/wiki/ISO_8601) posting date for the transaction. */
	date?: string | null;
	/** The institution's description of the transaction. */
	name?: string | null;
	/** The number of units of the security involved in this transaction. Positive for buy transactions; negative for sell transactions. */
	quantity?: number | null;
	/** The complete value of the transaction. Positive values when cash is debited, e.g. purchases of stock; negative values when cash is credited, e.g. sales of stock. Treatment remains the same for cash-only movements unassociated with securities. For transactions representing a simultaneous cash… */
	amount?: number | null;
	/** The price of the security at which this transaction occurred. */
	price?: number | null;
	/** The combined value of all fees applied to this transaction */
	fees?: number | null;
	type?: PlaidInvestmentTransactionType | null;
	subtype?: PlaidInvestmentTransactionSubtype | null;
	/** The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency… */
	unofficial_currency_code?: string | null;
};

/** A set of fields describing the investments data on an account. Its arrays may be empty. */
export type PlaidBaseReportInvestments = {
	/** Quantities and values of securities held in the investment account. Map to the `securities` array for security details. */
	holdings?: Array<PlaidBaseReportInvestmentHolding> | null;
	/** Details of specific securities held in the investment account. */
	securities?: Array<PlaidBaseReportInvestmentSecurity> | null;
	/** Transaction history on the investment account. */
	investment_transactions?: Array<PlaidBaseReportInvestmentTransaction> | null;
} | null;

/** A representation of an Item within a Base Report. */
export type PlaidBaseReportItem = {
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	/** The id of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The date and time when this Item's data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	date_last_updated?: string | null;
	item_id?: PlaidItemId | null;
	/** Data about each of the accounts open on the Item. */
	accounts?: Array<PlaidBaseReportAccount> | null;
};

/** Largest number of days between sequential transactions per calendar month */
export type PlaidBaseReportLongestGapInsights = {
	/** The start date of this time period. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end date of this time period. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	/** Largest number of days between sequential transactions for this time period. */
	days?: number | null;
};

/** The number of inflow or outflow transactions on the account in one calendar month. This field will only be included for depository accounts. */
export type PlaidBaseReportNumberFlowInsights = {
	/** The start date of this time period. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end date of this time period. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	/** The number of credits or debits out of the account for this time period. */
	count?: number | null;
};

/** A transaction on the Base Report */
export type PlaidBaseReportTransaction = {
	/** The ID of the account in which this transaction occurred. */
	account_id?: string | null;
	/** The settled value of the transaction, denominated in the transaction's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card… */
	amount?: number | null;
	/** The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency… */
	unofficial_currency_code?: string | null;
	/** The merchant name or transaction description. Note: This is a legacy field that is not actively maintained. Use `merchant_name` instead for the merchant name. */
	name?: string | null;
	/** The string returned by the financial institution to describe the transaction. */
	original_description?: string | null;
	credit_category?: PlaidCreditCategory | null;
	/** The check number of the transaction. This field is only populated for check transactions. */
	check_number?: string | null;
	/** For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ). */
	date?: string | null;
	/** The date on which the transaction took place, in ISO 8601 format. */
	date_transacted?: string | null;
	location?: PlaidLocation | null;
	/** The merchant name, as enriched by Plaid from the `name` field. This is typically a more human-readable version of the merchant counterparty in the transaction. For some bank transactions (such as checks or account transfers) where there is no meaningful merchant name, this value will be `null`. */
	merchant_name?: string | null;
	/** When `true`, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled. */
	pending?: boolean | null;
	/** The name of the account owner. This field is not typically populated and only relevant when dealing with sub-accounts. */
	account_owner?: string | null;
	/** The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive. */
	transaction_id?: string | null;
	transaction_type?: PlaidBaseReportTransactionType | null;
	/** A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). */
	category?: Array<string> | null;
	/** The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). */
	category_id?: string | null;
	personal_finance_category?: PlaidPersonalFinanceCategory | null;
};

/** `digital:` transactions that took place online. `place:` transactions that were made at a physical location. `special:` transactions that relate to banks, e.g. fees or deposits. `unresolved:` transactions that do not fit into the other types. */
export type PlaidBaseReportTransactionType = string | null;

/** Calculated attributes derived from transaction-level data, aggregated across accounts. */
export type PlaidBaseReportUserAttributes = {
	/** The number of net NSF fee transactions in the time range for the report (not counting any fees that were reversed within that time range). */
	nsf_overdraft_transactions_count?: number | null;
	/** The number of net NSF fee transactions in the last 30 days in the report (not counting any fees that were reversed within that time range). */
	nsf_overdraft_transactions_count_30d?: number | null;
	/** The number of net NSF fee transactions in the last 60 days in the report (not counting any fees that were reversed within that time range). */
	nsf_overdraft_transactions_count_60d?: number | null;
	/** The number of net NSF fee transactions in the last 90 days in the report (not counting any fees that were reversed within that time range). */
	nsf_overdraft_transactions_count_90d?: number | null;
	total_inflow_amount?: PlaidTotalReportInflowAmount | null;
	total_inflow_amount_30d?: PlaidTotalReportInflowAmount30d | null;
	total_inflow_amount_60d?: PlaidTotalReportInflowAmount60d | null;
	total_inflow_amount_90d?: PlaidTotalReportInflowAmount90d | null;
	total_outflow_amount?: PlaidTotalReportOutflowAmount | null;
	total_outflow_amount_30d?: PlaidTotalReportOutflowAmount30d | null;
	total_outflow_amount_60d?: PlaidTotalReportOutflowAmount60d | null;
	total_outflow_amount_90d?: PlaidTotalReportOutflowAmount90d | null;
};

/** It is possible for a Base Report to be returned with missing account owner information. In such cases, the Base Report will contain warning data in the response, indicating why obtaining the owner information failed. */
export type PlaidBaseReportWarning = {
	/** The warning type, which will always be `BASE_REPORT_WARNING` */
	warning_type?: string | null;
	warning_code?: PlaidBaseReportWarningCode | null;
	cause?: PlaidCause | null;
};

/** The warning code identifies a specific kind of warning. `IDENTITY_UNAVAILABLE`: Account-owner information is not available. `TRANSACTIONS_UNAVAILABLE`: Transactions information associated with Credit and Depository accounts are unavailable. `USER_FRAUD_ALERT`: The User has placed a fraud alert… */
export type PlaidBaseReportWarningCode = string;

/** Beacon is deprecated in favor of Plaid Protect. This field is only populated for users of the deprecated Beacon product. */
export type PlaidBeaconUserIDNullable = string | null;

/** BetaWebhookEventsListResponse defines the response schema for `/beta/webhook_events/list` */
export type PlaidBetaWebhookEventsListResponse = {
	/** Webhook events for your account. */
	webhook_events?: Array<PlaidWebhookEvent> | null;
	/** Indicates whether another page of webhook events is available. */
	has_more?: boolean | null;
	/** The cursor to send as `cursor` in your next request. Store it even when `has_more` is `false`. */
	next_cursor?: string | null;
	request_id?: PlaidRequestID | null;
};

/** Information describing the intent of the transaction. Most relevant for business finance use cases, but not limited to such use cases. */
export type PlaidBusinessFinanceCategory = {
	/** A high level category that communicates the broad category of the transaction. */
	primary?: string | null;
	/** A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category. */
	detailed?: string | null;
	/** A description of how confident we are that the provided categories accurately describe the transaction intent. `VERY_HIGH`: We are more than 98% confident that this category reflects the intent of the transaction. `HIGH`: We are more than 90% confident that this category reflects the intent of… */
	confidence_level?: string | null;
} | null;

/** Detailed expense information for a specific credit category, including transaction count and total amount spent. */
export type PlaidCategoryExpenses = {
	/** The ID of the credit category. See the [category taxonomy](https://plaid.com/documents/credit-category-taxonomy.csv) for a full listing of category IDs. */
	id?: string | null;
	/** The total number of transactions that fall into this credit category within the given time window. */
	transactions_count?: number | null;
	/** The total value for all the transactions that fall into this category within the given time window. */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
	monthly_average?: PlaidMonthlyAverage | null;
} | null;

/** An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items. */
export type PlaidCause =
	| (PlaidPlaidError & {
			item_id?: PlaidItemId | null;
	  })
	| null;

/** It is possible for a Check Report product to be returned with missing information. In such cases, the product will contain warning data in the response, indicating why some of the requested information could not be retrieved. */
export type PlaidCheckReportWarning = {
	/** The warning type, which will always be `CHECK_REPORT_WARNING` */
	warning_type?: string | null;
	warning_code?: PlaidCheckReportWarningCode | null;
	cause?: PlaidCause | null;
};

/** The warning code identifies a specific kind of warning. `IDENTITY_UNAVAILABLE`: Account-owner information is not available. `TRANSACTIONS_UNAVAILABLE`: Transactions information associated with Credit and Depository accounts are unavailable. `USER_FRAUD_ALERT`: The user has placed a fraud alert… */
export type PlaidCheckReportWarningCode = string;

/** City from the address. A string with at least one non-whitespace alphabetical character, with a max length of 100 characters. */
export type PlaidCityNullable = string | null;

/** Custom client fields */
export type PlaidClientCustomization = {
	/** Custom entity ID that maps to a merchant or counterparty. This is different from the `merchant_entity_id` as well as the `entity_id` on the counterparties object to meet client specific needs. */
	custom_entity_id?: string | null;
} | null;

/** A client-provided transaction that Plaid has enriched. */
export type PlaidClientProvidedEnrichedTransaction = {
	/** The unique ID for the transaction as provided by you in the request. */
	id?: string | null;
	/** A unique user id used to group transactions for a given user, as a unique identifier from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. */
	client_user_id?: string | null;
	/** A unique account id used to group transactions for a given account, as a unique identifier from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_account_id`. */
	client_account_id?: string | null;
	/** The account type associated with the transaction. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
	account_type?: string | null;
	/** The account subtype associated with the transaction. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
	account_subtype?: string | null;
	/** The raw description of the transaction. */
	description?: string | null;
	/** The absolute value of the transaction (>= 0) */
	amount?: number | null;
	direction?: PlaidEnrichTransactionDirection | null;
	/** The ISO-4217 currency code of the transaction e.g. USD. */
	iso_currency_code?: string | null;
	enrichments?: PlaidEnrichments | null;
	client_customization?: PlaidClientCustomization | null;
};

/** A unique ID that identifies the end user in your system. Either a `user_id` or the `client_user_id` must be provided. This ID can also be used to associate user-specific data from other Plaid products. Financial Account Matching requires this field and the `/link/token/create` `client_user_id`… */
export type PlaidClientUserID = string;

/** A unique ID that identifies the end user in your system. Either a `user_id` or the `client_user_id` must be provided. This ID can also be used to associate user-specific data from other Plaid products. Financial Account Matching requires this field and the `/link/token/create` `client_user_id`… */
export type PlaidClientUserIDNullable = string | null;

/** The identity fields associated with a user. For a user to be eligible for a Plaid Check Consumer Report, all fields are required except `id_numbers`. Providing a partial SSN is strongly recommended, and improves the accuracy of matching user records during compliance processes such as file… */
export type PlaidClientUserIdentity = {
	name?: PlaidClientUserIdentityName | null;
	/** The user's date of birth, to be provided in the format "yyyy-mm-dd". */
	date_of_birth?: string | null;
	/** The user's emails. */
	emails?: Array<PlaidClientUserIdentityEmail> | null;
	/** The user's phone numbers, in E.164 format: +{countrycode}{number}. For example: "+14157452130". Phone numbers provided in other formats will be parsed on a best-effort basis. Phone number input is validated against valid number ranges; number strings that do not match a real-world phone… */
	phone_numbers?: Array<PlaidClientUserIdentityPhoneNumber> | null;
	/** The user's addresses. */
	addresses?: Array<PlaidClientUserIdentityAddress> | null;
	/** The user's ID numbers. */
	id_numbers?: Array<PlaidUserIDNumber> | null;
} | null;

/** User address information. */
export type PlaidClientUserIdentityAddress = {
	/** First line of street address. */
	street_1?: string | null;
	/** Second line of street address. */
	street_2?: string | null;
	/** City name. */
	city?: string | null;
	/** State, province or region. */
	region?: string | null;
	/** Country code. */
	country?: string | null;
	/** Postal or ZIP code. */
	postal_code?: string | null;
	/** Indicates whether this is the primary address for the User. */
	primary?: boolean | null;
};

/** User email information. */
export type PlaidClientUserIdentityEmail = {
	/** User's email. */
	data?: string | null;
	/** Indicates whether this is the primary email for the User. */
	primary?: boolean | null;
};

/** User name information. */
export type PlaidClientUserIdentityName = {
	/** User's given name. */
	given_name?: string | null;
	/** User's family name. */
	family_name?: string | null;
} | null;

/** User phone number information. */
export type PlaidClientUserIdentityPhoneNumber = {
	/** User's phone number. */
	data?: string | null;
	/** Indicates whether this is the primary phone number for the User. */
	primary?: boolean | null;
};

/** Describes a consent event. */
export type PlaidConsentEvent = {
	/** The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive. */
	item_id?: string | null;
	/** The date and time when the consent event occurred, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	event_type?: PlaidConsentEventType | null;
	event_code?: PlaidConsentEventCode | null;
	/** Unique identifier for the institution associated with the Item. */
	institution_id?: string | null;
	/** The full name of the institution associated with the Item. */
	institution_name?: string | null;
	initiator?: PlaidConsentEventInitiator | null;
	/** A list of strings containing the full list of use cases the end user has consented to for the Item. See the [full list](https://plaid.com/docs/link/data-transparency-messaging-migration-guide/#updating-link-customizations) of use cases. */
	consented_use_cases?: Array<string> | null;
	/** A list of strings containing the full list of data scopes the end user has consented to for the Item. Each value is the data scope's display name, as shown to the end user in Link (for example, `account and balance info`, `contact details`, or `transactions`); these differ from the values… */
	consented_data_scopes?: Array<string> | null;
	/** An array containing the accounts associated with the Item for which authorizations are granted. */
	consented_accounts?: Array<PlaidConsentedAccount> | null;
};

/** Codes describing the object of a consent event. */
export type PlaidConsentEventCode = string;

/** The entity that initiated collection of consent. */
export type PlaidConsentEventInitiator = string;

/** A broad categorization of the consent event. */
export type PlaidConsentEventType = string;

/** Describes a historical log of item consent events. */
export type PlaidConsentEventsGetResponse = {
	request_id?: PlaidRequestID | null;
	/** A list of consent events. */
	consent_events?: Array<PlaidConsentEvent> | null;
};

/** A financial institution account. */
export type PlaidConsentedAccount = {
	/** Plaid's unique identifier for the account. Like all Plaid identifiers, the `account_id` is case sensitive. */
	account_id?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number */
	mask?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself */
	name?: string | null;
	/** The official name of the account as given by the financial institution */
	official_name?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
};

/** The information about a previously submitted valid dispute statement by the consumer */
export type PlaidConsumerDispute = {
	/** (Deprecated) A unique identifier (UUID) of the consumer dispute that can be used for troubleshooting */
	consumer_dispute_id?: string | null;
	/** Date of the disputed field (e.g. transaction date), in an ISO 8601 format (YYYY-MM-DD) */
	dispute_field_create_date?: string | null;
	category?: PlaidConsumerDisputeCategory | null;
	/** Text content of dispute */
	statement?: string | null;
};

/** Type of data being disputed by the consumer */
export type PlaidConsumerDisputeCategory = string;

/** Describes the reason you are generating a Consumer Report for this user. When calling `/link/token/create`, this field is required when using Plaid Check (CRA) products; invalid if not using Plaid Check (CRA) products. `ACCOUNT_REVIEW_CREDIT`: In connection with a consumer credit transaction for… */
export type PlaidConsumerReportPermissiblePurpose = string;

/** The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description. */
export type PlaidCounterparty = {
	/** The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description. */
	name?: string | null;
	/** A unique, stable, Plaid-generated ID that maps to the counterparty. */
	entity_id?: string | null;
	type?: PlaidCounterpartyType | null;
	/** The website associated with the counterparty. */
	website?: string | null;
	/** The URL of a logo associated with the counterparty, if available. The logo will always be a 100×100 pixel PNG file. */
	logo_url?: string | null;
	/** A description of how confident we are that the provided counterparty is involved in the transaction. `VERY_HIGH`: We recognize this counterparty and we are more than 98% confident that it is involved in this transaction. `HIGH`: We recognize this counterparty and we are more than 90% confident… */
	confidence_level?: string | null;
	/** The phone number associated with the counterparty in E.164 format. If there is a location match (i.e. a street address is returned in the location object), the phone number will be location specific. */
	phone_number?: string | null;
	account_numbers?: PlaidCounterpartyNumbers | null;
};

/** Account numbers associated with the counterparty, when available. This field is currently only filled in for select financial institutions in Europe. */
export type PlaidCounterpartyNumbers = {
	bacs?: PlaidCounterpartyNumbersBACS | null;
	international?: PlaidCounterpartyNumbersInternational | null;
} | null;

/** Identifying information for a UK bank account via Bacs. */
export type PlaidCounterpartyNumbersBACS = {
	/** The Bacs account number for the account. */
	account?: string | null;
	/** The Bacs sort code for the account. */
	sort_code?: string | null;
} | null;

/** Account numbers using the International Bank Account Number and BIC/SWIFT code format. */
export type PlaidCounterpartyNumbersInternational = {
	iban?: PlaidNumbersIBANNullable | null;
	/** Business Identifier Code (BIC) for this counterparty. */
	bic?: string | null;
} | null;

/** The counterparty type. `merchant`: a provider of goods or services for purchase `financial_institution`: a financial entity (bank, credit union, BNPL, fintech) `payment_app`: a transfer or P2P app (e.g. Zelle) `marketplace`: a marketplace (e.g. DoorDash, Google Play Store) `payment_terminal`: a… */
export type PlaidCounterpartyType = string;

/** ISO-3166-1 alpha-2 country code standard. */
export type PlaidCountryCode = string;

/** Modeled estimate of the annual income. */
export type PlaidCraAnnualIncomeValues = {
	/** Gross Income modeled from trends of observed transactions. */
	gross_income?: number | null;
	/** Net Income estimated from observed transactions. */
	net_income?: number | null;
};

/** The Item's bank accounts that have the selected data. */
export type PlaidCraBankIncomeAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the… */
	account_id?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	metadata?: PlaidCraBankIncomeAccountMetadata | null;
	/** The name of the bank account. */
	name?: string | null;
	/** The official name of the bank account. */
	official_name?: string | null;
	subtype?: PlaidDepositoryAccountSubtype | null;
	type?: PlaidCreditBankIncomeAccountType | null;
	/** Data returned by the financial institution about the account owner or owners. Identity information is optional, so field may return an empty array. */
	owners?: Array<PlaidOwner> | null;
	/** The valid dispute statements previously submitted by the consumer for this account. */
	consumer_disputes?: Array<PlaidConsumerDispute> | null;
};

/** An object containing metadata about the extracted account. */
export type PlaidCraBankIncomeAccountMetadata = {
	/** The date of the earliest extracted transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd"). */
	start_date?: string | null;
	/** The date of the most recent extracted transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd"). */
	end_date?: string | null;
};

/** The type of bonus that this transaction represents, if it is a bonus. `BONUS_INCLUDED`: Bonus is included in this transaction along with the normal pay `BONUS_ONLY`: This transaction is a standalone bonus */
export type PlaidCraBankIncomeBonusType = string | null;

/** An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items. */
export type PlaidCraBankIncomeCause = {
	error_type?: PlaidCreditBankIncomeErrorType | null;
	/** We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. Error fields will… */
	error_code?: string | null;
	/** A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use. */
	error_message?: string | null;
	/** A user-friendly representation of the error code. null if the error is not related to user action. This may change over time and is not safe for programmatic use. */
	display_message?: string | null;
};

/** The object containing employer data. */
export type PlaidCraBankIncomeEmployer = {
	/** The name of the employer. */
	name?: string | null;
};

/** The end user's monthly summary for the income source(s). */
export type PlaidCraBankIncomeHistoricalSummary = {
	/** Total amount of earnings for the income source(s) of the user for the month in the summary. This can contain multiple amounts, with each amount denominated in one unique currency. */
	total_amounts?: Array<PlaidCreditAmountWithCurrency> | null;
	/** The start date of the period covered in this monthly summary. This date will be the first day of the month, unless the month being covered is a partial month because it is the first month included in the summary and the date range being requested does not begin with the first day of the month.… */
	start_date?: string | null;
	/** The end date of the period included in this monthly summary. This date will be the last day of the month, unless the month being covered is a partial month because it is the last month included in the summary and the date range being requested does not end with the last day of the month. The… */
	end_date?: string | null;
	transactions?: Array<PlaidCraBankIncomeTransaction> | null;
};

/** The object containing data about the income provider. */
export type PlaidCraBankIncomeIncomeProvider = {
	/** The name of the income provider. */
	name?: string | null;
	/** Indicates whether the income provider name is normalized by comparing it against a canonical set of known providers. */
	is_normalized?: boolean | null;
} | null;

/** The details and metadata for an end user's Item. */
export type PlaidCraBankIncomeItem = {
	item_id?: PlaidItemId | null;
	/** The Item's accounts that have bank income data. */
	accounts?: Array<PlaidCraBankIncomeAccount> | null;
	/** This is a V1 (II1) field. For the V2 (II2) equivalent, use the `accounts` field. The Item's accounts that have bank income data. */
	bank_income_accounts?: Array<PlaidCraBankIncomeAccount> | null;
	/** This is a V1 (II1) field. For the V2 (II2) equivalent, use the report-level `income_streams` field. The income sources for this Item. Each entry in the array is a single income source. */
	bank_income_sources?: Array<PlaidCraBankIncomeSource> | null;
	/** The time when this Item's data was last retrieved from the financial institution. */
	last_updated_time?: string | null;
	/** The unique identifier of the institution associated with the Item. */
	institution_id?: string | null;
	/** The name of the institution associated with the Item. */
	institution_name?: string | null;
};

/** Detailed information for the income source. */
export type PlaidCraBankIncomeSource = {
	/** The account ID with which this income source is associated. */
	account_id?: string | null;
	/** A unique identifier for an income source. If the report is regenerated and a new `report_id` is created, the new report will have a new set of `income_source_id`s. */
	income_source_id?: string | null;
	/** The most common name or original description for the underlying income transactions. */
	income_description?: string | null;
	income_category?: PlaidCreditBankIncomeCategory | null;
	/** Minimum of all dates within the specific income sources in the user's bank account for days requested by the client. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** Maximum of all dates within the specific income sources in the user's bank account for days requested by the client. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	pay_frequency?: PlaidCreditBankIncomePayFrequency | null;
	/** Total amount of earnings in the user's bank account for the specific income source for days requested by the client. */
	total_amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
	/** Number of transactions for the income source within the start and end date. */
	transaction_count?: number | null;
	/** The expected date of the end user's next paycheck for the income source. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	next_payment_date?: string | null;
	status?: PlaidCraBankIncomeStatus | null;
	/** An estimate of the average gross monthly income based on the historical net amount and income category for the income source(s). */
	historical_average_monthly_gross_income?: number | null;
	/** The average monthly net income amount estimated based on the historical data for the income source(s). */
	historical_average_monthly_income?: number | null;
	/** The predicted average monthly net income amount for the income source(s). */
	forecasted_average_monthly_income?: number | null;
	/** The prediction interval(s) for the forecasted average monthly income. */
	forecasted_average_monthly_income_prediction_intervals?: Array<PlaidCraPredictionInterval> | null;
	employer?: PlaidCraBankIncomeEmployer | null;
	income_provider?: PlaidCraBankIncomeIncomeProvider | null;
	historical_summary?: Array<PlaidCraBankIncomeHistoricalSummary> | null;
};

/** The status of the income sources. `ACTIVE`: The income source is active. `INACTIVE`: The income source is inactive. `UNKNOWN`: The income source status is unknown. */
export type PlaidCraBankIncomeStatus = string;

/** This is a V1 (II1) schema. For the V2 (II2) equivalent, use `CraIncomeInsightsUserSummary`. Summary for income across all income sources and items (max history of 730 days). */
export type PlaidCraBankIncomeSummary = {
	/** Total amount of earnings across all the income sources in the end user's Items for the days requested by the client. This can contain multiple amounts, with each amount denominated in one unique currency. */
	total_amounts?: Array<PlaidCreditAmountWithCurrency> | null;
	/** The earliest date within the days requested in which all income sources identified by Plaid appear in a user's account. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The latest date in which all income sources identified by Plaid appear in the user's account. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	/** Number of income sources per end user. */
	income_sources_count?: number | null;
	/** Number of income categories per end user. */
	income_categories_count?: number | null;
	/** Number of income transactions per end user. */
	income_transactions_count?: number | null;
	/** An estimate of the average gross monthly income based on the historical net amount and income category for the income source(s). The average monthly income is calculated based on the lifetime of the income stream, rather than the entire historical period included in the scope of the report. */
	historical_average_monthly_gross_income?: Array<PlaidCreditAmountWithCurrency> | null;
	/** The average monthly income amount estimated based on the historical data for the income source(s). The average monthly income is calculated based on the lifetime of the income stream, rather than the entire historical period included in the scope of the report. */
	historical_average_monthly_income?: Array<PlaidCreditAmountWithCurrency> | null;
	/** The predicted average monthly income amount for the income source(s). */
	forecasted_average_monthly_income?: Array<PlaidCreditAmountWithCurrency> | null;
	/** An estimate of the annual gross income for the income source, calculated by multiplying the `historical_average_monthly_gross_income` by 12. */
	historical_annual_gross_income?: Array<PlaidCreditAmountWithCurrency> | null;
	/** An estimate of the annual net income for the income source, calculated by multiplying the `historical_average_monthly_income` by 12. */
	historical_annual_income?: Array<PlaidCreditAmountWithCurrency> | null;
	/** The predicted average annual income amount for the income source(s). */
	forecasted_annual_income?: Array<PlaidCreditAmountWithCurrency> | null;
	historical_summary?: Array<PlaidCraBankIncomeHistoricalSummary> | null;
};

/** The transactions data for the end user's income source(s). */
export type PlaidCraBankIncomeTransaction = {
	/** The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive. */
	transaction_id?: string | null;
	/** The settled value of the transaction, denominated in the transaction's currency as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, credit card purchases are positive; credit card… */
	amount?: number | null;
	/** For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an ISO 8601 format (YYYY-MM-DD). */
	date?: string | null;
	/** The merchant name or transaction description. This is a legacy field that is no longer maintained. For merchant name, use the `merchant_name` field; for description, use the `original_description` field. */
	name?: string | null;
	/** The string returned by the financial institution to describe the transaction. */
	original_description?: string | null;
	/** When true, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled. */
	pending?: boolean | null;
	/** The check number of the transaction. This field is only populated for check transactions. */
	check_number?: string | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
	bonus_type?: PlaidCraBankIncomeBonusType | null;
};

/** The warning associated with the data that was unavailable. */
export type PlaidCraBankIncomeWarning = {
	warning_type?: PlaidCreditBankIncomeWarningType | null;
	warning_code?: PlaidCraBankIncomeWarningCode | null;
	cause?: PlaidCraBankIncomeCause | null;
};

/** The warning code identifies a specific kind of warning. `IDENTITY_UNAVAILABLE`: Unable to extract identity for the Item `TRANSACTIONS_UNAVAILABLE`: Unable to extract transactions for the Item `REPORT_DELETED`: Report deleted due to customer or consumer request `DATA_UNAVAILABLE`: No relevant… */
export type PlaidCraBankIncomeWarningCode = string;

/** The Base Report product at a given version. Base Report accepts no additional configuration today. */
export type PlaidCraBaseReportProductConfig = {
	/** The Base Report product discriminator. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
};

/** CraCheckReportBaseReportGetResponse defines the response schema for `/cra/check_report/base_report/get` */
export type PlaidCraCheckReportBaseReportGetResponse = {
	report?: PlaidBaseReport | null;
	/** This array contains any information about errors or alerts related to the Base Report that did not block generation of the report. */
	warnings?: Array<PlaidBaseReportWarning> | null;
	request_id?: PlaidRequestID | null;
};

/** Defines configuration options to generate Income Insights. */
export type PlaidCraCheckReportCreateIncomeInsightsOptions = {
	income_insights_filter?: PlaidIncomeInsightsFilter | null;
	income_insights_version?: PlaidIncomeInsightsVersion | null;
} | null;

/** CraCheckReportCreateResponse defines the response schema for `/cra/check_report/create`. */
export type PlaidCraCheckReportCreateResponse = {
	request_id?: PlaidRequestID | null;
};

/** CraCheckReportIncomeInsightsGetResponse defines the response schema for `/cra/check_report/income_insights/get`. */
export type PlaidCraCheckReportIncomeInsightsGetResponse = {
	report?: PlaidCraIncomeInsights | null;
	request_id?: PlaidRequestID | null;
	/** If the Income Insights generation was successful but a subset of data could not be retrieved, this array will contain information about the errors causing information to be missing */
	warnings?: Array<PlaidCheckReportWarning> | null;
};

/** Modeled estimate of current income based on recently observed income transactions. */
export type PlaidCraCurrentModeledIncome = {
	monthly?: PlaidCraMonthlyIncomeValues | null;
	annual?: PlaidCraAnnualIncomeValues | null;
} | null;

/** The Home Lending VOA report format. `VOA`: A Verification of Assets report that includes balances, historical balances, owners, transaction history, and report-level attributes. `EMPLOYMENT_REFRESH`: An Employment Refresh report that contains only deposit transactions and basic account information. */
export type PlaidCraHomeLendingVoaReportFormat = string;

/** The income category for a given stream. The streams returned in the response will be filtered based on these primary and secondary income categories. See the [Income V2 Category Taxonomy](https://plaid.com/documents/income-v2-category-taxonomy.csv) for a full list of income categories. */
export type PlaidCraIncomeCategory = {
	/** A high level category that communicates the broad category of the stream. */
	primary?: string | null;
	/** A granular category conveying the stream's intent. */
	secondary?: string | null;
};

/** The Check Income Insights Report for an end user. */
export type PlaidCraIncomeInsights = {
	/** The unique identifier associated with the Check Income Insights Report. */
	report_id?: string | null;
	/** The time when the Check Income Insights Report was generated. */
	generated_time?: string | null;
	/** The number of days requested by the customer for the Check Income Insights Report. */
	days_requested?: number | null;
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
	/** The list of Items in the report along with the associated metadata about the Item. */
	items?: Array<PlaidCraBankIncomeItem> | null;
	user_summary?: PlaidCraIncomeInsightsUserSummary | null;
	/** The list of income streams for this user. */
	income_streams?: Array<PlaidCraIncomeStream> | null;
	bank_income_summary?: PlaidCraBankIncomeSummary | null;
	/** If data from the report was unable to be retrieved, the warnings object will contain information about the error that caused the data to be incomplete. */
	warnings?: Array<PlaidCraBankIncomeWarning> | null;
};

/** The Income Insights product at a given version, together with options for additional configuration. */
export type PlaidCraIncomeInsightsProductConfig = {
	/** The Income Insights product discriminator. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	options?: PlaidCraCheckReportCreateIncomeInsightsOptions | null;
};

/** Aggregated summary of all income streams for this user. */
export type PlaidCraIncomeInsightsUserSummary = {
	/** List of a user's aggregated income metrics for each currency. */
	income_metrics?: Array<PlaidCraIncomeMetrics> | null;
} | null;

/** Modeled income metrics for a given income stream or user summary. */
export type PlaidCraIncomeMetrics = {
	current?: PlaidCraCurrentModeledIncome | null;
	projected?: PlaidCraProjectedModeledIncome | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
};

/** Metadata of the income stream's next payment. */
export type PlaidCraIncomeNextPayment = {
	/** The expected date of the income stream's next payment. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	date?: string | null;
} | null;

/** An income stream detected for the user. */
export type PlaidCraIncomeStream = {
	/** A unique identifier for an income stream. If the report is regenerated and a new `report_id` is created, the new report will have a new set of `income_stream_id`s. */
	income_stream_id?: string | null;
	/** Minimum of all dates within the specific income stream for days requested by the client. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** Maximum of all dates within the specific income stream for days requested by the client. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	/** The most common name or original description for the underlying income transactions. */
	description?: string | null;
	insights?: PlaidCraIncomeStreamInsights | null;
	income_metrics?: PlaidCraIncomeMetrics | null;
	/** The transactions data for the income stream ordered by ascending date. */
	transactions?: Array<PlaidCraIncomeTransaction> | null;
};

/** Modeled insights for a given income stream. */
export type PlaidCraIncomeStreamInsights = {
	income_category?: PlaidCraIncomeCategory | null;
	pay_frequency?: PlaidCreditBankIncomePayFrequency | null;
	income_provider?: PlaidCraBankIncomeIncomeProvider | null;
	status?: PlaidCraBankIncomeStatus | null;
	next_payment?: PlaidCraIncomeNextPayment | null;
};

/** The transaction data for an income stream. */
export type PlaidCraIncomeTransaction = {
	/** The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive. */
	transaction_id?: string | null;
	item_id?: PlaidItemId | null;
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the… */
	account_id?: string | null;
	/** The settled value of the transaction, denominated in the transaction's currency as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, credit card purchases are positive; credit card… */
	amount?: number | null;
	/** For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an ISO 8601 format (YYYY-MM-DD). */
	date?: string | null;
	/** The string returned by the financial institution to describe the transaction. */
	original_description?: string | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
	outlier?: PlaidCraIncomeTransactionOutlier | null;
};

/** Metadata on whether this income transaction is an outlier. */
export type PlaidCraIncomeTransactionOutlier = {
	/** Indicates whether an income transaction amount is unusually high compared to the amounts for that stream. */
	is_outlier?: boolean | null;
	/** The amount that the transaction differs from the stream average transaction amount. */
	amount?: number | null;
};

/** The variant identifier for a LendScore result. */
export type PlaidCraLendScoreVariant = string;

/** Modeled estimate of the monthly income. */
export type PlaidCraMonthlyIncomeValues = {
	/** Gross Income modeled from trends of observed transactions. */
	gross_income?: number | null;
	/** Net Income estimated from observed transactions. */
	net_income?: number | null;
};

/** The object containing prediction interval data. */
export type PlaidCraPredictionInterval = {
	/** The lower bound of the predicted attribute for the given probability. */
	lower_bound?: number | null;
	/** The upper bound of the predicted attribute for the given probability. */
	upper_bound?: number | null;
	/** The probability of the actual value of the attribute falling within the upper and lower bound. This is a percentage represented as a value between 0 and 1. */
	probability?: number | null;
};

/** A string that specifies a particular version of a CRA product. */
export type PlaidCraProductVersion = string;

/** Forward-looking modeled estimate of income based on recent income transactions and trends in active streams. */
export type PlaidCraProjectedModeledIncome = {
	monthly?: PlaidCraMonthlyIncomeValues | null;
	annual?: PlaidCraAnnualIncomeValues | null;
} | null;

/** The Qualify product at a given version. Qualify accepts no additional configuration today. */
export type PlaidCraQualifyProductConfig = {
	/** The Qualify product discriminator. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
};

/** CraReportCreateResponse defines the response schema for `/cra/report/create`. */
export type PlaidCraReportCreateResponse = {
	report_id?: (PlaidCraReportId & PlaidJsonValue) | null;
	request_id?: PlaidRequestID | null;
};

/** The stage in the credit or other eligibility decisioning lifecycle for which a given report will be utilized. Allowable permissible purposes for `PREQUALIFICATION`: - `WRITTEN_INSTRUCTION_PREQUALIFICATION` Allowable permissible purposes for `DECISIONING`: - `ELIGIBILITY_FOR_GOVT_BENEFITS` -… */
export type PlaidCraReportDecisionStage = string;

/** Scores for how closely the user's identity, as provided via `/user/create` or `/user/update`, matches the account owner information reported by the financial institution. `null` if the account was not scored or if identity matching is not supported by the product. Within each score object,… */
export type PlaidCraReportGetAccountIdentityMatch = {
	legal_name?: PlaidNameMatchScore | null;
	phone_number?: PlaidPhoneNumberMatchScore | null;
	email_address?: PlaidEmailAddressMatchScore | null;
	address?: PlaidAddressMatchScore | null;
} | null;

/** Plaid's prediction of whether the account is the user's primary account. `null` if the account could not be scored or if scoring is not supported by the product. */
export type PlaidCraReportGetAccountPrimaryAccount = {
	/** Whether the account is predicted to be a primary account. Only one account per account type across the user's Items will have a value of `true`. */
	is_primary?: boolean | null;
	/** Value ranging from 0-1. The higher the score, the more confident Plaid is that the account is the primary account. */
	score?: number | null;
} | null;

/** An account included in a Base Report returned by `/cra/report/get`. */
export type PlaidCraReportGetBaseReportAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the… */
	account_id?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	name?: string | null;
	/** The official name of the account as given by the financial institution. */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	/** The number of days of transaction history available for the account, typically the time since the date of its earliest transaction. */
	days_available?: number | null;
	metadata?: PlaidBaseReportAccountMetadata | null;
	balances?: PlaidCraReportGetBaseReportAccountBalances | null;
	/** Data returned by the financial institution about the account owner or owners. Multiple owners on a single account are represented in the same `owner` object, not in multiple owner objects within the array. Empty if no owners are found. */
	owners?: Array<PlaidOwner> | null;
	ownership_type?: PlaidOwnershipType | null;
	/** The valid dispute statements previously submitted by the consumer for this account. */
	consumer_disputes?: Array<PlaidConsumerDispute> | null;
	/** The transaction history of the account. Some transactions may have their details masked in accordance with the FCRA; these have a `credit_category` of `MASKED_TRANSACTION_CATEGORY`. */
	transactions?: Array<PlaidCraReportGetBaseReportTransaction> | null;
	/** The calculated daily historical balances of the account. Omitted for `investment` accounts or when historical balances could not be computed. */
	historical_balances?: Array<PlaidBaseReportHistoricalBalance> | null;
	account_insights?: PlaidCraReportGetBaseReportAccountInsights | null;
	attributes?: PlaidCraReportGetBaseReportAccountAttributes | null;
	identity_match?: PlaidCraReportGetBaseReportAccountIdentityMatch | null;
	holder_category?: (PlaidAccountHolderCategory & PlaidJsonValue) | null;
	/** This field contains investment data only for investment accounts when `include_investments` in `/cra/report/create` or `cra_report_parameter.include_investments` in `/link/token/create` is set to `true`. This field may be omitted if recent investment data was unavailable at report generation.… */
	investments?: PlaidBaseReportInvestments | null;
};

/** Attributes derived from the account's transaction-level data. May be `null` if attributes were not available. */
export type PlaidCraReportGetBaseReportAccountAttributes = {
	/** Whether the account is predicted to be the user's primary account, based on an Item-level view of the user's transaction history. At most one account per account type across the user's Items is `true`. `null` if the prediction could not be computed. */
	is_primary_account?: boolean | null;
	/** A value from 0 to 1 expressing confidence that the account is the user's primary account; higher is more confident. `null` if the score could not be computed. */
	primary_account_score?: number | null;
	/** The number of net NSF fee transactions on the account in the time range of the report, not counting fees reversed within that time range. Deprecated in `V1` and not supported beginning in `V2`. */
	nsf_overdraft_transactions_count?: number | null;
	/** The number of net NSF fee transactions on the account in the last 30 days, not counting fees reversed within that time range. Deprecated in `V1` and not supported beginning in `V2`. */
	nsf_overdraft_transactions_count_30d?: number | null;
	/** The number of net NSF fee transactions on the account in the last 60 days, not counting fees reversed within that time range. Deprecated in `V1` and not supported beginning in `V2`. */
	nsf_overdraft_transactions_count_60d?: number | null;
	/** The number of net NSF fee transactions on the account in the last 90 days, not counting fees reversed within that time range. Deprecated in `V1` and not supported beginning in `V2`. */
	nsf_overdraft_transactions_count_90d?: number | null;
	total_inflow_amount?: PlaidTotalInflowAmount | null;
	total_inflow_amount_30d?: PlaidTotalInflowAmount30d | null;
	total_inflow_amount_60d?: PlaidTotalInflowAmount60d | null;
	total_inflow_amount_90d?: PlaidTotalInflowAmount90d | null;
	total_outflow_amount?: PlaidTotalOutflowAmount | null;
	total_outflow_amount_30d?: PlaidTotalOutflowAmount30d | null;
	total_outflow_amount_60d?: PlaidTotalOutflowAmount60d | null;
	total_outflow_amount_90d?: PlaidTotalOutflowAmount90d | null;
} | null;

/** The balances of an account in a Base Report. */
export type PlaidCraReportGetBaseReportAccountBalances = {
	/** The amount of funds available to be withdrawn from the account, as determined by the financial institution. For `credit`-type accounts, the `available` balance typically equals the `limit` less the `current` balance, less any pending outflows plus any pending inflows. For `depository`-type… */
	available?: number | null;
	/** The total amount of funds in or owed by the account. For `credit`-type accounts, a positive balance indicates the amount owed; a negative amount indicates the lender owing the account holder. For `loan`-type accounts, the current balance is the principal remaining on the loan. For… */
	current?: number | null;
	/** For `credit`-type accounts, the credit limit. For `depository`-type accounts, the pre-arranged overdraft limit. This field is typically only available for `credit`-type accounts. */
	limit?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
	/** The average historical balance over the time range of the report. `null` if it could not be computed. */
	average_balance?: number | null;
	/** The average historical balance over the most recent 30 days. `null` if it could not be computed. */
	most_recent_thirty_day_average_balance?: number | null;
	/** The average historical balance for each calendar month. Empty if it could not be computed. */
	average_monthly_balances?: Array<PlaidCraReportGetBaseReportAverageMonthlyBalance> | null;
};

/** Scores for how closely the user's identity, as provided via `/user/create` or `/user/update`, matches the account owner information reported by the financial institution. Only present if the report was created with `include_identity_match` set to `true`, and omitted for accounts that were not… */
export type PlaidCraReportGetBaseReportAccountIdentityMatch = {
	legal_name?: PlaidNameMatchScore | null;
	phone_number?: PlaidPhoneNumberMatchScore | null;
	email_address?: PlaidEmailAddressMatchScore | null;
	address?: PlaidAddressMatchScore | null;
} | null;

/** Insights derived from the account's transaction-level data. Omitted if insights were not available. */
export type PlaidCraReportGetBaseReportAccountInsights = {
	/** The date of the earliest transaction on the account. `null` if the account has no transactions. */
	oldest_transaction_date?: string | null;
	/** The date of the most recent transaction on the account. `null` if the account has no transactions. */
	most_recent_transaction_date?: string | null;
	/** The average number of days between sequential transactions. `null` if it could not be computed. */
	average_days_between_transactions?: number | null;
	/** The number of days with no transactions. */
	number_of_days_no_transactions?: number | null;
	/** The longest gap between sequential transactions in each calendar month. */
	longest_gaps_between_transactions?: Array<PlaidCraReportGetBaseReportLongestGapInsight> | null;
	/** The number of transactions that moved money into the account in each calendar month. Empty for non-depository accounts. */
	number_of_inflows?: Array<PlaidBaseReportNumberFlowInsights> | null;
	/** The number of transactions that moved money out of the account in each calendar month. Empty for non-depository accounts. */
	number_of_outflows?: Array<PlaidBaseReportNumberFlowInsights> | null;
	/** The average amount of transactions that moved money into the account in each calendar month. Only USD transactions are counted. Empty for non-depository accounts. */
	average_inflow_amounts?: Array<PlaidBaseReportAverageFlowInsights> | null;
	/** The average amount of transactions that moved money out of the account in each calendar month. Only USD transactions are counted. Empty for non-depository accounts. */
	average_outflow_amounts?: Array<PlaidBaseReportAverageFlowInsights> | null;
} | null;

/** Attributes derived from transaction-level data, aggregated across all accounts in the Base Report. Omitted if attributes were not available. */
export type PlaidCraReportGetBaseReportAttributes = {
	/** The number of net NSF fee transactions in the time range of the report, not counting fees reversed within that time range. Deprecated in `V1` and not supported beginning in `V2`. */
	nsf_overdraft_transactions_count?: number | null;
	/** The number of net NSF fee transactions in the last 30 days, not counting fees reversed within that time range. Deprecated in `V1` and not supported beginning in `V2`. */
	nsf_overdraft_transactions_count_30d?: number | null;
	/** The number of net NSF fee transactions in the last 60 days, not counting fees reversed within that time range. Deprecated in `V1` and not supported beginning in `V2`. */
	nsf_overdraft_transactions_count_60d?: number | null;
	/** The number of net NSF fee transactions in the last 90 days, not counting fees reversed within that time range. Deprecated in `V1` and not supported beginning in `V2`. */
	nsf_overdraft_transactions_count_90d?: number | null;
	total_inflow_amount?: PlaidTotalReportInflowAmount | null;
	total_inflow_amount_30d?: PlaidTotalReportInflowAmount30d | null;
	total_inflow_amount_60d?: PlaidTotalReportInflowAmount60d | null;
	total_inflow_amount_90d?: PlaidTotalReportInflowAmount90d | null;
	total_outflow_amount?: PlaidTotalReportOutflowAmount | null;
	total_outflow_amount_30d?: PlaidTotalReportOutflowAmount30d | null;
	total_outflow_amount_60d?: PlaidTotalReportOutflowAmount60d | null;
	total_outflow_amount_90d?: PlaidTotalReportOutflowAmount90d | null;
} | null;

/** The average balance of an account over one calendar month. */
export type PlaidCraReportGetBaseReportAverageMonthlyBalance = {
	/** The start date of the month, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end date of the month, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	end_date?: string | null;
	average_balance?: PlaidCreditAmountWithCurrency | null;
};

/** An Item included in a Base Report returned by `/cra/report/get`. */
export type PlaidCraReportGetBaseReportItem = {
	item_id?: PlaidItemId | null;
	/** The ID of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	/** The date and time when this Item's data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	date_last_updated?: string | null;
	/** The accounts on the Item included in the Base Report. */
	accounts?: Array<PlaidCraReportGetBaseReportAccount> | null;
};

/** The largest number of days between sequential transactions in one calendar month. */
export type PlaidCraReportGetBaseReportLongestGapInsight = {
	/** The start date of the month, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end date of the month, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	end_date?: string | null;
	/** The largest number of days between sequential transactions in the month. `null` if the month has fewer than two transactions. */
	days?: number | null;
};

/** Base Report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetBaseReportMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of days of transaction history requested. */
			days_requested?: number | null;
			/** The number of accounts carrying Plaid's primary account indicator, based on a report-level view of the user's transaction history. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** Base Report data returned by `/cra/report/get`. */
export type PlaidCraReportGetBaseReportResponseProduct = {
	/** The Base Report product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetBaseReportMetadata | null;
	/** The Items included in the Base Report. */
	items?: Array<PlaidCraReportGetBaseReportItem> | null;
	attributes?: PlaidCraReportGetBaseReportAttributes | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** A transaction in a Base Report returned by `/cra/report/get`. */
export type PlaidCraReportGetBaseReportTransaction = {
	/** The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive. */
	transaction_id?: string | null;
	/** The ID of the account in which this transaction occurred. */
	account_id?: string | null;
	/** The settled value of the transaction, denominated in the transaction's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card… */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
	/** The string returned by the financial institution to describe the transaction. */
	original_description?: string | null;
	/** The merchant name, as enriched by Plaid. `null` for transactions with no meaningful merchant, such as checks or account transfers. */
	merchant_name?: string | null;
	credit_category?: PlaidCreditCategory | null;
	/** The check number of the transaction. Only populated for check transactions. */
	check_number?: string | null;
	/** For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Returned in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	date?: string | null;
	/** The date on which the transaction took place, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). `null` if the financial institution did not provide it. */
	date_transacted?: string | null;
	/** When `true`, identifies the transaction as pending or unsettled. Pending transaction details (`amount`, `merchant_name`, `credit_category`) may change before they are settled. */
	pending?: boolean | null;
	/** The name of the account owner. This field is not typically populated and only relevant when dealing with sub-accounts. */
	account_owner?: string | null;
	location?: PlaidLocation | null;
	/** The merchant name or transaction description. Note: This is a legacy field that is not actively maintained. Use `merchant_name` instead for the merchant name. */
	name?: string | null;
	/** A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). */
	category?: Array<string> | null;
	/** The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). */
	category_id?: string | null;
	personal_finance_category?: PlaidPersonalFinanceCategory | null;
};

/** A map of Cashflow Insights attributes, where the key is a string and the value is a string, float, int, or boolean. The specific list of attributes depends on the version requested. For a full list, contact your account manager. May be `null` if attributes were not available. */
export type PlaidCraReportGetCashflowInsightsAttributes = Record<
	string,
	PlaidJsonValue
> | null;

/** Cashflow Insights report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetCashflowInsightsMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of accounts carrying Plaid's primary account indicator, based on a report-level view of the user's transaction history. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** Cashflow Insights data returned by `/cra/report/get`. */
export type PlaidCraReportGetCashflowInsightsResponseProduct = {
	/** The Cashflow Insights product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetCashflowInsightsMetadata | null;
	attributes?: PlaidCraReportGetCashflowInsightsAttributes | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** An account used to generate `cra_home_lending`, with its owners, identity match scores, and primary account prediction. */
export type PlaidCraReportGetHomeLendingAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. If this happens a new `account_id` will be assigned to the account. Like all Plaid identifiers, the `account_id` is case sensitive. */
	account_id?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	name?: string | null;
	/** The official name of the account as given by the financial institution. */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	primary_account?: PlaidCraReportGetAccountPrimaryAccount | null;
	identity_match?: PlaidCraReportGetAccountIdentityMatch | null;
	/** Data returned by the financial institution about the account owner or owners. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. Empty if no owners are found, or if data is not supported by the product and/or scope. */
	owners?: Array<PlaidOwner> | null;
};

/** Home Lending attribute data returned by `/cra/report/get`. */
export type PlaidCraReportGetHomeLendingAttributes = {
	/** Modeled income metrics, one entry per currency observed across the user's income streams. */
	income_metrics?: Array<PlaidCraReportGetHomeLendingIncomeMetrics> | null;
	/** Modeled income broken down by income category, one entry per currency observed across the user's income streams. */
	income_by_categories?: Array<PlaidCraReportGetHomeLendingIncomeByCategories> | null;
	income_sources?: PlaidCraReportGetHomeLendingIncomeSources | null;
	/** The number of cash advance loan payments observed in the trailing 90 days. */
	loan_payments_cash_advance_count_90d?: number | null;
	/** The number of buy-now-pay-later loan payments observed in the trailing 90 days. */
	loan_payments_bnpl_count_90d?: number | null;
	/** A flag indicating whether non-sufficient-funds or late fees were observed in the trailing 90 days. */
	payment_behavior_nsf_late_fees_flag_90d?: number | null;
} | null;

/** Modeled current income for a single income category. */
export type PlaidCraReportGetHomeLendingCategoryIncome = {
	income_category?: PlaidCraIncomeCategory | null;
	current?: PlaidCraCurrentModeledIncome | null;
};

/** Modeled income for one currency, broken down by income category. */
export type PlaidCraReportGetHomeLendingIncomeByCategories = {
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
	/** The income categories observed for this currency, ordered by primary and then secondary category. */
	categories?: Array<PlaidCraReportGetHomeLendingCategoryIncome> | null;
};

/** Modeled current income for a given currency. Home Lending reports current income only; there is no projected income figure. */
export type PlaidCraReportGetHomeLendingIncomeMetrics = {
	current?: PlaidCraCurrentModeledIncome | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
};

/** Summary of the income sources backing the Home Lending report. */
export type PlaidCraReportGetHomeLendingIncomeSources = {
	/** The number of income streams detected for the user. */
	income_stream_count?: number | null;
	/** The income providers observed across the user's income streams, ordered by provider name. */
	income_providers?: Array<PlaidCraBankIncomeIncomeProvider> | null;
} | null;

/** An Item used to generate `cra_home_lending`, with each account's owners, identity match scores, and primary account prediction. */
export type PlaidCraReportGetHomeLendingItem = {
	/** The ID of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	item_id?: PlaidItemId | null;
	/** The time when this Item's data was last retrieved from the financial institution prior to report generation. */
	last_updated_time?: string | null;
	/** The accounts on the Item used to generate the product. */
	accounts?: Array<PlaidCraReportGetHomeLendingAccount> | null;
};

/** Home Lending report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetHomeLendingMetadata =
	PlaidCraReportGetProductBaseMetadata | null;

/** Home Lending data returned by `/cra/report/get`. */
export type PlaidCraReportGetHomeLendingResponseProduct = {
	/** The Home Lending product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetHomeLendingMetadata | null;
	attributes?: PlaidCraReportGetHomeLendingAttributes | null;
	/** The Items, and their accounts, used to generate this product. Always empty when `scope` is `PLAID_NETWORK`, or if this product failed to generate. */
	items?: Array<PlaidCraReportGetHomeLendingItem> | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** Account data included in a Home Lending VOA report. Fields not supported by the selected report format are omitted. */
export type PlaidCraReportGetHomeLendingVoaAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the… */
	account_id?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	name?: string | null;
	/** The official name of the account as given by the financial institution. */
	official_name?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	balances?: PlaidCraReportGetHomeLendingVoaAccountBalances | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. The mask may be non-unique between an Item's accounts and may not match the mask displayed by the financial institution. Omitted in the Employment Refresh format and `null` in the VOA format if unavailable. */
	mask?: string | null;
	/** The number of days of transaction history available for the account, typically the time since the date of its earliest transaction. `null` in the VOA format if unavailable and omitted in the Employment Refresh format. */
	days_available?: number | null;
	metadata?: PlaidCraReportGetHomeLendingVoaAccountMetadata | null;
	/** Data returned by the financial institution about the account owner or owners. Multiple owners on a single account are represented in the same `owner` object, not in multiple owner objects within the array. Empty in the Employment Refresh format and when the VOA format has no owner data. */
	owners?: Array<PlaidOwner> | null;
	attributes?: PlaidCraReportGetHomeLendingVoaAccountAttributes | null;
	/** Identity match scores for the account. Omitted in the Employment Refresh format, when identity matching was not requested, or when the account could not be scored. */
	identity_match?: PlaidCraReportGetAccountIdentityMatch | null;
	ownership_type?: PlaidOwnershipType | null;
	/** Calculated daily historical balances for the account. Empty in the Employment Refresh format and when the VOA format has no historical balances. */
	historical_balances?: Array<PlaidCraReportGetHomeLendingVoaAccountHistoricalBalance> | null;
	/** The transaction history of the account. Some transactions may have their details masked in accordance with the FCRA; these have a `credit_category` of `MASKED_TRANSACTION_CATEGORY`. Employment Refresh contains only deposits and omits VOA-only fields. */
	transactions?: Array<PlaidCraReportGetHomeLendingVoaTransaction> | null;
};

/** Attributes derived for an account. May be `null` if attributes were not available. */
export type PlaidCraReportGetHomeLendingVoaAccountAttributes = {
	/** Whether the account is predicted to be the user's primary account, based on an Item-level view of the user's transaction history. At most one account per account type across the user's Items is `true`. `null` if the prediction could not be computed. */
	is_primary_account?: boolean | null;
	/** A value from 0 to 1 expressing confidence that the account is the user's primary account; higher is more confident. `null` if the score could not be computed. */
	primary_account_score?: number | null;
} | null;

/** Balance data for an account in a Home Lending VOA report. Omitted in the Employment Refresh format. */
export type PlaidCraReportGetHomeLendingVoaAccountBalances = {
	/** The amount of funds available to be withdrawn from the account, as determined by the financial institution. `null` if the institution does not provide an `available` balance. If `current` is `null`, this field is guaranteed not to be `null`. */
	available?: number | null;
	/** The total amount of funds in or owed by the account. If `available` is `null`, this field is guaranteed not to be `null`. */
	current?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
	/** The average historical balance over the most recent 30 days. `null` if it could not be computed. */
	most_recent_thirty_day_average_balance?: number | null;
	/** The average historical balance over the most recent 60 days. `null` if it could not be computed. */
	most_recent_sixty_day_average_balance?: number | null;
} | null;

/** A calculated historical balance for an account in a Home Lending VOA report. */
export type PlaidCraReportGetHomeLendingVoaAccountHistoricalBalance = {
	/** The total amount of funds in the account, calculated from the `current` balance in the `balances` object by subtracting inflows and adding back outflows according to the posted date of each transaction. If the account has any pending transactions, historical balance amounts on or before the date… */
	current?: number | null;
	/** The date of the calculated historical balance, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	date?: string | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
};

/** Metadata about the financial institution data available for an account in a Home Lending VOA report. Omitted in the Employment Refresh format. */
export type PlaidCraReportGetHomeLendingVoaAccountMetadata = {
	/** The beginning of the range of financial institution-provided data for the account, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end of the range of financial institution-provided data for the account, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	end_date?: string | null;
} | null;

/** Attributes derived from transaction-level data, aggregated across all accounts in the report. Returned for successfully generated VOA reports; omitted when `metadata.report_format` is `EMPLOYMENT_REFRESH` or if the product failed to generate. */
export type PlaidCraReportGetHomeLendingVoaAttributes = {
	total_inflow_amount?: PlaidTotalReportInflowAmount | null;
	total_outflow_amount?: PlaidTotalReportOutflowAmount | null;
} | null;

/** An Item included in a Home Lending VOA report returned by `/cra/report/get`. */
export type PlaidCraReportGetHomeLendingVoaItem = {
	/** The accounts on the Item included in the Home Lending VOA report. */
	accounts?: Array<PlaidCraReportGetHomeLendingVoaAccount> | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	/** The ID of the financial institution associated with the Item. */
	institution_id?: string | null;
	item_id?: PlaidItemId | null;
	/** The date and time when this Item's data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	date_last_updated?: string | null;
};

/** Home Lending VOA report metadata returned by `/cra/report/get`. `null` when the product failed to generate. */
export type PlaidCraReportGetHomeLendingVoaMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			report_format?: PlaidCraHomeLendingVoaReportFormat | null;
			/** The number of days of transaction history requested. */
			days_requested?: number | null;
			/** The number of accounts carrying Plaid's primary account indicator, based on a report-level view of the user's transaction history. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest date among transactions included in the report. `null` if the report includes no transactions. */
			oldest_transaction_date?: string | null;
			/** The latest date among transactions included in the report. `null` if the report includes no transactions. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** Home Lending VOA data returned by `/cra/report/get`. */
export type PlaidCraReportGetHomeLendingVoaResponseProduct = {
	/** The Home Lending VOA product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetHomeLendingVoaMetadata | null;
	/** A unique token that can be shared with government-sponsored enterprises to provide access to this product's report. Automatically created when the report's `decision_stage` is `DECISIONING`; `null` for other stages or if the product failed to generate. */
	gse_reference_id?: string | null;
	/** The Items included in the Home Lending VOA report. */
	items?: Array<PlaidCraReportGetHomeLendingVoaItem> | null;
	attributes?: PlaidCraReportGetHomeLendingVoaAttributes | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** A transaction in a Home Lending VOA report returned by `/cra/report/get`. Employment Refresh contains only deposits and omits VOA-only fields. */
export type PlaidCraReportGetHomeLendingVoaTransaction = {
	/** The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive. */
	transaction_id?: string | null;
	/** The ID of the account in which this transaction occurred. */
	account_id?: string | null;
	/** The settled value of the transaction, denominated in the transaction's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card… */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
	/** The string returned by the financial institution to describe the transaction. */
	original_description?: string | null;
	/** The merchant name, as enriched by Plaid. `null` for transactions with no meaningful merchant, such as checks or account transfers. */
	merchant_name?: string | null;
	credit_category?: PlaidCreditCategory | null;
	/** The check number of the transaction. Only populated for check transactions. */
	check_number?: string | null;
	/** For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Returned in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	date?: string | null;
	/** The date on which the transaction took place, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). `null` if the financial institution did not provide it. */
	date_transacted?: string | null;
	/** When `true`, identifies the transaction as pending or unsettled. Pending transaction details (`amount`, `merchant_name`, `credit_category`) may change before they are settled. */
	pending?: boolean | null;
	/** The name of the account owner. This field is not typically populated and only relevant when dealing with sub-accounts. */
	account_owner?: string | null;
	/** A representation of where the transaction took place. Omitted in the Employment Refresh format and when location data is unavailable. */
	location?: PlaidLocation | null;
};

/** An account used to generate `cra_income_complete`, with its owners, identity match scores, primary account prediction, and the consumer's dispute statements for it. */
export type PlaidCraReportGetIncomeCompleteAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. If this happens a new `account_id` will be assigned to the account. Like all Plaid identifiers, the `account_id` is case sensitive. */
	account_id?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	name?: string | null;
	/** The official name of the account as given by the financial institution. */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	primary_account?: PlaidCraReportGetAccountPrimaryAccount | null;
	identity_match?: PlaidCraReportGetAccountIdentityMatch | null;
	/** Data returned by the financial institution about the account owner or owners. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. Empty if no owners are found, or if data is not supported by the product and/or scope. */
	owners?: Array<PlaidOwner> | null;
	/** The valid dispute statements previously submitted by the consumer for this account. */
	consumer_disputes?: Array<PlaidConsumerDispute> | null;
};

/** Income Complete attribute data returned by `/cra/report/get`. */
export type PlaidCraReportGetIncomeCompleteAttributes = {
	income_insights?: PlaidCraReportGetIncomeInsightsAttributes | null;
} | null;

/** An Item used to generate `cra_income_complete`, with each account's owners, identity match scores, primary account prediction, and the consumer's dispute statements. */
export type PlaidCraReportGetIncomeCompleteItem = {
	/** The ID of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	item_id?: PlaidItemId | null;
	/** The time when this Item's data was last retrieved from the financial institution prior to report generation. */
	last_updated_time?: string | null;
	/** The accounts on the Item used to generate the product. */
	accounts?: Array<PlaidCraReportGetIncomeCompleteAccount> | null;
};

/** Income Complete report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetIncomeCompleteMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of accounts carrying Plaid's primary account indicator, based on a report-level view of the user's transaction history. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts the report was generated from. May be `null` if the producer could not compute a transaction range. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts the report was generated from. May be `null` if the producer could not compute a transaction range. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** Income Complete data returned by `/cra/report/get`. */
export type PlaidCraReportGetIncomeCompleteResponseProduct = {
	/** The Income Complete product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetIncomeCompleteMetadata | null;
	attributes?: PlaidCraReportGetIncomeCompleteAttributes | null;
	/** The Items, and their accounts, used to generate this product. Always empty when `scope` is `PLAID_NETWORK`, or if this product failed to generate. */
	items?: Array<PlaidCraReportGetIncomeCompleteItem> | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** An account used to generate `cra_income_insights`, with the consumer's dispute statements for it. */
export type PlaidCraReportGetIncomeInsightsAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. If this happens a new `account_id` will be assigned to the account. Like all Plaid identifiers, the `account_id` is case sensitive. */
	account_id?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	name?: string | null;
	/** The official name of the account as given by the financial institution. */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	/** The valid dispute statements previously submitted by the consumer for this account. */
	consumer_disputes?: Array<PlaidConsumerDispute> | null;
};

/** Income Insights attribute data returned by `/cra/report/get`. */
export type PlaidCraReportGetIncomeInsightsAttributes = {
	/** The income streams detected for the user. */
	income_streams?: Array<PlaidCraReportGetIncomeInsightsStream> | null;
	user_summary?: PlaidCraIncomeInsightsUserSummary | null;
} | null;

/** An Item used to generate `cra_income_insights`, with the consumer's dispute statements on each account. */
export type PlaidCraReportGetIncomeInsightsItem = {
	/** The ID of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	item_id?: PlaidItemId | null;
	/** The time when this Item's data was last retrieved from the financial institution prior to report generation. */
	last_updated_time?: string | null;
	/** The accounts on the Item used to generate the product. */
	accounts?: Array<PlaidCraReportGetIncomeInsightsAccount> | null;
};

/** Income Insights report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetIncomeInsightsMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of accounts carrying Plaid's primary account indicator, based on a report-level view of the user's transaction history. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** Income Insights data returned by `/cra/report/get`. */
export type PlaidCraReportGetIncomeInsightsResponseProduct = {
	/** The Income Insights product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetIncomeInsightsMetadata | null;
	attributes?: PlaidCraReportGetIncomeInsightsAttributes | null;
	/** The Items, and their accounts, used to generate this product. Always empty when `scope` is `PLAID_NETWORK`, or if this product failed to generate. */
	items?: Array<PlaidCraReportGetIncomeInsightsItem> | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** An income stream detected for the user. */
export type PlaidCraReportGetIncomeInsightsStream = {
	/** A unique identifier for an income stream. If the report is regenerated and a new `report_id` is created, the new report will have a new set of `income_stream_id`s. */
	income_stream_id?: string | null;
	/** Minimum of all dates within the specific income stream. The date will be returned in an ISO 8601 format (YYYY-MM-DD). May be `null` if the producer could not compute a date range. */
	start_date?: string | null;
	/** Maximum of all dates within the specific income stream. The date will be returned in an ISO 8601 format (YYYY-MM-DD). May be `null` if the producer could not compute a date range. */
	end_date?: string | null;
	/** The most common name or original description for the underlying income transactions. Only populated when `scope` is `CLIENT_USER`; `null` for any other scope. */
	description?: string | null;
	insights?: PlaidCraIncomeStreamInsights | null;
	income_metrics?: PlaidCraIncomeMetrics | null;
	/** The transactions data for the income stream ordered by ascending date. Only populated when `scope` is `CLIENT_USER`; empty for any other scope. */
	transactions?: Array<PlaidCraIncomeTransaction> | null;
};

/** An account used to generate `cra_lend_score_complete`, with its owners, identity match scores, and primary account prediction. */
export type PlaidCraReportGetLendScoreCompleteAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. If this happens a new `account_id` will be assigned to the account. Like all Plaid identifiers, the `account_id` is case sensitive. */
	account_id?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	name?: string | null;
	/** The official name of the account as given by the financial institution. */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	primary_account?: PlaidCraReportGetAccountPrimaryAccount | null;
	identity_match?: PlaidCraReportGetAccountIdentityMatch | null;
	/** Data returned by the financial institution about the account owner or owners. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. Empty if no owners are found, or if data is not supported by the product and/or scope. */
	owners?: Array<PlaidOwner> | null;
};

/** LendScore Complete attribute data returned by `/cra/report/get`. */
export type PlaidCraReportGetLendScoreCompleteAttributes = {
	/** The results for the requested LendScore variants. If a variant fails due to a client error, its `score` is `null` and its `error_code` is populated. */
	lend_scores?: Array<PlaidCraReportGetLendScoreVariantScore> | null;
	cashflow_insights?: PlaidCraReportGetCashflowInsightsAttributes | null;
	network_insights?: PlaidCraReportGetNetworkInsightsAttributes | null;
} | null;

/** An Item used to generate `cra_lend_score_complete`, with each account's owners, identity match scores, and primary account prediction. */
export type PlaidCraReportGetLendScoreCompleteItem = {
	/** The ID of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	item_id?: PlaidItemId | null;
	/** The time when this Item's data was last retrieved from the financial institution prior to report generation. */
	last_updated_time?: string | null;
	/** The accounts on the Item used to generate the product. */
	accounts?: Array<PlaidCraReportGetLendScoreCompleteAccount> | null;
};

/** LendScore Complete report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetLendScoreCompleteMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of accounts carrying Plaid's primary account indicator, based on a report-level view of the user's transaction history. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts the report was generated from. May be `null` if the producer could not compute a transaction range. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts the report was generated from. May be `null` if the producer could not compute a transaction range. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** LendScore Complete data returned by `/cra/report/get`. */
export type PlaidCraReportGetLendScoreCompleteResponseProduct = {
	/** The LendScore Complete product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetLendScoreCompleteMetadata | null;
	attributes?: PlaidCraReportGetLendScoreCompleteAttributes | null;
	/** The Items, and their accounts, used to generate this product. Always empty when `scope` is `PLAID_NETWORK`, or if this product failed to generate. */
	items?: Array<PlaidCraReportGetLendScoreCompleteItem> | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** LendScore report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetLendScoreMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of accounts carrying Plaid's primary account indicator, based on a report-level view of the user's transaction history. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** LendScore data returned by `/cra/report/get`. */
export type PlaidCraReportGetLendScoreResponseProduct = {
	/** The LendScore product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetLendScoreMetadata | null;
	/** The results for the requested LendScore variants. If a variant fails due to a client error, its `score` is `null` and its `error_code` is populated. */
	scores?: Array<PlaidCraReportGetLendScoreVariantScore> | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** An individual LendScore variant result returned by `/cra/report/get`. */
export type PlaidCraReportGetLendScoreVariantScore = {
	variant?: PlaidCraLendScoreVariant | null;
	/** The score returned by the LendScore model for this variant. */
	score?: number | null;
	/** The reasons for an individual having risk according to this LendScore variant. For a full list of possible reason codes and a mapping of reason codes to human-readable reasons, contact your Plaid account manager. Empty if the variant could not be computed. */
	reason_codes?: Array<string> | null;
	/** The error code explaining why this LendScore variant could not be computed. `null` on success. Possible values: `INSUFFICIENT_TRANSACTION_HISTORY_30D`: User must have at least 30 days of transaction history `INSUFFICIENT_TRANSACTIONS_30D`: User must have at least 1 transaction in the past 30… */
	error_code?: string | null;
};

/** A map of Network Insights attributes, where the key is a string and the value is a float, int, or boolean. The specific list of attributes depends on the version requested. For a full list, contact your account manager. May be `null` if attributes were not available. */
export type PlaidCraReportGetNetworkInsightsAttributes = Record<
	string,
	PlaidJsonValue
> | null;

/** Network Insights report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetNetworkInsightsMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of accounts carrying Plaid's primary account indicator, based on a report-level view of the user's transaction history. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts the report was generated from. `null` if none of those accounts have posted transactions. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** Network Insights data returned by `/cra/report/get`. */
export type PlaidCraReportGetNetworkInsightsResponseProduct = {
	/** The Network Insights product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetNetworkInsightsMetadata | null;
	attributes?: PlaidCraReportGetNetworkInsightsAttributes | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** The Prism Data scores and insights for the user. Each field is present only when the corresponding version was requested. */
export type PlaidCraReportGetPrism = {
	insights?: PlaidCraReportGetPrismInsights | null;
	cashscore?: PlaidCraReportGetPrismCashScore | null;
	detect?: PlaidCraReportGetPrismDetect | null;
	extend?: PlaidCraReportGetPrismExtend | null;
	status?: PlaidCraReportGetPrismStatus | null;
};

/** An account used to generate `cra_prism`. */
export type PlaidCraReportGetPrismAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. If this happens a new `account_id` will be assigned to the account. Like all Plaid identifiers, the `account_id` is case sensitive. */
	account_id?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	name?: string | null;
	/** The official name of the account as given by the financial institution. */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
};

/** The data from the CashScore® product returned by Prism Data. */
export type PlaidCraReportGetPrismCashScore = {
	/** The version of Prism Data's cash score model used. */
	model_version?: string | null;
	/** The score returned by Prism Data. Ranges from 1-999, with higher score indicating lower risk. */
	score?: number | null;
	/** The reasons for an individual having risk according to the cash score. */
	reason_codes?: Array<string> | null;
	metadata?: PlaidPrismCashScoreMetadata | null;
	error_reason?: PlaidPrismErrorReason | null;
} | null;

/** The data from the CashScore® Detect product returned by Prism Data. */
export type PlaidCraReportGetPrismDetect = {
	/** The version of Prism Data's CashScore® Detect model used. */
	model_version?: string | null;
	/** The score returned by Prism Data. Ranges from 1-999, with higher score indicating lower risk. */
	score?: number | null;
	/** The reasons for an individual having risk according to the CashScore® Detect score. */
	reason_codes?: Array<string> | null;
	metadata?: PlaidPrismCashScoreMetadata | null;
	error_reason?: PlaidPrismErrorReason | null;
} | null;

/** The data from the CashScore® Extend product returned by Prism Data. */
export type PlaidCraReportGetPrismExtend = {
	/** The version of Prism Data's CashScore® Extend model used. */
	model_version?: string | null;
	/** The score returned by Prism Data. Ranges from 1-999, with higher score indicating lower risk. */
	score?: number | null;
	/** The reasons for an individual having risk according to the CashScore® Extend score. */
	reason_codes?: Array<string> | null;
	metadata?: PlaidPrismCashScoreMetadata | null;
	error_reason?: PlaidPrismErrorReason | null;
} | null;

/** The data from the Insights product returned by Prism Data. */
export type PlaidCraReportGetPrismInsights = {
	/** The version of Prism Data's insights model used. */
	model_version?: string | null;
	result?: PlaidPrismInsightsResult | null;
	error_reason?: PlaidPrismErrorReason | null;
} | null;

/** An Item used to generate `cra_prism`. */
export type PlaidCraReportGetPrismItem = {
	/** The ID of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	item_id?: PlaidItemId | null;
	/** The time when this Item's data was last retrieved from the financial institution prior to report generation. */
	last_updated_time?: string | null;
	/** The accounts on the Item used to generate the product. */
	accounts?: Array<PlaidCraReportGetPrismAccount> | null;
};

/** Prism report metadata returned by `/cra/report/get`. */
export type PlaidCraReportGetPrismMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of accounts carrying Plaid's primary account indicator. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts the report was generated from. May be `null` if the producer could not compute a transaction range. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts the report was generated from. May be `null` if the producer could not compute a transaction range. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** Prism data returned by `/cra/report/get`. */
export type PlaidCraReportGetPrismResponseProduct = {
	/** The Prism product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetPrismMetadata | null;
	prism?: PlaidCraReportGetPrism | null;
	/** The Items, and their accounts, used to generate this product. Empty if this product failed to generate. */
	items?: Array<PlaidCraReportGetPrismItem> | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** Whether every requested Prism product was generated. `PARTIAL_SUCCESS` means at least one succeeded and at least one did not; the ones that did not carry their own `error_reason`. */
export type PlaidCraReportGetPrismStatus = string;

/** A map of product attributes, where the key is a string and the value can be any JSON value. The specific list of attributes depends on the product and version. For a full list, see the data dictionary. May be `null` if attributes were not available. */
export type PlaidCraReportGetProductAttributes = Record<
	string,
	PlaidJsonValue
> | null;

/** Fields common to every /cra/report/get product's metadata. */
export type PlaidCraReportGetProductBaseMetadata = {
	/** The time the report was generated. May be `null` if unavailable. */
	generated_time?: string | null;
	/** The number of Items used to generate the report. */
	item_count?: number | null;
	/** The number of accounts used to generate the report. */
	account_count?: number | null;
	/** The institution IDs of the Items used to generate the report. */
	institution_ids?: Array<string> | null;
} | null;

/** A map of product report metadata, where the key is a string and the value varies by product. For a full list of metadata fields per product, see the data dictionary. May be `null` if metadata was not available. */
export type PlaidCraReportGetProductMetadata = Record<
	string,
	PlaidJsonValue
> | null;

/** Qualify data returned by `/cra/report/get`. */
export type PlaidCraReportGetQualifyResponseProduct = {
	/** The Qualify product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetProductMetadata | null;
	attributes?: PlaidCraReportGetProductAttributes | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** The Consumer Report returned by `/cra/report/get`. */
export type PlaidCraReportGetReport = {
	report_id?: (PlaidCraReportId & PlaidJsonValue) | null;
	/** Client-generated identifier, which can be used by lenders to track loan applications. */
	client_report_id?: string | null;
	/** The date and time the report was retrieved. */
	retrieved_time?: string | null;
	scope?: PlaidCraReportScope | null;
	decision_stage?: PlaidCraReportDecisionStage | null;
	consumer_report_permissible_purpose?:
		| (PlaidConsumerReportPermissiblePurpose & PlaidJsonValue)
		| null;
	/** Per-product report data. Each entry corresponds to one requested product. */
	products?: Array<PlaidCraReportGetResponseProduct> | null;
};

/** CraReportGetResponse defines the response schema for `/cra/report/get`. */
export type PlaidCraReportGetResponse = {
	report?: PlaidCraReportGetReport | null;
	request_id?: PlaidRequestID | null;
	user_id?: PlaidNewUserID | null;
	/** The unique ID representing the end user that you supplied as `client_user_id` when creating the user via `/user/create`. `null` if the user has no `client_user_id` on record. */
	client_user_id?: string | null;
	/** User or report-level errors that affected the overall report but do not map to a specific product failure. */
	warnings?: Array<PlaidCheckReportWarning> | null;
};

/** Per-product report data, selected by the `product` discriminator. */
export type PlaidCraReportGetResponseProduct =
	| PlaidCraReportGetQualifyResponseProduct
	| PlaidCraReportGetIncomeInsightsResponseProduct
	| PlaidCraReportGetHomeLendingResponseProduct
	| PlaidCraReportGetHomeLendingVoaResponseProduct
	| PlaidCraReportGetCashflowInsightsResponseProduct
	| PlaidCraReportGetNetworkInsightsResponseProduct
	| PlaidCraReportGetLendScoreResponseProduct
	| PlaidCraReportGetBaseReportResponseProduct
	| PlaidCraReportGetLendScoreCompleteResponseProduct
	| PlaidCraReportGetIncomeCompleteResponseProduct
	| PlaidCraReportGetPrismResponseProduct
	| PlaidCraReportGetUltraFicoResponseProduct;

/** The UltraFICO scores generated for the user. `null` when the product failed to generate. */
export type PlaidCraReportGetUltraFico = {
	/** Client-generated identifier for the application across FICO systems. */
	lender_application_id?: string | null;
	/** The UltraFICO scoring results, one per requested score. */
	ultrafico_score_results?: Array<PlaidCraReportGetUltraFicoScoreResult> | null;
	report_characteristics?: PlaidCraReportGetUltraFicoReportCharacteristics | null;
} | null;

/** A checking, savings, or money market account used to generate `cra_ultrafico`, with its owners, identity match scores, and primary account prediction. */
export type PlaidCraReportGetUltraFicoAccount = {
	/** Plaid's unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. If this happens a new `account_id` will be assigned to the account. Like all Plaid identifiers, the `account_id` is case sensitive. */
	account_id?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	name?: string | null;
	/** The official name of the account as given by the financial institution. */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	type?: PlaidAccountType | null;
	subtype?: PlaidAccountSubtype | null;
	primary_account?: PlaidCraReportGetAccountPrimaryAccount | null;
	identity_match?: PlaidCraReportGetAccountIdentityMatch | null;
	/** Data returned by the financial institution about the account owner or owners. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. Empty if no owners are found. */
	owners?: Array<PlaidOwner> | null;
};

/** An Item used to generate `cra_ultrafico`, with each eligible account's owners, identity match scores, and primary account prediction. */
export type PlaidCraReportGetUltraFicoItem = {
	/** The ID of the financial institution associated with the Item. */
	institution_id?: string | null;
	/** The full financial institution name associated with the Item. */
	institution_name?: string | null;
	item_id?: PlaidItemId | null;
	/** The time when this Item's data was last retrieved from the financial institution prior to report generation. */
	last_updated_time?: string | null;
	/** The checking, savings, and money market accounts on the Item used to generate UltraFICO. */
	accounts?: Array<PlaidCraReportGetUltraFicoAccount> | null;
};

/** UltraFICO report metadata returned by `/cra/report/get`. `null` when the product failed to generate. */
export type PlaidCraReportGetUltraFicoMetadata =
	| (PlaidCraReportGetProductBaseMetadata & {
			/** The number of accounts carrying Plaid's primary account indicator. */
			primary_account_count?: number | null;
			/** The number of depository accounts used to generate the report. */
			depository_account_type_count?: number | null;
			/** The number of credit accounts used to generate the report. */
			credit_account_type_count?: number | null;
			/** The number of investment accounts used to generate the report. */
			investment_account_type_count?: number | null;
			/** The number of accounts that are neither depository, credit, nor investment. */
			other_account_type_count?: number | null;
			/** The number of accounts with multiple owners. */
			multiple_owner_account_count?: number | null;
			/** The earliest transaction date across the accounts used to generate the report. `null` if none have posted transactions. */
			oldest_transaction_date?: string | null;
			/** The latest transaction date across the accounts used to generate the report. `null` if none have posted transactions. */
			most_recent_transaction_date?: string | null;
	  })
	| null;

/** Characteristics of the banking data used to generate the UltraFICO scores. */
export type PlaidCraReportGetUltraFicoReportCharacteristics = {
	/** The number of checking, savings, and money market accounts included in the report. */
	num_accounts?: number | null;
	/** Average daily balance over the past 1 month. */
	avg_daily_balance_over_1_month?: number | null;
	/** Average daily balance over the past 3 months. */
	avg_daily_balance_over_3_months?: number | null;
	/** Average daily balance over the past 6 months. */
	avg_daily_balance_over_6_months?: number | null;
	/** Average daily balance over the past 12 months. */
	avg_daily_balance_over_12_months?: number | null;
	/** Number of days since the earliest transaction in the report. */
	days_since_earliest_tx?: number | null;
	/** Number of days since the most recent day with a negative ending balance. */
	days_since_most_recent_negative_ending_balance?: number | null;
	/** Number of days since the most recent insufficient funds fee debit transaction. */
	days_since_most_recent_insufficient_funds_fee_debit_tx?: number | null;
	/** Total number of days with a negative balance over the past 1 month. */
	tot_number_days_with_negative_balance_over_1_month?: number | null;
	/** Total number of days with a negative balance over the past 3 months. */
	tot_number_days_with_negative_balance_over_3_months?: number | null;
	/** Total number of days with a negative balance over the past 6 months. */
	tot_number_days_with_negative_balance_over_6_months?: number | null;
	/** Total number of days with a negative balance over the past 12 months. */
	tot_number_days_with_negative_balance_over_12_months?: number | null;
	/** Number of days since the most recent transaction. */
	days_since_most_recent_tx?: number | null;
	/** Number of days with at least one transaction over the past 1 month. */
	days_with_tx_over_1_month?: number | null;
	/** Number of days with at least one transaction over the past 3 months. */
	days_with_tx_over_3_months?: number | null;
	/** Number of days with at least one transaction over the past 6 months. */
	days_with_tx_over_6_months?: number | null;
	/** Number of days with at least one transaction over the past 12 months. */
	days_with_tx_over_12_months?: number | null;
	/** Sum of current balances across all accounts in the report. */
	tot_current_balances?: number | null;
	/** Number of checking accounts included in the report. */
	num_checking_accounts?: number | null;
	/** Number of money market accounts included in the report. */
	num_money_market_accounts?: number | null;
	/** Number of savings accounts included in the report. */
	num_savings_accounts?: number | null;
} | null;

/** UltraFICO data returned by `/cra/report/get`. */
export type PlaidCraReportGetUltraFicoResponseProduct = {
	/** The UltraFICO product. */
	product?: string | null;
	version?: PlaidCraProductVersion | null;
	metadata?: PlaidCraReportGetUltraFicoMetadata | null;
	ultrafico?: PlaidCraReportGetUltraFico | null;
	/** The Items and eligible checking, savings, and money market accounts used to generate this product. Empty if the product failed to generate. */
	items?: Array<PlaidCraReportGetUltraFicoItem> | null;
	/** Product-level errors. Non-empty when this product failed to generate; empty on success. */
	errors?: Array<PlaidPlaidError> | null;
};

/** A calculated UltraFICO score. `null` when the individual scoring request did not produce a score. */
export type PlaidCraReportGetUltraFicoScore = {
	ultrafico_score_version?: PlaidCraUltraFicoScoreVersion | null;
	/** The numeric UltraFICO score. */
	score?: number | null;
	/** Reasons the score moved downward, in priority order. */
	negative_reason_codes?: Array<string> | null;
	/** Reasons the score moved upward, in priority order. */
	positive_reason_codes?: Array<string> | null;
	/** Whether inquiries adversely affected the score but were not represented in the reason codes. Sometimes referred to as the FACTA Flag. */
	did_inquiries_adversely_affect_score?: boolean | null;
} | null;

/** The result of one UltraFICO scoring request. */
export type PlaidCraReportGetUltraFicoScoreResult = {
	/** The client-generated identifier supplied with the scoring request. `null` if none was supplied. */
	request_correlation_id?: string | null;
	/** The FICO-provided identifier for the scoring request. */
	fico_scoring_request_id?: string | null;
	ultrafico_score?: PlaidCraReportGetUltraFicoScore | null;
	/** Why the UltraFICO score could not be computed. `null` when a score was produced. */
	error_reason?: string | null;
	/** FICO exclusion code indicating why the score could not be computed from the consumer's data. `null` when unset and `"0"` when a score was produced. */
	exclusion_code?: string | null;
};

/** A unique ID identifying a Consumer Report. Like all Plaid identifiers, this ID is case sensitive. */
export type PlaidCraReportId = string;

/** Determines whose items are used. `PLAID_NETWORK` (default) uses the Plaid Network view of the user's profile. `CLIENT_USER` uses only the items linked by this client. */
export type PlaidCraReportScope = string;

/** A single CRA servicing subscription. */
export type PlaidCraServicingSubscription = {
	subscription_id?: PlaidCraSubscriptionID | null;
	user_id?: PlaidNewUserID | null;
	scope?: PlaidCraReportScope | null;
	cadence?: PlaidCraSubscriptionCadence | null;
	/** The webhook URL Plaid sends report-update notifications to for this subscription, or null if none is set. */
	webhook?: string | null;
	/** The products this subscription covers, each with the options it is configured with. */
	products?: Array<PlaidCraSubscriptionProductConfig> | null;
};

/** CraServicingSubscriptionCreateResponse defines the response schema for `/cra/servicing/subscription/create`. */
export type PlaidCraServicingSubscriptionCreateResponse = {
	subscription_id?: PlaidCraSubscriptionID | null;
	request_id?: PlaidRequestID | null;
};

/** CraServicingSubscriptionDeleteResponse defines the response schema for `/cra/servicing/subscription/delete`. */
export type PlaidCraServicingSubscriptionDeleteResponse = {
	subscription_id?: PlaidCraSubscriptionID | null;
	request_id?: PlaidRequestID | null;
};

/** CraServicingSubscriptionGetResponse defines the response schema for `/cra/servicing/subscription/get`. */
export type PlaidCraServicingSubscriptionGetResponse = {
	subscription?: PlaidCraServicingSubscription | null;
	request_id?: PlaidRequestID | null;
};

/** CraServicingSubscriptionListResponse defines the response schema for `/cra/servicing/subscription/list`. */
export type PlaidCraServicingSubscriptionListResponse = {
	/** All CRA servicing subscriptions for the user, across scopes. */
	subscriptions?: Array<PlaidCraServicingSubscription> | null;
	request_id?: PlaidRequestID | null;
};

/** CraServicingSubscriptionUpdateResponse defines the response schema for `/cra/servicing/subscription/update`. */
export type PlaidCraServicingSubscriptionUpdateResponse = {
	subscription_id?: PlaidCraSubscriptionID | null;
	request_id?: PlaidRequestID | null;
};

/** The cadence at which products are generated and webhooks are fired. Required when `scope` is `CLIENT_USER`; must be null or omitted when `scope` is `PLAID_NETWORK`. If the Qualify product is requested, cadence must be null or omitted, because Qualify's generation cadence is controlled by Plaid. */
export type PlaidCraSubscriptionCadence = string | null;

/** A CRA servicing subscription identifier, in the format `cra-sub-<environment>-<uuid>`. */
export type PlaidCraSubscriptionID = string;

/** A product and its configuration, for use with CRA servicing subscription endpoints. */
export type PlaidCraSubscriptionProductConfig =
	| PlaidCraQualifyProductConfig
	| PlaidCraBaseReportProductConfig
	| PlaidCraIncomeInsightsProductConfig;

/** The version of the UltraFICO score. */
export type PlaidCraUltraFicoScoreVersion = string;

/** An object representing an end user's 1099 tax form */
export type PlaidCredit1099 = {
	/** An identifier of the document referenced by the document metadata. */
	document_id?: string | null;
	document_metadata?: PlaidCreditDocumentMetadata | null;
	form_1099_type?: PlaidForm1099Type | null;
	recipient?: PlaidCredit1099Recipient | null;
	payer?: PlaidCredit1099Payer | null;
	filer?: PlaidCredit1099Filer | null;
	/** Tax year of the tax form. */
	tax_year?: string | null;
	/** Amount in rent by payer. */
	rents?: number | null;
	/** Amount in royalties by payer. */
	royalties?: number | null;
	/** Amount in other income by payer. */
	other_income?: number | null;
	/** Amount of federal income tax withheld from payer. */
	federal_income_tax_withheld?: number | null;
	/** Amount of fishing boat proceeds from payer. */
	fishing_boat_proceeds?: number | null;
	/** Amount of medical and healthcare payments from payer. */
	medical_and_healthcare_payments?: number | null;
	/** Amount of nonemployee compensation from payer. */
	nonemployee_compensation?: number | null;
	/** Amount of substitute payments made by payer. */
	substitute_payments_in_lieu_of_dividends_or_interest?: number | null;
	/** Whether or not payer made direct sales over $5000 of consumer products. */
	payer_made_direct_sales_of_5000_or_more_of_consumer_products_to_buyer?:
		| string
		| null;
	/** Amount of crop insurance proceeds. */
	crop_insurance_proceeds?: number | null;
	/** Amount of golden parachute payments made by payer. */
	excess_golden_parachute_payments?: number | null;
	/** Amount of gross proceeds paid to an attorney by payer. */
	gross_proceeds_paid_to_an_attorney?: number | null;
	/** Amount of 409A deferrals earned by payer. */
	section_409a_deferrals?: number | null;
	/** Amount of 409A income earned by payer. */
	section_409a_income?: number | null;
	/** Amount of state tax withheld of payer for primary state. */
	state_tax_withheld?: number | null;
	/** Amount of state tax withheld of payer for secondary state. */
	state_tax_withheld_lower?: number | null;
	/** Primary state ID. */
	payer_state_number?: string | null;
	/** Secondary state ID. */
	payer_state_number_lower?: string | null;
	/** State income reported for primary state. */
	state_income?: number | null;
	/** State income reported for secondary state. */
	state_income_lower?: number | null;
	/** One of the values will be provided Payment card Third party network */
	transactions_reported?: string | null;
	/** Name of the PSE (Payment Settlement Entity). */
	pse_name?: string | null;
	/** Formatted (XXX) XXX-XXXX. Phone number of the PSE (Payment Settlement Entity). */
	pse_telephone_number?: string | null;
	/** Gross amount reported. */
	gross_amount?: number | null;
	/** Amount in card not present transactions. */
	card_not_present_transaction?: number | null;
	/** Merchant category of filer. */
	merchant_category_code?: string | null;
	/** Number of payment transactions made. */
	number_of_payment_transactions?: string | null;
	/** Amount reported for January. */
	january_amount?: number | null;
	/** Amount reported for February. */
	february_amount?: number | null;
	/** Amount reported for March. */
	march_amount?: number | null;
	/** Amount reported for April. */
	april_amount?: number | null;
	/** Amount reported for May. */
	may_amount?: number | null;
	/** Amount reported for June. */
	june_amount?: number | null;
	/** Amount reported for July. */
	july_amount?: number | null;
	/** Amount reported for August. */
	august_amount?: number | null;
	/** Amount reported for September. */
	september_amount?: number | null;
	/** Amount reported for October. */
	october_amount?: number | null;
	/** Amount reported for November. */
	november_amount?: number | null;
	/** Amount reported for December. */
	december_amount?: number | null;
	/** Primary state of business. */
	primary_state?: string | null;
	/** Secondary state of business. */
	secondary_state?: string | null;
	/** Primary state ID. */
	primary_state_id?: string | null;
	/** Secondary state ID. */
	secondary_state_id?: string | null;
	/** State income tax reported for primary state. */
	primary_state_income_tax?: number | null;
	/** State income tax reported for secondary state. */
	secondary_state_income_tax?: number | null;
};

/** An object representing a filer used by 1099-K tax documents. */
export type PlaidCredit1099Filer = {
	address?: PlaidCreditPayStubAddress | null;
	/** Name of filer. */
	name?: string | null;
	/** Tax identification number of filer. */
	tin?: string | null;
	/** One of the following values will be provided: Payment Settlement Entity (PSE), Electronic Payment Facilitator (EPF), Other Third Party */
	type?: string | null;
};

/** An object representing a payer used by 1099-MISC tax documents. */
export type PlaidCredit1099Payer = {
	address?: PlaidCreditPayStubAddress | null;
	/** Name of payer. */
	name?: string | null;
	/** Tax identification number of payer. */
	tin?: string | null;
	/** Telephone number of payer. */
	telephone_number?: string | null;
};

/** An object representing a recipient used in both 1099-K and 1099-MISC tax documents. */
export type PlaidCredit1099Recipient = {
	address?: PlaidCreditPayStubAddress | null;
	/** Name of recipient. */
	name?: string | null;
	/** Tax identification number of recipient. */
	tin?: string | null;
	/** Account number of recipient. */
	account_number?: string | null;
	/** Checked if FATCA is a filing requirement. */
	facta_filing_requirement?: string | null;
	/** Checked if 2nd TIN exists. */
	second_tin_exists?: string | null;
};

/** Valid account subtypes for credit accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-credit). */
export type PlaidCreditAccountSubtype = string;

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidCreditAccountSubtypes = Array<PlaidCreditAccountSubtype>;

/** This contains an amount, denominated in the currency specified by either `iso_currency_code` or `unofficial_currency_code` */
export type PlaidCreditAmountWithCurrency = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
};

/** The report of the Bank Income data for an end user. */
export type PlaidCreditBankIncome = {
	/** The unique identifier associated with the Bank Income Report. */
	bank_income_id?: string | null;
	/** The time when the report was generated. */
	generated_time?: string | null;
	/** The number of days requested by the customer for the report. */
	days_requested?: number | null;
	/** The list of Items in the report along with the associated metadata about the Item. */
	items?: Array<PlaidCreditBankIncomeItem> | null;
	bank_income_summary?: PlaidCreditBankIncomeSummary | null;
	/** If data from the report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete. */
	warnings?: Array<PlaidCreditBankIncomeWarning> | null;
};

/** The Item's bank accounts that have the selected data. */
export type PlaidCreditBankIncomeAccount = {
	/** Plaid's unique identifier for the account. */
	account_id?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	/** The name of the bank account. */
	name?: string | null;
	/** The official name of the bank account. */
	official_name?: string | null;
	subtype?: PlaidDepositoryAccountSubtype | null;
	type?: PlaidCreditBankIncomeAccountType | null;
	/** Data returned by the financial institution about the account owner or owners. Identity information is optional, so field may return an empty array. */
	owners?: Array<PlaidOwner> | null;
};

/** The account type. This will always be `depository`. */
export type PlaidCreditBankIncomeAccountType = string;

/** The income category. `BANK_INTEREST`: Interest earned from a bank account. `BENEFIT_OTHER`: Government benefits other than retirement, unemployment, child support, or disability. Currently used only in the UK, to represent benefits such as Cost of Living Payments. `CASH`: Deprecated and used… */
export type PlaidCreditBankIncomeCategory = string;

/** An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items. */
export type PlaidCreditBankIncomeCause = {
	error_type?: PlaidCreditBankIncomeErrorType | null;
	/** We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. Error fields will… */
	error_code?: string | null;
	/** A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use. */
	error_message?: string | null;
	/** A user-friendly representation of the error code. null if the error is not related to user action. This may change over time and is not safe for programmatic use. */
	display_message?: string | null;
	/** The `item_id` of the Item associated with this warning. */
	item_id?: string | null;
};

/** A broad categorization of the error. Safe for programmatic use. */
export type PlaidCreditBankIncomeErrorType = string;

/** CreditBankIncomeGetResponse defines the response schema for `/credit/bank_income/get` */
export type PlaidCreditBankIncomeGetResponse = {
	bank_income?: Array<PlaidCreditBankIncome> | null;
	request_id?: PlaidRequestID | null;
};

/** The end user's monthly summary for the income source(s). */
export type PlaidCreditBankIncomeHistoricalSummary = {
	/** Total amount of earnings for the income source(s) of the user for the month in the summary. This may return an incorrect value if the summary includes income sources in multiple currencies. Please use… */
	total_amount?: number | null;
	/** The ISO 4217 currency code of the amount or balance. Please use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. Please use… */
	unofficial_currency_code?: string | null;
	/** Total amount of earnings for the income source(s) of the user for the month in the summary. This can contain multiple amounts, with each amount denominated in one unique currency. */
	total_amounts?: Array<PlaidCreditAmountWithCurrency> | null;
	/** The start date of the period covered in this monthly summary. This date will be the first day of the month, unless the month being covered is a partial month because it is the first month included in the summary and the date range being requested does not begin with the first day of the month.… */
	start_date?: string | null;
	/** The end date of the period included in this monthly summary. This date will be the last day of the month, unless the month being covered is a partial month because it is the last month included in the summary and the date range being requested does not end with the last day of the month. The… */
	end_date?: string | null;
	transactions?: Array<PlaidCreditBankIncomeTransaction> | null;
};

/** The details and metadata for an end user's Item. */
export type PlaidCreditBankIncomeItem = {
	/** The Item's accounts that have Bank Income data. */
	bank_income_accounts?: Array<PlaidCreditBankIncomeAccount> | null;
	/** The income sources for this Item. Each entry in the array is a single income source. */
	bank_income_sources?: Array<PlaidCreditBankIncomeSource> | null;
	/** The time when this Item's data was last retrieved from the financial institution. */
	last_updated_time?: string | null;
	/** The unique identifier of the institution associated with the Item. */
	institution_id?: string | null;
	/** The name of the institution associated with the Item. */
	institution_name?: string | null;
	/** The unique identifier for the Item. */
	item_id?: string | null;
};

/** The income pay frequency. */
export type PlaidCreditBankIncomePayFrequency = string;

/** Detailed information for the income source. */
export type PlaidCreditBankIncomeSource = {
	/** A unique identifier for an income source. */
	income_source_id?: string | null;
	/** The most common name or original description for the underlying income transactions. */
	income_description?: string | null;
	income_category?: PlaidCreditBankIncomeCategory | null;
	/** Plaid's unique identifier for the account. */
	account_id?: string | null;
	/** Minimum of all dates within the specific income sources in the user's bank account for days requested by the client. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** Maximum of all dates within the specific income sources in the user's bank account for days requested by the client. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	pay_frequency?: PlaidCreditBankIncomePayFrequency | null;
	/** Total amount of earnings in the user's bank account for the specific income source for days requested by the client. */
	total_amount?: number | null;
	/** Number of transactions for the income source within the start and end date. */
	transaction_count?: number | null;
	historical_summary?: Array<PlaidCreditBankIncomeHistoricalSummary> | null;
};

/** Summary for bank income across all income sources and items (max history of 730 days). */
export type PlaidCreditBankIncomeSummary = {
	/** Total amount of earnings across all the income sources in the end user's Items for the days requested by the client. This may return an incorrect value if the summary includes income sources in multiple currencies. Please use… */
	total_amount?: number | null;
	/** The ISO 4217 currency code of the amount or balance. Please use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. Please use… */
	unofficial_currency_code?: string | null;
	/** Total amount of earnings across all the income sources in the end user's Items for the days requested by the client. This can contain multiple amounts, with each amount denominated in one unique currency. */
	total_amounts?: Array<PlaidCreditAmountWithCurrency> | null;
	/** The earliest date within the days requested in which all income sources identified by Plaid appear in a user's account. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The latest date in which all income sources identified by Plaid appear in the user's account. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	/** Number of income sources per end user. */
	income_sources_count?: number | null;
	/** Number of income categories per end user. */
	income_categories_count?: number | null;
	/** Number of income transactions per end user. */
	income_transactions_count?: number | null;
	historical_summary?: Array<PlaidCreditBankIncomeHistoricalSummary> | null;
};

/** The transactions data for the end user's income source(s). */
export type PlaidCreditBankIncomeTransaction = {
	/** The settled value of the transaction, denominated in the transaction's currency as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, credit card purchases are positive; credit card… */
	amount?: number | null;
	/** For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an ISO 8601 format (YYYY-MM-DD). */
	date?: string | null;
	/** The merchant name or transaction description. */
	name?: string | null;
	/** The string returned by the financial institution to describe the transaction. */
	original_description?: string | null;
	/** When true, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled. */
	pending?: boolean | null;
	/** The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive. */
	transaction_id?: string | null;
	/** The check number of the transaction. This field is only populated for check transactions. */
	check_number?: string | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
};

/** The warning associated with the data that was unavailable for the Bank Income Report. */
export type PlaidCreditBankIncomeWarning = {
	warning_type?: PlaidCreditBankIncomeWarningType | null;
	warning_code?: PlaidCreditBankIncomeWarningCode | null;
	cause?: PlaidCreditBankIncomeCause | null;
};

/** The warning code identifies a specific kind of warning. `IDENTITY_UNAVAILABLE`: Unable to extract identity for the Item `TRANSACTIONS_UNAVAILABLE`: Unable to extract transactions for the Item `ITEM_UNAPPROVED`: User exited flow before giving permission to share data for the Item… */
export type PlaidCreditBankIncomeWarningCode = string;

/** The warning type which will always be `BANK_INCOME_WARNING`. */
export type PlaidCreditBankIncomeWarningType = string;

/** An object containing data about the owner of the bank account for the uploaded bank statement. */
export type PlaidCreditBankStatementUploadAccountOwner = {
	/** The name of the account owner */
	name?: string | null;
	address?: PlaidCreditBankStatementUploadAccountOwnerAddress | null;
};

/** Address on the uploaded bank statement */
export type PlaidCreditBankStatementUploadAccountOwnerAddress = {
	/** The full city name. */
	city?: string | null;
	/** The ISO 3166-1 alpha-2 country code. */
	country?: string | null;
	/** The postal code of the address. */
	postal_code?: string | null;
	/** The region or state. Example: `"NC"` */
	region?: string | null;
	/** The full street address. */
	street?: string | null;
};

/** An object containing data about a user's bank account related to an uploaded bank statement. */
export type PlaidCreditBankStatementUploadBankAccount = {
	/** The name of the bank account */
	name?: string | null;
	/** The name of the bank institution. */
	bank_name?: string | null;
	/** The type of the bank account. */
	account_type?: string | null;
	/** The bank account number. */
	account_number?: string | null;
	owner?: PlaidCreditBankStatementUploadAccountOwner | null;
	/** An array of period objects, containing more data on the overall period of the statement. */
	periods?: Array<PlaidCreditBankStatementUploadBankAccountPeriod> | null;
	/** The unique id of the bank account */
	account_id?: string | null;
};

/** An object containing data on the overall period of the statement. */
export type PlaidCreditBankStatementUploadBankAccountPeriod = {
	/** The start date of the statement period in ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end date of the statement period in ISO 8601 format (YYYY-MM-DD). */
	end_date?: string | null;
	/** The starting balance of the bank account for the period. */
	starting_balance?: number | null;
	/** The ending balance of the bank account for the period. */
	ending_balance?: number | null;
};

/** An object containing information about the bank statement upload Item. */
export type PlaidCreditBankStatementUploadItem = {
	item_id?: PlaidItemId | null;
	bank_statements?: Array<PlaidCreditBankStatementUploadObject> | null;
	status?: PlaidPayrollItemStatus | null;
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the Item was updated. */
	updated_at?: string | null;
};

/** An object containing data that has been parsed from a user-uploaded bank statement. */
export type PlaidCreditBankStatementUploadObject = {
	/** An array of transactions appearing on the bank statement. */
	transactions?: Array<PlaidCreditBankStatementUploadTransaction> | null;
	document_metadata?: PlaidCreditDocumentMetadata | null;
	/** An identifier of the document referenced by the document metadata. */
	document_id?: string | null;
	/** An array of bank accounts associated with the uploaded bank statement. */
	bank_accounts?: Array<PlaidCreditBankStatementUploadBankAccount> | null;
};

/** An object containing data about a transaction appearing on a user-uploaded bank statement. */
export type PlaidCreditBankStatementUploadTransaction = {
	/** The value of the transaction. A negative amount indicates that money moved into the account (such as a paycheck being deposited). */
	amount?: number | null;
	/** The date of when the transaction was made, in ISO 8601 format (YYYY-MM-DD). */
	date?: string | null;
	/** The raw description of the transaction as it appears on the bank statement. */
	original_description?: string | null;
	/** The unique id of the bank account that this transaction occurs in */
	account_id?: string | null;
};

/** CreditBankStatementsUploadsGetResponse defines the response schema for `/credit/bank_statements/uploads/get` */
export type PlaidCreditBankStatementsUploadsGetResponse = {
	/** Array of bank statement upload items. */
	items?: Array<PlaidCreditBankStatementUploadItem> | null;
	request_id?: PlaidRequestID | null;
};

/** An object representing a credit card account. */
export type PlaidCreditCardLiability = {
	/** The ID of the account that this liability belongs to. */
	account_id?: string | null;
	/** The various interest rates that apply to the account. APR information is not provided by all card issuers; if APR data is not available, this array will be empty. */
	aprs?: Array<PlaidAPR> | null;
	/** true if a payment is currently overdue. Availability for this field is limited. */
	is_overdue?: boolean | null;
	/** The amount of the last payment. */
	last_payment_amount?: number | null;
	/** The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Availability for this field is limited. */
	last_payment_date?: string | null;
	/** The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	last_statement_issue_date?: string | null;
	/** The total amount owed as of the last statement issued */
	last_statement_balance?: number | null;
	/** The minimum payment due for the next billing cycle. */
	minimum_payment_amount?: number | null;
	/** The due date for the next payment. The due date is `null` if a payment is not expected. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	next_payment_due_date?: string | null;
	/** The credit limit for cash advances on the account. */
	cash_advance_limit?: number | null;
};

/** Information describing the intent of the transaction. Most relevant for credit use cases, but not limited to such use cases. See the [`taxonomy csv file`](https://plaid.com/documents/credit-category-taxonomy.csv) for a full list of credit categories. */
export type PlaidCreditCategory = {
	/** A high level category that communicates the broad category of the transaction. Can be `null` when no credit category is available. */
	primary?: string | null;
	/** A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category. Can be `null` when no credit category is available. */
	detailed?: string | null;
} | null;

/** Object representing metadata pertaining to the document. */
export type PlaidCreditDocumentMetadata = {
	/** The name of the document. */
	name?: string | null;
	document_type?: PlaidCreditDocumentType | null;
	/** Signed URL to retrieve the document(s). The payload will be a .zip file containing the document(s). For Payroll Income, the file type of the documents will always be PDF, and the documents may not be available, in which case the field will be `null`. If you would like Plaid to generate a PDF if… */
	download_url?: string | null;
	/** The processing status of the document. `PROCESSING_COMPLETE`: The document was successfully processed. `DOCUMENT_ERROR`: The document could not be processed. Possible causes include: The document was an unacceptable document type such as an offer letter or bank statement, the document image was… */
	status?: string | null;
	/** The number of pages of the uploaded document (if available). */
	page_count?: number | null;
	/** The reason why a failure occurred during document processing (if available). */
	error_message?: string | null;
};

/** The type of document. `PAYSTUB`: A paystub. `BANK_STATEMENT`: A bank statement. `US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee. `US_TAX_1099_MISC`: A 1099-MISC tax form reporting miscellaneous income. `US_TAX_1099_K`: A 1099-K tax form… */
export type PlaidCreditDocumentType = string | null;

/** An object containing employer data. */
export type PlaidCreditEmployerVerification = {
	/** Name of employer. */
	name?: string | null;
};

/** The type of employment for the individual. `"FULL_TIME"`: A full-time employee. `"PART_TIME"`: A part-time employee. `"CONTRACTOR"`: An employee typically hired externally through a contracting group. `"TEMPORARY"`: A temporary employee. `"OTHER"`: The employee type is not one of the above… */
export type PlaidCreditEmploymentEmployeeType = string | null;

/** CreditEmploymentGetResponse defines the response schema for `/credit/employment/get`. */
export type PlaidCreditEmploymentGetResponse = {
	/** Array of employment items. */
	items?: Array<PlaidCreditEmploymentItem> | null;
	request_id?: PlaidRequestID | null;
};

/** The object containing employment items. */
export type PlaidCreditEmploymentItem = {
	item_id?: PlaidItemId | null;
	employments?: Array<PlaidCreditEmploymentVerification> | null;
	/** Token to represent the underlying Employment data */
	employment_report_token?: string | null;
};

/** The object containing proof of employment data for an individual. */
export type PlaidCreditEmploymentVerification = {
	/** ID of the payroll provider account. */
	account_id?: string | null;
	status?: PlaidCreditEmploymentVerificationStatus | null;
	/** Start of employment in ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD). */
	end_date?: string | null;
	employer?: PlaidCreditEmployerVerification | null;
	/** Current title of employee. */
	title?: string | null;
	platform_ids?: PlaidCreditPlatformIds | null;
	employee_type?: PlaidCreditEmploymentEmployeeType | null;
	/** The date of the employee's most recent paystub in ISO 8601 format (YYYY-MM-DD). */
	last_paystub_date?: string | null;
};

/** Current employment status. */
export type PlaidCreditEmploymentVerificationStatus = string | null;

/** A filter to apply to `credit`-type accounts */
export type PlaidCreditFilter = {
	account_subtypes?: PlaidCreditAccountSubtypes | null;
};

/** An object representing an end user's Form I-20 US immigration student document. */
export type PlaidCreditI20 = {
	/** An identifier of the document referenced by the document metadata. */
	document_id?: string | null;
	document_metadata?: PlaidCreditDocumentMetadata | null;
	student?: PlaidCreditI20Student | null;
	/** Amount of the student's personal funds. */
	personal_funds?: number | null;
	/** Amount of funds from on-campus employment. */
	on_campus_employment?: number | null;
	/** Amount of funds provided by the issuing school. */
	funds_from_this_school?: number | null;
	/** Total amount of funds available to the student. */
	students_funding_total?: number | null;
	/** Amount of funds from another source. */
	funds_from_another_source?: number | null;
	/** Estimated total average costs for the program period. */
	estimated_average_costs_total?: number | null;
	/** Estimated average living expenses. */
	estimated_average_living_expenses?: number | null;
	/** Number of months the student's funding covers. */
	students_funding_period_months?: number | null;
	/** Number of months the estimated average costs cover. */
	estimated_average_costs_period_months?: number | null;
};

/** An object representing the student named on a Form I-20. */
export type PlaidCreditI20Student = {
	/** Given name of the student. */
	given_name?: string | null;
	/** Surname or primary name of the student. */
	surname_primary_name?: string | null;
	/** Name of the student as it appears on their passport. */
	passport_name?: string | null;
	/** Preferred name of the student. */
	preferred_name?: string | null;
	/** Name of the school issuing the Form I-20. */
	school_name?: string | null;
	/** Start date of the program in ISO 8601 format (YYYY-MM-DD). */
	program_start_date?: string | null;
	/** End date of the program in ISO 8601 format (YYYY-MM-DD). */
	program_end_date?: string | null;
};

/** The ISO 4217 currency code of the amount or balance. */
export type PlaidCreditIsoCurrencyCode = string | null;

/** An object representing an end user's pay stub. */
export type PlaidCreditPayStub = {
	deductions?: PlaidCreditPayStubDeductions | null;
	/** An identifier of the document referenced by the document metadata. */
	document_id?: string | null;
	document_metadata?: PlaidCreditDocumentMetadata | null;
	earnings?: PlaidCreditPayStubEarnings | null;
	employee?: PlaidCreditPayStubEmployee | null;
	employer?: PlaidCreditPayStubEmployer | null;
	net_pay?: PlaidCreditPayStubNetPay | null;
	pay_period_details?: PlaidPayStubPayPeriodDetails | null;
};

/** Address on the pay stub. */
export type PlaidCreditPayStubAddress = {
	/** The full city name. */
	city?: string | null;
	/** The ISO 3166-1 alpha-2 country code. */
	country?: string | null;
	/** The postal code of the address. */
	postal_code?: string | null;
	/** The region or state. Example: `"NC"` */
	region?: string | null;
	/** The full street address. */
	street?: string | null;
};

/** An object with the deduction information found on a pay stub. */
export type PlaidCreditPayStubDeductions = {
	breakdown?: Array<PlaidPayStubDeductionsBreakdown> | null;
	total?: PlaidPayStubDeductionsTotal | null;
};

/** An object representing both a breakdown of earnings on a pay stub and the total earnings. */
export type PlaidCreditPayStubEarnings = {
	breakdown?: Array<PlaidPayStubEarningsBreakdown> | null;
	total?: PlaidPayStubEarningsTotal | null;
};

/** Data about the employee. */
export type PlaidCreditPayStubEmployee = {
	address?: PlaidCreditPayStubAddress | null;
	/** The name of the employee. */
	name?: string | null;
	/** Marital status of the employee - one of `SINGLE`, `MARRIED`, or `NOT LISTED`. */
	marital_status?: string | null;
	taxpayer_id?: PlaidPayStubTaxpayerID | null;
};

/** Information about the employer on the pay stub. */
export type PlaidCreditPayStubEmployer = {
	address?: PlaidCreditPayStubAddress | null;
	/** The name of the employer on the pay stub. */
	name?: string | null;
};

/** An object representing information about the net pay amount on the pay stub. */
export type PlaidCreditPayStubNetPay = {
	/** Raw amount of the net pay for the pay period. */
	current_amount?: number | null;
	/** Description of the net pay. */
	description?: string | null;
	/** The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** The year-to-date amount of the net pay. */
	ytd_amount?: number | null;
};

/** The explicit pay basis on the paystub (if present). */
export type PlaidCreditPayStubPayBasisType = string;

/** Defines the response body for `/credit/payroll_income/get`. */
export type PlaidCreditPayrollIncomeGetResponse = {
	/** Array of payroll items. */
	items?: Array<PlaidPayrollItem> | null;
	error?: PlaidPlaidError | null;
	request_id?: PlaidRequestID | null;
};

/** CreditPayrollIncomeParsingConfigUpdateResponse defines the response schema for `/credit/payroll_income/parsing_config/update`. */
export type PlaidCreditPayrollIncomeParsingConfigUpdateResponse = {
	request_id?: PlaidRequestID | null;
};

/** CreditPayrollIncomeRefreshResponse defines the response schema for `/credit/payroll_income/refresh` */
export type PlaidCreditPayrollIncomeRefreshResponse = {
	request_id?: PlaidRequestID | null;
	verification_refresh_status?: PlaidCreditPayrollIncomeRefreshStatus | null;
};

/** The verification refresh status. One of the following: `"VERIFICATION_REFRESH_SUCCESSFUL"` The income verification refresh was successful. `"VERIFICATION_REFRESH_NOT_FOUND"` No new data was found after the income verification refresh. */
export type PlaidCreditPayrollIncomeRefreshStatus = string;

/** CreditPayrollIncomeRiskSignalsGetResponse defines the response schema for `/credit/payroll_income/risk_signals/get` */
export type PlaidCreditPayrollIncomeRiskSignalsGetResponse = {
	/** Array of payroll items. */
	items?: Array<PlaidPayrollRiskSignalsItem> | null;
	error?: PlaidPlaidError | null;
	request_id?: PlaidRequestID | null;
};

/** The object containing a set of ids related to an employee. */
export type PlaidCreditPlatformIds = {
	/** The ID of an employee as given by their employer. */
	employee_id?: string | null;
	/** The ID of an employee as given by their payroll. */
	payroll_id?: string | null;
	/** The ID of the position of the employee. */
	position_id?: string | null;
};

/** CreditRelayCreateResponse defines the response schema for `/credit/relay/create` */
export type PlaidCreditRelayCreateResponse = {
	/** A token that can be shared with a third party to allow them to access the Asset Report. This token should be stored securely. */
	relay_token?: string | null;
	request_id?: PlaidRequestID | null;
};

/** CreditRelayRefreshResponse defines the response schema for `/credit/relay/refresh` */
export type PlaidCreditRelayRefreshResponse = {
	relay_token?: string | null;
	asset_report_id?: PlaidAssetReportId | null;
	request_id?: PlaidRequestID | null;
};

/** CreditRelayRemoveResponse defines the response schema for `/credit/relay/remove` */
export type PlaidCreditRelayRemoveResponse = {
	/** `true` if the relay token was successfully removed. */
	removed?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** Metadata and results for a Link session */
export type PlaidCreditSession = {
	/** The unique identifier associated with the Link session. This identifier matches the `link_session_id` returned in the onSuccess/onExit callbacks. */
	link_session_id?: string | null;
	/** The time when the Link session started */
	session_start_time?: string | null;
	results?: PlaidCreditSessionResults | null;
	/** The set of errors that occurred during the Link session. */
	errors?: Array<PlaidCreditSessionError> | null;
};

/** The details of a bank employment verification in Link. */
export type PlaidCreditSessionBankEmploymentResult = {
	status?: PlaidCreditSessionBankEmploymentStatus | null;
	/** The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive. */
	item_id?: string | null;
	/** The Plaid Institution ID associated with the Item. */
	institution_id?: string | null;
};

/** Status of the Bank Employment Link session. `APPROVED`: User has approved and verified their employment. `NO_EMPLOYERS_FOUND`: We attempted, but were unable to find any employment in the connected account. `EMPLOYER_NOT_LISTED`: The user explicitly indicated that they did not see their current… */
export type PlaidCreditSessionBankEmploymentStatus = string;

/** The details of a bank income verification in Link */
export type PlaidCreditSessionBankIncomeResult = {
	status?: PlaidCreditSessionBankIncomeStatus | null;
	/** The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive. */
	item_id?: string | null;
	/** The Plaid Institution ID associated with the Item. */
	institution_id?: string | null;
};

/** Status of the Bank Income Link session. `APPROVED`: User has approved and verified their income `NO_DEPOSITS_FOUND`: We attempted, but were unable to find any income in the connected account. `USER_REPORTED_NO_INCOME`: The user explicitly indicated that they don't receive income in the connected… */
export type PlaidCreditSessionBankIncomeStatus = string;

/** The details of a document income verification in Link */
export type PlaidCreditSessionDocumentIncomeResult = {
	/** The number of paystubs uploaded by the user. */
	num_paystubs_uploaded?: number | null;
	/** The number of w2s uploaded by the user. */
	num_w2s_uploaded?: number | null;
	/** The number of bank statements uploaded by the user. */
	num_bank_statements_uploaded?: number | null;
	/** The number of 1099s uploaded by the user */
	num_1099s_uploaded?: number | null;
	/** The number of I-20s uploaded by the user */
	num_i20s_uploaded?: number | null;
} | null;

/** The details of a Link error. */
export type PlaidCreditSessionError = {
	/** A broad categorization of the error. */
	error_type?: string | null;
	/** The particular error code. */
	error_code?: string | null;
	/** A developer-friendly representation of the error code. */
	error_message?: string | null;
	/** A user-friendly representation of the error code. `null` if the error is not related to user action. */
	display_message?: string | null;
};

/** The details of an Item add in Link. */
export type PlaidCreditSessionItemAddResult = {
	/** Returned once a user has successfully linked their Item. */
	public_token?: string | null;
	/** The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive. */
	item_id?: string | null;
	/** The Plaid Institution ID associated with the Item. */
	institution_id?: string | null;
};

/** The details of a digital payroll income verification in Link */
export type PlaidCreditSessionPayrollIncomeResult = {
	/** The number of paystubs retrieved from a payroll provider. */
	num_paystubs_retrieved?: number | null;
	/** The number of w2s retrieved from a payroll provider. */
	num_w2s_retrieved?: number | null;
	/** The Plaid Institution ID associated with the Item. */
	institution_id?: string | null;
	/** The Institution Name associated with the Item. */
	institution_name?: string | null;
};

/** The set of results for a Link session. */
export type PlaidCreditSessionResults = {
	/** The set of Item adds for the Link session. */
	item_add_results?: Array<PlaidCreditSessionItemAddResult> | null;
	/** The set of bank income verifications for the Link session. */
	bank_income_results?: Array<PlaidCreditSessionBankIncomeResult> | null;
	/** The set of bank employment verifications for the Link session. */
	bank_employment_results?: Array<PlaidCreditSessionBankEmploymentResult> | null;
	/** The set of payroll income verifications for the Link session. */
	payroll_income_results?: Array<PlaidCreditSessionPayrollIncomeResult> | null;
	document_income_results?: PlaidCreditSessionDocumentIncomeResult | null;
};

/** CreditSessionsGetResponse defines the response schema for `/credit/sessions/get` */
export type PlaidCreditSessionsGetResponse = {
	/** A list of Link sessions for the user. Sessions will be sorted in reverse chronological order. */
	sessions?: Array<PlaidCreditSession> | null;
	request_id?: PlaidRequestID | null;
};

/** The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. */
export type PlaidCreditUnofficialCurrencyCode = string | null;

/** W2 is an object that represents income data taken from a W2 tax document. */
export type PlaidCreditW2 = {
	document_metadata?: PlaidCreditDocumentMetadata | null;
	/** An identifier of the document referenced by the document metadata. */
	document_id?: string | null;
	employer?: PlaidCreditPayStubEmployer | null;
	employee?: PlaidCreditPayStubEmployee | null;
	/** The tax year of the W2 document. */
	tax_year?: string | null;
	/** An employer identification number or EIN. */
	employer_id_number?: string | null;
	/** Wages from tips and other compensation. */
	wages_tips_other_comp?: string | null;
	/** Federal income tax withheld for the tax year. */
	federal_income_tax_withheld?: string | null;
	/** Wages from Social Security. */
	social_security_wages?: string | null;
	/** Social Security tax withheld for the tax year. */
	social_security_tax_withheld?: string | null;
	/** Wages and tips from medicare. */
	medicare_wages_and_tips?: string | null;
	/** Medicare tax withheld for the tax year. */
	medicare_tax_withheld?: string | null;
	/** Tips from Social Security. */
	social_security_tips?: string | null;
	/** Allocated tips. */
	allocated_tips?: string | null;
	/** Contents from box 9 on the W2. */
	box_9?: string | null;
	/** Dependent care benefits. */
	dependent_care_benefits?: string | null;
	/** Nonqualified plans. */
	nonqualified_plans?: string | null;
	box_12?: Array<PlaidW2Box12> | null;
	/** Statutory employee. */
	statutory_employee?: string | null;
	/** Retirement plan. */
	retirement_plan?: string | null;
	/** Third party sick pay. */
	third_party_sick_pay?: string | null;
	/** Other. */
	other?: string | null;
	state_and_local_wages?: Array<PlaidW2StateAndLocalWages> | null;
};

/** An identifier that determines which page of results you receive. */
export type PlaidCursor = string | null;

/** The object contains a risk score and a risk tier that evaluate the transaction return risk of an unauthorized debit. Common return codes in this category include: "R05", "R07", "R10", "R11", "R29". These returns typically have a return time frame of up to 60 calendar days. During this period,… */
export type PlaidCustomerInitiatedReturnRisk = {
	score?: PlaidSignalScore | null;
	risk_tier?: PlaidCustomerInitiatedRiskTier | null;
};

/** DEPRECATED. Use Signal Rules instead to transform the `score` into a useful action. A tier corresponding to the projected likelihood that the transaction, if initiated, will be subject to a return. In the `customer_initiated_return_risk` object, there are five risk tiers corresponding to the… */
export type PlaidCustomerInitiatedRiskTier = number;

/** Account information associated with a team member with access to the Plaid dashboard. */
export type PlaidDashboardUser = {
	id?: PlaidDashboardUserID | null;
	created_at?: PlaidTimestamp | null;
	email_address?: PlaidEmailAddress | null;
	status?: PlaidDashboardUserStatus | null;
};

/** Account information associated with a team member with access to the Plaid dashboard. */
export type PlaidDashboardUserGetResponse = {
	id?: PlaidDashboardUserID | null;
	created_at?: PlaidTimestamp | null;
	email_address?: PlaidEmailAddress | null;
	status?: PlaidDashboardUserStatus | null;
	request_id?: PlaidRequestID | null;
};

/** ID of the associated user. To retrieve the email address or other details of the person corresponding to this ID, use `/dashboard_user/get`. */
export type PlaidDashboardUserID = string;

/** ID of the associated user. To retrieve the email address or other details of the person corresponding to this ID, use `/dashboard_user/get`. */
export type PlaidDashboardUserIDNullable = string | null;

/** Paginated list of dashboard users */
export type PlaidDashboardUserListResponse = {
	/** List of dashboard users */
	dashboard_users?: Array<PlaidDashboardUser> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** The current status of the user. */
export type PlaidDashboardUserStatus = string;

/** A description of the source of data for a given product/data type. `INSTITUTION`: The institution supports this product, and the data was provided by the institution. `INSTITUTION_MASK`: The user manually provided the full account number, which was matched to the account mask provided by the… */
export type PlaidDataSources = string;

/** A date range with a start and end date */
export type PlaidDateRange = {
	beginning?: PlaidISO8601Date | null;
	ending?: PlaidISO8601Date | null;
};

/** Valid account subtypes for depository accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-depository). */
export type PlaidDepositoryAccountSubtype = string;

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidDepositoryAccountSubtypes =
	Array<PlaidDepositoryAccountSubtype>;

/** A filter to apply to `depository`-type accounts */
export type PlaidDepositoryFilter = {
	account_subtypes?: PlaidDepositoryAccountSubtypes | null;
	limited_purpose_types?: PlaidLimitedPurposeTypes | null;
};

/** Originator and their status. */
export type PlaidDetailedOriginator = {
	/** Originator's client ID. */
	client_id?: string | null;
	transfer_diligence_status?: PlaidTransferDiligenceStatus | null;
	/** The company name of the end customer. */
	company_name?: string | null;
	/** List of outstanding requirements that must be submitted before Plaid can approve the originator. Only populated when `transfer_diligence_status` is `more_information_required`. */
	outstanding_requirements?: Array<PlaidTransferPlatformRequirement> | null;
};

/** High level descriptions of how the associated document was processed. If a document fails verification, the details in the `analysis` object should help clarify why the document was rejected. */
export type PlaidDocumentAnalysis = {
	authenticity?: PlaidDocumentAuthenticityMatchCode | null;
	image_quality?: PlaidImageQuality | null;
	extracted_data?: PlaidPhysicalDocumentExtractedDataAnalysis | null;
	fraud_analysis_details?: PlaidFraudAnalysisDetails | null;
	image_quality_details?: PlaidImageQualityDetails | null;
	human_review?: PlaidHumanReview | null;
	aamva_verification?: PlaidAAMVAAnalysis | null;
};

/** High level summary of whether the document in the provided image matches the formatting rules and security checks for the associated jurisdiction. For example, most identity documents have formatting rules like the following: The image of the person's face must have a certain contrast in order… */
export type PlaidDocumentAuthenticityMatchCode = string;

/** A match summary describing the cross comparison between the subject's date of birth, extracted from the document image, and the date of birth they separately provided to the identity verification attempt. */
export type PlaidDocumentDateOfBirthMatchCode = string;

/** Temporary URL that expires after 60 seconds for downloading the original image of the back of the document. Might be null if the back of the document was not collected. */
export type PlaidDocumentImageBack = string | null;

/** Temporary URL that expires after 60 seconds for downloading a cropped image containing just the back of the document. Might be null if the back of the document was not collected. */
export type PlaidDocumentImageCroppedBack = string | null;

/** Temporary URL that expires after 60 seconds for downloading a cropped image containing just the front of the document. */
export type PlaidDocumentImageCroppedFront = string | null;

/** Temporary URL that expires after 60 seconds for downloading a crop of just the user's face from the document image. Might be null if the document does not contain a face photo. */
export type PlaidDocumentImageFace = string | null;

/** Temporary URL that expires after 60 seconds for downloading the uncropped original image of the front of the document. */
export type PlaidDocumentImageFront = string | null;

/** A match summary describing the cross comparison between the subject's name, extracted from the document image, and the name they separately provided to the identity verification attempt. */
export type PlaidDocumentNameMatchCode = string;

/** Details about a certain reason as to why a document could potentially be fraudulent. */
export type PlaidDocumentRiskSignal = {
	/** The type of risk found in the risk signal check. */
	type?: string | null;
	/** The field which the risk signal was computed for */
	field?: string | null;
	/** A flag used to quickly identify if the signal indicates that this field is authentic or fraudulent */
	has_fraud_risk?: boolean | null;
	institution_metadata?: PlaidDocumentRiskSignalInstitutionMetadata | null;
	/** The expected value of the field, as seen on the document */
	expected_value?: string | null;
	/** The derived value obtained in the risk signal calculation process for this field */
	actual_value?: string | null;
	/** A human-readable explanation providing more detail into the particular risk signal */
	signal_description?: string | null;
	/** The relevant page associated with the risk signal. If the risk signal is not associated with a specific page, the value will be 0. */
	page_number?: number | null;
} | null;

/** An object which contains additional metadata about the institution used to compute the verification attribute */
export type PlaidDocumentRiskSignalInstitutionMetadata = {
	item_id?: PlaidItemId | null;
} | null;

/** Object containing fraud risk data for a set of income documents. */
export type PlaidDocumentRiskSignalsObject = {
	/** ID of the payroll provider account. */
	account_id?: string | null;
	/** Array of document metadata and associated risk signals per document */
	single_document_risk_signals?: Array<PlaidSingleDocumentRiskSignal> | null;
	/** Array of risk signals computed from a set of uploaded documents and the associated documents' metadata */
	multi_document_risk_signals?: Array<PlaidMultiDocumentRiskSignal> | null;
};

/** A summary across all risk signals associated with a document */
export type PlaidDocumentRiskSummary = {
	/** A number between 0 and 100, inclusive, where a score closer to 0 indicates a document is likely to be trustworthy and a score closer to 100 indicates a document is likely to be fraudulent. You can automatically reject documents with a high risk score, automatically accept documents with a low… */
	risk_score?: number | null;
};

/** An outcome status for this specific document submission. Distinct from the overall `documentary_verification.status` that summarizes the verification outcome from one or more documents. */
export type PlaidDocumentStatus = string;

/** Data, images, analysis, and results from the `documentary_verification` step. This field will be `null` unless `steps.documentary_verification` has reached a terminal state of `success`, `failed`, `manually_approved`, or `manually_rejected`. It is also returned while the user is being asked to… */
export type PlaidDocumentaryVerification = {
	/** The outcome status for the associated Identity Verification attempt's `documentary_verification` step. This field will be `success` if `steps.documentary_verification` is `success` or `manually_approved`, and `failed` if `steps.documentary_verification` is `failed` or `manually_rejected`. */
	status?: string | null;
	/** An array of documents submitted to the `documentary_verification` step. Each entry represents one user submission, where each submission will contain both a front and back image, or just a front image, depending on the document type. Note: Plaid will automatically let a user submit a new set of… */
	documents?: Array<PlaidDocumentaryVerificationDocument> | null;
} | null;

/** Images, extracted data, and analysis from a user's identity document */
export type PlaidDocumentaryVerificationDocument = {
	status?: PlaidDocumentStatus | null;
	/** The `attempt` field begins with 1 and increments with each subsequent document upload. */
	attempt?: number | null;
	images?: PlaidPhysicalDocumentImages | null;
	extracted_data?: PlaidPhysicalDocumentExtractedData | null;
	analysis?: PlaidDocumentAnalysis | null;
	redacted_at?: PlaidTimestampNullable | null;
};

/** An object representing an email address */
export type PlaidEmail = {
	/** The email address. */
	data?: string | null;
	/** When `true`, identifies the email address as the primary email on an account. */
	primary?: boolean | null;
	/** The type of email account as described by the financial institution. */
	type?: string | null;
};

/** A valid email address. Must not have leading or trailing spaces and address must be RFC compliant. For more information, see [RFC 3696](https://datatracker.ietf.org/doc/html/rfc3696). */
export type PlaidEmailAddress = string;

/** Score found by matching email provided by the API with the email on the account at the financial institution. 100 is a perfect match and 0 is a no match. If the account contains multiple owners, the maximum match score is filled. */
export type PlaidEmailAddressMatchScore = {
	/** Match score for normalized email. 100 is a perfect match, 99-70 is a partial match (matching the same email with different '+' extensions), anything below 70 is considered a mismatch. Typically, the match threshold should be set to a score of 70 or higher. If the email is missing from either the… */
	score?: number | null;
};

/** A valid email address. Must not have leading or trailing spaces and address must be RFC compliant. For more information, see [RFC 3696](https://datatracker.ietf.org/doc/html/rfc3696). */
export type PlaidEmailAddressNullable = string | null;

/** The direction of the transaction from the perspective of the account holder: `OUTFLOW` - Includes outgoing transfers, purchases, and fees. (Typically represented as a negative value on checking accounts and debit cards and a positive value on credit cards.) `INFLOW` - Includes incoming… */
export type PlaidEnrichTransactionDirection = string;

/** A grouping of the Plaid produced transaction enrichment fields. */
export type PlaidEnrichments = {
	/** The check number of the transaction. This field is only populated for check transactions. */
	check_number?: string | null;
	/** The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description. */
	counterparties?: Array<PlaidCounterparty> | null;
	/** A unique, stable, Plaid-generated ID that maps to the primary counterparty. */
	entity_id?: string | null;
	/** The ID of the legacy category to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). We recommend using the `personal_finance_category` for transaction categorization to obtain the best… */
	legacy_category_id?: string | null;
	/** A hierarchical array of the legacy categories to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). We recommend using the `personal_finance_category` for transaction categorization to… */
	legacy_category?: Array<string> | null;
	location?: PlaidLocation | null;
	/** The URL of a logo associated with this transaction, if available. The logo will always be a 100×100 pixel PNG file. */
	logo_url?: string | null;
	/** The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description. */
	merchant_name?: string | null;
	payment_channel?: PlaidPaymentChannel | null;
	/** The phone number associated with the counterparty in E.164 format. If there is a location match (i.e. a street address is returned in the location object), the phone number will be location specific. */
	phone_number?: string | null;
	personal_finance_category?: PlaidPersonalFinanceCategory | null;
	/** The URL of an icon associated with the primary personal finance category. The icon will always be a 100×100 pixel PNG file. */
	personal_finance_category_icon_url?: string | null;
	/** The website associated with this transaction. */
	website?: string | null;
};

/** An official document, usually issued by a governing body or institution, with an associated identifier. */
export type PlaidEntityDocument = {
	type?: PlaidEntityDocumentType | null;
	number?: PlaidWatchlistScreeningDocumentValue | null;
};

/** The kind of official document represented by this object. `bik` - Russian bank code `business_number` - A number that uniquely identifies the business within a category of businesses `imo` - Number assigned to the entity by the International Maritime Organization `other` - Any document not… */
export type PlaidEntityDocumentType = string;

/** Analysis information describing why a screening hit matched the provided entity information */
export type PlaidEntityScreeningHitAnalysis = {
	documents?: PlaidMatchSummaryCode | null;
	email_addresses?: PlaidMatchSummaryCode | null;
	locations?: PlaidMatchSummaryCode | null;
	names?: PlaidMatchSummaryCode | null;
	phone_numbers?: PlaidMatchSummaryCode | null;
	urls?: PlaidMatchSummaryCode | null;
	/** The version of the entity screening's `search_terms` that were compared when the entity screening hit was added. Entity screening hits are immutable once they have been reviewed. If changes are detected due to updates to the entity screening's `search_terms`, the associated entity program, or… */
	search_terms_version?: number | null;
};

/** Information associated with the entity watchlist hit */
export type PlaidEntityScreeningHitData = {
	/** Documents associated with the watchlist hit */
	documents?: Array<PlaidEntityScreeningHitDocumentsItems> | null;
	/** Email addresses associated with the watchlist hit */
	email_addresses?: Array<PlaidEntityScreeningHitEmailsItems> | null;
	/** Locations associated with the watchlist hit */
	locations?: Array<PlaidGenericScreeningHitLocationItems> | null;
	/** Names associated with the watchlist hit */
	names?: Array<PlaidEntityScreeningHitNamesItems> | null;
	/** Phone numbers associated with the watchlist hit */
	phone_numbers?: Array<PlaidEntityScreeningHitsPhoneNumberItems> | null;
	/** URLs associated with the watchlist hit */
	urls?: Array<PlaidEntityScreeningHitUrlsItems> | null;
};

/** Analyzed documents for the associated hit */
export type PlaidEntityScreeningHitDocumentsItems = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidEntityDocument | null;
};

/** Email address information for the associated entity watchlist hit */
export type PlaidEntityScreeningHitEmails = {
	email_address?: PlaidEmailAddress | null;
};

/** Analyzed emails for the associated hit */
export type PlaidEntityScreeningHitEmailsItems = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidEntityScreeningHitEmails | null;
};

/** Name information for the associated entity watchlist hit */
export type PlaidEntityScreeningHitNames = {
	/** The full name of the entity. */
	full?: string | null;
	/** Primary names are those most commonly used to refer to this entity. Only one name will ever be marked as primary. */
	is_primary?: boolean | null;
	weak_alias_determination?: PlaidWeakAliasDetermination | null;
};

/** Analyzed names for the associated hit */
export type PlaidEntityScreeningHitNamesItems = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidEntityScreeningHitNames | null;
};

/** Phone number information associated with the entity screening hit */
export type PlaidEntityScreeningHitPhoneNumbers = {
	type?: PlaidPhoneType | null;
	phone_number?: PlaidWatchlistScreeningPhoneNumber | null;
};

/** URLs associated with the entity screening hit */
export type PlaidEntityScreeningHitUrls = {
	url?: PlaidURL | null;
};

/** Analyzed URLs for the associated hit */
export type PlaidEntityScreeningHitUrlsItems = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidEntityScreeningHitUrls | null;
};

/** Analyzed phone numbers for the associated hit */
export type PlaidEntityScreeningHitsPhoneNumberItems = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidEntityScreeningHitPhoneNumbers | null;
};

/** Shorthand identifier for a specific screening list for entities. `AU_CON`: Australia Department of Foreign Affairs and Trade Consolidated List `CA_CON`: Government of Canada Consolidated List of Sanctions `EU_CON`: European External Action Service Consolidated List `IZ_SOE`: State Owned… */
export type PlaidEntityWatchlistCode = string;

/** A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities. */
export type PlaidEntityWatchlistProgram = {
	id?: PlaidEntityWatchlistProgramID | null;
	created_at?: PlaidTimestamp | null;
	/** Indicator specifying whether the program is enabled and will perform daily rescans. */
	is_rescanning_enabled?: boolean | null;
	/** Watchlists enabled for the associated program */
	lists_enabled?: Array<PlaidEntityWatchlistCode> | null;
	name?: PlaidEntityWatchlistScreeningProgramName | null;
	name_sensitivity?: PlaidProgramNameSensitivity | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	is_archived?: PlaidProgramArchived | null;
};

/** ID of the associated entity program. */
export type PlaidEntityWatchlistProgramID = string;

/** The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration. */
export type PlaidEntityWatchlistScreening = {
	id?: PlaidEntityWatchlistScreeningID | null;
	search_terms?: PlaidEntityWatchlistScreeningSearchTerms | null;
	assignee?: PlaidDashboardUserIDNullable | null;
	status?: PlaidWatchlistScreeningStatus | null;
	client_user_id?: PlaidClientUserIDNullable | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
};

/** Data from a government watchlist that has been attached to the screening. */
export type PlaidEntityWatchlistScreeningHit = {
	id?: PlaidEntityWatchlistScreeningHitID | null;
	review_status?: PlaidWatchlistScreeningHitStatus | null;
	first_active?: PlaidTimestamp | null;
	inactive_since?: PlaidTimestampNullable | null;
	historical_since?: PlaidTimestampNullable | null;
	list_code?: PlaidEntityWatchlistCode | null;
	plaid_uid?: PlaidInternalUID | null;
	source_uid?: PlaidSourceUID | null;
	/** Sub-program designations that may be attached to the watchlist entry by the issuing authority. For OFAC SDN entries these are the program codes published in the SDN list (for example `SDGT` for Specially Designated Global Terrorists, `SDNTK` for Specially Designated Narcotics Trafficking… */
	sub_programs?: Array<string> | null;
	analysis?: PlaidEntityScreeningHitAnalysis | null;
	data?: PlaidEntityScreeningHitData | null;
};

/** ID of the associated entity screening hit. */
export type PlaidEntityWatchlistScreeningHitID = string;

/** ID of the associated entity screening. */
export type PlaidEntityWatchlistScreeningID = string;

/** The name of the organization being screened. Must have at least one alphabetical character, have a maximum length of 100 characters, and not include leading or trailing spaces. */
export type PlaidEntityWatchlistScreeningName = string;

/** A name for the entity program to define its purpose. For example, "High Risk Organizations" or "Applicants". */
export type PlaidEntityWatchlistScreeningProgramName = string;

/** A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken against hits attached to the watchlist screening, or both. */
export type PlaidEntityWatchlistScreeningReview = {
	id?: PlaidEntityWatchlistScreeningReviewID | null;
	/** Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once confirmed. In most cases, confirmed hits indicate that the customer should be rejected. */
	confirmed_hits?: Array<PlaidEntityWatchlistScreeningHitID> | null;
	/** Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed. */
	dismissed_hits?: Array<PlaidEntityWatchlistScreeningHitID> | null;
	comment?: PlaidReviewComment | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
};

/** ID of the associated entity review. */
export type PlaidEntityWatchlistScreeningReviewID = string;

/** Search terms associated with an entity used for searching against watchlists */
export type PlaidEntityWatchlistScreeningSearchTerms = {
	entity_watchlist_program_id?: PlaidEntityWatchlistProgramID | null;
	legal_name?: PlaidEntityWatchlistScreeningName | null;
	document_number?: PlaidWatchlistScreeningDocumentValueNullable | null;
	email_address?: PlaidEmailAddressNullable | null;
	country?: PlaidGenericCountryCodeNullable | null;
	phone_number?: PlaidWatchlistScreeningPhoneNumberNullable | null;
	url?: PlaidURLNullable | null;
	/** The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`. */
	version?: number | null;
};

/** Comprehensive analysis of spending patterns, categorizing expenses into essential, non-essential, and other categories. */
export type PlaidExpenditureInsights = {
	/** Net cash flow for the period (inflows minus outflows), including a monthly average. */
	cash_flow?: PlaidAmountWithCurrencyWithMonthlyAverage | null;
	total_expenditure?: PlaidExpenditureSummary | null;
	essential_expenditure?: PlaidExpenditureSummary | null;
	non_essential_expenditure?: PlaidExpenditureSummary | null;
	other_expenditure?: PlaidExpenditureSummary | null;
	transfers_out?: PlaidExpenditureSummary | null;
	outlier_transactions?: PlaidOutlierTransactionsInsights | null;
} | null;

/** Summary statistics for a specific expenditure category, including total amount, monthly average, and percentage of income. */
export type PlaidExpenditureSummary = {
	/** The total value of all the aggregated transactions in this expenditure category. */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
	monthly_average?: PlaidMonthlyAverage | null;
	/** The total number of outflow transactions in this expenses group, within the given time window across all the accounts in the report. */
	transactions_count?: number | null;
	/** The percentage of the total inflows that was spent in this expenses group, within the given time window across all the accounts in the report. For example, a value of 100 represents that 100% of the inflows were spent on transactions that fall into this expenditure group. If there's no available… */
	percentage_of_income?: number | null;
	/** The primary credit categories of the expenses within the given time window, across all the accounts in the report. The categories are sorted in descending order by the total value spent. See the [category taxonomy](https://plaid.com/documents/credit-category-taxonomy.csv) for a full listing of… */
	top_categories?: Array<PlaidCategoryExpenses> | null;
	/** The monthly summaries of transactions in this expenditure group. */
	monthly_summaries?: Array<PlaidMonthlySummary> | null;
} | null;

/** A description of whether the associated document was expired when the verification was performed. Note: In the case where an expiration date is not present on the document or failed to be extracted, this value will be `no_data`. */
export type PlaidExpirationDate = string;

/** Details about external payment refund */
export type PlaidExternalPaymentRefundDetails = {
	/** The name of the account holder. */
	name?: string | null;
	/** The International Bank Account Number (IBAN) for the account. */
	iban?: string | null;
	bacs?: PlaidRecipientBACSNullableInResponse | null;
} | null;

/** The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once. */
export type PlaidExternalPaymentScheduleBase = {
	interval?: PlaidPaymentScheduleInterval | null;
	/** The day of the interval on which to schedule the payment. If the payment interval is weekly, `interval_execution_day` should be an integer from 1 (Monday) to 7 (Sunday). If the payment interval is monthly, `interval_execution_day` should be an integer indicating which day of the month to make… */
	interval_execution_day?: number | null;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will begin on the first `interval_execution_day` on or after the `start_date`. If the first `interval_execution_day` on or after the start date is also the same day that… */
	start_date?: string | null;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will end on the last `interval_execution_day` on or before the `end_date`. If the only `interval_execution_day` between the start date and the end date (inclusive) is also the same day that… */
	end_date?: string | null;
	/** The start date sent to the bank after adjusting for holidays or weekends. Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, this field will be `null`. */
	adjusted_start_date?: string | null;
} | null;

/** The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once. */
export type PlaidExternalPaymentScheduleGet =
	| (PlaidExternalPaymentScheduleBase & Record<string, PlaidJsonValue>)
	| null;

/** A string with at least one non-whitespace character, with a max length of 100 characters. */
export type PlaidFamilyNameField = string;

/** Details about the fixed income security. */
export type PlaidFixedIncome = {
	yield_rate?: PlaidYieldRate | null;
	/** The maturity date for this fixed income security, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	maturity_date?: string | null;
	/** The issue date for this fixed income security, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	issue_date?: string | null;
	/** The face value that is paid upon maturity of the fixed income security, per unit of security. */
	face_value?: number | null;
} | null;

/** Form 1099 Type */
export type PlaidForm1099Type = string;

/** Details about the fraud analysis performed on the document. */
export type PlaidFraudAnalysisDetails = {
	/** Whether the submitted document type is supported for fraud analysis. `success` - The document type is supported. `failed` - The document type is not supported. */
	type_supported?: PlaidFraudCheckOutcome | null;
	/** The outcome of the portrait presence check. `success` - A portrait was detected. `failed` - No portrait was detected. */
	portrait_presence_check?: PlaidFraudCheckOutcome | null;
	/** The outcome of the portrait details check including photo embedding and face landmark checks. `success` - The portrait passed all validity checks. `failed` - The portrait did not pass one or more validity checks. */
	portrait_details_check?: PlaidFraudCheckOutcome | null;
	/** The outcome of the image composition check. `success` - The image is a valid physical document capture. `failed` - The image appears to be a photograph of a screen or a digital forgery. */
	image_composition_check?: PlaidFraudCheckOutcome | null;
	/** The outcome of the integrity check for document security elements. `success` - Data is consistent across all checked security elements. `failed` - Inconsistencies were detected across one or more security elements. */
	integrity_check?: PlaidFraudCheckOutcome | null;
	/** The outcome of the document detail check for correct styling and layout. `success` - The document passed all authenticity checks. `failed` - The document did not pass one or more authenticity checks. */
	detail_check?: PlaidFraudCheckOutcome | null;
	/** The outcome of the issue date validity check. `success` - The issue date is valid. `failed` - The issue date is invalid or could not be verified. `no_data` - The check could not be performed due to insufficient data. */
	issue_date_check?: PlaidFraudCheckOutcomeWithNoData | null;
} | null;

/** Event fraud attributes as an arbitrary set of key-value pairs. The set of attributes returned varies by model. */
export type PlaidFraudAttributes = Record<string, PlaidJsonValue> | null;

/** The outcome of the fraud check. `success` - The check passed. `failed` - The check did not pass. */
export type PlaidFraudCheckOutcome = string;

/** The outcome of the fraud check. `success` - The check passed. `failed` - The check did not pass. `no_data` - The check could not be performed due to insufficient data. */
export type PlaidFraudCheckOutcomeWithNoData = string;

/** Insights into gambling-related transactions, including frequency, amounts, and top merchants. */
export type PlaidGamblingIndicators = {
	/** The total value of transactions that fall into the `GAMBLING` credit category, across all the accounts in the report. */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
	monthly_average?: PlaidMonthlyAverage | null;
	/** Up to 3 top merchants that the user had the most transactions for in the given time window, in descending order of total spend. If the user has not spent money on any merchants in the given time window, this list will be empty. */
	top_merchants?: Array<string> | null;
	/** The total number of transactions that fall into the `GAMBLING` credit category, across all the accounts in the report. */
	transactions_count?: number | null;
	/** The monthly summaries of the transactions that fall into the `GAMBLING` category within the given time window, across all the accounts in the report. */
	monthly_summaries?: Array<PlaidMonthlySummary> | null;
	/** The number of days since the last transaction that falls into the `GAMBLING` category, across all the accounts in the report. */
	days_since_last_occurrence?: number | null;
	/** The percentage of the user's monthly inflows that was spent on transactions that fall into the `GAMBLING` category within the given time window, across all the accounts in the report. For example, a value of 100 indicates that 100% of the inflows were spent on transactions that fall into the… */
	percentage_of_income?: number | null;
} | null;

/** Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form. */
export type PlaidGenericCountryCode = string;

/** Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form. */
export type PlaidGenericCountryCodeNullable = string | null;

/** Analyzed location information for the associated hit */
export type PlaidGenericScreeningHitLocationItems = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidWatchlistScreeningHitLocations | null;
};

/** A string with at least one non-whitespace character, with a max length of 100 characters. */
export type PlaidGivenNameField = string;

/** A status health incident */
export type PlaidHealthIncident = {
	/** The start date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`. */
	start_date?: string | null;
	/** The end date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`. */
	end_date?: string | null;
	/** The title of the incident */
	title?: string | null;
	/** Updates on the health incident. */
	incident_updates?: Array<PlaidIncidentUpdate> | null;
};

/** An enum indicating the match type between data provided by user and data checked against an external data source. `match` indicates that the provided input data was a strong match against external data. `partial_match` indicates the data approximately matched against external data. For example,… */
export type PlaidHiddenMatchSummaryCode = string;

/** An object representing a balance held by an account in the past */
export type PlaidHistoricalBalance = {
	/** The date of the calculated historical balance, in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD) */
	date?: string | null;
	/** The total amount of funds in the account, calculated from the `current` balance in the `balance` object by subtracting inflows and adding back outflows according to the posted date of each transaction. If the account has any pending transactions, historical balance amounts on or before the date… */
	current?: number | null;
	/** The ISO-4217 currency code of the balance. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the balance. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
};

/** A securities holding at an institution. */
export type PlaidHolding = {
	/** The Plaid `account_id` associated with the holding. */
	account_id?: string | null;
	/** The Plaid `security_id` associated with the holding. Security data is not specific to a user's account; any user who held the same security at the same financial institution at the same time would have identical security data. The `security_id` for the same security will typically be the same… */
	security_id?: string | null;
	/** The last price given by the institution for this security. */
	institution_price?: number | null;
	/** The date at which `institution_price` was current. */
	institution_price_as_of?: string | null;
	/** Date and time at which `institution_price` was current, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ). This field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). */
	institution_price_datetime?: string | null;
	/** The value of the holding, as reported by the institution. */
	institution_value?: number | null;
	/** The total cost basis of the holding (e.g., the total amount spent to acquire all assets currently in the holding). */
	cost_basis?: number | null;
	/** The total quantity of the asset held, as reported by the financial institution. If the security is an option, `quantity` will reflect the total number of options (typically the number of contracts multiplied by 100), not the number of contracts. */
	quantity?: number | null;
	/** The ISO-4217 currency code of the holding. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** The total quantity of vested assets held, as reported by the financial institution. Vested assets are only associated with [equities](https://plaid.com/docs/api/products/investments/#investments-holdings-get-response-securities-type). */
	vested_quantity?: number | null;
	/** The value of the vested holdings as reported by the institution. */
	vested_value?: number | null;
	/** Per-lot acquisition data for this holding. An empty array indicates that lot-level data is unavailable for this response. */
	tax_lots?: Array<PlaidHoldingTaxLot> | null;
};

/** A single acquisition lot within a holding. */
export type PlaidHoldingTaxLot = {
	/** The financial institution's identifier for this lot. Null if the institution does not provide a lot identifier. */
	institution_lot_id?: string | null;
	/** The date and time this lot was acquired, in ISO 8601 format. Null if the institution does not provide acquisition datetime data. When the institution only provides a date, the time defaults to `T00:00:00Z`; this does not mean the lot was acquired at midnight UTC. */
	original_purchase_datetime?: string | null;
	/** The number of units of the security in this lot. */
	quantity?: number | null;
	/** The price per unit of the security at the time this lot was acquired. */
	purchase_price?: number | null;
	/** The total cost basis of this lot, inclusive of any fees. */
	cost_basis?: number | null;
	/** The current market value of this lot. */
	current_value?: number | null;
	position_type?: PlaidHoldingTaxLotPositionType | null;
};

/** Indicates whether a holding lot position is long or short. Possible values are `LONG` and `SHORT`. */
export type PlaidHoldingTaxLotPositionType = string | null;

/** Details about the human review check, which refers to a check that is performed by a document specialist. */
export type PlaidHumanReview = {
	status?: PlaidHumanReviewStatus | null;
} | null;

/** The outcome of the human review check, when available. The following values are possible: `success` - The document passed the check. `failed` - The document failed the check. `no_data` - The document was submitted, but the document specialist review was not completed in time. */
export type PlaidHumanReviewStatus = string;

/** A globally unique and human readable ID type, specific to the country and document category. For more context on this field, see [Input Validation Rules](https://plaid.com/docs/identity-verification/hybrid-input-validation/#id-numbers). */
export type PlaidIDNumberType = string;

/** Value of the identity document typed in by the user. Alpha-numeric, with all formatting characters stripped. For specific format requirements by ID type, see [Input Validation Rules](https://plaid.com/docs/identity-verification/hybrid-input-validation/#id-numbers). */
export type PlaidIDNumberValue = string;

/** Information about a Protect event including Trust Index score and fraud attributes. */
export type PlaidIDVProtectEvent = {
	/** The event ID. */
	event_id?: string | null;
	/** The timestamp of the event, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"` */
	timestamp?: string | null;
	trust_index?: PlaidTrustIndex | null;
	fraud_attributes?: PlaidFraudAttributes | null;
} | null;

/** An IPv4 or IPv6 address. */
export type PlaidIPAddress = string | null;

/** A date in the format YYYY-MM-DD (RFC 3339 Section 5.6). */
export type PlaidISO8601Date = string;

/** A date in the format YYYY-MM-DD (RFC 3339 Section 5.6). */
export type PlaidISO8601DateNullable = string | null;

/** Document object with metadata of the uploaded document */
export type PlaidIdentityDocumentUpload = {
	/** A UUID identifying the document. */
	document_id?: string | null;
	metadata?: PlaidIdentityDocumentUploadMetadata | null;
	risk_insights?: PlaidIdentityDocumentUploadRiskInsights | null;
};

/** Metadata pertaining to the document. */
export type PlaidIdentityDocumentUploadMetadata = {
	/** The submitted document type. Currently, this will always be `BANK_STATEMENT`. */
	document_type?: string | null;
	/** Boolean field indicating whether the uploaded document's account number matches the account number we have on file. If `false`, it is not recommended to accept the uploaded identity data as accurate without further verification. */
	is_account_number_match?: boolean | null;
	/** The number of pages in the uploaded document. */
	page_count?: number | null;
	/** The timestamp when the document was last updated. */
	last_updated?: string | null;
	/** The timestamp when the document was originally uploaded. */
	uploaded_at?: string | null;
};

/** Object representing fraud risk data of the uploaded document. Only provided when using Identity Document Upload with Fraud Risk enabled. */
export type PlaidIdentityDocumentUploadRiskInsights = {
	risk_summary?: PlaidIdentityDocumentUploadRiskSummary | null;
	/** An array of risk signals. */
	risk_signals?: Array<PlaidIdentityDocumentUploadRiskSignal> | null;
};

/** Risk signals tied to the document */
export type PlaidIdentityDocumentUploadRiskSignal = {
	/** The type of risk found. */
	type?: string | null;
	/** Indicates whether fraud risk was detected for this risk signal. */
	has_fraud_risk?: boolean | null;
	/** A human-readable explanation providing more detail about the specific risk signal. */
	signal_description?: string | null;
	/** The relevant page associated with the risk signal. If the risk signal is not associated with a specific page, the value will be 0. */
	page_number?: number | null;
};

/** Risk summary of an uploaded document. */
export type PlaidIdentityDocumentUploadRiskSummary = {
	/** A number between 0 and 100, inclusive, where a score closer to 0 indicates a document is likely to be trustworthy and a score closer to 100 indicates a document is likely to be fraudulent. */
	risk_score?: number | null;
};

/** IdentityDocumentsUploadsGetResponse defines the response schema for `/identity/documents/uploads/get` */
export type PlaidIdentityDocumentsUploadsGetResponse = {
	/** The accounts for which Identity data has been requested */
	accounts?: Array<PlaidAccountIdentityDocumentUpload> | null;
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
};

/** IdentityGetResponse defines the response schema for `/identity/get` */
export type PlaidIdentityGetResponse = {
	/** The accounts for which Identity data has been requested */
	accounts?: Array<PlaidAccountIdentity> | null;
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
};

/** A Link-originated Identity Match attempt. */
export type PlaidIdentityMatchListAttempt = {
	/** Identifier for the Identity Match attempt. */
	attempt_id?: string | null;
	/** Item ID associated with the attempt. Null if the ID is unavailable. */
	item_id?: string | null;
	/** Time at which the attempt was created. */
	created_at?: string | null;
	/** Link session that produced the attempt. */
	link_session_id?: string | null;
	/** Link customization that supplied the ruleset. */
	link_customization_name?: string | null;
	/** Revision of the Identity Match ruleset that was applied. */
	ruleset_revision?: number | null;
	outcome?: PlaidIdentityMatchListOutcome | null;
	/** Account ID associated with a `PASS` outcome. Null for `FAIL` or `UNKNOWN` outcomes, or if the ID is unavailable. */
	outcome_account_id?: string | null;
	/** Per-account match scores. Empty if the attempt data is unavailable. */
	scores?: Array<PlaidIdentityMatchListAttemptScore> | null;
};

/** Identity Match scores for one account. Scores compare the user identity data supplied for the Link session through `/link/token/create` with the account owner information from the financial institution. */
export type PlaidIdentityMatchListAttemptScore = {
	/** Account ID for the account that was scored. Null if the ID is unavailable. */
	account_id?: string | null;
	legal_name?: PlaidNameMatchScore | null;
	phone_number?: PlaidPhoneNumberMatchScore | null;
	email_address?: PlaidEmailAddressMatchScore | null;
	address?: PlaidAddressMatchScore | null;
};

/** The Identity Match decision for the attempt. `PASS`: The decision was to allow the user to continue. `FAIL`: The decision was to block the user. `UNKNOWN`: The attempt's decision is unavailable or unrecognized. */
export type PlaidIdentityMatchListOutcome = string;

/** IdentityMatchListResponse defines the response schema for `/identity/match/list` */
export type PlaidIdentityMatchListResponse = {
	/** Page of Link-originated Identity Match attempts ordered by creation time, oldest first. */
	identity_match_attempts?: Array<PlaidIdentityMatchListAttempt> | null;
	/** Cursor for the next page. Null when there are no more pages. */
	next_cursor?: string | null;
	/** Whether more attempts remain in the query window. */
	has_more?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** IdentityMatchResponse defines the response schema for `/identity/match` */
export type PlaidIdentityMatchResponse = {
	/** The accounts for which Identity match has been requested */
	accounts?: Array<PlaidAccountIdentityMatchScore> | null;
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
};

/** An identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process. */
export type PlaidIdentityVerification = {
	id?: PlaidIdentityVerificationID | null;
	client_user_id?: PlaidClientUserID | null;
	created_at?: PlaidTimestamp | null;
	completed_at?: PlaidTimestampNullable | null;
	previous_attempt_id?: PlaidPreviousIdentityVerificationAttemptID | null;
	shareable_url?: PlaidShareableURL | null;
	template?: PlaidIdentityVerificationTemplateReference | null;
	user?: PlaidIdentityVerificationUserData | null;
	status?: PlaidIdentityVerificationStatus | null;
	steps?: PlaidIdentityVerificationStepSummary | null;
	documentary_verification?: PlaidDocumentaryVerification | null;
	selfie_check?: PlaidSelfieCheck | null;
	kyc_check?: PlaidKYCCheckDetails | null;
	risk_check?: PlaidRiskCheckDetails | null;
	verify_sms?: PlaidVerifySMSDetails | null;
	watchlist_screening_id?: PlaidWatchlistScreeningIndividualIDNullable | null;
	beacon_user_id?: PlaidBeaconUserIDNullable | null;
	user_id?: PlaidPlaidUserIDNullable | null;
	redacted_at?: PlaidTimestampNullable | null;
	latest_scored_protect_event?: PlaidIDVProtectEvent | null;
};

/** An identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process. */
export type PlaidIdentityVerificationCreateResponse = {
	id?: PlaidIdentityVerificationID | null;
	client_user_id?: PlaidClientUserID | null;
	created_at?: PlaidTimestamp | null;
	completed_at?: PlaidTimestampNullable | null;
	previous_attempt_id?: PlaidPreviousIdentityVerificationAttemptID | null;
	shareable_url?: PlaidShareableURL | null;
	template?: PlaidIdentityVerificationTemplateReference | null;
	user?: PlaidIdentityVerificationUserData | null;
	status?: PlaidIdentityVerificationStatus | null;
	steps?: PlaidIdentityVerificationStepSummary | null;
	documentary_verification?: PlaidDocumentaryVerification | null;
	selfie_check?: PlaidSelfieCheck | null;
	kyc_check?: PlaidKYCCheckDetails | null;
	risk_check?: PlaidRiskCheckDetails | null;
	verify_sms?: PlaidVerifySMSDetails | null;
	watchlist_screening_id?: PlaidWatchlistScreeningIndividualIDNullable | null;
	beacon_user_id?: PlaidBeaconUserIDNullable | null;
	user_id?: PlaidPlaidUserIDNullable | null;
	redacted_at?: PlaidTimestampNullable | null;
	latest_scored_protect_event?: PlaidIDVProtectEvent | null;
	request_id?: PlaidRequestID | null;
};

/** The address extracted from the document. The address must at least contain the following fields to be a valid address: `street`, `city`, `country`. If any are missing or unable to be extracted, the address will be null. `region`, and `postal_code` may be null based on the addressing system. For… */
export type PlaidIdentityVerificationDocumentAddressResponse = {
	street?: PlaidIdentityVerificationDocumentStreet | null;
	city?: PlaidIdentityVerificationDocumentCity | null;
	region?: PlaidIdentityVerificationDocumentRegion | null;
	postal_code?: PlaidIdentityVerificationDocumentPostalCode | null;
	country?: PlaidIdentityVerificationDocumentCountryCode | null;
} | null;

/** City extracted from the document. */
export type PlaidIdentityVerificationDocumentCity = string;

/** Valid, capitalized, two-letter ISO code representing the country extracted from the document. Must be in ISO 3166-1 alpha-2 form. */
export type PlaidIdentityVerificationDocumentCountryCode = string;

/** A date extracted from the document in the format YYYY-MM-DD (RFC 3339 Section 5.6). */
export type PlaidIdentityVerificationDocumentISO8601DateOfBirth = string | null;

/** The expiration date of the document in the format YYYY-MM-DD (RFC 3339 Section 5.6). */
export type PlaidIdentityVerificationDocumentISO8601ExpirationDate =
	| string
	| null;

/** The issue date of the document in the format YYYY-MM-DD (RFC 3339 Section 5.6). */
export type PlaidIdentityVerificationDocumentISO8601IssueDate = string | null;

/** The individual's name extracted from the document. */
export type PlaidIdentityVerificationDocumentNameResponse = {
	given_name?: PlaidGivenNameField | null;
	family_name?: PlaidFamilyNameField | null;
} | null;

/** The postal code extracted from the document. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits. */
export type PlaidIdentityVerificationDocumentPostalCode = string | null;

/** A subdivision code extracted from the document. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc. For a full list of valid codes, see [country subdivision codes](https://plaid.com/documents/country_subdivision_codes.json). Country prefixes are omitted, since… */
export type PlaidIdentityVerificationDocumentRegion = string | null;

/** The full street address extracted from the document. */
export type PlaidIdentityVerificationDocumentStreet = string;

/** An identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process. */
export type PlaidIdentityVerificationGetResponse = {
	id?: PlaidIdentityVerificationID | null;
	client_user_id?: PlaidClientUserID | null;
	created_at?: PlaidTimestamp | null;
	completed_at?: PlaidTimestampNullable | null;
	previous_attempt_id?: PlaidPreviousIdentityVerificationAttemptID | null;
	shareable_url?: PlaidShareableURL | null;
	template?: PlaidIdentityVerificationTemplateReference | null;
	user?: PlaidIdentityVerificationUserData | null;
	status?: PlaidIdentityVerificationStatus | null;
	steps?: PlaidIdentityVerificationStepSummary | null;
	documentary_verification?: PlaidDocumentaryVerification | null;
	selfie_check?: PlaidSelfieCheck | null;
	kyc_check?: PlaidKYCCheckDetails | null;
	risk_check?: PlaidRiskCheckDetails | null;
	verify_sms?: PlaidVerifySMSDetails | null;
	watchlist_screening_id?: PlaidWatchlistScreeningIndividualIDNullable | null;
	beacon_user_id?: PlaidBeaconUserIDNullable | null;
	user_id?: PlaidPlaidUserIDNullable | null;
	redacted_at?: PlaidTimestampNullable | null;
	latest_scored_protect_event?: PlaidIDVProtectEvent | null;
	request_id?: PlaidRequestID | null;
};

/** ID of the associated Identity Verification attempt. */
export type PlaidIdentityVerificationID = string;

/** Paginated list of Plaid sessions. */
export type PlaidIdentityVerificationListResponse = {
	/** List of Plaid sessions */
	identity_verifications?: Array<PlaidIdentityVerification> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** The full name provided by the user. If the user has not submitted their name, this field will be null. Otherwise, both fields are guaranteed to be filled. */
export type PlaidIdentityVerificationResponseUserName = {
	given_name?: PlaidGivenNameField | null;
	family_name?: PlaidFamilyNameField | null;
} | null;

/** An identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process. */
export type PlaidIdentityVerificationRetryResponse = {
	id?: PlaidIdentityVerificationID | null;
	client_user_id?: PlaidClientUserID | null;
	created_at?: PlaidTimestamp | null;
	completed_at?: PlaidTimestampNullable | null;
	previous_attempt_id?: PlaidPreviousIdentityVerificationAttemptID | null;
	shareable_url?: PlaidShareableURL | null;
	template?: PlaidIdentityVerificationTemplateReference | null;
	user?: PlaidIdentityVerificationUserData | null;
	status?: PlaidIdentityVerificationStatus | null;
	steps?: PlaidIdentityVerificationStepSummary | null;
	documentary_verification?: PlaidDocumentaryVerification | null;
	selfie_check?: PlaidSelfieCheck | null;
	kyc_check?: PlaidKYCCheckDetails | null;
	risk_check?: PlaidRiskCheckDetails | null;
	verify_sms?: PlaidVerifySMSDetails | null;
	watchlist_screening_id?: PlaidWatchlistScreeningIndividualIDNullable | null;
	beacon_user_id?: PlaidBeaconUserIDNullable | null;
	user_id?: PlaidPlaidUserIDNullable | null;
	redacted_at?: PlaidTimestampNullable | null;
	latest_scored_protect_event?: PlaidIDVProtectEvent | null;
	request_id?: PlaidRequestID | null;
};

/** The status of this Identity Verification attempt. `active` - The Identity Verification attempt is incomplete. The user may have completed part of the session, but has neither failed nor passed. `success` - The Identity Verification attempt has completed, passing all steps defined to the… */
export type PlaidIdentityVerificationStatus = string;

/** The status of a step in the Identity Verification process. */
export type PlaidIdentityVerificationStepStatus = string;

/** Each step will be one of the following values: `active` - This step is the user's current step. They are either in the process of completing this step, or they recently closed their Identity Verification attempt while in the middle of this step. Only one step will be marked as `active` at any… */
export type PlaidIdentityVerificationStepSummary = {
	accept_tos?: PlaidIdentityVerificationStepStatus | null;
	verify_sms?: PlaidIdentityVerificationStepStatus | null;
	kyc_check?: PlaidIdentityVerificationStepStatus | null;
	documentary_verification?: PlaidIdentityVerificationStepStatus | null;
	selfie_check?: PlaidIdentityVerificationStepStatus | null;
	watchlist_screening?: PlaidIdentityVerificationStepStatus | null;
	risk_check?: PlaidIdentityVerificationStepStatus | null;
};

/** ID of the associated Identity Verification template. Like all Plaid identifiers, this is case-sensitive. */
export type PlaidIdentityVerificationTemplateID = string;

/** The resource ID and version number of the template configuring the behavior of a given Identity Verification. */
export type PlaidIdentityVerificationTemplateReference = {
	id?: PlaidIdentityVerificationTemplateID | null;
	version?: PlaidIdentityVerificationTemplateVersion | null;
};

/** Version of the associated Identity Verification template. */
export type PlaidIdentityVerificationTemplateVersion = number;

/** Even if an address has been collected, some fields may be null depending on the region's addressing system. For example: Addresses from the United Kingdom will not include a region Addresses from Hong Kong will not include postal code */
export type PlaidIdentityVerificationUserAddress = {
	street?: PlaidStreetNullable | null;
	street2?: PlaidStreet2 | null;
	city?: PlaidCityNullable | null;
	region?: PlaidRegion | null;
	postal_code?: PlaidPostalCode | null;
	country?: PlaidGenericCountryCode | null;
} | null;

/** The identity data that was either collected from the user or provided via API in order to perform an Identity Verification. */
export type PlaidIdentityVerificationUserData = {
	phone_number?: PlaidIdentityVerificationUserPhoneNumber | null;
	date_of_birth?: PlaidISO8601DateNullable | null;
	ip_address?: PlaidIPAddress | null;
	email_address?: PlaidEmailAddressNullable | null;
	name?: PlaidIdentityVerificationResponseUserName | null;
	address?: PlaidIdentityVerificationUserAddress | null;
	id_number?: PlaidUserIDNumber | null;
};

/** A valid phone number in E.164 format. */
export type PlaidIdentityVerificationUserPhoneNumber = string | null;

/** A high level description of the quality of the image the user submitted. For example, an image that is blurry, distorted by glare from a nearby light source, or improperly framed might be marked as low or medium quality. Poor quality images are more likely to fail OCR and/or template conformity… */
export type PlaidImageQuality = string;

/** Details about the image quality of the document. */
export type PlaidImageQualityDetails = {
	/** The outcome of the glare check. `success` - The image is free of glare. `failed` - The image contains glare that may obscure document details. */
	glare_check?: PlaidImageQualityOutcome | null;
	/** The outcome of the dimensions check. `success` - The image meets the minimum size and resolution requirements. `failed` - The image does not meet the minimum size or resolution requirements. */
	dimensions_check?: PlaidImageQualityOutcome | null;
	/** The outcome of the blur check. `success` - The image is sufficiently sharp. `failed` - The image is too blurry for analysis. */
	blur_check?: PlaidImageQualityOutcome | null;
} | null;

/** The outcome of the image quality check. `success` - The check passed. `failed` - The check did not pass. */
export type PlaidImageQualityOutcome = string;

/** An update on the health incident */
export type PlaidIncidentUpdate = {
	/** The content of the update. */
	description?: string | null;
	/** The status of the incident. */
	status?: string | null;
	/** The date when the update was published, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`. */
	updated_date?: string | null;
};

/** Comprehensive income analysis including total income, income excluding transfers, and inbound transfer amounts. */
export type PlaidIncomeInsights = {
	/** The total amount of all income transactions in the given time period, including a monthly average. */
	total_income?: PlaidAmountWithCurrencyWithMonthlyAverage | null;
	/** Income excluding account transfer transactions for the period, including a monthly average. */
	income_excluding_transfers?: PlaidAmountWithCurrencyWithMonthlyAverage | null;
	/** Sum of inbound transfer transactions for the period, including a monthly average. */
	transfers_in?: PlaidAmountWithCurrencyWithMonthlyAverage | null;
} | null;

/** Filters the returned income streams based on the specified income categories. If no filters are requested, streams from the following default set of categories are returned: - `EARNED_INCOME.*` (`EARNED_INCOME.SALARY`, `EARNED_INCOME.GIG_ECONOMY`, `EARNED_INCOME.SELF_EMPLOYED`) -… */
export type PlaidIncomeInsightsFilter = {
	/** Includes income streams matching the specified categories. */
	included_categories?: Array<string> | null;
	/** Excludes income streams matching the specified categories. */
	excluded_categories?: Array<string> | null;
} | null;

/** The version of Income Insights to generate. `II2` is the only value you can set. If your integration has a default Income Insights version configured (integrations that started on Income Insights V1 keep V1 by default), omit this field to keep receiving that version, and set `II2` only when you… */
export type PlaidIncomeInsightsVersion = string | null;

/** Name information for the associated individual watchlist hit */
export type PlaidIndividualScreeningHitNames = {
	/** The full name of the individual, including all parts. */
	full?: string | null;
	/** Primary names are those most commonly used to refer to this person. Only one name will ever be marked as primary. */
	is_primary?: boolean | null;
	weak_alias_determination?: PlaidWeakAliasDetermination | null;
};

/** Shorthand identifier for a specific screening list for individuals. `AU_CON`: Australia Department of Foreign Affairs and Trade Consolidated List `CA_CON`: Government of Canada Consolidated List of Sanctions `EU_CON`: European External Action Service Consolidated List `IZ_CIA`: CIA List of… */
export type PlaidIndividualWatchlistCode = string;

/** A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals. */
export type PlaidIndividualWatchlistProgram = {
	id?: PlaidWatchlistProgramID | null;
	created_at?: PlaidTimestamp | null;
	/** Indicator specifying whether the program is enabled and will perform daily rescans. */
	is_rescanning_enabled?: boolean | null;
	/** Watchlists enabled for the associated program */
	lists_enabled?: Array<PlaidIndividualWatchlistCode> | null;
	name?: PlaidIndividualWatchlistScreeningProgramName | null;
	name_sensitivity?: PlaidProgramNameSensitivity | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	is_archived?: PlaidProgramArchived | null;
};

/** A name for the program to define its purpose. For example, "High Risk Individuals", "US Cardholders", or "Applicants". */
export type PlaidIndividualWatchlistScreeningProgramName = string;

/** Details relating to a specific financial institution */
export type PlaidInstitution = {
	/** Unique identifier for the institution. Note that the same institution may have multiple records, each with different institution IDs; for example, if the institution has migrated to OAuth, there may be separate `institution_id`s for the OAuth and non-OAuth versions of the institution.… */
	institution_id?: string | null;
	/** The official name of the institution. */
	name?: string | null;
	/** A list of the Plaid products supported by the institution. Note that only institutions that support Instant Auth will return `auth` in the product array; institutions that do not list `auth` may still support other Auth methods such as Instant Match or Automated Micro-deposit Verification. To… */
	products?: Array<PlaidProducts> | null;
	/** A list of the country codes supported by the institution. */
	country_codes?: Array<PlaidCountryCode> | null;
	/** The URL for the institution's website */
	url?: string | null;
	/** Hexadecimal representation of the primary color used by the institution. If Plaid does not have primary color data for the institution, this field will be a deterministically generated fallback color. */
	primary_color?: string | null;
	/** Base64 encoded representation of the institution's logo, returned as a base64 encoded 152x152 PNG. Not all institutions' logos are available. */
	logo?: string | null;
	/** A list of routing numbers known to be associated with the institution. This list is provided for the purpose of looking up institutions by routing number. It is generally comprehensive but is not guaranteed to be a complete list of routing numbers for an institution. */
	routing_numbers?: Array<string> | null;
	/** A partial list of DTC numbers associated with the institution. */
	dtc_numbers?: Array<string> | null;
	/** Indicates that the institution has an OAuth login flow. This will be `true` if OAuth is supported for any Items associated with the institution, even if the institution also supports non-OAuth connections. */
	oauth?: boolean | null;
	connection_availability?: PlaidInstitutionConnectionAvailability | null;
	status?: PlaidInstitutionStatus | null;
	payment_initiation_metadata?: PlaidPaymentInitiationMetadata | null;
	auth_metadata?: PlaidAuthMetadata | null;
};

/** Whether Plaid supports creating new Items for the institution. `SUPPORTED`: Plaid supports new connections to the institution. Whether a given connection succeeds can still depend on your integration and account: some institutions require completing [OAuth… */
export type PlaidInstitutionConnectionAvailability = string;

/** The status of an institution is determined by the health of its Item logins, Transactions updates, Investments updates, Liabilities updates, Auth requests, Balance requests, Identity requests, Investments requests, and Liabilities requests. A login attempt is conducted during the initial Item… */
export type PlaidInstitutionStatus = {
	item_logins?: PlaidProductStatus | null;
	transactions_updates?: PlaidProductStatus | null;
	auth?: PlaidProductStatus | null;
	identity?: PlaidProductStatus | null;
	investments_updates?: PlaidProductStatus | null;
	liabilities_updates?: PlaidProductStatus | null;
	liabilities?: PlaidProductStatus | null;
	investments?: PlaidProductStatus | null;
	/** Details of recent health incidents associated with the institution. */
	health_incidents?: Array<PlaidHealthIncident> | null;
} | null;

/** Contains the RTP and RfP network and types supported by the linked Item's institution. */
export type PlaidInstitutionSupportedNetworks = {
	rtp?: PlaidTransferCapabilitiesGetRTP | null;
	rfp?: PlaidTransferCapabilitiesGetRfP | null;
};

/** InstitutionsGetByIdResponse defines the response schema for `/institutions/get_by_id` */
export type PlaidInstitutionsGetByIdResponse = {
	institution?: PlaidInstitution | null;
	request_id?: PlaidRequestID | null;
};

/** InstitutionsGetResponse defines the response schema for `/institutions/get` */
export type PlaidInstitutionsGetResponse = {
	/** A list of Plaid institutions */
	institutions?: Array<PlaidInstitution> | null;
	/** The total number of institutions available via this endpoint */
	total?: number | null;
	request_id?: PlaidRequestID | null;
};

/** InstitutionsSearchResponse defines the response schema for `/institutions/search` */
export type PlaidInstitutionsSearchResponse = {
	/** An array of institutions matching the search criteria */
	institutions?: Array<PlaidInstitution> | null;
	request_id?: PlaidRequestID | null;
};

/** A universal identifier for a watchlist individual that is stable across searches and updates. */
export type PlaidInternalUID = string;

/** A single account at a financial institution, with additional investment-specific balance information. */
export type PlaidInvestmentAccount = PlaidAccountBase & {
	/** The name of the account, either assigned by the user or by the financial institution itself */
	name?: string | null;
	/** The official name of the account as given by the financial institution */
	official_name?: string | null;
	/** The last 2-4 alphanumeric characters of either the account's displayed mask or the account's official account number. Note that the mask may be non-unique between an Item's accounts. */
	mask?: string | null;
	/** The account holder name that was used for micro-deposit and/or database verification. Only returned for Auth Items created via micro-deposit or database verification. This name was manually-entered by the user during Link, unless it was otherwise provided via the `user.legal_name` request field… */
	verification_name?: string | null;
	balances?: PlaidInvestmentAccountBalance | null;
};

/** A set of fields describing the balance for an account, including margin loan information for investment accounts. */
export type PlaidInvestmentAccountBalance = PlaidAccountBalance & {
	/** The total amount of borrowed funds in the account, as determined by the financial institution. For investment-type accounts, the margin balance is the total value of borrowed assets in the account, as presented by the institution. This is commonly referred to as margin or a loan. */
	margin_loan_amount?: number | null;
};

/** Valid account subtypes for investment accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-investment). */
export type PlaidInvestmentAccountSubtype = string;

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidInvestmentAccountSubtypes =
	Array<PlaidInvestmentAccountSubtype>;

/** A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier). */
export type PlaidInvestmentFilter = {
	account_subtypes?: PlaidInvestmentAccountSubtypes | null;
};

/** A transaction within an investment account. */
export type PlaidInvestmentTransaction = {
	/** The ID of the Investment transaction, unique across all Plaid transactions. Like all Plaid identifiers, the `investment_transaction_id` is case sensitive. */
	investment_transaction_id?: string | null;
	/** A legacy field formerly used internally by Plaid to identify certain canceled transactions. */
	cancel_transaction_id?: string | null;
	/** The `account_id` of the account against which this transaction posted. */
	account_id?: string | null;
	/** The `security_id` to which this transaction is related. */
	security_id?: string | null;
	/** The [ISO 8601](https://wikipedia.org/wiki/ISO_8601) posting date for the transaction. This is typically the settlement date. */
	date?: string | null;
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) representing when the order was initiated. This field is returned for select financial institutions and reflects the value provided by the institution. When the institution only provides a date without… */
	transaction_datetime?: string | null;
	/** The institution's description of the transaction. `null` if the institution does not provide a description. */
	name?: string | null;
	/** The number of units of the security involved in this transaction. Positive for buy transactions; negative for sell transactions. `null` if the institution does not provide the quantity. */
	quantity?: number | null;
	/** The complete value of the transaction. Positive values when cash is debited, e.g. purchases of stock; negative values when cash is credited, e.g. sales of stock. Treatment remains the same for cash-only movements unassociated with securities. For transactions representing a simultaneous cash… */
	amount?: number | null;
	/** The price of the security at which this transaction occurred. `null` if the institution does not provide the price. */
	price?: number | null;
	/** The combined value of all fees applied to this transaction */
	fees?: number | null;
	/** Value is one of the following: `buy`: Buying an investment `sell`: Selling an investment `cancel`: A cancellation of a pending transaction `cash`: Activity that modifies a cash position `fee`: A fee on the account `transfer`: Activity which modifies a position, but not through buy/sell activity… */
	type?: PlaidInvestmentTransactionType | null;
	/** For descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema). `null` if the institution does not provide the transaction subtype. */
	subtype?: PlaidInvestmentTransactionSubtype | null;
	/** The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency… */
	unofficial_currency_code?: string | null;
};

/** For descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema). */
export type PlaidInvestmentTransactionSubtype = string;

/** Value is one of the following: `buy`: Buying an investment `sell`: Selling an investment `cancel`: A cancellation of a pending transaction `cash`: Activity that modifies a cash position `fee`: A fee on the account `transfer`: Activity which modifies a position, but not through buy/sell activity… */
export type PlaidInvestmentTransactionType = string;

/** Object containing information on contribution transactions for the 401k account. Note that the sum fields in this object represent the total of absolute contribution values. */
export type PlaidInvestmentsAuth401kContributionDetails = {
	/** A list of the most recent contribution transactions for the 401k account. Includes all contributions made on the same day. */
	last_contribution_transactions?: Array<PlaidInvestmentTransaction> | null;
	/** Number of contribution transactions on this account, for the past month. */
	contribution_count_1m?: number | null;
	/** Sum of the contribution transactions on this account, for the past month. */
	contribution_amount_1m?: number | null;
	/** Number of contribution transactions on this account, for the past 6 months. */
	contribution_count_6m?: number | null;
	/** Sum of the contribution transactions on this account, for the past 6 months. */
	contribution_amount_6m?: number | null;
	/** Number of contribution transactions on this account, for the past 12 months. */
	contribution_count_12m?: number | null;
	/** Sum of the contribution transactions on this account, for the past 12 months. */
	contribution_amount_12m?: number | null;
};

/** Object containing information on account fee transactions for the 401k account. */
export type PlaidInvestmentsAuth401kFeeDetails = {
	/** Number of account fee transactions on this account, for the past 12 months. */
	account_fee_count_12m?: number | null;
	/** Sum of account fee transactions on this account, for the past 12 months. */
	account_fee_amount_12m?: number | null;
};

/** Additional account fee and contribution information for 401k type accounts. */
export type PlaidInvestmentsAuthAccountDetails401k = {
	/** The ID of the 401k account. */
	account_id?: string | null;
	fee_details?: PlaidInvestmentsAuth401kFeeDetails | null;
	contribution_details?: PlaidInvestmentsAuth401kContributionDetails | null;
};

/** Object with metadata pertaining to the source of data for the account numbers, owners, and holdings that are returned. */
export type PlaidInvestmentsAuthDataSources = {
	numbers?: PlaidDataSources | null;
	owners?: PlaidDataSources | null;
	holdings?: PlaidDataSources | null;
};

/** Identifying information for transferring holdings to an investment account. */
export type PlaidInvestmentsAuthGetNumbers = {
	acats?: Array<PlaidNumbersACATS> | null;
	aton?: Array<PlaidNumbersATON> | null;
	retirement_401k?: Array<PlaidNumbersRetirement401k> | null;
};

/** InvestmentsAuthGetResponse defines the response schema for `/investments/auth/get` */
export type PlaidInvestmentsAuthGetResponse = {
	/** The accounts for which data is being retrieved */
	accounts?: Array<PlaidInvestmentAccount> | null;
	/** The holdings belonging to investment accounts associated with the Item. Details of the securities in the holdings are provided in the `securities` field. */
	holdings?: Array<PlaidHolding> | null;
	/** Objects describing the securities held in the accounts associated with the Item. */
	securities?: Array<PlaidSecurity> | null;
	/** Information about the account owners for the accounts associated with the Item. */
	owners?: Array<PlaidInvestmentsAuthOwner> | null;
	numbers?: PlaidInvestmentsAuthGetNumbers | null;
	data_sources?: PlaidInvestmentsAuthDataSources | null;
	/** Additional information for accounts of 401k subtype. */
	account_details_401k?: Array<PlaidInvestmentsAuthAccountDetails401k> | null;
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
};

/** Information on the ownership of an investment account */
export type PlaidInvestmentsAuthOwner = {
	/** The ID of the account that this identity information pertains to */
	account_id?: string | null;
	/** A list of names associated with the account by the financial institution. In the case of a joint account, Plaid will make a best effort to report the names of all account holders. If an Item contains multiple accounts with different owner names, some institutions will report all names associated… */
	names?: Array<string> | null;
};

/** InvestmentsHoldingsGetResponse defines the response schema for `/investments/holdings/get` */
export type PlaidInvestmentsHoldingsGetResponse = {
	/** The accounts associated with the Item */
	accounts?: Array<PlaidInvestmentAccount> | null;
	/** The holdings belonging to investment accounts associated with the Item. Details of the securities in the holdings are provided in the `securities` field. */
	holdings?: Array<PlaidHolding> | null;
	/** Objects describing the securities held in the accounts associated with the Item. */
	securities?: Array<PlaidSecurity> | null;
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
	/** When true, this field indicates that the Item's portfolio was manually created with the Investments Fallback flow. */
	is_investments_fallback_item?: boolean | null;
};

/** InvestmentsRefreshResponse defines the response schema for `/investments/refresh` */
export type PlaidInvestmentsRefreshResponse = {
	request_id?: PlaidRequestID | null;
};

/** InvestmentsTransactionsGetResponse defines the response schema for `/investments/transactions/get` */
export type PlaidInvestmentsTransactionsGetResponse = {
	item?: PlaidItem | null;
	/** The accounts for which transaction history is being fetched. */
	accounts?: Array<PlaidInvestmentAccount> | null;
	/** All securities for which there is a corresponding transaction being fetched. */
	securities?: Array<PlaidSecurity> | null;
	/** The transactions being fetched */
	investment_transactions?: Array<PlaidInvestmentTransaction> | null;
	/** The total number of transactions available within the date range specified. If `total_investment_transactions` is larger than the size of the `investment_transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter. */
	total_investment_transactions?: number | null;
	request_id?: PlaidRequestID | null;
	/** When true, this field indicates that the Item's portfolio was manually created with the Investments Fallback flow. */
	is_investments_fallback_item?: boolean | null;
};

/** A binary match indicator specifying whether the country that issued the provided document matches the country that the user separately provided to Plaid. Note: You can configure whether a `no_match` on `issuing_country` fails the `documentary_verification` by editing your Plaid Template. */
export type PlaidIssuingCountry = string;

/** Metadata about the Item. */
export type PlaidItem = {
	/** The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive. */
	item_id?: string | null;
	/** The Plaid Institution ID associated with the Item. Field is omitted for Items created without an institution connection, such as Items created via Same-Day Micro-deposits. */
	institution_id?: string | null;
	/** The name of the institution associated with the Item. Field is omitted for Items created without an institution connection, such as Items created via Same-Day Micro-deposits. */
	institution_name?: string | null;
	/** The URL registered to receive webhooks for the Item. Empty string if no webhook is set. */
	webhook?: string | null;
	auth_method?: PlaidItemAuthMethod | null;
	error?: PlaidPlaidError | null;
	/** A list of products available for the Item that have not yet been accessed. The contents of this array will be mutually exclusive with `billed_products`. */
	available_products?: Array<PlaidProducts> | null;
	/** A list of products that have been billed for the Item. The contents of this array will be mutually exclusive with `available_products`. Note - `billed_products` is populated in all environments but only requests in Production are billed. Also note that products that are billed on a pay-per-call… */
	billed_products?: Array<PlaidProducts> | null;
	/** A list of products added to the Item. In almost all cases, this will be the same as the `billed_products` field. For some products, it is possible for the product to be added to an Item but not yet billed (e.g. Assets, before `/asset_report/create` has been called, or Auth or Identity when added… */
	products?: Array<PlaidProducts> | null;
	/** A list of products that the user has consented to for the Item via [Data Transparency Messaging](https://plaid.com/docs/link/data-transparency-messaging-migration-guide). This will consist of all products where both of the following are true: the user has consented to the required data scopes… */
	consented_products?: Array<PlaidProducts> | null;
	/** The date and time at which the Item's access consent will expire, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. If the Item does not have consent expiration scheduled, this field will be `null`. Currently, only institutions in Europe and a small number of institutions in the US have… */
	consent_expiration_time?: string | null;
	/** Indicates whether an Item requires user interaction to be updated, which can be the case for Items with some forms of two-factor authentication. `background` - Item can be updated in the background `user_present_required` - Item requires user interaction to be updated */
	update_type?: string | null;
	/** The `item_id` of the Item paired with this one. This is either the Item created alongside it when a single Link session used both Plaid Inc and Plaid Check products, or the Plaid Check Item created when Plaid Check products were added to an existing Plaid Inc Item through update mode (see [Using… */
	paired_item_id?: string | null;
};

/** ItemAccessTokenInvalidateResponse defines the response schema for `/item/access_token/invalidate` */
export type PlaidItemAccessTokenInvalidateResponse = {
	new_access_token?: PlaidAccessToken | null;
	request_id?: PlaidRequestID | null;
};

/** The method used to populate Auth data for the Item. This field is only populated for Items that have had Auth numbers data set on at least one of their accounts, and will be omitted otherwise. For info about the various flows, see our [Auth coverage… */
export type PlaidItemAuthMethod = string | null;

/** A data scope for the products that a user can consent to in [Data Transparency Messaging](https://plaid.com/docs/link/data-transparency-messaging-migration-guide) */
export type PlaidItemConsentedDataScope = string;

/** ItemGetResponse defines the response schema for `/item/get` and `/item/webhook/update` */
export type PlaidItemGetResponse = {
	item?: PlaidItemWithConsentFields | null;
	status?: PlaidItemStatusNullable | null;
	request_id?: PlaidRequestID | null;
};

/** The `item_id` of the Item associated with this webhook, warning, or error */
export type PlaidItemId = string;

/** ItemPublicTokenExchangeResponse defines the response schema for `/item/public_token/exchange` */
export type PlaidItemPublicTokenExchangeResponse = {
	access_token?: PlaidAccessToken | null;
	/** The `item_id` value of the Item associated with the returned `access_token` */
	item_id?: string | null;
	request_id?: PlaidRequestID | null;
};

/** ItemRemoveResponse defines the response schema for `/item/remove` */
export type PlaidItemRemoveResponse = {
	request_id?: PlaidRequestID | null;
};

/** An object with information about the status of the Item. */
export type PlaidItemStatus = {
	investments?: PlaidItemStatusInvestments | null;
	transactions?: PlaidItemStatusTransactions | null;
	last_webhook?: PlaidItemStatusLastWebhook | null;
} | null;

/** Information about the last successful and failed investments update for the Item. */
export type PlaidItemStatusInvestments = {
	/** [ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful investments update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update. */
	last_successful_update?: string | null;
	/** [ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed investments update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update. */
	last_failed_update?: string | null;
} | null;

/** Information about the last webhook fired for the Item. */
export type PlaidItemStatusLastWebhook = {
	/** [ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of when the webhook was fired. */
	sent_at?: string | null;
	/** The last webhook code sent. */
	code_sent?: string | null;
} | null;

/** An object with information about the status of the Item. */
export type PlaidItemStatusNullable =
	| (PlaidItemStatus & Record<string, PlaidJsonValue>)
	| null;

/** Information about the last successful and failed transactions update for the Item. */
export type PlaidItemStatusTransactions = {
	/** [ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful transactions update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update. This field does not reflect… */
	last_successful_update?: string | null;
	/** [ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed transactions update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update. This field does not reflect… */
	last_failed_update?: string | null;
} | null;

/** ItemWebhookUpdateResponse defines the response schema for `/item/webhook/update` */
export type PlaidItemWebhookUpdateResponse = {
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
};

/** Metadata about the Item */
export type PlaidItemWithConsentFields = PlaidItem & {
	/** The date and time when the Item was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. This field is omitted if your Plaid client is not enabled to receive the `consented_use_cases` and `consented_data_scopes` fields on `/item/get`. */
	created_at?: string | null;
	/** A list of use cases that the user has consented to for the Item via [Data Transparency Messaging](https://plaid.com/docs/link/data-transparency-messaging-migration-guide). You can see the full list of use cases or update the list of use cases to request at any time via the Link Customization… */
	consented_use_cases?: Array<string> | null;
	/** A list of data scopes that the user has consented to for the Item via [Data Transparency Messaging](https://plaid.com/docs/link/data-transparency-messaging-migration-guide). These are based on the `consented_products`; see the [full… */
	consented_data_scopes?: Array<PlaidItemConsentedDataScope> | null;
};

/** A JSON Web Key (JWK) that can be used in conjunction with [JWT libraries](https://jwt.io/#libraries-io) to verify Plaid webhooks */
export type PlaidJWKPublicKey = {
	/** The alg member identifies the cryptographic algorithm family used with the key. */
	alg?: string | null;
	/** The crv member identifies the cryptographic curve used with the key. */
	crv?: string | null;
	/** The kid (Key ID) member can be used to match a specific key. This can be used, for instance, to choose among a set of keys within the JWK during key rollover. */
	kid?: string | null;
	/** The kty (key type) parameter identifies the cryptographic algorithm family used with the key, such as RSA or EC. */
	kty?: string | null;
	/** The use (public key use) parameter identifies the intended use of the public key. */
	use?: string | null;
	/** The x member contains the x coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation. */
	x?: string | null;
	/** The y member contains the y coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation. */
	y?: string | null;
	/** The timestamp when the key was created, in Unix time. */
	created_at?: number | null;
	/** The timestamp when the key expired, in Unix time. */
	expired_at?: number | null;
};

/** Result summary object specifying how the `address` field matched. */
export type PlaidKYCCheckAddressSummary = {
	summary?: PlaidMatchSummaryCode | null;
	po_box?: PlaidPOBoxStatus | null;
	type?: PlaidAddressPurposeLabel | null;
	street?: PlaidHiddenMatchSummaryCode | null;
	city?: PlaidHiddenMatchSummaryCode | null;
	region?: PlaidHiddenMatchSummaryCode | null;
	postal_code?: PlaidHiddenMatchSummaryCode | null;
	international_details?: PlaidKYCCheckDetailsInternationalAddress | null;
};

/** Result summary object specifying how the `date_of_birth` field matched. */
export type PlaidKYCCheckDateOfBirthSummary = {
	summary?: PlaidMatchSummaryCode | null;
	day?: PlaidHiddenMatchSummaryCode | null;
	month?: PlaidHiddenMatchSummaryCode | null;
	year?: PlaidHiddenMatchSummaryCode | null;
};

/** Additional information for the `kyc_check` (Data Source Verification) step. This field will be `null` unless `steps.kyc_check` has reached a terminal state of `success`, `failed`, `manually_approved`, or `manually_rejected`. */
export type PlaidKYCCheckDetails = {
	/** The outcome status for the associated Identity Verification attempt's `kyc_check` step. This field will be `success` if `steps.kyc_check` is `success` or `manually_approved`, and `failed` if `steps.kyc_check` is `failed` or `manually_rejected`. */
	status?: string | null;
	address?: PlaidKYCCheckAddressSummary | null;
	name?: PlaidKYCCheckNameSummary | null;
	date_of_birth?: PlaidKYCCheckDateOfBirthSummary | null;
	id_number?: PlaidKYCCheckIDNumberSummary | null;
	phone_number?: PlaidKYCCheckPhoneSummary | null;
} | null;

/** Result summary object specifying how the `address` field matched for fields that are only present on an international KYC check. */
export type PlaidKYCCheckDetailsInternationalAddress = {
	building?: PlaidHiddenMatchSummaryCode | null;
	county?: PlaidHiddenMatchSummaryCode | null;
	district?: PlaidHiddenMatchSummaryCode | null;
	house_number?: PlaidHiddenMatchSummaryCode | null;
	subpremise?: PlaidHiddenMatchSummaryCode | null;
	thoroughfare?: PlaidHiddenMatchSummaryCode | null;
} | null;

/** Result summary object specifying how the `id_number` field matched. */
export type PlaidKYCCheckIDNumberSummary = {
	summary?: PlaidMatchSummaryCode | null;
	ssa_verification?: PlaidKYCCheckSSAAnalysis | null;
};

/** Result summary object specifying how the `name` field matched. */
export type PlaidKYCCheckNameSummary = {
	summary?: PlaidMatchSummaryCode | null;
	given_name?: PlaidHiddenMatchSummaryCode | null;
	family_name?: PlaidHiddenMatchSummaryCode | null;
};

/** Result summary object specifying how the `phone` field matched. */
export type PlaidKYCCheckPhoneSummary = {
	summary?: PlaidMatchSummaryCode | null;
	area_code?: PlaidMatchSummaryCode | null;
};

/** Results from a Social Security Administration (SSA) electronic Consent Based Social Security Number Verification (eCBSV) check. Null for non-US verifications or when no SSA check ran. SSA `match` and `no_match` override the proprietary result in `kyc_check.id_number.summary`. `is_deceased: true`… */
export type PlaidKYCCheckSSAAnalysis = {
	match?: PlaidKYCCheckSSAMatchStatus | null;
	/** Whether the Social Security Administration reported the person as deceased. Null when the status is unavailable. */
	is_deceased?: boolean | null;
	/** Whether the person's name matches SSA records. `no_data` indicates that this field result is unavailable. */
	name_match?: PlaidKYCCheckSSAMatchStatus | null;
	/** Whether the person's date of birth matches SSA records. `no_data` indicates that this field result is unavailable. */
	date_of_birth_match?: PlaidKYCCheckSSAMatchStatus | null;
	/** Whether the person's Social Security number matches SSA records. `no_data` indicates that this field result is unavailable. */
	ssn_match?: PlaidKYCCheckSSAMatchStatus | null;
	/** The match result when SSA does not disclose individual field results. `no_data` indicates that this field result is unavailable. */
	other_match?: PlaidKYCCheckSSAMatchStatus | null;
} | null;

/** The Social Security Administration (SSA) match result for the person's name, date of birth, and Social Security number. `match` indicates that the provided information matches SSA records. `no_match` indicates that the provided information does not match SSA records. `no_data` indicates that no… */
export type PlaidKYCCheckSSAMatchStatus = string;

/** LiabilitiesGetResponse defines the response schema for `/liabilities/get` */
export type PlaidLiabilitiesGetResponse = {
	/** An array of accounts associated with the Item */
	accounts?: Array<PlaidAccountBase> | null;
	item?: PlaidItem | null;
	liabilities?: PlaidLiabilitiesObject | null;
	request_id?: PlaidRequestID | null;
};

/** An object containing liability accounts */
export type PlaidLiabilitiesObject = {
	/** The credit accounts returned. */
	credit?: Array<PlaidCreditCardLiability> | null;
	/** The mortgage accounts returned. */
	mortgage?: Array<PlaidMortgageLiability> | null;
	/** The student loan accounts returned. */
	student?: Array<PlaidStudentLoan> | null;
	/** The closed-end loan accounts returned. This field is omitted when using plaid-python earlier than 13.0.0 or plaid-ruby earlier than 50.0.0. */
	loan?: Array<PlaidLoanLiability> | null;
	/** The line of credit accounts returned. This field is omitted when using plaid-python earlier than 13.0.0 or plaid-ruby earlier than 50.0.0. */
	line_of_credit?: Array<PlaidLineOfCreditLiability> | null;
};

/** A specific use case for a limited purpose checking account. Limited purpose checking accounts will reject or return ACH transactions that aren't for eligible use cases. For example, a `RENT_MORTGAGE` limited purpose checking account will reject ACH transactions that are not specifically rent or… */
export type PlaidLimitedPurposeType = string;

/** An array of limited purpose types. Restricts which kinds of limited purpose checking accounts may be connected in Link to prevent users from connecting them for unsupported use cases. Only allowed when `limited purpose checking` is in `account_subtypes`. If omitted or empty while `limited… */
export type PlaidLimitedPurposeTypes = Array<PlaidLimitedPurposeType>;

/** Contains details about a line of credit account. */
export type PlaidLineOfCreditLiability = {
	/** The ID of the account that this liability belongs to. */
	account_id?: string | null;
	interest_rate?: PlaidLoanInterestRate | null;
	/** The maximum amount of credit available on the account. */
	credit_limit?: number | null;
	/** The amount of credit currently available on the account. */
	available_credit?: number | null;
	/** The outstanding principal balance on the account. */
	principal_balance?: number | null;
	/** The minimum payment due for the next billing cycle. */
	minimum_payment_amount?: number | null;
	/** The amount of the next scheduled payment. */
	next_payment_amount?: number | null;
	/** The due date of the next payment, in ISO 8601 format (YYYY-MM-DD). */
	next_payment_due_date?: string | null;
	/** The amount of the most recent payment. */
	last_payment_amount?: number | null;
	/** The date of the most recent payment, in ISO 8601 format (YYYY-MM-DD). */
	last_payment_date?: string | null;
	/** The total amount owed as of the last statement issued. */
	last_statement_balance?: number | null;
	/** The date of the last statement, in ISO 8601 format (YYYY-MM-DD). */
	last_statement_issue_date?: string | null;
	/** The amount of the payment that is currently past due. */
	past_due_amount?: number | null;
	/** The finance charges assessed on the account. */
	finance_charges?: number | null;
	/** The date on which the draw period ends, in ISO 8601 format (YYYY-MM-DD). */
	draw_period_end_date?: string | null;
	/** The various interest rates that apply to the account. */
	aprs?: Array<PlaidAPR> | null;
};

/** An event that occurred while the user was going through Link */
export type PlaidLinkEvent = {
	/** Event name */
	event_name?: string | null;
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	timestamp?: string | null;
	/** UUID that can be used to deduplicate events */
	event_id?: string | null;
	event_metadata?: PlaidLinkEventMetadata | null;
};

/** Metadata about an event that occurred while the user was going through Link */
export type PlaidLinkEventMetadata = {
	/** The error code that the user encountered. Emitted by `ERROR`, `EXIT`. */
	error_code?: string | null;
	/** The error message that the user encountered. Emitted by: `ERROR`, `EXIT`. */
	error_message?: string | null;
	/** The error type that the user encountered. Emitted by: `ERROR`, `EXIT`. */
	error_type?: string | null;
	/** The status key indicates the point at which the user exited the Link flow. Emitted by: `EXIT`. */
	exit_status?: string | null;
	/** The ID of the selected institution. Emitted by: all events. */
	institution_id?: string | null;
	/** The name of the selected institution. Emitted by: all events. */
	institution_name?: string | null;
	/** The query used to search for institutions. Emitted by: `SEARCH_INSTITUTION`. */
	institution_search_query?: string | null;
	/** The request ID for the last request made by Link. This can be shared with Plaid support to expedite investigation. Emitted by: all events. */
	request_id?: string | null;
	/** If set, the user has encountered one of the following MFA types: code, device, questions, selections. Emitted by: `SUBMIT_MFA` and `TRANSITION_VIEW` when `view_name` is `MFA`. */
	mfa_type?: string | null;
	/** The name of the view that is being transitioned to. Emitted by: `TRANSITION_VIEW`. */
	view_name?: string | null;
	/** Either the verification method for a matched institution selected by the user or the Auth Type Select flow type selected by the user. If selection is used to describe selected verification method, then possible values are `phoneotp` or `password`; if selection is used to describe the selected… */
	selection?: string | null;
	/** The name of the selected brand. */
	brand_name?: string | null;
	/** The reason this institution was matched. This will be either `returning_user` or `routing_number` if emitted by `MATCHED_SELECT_INSTITUTION`. Otherwise, this will be `SAVED_INSTITUTION` or `AUTO_SELECT_SAVED_INSTITUTION` if emitted by `SELECT_INSTITUTION`. */
	match_reason?: string | null;
	/** The routing number submitted by the user at the micro-deposits routing number pane. Emitted by `SUBMIT_ROUTING_NUMBER`. */
	routing_number?: string | null;
	/** The account number mask extracted from the user-provided account number. If the user-inputted account number is four digits long, `account_number_mask` is empty. Emitted by `SUBMIT_ACCOUNT_NUMBER`. */
	account_number_mask?: string | null;
};

/** The details of a bank income verification in Link. */
export type PlaidLinkSessionBankIncomeResult = {
	status?: PlaidCreditSessionBankIncomeStatus | null;
	/** The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive. */
	item_id?: string | null;
	institution?: PlaidLinkSessionSuccessMetadataInstitution | null;
};

/** Deprecated. The details of a document upload CRA session in Link. The CRA document upload flow was never released, so this field is always `null`. */
export type PlaidLinkSessionCraDocumentUploadResult = {
	/** The number of bank statements uploaded by the user. */
	num_bank_statements_uploaded?: number | null;
} | null;

/** The details of a Plaid Check Item add in Link. */
export type PlaidLinkSessionCraItemAddResult = {
	/** The Plaid Check Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. The `item_id` is case-sensitive. */
	item_id?: string | null;
	/** A list of accounts attached to the connected Item. If Account Select is enabled via the developer dashboard, `accounts` will only include selected accounts. */
	accounts?: Array<PlaidLinkSessionSuccessMetadataAccount> | null;
	institution?: PlaidLinkSessionSuccessMetadataInstitution | null;
};

/** Plaid Check report details for the Link session. */
export type PlaidLinkSessionCraReportResult = {
	report_id?: (PlaidCraReportId & PlaidJsonValue) | null;
} | null;

/** The details of a Plaid Check Item update via update mode in Link. */
export type PlaidLinkSessionCraUpdateResult = {
	/** The Plaid Check Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. The `item_id` is case-sensitive. */
	item_id?: string | null;
	/** A list of accounts attached to the connected Item. If Account Select is enabled via the developer dashboard, `accounts` will only include selected accounts. */
	accounts?: Array<PlaidLinkSessionSuccessMetadataAccount> | null;
	institution?: PlaidLinkSessionSuccessMetadataInstitution | null;
};

/** An object representing an [onExit](https://plaid.com/docs/link/web/#onexit) callback from Link. If you are not receiving this field and are instead receiving the deprecated `on_exit` field, contact your account manager to update your integration. */
export type PlaidLinkSessionExit = {
	error?: PlaidPlaidError | null;
	metadata?: PlaidLinkSessionExitMetadata | null;
} | null;

/** An object representing an [onExit](https://plaid.com/docs/link/web/#onexit) callback from Link. This field is returned only for legacy implementations and has been deprecated in favor of [`exit`](https://plaid.com/docs/api/link/#link-token-get-response-link-sessions-exit), for improved naming… */
export type PlaidLinkSessionExitDeprecated = {
	error?: PlaidPlaidError | null;
	metadata?: PlaidLinkSessionExitMetadata | null;
} | null;

/** Displayed if a user exits Link without successfully linking an Item. */
export type PlaidLinkSessionExitMetadata = {
	institution?: PlaidLinkSessionExitMetadataInstitution | null;
	/** The point at which the user exited the Link flow. One of the following values. */
	status?: string | null;
	/** A unique identifier associated with a user's actions and events through the Link flow. Include this identifier when opening a support ticket for faster turnaround. */
	link_session_id?: string | null;
	/** The request ID for the last request made by Link. This can be shared with Plaid support to expedite investigation. */
	request_id?: string | null;
} | null;

/** An institution object. If the Item was created via Same-Day or Instant micro-deposit verification, `name` and `institution_id` will be omitted. */
export type PlaidLinkSessionExitMetadataInstitution = {
	/** The full institution name, such as `Wells Fargo` */
	name?: string | null;
	/** The Plaid institution identifier */
	institution_id?: string | null;
} | null;

/** The details of an Item add in Link. */
export type PlaidLinkSessionItemAddResult = {
	/** Returned once a user has successfully linked their Item. */
	public_token?: string | null;
	/** A list of accounts attached to the connected Item. If Account Select is enabled via the developer dashboard, `accounts` will only include selected accounts. */
	accounts?: Array<PlaidLinkSessionSuccessMetadataAccount> | null;
	institution?: PlaidLinkSessionSuccessMetadataInstitution | null;
};

/** The details of a digital payroll income verification in Link. */
export type PlaidLinkSessionPayrollIncomeResult = {
	/** The number of paystubs retrieved from a payroll provider. */
	num_paystubs_retrieved?: number | null;
	/** The number of W-2s retrieved from a payroll provider. */
	num_w2s_retrieved?: number | null;
	institution?: PlaidLinkSessionSuccessMetadataInstitution | null;
};

/** The set of results for a Link session. */
export type PlaidLinkSessionResults = {
	/** The set of Item adds for the Link session. If you are not receiving this field and are instead receiving the deprecated `on_success` field, contact your account manager to update your integration. */
	item_add_results?: Array<PlaidLinkSessionItemAddResult> | null;
	/** The set of Plaid Check Item adds for the Link session. */
	cra_item_add_results?: Array<PlaidLinkSessionCraItemAddResult> | null;
	/** The set of Plaid Check Item updates for the Link session. */
	cra_update_results?: Array<PlaidLinkSessionCraUpdateResult> | null;
	/** The set of bank income verifications for the Link session. */
	bank_income_results?: Array<PlaidLinkSessionBankIncomeResult> | null;
	/** The set of payroll income verifications for the Link session. */
	payroll_income_results?: Array<PlaidLinkSessionPayrollIncomeResult> | null;
	document_income_results?: PlaidCreditSessionDocumentIncomeResult | null;
	cra_document_upload_results?: PlaidLinkSessionCraDocumentUploadResult | null;
	cra_report_results?: PlaidLinkSessionCraReportResult | null;
} | null;

/** An object representing an [onSuccess](https://plaid.com/docs/link/web/#onsuccess) callback from Link. This field is returned only for legacy integrations and is deprecated in favor of… */
export type PlaidLinkSessionSuccess = {
	/** Displayed once a user has successfully linked their Item. */
	public_token?: string | null;
	metadata?: PlaidLinkSessionSuccessMetadata | null;
} | null;

/** Displayed once a user has successfully linked their Item. */
export type PlaidLinkSessionSuccessMetadata = {
	institution?: PlaidLinkSessionSuccessMetadataInstitution | null;
	/** A list of accounts attached to the connected Item. If Account Select is enabled via the developer dashboard, `accounts` will only include selected accounts. */
	accounts?: Array<PlaidLinkSessionSuccessMetadataAccount> | null;
	/** A unique identifier associated with a user's actions and events through the Link flow. Include this identifier when opening a support ticket for faster turnaround. */
	link_session_id?: string | null;
	/** An identifier used to group related Layer sessions. */
	session_group_id?: string | null;
	transfer_status?: PlaidLinkSessionSuccessMetadataTransferStatus | null;
} | null;

/** An account attached to the connected Item. */
export type PlaidLinkSessionSuccessMetadataAccount = {
	/** The Plaid `account_id` */
	id?: string | null;
	/** The official account name */
	name?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts. It may also not match the mask that the bank displays to the user. */
	mask?: string | null;
	/** The account type. See the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full list of possible values */
	type?: string | null;
	/** The account subtype. See the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full list of possible values */
	subtype?: string | null;
	/** Indicates an Item's micro-deposit-based verification or database verification status. This field is only populated when using Auth and falling back to micro-deposit or database verification. Possible values are: `pending_automatic_verification`: The Item is pending automatic verification.… */
	verification_status?: string | null;
	/** If micro-deposit verification was being used, indicates the user's selection when asked if the account being verified is a `business` or `personal` account. This field is deprecated as Plaid no longer collects this information during the micro-deposit flow. To see whether an account is business… */
	class_type?: string | null;
};

/** An institution object. If the Item was created via Same-Day or Instant micro-deposit verification, `name` and `institution_id` will be omitted. */
export type PlaidLinkSessionSuccessMetadataInstitution = {
	/** The full institution name, such as `'Wells Fargo'` */
	name?: string | null;
	/** The Plaid institution identifier */
	institution_id?: string | null;
} | null;

/** The status of a transfer. Returned only when [Transfer UI](https://plaid.com/docs/transfer/using-transfer-ui) is implemented. - `COMPLETE` - The transfer was completed. - `INCOMPLETE` - The transfer could not be completed. For help, see [Troubleshooting… */
export type PlaidLinkSessionSuccessMetadataTransferStatus = string | null;

/** A map containing data used to highlight institutions in Link. */
export type PlaidLinkTokenCreateInstitutionData = {
	/** The routing number of the bank to highlight in Link. Note: in rare cases, a single routing number can be associated with multiple institutions, e.g. due to a brokerage using another institution to manage ACH on its sweep accounts. If this happens, the bank will not be highlighted in Link even if… */
	routing_number?: string | null;
	/** The Plaid institution ID of the institution to highlight in Link, such as `ins_56`. Takes precedence over `routing_number`; will fall back to `routing_number` (if provided) if the institution ID is unknown or unavailable for this Link session. This feature is in closed beta, please contact your… */
	institution_id?: string | null;
};

/** LinkTokenCreateResponse defines the response schema for `/link/token/create` */
export type PlaidLinkTokenCreateResponse = {
	/** A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`. */
	link_token?: string | null;
	/** The expiration date and time for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. By default, a `link_token` created to generate a `public_token` that will be exchanged for a new `access_token` expires after 4 hours, and a `link_token` created for an existing Item… */
	expiration?: string | null;
	request_id?: PlaidRequestID | null;
	/** A URL of a Plaid-hosted Link flow that will use the Link token returned by this request. Only present if the session is enabled for Hosted Link. To enable the session for Hosted Link, send a `hosted_link` object in the request. */
	hosted_link_url?: string | null;
	user_id?: PlaidNewUserID | null;
};

/** An object specifying the arguments originally provided to the `/link/token/create` call. */
export type PlaidLinkTokenGetMetadataResponse = {
	/** The `products` specified in the `/link/token/create` call. */
	initial_products?: Array<PlaidProducts> | null;
	/** The `webhook` specified in the `/link/token/create` call. */
	webhook?: string | null;
	/** The `country_codes` specified in the `/link/token/create` call. */
	country_codes?: Array<PlaidCountryCode> | null;
	/** The `language` specified in the `/link/token/create` call. */
	language?: string | null;
	institution_data?: PlaidLinkTokenCreateInstitutionData | null;
	account_filters?: PlaidAccountFiltersResponse | null;
	/** The `redirect_uri` specified in the `/link/token/create` call. */
	redirect_uri?: string | null;
	/** The `client_name` specified in the `/link/token/create` call. */
	client_name?: string | null;
};

/** LinkTokenGetResponse defines the response schema for `/link/token/get` */
export type PlaidLinkTokenGetResponse = {
	/** A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`. */
	link_token?: string | null;
	/** The creation timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The expiration timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	expiration?: string | null;
	/** Information about Link sessions created using this `link_token`. Session data will be provided for up to six hours after the session has ended. */
	link_sessions?: Array<PlaidLinkTokenGetSessionsResponse> | null;
	metadata?: PlaidLinkTokenGetMetadataResponse | null;
	user_id?: PlaidNewUserID | null;
	request_id?: PlaidRequestID | null;
};

/** An object containing information about a link session. Session data will be provided for up to six hours after the session has ended. */
export type PlaidLinkTokenGetSessionsResponse = {
	/** The unique ID for the link session. */
	link_session_id?: string | null;
	/** The timestamp at which the link session was first started, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	started_at?: string | null;
	/** The timestamp at which the link session was finished, if available, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	finished_at?: string | null;
	on_success?: PlaidLinkSessionSuccess | null;
	on_exit?: PlaidLinkSessionExitDeprecated | null;
	exit?: PlaidLinkSessionExit | null;
	/** List of customer-related Link events */
	events?: Array<PlaidLinkEvent> | null;
	results?: PlaidLinkSessionResults | null;
};

/** Valid account subtypes for loan accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-loan). */
export type PlaidLoanAccountSubtype = string;

/** An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
export type PlaidLoanAccountSubtypes = Array<PlaidLoanAccountSubtype>;

/** The frequency at which interest is compounded. */
export type PlaidLoanCompoundingPeriod = string | null;

/** Insights into loan disbursement transactions received by the user, tracking incoming funds from loan providers. */
export type PlaidLoanDisbursementsIndicators = {
	/** The total value of inflow transactions categorized as `LOAN_DISBURSEMENTS`, across all the accounts in the report within the requested time window. */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
	/** Detailed categories view of all the transactions that fall into the `LOAN_DISBURSEMENTS` credit category within the given time window, across all the accounts in the report. */
	category_details?: Array<PlaidCategoryExpenses> | null;
	monthly_average?: PlaidMonthlyAverage | null;
	/** Up to 3 top service providers that the user had the most transactions for in the given time window, in descending order of total spend. If the user has not received money from any provider in the given time window, this list will be empty. */
	top_providers?: Array<string> | null;
	/** The total number of transactions that fall into the `LOAN_DISBURSEMENTS` credit category, across all the accounts in the report. */
	transactions_count?: number | null;
	/** The monthly summaries of the transactions that fall into the `LOAN_DISBURSEMENTS` category within the given time window, across all the accounts in the report. */
	monthly_summaries?: Array<PlaidMonthlySummary> | null;
	/** The number of days since the last transaction that falls into the `LOAN_DISBURSEMENTS` credit category, across all the accounts in the report. */
	days_since_last_occurrence?: number | null;
	/** The percentage of the user's monthly inflows that was received on transactions that fall into the `LOAN_DISBURSEMENTS` credit category within the given time window, across all the accounts in the report. For example, a value of 100 indicates that 100% of the inflows were spent on transactions… */
	percentage_of_income?: number | null;
} | null;

/** A filter to apply to `loan`-type accounts */
export type PlaidLoanFilter = {
	account_subtypes?: PlaidLoanAccountSubtypes | null;
};

/** Information about the interest rate on a loan or line of credit. */
export type PlaidLoanInterestRate = {
	/** The interest rate percentage. */
	percentage?: number | null;
	type?: PlaidLoanInterestRateType | null;
} | null;

/** The type of interest rate. */
export type PlaidLoanInterestRateType = string | null;

/** Contains details about a closed-end loan account. */
export type PlaidLoanLiability = {
	/** The ID of the account that this liability belongs to. */
	account_id?: string | null;
	/** The account number of the loan. For some institutions, this may be a masked version of the number (e.g., the last 4 digits instead of the entire number). */
	account_number?: string | null;
	interest_rate?: PlaidLoanInterestRate | null;
	/** The outstanding principal balance of the loan. */
	principal_balance?: number | null;
	/** The original principal amount of the loan. */
	origination_principal_amount?: number | null;
	/** The date on which the loan was originated, in ISO 8601 format (YYYY-MM-DD). */
	origination_date?: string | null;
	/** The length of the loan term in months. */
	loan_term_months?: number | null;
	/** The date on which the loan is scheduled to be fully paid, in ISO 8601 format (YYYY-MM-DD). */
	maturity_date?: string | null;
	/** The total number of payments scheduled for the loan. */
	payment_count?: number | null;
	payment_frequency?: PlaidLoanPaymentFrequency | null;
	/** The amount of the next scheduled payment. */
	next_payment_amount?: number | null;
	/** The due date of the next payment, in ISO 8601 format (YYYY-MM-DD). */
	next_payment_due_date?: string | null;
	/** The amount of the most recent payment. */
	last_payment_amount?: number | null;
	/** The date of the most recent payment, in ISO 8601 format (YYYY-MM-DD). */
	last_payment_date?: string | null;
	/** The amount required to fully pay off the loan. */
	payoff_amount?: number | null;
	/** The year-to-date interest paid on the loan. */
	ytd_interest_paid?: number | null;
	compounding_period?: PlaidLoanCompoundingPeriod | null;
};

/** The frequency at which payments are scheduled. */
export type PlaidLoanPaymentFrequency = string | null;

/** Insights into loan payment transactions made by the user, tracking outgoing payments to loan providers. */
export type PlaidLoanPaymentsIndicators = {
	/** The total value of outflow transactions categorized as `LOAN_PAYMENTS`, across all the accounts in the report within the requested time window. */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
	monthly_average?: PlaidMonthlyAverage | null;
	/** Detailed categories view of all the transactions that fall into the `LOAN_PAYMENTS` credit category within the given time window, across all the accounts in the report. */
	category_details?: Array<PlaidCategoryExpenses> | null;
	/** Up to 3 top service providers that the user had the most transactions for in the given time window, in descending order of total spend. If the user has not spent money on any provider in the given time window, this list will be empty. */
	top_providers?: Array<string> | null;
	/** The total number of transactions that fall into the `LOAN_PAYMENTS` credit category, across all the accounts in the report. */
	transactions_count?: number | null;
	/** The monthly summaries of the transactions that fall into the `LOAN_PAYMENTS` credit category within the given time window, across all the accounts in the report. */
	monthly_summaries?: Array<PlaidMonthlySummary> | null;
	/** The number of days since the last transaction that falls into the `LOAN_PAYMENTS` credit category, across all the accounts in the report. */
	days_since_last_occurrence?: number | null;
	/** The percentage of the user's monthly inflows that was spent on transactions that fall into the `LOAN_PAYMENTS` credit category within the given time window, across all the accounts in the report. For example, a value of 100 indicates that 100% of the inflows were spent on transactions that fall… */
	percentage_of_income?: number | null;
} | null;

/** A representation of where a transaction took place. Location data is provided only for transactions at physical locations, not for online transactions. Location data availability depends primarily on the merchant and is most likely to be populated for transactions at large retail chains; small,… */
export type PlaidLocation = {
	/** The street address where the transaction occurred. */
	address?: string | null;
	/** The city where the transaction occurred. */
	city?: string | null;
	/** The region or state where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `state`. */
	region?: string | null;
	/** The postal code where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `zip`. */
	postal_code?: string | null;
	/** The ISO 3166-1 alpha-2 country code where the transaction occurred. */
	country?: string | null;
	/** The latitude where the transaction occurred. */
	lat?: number | null;
	/** The longitude where the transaction occurred. */
	lon?: number | null;
	/** The merchant defined store number where the transaction occurred. */
	store_number?: string | null;
};

/** Summary object reflecting the match result of the associated data */
export type PlaidMatchSummary = {
	summary?: PlaidMatchSummaryCode | null;
};

/** An enum indicating the match type between data provided by user and data checked against an external data source. `match` indicates that the provided input data was a strong match against external data. `partial_match` indicates the data approximately matched against external data. For example,… */
export type PlaidMatchSummaryCode = string;

/** The monthly average amount calculated by dividing the total by the number of calendar months in the time period. */
export type PlaidMonthlyAverage = {
	/** The monthly average amount of all the aggregated transactions of the given category, across all the accounts for the given time window. The average is calculated by dividing the total amount of the transactions by the number of calendar months in the given time window. */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the amount. Always `null` if `iso_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s. */
	unofficial_currency_code?: string | null;
} | null;

/** Monthly summary of transactions within a specific time period, showing aggregated amounts. */
export type PlaidMonthlySummary = {
	/** The start date of the month for the given report time window. Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The end date of the month for the given report time window. Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	end_date?: string | null;
	total_amount?: PlaidAmountWithCurrency | null;
} | null;

/** Object containing metadata about the interest rate for the mortgage. */
export type PlaidMortgageInterestRate = {
	/** Percentage value (interest rate of current mortgage, not APR) of interest payable on a loan. */
	percentage?: number | null;
	/** The type of interest charged (fixed or variable). */
	type?: string | null;
};

/** Contains details about a mortgage account. */
export type PlaidMortgageLiability = {
	/** The ID of the account that this liability belongs to. */
	account_id?: string | null;
	/** The account number of the loan. */
	account_number?: string | null;
	/** The current outstanding amount charged for late payment. */
	current_late_fee?: number | null;
	/** Total amount held in escrow to pay taxes and insurance on behalf of the borrower. */
	escrow_balance?: number | null;
	/** Indicates whether the borrower has private mortgage insurance in effect. */
	has_pmi?: boolean | null;
	/** Indicates whether the borrower will pay a penalty for early payoff of mortgage. */
	has_prepayment_penalty?: boolean | null;
	interest_rate?: PlaidMortgageInterestRate | null;
	/** The amount of the last payment. */
	last_payment_amount?: number | null;
	/** The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	last_payment_date?: string | null;
	/** Description of the type of loan, for example `conventional`, `fixed`, or `variable`. This field is provided directly from the loan servicer and does not have an enumerated set of possible values. */
	loan_type_description?: string | null;
	/** Full duration of mortgage as at origination (e.g. `10 year`). */
	loan_term?: string | null;
	/** Original date on which mortgage is due in full. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	maturity_date?: string | null;
	/** The amount of the next payment. */
	next_monthly_payment?: number | null;
	/** The due date for the next payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	next_payment_due_date?: string | null;
	/** The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	origination_date?: string | null;
	/** The original principal balance of the mortgage. */
	origination_principal_amount?: number | null;
	/** Amount of loan (principal + interest) past due for payment. */
	past_due_amount?: number | null;
	property_address?: PlaidMortgagePropertyAddress | null;
	/** The year to date (YTD) interest paid. */
	ytd_interest_paid?: number | null;
	/** The YTD principal paid. */
	ytd_principal_paid?: number | null;
};

/** Object containing fields describing property address. */
export type PlaidMortgagePropertyAddress = {
	/** The city name. */
	city?: string | null;
	/** The ISO 3166-1 alpha-2 country code. */
	country?: string | null;
	/** The five or nine digit postal code. */
	postal_code?: string | null;
	/** The region or state (example "NC"). */
	region?: string | null;
	/** The full street address (example "564 Main Street, Apt 15"). */
	street?: string | null;
};

/** Object containing risk signals and relevant metadata for a set of uploaded documents */
export type PlaidMultiDocumentRiskSignal = {
	/** Array of objects containing attributes that could indicate if a document is fraudulent */
	document_references?: Array<PlaidRiskSignalDocumentReference> | null;
	/** Array of attributes that indicate whether or not there is fraud risk with a set of documents */
	risk_signals?: Array<PlaidDocumentRiskSignal> | null;
};

/** Score found by matching name provided by the API with the name on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled. */
export type PlaidNameMatchScore = {
	/** Match score for name. 100 is a perfect score, 99-85 means a strong match, 84-70 is a partial match, any score less than 70 is a mismatch. Typically, the match threshold should be set to a score of 70 or higher. If the name is missing from either the API or financial institution, this is null. */
	score?: number | null;
	/** first or last name completely matched, likely a family member */
	is_first_name_or_last_name_match?: boolean | null;
	/** nickname matched, example Jennifer and Jenn. */
	is_nickname_match?: boolean | null;
	/** Is `true` if Plaid determined that one of the names being compared is a business name and scored the pair using its business name matching algorithm. Detection is based on business keywords (such as `LLC`, `INC`, `LTD`, `DBA`, `COMPANY`, or `BUSINESS`) appearing in either name, or on either name… */
	is_business_name_detected?: boolean | null;
};

/** Insights into negative balance occurrences, including frequency, duration, and minimum balance details. */
export type PlaidNegativeBalanceInsights = {
	/** The number of days since the last transaction that caused any account in the report to have a negative balance. This value is inclusive of the date of the last negative balance, meaning that if the last negative balance occurred today, this value will be `0`. */
	days_since_last_occurrence?: number | null;
	/** The number of aggregated days that the accounts in the report has had a negative balance within the given time window. */
	days_with_negative_balance?: number | null;
	minimum_balance?: PlaidAmountWithCurrency | null;
	/** The summary of the negative balance occurrences for this account. If the user has not had a negative balance in the account in the given time window, this list will be empty. */
	occurrences?: Array<PlaidNegativeBalanceOccurrence> | null;
} | null;

/** Details about a specific occurrence of a negative balance period, including start and end dates. */
export type PlaidNegativeBalanceOccurrence = {
	/** The date of the first transaction that caused the account to have a negative balance. The date will be returned in an ISO 8601 format (YYYY-MM-DD). */
	start_date?: string | null;
	/** The date of the last transaction that caused the account to have a negative balance. The date will be returned in an ISO 8601 format (YYYY-MM-DD). This date is inclusive, meaning that this was the last date that the account had a negative balance. */
	end_date?: string | null;
	minimum_balance?: PlaidAmountWithCurrency | null;
} | null;

/** A unique user identifier, created by `/user/create`. Integrations that began using `/user/create` after December 10, 2025 use this field to identify a user instead of the `user_token`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis). */
export type PlaidNewUserID = string;

/** Identifying information for transferring holdings to an investment account via ACATS. */
export type PlaidNumbersACATS = {
	/** The Plaid account ID associated with the account numbers */
	account_id?: string | null;
	/** The full account number for the account */
	account?: string | null;
	/** Identifiers for the clearinghouses that are associated with the account in order of relevance. If this array is empty, call `/institutions/get_by_id` with the `item.institution_id` to get the DTC number. */
	dtc_numbers?: Array<string> | null;
};

/** Identifying information for transferring money to or from a US account via ACH or wire transfer. */
export type PlaidNumbersACH = {
	/** The Plaid account ID associated with the account numbers */
	account_id?: string | null;
	/** The ACH account number for the account. May be `null` for some non-depository accounts, but is never `null` for depository accounts. At certain institutions, including Chase, PNC, and US Bank, you will receive a "tokenized" account number, which is not the user's actual account number. For… */
	account?: string | null;
	/** Indicates whether the account number is tokenized by the institution. For important details on how tokenized account numbers may impact your integration, see [Tokenized account numbers](https://plaid.com/docs/auth/#tokenized-account-numbers). */
	is_tokenized_account_number?: boolean | null;
	/** The ACH routing number for the account. May be `null` for some non-depository accounts, but is never `null` for depository accounts. For more information, see [Tokenized account numbers](https://plaid.com/docs/auth/#tokenized-account-numbers). */
	routing?: string | null;
	/** The wire transfer routing number for the account. This field is only populated if the institution is known to use a separate wire transfer routing number. Many institutions do not have a separate wire routing number and use the ACH routing number for wires instead. It is recommended to have the… */
	wire_routing?: string | null;
	/** Whether the account supports ACH transfers into the account */
	can_transfer_in?: boolean | null;
	/** Whether the account supports ACH transfers out of the account */
	can_transfer_out?: boolean | null;
};

/** Identifying information for transferring holdings to an investment account via ATON. */
export type PlaidNumbersATON = {
	/** The Plaid account ID associated with the account numbers */
	account_id?: string | null;
	/** The full account number for the account */
	account?: string | null;
};

/** Identifying information for transferring money to or from a UK bank account via Bacs. */
export type PlaidNumbersBACS = {
	/** The Plaid account ID associated with the account numbers */
	account_id?: string | null;
	/** The Bacs account number for the account */
	account?: string | null;
	/** The Bacs sort code for the account */
	sort_code?: string | null;
};

/** Identifying information for transferring money to or from a Canadian bank account via EFT. */
export type PlaidNumbersEFT = {
	/** The Plaid account ID associated with the account numbers */
	account_id?: string | null;
	/** The EFT account number for the account. May be `null` for some non-depository accounts, but is never `null` for depository accounts. */
	account?: string | null;
	/** The EFT institution number for the account */
	institution?: string | null;
	/** The EFT branch number for the account */
	branch?: string | null;
};

/** International Bank Account Number (IBAN). */
export type PlaidNumbersIBAN = string;

/** International Bank Account Number (IBAN). */
export type PlaidNumbersIBANNullable = PlaidNumbersIBAN | null;

/** Identifying information for transferring money to or from an international bank account via wire transfer. */
export type PlaidNumbersInternational = {
	/** The Plaid account ID associated with the account numbers */
	account_id?: string | null;
	/** The International Bank Account Number (IBAN) for the account. May be `null` if only the BIC is available. */
	iban?: string | null;
	/** The Business Identifier Code (BIC) for the account. May be `null` if only the IBAN is available. */
	bic?: string | null;
};

/** Account numbers using the International Bank Account Number and BIC/SWIFT code format. */
export type PlaidNumbersInternationalIBAN = {
	iban?: PlaidNumbersIBAN | null;
	/** The Business Identifier Code, also known as SWIFT code, for this bank account. */
	bic?: string | null;
} | null;

/** Identifying information for transferring holdings from a 401k account to another 401k account or IRA via the manual 401k rollover process. */
export type PlaidNumbersRetirement401k = {
	/** The Plaid account ID associated with the account numbers */
	account_id?: string | null;
	/** The plan number for the employer's 401k retirement plan */
	plan?: string | null;
	/** The full account number for the account */
	account?: string | null;
};

/** Access token for OAuth */
export type PlaidOAuthAccessToken = string;

/** OAuth token introspect response */
export type PlaidOAuthIntrospectResponse = {
	/** Boolean indicator of whether or not the presented token is currently active. A `true` value indicates that the token has been issued, has not been revoked, and is within the time window of validity. */
	active?: boolean | null;
	scope?: PlaidOAuthScope | null;
	client_id?: PlaidAPIClientID | null;
	/** Expiration time as UNIX timestamp since January 1 1970 UTC */
	exp?: number | null;
	/** Issued at time as UNIX timestamp since January 1 1970 UTC */
	iat?: number | null;
	/** Subject of the token */
	sub?: string | null;
	/** Audience of the token */
	aud?: string | null;
	/** Issuer of the token */
	iss?: string | null;
	/** Type of the token */
	token_type?: string | null;
	/** User ID of the token */
	user_id?: string | null;
	request_id?: PlaidRequestID | null;
};

/** Refresh token for OAuth */
export type PlaidOAuthRefreshToken = string;

/** Successful OAuth token revoke response */
export type PlaidOAuthRevokeResponse = {
	request_id?: PlaidRequestID | null;
};

/** A space-separated list of scopes associated with this token, in the format described in [https://datatracker.ietf.org/doc/html/rfc6749#section-3.3](https://datatracker.ietf.org/doc/html/rfc6749#section-3.3). Currently accepted values are: `user:read` allows reading user data. `user:write` allows… */
export type PlaidOAuthScope = string;

/** OAuth token grant success response */
export type PlaidOAuthTokenResponse = {
	access_token?: PlaidOAuthAccessToken | null;
	refresh_token?: PlaidOAuthRefreshToken | null;
	/** The type of the returned token. `Bearer` for OAuth access tokens. */
	token_type?: string | null;
	/** Time remaining in seconds before expiration. */
	expires_in?: number | null;
	request_id?: PlaidRequestID | null;
};

/** The type of transfer. Valid values are `debit` or `credit`. A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account. This field is omitted for Plaid Ledger Sweep events. */
export type PlaidOmittableTransferType = string;

/** Details about the option security. For the Sandbox environment, this data is currently only available if the Item is using a [custom Sandbox user](https://plaid.com/docs/sandbox/user-custom/) and the `ticker_symbol` field of the custom security follows the [OCC Option… */
export type PlaidOptionContract = {
	/** The type of this option contract. It is one of: `put`: for Put option contracts `call`: for Call option contracts */
	contract_type?: string | null;
	/** The expiration date for this option contract, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	expiration_date?: string | null;
	/** The strike price for this option contract, per share of security. */
	strike_price?: number | null;
	/** The ticker of the underlying security for this option contract. */
	underlying_security_ticker?: string | null;
} | null;

/** Originator and their status. */
export type PlaidOriginator = {
	/** Originator's client ID. */
	client_id?: string | null;
	transfer_diligence_status?: PlaidTransferDiligenceStatus | null;
};

/** Insights into unusually large transactions that exceed typical spending patterns for the account. */
export type PlaidOutlierTransactionsInsights = {
	/** The total number of transactions whose value is above the threshold of normal amounts for a given account. */
	transactions_count?: number | null;
	total_amount?: PlaidAmountWithCurrency | null;
	/** Up to 3 top categories of expenses in this group. */
	top_categories?: Array<PlaidCategoryExpenses> | null;
} | null;

/** Data returned from the financial institution about the owner or owners of an account. Only the `names` array must be non-empty. */
export type PlaidOwner = {
	/** A list of names associated with the account by the financial institution. In the case of a joint account, Plaid will make a best effort to report the names of all account holders. If an Item contains multiple accounts with different owner names, some institutions will report all names associated… */
	names?: Array<string> | null;
	/** A list of phone numbers associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution. */
	phone_numbers?: Array<PlaidPhoneNumber> | null;
	/** A list of email addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution. */
	emails?: Array<PlaidEmail> | null;
	/** Data about the various addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution. */
	addresses?: Array<PlaidAddress> | null;
};

/** How an asset is owned. `association`: Ownership by a corporation, partnership, or unincorporated association, including for-profit and not-for-profit organizations. `individual`: Ownership by an individual. `joint`: Joint ownership by multiple parties. `trust`: Ownership by a revocable or… */
export type PlaidOwnershipType = string | null;

/** Field describing whether the associated address is a post office box. Will be `yes` when a P.O. box is detected, `no` when Plaid confirmed the address is not a P.O. box, and `no_data` when Plaid was not able to determine if the address is a P.O. box. */
export type PlaidPOBoxStatus = string;

/** Information about the student's eligibility in the Public Service Loan Forgiveness program. This is only returned if the institution is FedLoan (`ins_116527`). Since FedLoan no longer services student loans, this field is no longer returned. */
export type PlaidPSLFStatus = {
	/** The estimated date borrower will have completed 120 qualifying monthly payments. Returned in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	estimated_eligibility_date?: string | null;
	/** The number of qualifying payments that have been made. */
	payments_made?: number | null;
	/** The number of qualifying payments remaining. */
	payments_remaining?: number | null;
};

/** An object representing the deduction line items for the pay period */
export type PlaidPayStubDeductionsBreakdown = {
	/** Raw amount of the deduction */
	current_amount?: number | null;
	/** Description of the deduction line item */
	description?: string | null;
	/** The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** The year-to-date amount of the deduction */
	ytd_amount?: number | null;
};

/** An object representing the total deductions for the pay period */
export type PlaidPayStubDeductionsTotal = {
	/** Raw amount of the deduction */
	current_amount?: number | null;
	/** The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** The year-to-date total amount of the deductions */
	ytd_amount?: number | null;
};

/** Information about the accounts that the payment was distributed to. */
export type PlaidPayStubDistributionBreakdown = {
	/** Name of the account for the given distribution. */
	account_name?: string | null;
	/** The name of the bank that the payment is being deposited to. */
	bank_name?: string | null;
	/** The amount distributed to this account. */
	current_amount?: number | null;
	/** The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. */
	mask?: string | null;
	/** Type of the account that the paystub was sent to (e.g. 'checking'). */
	type?: string | null;
	/** The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
};

/** An object representing the earnings line items for the pay period. */
export type PlaidPayStubEarningsBreakdown = {
	canonical_description?: PlaidPayStubEarningsBreakdownCanonicalDescription | null;
	/** Raw amount of the earning line item. */
	current_amount?: number | null;
	/** Description of the earning line item. */
	description?: string | null;
	/** Number of hours applicable for this earning. */
	hours?: number | null;
	/** The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** Hourly rate applicable for this earning. */
	rate?: number | null;
	/** The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** The year-to-date amount of the line item. */
	ytd_amount?: number | null;
};

/** Commonly used term to describe the earning line item. */
export type PlaidPayStubEarningsBreakdownCanonicalDescription = string | null;

/** An object representing both the current pay period and year to date amount for an earning category. */
export type PlaidPayStubEarningsTotal = {
	/** Total amount of the earnings for this pay period. */
	current_amount?: number | null;
	/** Total number of hours worked for this pay period. */
	hours?: number | null;
	/** The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** The total year-to-date amount of the earnings. */
	ytd_amount?: number | null;
};

/** Details about the pay period. */
export type PlaidPayStubPayPeriodDetails = {
	/** The amount of the paycheck. */
	pay_amount?: number | null;
	distribution_breakdown?: Array<PlaidPayStubDistributionBreakdown> | null;
	/** The date on which the pay period ended, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd"). */
	end_date?: string | null;
	/** Total earnings before tax/deductions. */
	gross_earnings?: number | null;
	/** The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The date on which the pay stub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd"). */
	pay_date?: string | null;
	/** The frequency at which an individual is paid. */
	pay_frequency?: string | null;
	pay_basis?: PlaidCreditPayStubPayBasisType | null;
	/** The date on which the pay period started, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd"). */
	start_date?: string | null;
	/** The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
};

/** Taxpayer ID of the individual receiving the paystub. */
export type PlaidPayStubTaxpayerID = {
	/** Type of ID, e.g. 'SSN'. */
	id_type?: string | null;
	/** ID mask; i.e. last 4 digits of the taxpayer ID. */
	id_mask?: string | null;
};

/** The amount and currency of a payment */
export type PlaidPaymentAmount = {
	currency?: PlaidPaymentAmountCurrency | null;
	/** The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`. */
	value?: number | null;
};

/** The ISO-4217 currency code of the payment. For standing orders and payment consents, `"GBP"` must be used. For Poland, Denmark, Sweden and Norway, only the local currency is currently supported. */
export type PlaidPaymentAmountCurrency = string;

/** The amount and currency of a payment */
export type PlaidPaymentAmountNullable = {
	currency?: PlaidPaymentAmountCurrency | null;
	/** The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. */
	value?: number | null;
} | null;

/** The amount and currency of a payment */
export type PlaidPaymentAmountRefunded = PlaidPaymentAmountNullable &
	Record<string, PlaidJsonValue>;

/** The channel used to make a payment. `online:` transactions that took place online. `in store:` transactions that were made at a physical location. `other:` transactions that relate to banks, e.g. fees or deposits. */
export type PlaidPaymentChannel = string;

/** Maximum amount of a single payment initiated using the payment consent. */
export type PlaidPaymentConsentMaxPaymentAmount = PlaidPaymentAmount;

/** Where the payment consent period should start. If the institution is Monzo, only `CONSENT` alignments are supported. `CALENDAR`: line up with a calendar. `CONSENT`: on the date of consent creation. */
export type PlaidPaymentConsentPeriodicAlignment = string;

/** Defines consent payments limitations per period. */
export type PlaidPaymentConsentPeriodicAmount = {
	amount?: PlaidPaymentConsentPeriodicAmountAmount | null;
	interval?: PlaidPaymentConsentPeriodicInterval | null;
	alignment?: PlaidPaymentConsentPeriodicAlignment | null;
};

/** Maximum cumulative amount for all payments in the specified interval. */
export type PlaidPaymentConsentPeriodicAmountAmount = PlaidPaymentAmount;

/** Payment consent periodic interval. */
export type PlaidPaymentConsentPeriodicInterval = string;

/** Life span for the payment consent. After the `to` date the payment consent expires and can no longer be used for payment initiation. */
export type PlaidPaymentConsentValidDateTime = {
	/** The date and time from which the consent should be active, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	from?: string | null;
	/** The date and time at which the consent expires, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	to?: string | null;
} | null;

/** The optional address of the payment recipient's bank account. Required by most institutions outside of the UK. */
export type PlaidPaymentInitiationAddress = {
	/** An array of length 1-2 representing the street address where the recipient is located. Maximum of 70 characters. */
	street?: Array<string> | null;
	/** The city where the recipient is located. Maximum of 35 characters. */
	city?: string | null;
	/** The postal code where the recipient is located. Maximum of 16 characters. */
	postal_code?: string | null;
	/** The ISO 3166-1 alpha-2 country code where the recipient is located. */
	country?: string | null;
} | null;

/** PaymentInitiationConsent defines a payment initiation consent. */
export type PlaidPaymentInitiationConsent = {
	/** The consent ID. */
	consent_id?: string | null;
	status?: PlaidPaymentInitiationConsentStatus | null;
	/** Consent creation timestamp, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The ID of the recipient the payment consent is for. */
	recipient_id?: string | null;
	/** A reference for the payment consent. */
	reference?: string | null;
	constraints?: PlaidPaymentInitiationConsentConstraints | null;
	/** Deprecated, use the 'type' field instead. */
	scopes?: Array<PlaidPaymentInitiationConsentScope> | null;
	type?: PlaidPaymentInitiationConsentType | null;
	payer_details?: PlaidExternalPaymentRefundDetails | null;
};

/** Limitations that will be applied to payments initiated using the payment consent. */
export type PlaidPaymentInitiationConsentConstraints = {
	valid_date_time?: PlaidPaymentConsentValidDateTime | null;
	max_payment_amount?: PlaidPaymentConsentMaxPaymentAmount | null;
	/** A list of amount limitations per period of time. */
	periodic_amounts?: Array<PlaidPaymentConsentPeriodicAmount> | null;
};

/** PaymentInitiationConsentCreateResponse defines the response schema for `/payment_initiation/consent/create` */
export type PlaidPaymentInitiationConsentCreateResponse = {
	/** A unique ID identifying the payment consent. */
	consent_id?: string | null;
	status?: PlaidPaymentInitiationConsentStatus | null;
	request_id?: PlaidRequestID | null;
};

/** PaymentInitiationConsentGetResponse defines the response schema for `/payment_initiation/consent/get` */
export type PlaidPaymentInitiationConsentGetResponse =
	PlaidPaymentInitiationConsent & {
		request_id?: PlaidRequestID | null;
	};

/** PaymentInitiationConsentPaymentExecuteResponse defines the response schema for `/payment_initiation/consent/payment/execute` */
export type PlaidPaymentInitiationConsentPaymentExecuteResponse = {
	/** A unique ID identifying the payment */
	payment_id?: string | null;
	status?: PlaidPaymentInitiationPaymentStatus | null;
	request_id?: PlaidRequestID | null;
	error?: PlaidPlaidError | null;
};

/** PaymentInitiationConsentRevokeResponse defines the response schema for `/payment_initiation/consent/revoke` */
export type PlaidPaymentInitiationConsentRevokeResponse = {
	request_id?: PlaidRequestID | null;
};

/** This field is deprecated in favor of the consent `type` field. Consents are required to have a single type. Payment consent scope. Defines possible directions for payments made with the given consent. `ME_TO_ME`: Allows moving money between accounts owned by the same user. `EXTERNAL`: Allows… */
export type PlaidPaymentInitiationConsentScope = string;

/** The status of the payment consent. `UNAUTHORISED`: Consent created, but requires user authorisation. `REJECTED`: Consent authorisation was rejected by the bank. `AUTHORISED`: Consent is active and ready to be used. `REVOKED`: Consent has been revoked and can no longer be used. `EXPIRED`: Consent… */
export type PlaidPaymentInitiationConsentStatus = string;

/** Payment consent type. Defines possible use case for payments made with the given consent. `SWEEPING`: Allows moving money between accounts owned by the same user. `COMMERCIAL`: Allows initiating payments from the user's account to third parties. */
export type PlaidPaymentInitiationConsentType = string;

/** A mapping of currency to maximum payment amount (denominated in the smallest unit of currency) supported by the institution. Example: `{"GBP": "10000"}` */
export type PlaidPaymentInitiationMaximumPaymentAmount = {
	[key: string]: string;
};

/** Metadata that captures what specific payment configurations an institution supports when making Payment Initiation requests. */
export type PlaidPaymentInitiationMetadata = {
	/** Indicates whether the institution supports payments from a different country. */
	supports_international_payments?: boolean | null;
	/** Indicates whether the institution supports SEPA Instant payments. */
	supports_sepa_instant?: boolean | null;
	maximum_payment_amount?: PlaidPaymentInitiationMaximumPaymentAmount | null;
	/** Indicates whether the institution supports returning refund details when initiating a payment. */
	supports_refund_details?: boolean | null;
	standing_order_metadata?: PlaidPaymentInitiationStandingOrderMetadata | null;
	/** Indicates whether the institution supports payment consents. */
	supports_payment_consents?: boolean | null;
	/** Indicates whether the institution supports commercial variable recurring payment (cVRP) consents. */
	supports_commercial_payment_consents?: boolean | null;
} | null;

/** PaymentInitiationPayment defines a payment initiation payment */
export type PlaidPaymentInitiationPayment = {
	/** The ID of the payment. Like all Plaid identifiers, the `payment_id` is case sensitive. */
	payment_id?: string | null;
	amount?: PlaidPaymentAmount | null;
	status?: PlaidPaymentInitiationPaymentStatus | null;
	/** The ID of the recipient */
	recipient_id?: string | null;
	/** A reference for the payment. */
	reference?: string | null;
	/** The value of the reference sent to the bank after adjustment to pass bank validation rules. */
	adjusted_reference?: string | null;
	/** The date and time of the last time the `status` was updated, in ISO 8601 format */
	last_status_update?: string | null;
	schedule?: PlaidExternalPaymentScheduleGet | null;
	refund_details?: PlaidExternalPaymentRefundDetails | null;
	bacs?: PlaidSenderBACSNullable | null;
	/** The International Bank Account Number (IBAN) for the sender, if specified in the `/payment_initiation/payment/create` call. */
	iban?: string | null;
	/** Refund IDs associated with the payment. */
	refund_ids?: Array<string> | null;
	amount_refunded?: PlaidPaymentAmountRefunded | null;
	/** The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests. */
	wallet_id?: string | null;
	scheme?: PlaidPaymentScheme | null;
	adjusted_scheme?: PlaidPaymentScheme | null;
	/** The payment consent ID that this payment was initiated with. Is present only when payment was initiated using the payment consent. */
	consent_id?: string | null;
	/** The transaction ID that this payment is associated with, if any. This is present only when a payment was initiated using virtual accounts. */
	transaction_id?: string | null;
	/** A unique identifier assigned by Plaid to each payment for tracking and reconciliation purposes. Note: Not all banks handle `end_to_end_id` consistently. To ensure accurate matching, clients should convert both the incoming `end_to_end_id` and the one provided by Plaid to the same case (either… */
	end_to_end_id?: string | null;
	error?: PlaidPlaidError | null;
};

/** PaymentInitiationPaymentCreateResponse defines the response schema for `/payment_initiation/payment/create` */
export type PlaidPaymentInitiationPaymentCreateResponse = {
	/** A unique ID identifying the payment */
	payment_id?: string | null;
	status?: PlaidPaymentInitiationPaymentCreateStatus | null;
	request_id?: PlaidRequestID | null;
};

/** For a payment returned by this endpoint, there is only one possible value: `PAYMENT_STATUS_INPUT_NEEDED`: The initial phase of the payment */
export type PlaidPaymentInitiationPaymentCreateStatus = string;

/** PaymentInitiationPaymentGetResponse defines the response schema for `/payment_initiation/payment/get` */
export type PlaidPaymentInitiationPaymentGetResponse =
	PlaidPaymentInitiationPayment & {
		/** The Plaid institution ID of the end user's financial institution from which the payment was initiated, such as `ins_61`. `null` if the institution is not known, for example when the end user has not linked an account. A later request may return a value. */
		institution_id?: string | null;
		request_id?: PlaidRequestID | null;
	};

/** PaymentInitiationPaymentListResponse defines the response schema for `/payment_initiation/payment/list` */
export type PlaidPaymentInitiationPaymentListResponse = {
	/** An array of payments that have been created, associated with the given `client_id`. */
	payments?: Array<PlaidPaymentInitiationPayment> | null;
	/** The value that, when used as the optional `cursor` parameter to `/payment_initiation/payment/list`, will return the next unreturned payment as its first payment. */
	next_cursor?: string | null;
	request_id?: PlaidRequestID | null;
};

/** PaymentInitiationPaymentReverseResponse defines the response schema for `/payment_initiation/payment/reverse` */
export type PlaidPaymentInitiationPaymentReverseResponse = {
	/** A unique ID identifying the refund */
	refund_id?: string | null;
	status?: PlaidWalletTransactionStatus | null;
	request_id?: PlaidRequestID | null;
};

/** The status of the payment. Core lifecycle statuses: **`PAYMENT_STATUS_INPUT_NEEDED`**: Transitional. The payment is awaiting user input to continue processing. It may re-enter this state if additional input is required. **`PAYMENT_STATUS_AUTHORISING`:** Transitional. The payment is being… */
export type PlaidPaymentInitiationPaymentStatus = string;

/** PaymentInitiationRecipient defines a payment initiation recipient */
export type PlaidPaymentInitiationRecipient = {
	/** The ID of the recipient. */
	recipient_id?: string | null;
	/** The name of the recipient. */
	name?: string | null;
	address?: PlaidPaymentInitiationAddress | null;
	/** The International Bank Account Number (IBAN) for the recipient. */
	iban?: string | null;
	bacs?: PlaidRecipientBACSNullableInResponse | null;
};

/** PaymentInitiationRecipientCreateResponse defines the response schema for `/payment_initiation/recipient/create` */
export type PlaidPaymentInitiationRecipientCreateResponse = {
	/** A unique ID identifying the recipient */
	recipient_id?: string | null;
	request_id?: PlaidRequestID | null;
};

/** PaymentInitiationRecipientGetResponse defines the response schema for `/payment_initiation/recipient/get` */
export type PlaidPaymentInitiationRecipientGetResponse =
	PlaidPaymentInitiationRecipient & {
		request_id?: PlaidRequestID | null;
	};

/** PaymentInitiationRecipientListResponse defines the response schema for `/payment_initiation/recipient/list` */
export type PlaidPaymentInitiationRecipientListResponse = {
	/** An array of payment recipients created for Payment Initiation */
	recipients?: Array<PlaidPaymentInitiationRecipient> | null;
	request_id?: PlaidRequestID | null;
	/** The value that, when used as the optional `cursor` parameter to `/payment_initiation/recipient/list`, will return the corresponding recipient as its first recipient. */
	next_cursor?: string | null;
};

/** Metadata specifically related to valid Payment Initiation standing order configurations for the institution. */
export type PlaidPaymentInitiationStandingOrderMetadata = {
	/** Indicates whether the institution supports closed-ended standing orders by providing an end date. */
	supports_standing_order_end_date?: boolean | null;
	/** This is only applicable to `MONTHLY` standing orders. Indicates whether the institution supports negative integers (-1 to -5) for setting up a `MONTHLY` standing order relative to the end of the month. */
	supports_standing_order_negative_execution_days?: boolean | null;
	/** A list of the valid standing order intervals supported by the institution. */
	valid_standing_order_intervals?: Array<PlaidPaymentScheduleInterval> | null;
} | null;

/** Transaction information specific to inter-bank transfers. If the transaction was not an inter-bank transfer, all fields will be `null`. If the `transactions` object was returned by a Transactions endpoint such as `/transactions/sync` or `/transactions/get`, the `payment_meta` key will always… */
export type PlaidPaymentMeta = {
	/** The transaction reference number supplied by the financial institution. */
	reference_number?: string | null;
	/** The ACH PPD ID for the payer. */
	ppd_id?: string | null;
	/** For transfers, the party that is receiving the transaction. */
	payee?: string | null;
	/** The party initiating a wire transfer. Will be `null` if the transaction is not a wire transfer. */
	by_order_of?: string | null;
	/** For transfers, the party that is paying the transaction. */
	payer?: string | null;
	/** The type of transfer, e.g. 'ACH' */
	payment_method?: string | null;
	/** The name of the payment processor */
	payment_processor?: string | null;
	/** The payer-supplied description of the transfer. */
	reason?: string | null;
};

/** The frequency interval of the payment. */
export type PlaidPaymentScheduleInterval = string;

/** Payment scheme. If not specified - the default in the region will be used (e.g. `SEPA_CREDIT_TRANSFER` for EU). In responses, if the scheme is not explicitly specified in the request, this field is omitted. Using unsupported values will result in a failed payment. `LOCAL_DEFAULT`: The default… */
export type PlaidPaymentScheme = string | null;

/** An object containing account level data. */
export type PlaidPayrollIncomeAccountData = {
	/** ID of the payroll provider account. */
	account_id?: string | null;
	rate_of_pay?: PlaidPayrollIncomeRateOfPay | null;
	/** The frequency at which an individual is paid. */
	pay_frequency?: string | null;
} | null;

/** An object representing payroll data. */
export type PlaidPayrollIncomeObject = {
	/** ID of the payroll provider account. */
	account_id?: string | null;
	/** Array of pay stubs for the user. */
	pay_stubs?: Array<PlaidCreditPayStub> | null;
	/** Array of tax form W-2s. */
	w2s?: Array<PlaidCreditW2> | null;
	/** Array of tax form 1099s. */
	form1099s?: Array<PlaidCredit1099> | null;
	/** Array of Form I-20 US immigration student documents. */
	i20s?: Array<PlaidCreditI20> | null;
};

/** An object representing the rate at which an individual is paid. */
export type PlaidPayrollIncomeRateOfPay = {
	/** The rate at which an employee is paid. */
	pay_rate?: string | null;
	/** The amount at which an employee is paid. */
	pay_amount?: number | null;
};

/** An object containing information about the payroll item. */
export type PlaidPayrollItem = {
	item_id?: PlaidItemId | null;
	/** The unique identifier of the institution associated with the Item. */
	institution_id?: string | null;
	/** The name of the institution associated with the Item. */
	institution_name?: string | null;
	accounts?: Array<PlaidPayrollIncomeAccountData> | null;
	payroll_income?: Array<PlaidPayrollIncomeObject> | null;
	status?: PlaidPayrollItemStatus | null;
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the Item was updated. */
	updated_at?: string | null;
};

/** Details about the status of the payroll item. */
export type PlaidPayrollItemStatus = {
	/** Denotes the processing status for the verification. `UNKNOWN`: The processing status could not be determined. `PROCESSING_COMPLETE`: The processing has completed and the user has approved for sharing. The data is available to be retrieved. `PROCESSING`: The verification is still processing. The… */
	processing_status?: string | null;
} | null;

/** Object containing fraud risk data pertaining to the Item linked as part of the verification. */
export type PlaidPayrollRiskSignalsItem = {
	item_id?: PlaidItemId | null;
	/** Array of payroll income document authenticity data retrieved for each of the user's accounts. */
	verification_risk_signals?: Array<PlaidDocumentRiskSignalsObject> | null;
};

/** Information describing the intent of the transaction. Most relevant for personal finance use cases, but not limited to such use cases. See the [taxonomy CSV file](https://plaid.com/documents/pfc-taxonomy-all.csv) for a full list of personal finance categories. If you are migrating to personal… */
export type PlaidPersonalFinanceCategory = {
	/** A high level category that communicates the broad category of the transaction. */
	primary?: string | null;
	/** A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category. */
	detailed?: string | null;
	/** A description of how confident we are that the provided categories accurately describe the transaction intent. `VERY_HIGH`: We are more than 98% confident that this category reflects the intent of the transaction. `HIGH`: We are more than 90% confident that this category reflects the intent of… */
	confidence_level?: string | null;
	version?: PlaidPersonalFinanceCategoryVersion | null;
} | null;

/** Indicates which version of the personal finance category taxonomy is being used. [View PFCv2 and PFCv1 taxonomies](https://plaid.com/documents/pfc-taxonomy-all.csv). If you enabled Transactions or Enrich before December 3, 2025 you will receive the `v1` taxonomy by default and may request `v2`… */
export type PlaidPersonalFinanceCategoryVersion = string;

/** A phone number */
export type PlaidPhoneNumber = {
	/** The phone number. */
	data?: string | null;
	/** When `true`, identifies the phone number as the primary number on an account. */
	primary?: boolean | null;
	/** The type of phone number. */
	type?: string | null;
};

/** Score found by matching phone number provided by the API with the phone number on the account at the financial institution. 100 is a perfect match and 0 is a no match. If the account contains multiple owners, the maximum match score is filled. */
export type PlaidPhoneNumberMatchScore = {
	/** Match score for normalized phone number. 100 is a perfect match, 99-70 is a partial match (matching the same phone number with extension against one without extension, etc.), anything below 70 is considered a mismatch. Typically, the match threshold should be set to a score of 70 or higher. If… */
	score?: number | null;
};

/** An enum indicating whether a phone number is a phone line or a fax line. */
export type PlaidPhoneType = string;

/** The type of identity document detected in the images provided. Will always be one of the following values: `drivers_license` - A driver's license issued by the associated country, establishing identity without any guarantee as to citizenship, and granting driving privileges `id_card` - A general… */
export type PlaidPhysicalDocumentCategory = string;

/** Data extracted from a user-submitted document. */
export type PlaidPhysicalDocumentExtractedData = {
	id_number?: PlaidPhysicalDocumentIDNumber | null;
	category?: PlaidPhysicalDocumentCategory | null;
	expiration_date?: PlaidIdentityVerificationDocumentISO8601ExpirationDate | null;
	issue_date?: PlaidIdentityVerificationDocumentISO8601IssueDate | null;
	issuing_country?: PlaidGenericCountryCode | null;
	issuing_region?: PlaidRegion | null;
	date_of_birth?: PlaidIdentityVerificationDocumentISO8601DateOfBirth | null;
	address?: PlaidIdentityVerificationDocumentAddressResponse | null;
	name?: PlaidIdentityVerificationDocumentNameResponse | null;
} | null;

/** Analysis of the data extracted from the submitted document. */
export type PlaidPhysicalDocumentExtractedDataAnalysis = {
	name?: PlaidDocumentNameMatchCode | null;
	date_of_birth?: PlaidDocumentDateOfBirthMatchCode | null;
	expiration_date?: PlaidExpirationDate | null;
	issuing_country?: PlaidIssuingCountry | null;
} | null;

/** Alpha-numeric ID number extracted via OCR from the user's document image. */
export type PlaidPhysicalDocumentIDNumber = string | null;

/** URLs for downloading original and cropped images for this document submission. The URLs are designed to only allow downloading, not hot linking, so the URL will only serve the document image for 60 seconds before expiring. The expiration time is 60 seconds after the `GET` request for the… */
export type PlaidPhysicalDocumentImages = {
	original_front?: PlaidDocumentImageFront | null;
	original_back?: PlaidDocumentImageBack | null;
	cropped_front?: PlaidDocumentImageCroppedFront | null;
	cropped_back?: PlaidDocumentImageCroppedBack | null;
	face?: PlaidDocumentImageFace | null;
};

/** Errors are identified by `error_code` and categorized by `error_type`. Use these in preference to HTTP status codes to identify and handle specific errors. HTTP status codes are set and provide the broadest categorization of errors: 4xx codes are for developer- or user-related errors, and 5xx… */
export type PlaidPlaidError = {
	error_type?: PlaidPlaidErrorType | null;
	/** The particular error code. Safe for programmatic use. */
	error_code?: string | null;
	/** The specific reason for the error code. Currently, reasons are only supported for OAuth-based item errors and expired Sandbox Items; the field is omitted otherwise. Safe for programmatic use. Possible values: `OAUTH_INVALID_TOKEN`: The user's OAuth connection to this institution has been… */
	error_code_reason?: string | null;
	/** A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use. */
	error_message?: string | null;
	/** A user-friendly representation of the error code. `null` if the error is not related to user action. This may change over time and is not safe for programmatic use. */
	display_message?: string | null;
	/** A unique ID identifying the request, to be used for troubleshooting purposes. This field will be omitted in errors provided by webhooks. */
	request_id?: string | null;
	/** In this product, a request can pertain to more than one Item. If an error is returned for such a request, `causes` will return an array of errors containing a breakdown of these errors on the individual Item level, if any can be identified. `causes` will be provided for the `error_type`… */
	causes?: Array<PlaidJsonValue> | null;
	/** The HTTP status code associated with the error. This will only be returned in the response body when the error information is provided via a webhook. */
	status?: number | null;
	/** The URL of a Plaid documentation page with more information about the error */
	documentation_url?: string | null;
	/** Suggested steps for resolving the error */
	suggested_action?: string | null;
	/** A list of the account subtypes that were requested via the `account_filters` parameter in `/link/token/create`. Currently only populated for `NO_ACCOUNTS` errors from Items with `investments_auth` as an enabled product. */
	required_account_subtypes?: Array<string> | null;
	/** A list of the account subtypes that were extracted but did not match the requested subtypes via the `account_filters` parameter in `/link/token/create`. Currently only populated for `NO_ACCOUNTS` errors from Items with `investments_auth` as an enabled product. */
	provided_account_subtypes?: Array<string> | null;
} | null;

/** A broad categorization of the error. Safe for programmatic use. */
export type PlaidPlaidErrorType = string;

/** Unique user identifier, created by calling `/user/create`. Either a `user_id` or the `client_user_id` must be provided. The `user_id` may only be used instead of the `client_user_id` if you were not a pre-existing user of `/user/create` as of December 10, 2025, or if you have since [migrated to… */
export type PlaidPlaidUserIDNullable = string | null;

/** The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits. */
export type PlaidPostalCode = string | null;

/** The ID for the Identity Verification preceding this session. This field will only be filled if the current Identity Verification is a retry of a previous attempt. */
export type PlaidPreviousIdentityVerificationAttemptID = string | null;

/** An object containing metadata about the provided transactions. */
export type PlaidPrismCashScoreMetadata = {
	/** Number of days since the oldest transaction. */
	max_age?: number | null;
	/** Number of days since the latest transaction. */
	min_age?: number | null;
	/** Number of days since the latest credit transaction. */
	min_age_credit?: number | null;
	/** Number of days since the latest debit transaction. */
	min_age_debit?: number | null;
	/** Number of days since the oldest debit transaction. */
	max_age_debit?: number | null;
	/** Number of days since the oldest credit transaction. */
	max_age_credit?: number | null;
	/** Number of credit transactions. */
	num_trxn_credit?: number | null;
	/** Number of debit transactions. */
	num_trxn_debit?: number | null;
	/** Number of credit transactions in the last 30 days. */
	l1m_credit_value_cnt?: number | null;
	/** Number of debit transactions in the last 30 days. */
	l1m_debit_value_cnt?: number | null;
};

/** The error returned by Prism for this product. */
export type PlaidPrismErrorReason = string;

/** The Insights Result object is a map of cash flow attributes, where the key is a string, and the value is a float or string. For a full list of all ~2,000 attributes, contact your account manager. The attributes may vary depending on the Prism version used. */
export type PlaidPrismInsightsResult = Record<string, PlaidJsonValue>;

/** ProcessorStripeBankAccountTokenCreateResponse defines the response schema for `/processor/stripe/bank_account_token/create` */
export type PlaidProcessorStripeBankAccountTokenCreateResponse = {
	/** A token that can be sent to Stripe for use in making API calls to Plaid */
	stripe_bank_account_token?: string | null;
	request_id?: PlaidRequestID | null;
};

/** ProcessorTokenCreateResponse defines the response schema for `/processor/token/create` and `/processor/apex/processor_token/create` */
export type PlaidProcessorTokenCreateResponse = {
	/** The `processor_token` that can then be used by the Plaid partner to make API requests */
	processor_token?: string | null;
	request_id?: PlaidRequestID | null;
};

/** ProcessorTokenPermissionsGetResponse defines the response schema for `/processor/token/permissions/get` */
export type PlaidProcessorTokenPermissionsGetResponse = {
	request_id?: PlaidRequestID | null;
	/** A list of products the processor token should have access to. An empty list means that the processor has access to all available products, including future products. */
	products?: Array<PlaidProducts> | null;
};

/** ProcessorTokenPermissionsSetResponse defines the response schema for `/processor/token/permissions/set` */
export type PlaidProcessorTokenPermissionsSetResponse = {
	request_id?: PlaidRequestID | null;
};

/** ProcessorTokenWebhookUpdateResponse defines the response schema for `/processor/token/webhook/update` */
export type PlaidProcessorTokenWebhookUpdateResponse = {
	request_id?: PlaidRequestID | null;
};

/** A representation of the status health of a request type. Auth requests, Balance requests, Identity requests, Investments requests, Liabilities requests, Transactions updates, Investments updates, Liabilities updates, and Item logins each have their own status object. */
export type PlaidProductStatus = {
	/** This field is deprecated in favor of the `breakdown` object, which provides more granular institution health data. `HEALTHY`: nearly all requests are successful `DEGRADED`: a meaningful share of requests are failing, or data refreshes are delayed `DOWN`: nearly all requests are failing, or data… */
	status?: string | null;
	/** [ISO 8601](https://wikipedia.org/wiki/ISO_8601) formatted timestamp of the last status change for the institution. */
	last_status_change?: string | null;
	breakdown?: PlaidProductStatusBreakdown | null;
} | null;

/** A detailed breakdown of the institution's performance for a request type. The values for `success`, `error_plaid`, and `error_institution` sum to 1. The time range used for calculating the breakdown may range from the most recent few minutes to the past six hours. In general, smaller… */
export type PlaidProductStatusBreakdown = {
	/** The percentage of login attempts that are successful, expressed as a decimal. */
	success?: number | null;
	/** The percentage of logins that are failing due to an internal Plaid issue, expressed as a decimal. */
	error_plaid?: number | null;
	/** The percentage of logins that are failing due to an issue in the institution's system, expressed as a decimal. */
	error_institution?: number | null;
	/** How frequently data for subscription products like Investments, Transactions, and Liabilities, is being refreshed. `NORMAL`: data is refreshed at least every 2 days. `DELAYED`: data is refreshed less often than every 2 days. `STOPPED`: data is refreshed less often than every 14 days, or not at… */
	refresh_interval?: string | null;
};

/** A list of products that an institution can support. All Items must be initialized with at least one product. The Balance product is always available and does not need to be specified during initialization. */
export type PlaidProducts = string;

/** Archived programs are read-only and cannot screen new customers nor participate in ongoing monitoring. */
export type PlaidProgramArchived = boolean;

/** The valid name matching sensitivity configurations for a screening program. Note that while certain matching techniques may be more prevalent on less strict settings, all matching algorithms are enabled for every sensitivity. `coarse` - See more potential matches. This sensitivity will see more… */
export type PlaidProgramNameSensitivity = string;

/** An enum indicating whether a network proxy is present and if so what type it is. `none_detected` indicates the user is not on a detectable proxy network. `tor` indicates the user was using a Tor browser, which sends encrypted traffic on a decentralized network and is somewhat similar to a VPN… */
export type PlaidProxyType = string | null;

/** Additional details for receiver events. Currently always `null`. */
export type PlaidReceiverDetails = {
	/** The available balance associated with the receiver event. */
	available_balance?: string | null;
} | null;

/** An object containing a Bacs account number and sort code. If either value isn't available, it's returned as an empty string. */
export type PlaidRecipientBACSInResponse = {
	/** The account number of the account. Maximum of 10 characters. */
	account?: string | null;
	/** The 6-character sort code of the account. */
	sort_code?: string | null;
} | null;

/** An object containing a Bacs account number and sort code. If either value isn't available, it's returned as an empty string. */
export type PlaidRecipientBACSNullableInResponse =
	| (PlaidRecipientBACSInResponse & Record<string, PlaidJsonValue>)
	| null;

/** Describes the frequency of the transaction stream. `WEEKLY`: Assigned to a transaction stream that occurs approximately every week. `BIWEEKLY`: Assigned to a transaction stream that occurs approximately every 2 weeks. `SEMI_MONTHLY`: Assigned to a transaction stream that occurs approximately… */
export type PlaidRecurringTransactionFrequency = string;

/** Represents a recurring transfer within the Transfers API. */
export type PlaidRecurringTransfer = {
	recurring_transfer_id?: PlaidRecurringTransferID | null;
	/** The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z` */
	created?: string | null;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The next transfer origination date after bank holiday adjustment. */
	next_origination_date?: string | null;
	/** Plaid's unique identifier for a test clock. */
	test_clock_id?: string | null;
	type?: PlaidTransferType | null;
	amount?: PlaidTransferAmount | null;
	status?: PlaidTransferRecurringStatus | null;
	ach_class?: PlaidACHClass | null;
	network?: PlaidTransferRecurringNetwork | null;
	/** Plaid's unique identifier for the origination account that was used for this transfer. */
	origination_account_id?: string | null;
	/** The Plaid `account_id` corresponding to the end-user account that will be debited or credited. */
	account_id?: string | null;
	funding_account_id?: PlaidTransferFundingAccountIDResponse | null;
	/** The currency of the transfer amount, e.g. "USD" */
	iso_currency_code?: string | null;
	/** The description of the recurring transfer. */
	description?: string | null;
	/** The created transfer instances associated with this `recurring_transfer_id`. If the recurring transfer has been newly created, this array will be empty. */
	transfer_ids?: Array<PlaidTransferID> | null;
	user?: PlaidTransferUserInResponse | null;
	schedule?: PlaidTransferRecurringSchedule | null;
};

/** Plaid's unique identifier for a recurring transfer. */
export type PlaidRecurringTransferID = string;

/** Represents a recurring transfer within the Transfers API. */
export type PlaidRecurringTransferNullable =
	| (PlaidRecurringTransfer & Record<string, PlaidJsonValue>)
	| null;

/** A subdivision code. "Subdivision" is a generic term for "state", "province", "prefecture", "zone", etc. For the list of valid codes, see [country subdivision codes](https://plaid.com/documents/country_subdivision_codes.json). Country prefixes are omitted, since they are inferred from the… */
export type PlaidRegion = string | null;

/** A representation of a removed transaction */
export type PlaidRemovedTransaction = {
	/** The ID of the removed transaction. */
	transaction_id?: string | null;
	/** The ID of the account of the removed transaction. */
	account_id?: string | null;
};

/** A unique identifier for the request, which can be used for troubleshooting. This identifier, like all Plaid identifiers, is case sensitive. */
export type PlaidRequestID = string;

/** A comment submitted by a team member as part of reviewing a watchlist screening. */
export type PlaidReviewComment = string | null;

/** Result summary object specifying values for `behavior` attributes of risk check, when available. */
export type PlaidRiskCheckBehavior = {
	user_interactions?: PlaidRiskCheckBehaviorUserInteractionsLabel | null;
	fraud_ring_detected?: PlaidRiskCheckBehaviorFraudRingDetectedLabel | null;
	bot_detected?: PlaidRiskCheckBehaviorBotDetectedLabel | null;
	risk_level?: PlaidRiskLevelWithNoData | null;
} | null;

/** Field describing the outcome of a bot detection behavior risk check. `yes` indicates that automated activity was detected. `no` indicates that automated activity was not detected. `no_data` indicates there was not enough information available to give an accurate signal. */
export type PlaidRiskCheckBehaviorBotDetectedLabel = string;

/** Field describing the outcome of a fraud ring behavior risk check. `yes` indicates that fraud ring activity was detected. `no` indicates that fraud ring activity was not detected. `no_data` indicates there was not enough information available to give an accurate signal. */
export type PlaidRiskCheckBehaviorFraudRingDetectedLabel = string;

/** Field describing the overall user interaction signals of a behavior risk check. This value represents how familiar the user is with the personal data they provide, based on a number of signals that are collected during their session. `genuine` indicates the user has high familiarity with the… */
export type PlaidRiskCheckBehaviorUserInteractionsLabel = string;

/** Additional information for the `risk_check` step. */
export type PlaidRiskCheckDetails = {
	status?: PlaidIdentityVerificationStepStatus | null;
	behavior?: PlaidRiskCheckBehavior | null;
	email?: PlaidRiskCheckEmail | null;
	phone?: PlaidRiskCheckPhone | null;
	/** Array of result summary objects specifying values for `device` attributes of risk check. */
	devices?: Array<PlaidRiskCheckDevice> | null;
	identity_abuse_signals?: PlaidRiskCheckIdentityAbuseSignals | null;
	network?: PlaidRiskCheckNetwork | null;
	/** The attributes related to the facial duplicates captured in risk check. */
	facial_duplicates?: Array<PlaidRiskCheckFacialDuplicate> | null;
	/** The trust index score for the `risk_check` step. */
	trust_index_score?: number | null;
} | null;

/** Result summary object specifying values for `device` attributes of risk check. */
export type PlaidRiskCheckDevice = {
	ip_proxy_type?: PlaidProxyType | null;
	/** Count of spam lists the IP address is associated with if known. */
	ip_spam_list_count?: number | null;
	ip_timezone_offset?: PlaidUTCOffset | null;
	risk_level?: PlaidRiskLevel | null;
	factors?: PlaidRiskCheckFactors | null;
};

/** Result summary object specifying values for `email` attributes of risk check. */
export type PlaidRiskCheckEmail = {
	is_deliverable?: PlaidRiskCheckEmailIsDeliverableStatus | null;
	/** Count of all known breaches of this email address if known. */
	breach_count?: number | null;
	first_breached_at?: PlaidISO8601DateNullable | null;
	last_breached_at?: PlaidISO8601DateNullable | null;
	domain_registered_at?: PlaidISO8601DateNullable | null;
	domain_is_free_provider?: PlaidRiskCheckEmailDomainIsFreeProvider | null;
	domain_is_custom?: PlaidRiskCheckEmailDomainIsCustom | null;
	domain_is_disposable?: PlaidRiskCheckEmailDomainIsDisposable | null;
	top_level_domain_is_suspicious?: PlaidRiskCheckEmailTopLevelDomainIsSuspicious | null;
	is_edu?: PlaidRiskCheckEmailIsEdu | null;
	includes_date_of_birth?: PlaidRiskCheckEmailIncludesDateOfBirth | null;
	name?: PlaidRiskCheckEmailName | null;
	/** A list of online services where this email address has been detected to have accounts or other activity. */
	linked_services?: Array<PlaidRiskCheckLinkedService> | null;
	risk_level?: PlaidRiskLevel | null;
	factors?: PlaidRiskCheckFactors | null;
} | null;

/** Indicates whether the email address domain is custom if known, i.e. a company domain and not free or disposable. */
export type PlaidRiskCheckEmailDomainIsCustom = string;

/** Indicates whether the email domain is listed as disposable if known. Disposable domains are often used to create email addresses that are part of a fake set of user details. */
export type PlaidRiskCheckEmailDomainIsDisposable = string;

/** Indicates whether the email address domain is a free provider such as Gmail or Hotmail if known. */
export type PlaidRiskCheckEmailDomainIsFreeProvider = string;

/** Indicates whether the email address includes the date of birth or year of birth if known. */
export type PlaidRiskCheckEmailIncludesDateOfBirth = string;

/** SMTP-MX check to confirm the email address exists if known. */
export type PlaidRiskCheckEmailIsDeliverableStatus = string;

/** Indicates whether the email address domain is an educational institution domain if known. */
export type PlaidRiskCheckEmailIsEdu = string;

/** Indicates whether the provided name matches the email address according to the KYC name-matches-email inference result if known. `match` - "The email's name identifiers match the user's name." `partial_match` - "The email's name identifiers partially match the user's name." `no_match` - "The… */
export type PlaidRiskCheckEmailName = string;

/** Indicates whether the email address top level domain, which is the last part of the domain, is fraudulent or risky if known. In most cases, a suspicious top level domain is also associated with a disposable or high-risk domain. */
export type PlaidRiskCheckEmailTopLevelDomainIsSuspicious = string;

/** Result summary object specifying values for the `facial_duplicates` attributes of risk check. */
export type PlaidRiskCheckFacialDuplicate = {
	id?: PlaidIdentityVerificationID | null;
	/** Similarity score of the match. Ranges from 0 to 100. */
	similarity?: number | null;
	/** Whether this match occurred after the session was complete. For example, this would be `true` if a later session ended up matching this one. */
	matched_after_completed?: boolean | null;
};

/** List of factors, when available, that contribute towards the risk level of the given risk check type. */
export type PlaidRiskCheckFactors = Array<string>;

/** Result summary object capturing abuse signals related to `identity abuse`, e.g. stolen and synthetic identity fraud. These attributes are only available for US identities and some signals may not be available depending on what information was collected. */
export type PlaidRiskCheckIdentityAbuseSignals = {
	synthetic_identity?: PlaidRiskCheckSyntheticIdentity | null;
	stolen_identity?: PlaidRiskCheckStolenIdentity | null;
} | null;

/** An enum indicating the type of a linked service. Note that `adult_sites` refers to explicit video content, and includes a number of related services. */
export type PlaidRiskCheckLinkedService = string;

/** Result summary object specifying values for network attributes of risk check. */
export type PlaidRiskCheckNetwork = {
	risk_level?: PlaidRiskLevel | null;
	factors?: PlaidRiskCheckFactors | null;
} | null;

/** Result summary object specifying values for `phone` attributes of risk check. */
export type PlaidRiskCheckPhone = {
	/** A list of online services where this phone number has been detected to have accounts or other activity. */
	linked_services?: Array<PlaidRiskCheckLinkedService> | null;
	risk_level?: PlaidRiskLevel | null;
	factors?: PlaidRiskCheckFactors | null;
} | null;

/** Field containing the data used in determining the outcome of the stolen identity risk check. Contains the following fields: `score` - A score from 0 to 100 indicating the likelihood that the user is a stolen identity. */
export type PlaidRiskCheckStolenIdentity = {
	/** A score from 0 to 100 indicating the likelihood that the user is a stolen identity. */
	score?: number | null;
	risk_level?: PlaidRiskLevel | null;
} | null;

/** Field containing the data used in determining the outcome of the synthetic identity risk check. Contains the following fields: `score` - A score from 0 to 100 indicating the likelihood that the user is a synthetic identity. */
export type PlaidRiskCheckSyntheticIdentity = {
	/** A score from 0 to 100 indicating the likelihood that the user is a synthetic identity. */
	score?: number | null;
	risk_level?: PlaidRiskLevel | null;
	first_party_synthetic_fraud?: PlaidSyntheticFraud | null;
	third_party_synthetic_fraud?: PlaidSyntheticFraud | null;
} | null;

/** Risk indicators focus on providing signal on the possibility of a borrower defaulting on their loan repayments by providing data points related to its payment behavior, debt, and other relevant financial information, helping lenders gauge the level of risk involved in a certain operation. */
export type PlaidRiskIndicators = {
	bank_penalties?: PlaidBankPenaltiesIndicators | null;
	gambling?: PlaidGamblingIndicators | null;
	loan_disbursements?: PlaidLoanDisbursementsIndicators | null;
	loan_payments?: PlaidLoanPaymentsIndicators | null;
	negative_balance?: PlaidNegativeBalanceInsights | null;
} | null;

/** Risk level for the given risk check type. */
export type PlaidRiskLevel = string;

/** Risk level for the given risk check type, when available. */
export type PlaidRiskLevelWithNoData = string;

/** RiskProfile is deprecated, use `ruleset` instead. */
export type PlaidRiskProfile = {
	/** The key of the risk profile used for this transaction. */
	key?: string | null;
	/** Legacy method of inspecting the result of the ruleset. New integrations should simply use the "result" property instead. This value will be omitted if you do not have a live existing integration with rules using this field. */
	outcome?: string | null;
} | null;

/** Object containing metadata for the document */
export type PlaidRiskSignalDocumentReference = {
	/** An identifier of the document referenced by the document metadata. */
	document_id?: string | null;
	/** The name of the document */
	document_name?: string | null;
	status?: PlaidRiskSignalDocumentStatus | null;
	document_type?: PlaidRiskSignalDocumentType | null;
	file_type?: PlaidRiskSignalFileType | null;
};

/** Status of a document for risk signal analysis */
export type PlaidRiskSignalDocumentStatus = string;

/** Type of a document for risk signal analysis */
export type PlaidRiskSignalDocumentType = string | null;

/** The file type for risk signal analysis */
export type PlaidRiskSignalFileType = string | null;

/** Rules are run in numerical order. The first rule with a logic match is triggered. These are the details of that rule. */
export type PlaidRuleDetails = {
	/** An optional message attached to the triggered rule, defined within the Dashboard, for your internal use. Useful for debugging, such as "Account appears to be closed." */
	internal_note?: string | null;
	/** A string key, defined within the Dashboard, used to trigger programmatic behavior for a certain result. For instance, you could optionally choose to define a "3-day-hold" `custom_action_key` for an ACCEPT result. */
	custom_action_key?: string | null;
} | null;

/** The result of the rule that was triggered for this transaction. `ACCEPT`: Accept the transaction for processing. `REROUTE`: Reroute the transaction to a different payment method, as this transaction is too risky. `REVIEW`: Review the transaction before proceeding. */
export type PlaidRuleResult = string;

/** Details about the transaction result after evaluation by the requested Ruleset. If a `ruleset_key` is not provided, for customers who began using Signal Transaction Scores before October 15, 2025, by default, this field will be omitted. To learn more, see [Signal… */
export type PlaidRuleset = {
	/** The key of the Ruleset used for this transaction. */
	ruleset_key?: string | null;
	result?: PlaidRuleResult | null;
	triggered_rule_details?: PlaidRuleDetails | null;
	/** The evaluated outcome for this transaction. This field is deprecated, use `result` or `triggered_rule_details.custom_action_key` instead. */
	outcome?: string | null;
} | null;

/** Additional information for the individual SMS verification. */
export type PlaidSMSVerification = {
	status?: PlaidSMSVerificationStatus | null;
	/** The attempt field begins with 1 and increments with each subsequent SMS verification. */
	attempt?: number | null;
	/** A phone number in E.164 format. */
	phone_number?: string | null;
	/** The number of delivery attempts made within the verification to send the SMS code to the user. Each delivery attempt represents the user taking action from the front end UI to request creation and delivery of a new SMS verification code, or to resend an existing SMS verification code. There is a… */
	delivery_attempt_count?: number | null;
	/** The number of attempts made by the user within the verification to verify the SMS code by entering it into the front end UI. There is a limit of 3 solve attempts per verification. */
	solve_attempt_count?: number | null;
	initially_sent_at?: PlaidTimestampNullable | null;
	last_sent_at?: PlaidTimestampNullable | null;
	redacted_at?: PlaidTimestampNullable | null;
};

/** The outcome status for the individual SMS verification. */
export type PlaidSMSVerificationStatus = string;

/** SandboxCraCashflowUpdatesUpdateResponse defines the response schema for `/sandbox/cra/cashflow_updates/update` */
export type PlaidSandboxCraCashflowUpdatesUpdateResponse = {
	request_id?: PlaidRequestID | null;
};

/** SandboxCraServicingSimulateResponse defines the response schema for `/sandbox/cra/servicing/simulate` */
export type PlaidSandboxCraServicingSimulateResponse = {
	/** The `cra-report` token for the seeded snapshot. Pin as `report_id` on `/cra/check_report/base_report/get` or `/cra/check_report/income_insights/get`. Omitted when `error_webhook_code` was used. */
	report_id?: string | null;
	request_id?: PlaidRequestID | null;
};

/** SandboxIncomeFireWebhookResponse defines the response schema for `/sandbox/income/fire_webhook` */
export type PlaidSandboxIncomeFireWebhookResponse = {
	request_id?: PlaidRequestID | null;
};

/** SandboxItemFireWebhookResponse defines the response schema for `/sandbox/item/fire_webhook` */
export type PlaidSandboxItemFireWebhookResponse = {
	/** Value is `true` if the test `webhook_code` was successfully fired. */
	webhook_fired?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** SandboxItemResetLoginResponse defines the response schema for `/sandbox/item/reset_login` */
export type PlaidSandboxItemResetLoginResponse = {
	/** `true` if the call succeeded */
	reset_login?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** SandboxItemSetVerificationStatusResponse defines the response schema for `/sandbox/item/set_verification_status` */
export type PlaidSandboxItemSetVerificationStatusResponse = {
	request_id?: PlaidRequestID | null;
};

/** SandboxPaymentSimulateResponse defines the response schema for `/sandbox/payment/simulate` */
export type PlaidSandboxPaymentSimulateResponse = {
	request_id?: PlaidRequestID | null;
	old_status?: PlaidPaymentInitiationPaymentStatus | null;
	new_status?: PlaidPaymentInitiationPaymentStatus | null;
};

/** SandboxProcessorTokenCreateResponse defines the response schema for `/sandbox/processor_token/create` */
export type PlaidSandboxProcessorTokenCreateResponse = {
	/** A processor token that can be used to call the `/processor/` endpoints. */
	processor_token?: string | null;
	request_id?: PlaidRequestID | null;
};

/** SandboxPublicTokenCreateResponse defines the response schema for `/sandbox/public_token/create` */
export type PlaidSandboxPublicTokenCreateResponse = {
	/** A public token that can be exchanged for an access token using `/item/public_token/exchange` */
	public_token?: string | null;
	request_id?: PlaidRequestID | null;
};

/** SandboxTransactionsCreateResponse defines the response schema for `/sandbox/transactions/create` */
export type PlaidSandboxTransactionsCreateResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/fire_webhook` */
export type PlaidSandboxTransferFireWebhookResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/ledger/deposit/simulate` */
export type PlaidSandboxTransferLedgerDepositSimulateResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/ledger/simulate_available` */
export type PlaidSandboxTransferLedgerSimulateAvailableResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/ledger/withdraw/simulate` */
export type PlaidSandboxTransferLedgerWithdrawSimulateResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/refund/simulate` */
export type PlaidSandboxTransferRefundSimulateResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/simulate` */
export type PlaidSandboxTransferSimulateResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/test_clock/advance` */
export type PlaidSandboxTransferTestClockAdvanceResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/test_clock/create` */
export type PlaidSandboxTransferTestClockCreateResponse = {
	test_clock?: PlaidTransferTestClock | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/test_clock/get` */
export type PlaidSandboxTransferTestClockGetResponse = {
	test_clock?: PlaidTransferTestClock | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/sandbox/transfer/test_clock/list` */
export type PlaidSandboxTransferTestClockListResponse = {
	test_clocks?: Array<PlaidTransferTestClock> | null;
	request_id?: PlaidRequestID | null;
};

/** SandboxUserFireWebhookResponse defines the response schema for `/sandbox/user/fire_webhook` */
export type PlaidSandboxUserFireWebhookResponse = {
	/** Value is `true` if the test `webhook_code` was successfully fired. */
	webhook_fired?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** SandboxUserResetLoginResponse defines the response schema for `/sandbox/user/reset_login` */
export type PlaidSandboxUserResetLoginResponse = {
	request_id?: PlaidRequestID | null;
};

/** Analysis information describing why a screening hit matched the provided user information */
export type PlaidScreeningHitAnalysis = {
	dates_of_birth?: PlaidMatchSummaryCode | null;
	documents?: PlaidMatchSummaryCode | null;
	locations?: PlaidMatchSummaryCode | null;
	names?: PlaidMatchSummaryCode | null;
	/** The version of the screening's `search_terms` that were compared when the screening hit was added. Screening hits are immutable once they have been reviewed. If changes are detected due to updates to the screening's `search_terms`, the associated program, or the list's source data prior to… */
	search_terms_version?: number | null;
};

/** Information associated with the watchlist hit */
export type PlaidScreeningHitData = {
	/** Dates of birth associated with the watchlist hit */
	dates_of_birth?: Array<PlaidScreeningHitDateOfBirthItem> | null;
	/** Documents associated with the watchlist hit */
	documents?: Array<PlaidScreeningHitDocumentsItems> | null;
	/** Locations associated with the watchlist hit */
	locations?: Array<PlaidGenericScreeningHitLocationItems> | null;
	/** Names associated with the watchlist hit */
	names?: Array<PlaidScreeningHitNamesItems> | null;
};

/** Analyzed date of birth for the associated hit */
export type PlaidScreeningHitDateOfBirthItem = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidDateRange | null;
};

/** Analyzed document information for the associated hit */
export type PlaidScreeningHitDocumentsItems = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidWatchlistScreeningDocument | null;
};

/** Analyzed name information for the associated hit */
export type PlaidScreeningHitNamesItems = {
	analysis?: PlaidMatchSummary | null;
	data?: PlaidIndividualScreeningHitNames | null;
};

/** Contains details about a security */
export type PlaidSecurity = {
	/** A unique, Plaid-specific identifier for the security, used to associate securities with holdings. Like all Plaid identifiers, the `security_id` is case sensitive. The `security_id` may change if inherent details of the security change due to a corporate action, for example, in the event of a… */
	security_id?: string | null;
	/** 12-character ISIN, a globally unique securities identifier. A verified CUSIP Global Services license is required to receive this data. This field will be null by default for new customers, and null for existing customers starting March 12, 2024. If you would like access to this field, please… */
	isin?: string | null;
	/** 9-character CUSIP, an identifier assigned to North American securities. A verified CUSIP Global Services license is required to receive this data. This field will be null by default for new customers, and null for existing customers starting March 12, 2024. If you would like access to this… */
	cusip?: string | null;
	/** (Deprecated) 7-character SEDOL, an identifier assigned to securities in the UK. */
	sedol?: string | null;
	/** An identifier given to the security by the institution */
	institution_security_id?: string | null;
	/** If `institution_security_id` is present, this field indicates the Plaid `institution_id` of the institution to whom the identifier belongs. */
	institution_id?: string | null;
	/** In certain cases, Plaid will provide the ID of another security whose performance resembles this security, typically when the original security has low volume, or when a private security can be modeled with a publicly traded security. */
	proxy_security_id?: string | null;
	/** A descriptive name for the security, suitable for display. */
	name?: string | null;
	/** The security's trading symbol for publicly traded securities, and otherwise a short identifier if available. */
	ticker_symbol?: string | null;
	/** Indicates that a security is a highly liquid asset and can be treated like cash. */
	is_cash_equivalent?: boolean | null;
	/** The security type of the holding. In rare instances, a null value is returned when institutional data is insufficient to determine the security type. Valid security types are: `cash`: Cash, currency, and money market funds `cryptocurrency`: Digital or virtual currencies `derivative`: Options,… */
	type?: string | null;
	/** The security subtype of the holding. In rare instances, a null value is returned when institutional data is insufficient to determine the security subtype. Possible values: `asset backed security`, `bill`, `bond`, `bond with warrants`, `cash`, `cash management bill`, `common stock`, `convertible… */
	subtype?: string | null;
	/** Price of the security at the close of the previous trading session. Null for non-public securities. If the security is a foreign currency this field will be updated daily and will be priced in USD. If the security is a cryptocurrency, this field will be updated multiple times a day. As crypto… */
	close_price?: number | null;
	/** Date for which `close_price` is accurate. Always `null` if `close_price` is `null`. */
	close_price_as_of?: string | null;
	/** Date and time at which `close_price` is accurate, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ). Always `null` if `close_price` is `null`. */
	update_datetime?: string | null;
	/** The ISO-4217 currency code of the price given. Always `null` if `unofficial_currency_code` is non-`null`. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency code… */
	unofficial_currency_code?: string | null;
	/** The ISO-10383 Market Identifier Code of the exchange or market in which the security is being traded. */
	market_identifier_code?: string | null;
	/** The sector classification of the security, such as Finance, Health Technology, etc. For a complete list of possible values, please refer to the ["Sectors and Industries" spreadsheet](https://docs.google.com/spreadsheets/d/1L7aXUdqLhxgM8qe7hK67qqKXiUdQqILpwZ0LpxvCVnc). */
	sector?: string | null;
	/** The industry classification of the security, such as Biotechnology, Airlines, etc. For a complete list of possible values, please refer to the ["Sectors and Industries" spreadsheet](https://docs.google.com/spreadsheets/d/1L7aXUdqLhxgM8qe7hK67qqKXiUdQqILpwZ0LpxvCVnc). */
	industry?: string | null;
	/** The ISO-10962 Classification of Financial Instruments Code used to classify the security based on its structure and function. */
	cfi_code?: string | null;
	/** 12-character FIGI, a unique Financial Instrument Global Identifier assigned to securities that is immutable and stays consistent across most corporate actions. This is an open data standard issued by the Object Management Group and administered by Bloomberg L.P. */
	figi?: string | null;
	option_contract?: PlaidOptionContract | null;
	fixed_income?: PlaidFixedIncome | null;
};

/** Age-estimation results from the selfie capture. This field is `null` when an age range could not be estimated from the selfie capture. */
export type PlaidSelfieAgeCheck = {
	status?: PlaidSelfieAgeCheckStatus | null;
	/** The user's age at the time of the selfie capture, calculated from the date of birth submitted during Identity Verification. If multiple date of birth sources are available, the date of birth submitted in the flow session takes priority over the document date of birth. This field is `null` when… */
	reported_age?: number | null;
	/** Lower bound of the estimated age range from the selfie capture. */
	age_estimate_lower_bound?: number | null;
	/** Upper bound of the estimated age range from the selfie capture. */
	age_estimate_upper_bound?: number | null;
} | null;

/** An enum indicating whether the reported age aligns with the estimated selfie capture age range. `match` indicates that the reported age falls within the estimated selfie capture age range. `warning` indicates that the reported age falls outside the estimated selfie capture age range, but is… */
export type PlaidSelfieAgeCheckStatus = string;

/** High level descriptions of how the associated selfie was processed. If a selfie fails verification, the details in the `analysis` object should help clarify why the selfie was rejected. */
export type PlaidSelfieAnalysis = {
	document_comparison?: PlaidSelfieAnalysisDocumentComparison | null;
	liveness_check?: PlaidSelfieAnalysisLivenessCheck | null;
	age_check?: PlaidSelfieAgeCheck | null;
	facial_analysis?: PlaidSelfieAnalysisFacialAnalysis | null;
};

/** Information about the comparison between the selfie and the document (if documentary verification also ran). */
export type PlaidSelfieAnalysisDocumentComparison = string;

/** Analysis of the facial features of the selfie when compared to the face in the uploaded document, if one is present. */
export type PlaidSelfieAnalysisFacialAnalysis = {
	left_eye?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	right_eye?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	left_brow?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	right_brow?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	forehead?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	middle_forehead?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	nose?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	philtrum?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	mouth?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	jaw?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	left_cheek?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
	right_cheek?: PlaidSelfieAnalysisFacialAnalysisOutcome | null;
} | null;

/** Outcome of the facial analysis for a specific facial feature. */
export type PlaidSelfieAnalysisFacialAnalysisOutcome = string;

/** Assessment of whether the selfie capture is of a real human being, as opposed to a picture of a human on a screen, a picture of a paper cut out, someone wearing a mask, or a deepfake. */
export type PlaidSelfieAnalysisLivenessCheck = string;

/** The image or video capture of a selfie. Only one of `image_url` or `video_url` will be populated per selfie. In the vast majority of sessions Plaid records a short video of the user, so `video_url` is populated and `image_url` is `null`. `image_url` is only populated in the rare passive-liveness… */
export type PlaidSelfieCapture = {
	image_url?: PlaidSelfieCaptureImageURL | null;
	video_url?: PlaidSelfieCaptureVideoURL | null;
};

/** Temporary URL for downloading a still-image selfie capture. This field is only populated when the session fell back to passive (image-based) liveness. For the majority of selfie checks this field is `null` and `video_url` is populated instead. */
export type PlaidSelfieCaptureImageURL = string | null;

/** Temporary URL for downloading a video selfie capture. This is the standard selfie capture for Identity Verification. Plaid records a short video of the user during the Selfie Check liveness step, so this field is populated for the vast majority of selfie checks. */
export type PlaidSelfieCaptureVideoURL = string | null;

/** Additional information for the `selfie_check` step. This field will be `null` unless `steps.selfie_check` has reached a terminal state of `success`, `failed`, `manually_approved`, or `manually_rejected`. */
export type PlaidSelfieCheck = {
	status?: PlaidSelfieCheckStatus | null;
	/** An array of selfies submitted to the `selfie_check` step. Each entry represents one user submission. */
	selfies?: Array<PlaidSelfieCheckSelfie> | null;
} | null;

/** Captures and analysis from a user's selfie. */
export type PlaidSelfieCheckSelfie = {
	status?: PlaidSelfieStatus | null;
	/** The `attempt` field begins with 1 and increments with each subsequent selfie upload. */
	attempt?: number | null;
	capture?: PlaidSelfieCapture | null;
	analysis?: PlaidSelfieAnalysis | null;
};

/** The outcome status for the associated Identity Verification attempt's `selfie_check` step. This field will be `success` if `steps.selfie_check` is `success` or `manually_approved`, and `failed` if `steps.selfie_check` is `failed` or `manually_rejected`. */
export type PlaidSelfieCheckStatus = string;

/** An outcome status for this specific selfie. Distinct from the overall `selfie_check.status` that summarizes the verification outcome from one or more selfies. */
export type PlaidSelfieStatus = string;

/** An object containing a Bacs account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, Bacs data is required. */
export type PlaidSenderBACSNullable =
	| (PlaidRecipientBACSInResponse & Record<string, PlaidJsonValue>)
	| null;

/** The address of the student loan servicer. This is generally the remittance address to which payments should be sent. */
export type PlaidServicerAddressData = {
	/** The full city name */
	city?: string | null;
	/** The region or state Example: `"NC"` */
	region?: string | null;
	/** The full street address Example: `"564 Main Street, APT 15"` */
	street?: string | null;
	/** The postal code */
	postal_code?: string | null;
	/** The ISO 3166-1 alpha-2 country code */
	country?: string | null;
};

/** SessionTokenCreateResponse defines the response schema for `/session/token/create` */
export type PlaidSessionTokenCreateResponse = {
	request_id?: PlaidRequestID | null;
	link?: PlaidSessionTokenCreateResponseLink | null;
};

/** Response data for `/session/token/create` intended for use with the Link SDK. */
export type PlaidSessionTokenCreateResponseLink = {
	/** A Link token, which can be supplied to Link in order to initialize it and receive a `public_token`. */
	link_token?: string | null;
	/** The expiration date for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. A `link_token` created to generate a `public_token` that will be exchanged for a new `access_token` expires after 4 hours. A `link_token` created for an existing Item (such as when updating an… */
	expiration?: string | null;
	user_id?: PlaidNewUserID | null;
};

/** A shareable URL that can be sent directly to the user to complete verification */
export type PlaidShareableURL = string | null;

/** SignalDecisionReportResponse defines the response schema for `/signal/decision/report` */
export type PlaidSignalDecisionReportResponse = {
	request_id?: PlaidRequestID | null;
};

/** The core attributes object contains additional data that can be used to assess the ACH return risk. If using a Balance-only ruleset, only `available_balance` and `current_balance` will be returned as core attributes. If using a Signal Transaction Scores ruleset, over 80 core attributes will be… */
export type PlaidSignalEvaluateCoreAttributes = {
	/** We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 7 days from the account that will be debited. */
	unauthorized_transactions_count_7d?: number | null;
	/** We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 30 days from the account that will be debited. */
	unauthorized_transactions_count_30d?: number | null;
	/** We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 60 days from the account that will be debited. */
	unauthorized_transactions_count_60d?: number | null;
	/** We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 90 days from the account that will be debited. */
	unauthorized_transactions_count_90d?: number | null;
	/** We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 7 days from the account that will be debited. */
	nsf_overdraft_transactions_count_7d?: number | null;
	/** We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 30 days from the account that will be debited. */
	nsf_overdraft_transactions_count_30d?: number | null;
	/** We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 60 days from the account that will be debited. */
	nsf_overdraft_transactions_count_60d?: number | null;
	/** We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 90 days from the account that will be debited. */
	nsf_overdraft_transactions_count_90d?: number | null;
	/** The number of days since the first time the Item was connected to an application via Plaid */
	days_since_first_plaid_connection?: number | null;
	/** The number of times the Item has been connected to applications via Plaid over the past 7 days */
	plaid_connections_count_7d?: number | null;
	/** The number of times the Item has been connected to applications via Plaid over the past 30 days */
	plaid_connections_count_30d?: number | null;
	/** The total number of times the Item has been connected to applications via Plaid */
	total_plaid_connections_count?: number | null;
	/** Indicates if the ACH transaction funding account is a savings/money market account */
	is_savings_or_money_market_account?: boolean | null;
	/** The total credit (inflow) transaction amount over the past 10 days from the account that will be debited */
	total_credit_transactions_amount_10d?: number | null;
	/** The total debit (outflow) transaction amount over the past 10 days from the account that will be debited */
	total_debit_transactions_amount_10d?: number | null;
	/** The 50th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited */
	p50_credit_transactions_amount_28d?: number | null;
	/** The 50th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited */
	p50_debit_transactions_amount_28d?: number | null;
	/** The 95th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited */
	p95_credit_transactions_amount_28d?: number | null;
	/** The 95th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited */
	p95_debit_transactions_amount_28d?: number | null;
	/** The number of days within the past 90 days when the account that will be debited had a negative end-of-day available balance */
	days_with_negative_balance_count_90d?: number | null;
	/** The 90th percentile of the end-of-day available balance over the past 30 days of the account that will be debited */
	p90_eod_balance_30d?: number | null;
	/** The 90th percentile of the end-of-day available balance over the past 60 days of the account that will be debited */
	p90_eod_balance_60d?: number | null;
	/** The 90th percentile of the end-of-day available balance over the past 90 days of the account that will be debited */
	p90_eod_balance_90d?: number | null;
	/** The 10th percentile of the end-of-day available balance over the past 30 days of the account that will be debited */
	p10_eod_balance_30d?: number | null;
	/** The 10th percentile of the end-of-day available balance over the past 60 days of the account that will be debited */
	p10_eod_balance_60d?: number | null;
	/** The 10th percentile of the end-of-day available balance over the past 90 days of the account that will be debited */
	p10_eod_balance_90d?: number | null;
	/** Available balance, as of the `balance_last_updated` time. The available balance is the current balance less any outstanding holds or debits that have not yet posted to the account. */
	available_balance?: number | null;
	/** Current balance, as of the `balance_last_updated` time. The current balance is the total amount of funds in the account. */
	current_balance?: number | null;
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the balance for the given account has been updated. */
	balance_last_updated?: string | null;
	/** The number of times the account's phone numbers on file have changed over the past 28 days */
	phone_change_count_28d?: number | null;
	/** The number of times the account's phone numbers on file have changed over the past 90 days */
	phone_change_count_90d?: number | null;
	/** The number of times the account's email addresses on file have changed over the past 28 days */
	email_change_count_28d?: number | null;
	/** The number of times the account's email addresses on file have changed over the past 90 days */
	email_change_count_90d?: number | null;
	/** The number of times the account's addresses on file have changed over the past 28 days */
	address_change_count_28d?: number | null;
	/** The number of times the account's addresses on file have changed over the past 90 days */
	address_change_count_90d?: number | null;
	/** The number of non-OAuth authentication attempts via Plaid for this bank account over the past 3 days */
	plaid_non_oauth_authentication_attempts_count_3d?: number | null;
	/** The number of non-OAuth authentication attempts via Plaid for this bank account over the past 7 days */
	plaid_non_oauth_authentication_attempts_count_7d?: number | null;
	/** The number of non-OAuth authentication attempts via Plaid for this bank account over the past 30 days */
	plaid_non_oauth_authentication_attempts_count_30d?: number | null;
	/** The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 3 days */
	failed_plaid_non_oauth_authentication_attempts_count_3d?: number | null;
	/** The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 7 days */
	failed_plaid_non_oauth_authentication_attempts_count_7d?: number | null;
	/** The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 30 days */
	failed_plaid_non_oauth_authentication_attempts_count_30d?: number | null;
	/** The total number of debit (outflow) transactions over the past 10 days from the account that will be debited */
	debit_transactions_count_10d?: number | null;
	/** The total number of credit (inflow) transactions over the past 10 days from the account that will be debited */
	credit_transactions_count_10d?: number | null;
	/** The total number of debit (outflow) transactions over the past 30 days from the account that will be debited */
	debit_transactions_count_30d?: number | null;
	/** The total number of credit (inflow) transactions over the past 30 days from the account that will be debited */
	credit_transactions_count_30d?: number | null;
	/** The total number of debit (outflow) transactions over the past 60 days from the account that will be debited */
	debit_transactions_count_60d?: number | null;
	/** The total number of credit (inflow) transactions over the past 60 days from the account that will be debited */
	credit_transactions_count_60d?: number | null;
	/** The total number of debit (outflow) transactions over the past 90 days from the account that will be debited */
	debit_transactions_count_90d?: number | null;
	/** The total number of credit (inflow) transactions over the past 90 days from the account that will be debited */
	credit_transactions_count_90d?: number | null;
	/** The total debit (outflow) transaction amount over the past 30 days from the account that will be debited */
	total_debit_transactions_amount_30d?: number | null;
	/** The total credit (inflow) transaction amount over the past 30 days from the account that will be debited */
	total_credit_transactions_amount_30d?: number | null;
	/** The total debit (outflow) transaction amount over the past 60 days from the account that will be debited */
	total_debit_transactions_amount_60d?: number | null;
	/** The total credit (inflow) transaction amount over the past 60 days from the account that will be debited */
	total_credit_transactions_amount_60d?: number | null;
	/** The total debit (outflow) transaction amount over the past 90 days from the account that will be debited */
	total_debit_transactions_amount_90d?: number | null;
	/** The total credit (inflow) transaction amount over the past 90 days from the account that will be debited */
	total_credit_transactions_amount_90d?: number | null;
	/** The 50th percentile of the end-of-day available balance over the past 30 days of the account that will be debited */
	p50_eod_balance_30d?: number | null;
	/** The 50th percentile of the end-of-day available balance over the past 60 days of the account that will be debited */
	p50_eod_balance_60d?: number | null;
	/** The 50th percentile of the end-of-day available balance over the past 90 days of the account that will be debited */
	p50_eod_balance_90d?: number | null;
	/** The 50th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited */
	p50_eod_balance_31d_to_60d?: number | null;
	/** The 50th percentile of the end-of-day available balance between day 61 and day 90 over the past 90 days of the account that will be debited */
	p50_eod_balance_61d_to_90d?: number | null;
	/** The 90th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited */
	p90_eod_balance_31d_to_60d?: number | null;
	/** The 90th percentile of the end-of-day available balance between day 61 and day 90 over the past 90 days of the account that will be debited */
	p90_eod_balance_61d_to_90d?: number | null;
	/** The 10th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited */
	p10_eod_balance_31d_to_60d?: number | null;
	/** The 10th percentile of the end-of-day available balance between day 61 and day 90 over the past 90 days of the account that will be debited */
	p10_eod_balance_61d_to_90d?: number | null;
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the transactions for the given account have been updated. */
	transactions_last_updated?: string | null;
	/** Indicates if the account that will be debited is closed */
	is_account_closed?: boolean | null;
	/** Indicates if the account that will be debited is either frozen or restricted */
	is_account_frozen_or_restricted?: boolean | null;
	/** The number of distinct IP addresses linked to the same bank account during Plaid authentication in the last 3 days */
	distinct_ip_addresses_count_3d?: number | null;
	/** The number of distinct IP addresses linked to the same bank account during Plaid authentication in the last 7 days */
	distinct_ip_addresses_count_7d?: number | null;
	/** The number of distinct IP addresses linked to the same bank account during Plaid authentication in the last 30 days (max 100) */
	distinct_ip_addresses_count_30d?: number | null;
	/** The number of distinct IP addresses linked to the same bank account during Plaid authentication in the last 90 days (max 100) */
	distinct_ip_addresses_count_90d?: number | null;
	/** The number of distinct user agents linked to the same bank account during Plaid authentication in the last 3 days */
	distinct_user_agents_count_3d?: number | null;
	/** The number of distinct user agents linked to the same bank account during Plaid authentication in the last 7 days */
	distinct_user_agents_count_7d?: number | null;
	/** The number of distinct user agents linked to the same bank account during Plaid authentication in the last 30 days */
	distinct_user_agents_count_30d?: number | null;
	/** The number of distinct user agents linked to the same bank account during Plaid authentication in the last 90 days */
	distinct_user_agents_count_90d?: number | null;
	/** The number of distinct SSL/TLS connection sessions linked to the same bank account during Plaid authentication in the last 3 days */
	distinct_ssl_tls_connection_sessions_count_3d?: number | null;
	/** The number of distinct SSL/TLS connection sessions linked to the same bank account during Plaid authentication in the last 7 days */
	distinct_ssl_tls_connection_sessions_count_7d?: number | null;
	/** The number of distinct SSL/TLS connection sessions linked to the same bank account during Plaid authentication in the last 30 days */
	distinct_ssl_tls_connection_sessions_count_30d?: number | null;
	/** The number of distinct SSL/TLS connection sessions linked to the same bank account during Plaid authentication in the last 90 days */
	distinct_ssl_tls_connection_sessions_count_90d?: number | null;
	/** The number of days since the bank account was opened, as reported by the financial institution */
	days_since_account_opening?: number | null;
	/** Taking `available_or_current_balance` and dividing it by the transaction amount. Useful to say "10% buffer", for example. This is a convenience function to build Signal Rules upon. */
	balance_to_transaction_amount_ratio?: number | null;
};

/** SignalEvaluateResponse defines the response schema for `/signal/evaluate` */
export type PlaidSignalEvaluateResponse = {
	request_id?: PlaidRequestID | null;
	scores?: PlaidSignalScores | null;
	core_attributes?: PlaidSignalEvaluateCoreAttributes | null;
	risk_profile?: PlaidRiskProfile | null;
	ruleset?: PlaidRuleset | null;
	/** If bank information was not available to be used in the Signal Transaction Scores model, this array contains warnings describing why bank data is missing. If you want to receive an API error instead of results in the case of missing bank data, file a support ticket or contact your Plaid account… */
	warnings?: Array<PlaidSignalWarning> | null;
};

/** SignalPrepareResponse defines the response schema for `/signal/prepare` */
export type PlaidSignalPrepareResponse = {
	request_id?: PlaidRequestID | null;
};

/** SignalReturnReportResponse defines the response schema for `/signal/return/report` */
export type PlaidSignalReturnReportResponse = {
	request_id?: PlaidRequestID | null;
};

/** A score from 1-99 that indicates the transaction return risk: a higher risk score suggests a higher return likelihood. */
export type PlaidSignalScore = number;

/** Risk scoring details broken down by risk category. When using a Balance-only ruleset, this object will not be returned. */
export type PlaidSignalScores = {
	customer_initiated_return_risk?: PlaidCustomerInitiatedReturnRisk | null;
	bank_initiated_return_risk?: PlaidBankInitiatedReturnRisk | null;
} | null;

/** Conveys information about the errors causing missing or stale bank data used to construct the `/signal/evaluate` scores and response */
export type PlaidSignalWarning = {
	/** A broad categorization of the warning. Safe for programmatic use. */
	warning_type?: string | null;
	/** The warning code identifies a specific kind of warning that pertains to the error causing bank data to be missing. Safe for programmatic use. For more details on warning codes, please refer to Plaid standard error codes documentation. If you receive the `ITEM_LOGIN_REQUIRED` warning, we… */
	warning_code?: string | null;
	/** A developer-friendly representation of the warning type. This may change over time and is not safe for programmatic use. */
	warning_message?: string | null;
};

/** Object containing all risk signals and relevant metadata for a single document */
export type PlaidSingleDocumentRiskSignal = {
	document_reference?: PlaidRiskSignalDocumentReference | null;
	/** Array of attributes that indicate whether or not there is fraud risk with a document */
	risk_signals?: Array<PlaidDocumentRiskSignal> | null;
	risk_summary?: PlaidDocumentRiskSummary | null;
};

/** A type indicating who or what last touched this object. `dashboard`, `link`, and `api` indicate the originating surface; `system` indicates Plaid. `retro` indicates a screening created retroactively via a bulk screening creation. */
export type PlaidSource = string;

/** The identifier provided by the source sanction or watchlist. When one is not provided by the source, this is `null`. */
export type PlaidSourceUID = string | null;

/** Account associated with the Item. */
export type PlaidStatementsAccount = {
	/** Plaid's unique identifier for the account. */
	account_id?: string | null;
	/** The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user. */
	account_mask?: string | null;
	/** The name of the account, either assigned by the user or by the financial institution itself. */
	account_name?: string | null;
	/** The official name of the account as given by the financial institution. */
	account_official_name?: string | null;
	/** The subtype of the account. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
	account_subtype?: string | null;
	/** The type of account. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). */
	account_type?: string | null;
	/** The list of statements' metadata associated with this account. */
	statements?: Array<PlaidStatementsStatement> | null;
};

/** StatementsListResponse defines the response schema for `/statements/list` */
export type PlaidStatementsListResponse = {
	accounts?: Array<PlaidStatementsAccount> | null;
	/** The Plaid Institution ID associated with the Item. */
	institution_id?: string | null;
	/** The name of the institution associated with the Item. */
	institution_name?: string | null;
	/** The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive. */
	item_id?: string | null;
	request_id?: PlaidRequestID | null;
};

/** StatementsRefreshResponse defines the response schema for `/statements/refresh` */
export type PlaidStatementsRefreshResponse = {
	request_id?: PlaidRequestID | null;
};

/** A statement's metadata associated with an account */
export type PlaidStatementsStatement = {
	/** Plaid's unique identifier for the statement. */
	statement_id?: string | null;
	/** Date when the statement was posted by the FI, if known */
	date_posted?: string | null;
	/** Month of the year. Possible values: 1 through 12 (January through December). */
	month?: number | null;
	/** The year of the statement, e.g. 2024. */
	year?: number | null;
};

/** Extra street information, like an apartment or suite number. If provided, a string with at least one non-whitespace character, with a max length of 50 characters. */
export type PlaidStreet2 = string | null;

/** The primary street portion of an address. If an address is provided, this field will always be filled. A string with at least one non-whitespace alphabetical character, with a max length of 80 characters. */
export type PlaidStreetNullable = string | null;

/** Contains details about a student loan account */
export type PlaidStudentLoan = {
	/** The ID of the account that this liability belongs to. Each account can only contain one liability. */
	account_id?: string | null;
	/** The account number of the loan. For some institutions, this may be a masked version of the number (e.g., the last 4 digits instead of the entire number). */
	account_number?: string | null;
	/** The dates on which loaned funds were disbursed or will be disbursed. These are often in the past. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	disbursement_dates?: Array<string> | null;
	/** The date when the student loan is expected to be paid off. Availability for this field is limited. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	expected_payoff_date?: string | null;
	/** The guarantor of the student loan. */
	guarantor?: string | null;
	/** The interest rate on the loan as a percentage. */
	interest_rate_percentage?: number | null;
	/** `true` if a payment is currently overdue. Availability for this field is limited. */
	is_overdue?: boolean | null;
	/** The amount of the last payment. */
	last_payment_amount?: number | null;
	/** The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	last_payment_date?: string | null;
	/** The total amount owed as of the last statement issued */
	last_statement_balance?: number | null;
	/** The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	last_statement_issue_date?: string | null;
	/** The type of loan, e.g., "Consolidation Loans". */
	loan_name?: string | null;
	loan_status?: PlaidStudentLoanStatus | null;
	/** The minimum payment due for the next billing cycle. There are some exceptions: Some institutions require a minimum payment across all loans associated with an account number. Our API presents that same minimum payment amount on each loan. The institutions that do this are: Great Lakes (… */
	minimum_payment_amount?: number | null;
	/** The due date for the next payment. The due date is `null` if a payment is not expected. A payment is not expected if `loan_status.type` is `deferment`, `in school`, `consolidated`, `paid in full`, or `transferred`. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format… */
	next_payment_due_date?: string | null;
	/** The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	origination_date?: string | null;
	/** The original principal balance of the loan. */
	origination_principal_amount?: number | null;
	/** The total dollar amount of the accrued interest balance. For Sallie Mae ( `ins_116944`), this amount is included in the current balance of the loan, so this field will return as `null`. */
	outstanding_interest_amount?: number | null;
	/** The relevant account number that should be used to reference this loan for payments. In the majority of cases, `payment_reference_number` will match `account_number`, but in some institutions, such as Great Lakes (`ins_116861`), it will be different. */
	payment_reference_number?: string | null;
	pslf_status?: PlaidPSLFStatus | null;
	repayment_plan?: PlaidStudentRepaymentPlan | null;
	/** The sequence number of the student loan. Heartland ECSI (`ins_116948`) does not make this field available. */
	sequence_number?: string | null;
	servicer_address?: PlaidServicerAddressData | null;
	/** The year to date (YTD) interest paid. Availability for this field is limited. */
	ytd_interest_paid?: number | null;
	/** The year to date (YTD) principal paid. Availability for this field is limited. */
	ytd_principal_paid?: number | null;
};

/** An object representing the status of the student loan */
export type PlaidStudentLoanStatus = {
	/** The date until which the loan will be in its current status. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). */
	end_date?: string | null;
	/** The status type of the student loan */
	type?: string | null;
};

/** An object representing the repayment plan for the student loan */
export type PlaidStudentRepaymentPlan = {
	/** The description of the repayment plan as provided by the servicer. */
	description?: string | null;
	/** The type of the repayment plan. */
	type?: string | null;
};

/** The failure reason if the status for a sweep is `"failed"` or `"returned"`. Null value otherwise. */
export type PlaidSweepFailure = {
	/** The failure code, e.g. `R01`. A failure code will be provided if and only if the sweep status is `returned`. See [ACH return codes](https://plaid.com/docs/errors/transfer/#ach-return-codes) for a full listing of ACH return codes and [RTP/RfP error… */
	failure_code?: string | null;
	/** A human-readable description of the reason for the failure or reversal. */
	description?: string | null;
} | null;

/** The status of a sweep transfer `"pending"` - The sweep is currently pending `"posted"` - The sweep has been posted `"settled"` - The sweep has settled. This is the terminal state of a successful credit sweep. `"returned"` - The sweep has been returned. This is the terminal state of a returned… */
export type PlaidSweepStatus = string | null;

/** The trigger of the sweep `"manual"` - The sweep is created manually by the customer `"incoming"` - The sweep is created by incoming funds flow (e.g. Incoming Wire) `"balance_threshold"` - The sweep is created by balance threshold setting `"automatic_aggregate"` - The sweep is created by the… */
export type PlaidSweepTrigger = string | null;

/** Field containing the data used in determining the outcome of a synthetic fraud risk check. */
export type PlaidSyntheticFraud = {
	risk_level?: PlaidRiskLevel | null;
} | null;

/** An ISO8601 formatted timestamp. */
export type PlaidTimestamp = string;

/** An ISO8601 formatted timestamp. */
export type PlaidTimestampNullable = string | null;

/** Total amount of money into the account in the time period of the report. For non-depository accounts, or accounts with no transactions, `amount` is `0` and both currency codes are `null`. This field only takes into account USD transactions from the account. */
export type PlaidTotalInflowAmount = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money into the account in the last 30 days. For non-depository accounts, or accounts with no transactions, `amount` is `0` and both currency codes are `null`. This field only takes into account USD transactions from the account. */
export type PlaidTotalInflowAmount30d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money into the account in the last 60 days. For non-depository accounts, or accounts with no transactions, `amount` is `0` and both currency codes are `null`. This field only takes into account USD transactions from the account. */
export type PlaidTotalInflowAmount60d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money into the account in the last 90 days. For non-depository accounts, or accounts with no transactions, `amount` is `0` and both currency codes are `null`. This field only takes into account USD transactions from the account. */
export type PlaidTotalInflowAmount90d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money out of the account in the time period of the report. For non-depository accounts, or accounts with no transactions, `amount` is `0` and both currency codes are `null`. This field only takes into account USD transactions from the account. */
export type PlaidTotalOutflowAmount = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money out of the account in the last 30 days. For non-depository accounts, or accounts with no transactions, `amount` is `0` and both currency codes are `null`. This field only takes into account USD transactions from the account. */
export type PlaidTotalOutflowAmount30d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money out of the account in the last 60 days. For non-depository accounts, or accounts with no transactions, `amount` is `0` and both currency codes are `null`. This field only takes into account USD transactions from the account. */
export type PlaidTotalOutflowAmount60d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money out of the account in the last 90 days. For non-depository accounts, or accounts with no transactions, `amount` is `0` and both currency codes are `null`. This field only takes into account USD transactions from the account. */
export type PlaidTotalOutflowAmount90d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money into the report's accounts in the time period of the report. This field only takes into account USD transactions from the accounts. */
export type PlaidTotalReportInflowAmount = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money into the report's accounts in the last 30 days. This field only takes into account USD transactions from the accounts. */
export type PlaidTotalReportInflowAmount30d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money into the report's accounts in the last 60 days. This field only takes into account USD transactions from the accounts. */
export type PlaidTotalReportInflowAmount60d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money into the report's accounts in the last 90 days. This field only takes into account USD transactions from the accounts. */
export type PlaidTotalReportInflowAmount90d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money out of the report's accounts in the time period of the report. This field only takes into account USD transactions from the accounts. */
export type PlaidTotalReportOutflowAmount = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money out of the report's accounts in the last 30 days. This field only takes into account USD transactions from the accounts. */
export type PlaidTotalReportOutflowAmount30d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money out of the report's accounts in the last 60 days. This field only takes into account USD transactions from the accounts. */
export type PlaidTotalReportOutflowAmount60d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** Total amount of money out of the report's accounts in the last 90 days. This field only takes into account USD transactions from the accounts. */
export type PlaidTotalReportOutflowAmount90d = {
	/** Value of amount with up to 2 decimal places. */
	amount?: number | null;
	iso_currency_code?: PlaidCreditIsoCurrencyCode | null;
	unofficial_currency_code?: PlaidCreditUnofficialCurrencyCode | null;
} | null;

/** A representation of a transaction */
export type PlaidTransaction = PlaidTransactionBase & {
	/** The date that the transaction was authorized. For posted transactions, the `date` field will indicate the posted date, but `authorized_date` will indicate the day the transaction was authorized by the financial institution. If presenting transactions to the user in a UI, the `authorized_date`,… */
	authorized_date?: string | null;
	/** Date and time when a transaction was authorized in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ). For posted transactions, the `datetime` field will indicate the posted date, but `authorized_datetime` will indicate the day the transaction was authorized by the… */
	authorized_datetime?: string | null;
	/** Date and time when a transaction was posted in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ). For the date that the transaction was initiated, rather than posted, see the `authorized_datetime` field. This field is returned for select financial institutions and… */
	datetime?: string | null;
	/** The channel used to make a payment. `online:` transactions that took place online. `in store:` transactions that were made at a physical location. `other:` transactions that relate to banks, e.g. fees or deposits. This field replaces the `transaction_type` field. */
	payment_channel?: string | null;
	personal_finance_category?: PlaidPersonalFinanceCategory | null;
	business_finance_category?: PlaidBusinessFinanceCategory | null;
	transaction_code?: PlaidTransactionCode | null;
	/** The URL of an icon associated with the primary personal finance category. The icon will always be a 100×100 pixel PNG file. */
	personal_finance_category_icon_url?: string | null;
	/** The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description. */
	counterparties?: Array<PlaidTransactionCounterparty> | null;
	/** A unique, stable, Plaid-generated ID that maps to the merchant. In the case of a merchant with multiple retail locations, this field will map to the broader merchant, not a specific location or store. */
	merchant_entity_id?: string | null;
	/** The merchant category code for the transaction, typically a four-digit [ISO 18245](https://www.iso.org/standard/33365.html) string. This field is in beta: it is populated primarily for card transactions, coverage varies by institution, and values are subject to change. */
	merchant_category_code?: string | null;
	/** The balance of the account after this transaction was applied, as reported by the financial institution. Returned on posted transactions only, and not populated for every institution or every transaction. May not reconcile with the balances returned by `/accounts/balance/get`. */
	running_balance?: number | null;
	client_customization?: PlaidClientCustomization | null;
};

/** A representation of a transaction */
export type PlaidTransactionBase = {
	/** The ID of the account in which this transaction occurred. */
	account_id?: string | null;
	/** The settled value of the transaction, denominated in the transaction's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. For all products except Income: Positive values when money moves out of the account; negative values when money moves in. For example, debit card… */
	amount?: number | null;
	/** The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-null. */
	iso_currency_code?: string | null;
	/** The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. See the [currency… */
	unofficial_currency_code?: string | null;
	/** A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). All Transactions implementations are recommended to use the new `personal_finance_category` instead… */
	category?: Array<string> | null;
	/** The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget). All Transactions implementations are recommended to use the new `personal_finance_category` instead of `category`, as… */
	category_id?: string | null;
	/** The check number of the transaction. This field is only populated for check transactions. */
	check_number?: string | null;
	/** For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ). To receive information about the date that a posted transaction… */
	date?: string | null;
	location?: PlaidLocation | null;
	/** The merchant name or transaction description. Note: While Plaid does not currently plan to remove this field, it is a legacy field that is not actively maintained. Use `merchant_name` instead for the merchant name. If the `transactions` object was returned by a Transactions endpoint such as… */
	name?: string | null;
	/** The merchant name, as enriched by Plaid from the `name` field. This is typically a more human-readable version of the merchant counterparty in the transaction. For some bank transactions (such as checks or account transfers) where there is no meaningful merchant name, this value will be `null`. */
	merchant_name?: string | null;
	/** The string returned by the financial institution to describe the transaction. For transactions returned by `/transactions/sync` or `/transactions/get`, this field will only be included if the client has set `options.include_original_description` to `true`. */
	original_description?: string | null;
	payment_meta?: PlaidPaymentMeta | null;
	/** When `true`, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled. Not all institutions provide pending transactions. */
	pending?: boolean | null;
	/** The ID of a posted transaction's associated pending transaction, where applicable. Not all institutions provide pending transactions. */
	pending_transaction_id?: string | null;
	/** This field is not typically populated and only relevant when dealing with sub-accounts. A sub-account most commonly exists in cases where a single account is linked to multiple cards, each with its own card number and card holder name; each card will be considered a sub-account. If the account… */
	account_owner?: string | null;
	/** The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive. */
	transaction_id?: string | null;
	/** Please use the `payment_channel` field, `transaction_type` will be deprecated in the future. `digital:` transactions that took place online. `place:` transactions that were made at a physical location. `special:` transactions that relate to banks, e.g. fees or deposits. `unresolved:`… */
	transaction_type?: string | null;
	/** The URL of a logo associated with this transaction, if available. The logo will always be a 100×100 pixel PNG file. */
	logo_url?: string | null;
	/** The website associated with this transaction, if available. */
	website?: string | null;
};

/** An identifier classifying the transaction type. This field is populated for European institutions, as well as certain institutions in the United States. For institutions where this classification is not available, this field is set to `null`. `adjustment:` Bank adjustment `atm:` Cash deposit or… */
export type PlaidTransactionCode = string | null;

/** The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description. */
export type PlaidTransactionCounterparty = {
	/** The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description. */
	name?: string | null;
	/** A unique, stable, Plaid-generated ID that maps to the counterparty. */
	entity_id?: string | null;
	type?: PlaidCounterpartyType | null;
	/** The website associated with the counterparty. */
	website?: string | null;
	/** The URL of a logo associated with the counterparty, if available. The logo will always be a 100×100 pixel PNG file. */
	logo_url?: string | null;
	/** A description of how confident we are that the provided counterparty is involved in the transaction. `VERY_HIGH`: We recognize this counterparty and we are more than 98% confident that it is involved in this transaction. `HIGH`: We recognize this counterparty and we are more than 90% confident… */
	confidence_level?: string | null;
	account_numbers?: PlaidCounterpartyNumbers | null;
};

/** A grouping of related transactions */
export type PlaidTransactionStream = {
	/** The ID of the account to which the stream belongs */
	account_id?: string | null;
	/** A unique id for the stream */
	stream_id?: string | null;
	/** A hierarchical array of the categories to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget). All implementations are encouraged to use the new `personal_finance_category` instead of `category`. `personal_finance_category` provides… */
	category?: Array<string> | null;
	/** The ID of the category to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget). All implementations are encouraged to use the new `personal_finance_category` instead of `category`. `personal_finance_category` provides more meaningful… */
	category_id?: string | null;
	/** A description of the transaction stream. */
	description?: string | null;
	/** The merchant associated with the transaction stream. */
	merchant_name?: string | null;
	/** The posted date of the earliest transaction in the stream. */
	first_date?: string | null;
	/** The posted date of the latest transaction in the stream. */
	last_date?: string | null;
	/** The predicted date of the next payment. This will only be set if the next payment date can be predicted. */
	predicted_next_date?: string | null;
	frequency?: PlaidRecurringTransactionFrequency | null;
	/** An array of Plaid transaction IDs belonging to the stream, sorted by posted date. */
	transaction_ids?: Array<string> | null;
	average_amount?: PlaidTransactionStreamAmount | null;
	last_amount?: PlaidTransactionStreamAmount | null;
	/** Indicates whether the transaction stream is still live. */
	is_active?: boolean | null;
	status?: PlaidTransactionStreamStatus | null;
	personal_finance_category?: PlaidPersonalFinanceCategory | null;
	/** As the ability to modify transactions streams has been discontinued, this field will always be `false`. */
	is_user_modified?: boolean | null;
	/** The date and time of the most recent user modification. This will only be set if `is_user_modified` is `true`. */
	last_user_modified_datetime?: string | null;
};

/** Object with data pertaining to an amount on the transaction stream. */
export type PlaidTransactionStreamAmount = {
	/** Represents the numerical value of an amount. */
	amount?: number | null;
	/** The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`. See the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s. */
	iso_currency_code?: string | null;
	/** The unofficial currency code of the amount. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries. */
	unofficial_currency_code?: string | null;
};

/** The current status of the transaction stream. `MATURE`: A `MATURE` recurring stream should have at least 3 transactions and happen on a regular cadence (For Annual recurring stream, we will mark it `MATURE` after 2 instances). `EARLY_DETECTION`: When a recurring transaction first appears in the… */
export type PlaidTransactionStreamStatus = string;

/** TransactionsEnrichResponse defines the response schema for `/transactions/enrich`. */
export type PlaidTransactionsEnrichResponse = {
	/** A list of enriched transactions. */
	enriched_transactions?: Array<PlaidClientProvidedEnrichedTransaction> | null;
	request_id?: PlaidRequestID | null;
};

/** TransactionsGetResponse defines the response schema for `/transactions/get` */
export type PlaidTransactionsGetResponse = {
	/** An array containing the `accounts` associated with the Item for which transactions are being returned. Each transaction can be mapped to its corresponding account via the `account_id` field. */
	accounts?: Array<PlaidAccountBase> | null;
	/** An array containing transactions from the account. Transactions are returned in reverse chronological order, with the most recent at the beginning of the array. The maximum number of transactions returned is determined by the `count` parameter. */
	transactions?: Array<PlaidTransaction> | null;
	/** The total number of transactions available within the date range specified. If `total_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter. */
	total_transactions?: number | null;
	item?: PlaidItem | null;
	request_id?: PlaidRequestID | null;
};

/** TransactionsRecurringGetResponse defines the response schema for `/transactions/recurring/get` */
export type PlaidTransactionsRecurringGetResponse = {
	/** An array of inflow transaction streams. */
	inflow_streams?: Array<PlaidTransactionStream> | null;
	/** An array of expense transaction streams. */
	outflow_streams?: Array<PlaidTransactionStream> | null;
	/** Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time transaction streams for the given account were updated on */
	updated_datetime?: string | null;
	personal_finance_category_version?: PlaidPersonalFinanceCategoryVersion | null;
	request_id?: PlaidRequestID | null;
};

/** TransactionsRefreshResponse defines the response schema for `/transactions/refresh` */
export type PlaidTransactionsRefreshResponse = {
	request_id?: PlaidRequestID | null;
};

/** TransactionsSyncResponse defines the response schema for `/transactions/sync` */
export type PlaidTransactionsSyncResponse = {
	transactions_update_status?: PlaidTransactionsUpdateStatus | null;
	/** An array of accounts at a financial institution associated with the transactions in this response. Only accounts that have associated transactions will be shown. For example, `investment`-type accounts will be omitted. */
	accounts?: Array<PlaidAccountBase> | null;
	/** Transactions that have been added to the Item since `cursor` ordered by ascending last modified time. */
	added?: Array<PlaidTransaction> | null;
	/** Transactions that have been modified on the Item since `cursor` ordered by ascending last modified time. */
	modified?: Array<PlaidTransaction> | null;
	/** Transactions that have been removed from the Item since `cursor` ordered by ascending last modified time. */
	removed?: Array<PlaidRemovedTransaction> | null;
	/** Cursor used for fetching any future updates after the latest update provided in this response. The cursor obtained after all pages have been pulled (indicated by `has_more` being `false`) will be valid for at least 1 year. This cursor should be persisted for later calls. If transactions are not… */
	next_cursor?: string | null;
	/** Represents if more than requested count of transaction updates exist. If true, the additional updates can be fetched by making an additional request with `cursor` set to `next_cursor`. If `has_more` is true, it's important to pull all available pages, to make it less likely for underlying data… */
	has_more?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** A description of the update status for transaction pulls of an Item. This field contains the same information provided by transactions webhooks, and may be helpful for webhook troubleshooting or when recovering from missed webhooks. `TRANSACTIONS_UPDATE_STATUS_UNKNOWN`: Unable to fetch… */
export type PlaidTransactionsUpdateStatus = string;

/** Represents a transfer within the Transfers API. */
export type PlaidTransfer = {
	id?: PlaidTransferID | null;
	authorization_id?: PlaidTransferAuthorizationID | null;
	ach_class?: PlaidACHClass | null;
	/** The Plaid `account_id` corresponding to the end-user account that will be debited or credited. */
	account_id?: string | null;
	funding_account_id?: PlaidTransferFundingAccountIDResponseNullable | null;
	ledger_id?: PlaidTransferLedgerID | null;
	type?: PlaidTransferType | null;
	user?: PlaidTransferUserInResponse | null;
	amount?: PlaidTransferAmount | null;
	/** The description of the transfer. */
	description?: string | null;
	/** The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z` */
	created?: string | null;
	status?: PlaidTransferStatus | null;
	sweep_status?: PlaidTransferSweepStatus | null;
	network?: PlaidTransferNetwork | null;
	wire_details?: PlaidTransferWireDetails | null;
	/** When `true`, you can still cancel this transfer. */
	cancellable?: boolean | null;
	failure_reason?: PlaidTransferFailure | null;
	metadata?: PlaidTransferMetadata | null;
	/** Plaid's unique identifier for the origination account that was used for this transfer. */
	origination_account_id?: string | null;
	guarantee_decision?: PlaidTransferAuthorizationGuaranteeDecision | null;
	guarantee_decision_rationale?: PlaidTransferAuthorizationGuaranteeDecisionRationale | null;
	guarantee_details?: PlaidTransferGuaranteeDetails | null;
	/** The currency of the transfer amount, e.g. "USD" */
	iso_currency_code?: string | null;
	/** The date 3 business days from settlement date indicating the following ACH returns can no longer happen: R01, R02, R03, R29. This will be of the form YYYY-MM-DD. */
	standard_return_window?: string | null;
	/** The date 61 business days from settlement date indicating the following ACH returns can no longer happen: R05, R07, R10, R11, R51, R33, R37, R38, R52, R53. This will be of the form YYYY-MM-DD. */
	unauthorized_return_window?: string | null;
	/** Deprecated for Plaid Ledger clients, use `expected_funds_available_date` instead. */
	expected_settlement_date?: string | null;
	/** The expected date when funds from a transfer will be made available and can be withdrawn from the associated ledger balance, assuming the debit does not return before this date. If the transfer does return before this date, this field will be null. Only applies to debit transfers. This will be… */
	expected_funds_available_date?: string | null;
	/** The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a [Platform customer](https://plaid.com/docs/transfer/application/#originators-vs-platforms). */
	originator_client_id?: string | null;
	/** A list of refunds associated with this transfer. */
	refunds?: Array<PlaidTransferRefund> | null;
	/** The id of the recurring transfer if this transfer belongs to a recurring transfer. */
	recurring_transfer_id?: string | null;
	/** The expected sweep settlement schedule of this transfer, assuming this transfer is not `returned`. Only applies to ACH debit transfers. */
	expected_sweep_settlement_schedule?: Array<PlaidTransferExpectedSweepSettlementScheduleItem> | null;
	credit_funds_source?: PlaidTransferCreditFundsSource | null;
	facilitator_fee?: PlaidTransferFacilitatorFee | null;
	network_trace_id?: PlaidTransferNetworkTraceID | null;
};

/** The amount of the transfer (decimal string with two digits of precision e.g. "10.00"). When calling `/transfer/authorization/create`, specify the maximum amount to authorize. When calling `/transfer/create`, specify the exact amount of the transfer, up to a maximum of the amount authorized. If… */
export type PlaidTransferAmount = string;

/** Contains the authorization decision for a proposed transfer. */
export type PlaidTransferAuthorization = {
	id?: PlaidTransferAuthorizationID | null;
	/** The datetime representing when the authorization was created, in the format `2006-01-02T15:04:05Z`. */
	created?: string | null;
	decision?: PlaidTransferAuthorizationDecision | null;
	decision_rationale?: PlaidTransferAuthorizationDecisionRationale | null;
	guarantee_decision?: PlaidTransferAuthorizationGuaranteeDecision | null;
	guarantee_decision_rationale?: PlaidTransferAuthorizationGuaranteeDecisionRationale | null;
	guarantee_details?: PlaidAuthorizationGuaranteeDetails | null;
	payment_risk?: PlaidTransferAuthorizationPaymentRisk | null;
	proposed_transfer?: PlaidTransferAuthorizationProposedTransfer | null;
};

/** Defines the response schema for `/transfer/authorization/cancel` */
export type PlaidTransferAuthorizationCancelResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/authorization/create` */
export type PlaidTransferAuthorizationCreateResponse = {
	authorization?: PlaidTransferAuthorization | null;
	request_id?: PlaidRequestID | null;
};

/** A decision regarding the proposed transfer. `approved` - The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but… */
export type PlaidTransferAuthorizationDecision = string;

/** The rationale for Plaid's decision regarding a proposed transfer. It is always set for `declined` decisions, and may or may not be null for `approved` decisions. */
export type PlaidTransferAuthorizationDecisionRationale = {
	code?: PlaidTransferAuthorizationDecisionRationaleCode | null;
	/** A human-readable description of the code associated with a transfer approval or transfer decline. */
	description?: string | null;
} | null;

/** A code representing the rationale for approving or declining the proposed transfer. If the `rationale_code` is `null`, the transfer passed the authorization check. Any non-`null` value for an `approved` transfer indicates that the authorization check could not be run and that you should perform… */
export type PlaidTransferAuthorizationDecisionRationaleCode = string;

/** Indicates whether the transfer is guaranteed by Plaid (Guarantee customers only). This field will contain either `GUARANTEED` or `NOT_GUARANTEED` indicating whether Plaid will guarantee the transfer. */
export type PlaidTransferAuthorizationGuaranteeDecision = string | null;

/** The rationale for Plaid's decision to not guarantee a transfer. Will be `null` unless `guarantee_decision` is `NOT_GUARANTEED`. */
export type PlaidTransferAuthorizationGuaranteeDecisionRationale = {
	code?: PlaidTransferAuthorizationGuaranteeDecisionRationaleCode | null;
	/** A human-readable description of why the transfer cannot be guaranteed. */
	description?: string | null;
} | null;

/** A code representing the reason Plaid declined to guarantee this transfer: `RETURN_BANK`: The risk of a bank-initiated return (for example, an R01/NSF) is too high to guarantee this transfer. `RETURN_CUSTOMER`: The risk of a customer-initiated return (for example, a R10/Unauthorized) is too high… */
export type PlaidTransferAuthorizationGuaranteeDecisionRationaleCode = string;

/** Plaid's unique identifier for a transfer authorization. */
export type PlaidTransferAuthorizationID = string;

/** This object includes the scores and risk level. This response is offered as an add-on to `/transfer/authorization/create`. To request access to these fields, please contact your Plaid account manager. */
export type PlaidTransferAuthorizationPaymentRisk = {
	/** A score from 1-99 that indicates the transaction return risk: a higher risk score suggests a higher return likelihood. The score evaluates the transaction return risk because an account is overdrawn or because an ineligible account is used and covers return codes: "R01", "R02", "R03", "R04",… */
	bank_initiated_return_score?: number | null;
	/** A score from 1-99 that indicates the transaction return risk: a higher risk score suggests a higher return likelihood. The score evaluates the transaction return risk of an unauthorized debit and covers return codes: "R05", "R07", "R10", "R11", "R29". These returns typically have a return time… */
	customer_initiated_return_score?: number | null;
	risk_level?: PlaidTransferAuthorizationRiskLevel | null;
	/** If bank information was not available to be used, this array contains warnings describing why bank data is missing. If you want to receive an API error instead of scores in the case of missing bank data, file a support ticket or contact your Plaid account manager. */
	warnings?: Array<PlaidSignalWarning> | null;
} | null;

/** Details regarding the proposed transfer. */
export type PlaidTransferAuthorizationProposedTransfer = {
	ach_class?: PlaidACHClass | null;
	/** The Plaid `account_id` for the account that will be debited or credited. */
	account_id?: string | null;
	funding_account_id?: PlaidTransferFundingAccountIDResponseNullable | null;
	ledger_id?: PlaidTransferLedgerID | null;
	type?: PlaidTransferType | null;
	user?: PlaidTransferUserInResponse | null;
	amount?: PlaidTransferAmount | null;
	/** The amount originally requested by the client when creating the authorization (decimal string with two digits of precision e.g. "800.00"). This may differ from `amount`, the amount Plaid proposes to transfer, when only a partial amount is offered as part of an Adaptive Guarantee. */
	requested_amount?: string | null;
	/** The network or rails used for the transfer. */
	network?: string | null;
	wire_details?: PlaidTransferWireDetails | null;
	/** Plaid's unique identifier for the origination account that was used for this transfer. */
	origination_account_id?: string | null;
	/** The currency of the transfer amount. The default value is "USD". */
	iso_currency_code?: string | null;
	/** The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a [Platform customer](https://plaid.com/docs/transfer/application/#originators-vs-platforms). */
	originator_client_id?: string | null;
	credit_funds_source?: PlaidTransferCreditFundsSource | null;
};

/** Comprises five risk categories (high risk, medium-high risk, medium risk, medium-low risk, low risk) based on the probability of return */
export type PlaidTransferAuthorizationRiskLevel = string | null;

/** Defines the response schema for `/transfer/cancel` */
export type PlaidTransferCancelResponse = {
	request_id?: PlaidRequestID | null;
};

/** Contains the supported service types in RTP */
export type PlaidTransferCapabilitiesGetRTP = {
	/** When `true`, the linked Item's institution supports RTP credit transfer. */
	credit?: boolean | null;
};

/** Defines the response schema for `/transfer/capabilities/get` */
export type PlaidTransferCapabilitiesGetResponse = {
	institution_supported_networks?: PlaidInstitutionSupportedNetworks | null;
	request_id?: PlaidRequestID | null;
};

/** Contains the supported service types in RfP */
export type PlaidTransferCapabilitiesGetRfP = {
	/** When `true`, the linked Item's institution supports RfP debit transfer. */
	debit?: boolean | null;
	/** The maximum amount (decimal string with two digits of precision e.g. "10.00") for originating RfP transfers with the given institution. */
	max_amount?: string | null;
	/** The currency of the `max_amount`, e.g. "USD". */
	iso_currency_code?: string | null;
};

/** Defines the response schema for `/transfer/configuration/get` */
export type PlaidTransferConfigurationGetResponse = {
	request_id?: PlaidRequestID | null;
	/** The max limit of dollar amount of a single transfer (decimal string with two digits of precision e.g. "10.00"). */
	max_single_transfer_amount?: string | null;
	/** The max limit of dollar amount of a single credit transfer (decimal string with two digits of precision e.g. "10.00"). */
	max_single_transfer_credit_amount?: string | null;
	/** The max limit of dollar amount of a single debit transfer (decimal string with two digits of precision e.g. "10.00"). */
	max_single_transfer_debit_amount?: string | null;
	/** The max limit of sum of dollar amount of credit transfers in last 24 hours (decimal string with two digits of precision e.g. "10.00"). */
	max_daily_credit_amount?: string | null;
	/** The max limit of sum of dollar amount of debit transfers in last 24 hours (decimal string with two digits of precision e.g. "10.00"). */
	max_daily_debit_amount?: string | null;
	/** The max limit of sum of dollar amount of credit and debit transfers in one calendar month (decimal string with two digits of precision e.g. "10.00"). */
	max_monthly_amount?: string | null;
	/** The max limit of sum of dollar amount of credit transfers in one calendar month (decimal string with two digits of precision e.g. "10.00"). */
	max_monthly_credit_amount?: string | null;
	/** The max limit of sum of dollar amount of debit transfers in one calendar month (decimal string with two digits of precision e.g. "10.00"). */
	max_monthly_debit_amount?: string | null;
	/** The currency of the dollar amount, e.g. "USD". */
	iso_currency_code?: string | null;
};

/** Defines the response schema for `/transfer/create` */
export type PlaidTransferCreateResponse = {
	transfer?: PlaidTransfer | null;
	request_id?: PlaidRequestID | null;
};

/** This field is now deprecated. You may ignore it for transfers created on and after 12/01/2023. Specifies the source of funds for the transfer. Only valid for `credit` transfers, and defaults to `sweep` if not specified. This field is not specified for `debit` transfers. `sweep` - Sweep funds… */
export type PlaidTransferCreditFundsSource = string | null;

/** Originator's diligence status. */
export type PlaidTransferDiligenceStatus = string;

/** Represents an event in the Transfers API. */
export type PlaidTransferEvent = {
	/** Plaid's unique identifier for this event. IDs are sequential unsigned 64-bit integers. */
	event_id?: number | null;
	/** The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`. */
	timestamp?: string | null;
	event_type?: PlaidTransferEventType | null;
	/** The account ID associated with the transfer. This field is omitted for Plaid Ledger Sweep events. */
	account_id?: string | null;
	funding_account_id?: PlaidTransferFundingAccountIDResponseNullable | null;
	ledger_id?: PlaidTransferLedgerID | null;
	/** Plaid's unique identifier for a transfer. This field is an empty string for Plaid Ledger Sweep events. */
	transfer_id?: string | null;
	/** The ID of the origination account that this balance belongs to. */
	origination_account_id?: string | null;
	transfer_type?: PlaidOmittableTransferType | null;
	/** The amount of the transfer (decimal string with two digits of precision e.g. "10.00"). For refund events and `funds_available` events, this is the amount associated with the event, such as the refund amount, rather than the original transfer amount. This field is omitted for Plaid Ledger Sweep… */
	transfer_amount?: string | null;
	failure_reason?: PlaidTransferFailure | null;
	sweep_id?: PlaidTransferSweepIDNullable | null;
	sweep_amount?: PlaidTransferSweepAmount | null;
	/** A signed amount associated with this event (decimal string with two digits of precision e.g. "10.00" or "-10.00"). */
	event_amount?: string | null;
	/** Plaid's unique identifier for a refund. A non-null value indicates the event is for the associated refund of the transfer. */
	refund_id?: string | null;
	/** The Plaid client ID that is the originator of the transfer that this event applies to. Only present if the transfer was created on behalf of another client as a third-party sender (TPS). */
	originator_client_id?: string | null;
	/** The `id` returned by the `/transfer/intent/create` endpoint, for transfers created via Transfer UI. For transfers not created by Transfer UI, this field is omitted. This will currently only be populated for RfP transfers. */
	intent_id?: string | null;
	/** The fee amount deducted from the original transfer during a wire return, if applicable. */
	wire_return_fee?: string | null;
};

/** Defines the response schema for `/transfer/event/list` */
export type PlaidTransferEventListResponse = {
	transfer_events?: Array<PlaidTransferEvent> | null;
	/** Whether there are more events to be pulled from the endpoint that have not already been returned */
	has_more?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/event/sync` */
export type PlaidTransferEventSyncResponse = {
	transfer_events?: Array<PlaidTransferEvent> | null;
	/** Whether there are more events to be pulled from the endpoint that have not already been returned */
	has_more?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** The type of event that this transfer represents. Event types with prefix `sweep` represent events for Plaid Ledger sweeps. `pending`: A new transfer was created; it is in the pending state. `cancelled`: The transfer was cancelled by the client. `failed`: The transfer failed, no funds were moved.… */
export type PlaidTransferEventType = string;

/** Defines an expected sweep date and amount. */
export type PlaidTransferExpectedSweepSettlementScheduleItem = {
	/** The settlement date of a sweep for this transfer. */
	sweep_settlement_date?: string | null;
	/** The accumulated amount that has been swept by `sweep_settlement_date`. */
	swept_settled_amount?: string | null;
};

/** The amount to deduct from `transfer.amount` and distribute to the platform's Ledger balance as a facilitator fee (decimal string with two digits of precision e.g. "10.00"). The remainder will go to the end-customer's Ledger balance. This must be value greater than 0 and less than the… */
export type PlaidTransferFacilitatorFee = string;

/** The failure reason if the event type for a transfer is `"failed"` or `"returned"`, or the adjustment reason if the event type is `"adjustment"`. Null value otherwise. */
export type PlaidTransferFailure = {
	/** The failure code, e.g. `R01`. A failure code will be provided if the transfer status is `returned`, and may also be provided if the transfer status is `failed`. See [ACH return codes](https://plaid.com/docs/errors/transfer/#ach-return-codes) for a full listing of ACH return codes and [RTP/RfP… */
	failure_code?: string | null;
	/** The ACH return code, e.g. `R01`. A return code will be provided if the transfer status is `returned`, and may also be provided if the transfer status is `failed`. For a full listing of ACH return codes, see [Transfer errors](https://plaid.com/docs/errors/transfer/#ach-return-codes). */
	ach_return_code?: string | null;
	/** A human-readable description of the reason for the failure, reversal, or adjustment. */
	description?: string | null;
} | null;

/** The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited. */
export type PlaidTransferFundingAccountIDResponse = string;

/** The id of the associated funding account, available in the Plaid Dashboard. If present, this indicates which of your business checking accounts will be credited or debited. */
export type PlaidTransferFundingAccountIDResponseNullable = string | null;

/** Defines the response schema for `/transfer/get` */
export type PlaidTransferGetResponse = {
	transfer?: PlaidTransfer | null;
	request_id?: PlaidRequestID | null;
};

/** Adaptive guarantee details for a transfer, including the guaranteed amount and settlement schedule. Omitted when no guarantee was attempted. */
export type PlaidTransferGuaranteeDetails = {
	/** The amount currently covered by Plaid's guarantee (decimal string with two digits of precision e.g. "10.00"). This may change over time as scheduled tranches reach their observation window expiration and become guaranteed. */
	guaranteed_amount?: string | null;
	/** The adaptive guarantee settlement schedule for this transfer. */
	schedule?: Array<PlaidTransferGuaranteeScheduleItem> | null;
} | null;

/** The adaptive guarantee outcome for a transfer. `FULL_INSTANT`: The full transfer amount is guaranteed and funds are available instantly. `PARTIAL_INSTANT_ONLY`: A partial amount is guaranteed and available instantly; the remainder is not guaranteed. `PARTIAL_INSTANT_WITH_OBSERVATION_WINDOW`:… */
export type PlaidTransferGuaranteeOutcome = string;

/** A single entry in the adaptive guarantee settlement schedule, describing one tranche of guaranteed funds. Adds `observation_window_expiration_time`, which is only known once a transfer is created. */
export type PlaidTransferGuaranteeScheduleItem =
	PlaidAuthorizationGuaranteeScheduleItem & {
		/** The datetime when the observation window for this tranche expires. Present only when the tranche is subject to an observation window. This will be of the form `2006-01-02T15:04:05Z`. */
		observation_window_expiration_time?: string | null;
	};

/** Plaid's unique identifier for a transfer. */
export type PlaidTransferID = string;

/** The ID of the transfer to refund. */
export type PlaidTransferIDForRefund = string;

/** A decision regarding the proposed transfer. `APPROVED` - The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but… */
export type PlaidTransferIntentAuthorizationDecision = string | null;

/** Represents a transfer intent within Transfer UI. */
export type PlaidTransferIntentCreate = {
	/** Plaid's unique identifier for the transfer intent object. */
	id?: string | null;
	/** The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`. */
	created?: string | null;
	status?: PlaidTransferIntentStatus | null;
	/** The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation. */
	account_id?: string | null;
	/** Plaid's unique identifier for the origination account for the intent. If not provided, the default account will be used. */
	origination_account_id?: string | null;
	funding_account_id?: PlaidTransferFundingAccountIDResponse | null;
	amount?: PlaidTransferAmount | null;
	mode?: PlaidTransferIntentCreateMode | null;
	network?: PlaidTransferIntentCreateNetwork | null;
	ach_class?: PlaidACHClass | null;
	user?: PlaidTransferUserInResponse | null;
	/** A description for the underlying transfer. Maximum of 15 characters. */
	description?: string | null;
	metadata?: PlaidTransferMetadata | null;
	/** The currency of the transfer amount, e.g. "USD" */
	iso_currency_code?: string | null;
	/** When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only). */
	require_guarantee?: boolean | null;
};

/** The direction of the flow of transfer funds. `PAYMENT`: Transfers funds from an end user's account to your business account. `DISBURSEMENT`: Transfers funds from your business account to an end user's account. */
export type PlaidTransferIntentCreateMode = string;

/** The network or rails used for the transfer. Defaults to `same-day-ach`. For transfers submitted using `ach`, the Standard ACH cutoff is 8:30 PM Eastern Time. For transfers submitted using `same-day-ach`, the Same Day ACH cutoff is 3:00 PM Eastern Time. It is recommended to send the request 15… */
export type PlaidTransferIntentCreateNetwork = string;

/** Defines the response schema for `/transfer/intent/create` */
export type PlaidTransferIntentCreateResponse = {
	transfer_intent?: PlaidTransferIntentCreate | null;
	request_id?: PlaidRequestID | null;
};

/** Represents a transfer intent within Transfer UI. */
export type PlaidTransferIntentGet = {
	/** Plaid's unique identifier for a transfer intent object. */
	id?: string | null;
	/** The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`. */
	created?: string | null;
	status?: PlaidTransferIntentStatus | null;
	/** Plaid's unique identifier for the transfer created through the UI. Returned only if the transfer was successfully created. Null value otherwise. */
	transfer_id?: string | null;
	failure_reason?: PlaidTransferIntentGetFailureReason | null;
	authorization_decision?: PlaidTransferIntentAuthorizationDecision | null;
	authorization_decision_rationale?: PlaidTransferAuthorizationDecisionRationale | null;
	/** The Plaid `account_id` for the account that will be debited or credited. Returned only if `account_id` was set on intent creation. */
	account_id?: string | null;
	/** Plaid's unique identifier for the origination account used for the transfer. */
	origination_account_id?: string | null;
	funding_account_id?: PlaidTransferFundingAccountIDResponse | null;
	amount?: PlaidTransferAmount | null;
	mode?: PlaidTransferIntentCreateMode | null;
	network?: PlaidTransferIntentCreateNetwork | null;
	ach_class?: PlaidACHClass | null;
	user?: PlaidTransferUserInResponse | null;
	/** A description for the underlying transfer. Maximum of 15 characters. */
	description?: string | null;
	metadata?: PlaidTransferMetadata | null;
	/** The currency of the transfer amount, e.g. "USD" */
	iso_currency_code?: string | null;
	/** When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only). */
	require_guarantee?: boolean | null;
	guarantee_decision?: PlaidTransferAuthorizationGuaranteeDecision | null;
	guarantee_decision_rationale?: PlaidTransferAuthorizationGuaranteeDecisionRationale | null;
};

/** The reason for a failed transfer intent. Returned only if the transfer intent status is `failed`. Null otherwise. */
export type PlaidTransferIntentGetFailureReason = {
	/** A broad categorization of the error. */
	error_type?: string | null;
	/** A code representing the reason for a failed transfer intent (i.e., an API error or the authorization being declined). */
	error_code?: string | null;
	/** A human-readable description of the code associated with a failed transfer intent. */
	error_message?: string | null;
} | null;

/** Defines the response schema for `/transfer/intent/get` */
export type PlaidTransferIntentGetResponse = {
	transfer_intent?: PlaidTransferIntentGet | null;
	request_id?: PlaidRequestID | null;
};

/** The status of the transfer intent. `PENDING`: The transfer intent is pending. `SUCCEEDED`: The transfer intent was successfully created. `FAILED`: The transfer intent was unable to be created. */
export type PlaidTransferIntentStatus = string;

/** Information about the balance of the ledger held with Plaid. */
export type PlaidTransferLedgerBalance = {
	/** The amount of this balance available for use (decimal string with two digits of precision e.g. "10.00"). */
	available?: string | null;
	/** The amount of pending funds that are in processing (decimal string with two digits of precision e.g. "10.00"). */
	pending?: string | null;
};

/** Defines the response schema for `/transfer/ledger/deposit` */
export type PlaidTransferLedgerDepositResponse = {
	sweep?: PlaidTransferSweep | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/ledger/distribute` */
export type PlaidTransferLedgerDistributeResponse = {
	request_id?: PlaidRequestID | null;
};

/** Represents a ledger event in the Transfers API. */
export type PlaidTransferLedgerEvent = {
	/** Plaid's unique identifier for this ledger event. */
	ledger_event_id?: string | null;
	/** The ID of the ledger this event belongs to. */
	ledger_id?: string | null;
	/** The amount of the ledger event as a decimal string. */
	amount?: string | null;
	/** The ID of the transfer source that triggered this ledger event. */
	transfer_id?: string | null;
	/** The ID of the refund source that triggered this ledger event. */
	refund_id?: string | null;
	/** The ID of the sweep source that triggered this ledger event. */
	sweep_id?: string | null;
	/** A description of the ledger event. */
	description?: string | null;
	/** The new pending balance after this event. */
	pending_balance?: string | null;
	/** The new available balance after this event. */
	available_balance?: string | null;
	/** The type of ledger event. One of `transfer`, `refund`, `deposit`, `withdrawal`, `distribution`, or `manual_adjustment`. */
	type?: string | null;
	/** The datetime when this ledger event occurred. */
	timestamp?: string | null;
};

/** Defines the response schema for `/transfer/ledger/event/list` */
export type PlaidTransferLedgerEventListResponse = {
	ledger_events?: Array<PlaidTransferLedgerEvent> | null;
	/** Whether there are more events to be pulled from the endpoint that have not already been returned */
	has_more?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/ledger/get` */
export type PlaidTransferLedgerGetResponse = {
	/** The unique identifier of the Ledger that was returned. */
	ledger_id?: string | null;
	balance?: PlaidTransferLedgerBalance | null;
	/** The name of the Ledger */
	name?: string | null;
	/** Whether this Ledger is the client's default ledger. */
	is_default?: boolean | null;
	request_id?: PlaidRequestID | null;
};

/** Plaid's unique identifier for a Plaid Ledger Balance. */
export type PlaidTransferLedgerID = string | null;

/** Defines the response schema for `/transfer/ledger/withdraw` */
export type PlaidTransferLedgerWithdrawResponse = {
	sweep?: PlaidTransferSweep | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/list` */
export type PlaidTransferListResponse = {
	transfers?: Array<PlaidTransfer> | null;
	request_id?: PlaidRequestID | null;
};

/** The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply: The JSON values must be Strings (no nested JSON objects allowed) Only ASCII characters may be used Maximum of 50 key/value pairs Maximum key length of 40 characters Maximum… */
export type PlaidTransferMetadata = { [key: string]: string } | null;

/** Details regarding authorization usage. */
export type PlaidTransferMetricsGetAuthorizationUsage = {
	/** The daily credit utilization formatted as a decimal. */
	daily_credit_utilization?: string | null;
	/** The daily debit utilization formatted as a decimal. */
	daily_debit_utilization?: string | null;
	/** The monthly credit utilization formatted as a decimal. */
	monthly_credit_utilization?: string | null;
	/** The monthly debit utilization formatted as a decimal. */
	monthly_debit_utilization?: string | null;
} | null;

/** Defines the response schema for `/transfer/metrics/get` */
export type PlaidTransferMetricsGetResponse = {
	request_id?: PlaidRequestID | null;
	/** Sum of dollar amount of debit transfers created so far in the current day, Eastern Time (decimal string with two digits of precision e.g. "10.00"). */
	daily_debit_transfer_volume?: string | null;
	/** Sum of dollar amount of credit transfers created so far in the current day, Eastern Time (decimal string with two digits of precision e.g. "10.00"). */
	daily_credit_transfer_volume?: string | null;
	/** Sum of dollar amount of credit and debit transfers in current calendar month (decimal string with two digits of precision e.g. "10.00"). */
	monthly_transfer_volume?: string | null;
	/** Sum of dollar amount of debit transfers in current calendar month (decimal string with two digits of precision e.g. "10.00"). */
	monthly_debit_transfer_volume?: string | null;
	/** Sum of dollar amount of credit transfers in current calendar month (decimal string with two digits of precision e.g. "10.00"). */
	monthly_credit_transfer_volume?: string | null;
	/** The currency of the dollar amount, e.g. "USD". */
	iso_currency_code?: string | null;
	return_rates?: PlaidTransferMetricsGetReturnRates | null;
	authorization_usage?: PlaidTransferMetricsGetAuthorizationUsage | null;
};

/** Details regarding return rates. */
export type PlaidTransferMetricsGetReturnRates = {
	last_60d?: PlaidTransferMetricsGetReturnRatesOverInterval | null;
} | null;

/** Details regarding return rates. */
export type PlaidTransferMetricsGetReturnRatesOverInterval = {
	/** The overall return rate. */
	overall_return_rate?: string | null;
	/** The unauthorized return rate. */
	unauthorized_return_rate?: string | null;
	/** The administrative return rate. */
	administrative_return_rate?: string | null;
} | null;

/** Defines the response schema for `/transfer/migrate_account` */
export type PlaidTransferMigrateAccountResponse = {
	/** The Plaid `access_token` for the newly created Item. */
	access_token?: string | null;
	/** The Plaid `account_id` for the newly created Item. */
	account_id?: string | null;
	request_id?: PlaidRequestID | null;
};

/** The network or rails used for the transfer. For transfers submitted as `ach` or `same-day-ach`, the Standard ACH cutoff is 8:30 PM Eastern Time. For transfers submitted as `same-day-ach`, the Same Day ACH cutoff is 3:00 PM Eastern Time. It is recommended to send the request 15 minutes prior to… */
export type PlaidTransferNetwork = string;

/** The trace identifier for the transfer based on its network. This will only be set after the transfer has posted. For `ach` or `same-day-ach` transfers, this is the ACH trace number. For `rtp` transfers, this is the Transaction Identification number. For `wire` transfers, this is the IMAD (Input… */
export type PlaidTransferNetworkTraceID = string | null;

/** Defines the response schema for `/transfer/originator/funding_account/create` */
export type PlaidTransferOriginatorFundingAccountCreateResponse = {
	funding_account_id?: PlaidTransferFundingAccountIDResponse | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/originator/get` */
export type PlaidTransferOriginatorGetResponse = {
	originator?: PlaidDetailedOriginator | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/originator/list` */
export type PlaidTransferOriginatorListResponse = {
	originators?: Array<PlaidOriginator> | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/platform/originator/create` */
export type PlaidTransferPlatformOriginatorCreateResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/platform/person/create` */
export type PlaidTransferPlatformPersonCreateResponse = {
	request_id?: PlaidRequestID | null;
	/** An ID that should be used when submitting additional requirements that are associated with this person. */
	person_id?: string | null;
};

/** A piece of information that is required for originator onboarding. */
export type PlaidTransferPlatformRequirement = {
	/** The type of requirement. */
	requirement_type?: string | null;
	/** UUID of the person associated with the requirement. Only present for individual-scoped requirements. */
	person_id?: string | null;
};

/** Defines the response schema for `/transfer/platform/requirement/submit` */
export type PlaidTransferPlatformRequirementSubmitResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/recurring/cancel` */
export type PlaidTransferRecurringCancelResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/recurring/create` */
export type PlaidTransferRecurringCreateResponse = {
	recurring_transfer?: PlaidRecurringTransferNullable | null;
	decision?: PlaidTransferAuthorizationDecision | null;
	decision_rationale?: PlaidTransferAuthorizationDecisionRationale | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/recurring/get` */
export type PlaidTransferRecurringGetResponse = {
	recurring_transfer?: PlaidRecurringTransfer | null;
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/recurring/list` */
export type PlaidTransferRecurringListResponse = {
	recurring_transfers?: Array<PlaidRecurringTransfer> | null;
	request_id?: PlaidRequestID | null;
};

/** Networks eligible for recurring transfers. */
export type PlaidTransferRecurringNetwork = string;

/** The schedule that the recurring transfer will be executed on. */
export type PlaidTransferRecurringSchedule = {
	interval_unit?: PlaidTransferScheduleIntervalUnit | null;
	interval_count?: PlaidTransferScheduleIntervalCount | null;
	/** The day of the interval on which to schedule the transfer. If the `interval_unit` is `week`, `interval_execution_day` should be an integer from 1 (Monday) to 5 (Friday). If the `interval_unit` is `month`, `interval_execution_day` should be an integer indicating which day of the month to make the… */
	interval_execution_day?: number | null;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will begin on the first `interval_execution_day` on or after the `start_date`. For `rtp` recurring transfers, `start_date` must be in the future. Otherwise, if the first `interval_execution_day`… */
	start_date?: string | null;
	/** A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will end on the last `interval_execution_day` on or before the `end_date`. If the `interval_execution_day` between the start date and the end date (inclusive) is also the same day that… */
	end_date?: string | null;
};

/** The status of the recurring transfer. `active`: The recurring transfer is currently active. `cancelled`: The recurring transfer was cancelled by the client or Plaid. `expired`: The recurring transfer has completed all originations according to its recurring schedule. */
export type PlaidTransferRecurringStatus = string;

/** Represents a refund within the Transfers API. */
export type PlaidTransferRefund = {
	id?: PlaidTransferRefundID | null;
	transfer_id?: PlaidTransferIDForRefund | null;
	amount?: PlaidTransferRefundAmount | null;
	status?: PlaidTransferRefundStatus | null;
	failure_reason?: PlaidTransferRefundFailure | null;
	ledger_id?: PlaidTransferLedgerID | null;
	/** The datetime when this refund was created. This will be of the form `2006-01-02T15:04:05Z` */
	created?: string | null;
	network_trace_id?: PlaidTransferNetworkTraceID | null;
};

/** The amount of the refund (decimal string with two digits of precision e.g. "10.00"). */
export type PlaidTransferRefundAmount = string;

/** Defines the response schema for `/transfer/refund/cancel` */
export type PlaidTransferRefundCancelResponse = {
	request_id?: PlaidRequestID | null;
};

/** Defines the response schema for `/transfer/refund/create` */
export type PlaidTransferRefundCreateResponse = {
	refund?: PlaidTransferRefund | null;
	request_id?: PlaidRequestID | null;
};

/** The failure reason if the status for a refund is `"failed"` or `"returned"`. Null value otherwise. */
export type PlaidTransferRefundFailure = {
	/** The failure code, e.g. `R01`. A failure code will be provided if and only if the refund status is `returned`. See [ACH return codes](https://plaid.com/docs/errors/transfer/#ach-return-codes) for a full listing of ACH return codes and [RTP/RfP error… */
	failure_code?: string | null;
	/** The ACH return code, e.g. `R01`. A return code will be provided if and only if the refund status is `returned`. For a full listing of ACH return codes, see [Transfer errors](https://plaid.com/docs/errors/transfer/#ach-return-codes). This field is deprecated in favor of the more versatile… */
	ach_return_code?: string | null;
	/** A human-readable description of the reason for the failure or reversal. */
	description?: string | null;
} | null;

/** Defines the response schema for `/transfer/refund/get` */
export type PlaidTransferRefundGetResponse = {
	refund?: PlaidTransferRefund | null;
	request_id?: PlaidRequestID | null;
};

/** Plaid's unique identifier for a refund. */
export type PlaidTransferRefundID = string;

/** The status of the refund. `pending`: A new refund was created; it is in the pending state. `posted`: The refund has been successfully submitted to the payment network. `settled`: Credits have been refunded to the Plaid linked account. `cancelled`: The refund was cancelled by the client.… */
export type PlaidTransferRefundStatus = string;

/** The number of recurring `interval_units` between originations. The recurring interval (before holiday adjustment) is calculated by multiplying `interval_unit` and `interval_count`. For example, to schedule a recurring transfer which originates once every two weeks, set `interval_unit` = `week`… */
export type PlaidTransferScheduleIntervalCount = number;

/** The unit of the recurring interval. */
export type PlaidTransferScheduleIntervalUnit = string;

/** The status of the transfer. `pending`: A new transfer was created; it is in the pending state. `posted`: The transfer has been successfully submitted to the payment network. `settled`: The transfer was successfully completed by the payment network. Note that funds from received debits are not… */
export type PlaidTransferStatus = string;

/** Describes a sweep of funds to / from the sweep account. A sweep is associated with many sweep events (events of type `swept` or `return_swept`) which can be retrieved by invoking the `/transfer/event/list` endpoint with the corresponding `sweep_id`. `swept` events occur when the transfer amount… */
export type PlaidTransferSweep = {
	/** Identifier of the sweep. */
	id?: string | null;
	funding_account_id?: PlaidTransferFundingAccountIDResponse | null;
	ledger_id?: PlaidTransferLedgerID | null;
	/** The datetime when the sweep occurred, in RFC 3339 format. */
	created?: string | null;
	/** Signed decimal amount of the sweep as it appears on your sweep account ledger (e.g. "-10.00") If amount is not present, the sweep was net-settled to zero and outstanding debits and credits between the sweep account and Plaid are balanced. */
	amount?: string | null;
	/** The currency of the sweep, e.g. "USD". */
	iso_currency_code?: string | null;
	/** The date when the sweep settled, in the YYYY-MM-DD format. */
	settled?: string | null;
	/** The expected date when funds from a ledger deposit will be made available and can be withdrawn from the associated ledger balance. Only applies to deposits. This will be of the form YYYY-MM-DD. */
	expected_funds_available_date?: string | null;
	status?: PlaidSweepStatus | null;
	trigger?: PlaidSweepTrigger | null;
	/** The description of the deposit that will be passed to the receiving bank (up to 10 characters). Note that banks utilize this field differently, and may or may not show it on the bank statement. */
	description?: string | null;
	network_trace_id?: PlaidTransferNetworkTraceID | null;
	failure_reason?: PlaidSweepFailure | null;
};

/** A signed amount of how much was `swept` or `return_swept` for this transfer (decimal string with two digits of precision e.g. "-5.50"). */
export type PlaidTransferSweepAmount = string | null;

/** Defines the response schema for `/transfer/sweep/get` */
export type PlaidTransferSweepGetResponse = {
	sweep?: PlaidTransferSweep | null;
	request_id?: PlaidRequestID | null;
};

/** Plaid's unique identifier for a sweep. */
export type PlaidTransferSweepIDNullable = string | null;

/** Defines the response schema for `/transfer/sweep/list` */
export type PlaidTransferSweepListResponse = {
	sweeps?: Array<PlaidTransferSweep> | null;
	request_id?: PlaidRequestID | null;
};

/** The status of the sweep for the transfer. `unswept`: The transfer hasn't been swept yet. Transfers that are cancelled, fail, or are returned before being swept remain `unswept`. `swept`: The transfer was swept to the sweep account. `swept_settled`: Credits are available to be withdrawn or debits… */
export type PlaidTransferSweepStatus = string | null;

/** Defines the test clock for a transfer. */
export type PlaidTransferTestClock = {
	test_clock_id?: PlaidTransferTestClockID | null;
	virtual_time?: PlaidVirtualTime | null;
};

/** Plaid's unique identifier for a test clock. For more details, see [Simulating recurring transfers](https://plaid.com/docs/transfer/sandbox/#simulating-recurring-transfers). */
export type PlaidTransferTestClockID = string;

/** The type of transfer. This will be either `debit` or `credit`. A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account. */
export type PlaidTransferType = string;

/** The address associated with the account holder. */
export type PlaidTransferUserAddressInResponse = {
	/** The street number and name (i.e., "100 Market St."). */
	street?: string | null;
	/** Ex. "San Francisco" */
	city?: string | null;
	/** The state or province (e.g., "CA"). */
	region?: string | null;
	/** The postal code (e.g., "94103"). */
	postal_code?: string | null;
	/** A two-letter country code (e.g., "US"). */
	country?: string | null;
} | null;

/** The legal name and other information for the account holder. */
export type PlaidTransferUserInResponse = {
	/** The user's legal name. */
	legal_name?: string | null;
	/** The user's phone number. */
	phone_number?: string | null;
	/** The user's email address. */
	email_address?: string | null;
	address?: PlaidTransferUserAddressInResponse | null;
};

/** Information specific to wire transfers. */
export type PlaidTransferWireDetails = {
	/** Additional information from the wire originator to the beneficiary. Max 140 characters; no single word may exceed 35 characters. */
	message_to_beneficiary?: string | null;
	/** The fee amount deducted from the original transfer during a wire return, if applicable. */
	wire_return_fee?: string | null;
} | null;

/** Represents a calculated Trust Index Score. */
export type PlaidTrustIndex = {
	/** The overall trust index score. */
	score?: number | null;
	/** The versioned name of the Trust Index model used for scoring. */
	model?: string | null;
	subscores?: PlaidTrustIndexSubscores | null;
} | null;

/** Represents Trust Index Subscore. */
export type PlaidTrustIndexSubscore = {
	/** The subscore score. */
	score?: number | null;
} | null;

/** Contains sub-score metadata. */
export type PlaidTrustIndexSubscores = {
	device_and_connection?: PlaidTrustIndexSubscore | null;
	bank_account_insights?: PlaidTrustIndexSubscore | null;
} | null;

/** An 'http' or 'https' URL (must begin with either of those). */
export type PlaidURL = string;

/** An 'http' or 'https' URL (must begin with either of those). */
export type PlaidURLNullable = string | null;

/** UTC offset of the timezone associated with the IP address. */
export type PlaidUTCOffset = string | null;

/** The identity data permissioned by the end user during the authorization flow. */
export type PlaidUserAccountIdentity = {
	name?: PlaidUserAccountIdentityName | null;
	address?: PlaidUserAccountIdentityAddress | null;
	/** The user's phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format */
	phone_number?: string | null;
	/** The user's email address. */
	email?: string | null;
	/** The user's date of birth. */
	date_of_birth?: string | null;
	/** The user's Social Security number. */
	ssn?: string | null;
	/** The last 4 digits of the user's Social Security number. */
	ssn_last_4?: string | null;
} | null;

/** The user's address. */
export type PlaidUserAccountIdentityAddress = {
	/** The full city name */
	city?: string | null;
	/** The region or state. Example: `"NC"` */
	region?: string | null;
	/** The full street address Example: `"564 Main Street, APT 15"` */
	street?: string | null;
	/** The second line street address */
	street2?: string | null;
	/** The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`. */
	postal_code?: string | null;
	/** The ISO 3166-1 alpha-2 country code */
	country?: string | null;
} | null;

/** Edit counts over various time periods. */
export type PlaidUserAccountIdentityEditCounts = {
	/** Number of edits in the current session */
	edits_current?: number | null;
	/** Number of edits in the last 1 day */
	edits_1d?: number | null;
	/** Number of edits in the last 30 days */
	edits_30d?: number | null;
	/** Number of edits in the last 365 days */
	edits_365d?: number | null;
	/** Total number of edits */
	edits_all_time?: number | null;
};

/** Statistics tracking the number of edits made to identity fields over various time periods. */
export type PlaidUserAccountIdentityEditHistory = {
	name?: PlaidUserAccountIdentityEditCounts | null;
	address?: PlaidUserAccountIdentityEditCounts | null;
	email?: PlaidUserAccountIdentityEditCounts | null;
	date_of_birth?: PlaidUserAccountIdentityEditCounts | null;
	official_document?: PlaidUserAccountIdentityOfficialDocument | null;
} | null;

/** The user's first name and last name. */
export type PlaidUserAccountIdentityName = {
	first_name?: string | null;
	last_name?: string | null;
} | null;

/** Official identity document edit statistics. */
export type PlaidUserAccountIdentityOfficialDocument = {
	ssn?: PlaidUserAccountIdentityEditCounts | null;
} | null;

/** An Item created during a Layer authorization session. */
export type PlaidUserAccountItem = {
	/** The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive. */
	item_id?: string | null;
	access_token?: PlaidAccessToken | null;
};

/** UserAccountSessionGetResponse defines the response schema for `/user_account/session/get` */
export type PlaidUserAccountSessionGetResponse = {
	/** Overall IDV status for the session. Omitted when IDV status retrieval is disabled, no verification exists, or its status is unavailable. Use the IDV endpoints for detailed results. */
	idv_session_status?: PlaidIdentityVerificationStatus | null;
	/** The Link session identifier associated with this session. Null for sessions without a valid Link session identifier. */
	link_session_id?: string | null;
	identity?: PlaidUserAccountIdentity | null;
	items?: Array<PlaidUserAccountItem> | null;
	identity_edit_history?: PlaidUserAccountIdentityEditHistory | null;
	request_id?: PlaidRequestID | null;
};

/** UserCreateResponse defines the response schema for `/user/create` */
export type PlaidUserCreateResponse = {
	user_token?: PlaidUserToken | null;
	user_id?: PlaidNewUserID | null;
	request_id?: PlaidRequestID | null;
};

/** UserGetResponse defines the response schema for `/user/get`. */
export type PlaidUserGetResponse = {
	request_id?: PlaidRequestID | null;
	user_id?: PlaidNewUserID | null;
	/** Client provided user ID. */
	client_user_id?: string | null;
	/** Timestamp of user creation. */
	created_at?: string | null;
	/** Timestamp of last user update. */
	updated_at?: string | null;
	identity?: PlaidClientUserIdentity | null;
};

/** The user's Guaranteed ACH debit limits. Daily, weekly, and monthly limits are configured ceilings, not remaining capacity. Each rolling limit is `null` when no ceiling is enabled for that window. */
export type PlaidUserGuaranteeLimits = {
	transaction_limit?: (PlaidUserTransferLimitAmount & PlaidJsonValue) | null;
	daily_limit?: PlaidUserTransferLimitAmountNullable | null;
	weekly_limit?: PlaidUserTransferLimitAmountNullable | null;
	monthly_limit?: PlaidUserTransferLimitAmountNullable | null;
};

/** ID number submitted by the user. If the user has not submitted this data yet, this field will be `null`. Otherwise, both fields are guaranteed to be filled. */
export type PlaidUserIDNumber = {
	value?: PlaidIDNumberValue | null;
	type?: PlaidIDNumberType | null;
} | null;

/** UserItemsAssociateResponse defines the response schema for `/user/items/associate` */
export type PlaidUserItemsAssociateResponse = {
	request_id?: PlaidRequestID | null;
};

/** UserItemsGetResponse defines the response schema for `/user/items/get` */
export type PlaidUserItemsGetResponse = {
	items?: Array<PlaidItem> | null;
	request_id?: PlaidRequestID | null;
};

/** UserItemsRemoveResponse defines the response schema for `/user/items/remove` */
export type PlaidUserItemsRemoveResponse = {
	request_id?: PlaidRequestID | null;
};

/** UserProductsTerminateResponse defines the response schema for `/user/products/terminate` */
export type PlaidUserProductsTerminateResponse = {
	request_id?: PlaidRequestID | null;
};

/** The user token associated with the user for which data is being requested. This field is used only by customers with pre-existing integrations that already use the `user_token` field. All other customers should use the `user_id` instead. For more details, see [New User… */
export type PlaidUserToken = string;

/** A transfer limit amount and its currency. */
export type PlaidUserTransferLimitAmount = {
	/** The limit in dollars, formatted as a decimal string with two digits of precision (for example, `"150.25"` represents $150.25). */
	value?: string | null;
	/** The ISO-4217 currency code of the limit. Currently always `USD`. */
	iso_currency_code?: string | null;
};

/** A transfer limit amount and its currency, or `null` when the limit is not configured. */
export type PlaidUserTransferLimitAmountNullable =
	| (PlaidUserTransferLimitAmount & Record<string, PlaidJsonValue>)
	| null;

/** UserTransferLimitsGetResponse defines the response schema for `/user/transfer/limits/get`. */
export type PlaidUserTransferLimitsGetResponse = {
	guarantee_limits?: PlaidUserGuaranteeLimits | null;
	request_id?: PlaidRequestID | null;
};

/** UserUpdateResponse defines the response schema for `/user/update` */
export type PlaidUserUpdateResponse = {
	request_id?: PlaidRequestID | null;
};

/** Additional information for the `verify_sms` step. */
export type PlaidVerifySMSDetails = {
	status?: PlaidVerifySMSDetailsStatus | null;
	/** An array where each entry represents a verification attempt for the `verify_sms` step. Each entry represents one user-submitted phone number. Phone number edits, and in some cases error handling due to edge cases like rate limiting, may generate additional verifications. */
	verifications?: Array<PlaidSMSVerification> | null;
} | null;

/** The outcome status for the associated Identity Verification attempt's `verify_sms` step. This field will always have the same value as `steps.verify_sms`. */
export type PlaidVerifySMSDetailsStatus = string;

/** The virtual timestamp on the test clock. This will be of the form `2006-01-02T15:04:05Z`. */
export type PlaidVirtualTime = string;

/** Data on the W2 Box 12 */
export type PlaidW2Box12 = {
	/** W2 Box 12 code. */
	code?: string | null;
	/** W2 Box 12 amount. */
	amount?: string | null;
};

/** W2 state and local wages */
export type PlaidW2StateAndLocalWages = {
	/** State associated with the wage. */
	state?: string | null;
	/** State identification number of the employer. */
	employer_state_id_number?: string | null;
	/** Wages and tips from the specified state. */
	state_wages_tips?: string | null;
	/** Income tax from the specified state. */
	state_income_tax?: string | null;
	/** Wages and tips from the locality. */
	local_wages_tips?: string | null;
	/** Income tax from the locality. */
	local_income_tax?: string | null;
	/** Name of the locality. */
	locality_name?: string | null;
};

/** An object representing the e-wallet */
export type PlaidWallet = {
	/** A unique ID identifying the e-wallet */
	wallet_id?: string | null;
	balance?: PlaidWalletBalance | null;
	numbers?: PlaidWalletNumbers | null;
	/** The ID of the recipient that corresponds to the e-wallet account numbers */
	recipient_id?: string | null;
	status?: PlaidWalletStatus | null;
};

/** An object representing the e-wallet balance */
export type PlaidWalletBalance = {
	/** The ISO-4217 currency code of the balance */
	iso_currency_code?: string | null;
	/** The total amount of funds in the account */
	current?: number | null;
	/** The total amount of funds in the account after subtracting pending debit transaction amounts */
	available?: number | null;
};

/** WalletCreateResponse defines the response schema for `/wallet/create` */
export type PlaidWalletCreateResponse = PlaidWallet & {
	request_id?: PlaidRequestID | null;
};

/** WalletGetResponse defines the response schema for `/wallet/get` */
export type PlaidWalletGetResponse = PlaidWallet & {
	request_id?: PlaidRequestID | null;
};

/** An ISO-4217 currency code, used with e-wallets and transactions. */
export type PlaidWalletISOCurrencyCode = string;

/** WalletListResponse defines the response schema for `/wallet/list` */
export type PlaidWalletListResponse = {
	/** An array of e-wallets */
	wallets?: Array<PlaidWallet> | null;
	/** Cursor used for fetching e-wallets created before the latest e-wallet provided in this response */
	next_cursor?: string | null;
	request_id?: PlaidRequestID | null;
};

/** An object representing the e-wallet account numbers */
export type PlaidWalletNumbers = {
	bacs?: PlaidRecipientBACSInResponse | null;
	international?: PlaidNumbersInternationalIBAN | null;
};

/** The payment scheme used to execute this transaction. This is present only for transaction types `PAYOUT` and `REFUND`. `FASTER_PAYMENTS`: The standard payment scheme within the UK. `SEPA_CREDIT_TRANSFER`: The standard payment to a beneficiary within the SEPA area. `SEPA_CREDIT_TRANSFER_INSTANT`:… */
export type PlaidWalletPaymentScheme = string | null;

/** The status of the wallet. `UNKNOWN`: The wallet status is unknown. `ACTIVE`: The wallet is active and ready to send money to and receive money from. `CLOSED`: The wallet is closed. Transactions to or from this wallet will fail. `BLOCKED`: The wallet is blocked by the payment provider.… */
export type PlaidWalletStatus = string;

/** The transaction details */
export type PlaidWalletTransaction = {
	/** A unique ID identifying the transaction */
	transaction_id?: string | null;
	/** The ID of the e-wallet that this transaction is associated with. */
	wallet_id?: string | null;
	/** A reference for the transaction */
	reference?: string | null;
	/** The type of the transaction. The supported transaction types that are returned are: `BANK_TRANSFER:` a transaction which credits an e-wallet through an external bank transfer. `PAYOUT:` a transaction which debits an e-wallet by disbursing funds to a counterparty. `PIS_PAY_IN:` a payment which… */
	type?: string | null;
	scheme?: PlaidWalletPaymentScheme | null;
	amount?: PlaidWalletTransactionAmount | null;
	counterparty?: PlaidWalletTransactionCounterpartyInResponse | null;
	status?: PlaidWalletTransactionStatus | null;
	/** Timestamp when the transaction was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time of the last time the `status` was updated, in ISO 8601 format */
	last_status_update?: string | null;
	payee_verification_status?: PlaidWalletTransactionPayeeVerificationStatus | null;
	/** The payment id that this transaction is associated with, if any. This is present only for transaction types `PIS_PAY_IN` and `REFUND`. */
	payment_id?: string | null;
	failure_reason?: PlaidWalletTransactionFailureReason | null;
	error?: PlaidPlaidError | null;
	/** A list of wallet transactions that this transaction is associated with, if any. */
	related_transactions?: Array<PlaidWalletTransactionRelation> | null;
};

/** The amount and currency of a transaction */
export type PlaidWalletTransactionAmount = {
	iso_currency_code?: PlaidWalletISOCurrencyCode | null;
	/** The amount of the transaction. Must contain at most two digits of precision e.g. `1.23`. */
	value?: number | null;
};

/** The account number and sort code of the counterparty's account. */
export type PlaidWalletTransactionCounterpartyBACSInResponse =
	PlaidRecipientBACSInResponse & Record<string, PlaidJsonValue>;

/** An object representing the e-wallet transaction's counterparty */
export type PlaidWalletTransactionCounterpartyInResponse = {
	/** The name of the counterparty */
	name?: string | null;
	numbers?: PlaidWalletTransactionCounterpartyNumbersInResponse | null;
	address?: PlaidPaymentInitiationAddress | null;
	/** The counterparty's birthdate, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. */
	date_of_birth?: string | null;
};

/** International Bank Account Number for a Wallet Transaction */
export type PlaidWalletTransactionCounterpartyInternational = {
	iban?: PlaidNumbersIBAN | null;
} | null;

/** The counterparty's bank account numbers. */
export type PlaidWalletTransactionCounterpartyNumbersInResponse = {
	bacs?: PlaidWalletTransactionCounterpartyBACSInResponse | null;
	international?: PlaidWalletTransactionCounterpartyInternational | null;
};

/** WalletTransactionExecuteResponse defines the response schema for `/wallet/transaction/execute` */
export type PlaidWalletTransactionExecuteResponse = {
	/** A unique ID identifying the transaction */
	transaction_id?: string | null;
	status?: PlaidWalletTransactionStatus | null;
	request_id?: PlaidRequestID | null;
};

/** The error code of a failed transaction. Error codes include: `EXTERNAL_SYSTEM`: The transaction was declined by an external system. `EXPIRED`: The transaction request has expired. `CANCELLED`: The transaction request was rescinded. `INVALID`: The transaction did not meet certain criteria, such… */
export type PlaidWalletTransactionFailureReason = string | null;

/** WalletTransactionGetResponse defines the response schema for `/wallet/transaction/get` */
export type PlaidWalletTransactionGetResponse = PlaidWalletTransaction & {
	request_id?: PlaidRequestID | null;
};

/** WalletTransactionListResponse defines the response schema for `/wallet/transaction/list` */
export type PlaidWalletTransactionListResponse = {
	/** An array of transactions of an e-wallet, associated with the given `wallet_id` */
	transactions?: Array<PlaidWalletTransaction> | null;
	/** The value that, when used as the optional `cursor` parameter to `/wallet/transaction/list`, will return the corresponding transaction as its first entry. */
	next_cursor?: string | null;
	request_id?: PlaidRequestID | null;
};

/** Result of payee verification check for EUR and GBP payouts. Payee verification checks whether the payee name provided matches the account holder name at the destination institution. `FULL_MATCH`: The payee name fully matches the account holder. `PARTIAL_MATCH`: The payee name partially matches… */
export type PlaidWalletTransactionPayeeVerificationStatus = string | null;

/** Transactions are related when they have a logical connection. For example, a `PAYOUT` transaction can be returned by the sender, creating a `RETURN` transaction. Each `PAYOUT` transaction can have at most one corresponding `RETURN` transaction in case of reversal. These relationships are… */
export type PlaidWalletTransactionRelation = {
	/** The ID of the related transaction. */
	id?: string | null;
	/** The type of the transaction. */
	type?: string | null;
};

/** The status of the transaction. `AUTHORISING`: The transaction is being processed for validation and compliance. `INITIATED`: The transaction has been initiated and is currently being processed. `EXECUTED`: The transaction has been successfully executed and is considered complete. This is only… */
export type PlaidWalletTransactionStatus = string;

/** It is possible for an Asset Report to be returned with missing account owner information. In such cases, the Asset Report will contain warning data in the response, indicating why obtaining the owner information failed. */
export type PlaidWarning = {
	/** The warning type, which will always be `ASSET_REPORT_WARNING` */
	warning_type?: string | null;
	/** The warning code identifies a specific kind of warning. `OWNERS_UNAVAILABLE` indicates that account-owner information is not available. `INVESTMENTS_UNAVAILABLE` indicates that Investments specific information is not available. `TRANSACTIONS_UNAVAILABLE` indicates that transactions information… */
	warning_code?: string | null;
	cause?: PlaidCause | null;
};

/** ID of the associated program. */
export type PlaidWatchlistProgramID = string;

/** Information about the last change made to the parent object specifying what caused the change as well as when it occurred. */
export type PlaidWatchlistScreeningAuditTrail = {
	source?: PlaidSource | null;
	dashboard_user_id?: PlaidDashboardUserIDNullable | null;
	timestamp?: PlaidTimestamp | null;
};

/** An official document, usually issued by a governing body or institution, with an associated identifier. */
export type PlaidWatchlistScreeningDocument = {
	type?: PlaidWatchlistScreeningDocumentType | null;
	number?: PlaidWatchlistScreeningDocumentValue | null;
};

/** The kind of official document represented by this object. `birth_certificate` - A certificate of birth `drivers_license` - A license to operate a motor vehicle `immigration_number` - Immigration or residence documents `military_id` - Identification issued by a military group `other` - Any… */
export type PlaidWatchlistScreeningDocumentType = string;

/** The numeric or alphanumeric identifier associated with this document. Must be between 4 and 32 characters long, and cannot have leading or trailing spaces. */
export type PlaidWatchlistScreeningDocumentValue = string;

/** The numeric or alphanumeric identifier associated with this document. Must be between 4 and 32 characters long, and cannot have leading or trailing spaces. */
export type PlaidWatchlistScreeningDocumentValueNullable = string | null;

/** The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration. */
export type PlaidWatchlistScreeningEntityCreateResponse = {
	id?: PlaidEntityWatchlistScreeningID | null;
	search_terms?: PlaidEntityWatchlistScreeningSearchTerms | null;
	assignee?: PlaidDashboardUserIDNullable | null;
	status?: PlaidWatchlistScreeningStatus | null;
	client_user_id?: PlaidClientUserIDNullable | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	request_id?: PlaidRequestID | null;
};

/** The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration. */
export type PlaidWatchlistScreeningEntityGetResponse = {
	id?: PlaidEntityWatchlistScreeningID | null;
	search_terms?: PlaidEntityWatchlistScreeningSearchTerms | null;
	assignee?: PlaidDashboardUserIDNullable | null;
	status?: PlaidWatchlistScreeningStatus | null;
	client_user_id?: PlaidClientUserIDNullable | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of entity watchlist screenings */
export type PlaidWatchlistScreeningEntityHistoryListResponse = {
	/** List of entity watchlist screening */
	entity_watchlist_screenings?: Array<PlaidEntityWatchlistScreening> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of entity watchlist screening hits */
export type PlaidWatchlistScreeningEntityHitListResponse = {
	/** List of entity watchlist screening hits */
	entity_watchlist_screening_hits?: Array<PlaidEntityWatchlistScreeningHit> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of entity watchlist screenings */
export type PlaidWatchlistScreeningEntityListResponse = {
	/** List of entity watchlist screening */
	entity_watchlist_screenings?: Array<PlaidEntityWatchlistScreening> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities. */
export type PlaidWatchlistScreeningEntityProgramGetResponse = {
	id?: PlaidEntityWatchlistProgramID | null;
	created_at?: PlaidTimestamp | null;
	/** Indicator specifying whether the program is enabled and will perform daily rescans. */
	is_rescanning_enabled?: boolean | null;
	/** Watchlists enabled for the associated program */
	lists_enabled?: Array<PlaidEntityWatchlistCode> | null;
	name?: PlaidEntityWatchlistScreeningProgramName | null;
	name_sensitivity?: PlaidProgramNameSensitivity | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	is_archived?: PlaidProgramArchived | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of entity watchlist screening programs */
export type PlaidWatchlistScreeningEntityProgramListResponse = {
	/** List of entity watchlist screening programs */
	entity_watchlist_programs?: Array<PlaidEntityWatchlistProgram> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken against hits attached to the watchlist screening, or both. */
export type PlaidWatchlistScreeningEntityReviewCreateResponse = {
	id?: PlaidEntityWatchlistScreeningReviewID | null;
	/** Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once confirmed. In most cases, confirmed hits indicate that the customer should be rejected. */
	confirmed_hits?: Array<PlaidEntityWatchlistScreeningHitID> | null;
	/** Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed. */
	dismissed_hits?: Array<PlaidEntityWatchlistScreeningHitID> | null;
	comment?: PlaidReviewComment | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of entity watchlist screening reviews */
export type PlaidWatchlistScreeningEntityReviewListResponse = {
	/** List of entity watchlist screening reviews */
	entity_watchlist_screening_reviews?: Array<PlaidEntityWatchlistScreeningReview> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration. */
export type PlaidWatchlistScreeningEntityUpdateResponse = {
	id?: PlaidEntityWatchlistScreeningID | null;
	search_terms?: PlaidEntityWatchlistScreeningSearchTerms | null;
	assignee?: PlaidDashboardUserIDNullable | null;
	status?: PlaidWatchlistScreeningStatus | null;
	client_user_id?: PlaidClientUserIDNullable | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	request_id?: PlaidRequestID | null;
};

/** Data from a government watchlist or PEP list that has been attached to the screening. */
export type PlaidWatchlistScreeningHit = {
	id?: PlaidWatchlistScreeningHitID | null;
	review_status?: PlaidWatchlistScreeningHitStatus | null;
	first_active?: PlaidTimestamp | null;
	inactive_since?: PlaidTimestampNullable | null;
	historical_since?: PlaidTimestampNullable | null;
	list_code?: PlaidIndividualWatchlistCode | null;
	plaid_uid?: PlaidInternalUID | null;
	source_uid?: PlaidSourceUID | null;
	/** Sub-program designations that may be attached to the watchlist entry by the issuing authority. For OFAC SDN entries these are the program codes published in the SDN list (for example `SDGT` for Specially Designated Global Terrorists, `SDNTK` for Specially Designated Narcotics Trafficking… */
	sub_programs?: Array<string> | null;
	analysis?: PlaidScreeningHitAnalysis | null;
	data?: PlaidScreeningHitData | null;
};

/** ID of the associated screening hit. */
export type PlaidWatchlistScreeningHitID = string;

/** Location information for the associated watchlist hit */
export type PlaidWatchlistScreeningHitLocations = {
	/** The full location string, potentially including elements like street, city, postal codes and country codes. Note that this is not necessarily a complete or well-formatted address. */
	full?: string | null;
	country?: PlaidGenericCountryCode | null;
};

/** The current state of review. All watchlist screening hits begin in a `pending_review` state but can be changed by creating a review. When a hit is in the `pending_review` state, it will always show the latest version of the watchlist data Plaid has available and be compared against the latest… */
export type PlaidWatchlistScreeningHitStatus = string;

/** The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration. */
export type PlaidWatchlistScreeningIndividual = {
	id?: PlaidWatchlistScreeningIndividualID | null;
	search_terms?: PlaidWatchlistScreeningSearchTerms | null;
	assignee?: PlaidDashboardUserIDNullable | null;
	status?: PlaidWatchlistScreeningStatus | null;
	client_user_id?: PlaidClientUserIDNullable | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
};

/** The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration. */
export type PlaidWatchlistScreeningIndividualCreateResponse = {
	id?: PlaidWatchlistScreeningIndividualID | null;
	search_terms?: PlaidWatchlistScreeningSearchTerms | null;
	assignee?: PlaidDashboardUserIDNullable | null;
	status?: PlaidWatchlistScreeningStatus | null;
	client_user_id?: PlaidClientUserIDNullable | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	request_id?: PlaidRequestID | null;
};

/** The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration. */
export type PlaidWatchlistScreeningIndividualGetResponse = {
	id?: PlaidWatchlistScreeningIndividualID | null;
	search_terms?: PlaidWatchlistScreeningSearchTerms | null;
	assignee?: PlaidDashboardUserIDNullable | null;
	status?: PlaidWatchlistScreeningStatus | null;
	client_user_id?: PlaidClientUserIDNullable | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of individual watchlist screenings. */
export type PlaidWatchlistScreeningIndividualHistoryListResponse = {
	/** List of individual watchlist screenings */
	watchlist_screenings?: Array<PlaidWatchlistScreeningIndividual> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of individual watchlist screening hits */
export type PlaidWatchlistScreeningIndividualHitListResponse = {
	/** List of individual watchlist screening hits */
	watchlist_screening_hits?: Array<PlaidWatchlistScreeningHit> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** ID of the associated screening. */
export type PlaidWatchlistScreeningIndividualID = string;

/** ID of the associated screening. */
export type PlaidWatchlistScreeningIndividualIDNullable = string | null;

/** Paginated list of individual watchlist screenings. */
export type PlaidWatchlistScreeningIndividualListResponse = {
	/** List of individual watchlist screenings */
	watchlist_screenings?: Array<PlaidWatchlistScreeningIndividual> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** The legal name of the individual being screened. Must have at least one alphabetical character, have a maximum length of 100 characters, and not include leading or trailing spaces. */
export type PlaidWatchlistScreeningIndividualName = string;

/** A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals. */
export type PlaidWatchlistScreeningIndividualProgramGetResponse = {
	id?: PlaidWatchlistProgramID | null;
	created_at?: PlaidTimestamp | null;
	/** Indicator specifying whether the program is enabled and will perform daily rescans. */
	is_rescanning_enabled?: boolean | null;
	/** Watchlists enabled for the associated program */
	lists_enabled?: Array<PlaidIndividualWatchlistCode> | null;
	name?: PlaidIndividualWatchlistScreeningProgramName | null;
	name_sensitivity?: PlaidProgramNameSensitivity | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	is_archived?: PlaidProgramArchived | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of individual watchlist screening programs */
export type PlaidWatchlistScreeningIndividualProgramListResponse = {
	/** List of individual watchlist screening programs */
	watchlist_programs?: Array<PlaidIndividualWatchlistProgram> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken against hits attached to the watchlist screening, or both. */
export type PlaidWatchlistScreeningIndividualReviewCreateResponse = {
	id?: PlaidWatchlistScreeningReviewID | null;
	/** Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once confirmed. In most cases, confirmed hits indicate that the customer should be rejected. */
	confirmed_hits?: Array<PlaidWatchlistScreeningHitID> | null;
	/** Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed. */
	dismissed_hits?: Array<PlaidWatchlistScreeningHitID> | null;
	comment?: PlaidReviewComment | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	request_id?: PlaidRequestID | null;
};

/** Paginated list of screening reviews */
export type PlaidWatchlistScreeningIndividualReviewListResponse = {
	/** List of screening reviews */
	watchlist_screening_reviews?: Array<PlaidWatchlistScreeningReview> | null;
	next_cursor?: PlaidCursor | null;
	request_id?: PlaidRequestID | null;
};

/** The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration. */
export type PlaidWatchlistScreeningIndividualUpdateResponse = {
	id?: PlaidWatchlistScreeningIndividualID | null;
	search_terms?: PlaidWatchlistScreeningSearchTerms | null;
	assignee?: PlaidDashboardUserIDNullable | null;
	status?: PlaidWatchlistScreeningStatus | null;
	client_user_id?: PlaidClientUserIDNullable | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
	request_id?: PlaidRequestID | null;
};

/** A phone number in E.164 format. */
export type PlaidWatchlistScreeningPhoneNumber = string;

/** A phone number in E.164 format. */
export type PlaidWatchlistScreeningPhoneNumberNullable = string | null;

/** A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken against hits attached to the watchlist screening, or both. */
export type PlaidWatchlistScreeningReview = {
	id?: PlaidWatchlistScreeningReviewID | null;
	/** Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once confirmed. In most cases, confirmed hits indicate that the customer should be rejected. */
	confirmed_hits?: Array<PlaidWatchlistScreeningHitID> | null;
	/** Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed. */
	dismissed_hits?: Array<PlaidWatchlistScreeningHitID> | null;
	comment?: PlaidReviewComment | null;
	audit_trail?: PlaidWatchlistScreeningAuditTrail | null;
};

/** ID of the associated review. */
export type PlaidWatchlistScreeningReviewID = string;

/** Search terms for creating an individual watchlist screening */
export type PlaidWatchlistScreeningSearchTerms = {
	watchlist_program_id?: PlaidWatchlistProgramID | null;
	legal_name?: PlaidWatchlistScreeningIndividualName | null;
	date_of_birth?: PlaidISO8601DateNullable | null;
	document_number?: PlaidWatchlistScreeningDocumentValueNullable | null;
	country?: PlaidGenericCountryCodeNullable | null;
	/** The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`. */
	version?: number | null;
};

/** A status enum indicating whether a screening is still pending review, has been rejected, or has been cleared. */
export type PlaidWatchlistScreeningStatus = string;

/** Names that are explicitly marked as low quality either by their `source` list, or by `plaid` by a series of additional checks done by Plaid. Plaid does not ever surface a hit as a result of a weak name alone. If a name has no quality issues, this value will be `none`. */
export type PlaidWeakAliasDetermination = string;

/** A webhook event for your account. */
export type PlaidWebhookEvent = {
	/** The ID of this webhook event. It stays the same across requests, so you can use it to skip events you've already handled. Include it when contacting Support. */
	webhook_message_id?: string | null;
	/** The webhook type. */
	webhook_type?: string | null;
	/** The webhook code. */
	webhook_code?: string | null;
	/** The Item ID associated with the webhook, if any. */
	item_id?: string | null;
	/** The time Plaid sent the webhook. */
	sent_time?: string | null;
	payload?: PlaidWebhookEventPayload | null;
	/** The destination URL Plaid sent the webhook to. */
	destination_url?: string | null;
	delivery_status?: PlaidWebhookEventDeliveryStatus | null;
	/** The most recent HTTP status code returned by the destination, if any. */
	last_http_status_code?: number | null;
	/** Number of delivery attempts Plaid has made for this webhook. */
	attempt_count?: number | null;
	/** The time of the most recent delivery attempt. Null if Plaid hasn't attempted delivery yet. */
	last_attempt_time?: string | null;
};

/** The current delivery status of the webhook. `PENDING`: Plaid hasn't recorded a successful delivery and may retry. The webhook may have been delivered even if its status is `PENDING`. `DELIVERED`: Your endpoint returned a 2xx response. `FAILED`: Plaid stopped retrying without receiving a 2xx… */
export type PlaidWebhookEventDeliveryStatus = string;

/** The JSON body Plaid sent to the webhook destination. */
export type PlaidWebhookEventPayload = Record<string, PlaidJsonValue>;

/** WebhookVerificationKeyGetResponse defines the response schema for `/webhook_verification_key/get` */
export type PlaidWebhookVerificationKeyGetResponse = {
	key?: PlaidJWKPublicKey | null;
	request_id?: PlaidRequestID | null;
};

/** Details about a fixed income security's expected rate of return. */
export type PlaidYieldRate = {
	/** The fixed income security's expected rate of return. */
	percentage?: number | null;
	type?: PlaidYieldRateType | null;
} | null;

/** The type of rate which indicates how the predicted yield was calculated. It is one of: `coupon`: the annualized interest rate for securities with a one-year term or longer, such as treasury notes and bonds. `coupon_equivalent`: the calculated equivalent for the annualized interest rate factoring… */
export type PlaidYieldRateType = string | null;

export type PlaidOperationInputs = {
	'accounts.balance.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidAccountsBalanceGetRequestOptionsInput;
	};
	'accounts.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidAccountsGetRequestOptionsInput;
	};
	'assetReport.auditCopy.create': {
		asset_report_token: PlaidAssetReportTokenInput;
		/** The `auditor_id` of the third party with whom you would like to share the Asset Report. */
		auditor_id?: string;
	};
	'assetReport.auditCopy.remove': {
		/** The `audit_copy_token` granting access to the Audit Copy you would like to revoke. */
		audit_copy_token: string;
	};
	'assetReport.create': {
		/** An array of access tokens corresponding to the Items that will be included in the report. The `assets` product must have been initialized for the Items during Link; the Assets product cannot be added after initialization. */
		access_tokens?: Array<PlaidAccessTokenInput>;
		/** The maximum integer number of days of history to include in the Asset Report. If using Fannie Mae Day 1 Certainty, `days_requested` must be at least 61 for new originations or at least 31 for refinancings. An Asset Report requested with "Additional History" (that is, with more than 61 days of… */
		days_requested: number;
		options?: PlaidAssetReportCreateRequestOptionsInput;
	};
	'assetReport.filter': {
		asset_report_token: PlaidAssetReportTokenInput;
		/** The accounts to exclude from the Asset Report, identified by `account_id`. */
		account_ids_to_exclude: Array<string>;
	};
	'assetReport.get': {
		asset_report_token?: PlaidAssetReportTokenNullableInput;
		/** The user token associated with the User for which to create an asset report for. The latest asset report associated with the User will be returned */
		user_token?: string;
		/** If `true`, retrieves the Asset Report with Insights. */
		include_insights?: boolean;
		/** If `true`, retrieves the Fast Asset Report. If `false`, retrieves the Full Asset Report. To set this field to `true`, you must call `/asset_report/create` with `options.add_ons` set to `["fast_assets"]`. */
		fast_report?: boolean;
		options?: PlaidAssetReportGetRequestOptionsInput;
	};
	'assetReport.pdf.get': {
		asset_report_token: PlaidAssetReportTokenInput;
		options?: PlaidAssetReportPDFGetRequestOptionsInput;
	};
	'assetReport.refresh': {
		asset_report_token: PlaidAssetReportRefreshAssetReportTokenInput;
		/** The maximum number of days of history to include in the Asset Report. Must be an integer. If not specified, the value from the original call to `/asset_report/create` will be used. */
		days_requested?: number | null;
		options?: PlaidAssetReportRefreshRequestOptionsInput;
	};
	'assetReport.remove': {
		asset_report_token: PlaidAssetReportTokenInput;
	};
	'auth.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidAuthGetRequestOptionsInput;
	};
	'auth.verify': {
		/** Account owner's legal name */
		legal_name?: string | null;
		numbers: PlaidAuthVerifyRequestNumbersInput;
	};
	'bankTransfer.event.list': {
		/** The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		start_date?: string | null;
		/** The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		end_date?: string | null;
		/** Plaid's unique identifier for a bank transfer. */
		bank_transfer_id?: string | null;
		/** The account ID to get events for all transactions to/from an account. */
		account_id?: string | null;
		bank_transfer_type?: PlaidBankTransferEventListBankTransferTypeInput;
		/** Filter events by event type. */
		event_types?: Array<PlaidBankTransferEventTypeInput>;
		/** The maximum number of bank transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned. */
		count?: number | null;
		/** The offset into the list of bank transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 bank transfer events will be returned. */
		offset?: number | null;
		/** The origination account ID to get events for transfers from a specific origination account. */
		origination_account_id?: string | null;
		direction?: PlaidBankTransferEventListDirectionInput;
	};
	'bankTransfer.event.sync': {
		/** The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially. */
		after_id: number;
		/** The maximum number of bank transfer events to return. */
		count?: number | null;
	};
	'beta.webhookEvents.list': {
		/** The `next_cursor` from a previous `/beta/webhook_events/list` response. Omit on your first request. If provided, `start_time` is ignored. */
		cursor?: string;
		/** Return events sent at or after this time, in ISO 8601 format. Must be within the last 7 days. Ignored if `cursor` is provided. If you omit both `cursor` and `start_time`, results start with the oldest retained event. */
		start_time?: string | null;
		/** The maximum number of webhook events to return. Fewer events may be returned even when more are available; use `has_more` to determine whether to request another page. */
		count?: number | null;
		/** Return only events with these webhook types, for example `ITEM`. Case-sensitive. */
		webhook_types?: Array<string>;
		/** Return only events with these webhook codes, for example `ERROR`. Case-sensitive. */
		webhook_codes?: Array<string>;
		/** Return only events for these Items. */
		item_ids?: Array<string>;
		/** Return only events with these delivery statuses. */
		delivery_statuses?: Array<PlaidWebhookEventDeliveryStatusInput>;
	};
	'consent.events.get': {
		access_token: PlaidAccessTokenInput;
	};
	'cra.checkReport.create': {
		user_id?: PlaidNewUserIDInput;
		user_token?: PlaidUserTokenInput;
		/** The destination URL to which webhooks will be sent */
		webhook: string;
		/** The number of days of data to request for the report. Maximum is 731; minimum is 180. If a value lower than 180 is provided, a minimum of 180 days of history will be requested. */
		days_requested: number;
		/** The minimum number of days of data required for the report to be successfully generated. */
		days_required?: number;
		/** Client-generated identifier, which can be used by lenders to track loan applications. */
		client_report_id?: string | null;
		/** Specifies a list of products to generate when creating the report (in addition to the Base Report, which is always generated except for requests for only `cra_network_insights` or for FICO-only Partner Insights). These products will be made available before a success webhook is sent. Note that… */
		products?: Array<PlaidProductsInput> | null;
		base_report?: PlaidCraCheckReportCreateBaseReportOptionsInput;
		cashflow_insights?: PlaidCraCheckReportCreateCashflowInsightsOptionsInput;
		partner_insights?: PlaidCraCheckReportCreatePartnerInsightsOptionsInput;
		lend_score?: PlaidCraCheckReportCreateLendScoreOptionsInput;
		network_insights?: PlaidCraCheckReportCreateNetworkInsightsOptionsInput;
		/** Indicates that investment data should be extracted from the linked account(s). */
		include_investments?: boolean | null;
		income_insights?: PlaidCraCheckReportCreateIncomeInsightsOptionsInput;
		consumer_report_permissible_purpose: PlaidConsumerReportPermissiblePurposeInput;
	};
	'cra.checkReportBaseReport.get': {
		user_id?: PlaidNewUserIDInput;
		third_party_user_token?: PlaidThirdPartyUserTokenInput;
		/** The Item IDs to include in the Base Report. If not provided, all Items associated with the user will be included. */
		item_ids?: Array<PlaidItemIdInput> | null;
		user_token?: PlaidUserTokenInput;
		user_tier?: PlaidCraUserTierInput;
		/** The CRA report token (formatted `cra-report-<env>-<uuid>`) identifying a specific consumer report. When provided alongside `consumer_report_permissible_purpose`, pins retrieval to that report and stamps its permissible purpose. If omitted, the most recently generated report for the user is returned. */
		report_id?: string;
		/** The permissible purpose under which the consumer report is being retrieved. */
		consumer_report_permissible_purpose?: PlaidCraCheckReportPermissiblePurposeInput;
	};
	'cra.checkReportIncomeInsights.get': {
		user_token?: PlaidUserTokenInput;
		third_party_user_token?: PlaidThirdPartyUserTokenInput;
		user_id?: PlaidNewUserIDInput;
		options?: PlaidCraCheckReportIncomeInsightsGetOptionsInput;
		/** The CRA report token (formatted `cra-report-<env>-<uuid>`) identifying a specific consumer report. When provided alongside `consumer_report_permissible_purpose`, pins retrieval to that report and stamps its permissible purpose. If omitted, the most recently generated report for the user is returned. */
		report_id?: string;
		/** The permissible purpose under which the consumer report is being retrieved. */
		consumer_report_permissible_purpose?: PlaidCraCheckReportPermissiblePurposeInput;
	};
	'cra.report.create': {
		user_id: PlaidNewUserIDInput;
		/** The Plaid Check products, versions, and options to generate for the report. */
		products: Array<PlaidCraReportProductInput>;
		scope: PlaidCraReportScopeInput & PlaidJsonValue;
		decision_stage: PlaidCraReportDecisionStageInput;
		consumer_report_permissible_purpose: PlaidConsumerReportPermissiblePurposeInput &
			PlaidJsonValue;
		/** Client-generated identifier, which can be used by lenders to track loan applications. */
		client_report_id?: string | null;
		/** The number of days of history to include in Plaid Check products. Maximum is 731. If a value lower than 180 is provided, a minimum of 180 days of history will be requested. */
		days_requested?: number | null;
		/** The minimum number of days of data required for the report to be successfully generated. */
		days_required?: number | null;
		/** Indicates that investment data should be extracted from the linked account(s). */
		include_investments?: boolean | null;
		/** Indicates that identity match results should be included for all products in the report that contain identity information. Defaults to `false`. */
		include_identity_match?: boolean | null;
		/** The destination URL to which the report's webhooks will be sent. */
		webhook?: string;
	};
	'cra.report.get': {
		user_id: PlaidNewUserIDInput;
		/** The requested products and their versions, e.g. `[{"product":"cra_income_insights","version":"V2"}]`. */
		products: Array<PlaidCraReportGetRequestProductInput>;
		scope?: PlaidCraReportScopeInput;
		decision_stage: PlaidCraReportDecisionStageInput;
		consumer_report_permissible_purpose: PlaidConsumerReportPermissiblePurposeInput &
			PlaidJsonValue;
		report_id?: PlaidCraReportIdInput & PlaidJsonValue;
	};
	'cra.servicingSubscription.create': {
		user_id: PlaidNewUserIDInput;
		scope: PlaidCraReportScopeInput;
		cadence?: PlaidCraSubscriptionCadenceInput;
		/** The URL to which the webhook should be sent. If provided, this will override the URL set in the dashboard. */
		webhook?: string;
		/** The products included in this subscription. */
		products: Array<PlaidCraSubscriptionProductConfigInput>;
	};
	'cra.servicingSubscription.delete': {
		subscription_id: PlaidCraSubscriptionIDInput;
	};
	'cra.servicingSubscription.get': {
		subscription_id: PlaidCraSubscriptionIDInput;
	};
	'cra.servicingSubscription.list': {
		user_id: PlaidNewUserIDInput;
	};
	'cra.servicingSubscription.update': {
		subscription_id: PlaidCraSubscriptionIDInput;
		/** The URL to which the webhook should be sent. If provided, this will override the URL set in the dashboard. */
		webhook?: string;
		/** The products included in this subscription. If provided, this replaces the subscription's entire product list. */
		products?: Array<PlaidCraSubscriptionProductConfigInput>;
		reset_fields?: PlaidCraServicingSubscriptionUpdateRequestResettableFieldListInput;
	};
	'credit.bankIncome.get': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
		options?: PlaidCreditBankIncomeGetRequestOptionsInput;
	};
	'credit.bankIncomePdf.get': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
	};
	'credit.bankStatementsUploads.get': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
		options?: PlaidCreditBankStatementsUploadsGetRequestOptionsInput;
	};
	'credit.employment.get': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
	};
	'credit.payrollIncome.get': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
		options?: PlaidCreditPayrollIncomeGetRequestOptionsInput;
	};
	'credit.payrollIncome.refresh': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
		options?: PlaidCreditPayrollIncomeRefreshRequestOptionsInput;
	};
	'credit.payrollIncomeParsingConfig.update': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
		item_id?: PlaidItemIdInput;
		/** The types of analysis to enable for the document income verification session */
		parsing_config: Array<PlaidIncomeVerificationDocParsingConfigInput>;
	};
	'credit.payrollIncomeRiskSignals.get': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
	};
	'credit.relay.create': {
		/** List of report token strings, with at most one token of each report type. Currently only Asset Report token is supported. */
		report_tokens: Array<string>;
		/** The `secondary_client_id` is the client id of the third party with whom you would like to share the relay token. */
		secondary_client_id: string;
		/** URL to which Plaid will send webhooks when the Secondary Client successfully retrieves an Asset Report by calling `/credit/relay/get`. */
		webhook?: string | null;
	};
	'credit.relay.get': {
		/** The `relay_token` granting access to the report you would like to get. */
		relay_token: string;
		report_type: PlaidReportTypeInput;
		/** `true` if you would like to retrieve the Asset Report with Insights, `false` otherwise. This field defaults to `false` if omitted. */
		include_insights?: boolean;
	};
	'credit.relay.refresh': {
		/** The `relay_token` granting access to the report you would like to refresh. */
		relay_token: string;
		report_type: PlaidReportTypeInput;
		/** The URL registered to receive webhooks when the report of a relay token has been refreshed. */
		webhook?: string | null;
	};
	'credit.relay.remove': {
		/** The `relay_token` you would like to revoke. */
		relay_token: string;
	};
	'credit.sessions.get': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
	};
	'dashboardUser.get': {
		dashboard_user_id: PlaidDashboardUserIDInput;
	};
	'dashboardUser.list': {
		cursor?: PlaidCursorInput;
	};
	'identity.documentsUploads.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidIdentityDocumentsUploadsGetRequestOptionsInput;
	};
	'identity.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidIdentityGetRequestOptionsInput;
	};
	'identity.listMatches': {
		/** Inclusive start of the query window in RFC 3339 format. On the first request, this cannot be earlier than one calendar year before the current time. */
		start_time: string;
		/** Inclusive end of the query window in RFC 3339 format. Must be on or after `start_time`. */
		end_time: string;
		/** Maximum number of attempts to return in one page. */
		count?: number;
		/** Opaque pagination cursor. Omit on the first request. For subsequent requests, set this field to the `next_cursor` from the previous response and use the same `start_time` and `end_time`. You may change `count` between pages. */
		cursor?: string;
	};
	'identity.match': {
		access_token: PlaidAccessTokenInput;
		user?: PlaidIdentityMatchUserInput;
		options?: PlaidIdentityMatchRequestOptionsInput;
	};
	'identityVerification.create': {
		client_user_id?: PlaidClientUserIDInput;
		user_id?: PlaidPlaidUserIDInput;
		/** A flag specifying whether you would like Plaid to expose a shareable URL for the verification being created. */
		is_shareable: boolean;
		template_id: PlaidIdentityVerificationTemplateIDInput;
		language?: PlaidIdentityVerificationLanguageInput;
		gave_consent: PlaidIdentityVerificationConsentInput;
		user?: PlaidIdentityVerificationCreateRequestUserInput;
		is_idempotent?: PlaidIdempotencyFlagInput;
	};
	'identityVerification.get': {
		identity_verification_id: PlaidIdentityVerificationIDInput;
	};
	'identityVerification.list': {
		template_id: PlaidIdentityVerificationTemplateIDInput;
		client_user_id?: PlaidClientUserIDInput;
		/** A unique user identifier, created by calling `/user/create`. Either a `user_id` or the `client_user_id` must be provided. The `user_id` may only be used instead of the `client_user_id` if you were not a pre-existing user of `/user/create` as of December 10, 2025, or if you have since [migrated… */
		user_id?: PlaidPlaidUserIDInput | null;
		cursor?: PlaidCursorInput;
	};
	'identityVerification.retry': {
		client_user_id: PlaidClientUserIDInput;
		template_id: PlaidIdentityVerificationTemplateIDInput;
		strategy: PlaidStrategyInput;
		user?: PlaidIdentityVerificationRequestUserInput;
		steps?: PlaidIdentityVerificationRetryRequestStepsObjectInput;
		/** A flag specifying whether you would like Plaid to expose a shareable URL for the verification being retried. If a value for this flag is not specified, the `is_shareable` setting from the original verification attempt will be used. */
		is_shareable?: boolean | null;
	};
	'institutions.getById': {
		/** The ID of the institution to get details about */
		institution_id: string;
		/** Specify which country or countries to include institutions from, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied. */
		country_codes: Array<PlaidCountryCodeInput>;
		options?: PlaidInstitutionsGetByIdRequestOptionsInput;
	};
	'institutions.list': {
		/** The total number of Institutions to return. */
		count: number;
		/** The number of Institutions to skip. */
		offset: number;
		/** Specify which country or countries to include institutions from, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied. */
		country_codes: Array<PlaidCountryCodeInput>;
		options?: PlaidInstitutionsGetRequestOptionsInput;
	};
	'institutions.search': {
		/** The search query. Institutions with names matching the query are returned */
		query: string;
		/** Filter the Institutions based on whether they support all products listed in `products`. Provide `null` to get institutions regardless of supported products. Note that when `auth` is specified as a product, if you are enabled for Instant Match or Automated Micro-deposits, institutions that… */
		products?: Array<PlaidProductsInput> | null;
		/** Specify which country or countries to include institutions from, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied. */
		country_codes: Array<PlaidCountryCodeInput>;
		options?: PlaidInstitutionsSearchRequestOptionsInput;
	};
	'investments.auth.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidInvestmentsAuthGetRequestOptionsInput;
	};
	'investments.holdings.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidInvestmentHoldingsGetRequestOptionsInput;
	};
	'investments.refresh': {
		access_token: PlaidAccessTokenInput;
	};
	'investments.transactions.get': {
		access_token: PlaidAccessTokenInput;
		/** The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD. Plaid returns all investment transaction history stored for the Item (up to 2 years prior to the initial linking of the Item). */
		start_date: string;
		/** The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD. */
		end_date: string;
		options?: PlaidInvestmentsTransactionsGetRequestOptionsInput;
	};
	'item.accessToken.invalidate': {
		access_token: PlaidAccessTokenInput;
	};
	'item.get': {
		access_token: PlaidAccessTokenInput;
	};
	'item.publicToken.exchange': {
		/** Your `public_token`, obtained from the Link `onSuccess` callback or `/sandbox/public_token/create`. */
		public_token: string;
	};
	'item.remove': {
		access_token: PlaidAccessTokenInput;
		reason_code?: PlaidItemRemoveReasonCodeInput;
		/** Additional context or details about the reason for removing the Item. Personally identifiable information, such as an email address or phone number, should not be included in the `reason_note`. */
		reason_note?: string | null;
	};
	'item.webhook.update': {
		access_token: PlaidAccessTokenInput;
		/** The new webhook URL to associate with the Item. To remove a webhook from an Item, set to `null`. */
		webhook?: string | null;
	};
	'liabilities.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidLiabilitiesGetRequestOptionsInput;
	};
	'link.token.create': {
		/** The name of your application, as it should be displayed in Link. Maximum length of 30 characters. If a value longer than 30 characters is provided, Link will display "This Application" instead. */
		client_name: string;
		/** The language that Link should be displayed in. When initializing with Identity Verification, this field is not used; for more details, see [Identity Verification supported languages](https://plaid.com/docs/identity-verification/#supported-languages). Supported languages are: - Danish (`'da'`) -… */
		language: string;
		/** Specify an array of Plaid-supported country codes using the ISO-3166-1 alpha-2 country code standard. Institutions from all listed countries will be shown. For a complete mapping of supported products by country, see [What Plaid products are supported in each country and… */
		country_codes: Array<PlaidCountryCodeInput>;
		user?: PlaidLinkTokenCreateRequestUserInput;
		/** A `user_id` generated using `/user/create`. Required for integrations that began using Plaid Protect, Multi-Item Link, or Plaid Check Consumer Report after December 10, 2025. Required for new integrations that use Payment Initiation, Variable Recurring Payments, or Virtual Accounts. For more… */
		user_id?: string;
		/** List of Plaid product(s) that the linked Item must support. If launching Link in update mode, should be omitted (unless you are using update mode to add a credit product, such as Assets, Statements, Income, or Plaid Check Consumer Report, to an existing Item); at least one `product` is required… */
		products?: Array<PlaidProductsInput> | null;
		/** List of Plaid product(s) you wish to use only if the institution and account(s) selected by the user support the product. Institutions that do not support these products will still be shown in Link. The products will only be extracted and billed if the user selects an institution and account… */
		required_if_supported_products?: Array<PlaidProductsInput> | null;
		/** List of Plaid product(s) that will enhance the consumer's use case, but that your app can function without. Plaid will attempt to fetch data for these products on a best-effort basis, and failure to support these products will not affect Item creation. There should be no overlap between this… */
		optional_products?: Array<PlaidProductsInput> | null;
		/** List of additional Plaid product(s) you wish to collect consent for to support your use case. These products will not be billed until you start using them by calling the relevant endpoints. `balance` is *not* a valid value, the Balance product does not require explicit initialization and will… */
		additional_consented_products?: Array<PlaidProductsInput> | null;
		/** The destination URL to which any webhooks should be sent. Note that webhooks for Payment Initiation (e-wallet transactions only), Transfer, Bank Transfer (including Auth micro-deposit notification webhooks), Monitor, and Identity Verification are configured via the Dashboard instead. In update… */
		webhook?: string;
		/** The `access_token` associated with the Item to update or reference, used when updating, modifying, or accessing an existing `access_token`. Used when launching Link in update mode, when completing the Same-Day Micro-deposit (manual) flow, or (optionally) when initializing Link for a returning… */
		access_token?: string | null;
		/** A list of access tokens associated with the items to update in Link update mode for the Assets product. Using this instead of the `access_token` field allows the updating of multiple items at once. This feature is in closed beta, please contact your account manager for more info. */
		access_tokens?: Array<string>;
		/** The name of the Link customization from the Plaid Dashboard to be applied to Link. If not specified, the `default` customization will be used. When using a Link customization, the language in the customization must match the language selected via the `language` parameter, and the countries in… */
		link_customization_name?: string;
		appearance_mode?: PlaidLinkTokenCreateRequestAppearanceModeInput;
		redirect_uri?: PlaidLinkTokenCreateRequestRedirectUriInput;
		/** The name of your app's Android package. Required if using the `link_token` to initialize Link on Android. Any package name specified here must also be added to the Allowed Android package names setting on the [developer dashboard](https://dashboard.plaid.com/team/api). When creating a… */
		android_package_name?: string;
		institution_data?: PlaidLinkTokenCreateInstitutionDataInput;
		card_switch?: PlaidLinkTokenCreateCardSwitchInput;
		account_filters?: PlaidLinkTokenAccountFiltersInput;
		eu_config?: PlaidLinkTokenEUConfigInput;
		/** Used for certain legacy use cases */
		institution_id?: string;
		payment_configuration?: PlaidLinkTokenCreateRequestPaymentConfigurationInput;
		payment_initiation?: PlaidLinkTokenCreateRequestPaymentInitiationInput;
		employment?: PlaidLinkTokenCreateRequestEmploymentInput;
		income_verification?: PlaidLinkTokenCreateRequestIncomeVerificationInput;
		base_report?: PlaidLinkTokenCreateRequestBaseReportInput;
		credit_partner_insights?: PlaidLinkTokenCreateRequestCreditPartnerInsightsInput;
		cra_options?: PlaidLinkTokenCreateRequestCraOptionsInput;
		cra_report_parameter?: PlaidLinkTokenCreateRequestCraReportParameterInput;
		consumer_report_permissible_purpose?: PlaidConsumerReportPermissiblePurposeInput;
		auth?: PlaidLinkTokenCreateRequestAuthInput;
		transfer?: PlaidLinkTokenCreateRequestTransferInput;
		update?: PlaidLinkTokenCreateRequestUpdateInput;
		identity_verification?: PlaidLinkTokenCreateRequestIdentityVerificationInput;
		statements?: PlaidLinkTokenCreateRequestStatementsInput;
		/** A third party user token associated with the current user. */
		third_party_user_token?: string;
		investments?: PlaidLinkTokenInvestmentsInput;
		investments_auth?: PlaidLinkTokenInvestmentsAuthInput;
		hosted_link?: PlaidLinkTokenCreateHostedLinkInput;
		transactions?: PlaidLinkTokenTransactionsInput;
		cashflow_report?: PlaidLinkTokenCashflowReportInput;
		/** If `true`, request a CRA connection. Defaults to `false`. */
		cra_enabled?: boolean;
		identity?: PlaidLinkTokenCreateIdentityInput;
		/** If `true`, indicates that client supports linking FinanceKit / AppleCard items. Defaults to `false`. */
		financekit_supported?: boolean;
		/** If `true`, enable linking multiple items in the same Link session. Defaults to `false`. */
		enable_multi_item_link?: boolean;
		/** A user token generated using `/user/create`. Any Item created during the Link session will be associated with the user. Integrations that began using Plaid Protect, Multi-Item Link, or Plaid Check Consumer Report before December 10, 2025 use this field instead of the `user_id`. */
		user_token?: string;
	};
	'link.token.get': {
		/** A `link_token` from a previous invocation of `/link/token/create` */
		link_token: string;
	};
	'oauth.introspect': {
		token: PlaidOAuthAnyTokenInput;
		client_secret?: PlaidOauthAPISecretInput;
	};
	'oauth.revoke': {
		token: PlaidOAuthAnyTokenInput;
		client_secret?: PlaidOauthAPISecretInput;
	};
	'oauth.token': {
		grant_type: PlaidOAuthGrantTypeInput;
		client_secret?: PlaidOauthAPISecretInput;
		scope?: PlaidOAuthScopeInput;
		refresh_token?: PlaidOAuthRefreshTokenInput;
		/** URI of the target resource server */
		resource?: string;
		/** Used when exchanging a token. The meaning depends on the `subject_token_type`: - For `urn:plaid:params:tokens:user`: Must be the same as the `client_id`. - For `urn:plaid:params:oauth:user-token`: The other `client_id` to exchange tokens to. - For `urn:plaid:params:credit:multi-user`: a… */
		audience?: string;
		/** Token representing the subject. The meaning depends on the `subject_token_type`. For `urn:plaid:params:tokens:user`, the `subject_token` must be a Plaid-issued user token from the `/user/create` endpoint. For `urn:plaid:params:oauth:user-token`, the `subject_token` must be an OAuth refresh token… */
		subject_token?: string;
		subject_token_type?: PlaidOAuthSubjectTokenTypeInput;
	};
	'paymentInitiation.consent.create': {
		/** The ID of the recipient the payment consent is for. The created consent can be used to transfer funds to this recipient only. */
		recipient_id: string;
		/** The `user_id` of the end user the payment consent is for, as returned by [`/user/create`](https://plaid.com/docs/api/users/#usercreate). The user must have a `name` and either an email address or a phone number. Payments created from this consent inherit this `user_id`. Required for new… */
		user_id?: string;
		/** A reference for the payment consent. This must be a string of at most 18 characters containing only letters, numbers, and spaces. */
		reference: string;
		/** An array of payment consent scopes. */
		scopes?: Array<PlaidPaymentInitiationConsentScopeInput>;
		type?: PlaidPaymentInitiationConsentTypeInput;
		constraints: PlaidPaymentInitiationConsentConstraintsInput;
		options?: PlaidExternalPaymentInitiationConsentOptionsInput;
		payer_details?: PlaidPaymentInitiationConsentPayerDetailsInput;
	};
	'paymentInitiation.consent.get': {
		/** The `consent_id` returned from `/payment_initiation/consent/create`. */
		consent_id: string;
	};
	'paymentInitiation.consent.revoke': {
		/** The consent ID. */
		consent_id: string;
	};
	'paymentInitiation.consentPayment.execute': {
		/** The consent ID. */
		consent_id: string;
		amount: PlaidPaymentAmountInput;
		idempotency_key: PlaidConsentPaymentIdempotencyKeyInput;
		/** A reference for the payment. This must be a string of at most 18 characters containing only letters, numbers, and spaces (since not all institutions support them). If not provided, Plaid will automatically fall back to the reference from consent. In order to track settlement via Payment… */
		reference?: string | null;
		scope?: (PlaidPaymentInitiationConsentScopeInput & string) | null;
		processing_mode?: PlaidPaymentInitiationConsentProcessingModeInput;
	};
	'paymentInitiation.payment.create': {
		/** The ID of the recipient the payment is for. */
		recipient_id: string;
		/** The `user_id` of the end user the payment is initiated for, as returned by [`/user/create`](https://plaid.com/docs/api/users/#usercreate). The user must have a `name` and either an email address or a phone number. Required for new integrations. */
		user_id?: string;
		/** A reference for the payment. This must be a string of at most 18 characters containing only letters, numbers, and spaces (since not all institutions support them). In order to track settlement via Payment Confirmation, each payment must have a unique reference. If the reference provided through… */
		reference: string;
		amount: PlaidPaymentAmountInput;
		schedule?: PlaidExternalPaymentScheduleRequestInput;
		options?: PlaidExternalPaymentOptionsInput;
	};
	'paymentInitiation.payment.get': {
		/** The `payment_id` returned from `/payment_initiation/payment/create`. */
		payment_id: string;
	};
	'paymentInitiation.payment.list': {
		/** The maximum number of payments to return. If `count` is not specified, a maximum of 10 payments will be returned, beginning with the most recent payment before the cursor (if specified). */
		count?: number | null;
		/** A string in RFC 3339 format (i.e. "2019-12-06T22:35:49Z"). Only payments created before the cursor will be returned. */
		cursor?: string | null;
		/** The consent ID. If specified, only payments, executed using this consent, will be returned. */
		consent_id?: string | null;
	};
	'paymentInitiation.payment.reverse': {
		/** The ID of the payment to reverse */
		payment_id: string;
		idempotency_key: PlaidWalletTransactionIdempotencyKeyInput;
		/** A reference for the refund. This must be a string of 6 to 18 characters containing only letters, numbers, and spaces. */
		reference: string;
		amount?: PlaidPaymentAmountToRefundInput;
		/** The counterparty's birthdate, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. */
		counterparty_date_of_birth?: string | null;
		counterparty_address?: PlaidPaymentInitiationAddressInput;
	};
	'paymentInitiation.recipient.create': {
		/** The name of the recipient. We recommend using strings of length 18 or less and avoid special characters to ensure compatibility with all institutions. */
		name: string;
		/** The International Bank Account Number (IBAN) for the recipient. If Bacs data is not provided, an IBAN is required. */
		iban?: string | null;
		bacs?: PlaidRecipientBACSNullableInput;
		address?: PlaidPaymentInitiationAddressInput;
	};
	'paymentInitiation.recipient.get': {
		/** The ID of the recipient */
		recipient_id: string;
	};
	'paymentInitiation.recipient.list': {
		/** The maximum number of recipients to return. If `count` is not specified, a maximum of 100 recipients will be returned, beginning with the recipient at the cursor (if specified). */
		count?: number | null;
		/** A value representing the latest recipient to be included in the response. Set this from `next_cursor` received from the previous `/payment_initiation/recipient/list` request. If provided, the response will only contain that recipient and recipients created before it. If omitted, the response… */
		cursor?: string;
	};
	'processor.stripeBankAccountToken.create': {
		access_token: PlaidAccessTokenInput;
		/** The `account_id` value obtained from the `onSuccess` callback in Link */
		account_id: string;
	};
	'processor.token.create': {
		access_token: PlaidAccessTokenInput;
		/** The `account_id` value obtained from the `onSuccess` callback in Link */
		account_id: string;
		/** The processor you are integrating with. */
		processor:
			| 'dwolla'
			| 'galileo'
			| 'modern_treasury'
			| 'ocrolus'
			| 'stripe'
			| 'vesta'
			| 'drivewealth'
			| 'vopay'
			| 'achq'
			| 'check'
			| 'checkbook'
			| 'circle'
			| 'sila_money'
			| 'rize'
			| 'svb_api'
			| 'unit'
			| 'wyre'
			| 'lithic'
			| 'alpaca'
			| 'astra'
			| 'moov'
			| 'treasury_prime'
			| 'marqeta'
			| 'checkout'
			| 'solid'
			| 'highnote'
			| 'gemini'
			| 'apex_clearing'
			| 'gusto'
			| 'adyen'
			| 'atomic'
			| 'i2c'
			| 'wepay'
			| 'riskified'
			| 'utb'
			| 'adp_roll'
			| 'fortress_trust'
			| 'bond'
			| 'bakkt'
			| 'teal'
			| 'zero_hash'
			| 'taba_pay'
			| 'knot'
			| 'sardine'
			| 'alloy'
			| 'finix'
			| 'nuvei'
			| 'layer'
			| 'boom'
			| 'seamlessach'
			| 'stake'
			| 'wedbush'
			| 'esusu'
			| 'ansa'
			| 'scribeup'
			| 'straddle'
			| 'loanpro'
			| 'bloom_credit'
			| 'sfox'
			| 'brale'
			| 'parafin'
			| 'cardless'
			| 'open_ledger'
			| 'valon'
			| 'gainbridge'
			| 'cardlytics'
			| 'pinwheel'
			| 'thread_bank'
			| 'array'
			| 'fiant'
			| 'oatfi'
			| 'curinos'
			| 'frame'
			| 'interchecks'
			| 'interchange'
			| 'atomicfi'
			| 'pay'
			| 'natural'
			| 'kanmon'
			| 'kick'
			| 'increase'
			| 'airwallex'
			| 'cybrid'
			| 'bizcap'
			| 'webull'
			| 'kikoff_enterprise'
			| 'adyen_ca'
			| 'bitgo'
			| 'anchorage'
			| 'affina'
			| 'whop';
	};
	'processor.tokenPermissions.get': {
		processor_token: PlaidProcessorTokenInput;
	};
	'processor.tokenPermissions.set': {
		processor_token: PlaidProcessorTokenInput;
		/** A list of products the processor token should have access to. An empty list will grant access to all products. */
		products: Array<PlaidProductsInput>;
	};
	'processor.tokenWebhook.update': {
		processor_token: PlaidProcessorTokenInput;
		/** The new webhook URL to associate with the processor token. To remove a webhook from a processor token, set to `null`. */
		webhook: string | null;
	};
	'sandbox.craCashflowUpdates.update': {
		user_token?: PlaidUserTokenInput;
		/** Webhook codes corresponding to the Cash Flow Updates events to be simulated. */
		webhook_codes?: Array<PlaidCashFlowUpdatesEventWebhookCodesInput> | null;
		user_id?: PlaidNewUserIDInput;
	};
	'sandbox.craServicing.simulate': {
		/** The Servicing subscription to simulate an update for. Upon calling this endpoint, Plaid will simulate a report creation for all products referenced by this subscription ID. */
		subscription_id: string;
		/** The user to simulate an update for, in place of a `subscription_id`. */
		user_id?: string;
		options?: PlaidSandboxCraServicingSimulateRequestOptionsInput;
	};
	'sandbox.income.fireWebhook': {
		/** The Item ID associated with the verification. */
		item_id: string;
		/** The user identifier to include in the test webhook. For `USER_INCOME_VERIFICATION` and `USER_INCOME_VERIFICATION_RISK_SIGNALS`, use the `user_id` returned by `/user/create`, which begins with `usr_`. For `INCOME_VERIFICATION` and `INCOME_VERIFICATION_RISK_SIGNALS`, use the legacy webhook… */
		user_id?: string;
		/** The URL to which the webhook should be sent. */
		webhook: string;
		/** Required when `webhook_code` is `INCOME_VERIFICATION` or `USER_INCOME_VERIFICATION`. `VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing.… */
		verification_status?:
			| 'VERIFICATION_STATUS_PROCESSING_COMPLETE'
			| 'VERIFICATION_STATUS_PROCESSING_FAILED'
			| 'VERIFICATION_STATUS_DOCUMENT_REJECTED';
		webhook_code: PlaidSandboxIncomeWebhookFireRequestWebhookCodeInput;
	};
	'sandbox.item.fireWebhook': {
		access_token: PlaidAccessTokenInput;
		webhook_type?: PlaidWebhookTypeInput;
		/** The webhook codes that can be fired by this test endpoint. */
		webhook_code:
			| 'DEFAULT_UPDATE'
			| 'NEW_ACCOUNTS_AVAILABLE'
			| 'SMS_MICRODEPOSITS_VERIFICATION'
			| 'AUTHORIZATION_GRANTED'
			| 'USER_PERMISSION_REVOKED'
			| 'USER_ACCOUNT_REVOKED'
			| 'PENDING_DISCONNECT'
			| 'CONSENT_UPDATED'
			| 'RECURRING_TRANSACTIONS_UPDATE'
			| 'LOGIN_REPAIRED'
			| 'SYNC_UPDATES_AVAILABLE'
			| 'PRODUCT_READY'
			| 'ERROR';
		options?: PlaidSandboxItemFireWebhookRequestOptionsInput;
	};
	'sandbox.item.resetLogin': {
		access_token: PlaidAccessTokenInput;
	};
	'sandbox.item.setVerificationStatus': {
		access_token: PlaidAccessTokenInput;
		/** The `account_id` of the account whose verification status is to be modified */
		account_id: string;
		/** The verification status to set the account to. */
		verification_status: 'automatically_verified' | 'verification_expired';
	};
	'sandbox.payment.simulate': {
		/** The ID of the payment to simulate */
		payment_id: string;
		/** The webhook URL to use for any payment events triggered by the simulated status change. Used only if the payment is not yet associated with an Item; otherwise, events are sent to the Item's webhook. */
		webhook: string;
		/** The status to set the payment to. Valid statuses include: - `PAYMENT_STATUS_INITIATED` - `PAYMENT_STATUS_INSUFFICIENT_FUNDS` - `PAYMENT_STATUS_FAILED` - `PAYMENT_STATUS_EXECUTED` - `PAYMENT_STATUS_SETTLED` - `PAYMENT_STATUS_CANCELLED` - `PAYMENT_STATUS_REJECTED` */
		status: string;
	};
	'sandbox.processorToken.create': {
		/** The ID of the institution the Item will be associated with */
		institution_id: string;
		options?: PlaidSandboxProcessorTokenCreateRequestOptionsInput;
	};
	'sandbox.publicToken.create': {
		/** The ID of the institution the Item will be associated with */
		institution_id: string;
		/** The products to initially pull for the Item. May be any products that the specified `institution_id` supports. This array may not be empty. */
		initial_products: Array<PlaidProductsInput>;
		options?: PlaidSandboxPublicTokenCreateRequestOptionsInput;
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
	};
	'sandbox.transactions.create': {
		access_token: PlaidAccessTokenInput;
		/** List of transactions to be added */
		transactions: Array<PlaidCustomSandboxTransactionInput>;
	};
	'sandbox.transfer.fireWebhook': {
		/** The URL to which the webhook should be sent. */
		webhook: string;
	};
	'sandbox.transfer.simulate': {
		transfer_id: PlaidTransferIDInput;
		/** Plaid's unique identifier for a test clock. If provided, the event to be simulated is created at the `virtual_time` on the provided `test_clock`. */
		test_clock_id?: string | null;
		/** The asynchronous event to be simulated. May be: `posted`, `settled`, `failed`, `funds_available`, or `returned`. An error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include: `pending` --> `failed` `pending`… */
		event_type: string;
		failure_reason?: PlaidTransferFailureInput;
		/** The webhook URL to which a `TRANSFER_EVENTS_UPDATE` webhook should be sent. */
		webhook?: string;
	};
	'sandbox.transferLedger.simulateAvailable': {
		/** Specify which ledger balance to simulate converting pending balance to available balance. If this field is left blank, pending balance is converted to available balance for all of your ledgers (or all of the given originator's ledgers). */
		ledger_id?: string | null;
		/** Client ID of the end customer (i.e. the originator). Only applicable to Transfer for Platforms customers. */
		originator_client_id?: string | null;
		/** Plaid's unique identifier for a test clock. If provided, only the pending balance that is due before the `virtual_time` on the test clock will be converted. */
		test_clock_id?: string | null;
		/** The webhook URL to which a `TRANSFER_EVENTS_UPDATE` webhook should be sent. */
		webhook?: string;
	};
	'sandbox.transferLedgerDeposit.simulate': {
		sweep_id: PlaidTransferSweepIDInput;
		event_type: PlaidTransferLedgerSweepSimulateEventTypeInput;
		failure_reason?: PlaidTransferFailureInput;
	};
	'sandbox.transferLedgerWithdraw.simulate': {
		sweep_id: PlaidTransferSweepIDInput;
		event_type: PlaidTransferLedgerSweepSimulateEventTypeInput;
		failure_reason?: PlaidTransferFailureInput;
	};
	'sandbox.transferRefund.simulate': {
		refund_id: PlaidTransferRefundIDInput;
		/** Plaid's unique identifier for a test clock. If provided, the event to be simulated is created at the `virtual_time` on the provided `test_clock`. */
		test_clock_id?: string | null;
		/** The asynchronous event to be simulated. May be: `refund.posted`, `refund.settled`, `refund.failed`, or `refund.returned`. An error will be returned if the event type is incompatible with the current refund status. Compatible status --> event type transitions include: `refund.pending` -->… */
		event_type: string;
		failure_reason?: PlaidTransferFailureInput;
		/** The webhook URL to which a `TRANSFER_EVENTS_UPDATE` webhook should be sent. */
		webhook?: string;
	};
	'sandbox.transferTestClock.advance': {
		test_clock_id: PlaidTransferTestClockIDInput;
		new_virtual_time: PlaidVirtualTimeInput;
	};
	'sandbox.transferTestClock.create': {
		/** The virtual timestamp on the test clock. If not provided, the current timestamp will be used. This will be of the form `2006-01-02T15:04:05Z`. */
		virtual_time?: string | null;
	};
	'sandbox.transferTestClock.get': {
		test_clock_id: PlaidTransferTestClockIDInput;
	};
	'sandbox.transferTestClock.list': {
		/** The start virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		start_virtual_time?: string | null;
		/** The end virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		end_virtual_time?: string | null;
		/** The maximum number of test clocks to return. */
		count?: number | null;
		/** The number of test clocks to skip before returning results. */
		offset?: number;
	};
	'sandbox.user.fireWebhook': {
		user_id?: PlaidNewUserIDInput;
		user_token?: PlaidUserTokenInput;
		webhook_type: PlaidSandboxUserFireWebhookTypeInput;
		webhook_code: PlaidSandboxUserFireWebhookCodeInput;
		/** The destination URL that the test webhook will be sent to. */
		webhook: string;
	};
	'sandbox.user.resetLogin': {
		user_token?: PlaidUserTokenInput;
		/** An array of `item_id`s associated with the User to be reset. If empty or `null`, this field will default to resetting all Items associated with the User. */
		item_ids?: Array<PlaidItemIdInput> | null;
		user_id?: PlaidNewUserIDInput;
	};
	'session.token.create': {
		/** The id of a template defined in Plaid Dashboard */
		template_id: string;
		user?: PlaidSessionTokenCreateRequestUserInput;
		redirect_uri?: PlaidLinkTokenCreateRequestRedirectUriInput;
		/** The name of your app's Android package. Required if using the session token to initialize Layer on Android. Any package name specified here must also be added to the Allowed Android package names setting on the [developer dashboard](https://dashboard.plaid.com/team/api). When creating a session… */
		android_package_name?: string;
		/** The destination URL to which any webhooks should be sent. If you use the same webhook listener for all Sandbox or all Production activity, set this value in the Layer template editor in the Dashboard instead. Only provide a value in this field if you need to use multiple webhook URLs per… */
		webhook?: string;
		user_id?: PlaidNewUserIDInput;
	};
	'signal.decision.report': {
		/** Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate` */
		client_transaction_id: string;
		/** `true` if the ACH transaction was initiated, `false` otherwise. This field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](https://plaid.com/docs/errors/invalid-request/#invalid_field) error. */
		initiated: boolean;
		/** The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate. For example, use 0 if you make funds available to your customers instantly or the same day following the debit… */
		days_funds_on_hold?: number | null;
		decision_outcome?: PlaidSignalDecisionOutcomeInput;
		payment_method?: PlaidSignalPaymentMethodInput;
		/** The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05). */
		amount_instantly_available?: number | null;
		/** The date the ACH debit was submitted to the bank for processing (in ISO 8601 format: `YYYY-MM-DDTHH:mm:ssZ`). This field should correspond to the attempt initiated after the `/signal/schedule` call. */
		submitted_at?: string;
	};
	'signal.evaluate': {
		access_token: PlaidAccessTokenInput;
		/** The Plaid `account_id` of the account that is the funding source for the proposed transaction. The `account_id` is returned in the `/accounts/get` endpoint as well as the [`onSuccess`](https://plaid.com/docs/link/ios/#link-ios-onsuccess-linkSuccess-metadata-accounts-id) callback metadata. This… */
		account_id: string;
		/** The unique ID that you would like to use to refer to this evaluation attempt - for example, a payment attempt ID. You will use this later to debug this evaluation, and/or report an ACH return, etc. The max length for this field is 36 characters. The `client_transaction_id` also functions as an… */
		client_transaction_id: string;
		/** The transaction amount, in USD (e.g. `102.05`) */
		amount: number;
		/** `true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH… */
		user_present?: boolean | null;
		/** A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. */
		client_user_id?: string;
		/** Use `true` if the ACH transaction is a part of recurring schedule (for example, a monthly repayment); `false` otherwise. When using a Balance-only ruleset, this field is ignored. */
		is_recurring?: boolean | null;
		/** The default ACH payment method to complete the transaction. When using a Balance-only ruleset, this field is ignored. `SAME_DAY_ACH`: Same Day ACH by Nacha. The debit transaction is processed and settled on the same day. `STANDARD_ACH`: Standard ACH by Nacha. `MULTIPLE_PAYMENT_METHODS`: If there… */
		default_payment_method?: string | null;
		user?: PlaidSignalUserInput;
		device?: PlaidSignalDeviceInput;
		/** Specifying `risk_profile_key` is deprecated. Please provide `ruleset` instead. */
		risk_profile_key?: string | null;
		/** The key of the ruleset to use for evaluating this transaction. You can create a ruleset using the Plaid Dashboard, under [Signal->Rules](https://dashboard.plaid.com/signal/risk-profiles). If not provided, for all new customers as of October 15, 2025, the `default` ruleset will be used. For… */
		ruleset_key?: string | null;
	};
	'signal.prepare': {
		access_token: PlaidAccessTokenInput;
	};
	'signal.return.report': {
		/** Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`. */
		client_transaction_id: string;
		/** Must be a valid ACH return code (e.g. "R01") If formatted incorrectly, this will result in an [`INVALID_FIELD`](https://plaid.com/docs/errors/invalid-request/#invalid_field) error. */
		return_code: string;
		/** Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
		returned_at?: string | null;
	};
	'statements.download': {
		access_token: PlaidAccessTokenInput;
		/** Plaid's unique identifier for the statement. */
		statement_id: string;
	};
	'statements.list': {
		access_token: PlaidAccessTokenInput;
	};
	'statements.refresh': {
		access_token: PlaidAccessTokenInput;
		/** The start date for statements, in "YYYY-MM-DD" format, e.g. "2023-08-30". To determine whether a statement falls within the specified date range, Plaid will use the statement posted date. The statement posted date is typically either the last day of the statement period, or the following day. */
		start_date: string;
		/** The end date for statements, in "YYYY-MM-DD" format, e.g. "2023-10-30". You can request up to two years of data. To determine whether a statement falls within the specified date range, Plaid will use the statement posted date. The statement posted date is typically either the last day of the… */
		end_date: string;
	};
	'transactions.enrich': {
		/** The account type for the requested transactions (either `depository` or `credit`). */
		account_type: string;
		/** An array of transaction objects to be enriched by Plaid. Maximum of 100 transactions per request. */
		transactions: Array<PlaidClientProvidedTransactionInput>;
		options?: PlaidTransactionsEnrichRequestOptionsInput;
	};
	'transactions.get': {
		options?: PlaidTransactionsGetRequestOptionsInput;
		access_token: PlaidAccessTokenInput;
		/** The earliest date for which data should be returned. Dates should be formatted as YYYY-MM-DD. Plaid returns all transaction history stored for the Item (up to 2 years prior to the initial linking of the Item). */
		start_date: string;
		/** The latest date for which data should be returned. Dates should be formatted as YYYY-MM-DD. */
		end_date: string;
	};
	'transactions.recurring.get': {
		access_token: PlaidAccessTokenInput;
		options?: PlaidTransactionsRecurringGetRequestOptionsInput;
		/** An optional list of `account_ids` to retrieve for the Item. Retrieves all active accounts on item if no `account_id`s are provided. Note: An error will be returned if a provided `account_id` is not associated with the Item. */
		account_ids?: Array<string>;
	};
	'transactions.refresh': {
		access_token: PlaidAccessTokenInput;
	};
	'transactions.sync': {
		access_token: PlaidAccessTokenInput;
		/** The cursor value represents the last update requested. Providing it will cause the response to only return changes after this update. If omitted, the entire history of updates will be returned, starting with the first-added transactions on the Item. The cursor also accepts the special value of… */
		cursor?: string;
		/** The number of transaction updates to fetch. */
		count?: number;
		options?: PlaidTransactionsSyncRequestOptionsInput;
	};
	'transfer.authorization.cancel': {
		authorization_id: PlaidTransferAuthorizationIDInput;
	};
	'transfer.authorization.create': {
		access_token: PlaidTransferAccessTokenInput;
		account_id: PlaidTransferAccountIDInput;
		funding_account_id?: PlaidTransferMigratedFundingAccountIDRequestInput;
		/** Specify which ledger balance should be used to fund the transfer. You can find a list of `ledger_id`s in the Accounts page of your Plaid Dashboard. If this field is left blank, this will default to the id of the default ledger balance. */
		ledger_id?: string | null;
		payment_profile_token?: PlaidTransferPaymentProfileTokenInput;
		type: PlaidTransferTypeInput;
		network: PlaidTransferNetworkInput;
		amount: PlaidTransferAmountInput;
		ach_class?: PlaidACHClassInput;
		wire_details?: PlaidTransferWireDetailsInput;
		user: PlaidTransferAuthorizationUserInRequestInput;
		/** The Plaid-generated user ID returned by `/user/create` for the end user associated with this transfer's Item. This identifier is separate from the account-holder details in `user`. Omit or set to `null` if unavailable; otherwise, provide a non-empty string. This field does not currently affect… */
		user_id?: PlaidNewUserIDNullableInput;
		device?: PlaidTransferAuthorizationDeviceInput;
		/** Plaid's unique identifier for the origination account for this authorization. If not specified, the default account will be used. */
		origination_account_id?: string;
		/** The currency of the transfer amount. The default value is "USD". */
		iso_currency_code?: string;
		idempotency_key?: PlaidTransferAuthorizationIdempotencyKeyInput;
		/** If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`. This field is not currently used and is present to support… */
		user_present?: boolean | null;
		/** If set to `false`, Plaid will not offer a `guarantee_decision` for this request (Guarantee customers only). This field is deprecated in favor of `guarantee`. */
		with_guarantee?: boolean | null;
		/** Indicates whether the transfer should be evaluated for guarantee coverage. When set to `true`, Plaid assesses the transfer for guarantee coverage and returns a decision in the authorization response. When omitted or set to `false`, the authorization is evaluated without guarantee coverage. */
		request_guarantee?: boolean | null;
		/** The unique identifier returned by Plaid's [beacon](https://plaid.com/docs/transfer/guarantee/#using-a-beacon) when it is run on your webpage. */
		beacon_session_id?: string | null;
		/** The Plaid client ID that is the originator of this transfer. Only needed if creating transfers on behalf of another client as a [Platform customer](https://plaid.com/docs/transfer/application/#originators-vs-platforms). */
		originator_client_id?: string | null;
		credit_funds_source?: PlaidTransferCreditFundsSourceInput;
		/** Plaid's unique identifier for a test clock. This field may only be used when using `sandbox` environment. If provided, the `authorization` is created at the `virtual_time` on the provided test clock. */
		test_clock_id?: string | null;
		/** The key of the Ruleset for the transaction. If not provided, Signal will use the `default` ruleset. */
		ruleset_key?: string | null;
		custom_attributes?: PlaidTransferAuthorizationCustomAttributesInput;
		user_attributes?: PlaidTransferAuthorizationUserAttributesInput;
	};
	'transfer.cancel': {
		transfer_id: PlaidTransferIDInput;
		/** The Plaid client ID of the transfer originator. Should only be present if `client_id` is a third-party sender (TPS). */
		originator_client_id?: string | null;
		reason_code?: PlaidReasonCodeInput;
	};
	'transfer.capabilities.get': {
		access_token: PlaidTransferAccessTokenInput;
		account_id: PlaidTransferAccountIDInput;
		payment_profile_token?: PlaidPaymentProfileTokenInput;
	};
	'transfer.configuration.get': {
		/** The Plaid client ID of the transfer originator. Should only be present if `client_id` is a [Platform customer](https://plaid.com/docs/transfer/application/#originators-vs-platforms). */
		originator_client_id?: string | null;
	};
	'transfer.create': {
		idempotency_key?: PlaidTransferCreateIdempotencyKeyInput;
		access_token: PlaidTransferAccessTokenInput;
		account_id: PlaidTransferAccountIDInput;
		/** Plaid's unique identifier for a transfer authorization. This parameter also serves the purpose of acting as an idempotency identifier. */
		authorization_id: string;
		type?: PlaidTransferTypeInput;
		network?: PlaidTransferNetworkInput;
		amount?: PlaidTransferAmountInput;
		/** The transfer description, maximum of 15 characters. Should represent why the money is moving, not your company name. For recommendations on setting the `description` field to avoid ACH returns, see [Description field… */
		description: string;
		ach_class?: PlaidACHClassInput;
		user?: PlaidTransferUserInRequestDeprecatedInput;
		metadata?: PlaidTransferMetadataInput;
		/** Plaid's unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank. */
		origination_account_id?: string | null;
		/** The currency of the transfer amount. The default value is "USD". */
		iso_currency_code?: string;
		/** Plaid's unique identifier for a test clock. This field may only be used when using `sandbox` environment. If provided, the `transfer` is created at the `virtual_time` on the provided `test_clock`. */
		test_clock_id?: string | null;
		facilitator_fee?: PlaidTransferFacilitatorFeeInput;
	};
	'transfer.event.list': {
		/** The start `created` datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		start_date?: string | null;
		/** The end `created` datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		end_date?: string | null;
		/** Plaid's unique identifier for a transfer. */
		transfer_id?: string | null;
		/** The account ID to get events for all transactions to/from an account. */
		account_id?: string | null;
		transfer_type?: PlaidTransferEventListTransferTypeInput;
		/** Filter events by event type. */
		event_types?: Array<PlaidTransferEventTypeInput>;
		/** Plaid's unique identifier for a sweep. */
		sweep_id?: string;
		/** The maximum number of transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned. */
		count?: number | null;
		/** The offset into the list of transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 events will be returned. */
		offset?: number | null;
		/** The origination account ID to get events for transfers from a specific origination account. */
		origination_account_id?: string | null;
		/** Filter transfer events to only those with the specified originator client. */
		originator_client_id?: string | null;
		/** Filter transfer events to only those with the specified `funding_account_id`. */
		funding_account_id?: string | null;
	};
	'transfer.event.sync': {
		/** The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially. */
		after_id: number;
		/** The maximum number of transfer events to return. */
		count?: number | null;
	};
	'transfer.get': {
		transfer_id?: PlaidTransferIDInput;
		authorization_id?: PlaidTransferAuthorizationIDInput;
		/** The Plaid client ID of the transfer originator. Should only be present if `client_id` is a third-party sender (TPS). */
		originator_client_id?: string | null;
	};
	'transfer.intent.create': {
		/** The Plaid `account_id` corresponding to the end-user account that will be debited or credited. */
		account_id?: string | null;
		funding_account_id?: PlaidTransferMigratedFundingAccountIDRequestInput;
		mode: PlaidTransferIntentCreateModeInput;
		network?: PlaidTransferIntentCreateNetworkInput;
		amount: PlaidTransferAmountInput;
		/** A description for the underlying transfer. Maximum of 15 characters. */
		description: string;
		ach_class?: PlaidACHClassInput;
		/** Plaid's unique identifier for the origination account for the intent. If not provided, the default account will be used. */
		origination_account_id?: string | null;
		user: PlaidTransferUserInRequestInput;
		metadata?: PlaidTransferMetadataInput;
		/** The currency of the transfer amount, e.g. "USD" */
		iso_currency_code?: string;
		/** When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only). */
		require_guarantee?: boolean | null;
	};
	'transfer.intent.get': {
		/** Plaid's unique identifier for a transfer intent object. */
		transfer_intent_id: string;
	};
	'transfer.ledger.deposit': {
		originator_client_id?: PlaidTransferOriginatorClientIDInput;
		funding_account_id?: PlaidTransferLedgerFundingAccountIDRequestInput;
		/** Specify which ledger balance to deposit to. Customers can find a list of `ledger_id`s in the Accounts page of your Plaid Dashboard. If this field is left blank, this will default to the id of the default ledger balance. */
		ledger_id?: string | null;
		/** A positive amount of how much will be deposited into ledger (decimal string with two digits of precision e.g. "5.50"). */
		amount: string;
		description?: PlaidSweepDescriptionInput;
		idempotency_key: PlaidLedgerDepositIdempotencyKeyInput;
		network: PlaidTransferACHNetworkInput;
	};
	'transfer.ledger.distribute': {
		/** The Ledger to pull money from. */
		from_ledger_id: string;
		/** The Ledger to credit money to. */
		to_ledger_id: string;
		/** The amount to move (decimal string with two digits of precision e.g. "10.00"). Amount must be positive. */
		amount: string;
		idempotency_key: PlaidLedgerDistributeIdempotencyKeyInput;
		/** An optional description for the ledger distribute operation. */
		description?: string;
	};
	'transfer.ledger.get': {
		/** Specify which ledger balance to get. Customers can find a list of `ledger_id`s in the Accounts page of your Plaid Dashboard. If this field is left blank, this will default to the id of the default ledger balance. */
		ledger_id?: string | null;
		/** Client ID of the end customer. */
		originator_client_id?: string | null;
	};
	'transfer.ledger.withdraw': {
		originator_client_id?: PlaidTransferOriginatorClientIDInput;
		funding_account_id?: PlaidTransferLedgerFundingAccountIDRequestInput;
		/** Specify which ledger balance to withdraw from. Customers can find a list of `ledger_id`s in the Accounts page of your Plaid Dashboard. If this field is left blank, this will default to the id of the default ledger balance. */
		ledger_id?: string | null;
		/** A positive amount of how much will be withdrawn from the ledger balance (decimal string with two digits of precision e.g. "5.50"). */
		amount: string;
		description?: PlaidSweepDescriptionInput;
		idempotency_key: PlaidLedgerWithdrawIdempotencyKeyInput;
		/** The network or rails used for the withdrawal: `ach` for Standard ACH or `same-day-ach` for Same Day ACH. The limit for a single Standard ACH withdrawal is $10,000,000, and the limit for a single Same Day ACH withdrawal is $1,000,000; withdrawals above the limit for their network will fail. The… */
		network: PlaidTransferNetworkInput;
	};
	'transfer.ledgerEvent.list': {
		/** Filter transfer events to only those with the specified originator client. (This field is specifically for resellers. Caller's client ID will be used if this field is not specified.) */
		originator_client_id?: string | null;
		/** The start created datetime of transfers to list. This should be in RFC 3339 format (i.e. 2019-12-06T22:35:49Z) */
		start_date?: string | null;
		/** The end created datetime of transfers to list. This should be in RFC 3339 format (i.e. 2019-12-06T22:35:49Z) */
		end_date?: string | null;
		/** Plaid's unique identifier for a Plaid Ledger Balance. */
		ledger_id?: string | null;
		/** Plaid's unique identifier for the ledger event. */
		ledger_event_id?: string | null;
		source_type?: PlaidLedgerEventSourceTypeInput;
		/** Plaid's unique identifier for a transfer, sweep, or refund. */
		source_id?: string | null;
		/** The maximum number of transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned. */
		count?: number | null;
		/** The offset into the list of transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 events will be returned. */
		offset?: number | null;
	};
	'transfer.list': {
		/** The start `created` datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		start_date?: string | null;
		/** The end `created` datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		end_date?: string | null;
		/** The maximum number of transfers to return. */
		count?: number;
		/** The number of transfers to skip before returning results. */
		offset?: number;
		/** Filter transfers to only those originated through the specified origination account. */
		origination_account_id?: string | null;
		/** Filter transfers to only those with the specified originator client. */
		originator_client_id?: string | null;
		/** Filter transfers to only those with the specified `funding_account_id`. */
		funding_account_id?: string | null;
	};
	'transfer.metrics.get': {
		/** The Plaid client ID of the transfer originator. Should only be present if `client_id` is a [Platform customer](https://plaid.com/docs/transfer/application/#originators-vs-platforms). */
		originator_client_id?: string | null;
	};
	'transfer.migrateAccount': {
		/** The user's account number. */
		account_number: string;
		/** The user's routing number. */
		routing_number: string;
		/** The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`. This field must be set for the created item to be eligible for wire transfers. */
		wire_routing_number?: string;
		/** The type of the bank account (`checking` or `savings`). */
		account_type: string;
	};
	'transfer.originator.get': {
		/** Client ID of the end customer (i.e. the originator). */
		originator_client_id: string;
	};
	'transfer.originator.list': {
		/** The maximum number of originators to return. */
		count?: number | null;
		/** The number of originators to skip before returning results. */
		offset?: number | null;
	};
	'transfer.originatorFundingAccount.create': {
		/** The Plaid client ID of the transfer originator. */
		originator_client_id: string;
		funding_account: PlaidTransferFundingAccountWithDisplayNameInput;
	};
	'transfer.platformOriginator.create': {
		originator_client_id: PlaidTransferPlatformOriginatorClientIDInput;
		tos_acceptance_metadata: PlaidTransferPlatformTOSAcceptanceMetadataInput;
		/** ISO8601 timestamp indicating the most recent time the platform collected onboarding data from the originator */
		originator_reviewed_at: string;
		/** The webhook URL to which a `PLATFORM_ONBOARDING_UPDATE` webhook should be sent. */
		webhook?: string;
	};
	'transfer.platformPerson.create': {
		originator_client_id: PlaidTransferPlatformOriginatorClientIDInput;
		name?: PlaidTransferPlatformPersonNameInput;
		/** A valid email address. Must not have leading or trailing spaces. */
		email_address?: string;
		/** A valid phone number in E.164 format. Phone number input may be validated against valid number ranges; number strings that do not match a real-world phone numbering scheme may cause the request to fail, even in the Sandbox test environment. */
		phone_number?: string;
		address?: PlaidTransferPlatformPersonAddressInput;
		id_number?: PlaidTransferPlatformPersonIDNumberInput;
		/** The date of birth of the person. Formatted as YYYY-MM-DD. */
		date_of_birth?: string;
		/** The relationship between this person and the originator they are related to. */
		relationship_to_originator?: string;
		/** The percentage of ownership this person has in the onboarding business. Only applicable to beneficial owners with 25% or more ownership. */
		ownership_percentage?: number;
		/** The title of the person at the business. Only applicable to control persons - for example, "CEO", "President", "Owner", etc. */
		title?: string;
	};
	'transfer.platformRequirement.submit': {
		/** The client ID of the originator */
		originator_client_id: string;
		/** Use the `/transfer/platform/requirement/submit` endpoint to submit a list of requirement submissions that all relate to the originator. Must contain between 1 and 50 requirement submissions. See [Requirement type schema… */
		requirement_submissions: Array<PlaidTransferPlatformRequirementSubmissionInput>;
	};
	'transfer.recurring.cancel': {
		recurring_transfer_id: PlaidRecurringTransferIDInput;
	};
	'transfer.recurring.create': {
		access_token: PlaidTransferAccessTokenInput;
		idempotency_key: PlaidTransferRecurringIdempotencyKeyInput;
		account_id: PlaidTransferAccountIDInput;
		/** Specify the account used to fund the transfer. Customers can find a list of `funding_account_id`s in the Accounts page of your Plaid Dashboard, under the "Account ID" column. If this field is left blank, it will default to the default `funding_account_id` specified during onboarding. */
		funding_account_id?: string | null;
		type: PlaidTransferTypeInput;
		network: PlaidTransferRecurringNetworkInput;
		ach_class?: PlaidACHClassInput;
		amount: PlaidTransferAmountInput;
		/** If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`. */
		user_present?: boolean | null;
		/** The currency of the transfer amount. The default value is "USD". */
		iso_currency_code?: string;
		/** The description of the recurring transfer. */
		description: string;
		/** Plaid's unique identifier for a test clock. This field may only be used when using the `sandbox` environment. If provided, the created `recurring_transfer` is associated with the `test_clock`. New originations are automatically generated when the associated `test_clock` advances. For more… */
		test_clock_id?: string | null;
		schedule: PlaidTransferRecurringScheduleInput;
		user: PlaidTransferUserInRequestInput;
		device?: PlaidTransferDeviceInput;
	};
	'transfer.recurring.get': {
		recurring_transfer_id: PlaidRecurringTransferIDInput;
	};
	'transfer.recurring.list': {
		/** The start `created` datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		start_time?: string | null;
		/** The end `created` datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`) */
		end_time?: string | null;
		/** The maximum number of recurring transfers to return. */
		count?: number;
		/** The number of recurring transfers to skip before returning results. */
		offset?: number;
		/** Filter recurring transfers to only those with the specified `funding_account_id`. */
		funding_account_id?: string | null;
	};
	'transfer.refund.cancel': {
		refund_id: PlaidTransferRefundIDInput;
	};
	'transfer.refund.create': {
		transfer_id: PlaidTransferIDForRefundInput;
		amount: PlaidTransferRefundAmountInput;
		idempotency_key: PlaidTransferRefundIdempotencyKeyInput;
	};
	'transfer.refund.get': {
		refund_id: PlaidTransferRefundIDInput;
	};
	'transfer.sweep.get': {
		/** Plaid's unique identifier for the sweep (UUID) or a shortened form consisting of the first 8 characters of the identifier (8-digit hexadecimal string). */
		sweep_id: string;
	};
	'transfer.sweep.list': {
		/** The start `created` datetime of sweeps to return (RFC 3339 format). */
		start_date?: string | null;
		/** The end `created` datetime of sweeps to return (RFC 3339 format). */
		end_date?: string | null;
		/** The maximum number of sweeps to return. */
		count?: number | null;
		/** The number of sweeps to skip before returning results. */
		offset?: number;
		/** Filter sweeps to only those with the specified amount. */
		amount?: string | null;
		status?: PlaidSweepStatusInput;
		/** Filter sweeps to only those with the specified originator client. */
		originator_client_id?: string | null;
		/** Filter sweeps to only those with the specified `funding_account_id`. */
		funding_account_id?: string | null;
		/** Filter sweeps to only those with the included `transfer_id`. */
		transfer_id?: string | null;
		trigger?: PlaidSweepTriggerInput;
	};
	'user.create': {
		/** The HTTP header used in API requests to determine which set of User APIs to invoke: the legacy CRA version or the new User API version. */
		plaidNewUserApiEnabled?: boolean;
		/** A unique ID representing the end user. Maximum of 128 characters. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. */
		client_user_id: string;
		identity?: PlaidClientUserIdentityInput;
		/** A unique ID representing a CRA reseller's end customer. Maximum of 128 characters. */
		end_customer?: string;
		consumer_report_user_identity?: PlaidConsumerReportUserIdentityInput;
		/** If your integration with the User API predates December 10, 2025, set this field to `true` to opt into the [New User APIs](https://plaid.com/docs/api/users/user-apis/). When enabled, you can use the `identity` field instead of `consumer_report_user_identity`. */
		with_upgraded_user?: boolean;
	};
	'user.get': {
		/** The HTTP header used in API requests to determine which set of User APIs to invoke: the legacy CRA version or the new User API version. */
		plaidNewUserApiEnabled?: boolean;
		user_id: PlaidNewUserIDInput;
	};
	'user.items.associate': {
		user_id: PlaidNewUserIDInput;
		/** An array of `item_id`s to be associated with the `user_id`. */
		item_ids: Array<PlaidItemIdInput>;
	};
	'user.items.get': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
	};
	'user.items.remove': {
		user_token?: PlaidUserTokenInput;
		user_id?: PlaidNewUserIDInput;
		/** An array of `item_id`s to be deleted. All Items for removal must be currently associated with the provided `user_id` or `user_token`. Otherwise, the entire operation will error and no Items will be deleted. */
		item_ids: Array<PlaidItemIdInput>;
	};
	'user.products.terminate': {
		user_id: PlaidNewUserIDInput;
		reason_code: PlaidProductsTerminateReasonCodeInput;
		/** Additional context or details about the reason for terminating user-based products. Personally identifiable information, such as an email address or phone number, should not be included in the `reason_note`. */
		reason_note?: string | null;
	};
	'user.transferLimits.get': {
		user_id: PlaidNewUserIDInput;
	};
	'user.update': {
		/** The HTTP header used in API requests to determine which set of User APIs to invoke: the legacy CRA version or the new User API version. */
		plaidNewUserApiEnabled?: boolean;
		user_id?: PlaidNewUserIDInput;
		identity?: PlaidClientUserIdentityInput;
		user_token?: PlaidUserTokenInput;
		consumer_report_user_identity?: PlaidConsumerReportUserIdentityInput;
	};
	'userAccount.session.get': {
		/** The public token generated by the end user Layer session. */
		public_token: string;
	};
	'wallet.create': {
		iso_currency_code: PlaidWalletISOCurrencyCodeInput;
	};
	'wallet.get': {
		/** The ID of the e-wallet */
		wallet_id: string;
	};
	'wallet.list': {
		iso_currency_code?: PlaidWalletISOCurrencyCodeInput;
		/** A base64 value representing the latest e-wallet that has already been requested. Set this to `next_cursor` received from the previous `/wallet/list` request. If provided, the response will only contain e-wallets created before that e-wallet. If omitted, the response will contain e-wallets… */
		cursor?: string;
		/** The number of e-wallets to fetch */
		count?: number;
	};
	'wallet.transaction.execute': {
		idempotency_key: PlaidWalletTransactionIdempotencyKeyInput;
		/** The ID of the e-wallet to debit from */
		wallet_id: string;
		counterparty: PlaidWalletTransactionCounterpartyInput;
		amount: PlaidWalletTransactionAmountInput;
		/** The `user_id` of the end user the transaction is for, as returned by [`/user/create`](https://plaid.com/docs/api/users/#usercreate). The user must have a `name` and either an email address or a phone number. Required for new integrations. */
		user_id?: string;
		/** A reference for the transaction. This must be a string of 6 to 18 characters containing only letters, numbers, and spaces. Ensure that the `reference` field is unique for each transaction. */
		reference: string;
		originating_fund_source?: PlaidOriginatingFundSourceInput;
	};
	'wallet.transaction.get': {
		/** The ID of the transaction to fetch */
		transaction_id: string;
	};
	'wallet.transaction.list': {
		/** The ID of the e-wallet to fetch transactions from */
		wallet_id: string;
		/** A value representing the latest transaction to be included in the response. Set this from `next_cursor` received in the previous `/wallet/transaction/list` request. If provided, the response will only contain that transaction and transactions created before it. If omitted, the response will… */
		cursor?: string;
		/** The number of transactions to fetch */
		count?: number;
		options?: PlaidWalletTransactionListRequestOptionsInput;
	};
	'watchlistScreening.entity.create': {
		search_terms: PlaidEntityWatchlistSearchTermsInput;
		client_user_id?: PlaidClientUserIDInput;
	};
	'watchlistScreening.entity.get': {
		entity_watchlist_screening_id: PlaidEntityWatchlistScreeningIDInput;
	};
	'watchlistScreening.entity.list': {
		entity_watchlist_program_id: PlaidEntityWatchlistProgramIDInput;
		client_user_id?: PlaidClientUserIDInput;
		status?: PlaidWatchlistScreeningStatusInput;
		assignee?: PlaidDashboardUserIDInput;
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.entity.update': {
		entity_watchlist_screening_id: PlaidEntityWatchlistScreeningIDInput;
		search_terms?: PlaidUpdateEntityScreeningRequestSearchTermsInput;
		assignee?: PlaidDashboardUserIDInput;
		status?: PlaidWatchlistScreeningStatusInput;
		client_user_id?: PlaidClientUserIDInput;
		reset_fields?: PlaidWatchlistScreeningEntityUpdateRequestResettableFieldListInput;
	};
	'watchlistScreening.entityHistory.list': {
		entity_watchlist_screening_id: PlaidEntityWatchlistScreeningIDInput;
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.entityHit.list': {
		entity_watchlist_screening_id: PlaidEntityWatchlistScreeningIDInput;
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.entityProgram.get': {
		entity_watchlist_program_id: PlaidEntityWatchlistProgramIDInput;
	};
	'watchlistScreening.entityProgram.list': {
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.entityReview.create': {
		/** Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once confirmed. In most cases, confirmed hits indicate that the customer should be rejected. */
		confirmed_hits: Array<PlaidEntityWatchlistScreeningHitIDInput>;
		/** Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed. */
		dismissed_hits: Array<PlaidEntityWatchlistScreeningHitIDInput>;
		comment?: PlaidReviewCommentInput;
		entity_watchlist_screening_id: PlaidEntityWatchlistScreeningIDInput;
	};
	'watchlistScreening.entityReview.list': {
		entity_watchlist_screening_id: PlaidEntityWatchlistScreeningIDInput;
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.individual.create': {
		search_terms: PlaidWatchlistScreeningRequestSearchTermsInput;
		client_user_id?: PlaidClientUserIDInput;
	};
	'watchlistScreening.individual.get': {
		watchlist_screening_id: PlaidWatchlistScreeningIndividualIDInput;
	};
	'watchlistScreening.individual.list': {
		watchlist_program_id: PlaidWatchlistProgramIDInput;
		client_user_id?: PlaidClientUserIDInput;
		status?: PlaidWatchlistScreeningStatusInput;
		assignee?: PlaidDashboardUserIDInput;
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.individual.update': {
		watchlist_screening_id: PlaidWatchlistScreeningIndividualIDInput;
		search_terms?: PlaidUpdateIndividualScreeningRequestSearchTermsInput;
		assignee?: PlaidDashboardUserIDInput;
		status?: PlaidWatchlistScreeningStatusInput;
		client_user_id?: PlaidClientUserIDInput;
		reset_fields?: PlaidWatchlistScreeningIndividualUpdateRequestResettableFieldListInput;
	};
	'watchlistScreening.individualHistory.list': {
		watchlist_screening_id: PlaidWatchlistScreeningIndividualIDInput;
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.individualHit.list': {
		watchlist_screening_id: PlaidWatchlistScreeningIndividualIDInput;
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.individualProgram.get': {
		watchlist_program_id: PlaidWatchlistProgramIDInput;
	};
	'watchlistScreening.individualProgram.list': {
		cursor?: PlaidCursorInput;
	};
	'watchlistScreening.individualReview.create': {
		/** Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once confirmed. In most cases, confirmed hits indicate that the customer should be rejected. */
		confirmed_hits: Array<PlaidWatchlistScreeningHitIDInput>;
		/** Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed. */
		dismissed_hits: Array<PlaidWatchlistScreeningHitIDInput>;
		comment?: PlaidReviewCommentInput;
		watchlist_screening_id: PlaidWatchlistScreeningIndividualIDInput;
	};
	'watchlistScreening.individualReview.list': {
		watchlist_screening_id: PlaidWatchlistScreeningIndividualIDInput;
		cursor?: PlaidCursorInput;
	};
	'webhookVerificationKey.get': {
		/** The key ID ( `kid` ) from the JWT header. */
		key_id: string;
	};
};

export type PlaidOperationOutputs = {
	'accounts.balance.get': PlaidAccountsGetResponse;
	'accounts.get': PlaidAccountsGetResponse;
	'assetReport.auditCopy.create': PlaidAssetReportAuditCopyCreateResponse;
	'assetReport.auditCopy.remove': PlaidAssetReportAuditCopyRemoveResponse;
	'assetReport.create': PlaidAssetReportCreateResponse;
	'assetReport.filter': PlaidAssetReportFilterResponse;
	'assetReport.get': PlaidAssetReportGetResponse;
	'assetReport.pdf.get': FileOutput;
	'assetReport.refresh': PlaidAssetReportRefreshResponse;
	'assetReport.remove': PlaidAssetReportRemoveResponse;
	'auth.get': PlaidAuthGetResponse;
	'auth.verify': PlaidAuthVerifyResponse;
	'bankTransfer.event.list': PlaidBankTransferEventListResponse;
	'bankTransfer.event.sync': PlaidBankTransferEventSyncResponse;
	'beta.webhookEvents.list': PlaidBetaWebhookEventsListResponse;
	'consent.events.get': PlaidConsentEventsGetResponse;
	'cra.checkReport.create': PlaidCraCheckReportCreateResponse;
	'cra.checkReportBaseReport.get': PlaidCraCheckReportBaseReportGetResponse;
	'cra.checkReportIncomeInsights.get': PlaidCraCheckReportIncomeInsightsGetResponse;
	'cra.report.create': PlaidCraReportCreateResponse;
	'cra.report.get': PlaidCraReportGetResponse;
	'cra.servicingSubscription.create': PlaidCraServicingSubscriptionCreateResponse;
	'cra.servicingSubscription.delete': PlaidCraServicingSubscriptionDeleteResponse;
	'cra.servicingSubscription.get': PlaidCraServicingSubscriptionGetResponse;
	'cra.servicingSubscription.list': PlaidCraServicingSubscriptionListResponse;
	'cra.servicingSubscription.update': PlaidCraServicingSubscriptionUpdateResponse;
	'credit.bankIncome.get': PlaidCreditBankIncomeGetResponse;
	'credit.bankIncomePdf.get': FileOutput;
	'credit.bankStatementsUploads.get': PlaidCreditBankStatementsUploadsGetResponse;
	'credit.employment.get': PlaidCreditEmploymentGetResponse;
	'credit.payrollIncome.get': PlaidCreditPayrollIncomeGetResponse;
	'credit.payrollIncome.refresh': PlaidCreditPayrollIncomeRefreshResponse;
	'credit.payrollIncomeParsingConfig.update': PlaidCreditPayrollIncomeParsingConfigUpdateResponse;
	'credit.payrollIncomeRiskSignals.get': PlaidCreditPayrollIncomeRiskSignalsGetResponse;
	'credit.relay.create': PlaidCreditRelayCreateResponse;
	'credit.relay.get': PlaidAssetReportGetResponse;
	'credit.relay.refresh': PlaidCreditRelayRefreshResponse;
	'credit.relay.remove': PlaidCreditRelayRemoveResponse;
	'credit.sessions.get': PlaidCreditSessionsGetResponse;
	'dashboardUser.get': PlaidDashboardUserGetResponse;
	'dashboardUser.list': PlaidDashboardUserListResponse;
	'identity.documentsUploads.get': PlaidIdentityDocumentsUploadsGetResponse;
	'identity.get': PlaidIdentityGetResponse;
	'identity.listMatches': PlaidIdentityMatchListResponse;
	'identity.match': PlaidIdentityMatchResponse;
	'identityVerification.create': PlaidIdentityVerificationCreateResponse;
	'identityVerification.get': PlaidIdentityVerificationGetResponse;
	'identityVerification.list': PlaidIdentityVerificationListResponse;
	'identityVerification.retry': PlaidIdentityVerificationRetryResponse;
	'institutions.getById': PlaidInstitutionsGetByIdResponse;
	'institutions.list': PlaidInstitutionsGetResponse;
	'institutions.search': PlaidInstitutionsSearchResponse;
	'investments.auth.get': PlaidInvestmentsAuthGetResponse;
	'investments.holdings.get': PlaidInvestmentsHoldingsGetResponse;
	'investments.refresh': PlaidInvestmentsRefreshResponse;
	'investments.transactions.get': PlaidInvestmentsTransactionsGetResponse;
	'item.accessToken.invalidate': PlaidItemAccessTokenInvalidateResponse;
	'item.get': PlaidItemGetResponse;
	'item.publicToken.exchange': PlaidItemPublicTokenExchangeResponse;
	'item.remove': PlaidItemRemoveResponse;
	'item.webhook.update': PlaidItemWebhookUpdateResponse;
	'liabilities.get': PlaidLiabilitiesGetResponse;
	'link.token.create': PlaidLinkTokenCreateResponse;
	'link.token.get': PlaidLinkTokenGetResponse;
	'oauth.introspect': PlaidOAuthIntrospectResponse;
	'oauth.revoke': PlaidOAuthRevokeResponse;
	'oauth.token': PlaidOAuthTokenResponse;
	'paymentInitiation.consent.create': PlaidPaymentInitiationConsentCreateResponse;
	'paymentInitiation.consent.get': PlaidPaymentInitiationConsentGetResponse;
	'paymentInitiation.consent.revoke': PlaidPaymentInitiationConsentRevokeResponse;
	'paymentInitiation.consentPayment.execute': PlaidPaymentInitiationConsentPaymentExecuteResponse;
	'paymentInitiation.payment.create': PlaidPaymentInitiationPaymentCreateResponse;
	'paymentInitiation.payment.get': PlaidPaymentInitiationPaymentGetResponse;
	'paymentInitiation.payment.list': PlaidPaymentInitiationPaymentListResponse;
	'paymentInitiation.payment.reverse': PlaidPaymentInitiationPaymentReverseResponse;
	'paymentInitiation.recipient.create': PlaidPaymentInitiationRecipientCreateResponse;
	'paymentInitiation.recipient.get': PlaidPaymentInitiationRecipientGetResponse;
	'paymentInitiation.recipient.list': PlaidPaymentInitiationRecipientListResponse;
	'processor.stripeBankAccountToken.create': PlaidProcessorStripeBankAccountTokenCreateResponse;
	'processor.token.create': PlaidProcessorTokenCreateResponse;
	'processor.tokenPermissions.get': PlaidProcessorTokenPermissionsGetResponse;
	'processor.tokenPermissions.set': PlaidProcessorTokenPermissionsSetResponse;
	'processor.tokenWebhook.update': PlaidProcessorTokenWebhookUpdateResponse;
	'sandbox.craCashflowUpdates.update': PlaidSandboxCraCashflowUpdatesUpdateResponse;
	'sandbox.craServicing.simulate': PlaidSandboxCraServicingSimulateResponse;
	'sandbox.income.fireWebhook': PlaidSandboxIncomeFireWebhookResponse;
	'sandbox.item.fireWebhook': PlaidSandboxItemFireWebhookResponse;
	'sandbox.item.resetLogin': PlaidSandboxItemResetLoginResponse;
	'sandbox.item.setVerificationStatus': PlaidSandboxItemSetVerificationStatusResponse;
	'sandbox.payment.simulate': PlaidSandboxPaymentSimulateResponse;
	'sandbox.processorToken.create': PlaidSandboxProcessorTokenCreateResponse;
	'sandbox.publicToken.create': PlaidSandboxPublicTokenCreateResponse;
	'sandbox.transactions.create': PlaidSandboxTransactionsCreateResponse;
	'sandbox.transfer.fireWebhook': PlaidSandboxTransferFireWebhookResponse;
	'sandbox.transfer.simulate': PlaidSandboxTransferSimulateResponse;
	'sandbox.transferLedger.simulateAvailable': PlaidSandboxTransferLedgerSimulateAvailableResponse;
	'sandbox.transferLedgerDeposit.simulate': PlaidSandboxTransferLedgerDepositSimulateResponse;
	'sandbox.transferLedgerWithdraw.simulate': PlaidSandboxTransferLedgerWithdrawSimulateResponse;
	'sandbox.transferRefund.simulate': PlaidSandboxTransferRefundSimulateResponse;
	'sandbox.transferTestClock.advance': PlaidSandboxTransferTestClockAdvanceResponse;
	'sandbox.transferTestClock.create': PlaidSandboxTransferTestClockCreateResponse;
	'sandbox.transferTestClock.get': PlaidSandboxTransferTestClockGetResponse;
	'sandbox.transferTestClock.list': PlaidSandboxTransferTestClockListResponse;
	'sandbox.user.fireWebhook': PlaidSandboxUserFireWebhookResponse;
	'sandbox.user.resetLogin': PlaidSandboxUserResetLoginResponse;
	'session.token.create': PlaidSessionTokenCreateResponse;
	'signal.decision.report': PlaidSignalDecisionReportResponse;
	'signal.evaluate': PlaidSignalEvaluateResponse;
	'signal.prepare': PlaidSignalPrepareResponse;
	'signal.return.report': PlaidSignalReturnReportResponse;
	'statements.download': FileOutput;
	'statements.list': PlaidStatementsListResponse;
	'statements.refresh': PlaidStatementsRefreshResponse;
	'transactions.enrich': PlaidTransactionsEnrichResponse;
	'transactions.get': PlaidTransactionsGetResponse;
	'transactions.recurring.get': PlaidTransactionsRecurringGetResponse;
	'transactions.refresh': PlaidTransactionsRefreshResponse;
	'transactions.sync': PlaidTransactionsSyncResponse;
	'transfer.authorization.cancel': PlaidTransferAuthorizationCancelResponse;
	'transfer.authorization.create': PlaidTransferAuthorizationCreateResponse;
	'transfer.cancel': PlaidTransferCancelResponse;
	'transfer.capabilities.get': PlaidTransferCapabilitiesGetResponse;
	'transfer.configuration.get': PlaidTransferConfigurationGetResponse;
	'transfer.create': PlaidTransferCreateResponse;
	'transfer.event.list': PlaidTransferEventListResponse;
	'transfer.event.sync': PlaidTransferEventSyncResponse;
	'transfer.get': PlaidTransferGetResponse;
	'transfer.intent.create': PlaidTransferIntentCreateResponse;
	'transfer.intent.get': PlaidTransferIntentGetResponse;
	'transfer.ledger.deposit': PlaidTransferLedgerDepositResponse;
	'transfer.ledger.distribute': PlaidTransferLedgerDistributeResponse;
	'transfer.ledger.get': PlaidTransferLedgerGetResponse;
	'transfer.ledger.withdraw': PlaidTransferLedgerWithdrawResponse;
	'transfer.ledgerEvent.list': PlaidTransferLedgerEventListResponse;
	'transfer.list': PlaidTransferListResponse;
	'transfer.metrics.get': PlaidTransferMetricsGetResponse;
	'transfer.migrateAccount': PlaidTransferMigrateAccountResponse;
	'transfer.originator.get': PlaidTransferOriginatorGetResponse;
	'transfer.originator.list': PlaidTransferOriginatorListResponse;
	'transfer.originatorFundingAccount.create': PlaidTransferOriginatorFundingAccountCreateResponse;
	'transfer.platformOriginator.create': PlaidTransferPlatformOriginatorCreateResponse;
	'transfer.platformPerson.create': PlaidTransferPlatformPersonCreateResponse;
	'transfer.platformRequirement.submit': PlaidTransferPlatformRequirementSubmitResponse;
	'transfer.recurring.cancel': PlaidTransferRecurringCancelResponse;
	'transfer.recurring.create': PlaidTransferRecurringCreateResponse;
	'transfer.recurring.get': PlaidTransferRecurringGetResponse;
	'transfer.recurring.list': PlaidTransferRecurringListResponse;
	'transfer.refund.cancel': PlaidTransferRefundCancelResponse;
	'transfer.refund.create': PlaidTransferRefundCreateResponse;
	'transfer.refund.get': PlaidTransferRefundGetResponse;
	'transfer.sweep.get': PlaidTransferSweepGetResponse;
	'transfer.sweep.list': PlaidTransferSweepListResponse;
	'user.create': PlaidUserCreateResponse;
	'user.get': PlaidUserGetResponse;
	'user.items.associate': PlaidUserItemsAssociateResponse;
	'user.items.get': PlaidUserItemsGetResponse;
	'user.items.remove': PlaidUserItemsRemoveResponse;
	'user.products.terminate': PlaidUserProductsTerminateResponse;
	'user.transferLimits.get': PlaidUserTransferLimitsGetResponse;
	'user.update': PlaidUserUpdateResponse;
	'userAccount.session.get': PlaidUserAccountSessionGetResponse;
	'wallet.create': PlaidWalletCreateResponse;
	'wallet.get': PlaidWalletGetResponse;
	'wallet.list': PlaidWalletListResponse;
	'wallet.transaction.execute': PlaidWalletTransactionExecuteResponse;
	'wallet.transaction.get': PlaidWalletTransactionGetResponse;
	'wallet.transaction.list': PlaidWalletTransactionListResponse;
	'watchlistScreening.entity.create': PlaidWatchlistScreeningEntityCreateResponse;
	'watchlistScreening.entity.get': PlaidWatchlistScreeningEntityGetResponse;
	'watchlistScreening.entity.list': PlaidWatchlistScreeningEntityListResponse;
	'watchlistScreening.entity.update': PlaidWatchlistScreeningEntityUpdateResponse;
	'watchlistScreening.entityHistory.list': PlaidWatchlistScreeningEntityHistoryListResponse;
	'watchlistScreening.entityHit.list': PlaidWatchlistScreeningEntityHitListResponse;
	'watchlistScreening.entityProgram.get': PlaidWatchlistScreeningEntityProgramGetResponse;
	'watchlistScreening.entityProgram.list': PlaidWatchlistScreeningEntityProgramListResponse;
	'watchlistScreening.entityReview.create': PlaidWatchlistScreeningEntityReviewCreateResponse;
	'watchlistScreening.entityReview.list': PlaidWatchlistScreeningEntityReviewListResponse;
	'watchlistScreening.individual.create': PlaidWatchlistScreeningIndividualCreateResponse;
	'watchlistScreening.individual.get': PlaidWatchlistScreeningIndividualGetResponse;
	'watchlistScreening.individual.list': PlaidWatchlistScreeningIndividualListResponse;
	'watchlistScreening.individual.update': PlaidWatchlistScreeningIndividualUpdateResponse;
	'watchlistScreening.individualHistory.list': PlaidWatchlistScreeningIndividualHistoryListResponse;
	'watchlistScreening.individualHit.list': PlaidWatchlistScreeningIndividualHitListResponse;
	'watchlistScreening.individualProgram.get': PlaidWatchlistScreeningIndividualProgramGetResponse;
	'watchlistScreening.individualProgram.list': PlaidWatchlistScreeningIndividualProgramListResponse;
	'watchlistScreening.individualReview.create': PlaidWatchlistScreeningIndividualReviewCreateResponse;
	'watchlistScreening.individualReview.list': PlaidWatchlistScreeningIndividualReviewListResponse;
	'webhookVerificationKey.get': PlaidWebhookVerificationKeyGetResponse;
};
