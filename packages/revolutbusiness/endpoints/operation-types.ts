// Generated from RevolutBusiness's OpenAPI spec (https://github.com/revolut-engineering/revolut-openapi/blob/9fb83022958568a3dc7498e13f5e153e3b7060ff/json/business.json,
// fetched 2026-12-11); revolutbusiness-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type RevolutBusinessJsonValue =
	| null
	| boolean
	| number
	| string
	| RevolutBusinessJsonValue[]
	| { [key: string]: RevolutBusinessJsonValue | undefined };

export const REVOLUTBUSINESS_OPERATION_IDS = [
	'accountNames.validate',
	'accountingCategories.create',
	'accountingCategories.delete',
	'accountingCategories.get',
	'accountingCategories.list',
	'accountingCategories.update',
	'accounts.get',
	'accounts.list',
	'analytics.searchCashflow',
	'analytics.searchIncome',
	'analytics.searchIncomeBreakdown',
	'analytics.searchSpending',
	'analytics.searchSpendingBreakdown',
	'analytics.searchTotalWealth',
	'analytics.searchTotalWealthBreakdown',
	'cardInvitations.cancel',
	'cardInvitations.create',
	'cardInvitations.get',
	'cardInvitations.list',
	'cardInvitations.update',
	'cards.create',
	'cards.delete',
	'cards.freeze',
	'cards.get',
	'cards.list',
	'cards.lock',
	'cards.replaceContacts',
	'cards.replaceReferences',
	'cards.unfreeze',
	'cards.unlock',
	'cards.update',
	'counterparties.create',
	'counterparties.delete',
	'counterparties.get',
	'counterparties.getRequirements',
	'counterparties.list',
	'counterparties.listCountries',
	'counterparties.updatePaymentMethod',
	'departments.create',
	'departments.delete',
	'departments.get',
	'departments.list',
	'departments.update',
	'exchange.convert',
	'exchange.getRate',
	'exchange.listReasons',
	'expenses.get',
	'expenses.list',
	'labelGroups.create',
	'labelGroups.delete',
	'labelGroups.get',
	'labelGroups.list',
	'labelGroups.update',
	'labels.create',
	'labels.delete',
	'labels.list',
	'labels.update',
	'paymentDrafts.addPayment',
	'paymentDrafts.create',
	'paymentDrafts.delete',
	'paymentDrafts.deletePayment',
	'paymentDrafts.get',
	'paymentDrafts.list',
	'paymentDrafts.update',
	'paymentDrafts.updatePayment',
	'payments.create',
	'payments.getQuote',
	'payments.getRequirements',
	'payoutLinks.cancel',
	'payoutLinks.create',
	'payoutLinks.get',
	'payoutLinks.list',
	'roles.list',
	'sandbox.topUp',
	'sandbox.updateTransfer',
	'suppliers.archive',
	'suppliers.create',
	'suppliers.get',
	'suppliers.getConfiguration',
	'suppliers.list',
	'suppliers.replaceRecipients',
	'suppliers.search',
	'suppliers.update',
	'taxRates.create',
	'taxRates.delete',
	'taxRates.get',
	'taxRates.list',
	'taxRates.update',
	'teamMembers.assignDepartment',
	'teamMembers.assignManager',
	'teamMembers.delete',
	'teamMembers.get',
	'teamMembers.invite',
	'teamMembers.list',
	'teamMembers.suspend',
	'teamMembers.unassignDepartment',
	'teamMembers.unassignManager',
	'teamMembers.unsuspend',
	'teamMembers.updateRole',
	'transactions.get',
	'transactions.list',
	'transfers.create',
	'transfers.listReasons',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.listFailedEvents',
	'webhooks.rotateSecret',
	'webhooks.update',
] as const;

export type RevolutBusinessOperationId =
	(typeof REVOLUTBUSINESS_OPERATION_IDS)[number];

/** Restricts the analytics to transactions on the given accounts. If not provided, the analytics cover all accounts of the business. */
export type RevolutBusinessAnalyticsAccountIdsInput = Array<string>;

/** The length of the interval that each returned data point covers, for example `month` returns one data point per month in the requested period. */
export type RevolutBusinessAnalyticsAggregationCycleInput =
	| 'day'
	| 'week'
	| 'month'
	| 'quarter'
	| 'year';

/** Restricts the analytics to transactions made with the given brands. A brand groups multiple merchants. For example, `Amazon UK` and `Amazon PL` are merchants, and `Amazon` is their brand. */
export type RevolutBusinessAnalyticsBrandIdsInput = Array<string>;

/** Filters for the cashflow report. */
export type RevolutBusinessAnalyticsCashflowFilterInput = {
	account_id?: RevolutBusinessAnalyticsAccountIdsInput;
};

/** Restricts the analytics to transactions in the given currencies. */
export type RevolutBusinessAnalyticsCurrenciesInput =
	Array<RevolutBusinessAnalyticsCurrencyInput>;

/** The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`. */
export type RevolutBusinessAnalyticsCurrencyInput = string;

/** Filters for the income report. */
export type RevolutBusinessAnalyticsIncomeFilterInput = {
	account_id?: RevolutBusinessAnalyticsAccountIdsInput;
	currency?: RevolutBusinessAnalyticsCurrenciesInput;
	transaction_type?: RevolutBusinessAnalyticsTransactionTypesInput;
};

/** Restricts the analytics to transactions with merchants in the given categories. */
export type RevolutBusinessAnalyticsMerchantCategoriesInput = Array<string>;

/** Restricts the analytics to transactions with merchants in the given countries. */
export type RevolutBusinessAnalyticsMerchantCountriesInput = Array<string>;

/** Restricts the analytics to transactions made with the given merchants. */
export type RevolutBusinessAnalyticsMerchantIdsInput = Array<string>;

/** An opaque cursor taken from `next_page_token` in a previous response. Omit it to retrieve the first page. */
export type RevolutBusinessAnalyticsPageTokenInput = string;

/** The end date of the reporting period (exclusive). Interpreted in the business's timezone. Must be 1-365 days after `from`. Cannot be in the future. For example, to cover all of January 2025, set the dates as follows: `from` -> `2025-01-01`, `to` -> `2025-02-01`. */
export type RevolutBusinessAnalyticsReportingPeriodEndInput = string;

/** The start date of the reporting period (inclusive). Interpreted in the business's timezone. Cannot be in the future. */
export type RevolutBusinessAnalyticsReportingPeriodStartInput = string;

/** Restricts the analytics to transactions made under the given spend programs. */
export type RevolutBusinessAnalyticsSpendProgramIdsInput = Array<string>;

/** Filters for the spending report. */
export type RevolutBusinessAnalyticsSpendingFilterInput = {
	account_id?: RevolutBusinessAnalyticsAccountIdsInput;
	merchant_id?: RevolutBusinessAnalyticsMerchantIdsInput;
	brand_id?: RevolutBusinessAnalyticsBrandIdsInput;
	spend_program_id?: RevolutBusinessAnalyticsSpendProgramIdsInput;
	team_member_id?: RevolutBusinessAnalyticsTeamMemberIdsInput;
	currency?: RevolutBusinessAnalyticsCurrenciesInput;
	merchant_category?: RevolutBusinessAnalyticsMerchantCategoriesInput;
	merchant_country?: RevolutBusinessAnalyticsMerchantCountriesInput;
	transaction_type?: RevolutBusinessAnalyticsTransactionTypesInput;
};

/** Restricts the analytics to transactions made by the given team members. */
export type RevolutBusinessAnalyticsTeamMemberIdsInput = Array<string>;

/** Filters for the total wealth report. */
export type RevolutBusinessAnalyticsTotalWealthFilterInput = {
	/** Restricts the report to the given asset type. | Value | Description | | --- | --- | | **`cash`** | Funds in the business's cash accounts. | | **`savings_deposits`** | Funds in savings accounts and deposits. | | **`savings_mmf`** | Funds in savings money market funds. | | **`merchant`** | Funds… */
	asset_type?:
		| 'cash'
		| 'savings_deposits'
		| 'savings_mmf'
		| 'merchant'
		| 'crypto';
};

/** The transaction type. For example: | Transaction direction | Example values | | --------------------- | -------------- | | Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` | | Money out | `atm`, `fee`, `physical_card`, `rev_payment`,… */
export type RevolutBusinessAnalyticsTransactionTypeInput = string;

/** Restricts the analytics to transactions of the given types. */
export type RevolutBusinessAnalyticsTransactionTypesInput =
	Array<RevolutBusinessAnalyticsTransactionTypeInput>;

/** The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code. */
export type RevolutBusinessBankCountryCodeInput = string;

/** The address of the counterparty. */
export type RevolutBusinessBeneficiaryAddressInput = {
	/** Street line 1 information. */
	street_line1?: string;
	/** Street line 2 information. */
	street_line2?: string;
	/** The name of the region (state or province), for example, Ontario for Canada. */
	region?: string;
	/** The name of the city. */
	city?: string;
	/** The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code. */
	country: string;
	/** The postcode of the counterparty address. */
	postcode: string;
};

export type RevolutBusinessBusinessMerchantCategoryInput =
	| 'health'
	| 'general'
	| 'services'
	| 'airlines'
	| 'transport'
	| 'accommodation'
	| 'utilities'
	| 'shopping'
	| 'financial'
	| 'furniture'
	| 'hardware'
	| 'groceries'
	| 'fuel'
	| 'entertainment'
	| 'software'
	| 'restaurants'
	| 'advertising'
	| 'cash'
	| 'education'
	| 'government';

/** One of the card's contacts. */
export type RevolutBusinessCardContactInput = string;

/** The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards). */
export type RevolutBusinessCardContactsInput =
	Array<RevolutBusinessCardContactInput>;

/** The current state of the card invitation: | Value | Description | | --- | --- | | **`created`** | Invitation has been created but not yet claimed. | | **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. | | **`failed`** | Invitation claim attempt… */
export type RevolutBusinessCardInvitationStateInput =
	| 'created'
	| 'expired'
	| 'failed'
	| 'redeemed';

/** Reference for the card. One of the name-value pairs assigned to the card for tracking. :::info Each time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track… */
export type RevolutBusinessCardReferenceInput = {
	/** The name of the card reference. Must be unique. */
	name: string;
	/** The value for this reference. */
	value: string;
};

/** References for the card. Up to 5 name-value pairs assigned to the card for tracking. :::info Each time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track… */
export type RevolutBusinessCardReferencesInput =
	Array<RevolutBusinessCardReferenceInput>;

/** The party to which any transaction fees are charged if the resulting transaction route has associated fees: | Value | Description | | --- | --- | | **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by… */
export type RevolutBusinessChargeBearerInput =
	| 'shared'
	| 'debtor'
	| 'prefer_debtor';

export type RevolutBusinessCreateLabelRequestInput = {
	/** The name for the new label. */
	name: string;
};

/** [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. */
export type RevolutBusinessCurrencyInput = string;

/** An [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. */
export type RevolutBusinessCurrencyItemInput = string;

/** The details of the currency to exchange from. */
export type RevolutBusinessExchangePartFromInput = {
	/** The ID of the account to sell currency from. */
	account_id: string;
	currency: RevolutBusinessCurrencyInput;
	/** The amount of currency. Specify **only** if you want to sell currency. */
	amount?: number;
};

/** The details of the currency to exchange to. */
export type RevolutBusinessExchangePartToInput = {
	/** The ID of the account to receive exchanged currency into. */
	account_id: string;
	currency: RevolutBusinessCurrencyInput;
	/** The amount of currency. Specify **only** if you want to buy currency. */
	amount?: number;
};

/** The reason code for the exchange. Depending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. You can check available reason codes with the [`GET /exchange-reasons`… */
export type RevolutBusinessExchangeReasonCodeInput = string;

/** The name of the counterparty, provided when the counterparty is an **individual** (personal account type) and is **not** being added via Revtag. If specified, `company_name` and `name` must be empty. */
export type RevolutBusinessIndividualNameInput = {
	/** The first name of the individual counterparty. */
	first_name?: string;
	/** The last name of the individual counterparty. */
	last_name?: string;
};

/** The page size, that is, the maximum number of items to return per page. */
export type RevolutBusinessLimitInput = number;

/** The type of control to apply. */
export type RevolutBusinessMccControlTypeInput = 'allow';

/** The MCC controls for card spending. They restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs). :::tip MCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services… */
export type RevolutBusinessMccControlsSchemaInput = {
	control_type: RevolutBusinessMccControlTypeInput;
	mccs: RevolutBusinessMccsInput;
};

/** The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies. */
export type RevolutBusinessMccsInput = Array<string>;

/** The merchant-level controls for card spending. */
export type RevolutBusinessMerchantControlsSchemaInput = {
	/** The type of control to apply. Possible values: | Value | Description | | --- | --- | | **`allow`** | Permits only the specified merchants. | | **`block`** | Blocks the specified merchants. | */
	control_type: 'block' | 'allow';
	/** The list of IDs of merchants to which the control applies. :::tip To find merchant IDs, check transaction details (→ `merchant.id`). You can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all… */
	merchant_ids: Array<string>;
};

/** The MCC controls for card spending. Set to `null` to remove MCC controls. They restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs). :::tip MCCs are 4-digit codes used by payment card networks to classify… */
export type RevolutBusinessNullableMccControlsSchemaInput = {
	control_type: RevolutBusinessMccControlTypeInput;
	mccs: RevolutBusinessMccsInput;
} | null;

/** An opaque cursor of up to 4096 characters, taken from `next_page_token` in a previous response. Used for pagination when the total number of results exceeds the maximum number per page. To get the next page of results, make a new request and set `page_token` to the `next_page_token` value… */
export type RevolutBusinessPageTokenInput = string;

/** The details of the transfer recipient. If the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money. */
export type RevolutBusinessPaymentReceiverInput = {
	/** The ID of the receiving counterparty. */
	counterparty_id: string;
	/** The ID of the receiving counterparty's account. Used for bank transfers. If the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money. */
	account_id?: string;
	/** The ID of the receiving counterparty's card. Used for card transfers. If the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money. */
	card_id?: string;
};

/** The details of the draft payment. */
export type RevolutBusinessPaymentRequestInput = {
	/** The ID of the account to pay from. :::note You can specify only one account ID for multiple payments in the same payment draft. ::: */
	account_id: string;
	receiver: RevolutBusinessPaymentReceiverInput;
	/** The amount of the payment. */
	amount: number;
	currency: RevolutBusinessCurrencyInput;
	/** The reference for the payment. A piece of text or number you provide to help identify what the payment relates to. It can be used, for example, for reconciliation or tracking purposes. You might include an invoice number, account or transaction ID, or any other reference meaningful to you. */
	reference: string;
	/** The party that should bear the transaction fees related to the selected transaction route if applied. Possible options are: | Value | Description | | --- | --- | | **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the… */
	charge_bearer?: 'shared' | 'debtor';
	transfer_reason_code?: RevolutBusinessTransferReasonCodeInput;
};

/** The ID of the sender's account. */
export type RevolutBusinessPayoutLinkAccountIdInput = string;

/** The amount of money to be transferred. :::note The amount must be between £1 and £2,500, or equivalent in the selected currency. ::: */
export type RevolutBusinessPayoutLinkAmountInput = number;

/** The name of the counterparty provided by the sender. */
export type RevolutBusinessPayoutLinkCounterpartyNameInput = string;

/** The period after which the payout link expires if not claimed before, provided in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601). The default and maximum value is 7 days from the link creation. Minimum: `P1D` Maximum: `P7D` */
export type RevolutBusinessPayoutLinkExpiryPeriodInput = string;

/** The list of payout methods that the recipient can use to claim the payout. */
export type RevolutBusinessPayoutLinkPayoutMethodsInput =
	Array<RevolutBusinessPayoutMethodInput>;

/** The ID of the request, provided by the sender. */
export type RevolutBusinessPayoutLinkRequestIdInput = string;

/** The state that the payout link is in. Possible states are: | Value | Description | | --- | --- | | **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation).… */
export type RevolutBusinessPayoutLinkStateInput =
	| 'created'
	| 'failed'
	| 'awaiting'
	| 'active'
	| 'expired'
	| 'cancelled'
	| 'processing'
	| 'processed';

/** The payout method that the recipient can use to claim the payout. | Value | Description | | --- | --- | | **`revolut`** | Revolut peer-to-peer (P2P) transfer | | **`bank_account`** | External bank transfer | | **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in… */
export type RevolutBusinessPayoutMethodInput =
	| 'revolut'
	| 'bank_account'
	| 'card';

/** The limit for transactions within a given period. */
export type RevolutBusinessSpendingLimitPeriodicInput = {
	/** The value of the spending limit. */
	amount: number;
	currency: RevolutBusinessTransactionLimitCurrencyInput;
};

/** The limit for a single transaction. */
export type RevolutBusinessSpendingLimitSingleTransactionInput = {
	/** The value of the spending limit. */
	amount: number;
	currency: RevolutBusinessTransactionLimitCurrencyInput;
};

export type RevolutBusinessSpendingLimitsSchemaInput = {
	/** The limit for a single transaction. */
	single?: RevolutBusinessSpendingLimitSingleTransactionInput;
	/** The daily limit for transactions. */
	day?: RevolutBusinessSpendingLimitPeriodicInput;
	/** The weekly limit for transactions. */
	week?: RevolutBusinessSpendingLimitPeriodicInput;
	/** The monthly limit for transactions. */
	month?: RevolutBusinessSpendingLimitPeriodicInput;
	/** The quarterly limit for transactions. */
	quarter?: RevolutBusinessSpendingLimitPeriodicInput;
	/** The yearly limit for transactions. */
	year?: RevolutBusinessSpendingLimitPeriodicInput;
	/** The all-time limit for transactions. */
	all_time?: RevolutBusinessSpendingLimitPeriodicInput;
};

type RevolutBusinessSpendingLimitsUpdateInput = {
	[Field in keyof RevolutBusinessSpendingLimitsSchemaInput]?:
		| RevolutBusinessSpendingLimitsSchemaInput[Field]
		| null;
};

type RevolutBusinessSpendingPeriodUpdateInput = {
	[Field in keyof RevolutBusinessSpendingPeriodSchemaInput]?:
		| RevolutBusinessSpendingPeriodSchemaInput[Field]
		| null;
};

export type RevolutBusinessSpendingPeriodSchemaInput = {
	/** The start date (inclusive) of the spending period, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DD`). Uses the [timezone set by the business](https://business.revolut.com/settings/appearance), or defaults to `Europe/London`. */
	start_date?: string;
	/** The end date (inclusive) of the spending period, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DD`). Uses the [timezone set by the business](https://business.revolut.com/settings/appearance), or defaults to `Europe/London`. */
	end_date?: string;
	/** The action to take after the end date of the spending period. */
	end_date_action?: 'lock' | 'terminate';
};

/** A reference to a recipient to map to a supplier. */
export type RevolutBusinessSupplierRecipientReferenceInput = {
	/** The ID of your [counterparty](https://developer.revolut.com/docs/api/business#get-counterparty) that the recipient belongs to. */
	counterparty_id: string;
	/** The ID of the recipient (account or card) within the counterparty. */
	recipient_id: string;
	recipient_type: RevolutBusinessSupplierRecipientTypeInput;
};

/** The type of the recipient. The API supports: | Value | Description | | --- | --- | | **`external`** | A recipient bank account belonging to the specified counterparty. | | **`internal`** | A Revolut recipient identified by the profile associated with the counterparty. | | **`card`** | A… */
export type RevolutBusinessSupplierRecipientTypeInput =
	| 'external'
	| 'internal'
	| 'card'
	| 'biller'
	| 'pix';

/** The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case. */
export type RevolutBusinessTransactionLimitCurrencyInput = string;

/** Indicates the transaction type. */
export type RevolutBusinessTransactionTypeInput =
	| 'atm'
	| 'card_payment'
	| 'card_refund'
	| 'card_chargeback'
	| 'card_credit'
	| 'charge'
	| 'charge_refund'
	| 'exchange'
	| 'transfer'
	| 'loan'
	| 'fee'
	| 'refund'
	| 'topup'
	| 'topup_return'
	| 'tax'
	| 'tax_refund'
	| 'rev_payment';

/** The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. You can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons). If a… */
export type RevolutBusinessTransferReasonCodeInput = string;

/** The updated address for the counterparty's payment method. All required fields must be provided. */
export type RevolutBusinessUpdateCounterpartyPaymentMethodAddressInput = {
	/** Street line 1 information. */
	street_line1: string;
	/** Street line 2 information. */
	street_line2?: string;
	/** The name of the region (state or province), for example, Ontario for Canada. */
	region?: string;
	/** The name of the city. */
	city: string;
	/** The country of the counterparty, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code. */
	country: string;
	/** The postcode of the counterparty address. */
	postcode: string;
};

/** A valid webhook URL to which to send event notifications. The supported protocol is `https`. */
export type RevolutBusinessUrlInput = string;

export type RevolutBusinessValidateAccountNameRequestInput = (
	| {
			company_name: string;
			individual_name?: { first_name: string; last_name: string };
	  }
	| {
			company_name?: string;
			individual_name: { first_name: string; last_name: string };
	  }
) &
	(
		| { account_no: string; sort_code: string }
		| { account_no: string; bsb: string }
		| {
				iban: string;
				bic?: string;
				recipient_country: 'RO';
				recipient_currency: 'RON';
		  }
		| {
				iban: string;
				bic?: string;
				recipient_country: string;
				recipient_currency: 'EUR';
		  }
	);

/** The type of the webhook event to subscribe to. */
export type RevolutBusinessWebhookEventTypeInput =
	| 'TransactionCreated'
	| 'TransactionStateChanged'
	| 'PayoutLinkCreated'
	| 'PayoutLinkStateChanged';

export type RevolutBusinessAccount = {
	/** The account ID. */
	id?: string | null;
	/** The account name. */
	name?: string | null;
	/** The current balance on the account. */
	balance?: number | null;
	currency?: RevolutBusinessAccountCurrency | null;
	/** Indicates the state of the account. */
	state?: string | null;
	/** Indicates whether the account is visible to other businesses on Revolut. */
	public?: boolean | null;
	/** The date and time the account was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the account was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The type of the account. | Value | Description | | --- | --- | | **`current`** | Standard account for everyday spending and transfers. | | **`merchant`** | Account for receiving payments as a [merchant](https://developer.revolut.com/docs/guides/merchant/introduction), for example from sales,… */
	account_type?: string | null;
};

/** [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. */
export type RevolutBusinessAccountCurrency = string;

export type RevolutBusinessAccountingCategoryResponse = {
	/** The unique ID of the accounting category. */
	id?: string | null;
	/** The name of the accounting category. */
	name?: string | null;
	/** The code of the accounting category. */
	code?: string | null;
	/** The date and time the accounting category was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the accounting category was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) applied to items in this accounting category unless overridden for a specific item. */
	default_tax_rate_id?: string | null;
};

export type RevolutBusinessAccounts = Array<RevolutBusinessAccount>;

/** The amount of money. */
export type RevolutBusinessAmount = number;

export type RevolutBusinessAmountWithCurrency = {
	/** The amount of the transaction. */
	amount?: number | null;
	currency?: RevolutBusinessCurrency | null;
};

/** A group of asset types: | Value | Description | | --- | --- | | **`cash`** | Cash accounts. | | **`treasury`** | Combines `savings_deposits`, `savings_mmf`, and `crypto`. | | **`merchant`** | Merchant balances. | */
export type RevolutBusinessAnalyticsAssetGroup = string;

export type RevolutBusinessAnalyticsAssetGroupRecordInfo = {
	type?: string | null;
	asset_group?: RevolutBusinessAnalyticsAssetGroup | null;
};

/** The type of the asset contributing to the total wealth: | Value | Description | | --- | --- | | **`cash`** | Funds in the business's cash accounts. | | **`savings_deposits`** | Funds in savings accounts and deposits. | | **`savings_mmf`** | Funds in savings money market funds. | | **`merchant`**… */
export type RevolutBusinessAnalyticsAssetType = string;

export type RevolutBusinessAnalyticsAssetTypeRecordInfo = {
	type?: string | null;
	asset_type?: RevolutBusinessAnalyticsAssetType | null;
};

/** A cashflow report with income and spending time series and the period totals. */
export type RevolutBusinessAnalyticsCashflowResponse = {
	summary?: RevolutBusinessAnalyticsCashflowSummary | null;
	/** The income time series. */
	income?: RevolutBusinessAnalyticsTimeSeries | null;
	/** The spending time series. */
	spent?: RevolutBusinessAnalyticsTimeSeries | null;
};

/** The period totals of a cashflow report. */
export type RevolutBusinessAnalyticsCashflowSummary = {
	/** The net cashflow, calculated as income minus spending. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** The total income for the requested period. Expressed in the business's base currency. */
	total_income?: RevolutBusinessAnalyticsMoney | null;
	/** The total spending for the requested period. Expressed in the business's base currency. */
	total_spent?: RevolutBusinessAnalyticsMoney | null;
};

/** The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`. */
export type RevolutBusinessAnalyticsCurrency = string;

export type RevolutBusinessAnalyticsCurrencyRecordInfo = {
	type?: string | null;
	currency?: RevolutBusinessAnalyticsCurrency | null;
};

/** Summary of the transactions that a user excluded from analytics. */
export type RevolutBusinessAnalyticsExcludedSummary = {
	/** The total amount of the excluded transactions. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** The number of excluded transactions. */
	transaction_count?: number | null;
};

/** A single row of a income breakdown, i.e. one group of transactions that share the value of the requested dimension. */
export type RevolutBusinessAnalyticsIncomeAggregationRecord = {
	/** The type of this record: | Value | Description | | --- | --- | | **`default`** | A group of transactions sharing a dimension value. | | **`other`** | Transactions that have no value for the requested dimension. | | **`excluded`** | Transactions that a user excluded from analytics. | */
	record_type?: string | null;
	/** The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records. */
	record_info?: RevolutBusinessAnalyticsIncomeRecordInfo | null;
	/** The total of the transactions in this group, in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** The share of the overall total that this group represents, on a 0-100 scale. */
	percentage?: number | null;
	/** The number of transactions in this group. */
	transaction_count?: number | null;
};

/** An income breakdown report with the period total and one row per dimension value. */
export type RevolutBusinessAnalyticsIncomeBreakdownResponse = {
	/** The total income for the whole requested period, across all aggregation groups. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order. */
	aggregations?: Array<RevolutBusinessAnalyticsIncomeAggregationRecord> | null;
	/** An opaque cursor for the next page. Omitted when no further pages exist. */
	next_page_token?: string | null;
	/** Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant. */
	excluded?: RevolutBusinessAnalyticsExcludedSummary | null;
};

/** The dimension value that an income breakdown row represents, for example a currency code or transaction type. */
export type RevolutBusinessAnalyticsIncomeRecordInfo =
	| RevolutBusinessAnalyticsTransactionTypeRecordInfo
	| RevolutBusinessAnalyticsCurrencyRecordInfo;

/** An income time series report with the period total. */
export type RevolutBusinessAnalyticsIncomeSearchResponse = {
	/** The total income for the whole requested period. Equals the sum of all data point totals. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** Data points for the requested aggregation cycle. */
	data_points?: Array<RevolutBusinessAnalyticsTimeSeriesDataPoint> | null;
};

export type RevolutBusinessAnalyticsMerchantCategoryRecordInfo = {
	type?: string | null;
	/** Merchant category display name. */
	name?: string | null;
};

export type RevolutBusinessAnalyticsMerchantCountryRecordInfo = {
	type?: string | null;
	/** Merchant country, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. */
	country?: string | null;
};

export type RevolutBusinessAnalyticsMerchantGroupRecordInfo = {
	type?: string | null;
	/** The merchant UUID for the `merchant` group, or the brand UUID for the `brand` group. */
	id?: string | null;
	/** Whether the record represents a merchant or a brand. | Value | Meaning | Example | |-------|---------|---------| | `merchant` | The merchant doesn't belong to any brand. | Joe's Café | | `brand` | The merchant belongs to a brand. | Amazon | */
	group?: string | null;
	/** Display name of the merchant or brand. */
	name?: string | null;
};

/** A monetary amount and the currency it is expressed in. */
export type RevolutBusinessAnalyticsMoney = {
	/** The monetary amount as a decimal string. */
	amount?: string | null;
	currency?: RevolutBusinessAnalyticsCurrency | null;
};

export type RevolutBusinessAnalyticsSpendProgramRecordInfo = {
	type?: string | null;
	/** The spend program UUID. */
	id?: string | null;
	/** Display name of the spend program. */
	name?: string | null;
};

/** A single row of a spending breakdown, i.e. one group of transactions that share the value of the requested dimension. */
export type RevolutBusinessAnalyticsSpendingAggregationRecord = {
	/** The type of this record: | Value | Description | | --- | --- | | **`default`** | A group of transactions sharing a dimension value. | | **`other`** | Transactions that have no value for the requested dimension. | | **`excluded`** | Transactions that a user excluded from analytics. | */
	record_type?: string | null;
	/** The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records. */
	record_info?: RevolutBusinessAnalyticsSpendingRecordInfo | null;
	/** The total of the transactions in this group, in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** The share of the overall total that this group represents, on a 0-100 scale. */
	percentage?: number | null;
	/** The number of transactions in this group. */
	transaction_count?: number | null;
};

/** A spending breakdown report with the period total and one row per dimension value. */
export type RevolutBusinessAnalyticsSpendingBreakdownResponse = {
	/** The total spending for the whole requested period, across all aggregation groups. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order. */
	aggregations?: Array<RevolutBusinessAnalyticsSpendingAggregationRecord> | null;
	/** An opaque cursor for the next page. Omitted when no further pages exist. */
	next_page_token?: string | null;
	/** Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant. */
	excluded?: RevolutBusinessAnalyticsExcludedSummary | null;
};

/** The dimension value that a spending breakdown row represents, for example a merchant category name or a team member ID. */
export type RevolutBusinessAnalyticsSpendingRecordInfo =
	| RevolutBusinessAnalyticsMerchantCategoryRecordInfo
	| RevolutBusinessAnalyticsMerchantCountryRecordInfo
	| RevolutBusinessAnalyticsMerchantGroupRecordInfo
	| RevolutBusinessAnalyticsTeamMemberRecordInfo
	| RevolutBusinessAnalyticsTransactionTypeRecordInfo
	| RevolutBusinessAnalyticsCurrencyRecordInfo
	| RevolutBusinessAnalyticsSpendProgramRecordInfo;

/** A spending time series report with the period total. */
export type RevolutBusinessAnalyticsSpendingSearchResponse = {
	/** The total spending for the whole requested period. Equals the sum of all data point totals. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** Data points for the requested aggregation cycle. */
	data_points?: Array<RevolutBusinessAnalyticsTimeSeriesDataPoint> | null;
};

export type RevolutBusinessAnalyticsTeamMemberRecordInfo = {
	type?: string | null;
	/** The team member UUID. */
	id?: string | null;
};

/** A time series of a cashflow side. */
export type RevolutBusinessAnalyticsTimeSeries = {
	/** Data points for the requested aggregation cycle. */
	data_points?: Array<RevolutBusinessAnalyticsTimeSeriesDataPoint> | null;
};

/** A single data point of a time series. */
export type RevolutBusinessAnalyticsTimeSeriesDataPoint = {
	/** The start date of this data point (inclusive). Interpreted in the business's timezone. */
	from?: string | null;
	/** The end date of this data point (exclusive). Interpreted in the business's timezone. */
	to?: string | null;
	/** The total for this data point's interval, i.e. the sum of the transactions in this interval. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
};

/** A single row of a total wealth breakdown, i.e. one asset type or asset group. */
export type RevolutBusinessAnalyticsTotalWealthAggregationRecord = {
	/** The type of this record. Total wealth breakdowns contain only `default` records. | Value | Description | | --- | --- | | **`default`** | A group of assets sharing the requested dimension value. | */
	record_type?: string | null;
	/** The asset type or group of this row. */
	record_info?:
		| (
				| RevolutBusinessAnalyticsAssetTypeRecordInfo
				| RevolutBusinessAnalyticsAssetGroupRecordInfo
		  )
		| null;
	/** The total value of the assets in this group, in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** The share of the overall total that this group represents, on a 0-100 scale. */
	percentage?: number | null;
	/** The number of accounts included in this group. */
	account_count?: number | null;
};

/** A total wealth breakdown by asset type or asset group. */
export type RevolutBusinessAnalyticsTotalWealthBreakdownResponse = {
	/** The total wealth of the business. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** Rows for the requested dimension, ordered by total in the business's base currency in descending order. Rows with the same total keep the order in which the values are listed in the enum - see `record_info.asset_type` and `record_info.asset_group`. Group totals and account counts are combined… */
	aggregations?: Array<RevolutBusinessAnalyticsTotalWealthAggregationRecord> | null;
};

/** A single data point of a total wealth time series. */
export type RevolutBusinessAnalyticsTotalWealthDataPoint = {
	/** The start date of this data point (inclusive). Interpreted in the business's timezone. */
	from?: string | null;
	/** The end date of this data point (exclusive). Interpreted in the business's timezone. */
	to?: string | null;
	/** The total value of the business's assets. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
};

/** A total wealth time series report with the period total. */
export type RevolutBusinessAnalyticsTotalWealthSearchResponse = {
	/** The total wealth of the business. Expressed in the business's base currency. */
	total?: RevolutBusinessAnalyticsMoney | null;
	/** Daily data points over the requested period. */
	data_points?: Array<RevolutBusinessAnalyticsTotalWealthDataPoint> | null;
};

/** The transaction type. For example: | Transaction direction | Example values | | --------------------- | -------------- | | Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` | | Money out | `atm`, `fee`, `physical_card`, `rev_payment`,… */
export type RevolutBusinessAnalyticsTransactionType = string;

export type RevolutBusinessAnalyticsTransactionTypeRecordInfo = {
	type?: string | null;
	transaction_type?: RevolutBusinessAnalyticsTransactionType | null;
};

/** The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code. */
export type RevolutBusinessBankCountryCode = string;

export type RevolutBusinessBusinessMerchantCategory = string;

/** The list of linked accounts. */
export type RevolutBusinessCardAccounts = Array<string>;

/** The list of merchant categories that are available for card spending. If not specified, categories are not restricted. */
export type RevolutBusinessCardBusinessMerchantCategories =
	Array<RevolutBusinessBusinessMerchantCategory>;

/** Returned for locked cards (`state=locked`). Indicates whether the card can be [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) manually (via API or in-app). If `true`, you'll still need the [necessary scope or… */
export type RevolutBusinessCardCanBeUnlocked = boolean;

/** One of the card's contacts. */
export type RevolutBusinessCardContact = string;

/** The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards). */
export type RevolutBusinessCardContacts = Array<RevolutBusinessCardContact>;

/** The list of countries where the card can be used, specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes. */
export type RevolutBusinessCardCountries = Array<string>;

/** The date and time the card was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
export type RevolutBusinessCardCreatedAt = string;

export type RevolutBusinessCardCreatedResponse = {
	id?: RevolutBusinessCardId | null;
	holder_id?: RevolutBusinessCardHolderId | null;
	contact_ids?: RevolutBusinessCardContacts | null;
	created_at?: RevolutBusinessCardCreatedAt | null;
	updated_at?: RevolutBusinessCardUpdatedAt | null;
	product?: RevolutBusinessCardProduct | null;
	virtual?: RevolutBusinessCardVirtual | null;
	last_digits?: RevolutBusinessCardLastDigits | null;
	expiry?: RevolutBusinessCardExpiry | null;
	label?: RevolutBusinessCardLabel | null;
	references?: RevolutBusinessCardReferences | null;
	/** The state that the card is in. */
	state?: RevolutBusinessCardState | null;
	can_be_unlocked?: RevolutBusinessCardCanBeUnlocked | null;
	spending_limits?: RevolutBusinessSpendingLimitsSchema | null;
	spending_period?: RevolutBusinessSpendingPeriodSchema | null;
	categories?: RevolutBusinessCardBusinessMerchantCategories | null;
	merchant_controls?: RevolutBusinessMerchantControlsSchema | null;
	mcc_controls?: RevolutBusinessMccControlsSchema | null;
	countries?: RevolutBusinessCardCountries | null;
	accounts?: RevolutBusinessCardAccounts | null;
};

/** The card expiration date. */
export type RevolutBusinessCardExpiry = string;

/** The ID of the team member who is the holder of the card. If the card belongs to the business, this will be empty. For more information, see the guides: [Manage Cards - Create a virtual card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#create-a-virtual-card). */
export type RevolutBusinessCardHolderId = string;

/** The ID of the card. */
export type RevolutBusinessCardId = string;

/** The list of accounts that will be linked to the card. */
export type RevolutBusinessCardInvitationAccounts = Array<string>;

/** The ID of the card issued after this invitation was claimed. :::note Only returned for invitations in state `redeemed`. ::: */
export type RevolutBusinessCardInvitationCardId = string;

/** The list of merchant categories that will be available for card spending. If this parameter is not specified, categories are not restricted. */
export type RevolutBusinessCardInvitationCategories =
	Array<RevolutBusinessBusinessMerchantCategory>;

/** The list of countries where the team member will be able to use the card. Specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes. */
export type RevolutBusinessCardInvitationCountries = Array<string>;

/** The date and time the card invitation was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
export type RevolutBusinessCardInvitationCreatedAt = string;

/** The ID of the team member to be assigned as the holder of the card after the invitation is claimed. */
export type RevolutBusinessCardInvitationCreatedHolderId = string;

export type RevolutBusinessCardInvitationCreatedResponse = {
	id?: RevolutBusinessCardInvitationId | null;
	state?: RevolutBusinessCardInvitationState | null;
	created_at?: RevolutBusinessCardInvitationCreatedAt | null;
	updated_at?: RevolutBusinessCardInvitationUpdatedAt | null;
	expiry_date?: RevolutBusinessCardInvitationExpiryDate | null;
	holder_id?: RevolutBusinessCardInvitationCreatedHolderId | null;
	virtual?: RevolutBusinessCardInvitationVirtual | null;
	label?: RevolutBusinessCardInvitationLabel | null;
	spending_limits?: RevolutBusinessSpendingLimitsSchema | null;
	spending_period?: RevolutBusinessSpendingPeriodSchema | null;
	categories?: RevolutBusinessCardInvitationCategories | null;
	merchant_controls?: RevolutBusinessMerchantControlsSchema | null;
	mcc_controls?: RevolutBusinessMccControlsSchema | null;
	countries?: RevolutBusinessCardInvitationCountries | null;
	accounts?: RevolutBusinessCardInvitationAccounts | null;
};

/** The date and time after which this card invitation expires if not claimed or cancelled before then. Specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. :::note Only returned for invitations in state `created`. :::tip For other states, to find out when a card invitation… */
export type RevolutBusinessCardInvitationExpiryDate = string;

/** The ID of the team member to be assigned as the holder of the card after the invitation is claimed. :::note If the team member has been deleted since the invitation was created, the `holder_id` is not returned. ::: */
export type RevolutBusinessCardInvitationHolderId = string;

/** The ID of the card invitation. */
export type RevolutBusinessCardInvitationId = string;

/** The label of the card. */
export type RevolutBusinessCardInvitationLabel = string;

export type RevolutBusinessCardInvitationResponse = {
	id?: RevolutBusinessCardInvitationId | null;
	state?: RevolutBusinessCardInvitationState | null;
	created_at?: RevolutBusinessCardInvitationCreatedAt | null;
	updated_at?: RevolutBusinessCardInvitationUpdatedAt | null;
	expiry_date?: RevolutBusinessCardInvitationExpiryDate | null;
	card_id?: RevolutBusinessCardInvitationCardId | null;
	holder_id?: RevolutBusinessCardInvitationHolderId | null;
	virtual?: RevolutBusinessCardInvitationVirtual | null;
	label?: RevolutBusinessCardInvitationLabel | null;
	spend_program?: RevolutBusinessSpendProgram | null;
	spending_limits?: RevolutBusinessSpendingLimitsSchema | null;
	spending_period?: RevolutBusinessSpendingPeriodSchema | null;
	categories?: RevolutBusinessCardInvitationCategories | null;
	merchant_controls?: RevolutBusinessMerchantControlsSchema | null;
	mcc_controls?: RevolutBusinessMccControlsSchema | null;
	countries?: RevolutBusinessCardInvitationCountries | null;
	accounts?: RevolutBusinessCardInvitationAccounts | null;
};

/** The current state of the card invitation: | Value | Description | | --- | --- | | **`created`** | Invitation has been created but not yet claimed. | | **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. | | **`failed`** | Invitation claim attempt… */
export type RevolutBusinessCardInvitationState = string;

/** The date and time the card invitation was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
export type RevolutBusinessCardInvitationUpdatedAt = string;

export type RevolutBusinessCardInvitationUpdatedResponse = {
	id?: RevolutBusinessCardInvitationId | null;
	state?: RevolutBusinessCardInvitationState | null;
	created_at?: RevolutBusinessCardInvitationCreatedAt | null;
	updated_at?: RevolutBusinessCardInvitationUpdatedAt | null;
	expiry_date?: RevolutBusinessCardInvitationExpiryDate | null;
	holder_id?: RevolutBusinessCardInvitationCreatedHolderId | null;
	virtual?: RevolutBusinessCardInvitationVirtual | null;
	label?: RevolutBusinessCardInvitationLabel | null;
	spend_program?: RevolutBusinessSpendProgram | null;
	spending_limits?: RevolutBusinessSpendingLimitsSchema | null;
	spending_period?: RevolutBusinessSpendingPeriodSchema | null;
	categories?: RevolutBusinessCardInvitationCategories | null;
	merchant_controls?: RevolutBusinessMerchantControlsSchema | null;
	mcc_controls?: RevolutBusinessMccControlsSchema | null;
	countries?: RevolutBusinessCardInvitationCountries | null;
	accounts?: RevolutBusinessCardInvitationAccounts | null;
};

/** Specifies whether the issued card will be a virtual (`true`) or physical (`false`) one. */
export type RevolutBusinessCardInvitationVirtual = boolean;

/** A list of card invitations */
export type RevolutBusinessCardInvitationsResponse =
	Array<RevolutBusinessCardInvitationResponse>;

/** The label of the card. */
export type RevolutBusinessCardLabel = string;

/** The last 4 digits of the card's PAN. */
export type RevolutBusinessCardLastDigits = string;

/** The card product offered by the card provider for this card. In other words, the program that the card was issued under. :::note This property is only available to travel intermediaries using our travel solution. To use it, please contact [Revolut API Support](mailto:api-requests@revolut.com). ::: */
export type RevolutBusinessCardProduct = {
	/** The code of the card product. */
	code?: string | null;
};

/** Reference for the card. One of the name-value pairs assigned to the card for tracking. :::info Each time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track… */
export type RevolutBusinessCardReference = {
	/** The name of the card reference. Must be unique. */
	name?: string | null;
	/** The value for this reference. */
	value?: string | null;
};

/** References for the card. Up to 5 name-value pairs assigned to the card for tracking. :::info Each time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track… */
export type RevolutBusinessCardReferences = Array<RevolutBusinessCardReference>;

export type RevolutBusinessCardResponse = {
	id?: RevolutBusinessCardId | null;
	holder_id?: RevolutBusinessCardHolderId | null;
	contact_ids?: RevolutBusinessCardContacts | null;
	created_at?: RevolutBusinessCardCreatedAt | null;
	updated_at?: RevolutBusinessCardUpdatedAt | null;
	product?: RevolutBusinessCardProduct | null;
	virtual?: RevolutBusinessCardVirtual | null;
	last_digits?: RevolutBusinessCardLastDigits | null;
	expiry?: RevolutBusinessCardExpiry | null;
	label?: RevolutBusinessCardLabel | null;
	references?: RevolutBusinessCardReferences | null;
	state?: RevolutBusinessCardState | null;
	can_be_unlocked?: RevolutBusinessCardCanBeUnlocked | null;
	spend_program?: RevolutBusinessSpendProgram | null;
	spending_limits?: RevolutBusinessSpendingLimitsSchema | null;
	spending_period?: RevolutBusinessSpendingPeriodSchema | null;
	categories?: RevolutBusinessCardBusinessMerchantCategories | null;
	merchant_controls?: RevolutBusinessMerchantControlsSchema | null;
	mcc_controls?: RevolutBusinessMccControlsSchema | null;
	countries?: RevolutBusinessCardCountries | null;
	accounts?: RevolutBusinessCardAccounts | null;
};

export type RevolutBusinessCardResponseWithTerminated = {
	id?: RevolutBusinessCardId | null;
	holder_id?: RevolutBusinessCardHolderId | null;
	contact_ids?: RevolutBusinessCardContacts | null;
	created_at?: RevolutBusinessCardCreatedAt | null;
	updated_at?: RevolutBusinessCardUpdatedAt | null;
	terminated_at?: RevolutBusinessCardTerminatedAt | null;
	product?: RevolutBusinessCardProduct | null;
	virtual?: RevolutBusinessCardVirtual | null;
	last_digits?: RevolutBusinessCardLastDigits | null;
	expiry?: RevolutBusinessCardExpiry | null;
	label?: RevolutBusinessCardLabel | null;
	references?: RevolutBusinessCardReferences | null;
	state?: RevolutBusinessCardStateWithTerminated | null;
	can_be_unlocked?: RevolutBusinessCardCanBeUnlocked | null;
	spend_program?: RevolutBusinessSpendProgram | null;
	spending_limits?: RevolutBusinessSpendingLimitsWithUsage | null;
	spending_period?: RevolutBusinessSpendingPeriodSchema | null;
	categories?: RevolutBusinessCardBusinessMerchantCategories | null;
	merchant_controls?: RevolutBusinessMerchantControlsSchema | null;
	mcc_controls?: RevolutBusinessMccControlsSchema | null;
	countries?: RevolutBusinessCardCountries | null;
	accounts?: RevolutBusinessCardAccounts | null;
};

/** The state that the card is in. Possible values: | Value | Description | | --- | --- | | **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. | | **`frozen`** |… */
export type RevolutBusinessCardState = string;

/** The state that the card is in. Possible values: | Value | Description | | --- | --- | | **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. | | **`frozen`** |… */
export type RevolutBusinessCardStateWithTerminated = string;

/** The date and time the card was terminated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only returned for cards in the `terminated` state. This is distinct from `updated_at`, as a terminated card can still have updates after termination. */
export type RevolutBusinessCardTerminatedAt = string;

/** The date and time the card was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
export type RevolutBusinessCardUpdatedAt = string;

/** Specifies whether the card is virtual (`true`) or physical (`false`). */
export type RevolutBusinessCardVirtual = boolean;

/** A list of cards. */
export type RevolutBusinessCardsResponse = Array<RevolutBusinessCardResponse>;

/** The [accounting category](https://developer.revolut.com/docs/api/business#delete-accounting-category) of the expense split. */
export type RevolutBusinessCategory = {
	/** The ID of the accounting category. */
	id?: string | null;
	/** The name of the accounting category. */
	name?: string | null;
	/** The code of the accounting category. */
	code?: string | null;
};

export type RevolutBusinessCounterparties = Array<RevolutBusinessCounterparty>;

export type RevolutBusinessCounterparty = {
	/** The ID of the counterparty. */
	id?: string | null;
	/** The name of the counterparty. */
	name?: string | null;
	/** The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty. */
	revtag?: string | null;
	profile_type?: RevolutBusinessProfileType | null;
	country?: RevolutBusinessCountryCode | null;
	/** Indicates the state of the counterparty. */
	state?: string | null;
	/** The date and time the counterparty was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the counterparty was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The list of public accounts associated with this counterparty. */
	accounts?: Array<RevolutBusinessCounterpartyAccount> | null;
	/** The list of cards associated with this counterparty. */
	cards?: Array<RevolutBusinessCounterpartyCard> | null;
};

export type RevolutBusinessCounterpartyAccount = {
	/** The ID of the counterparty's account. */
	id?: string | null;
	/** The name of the counterparty. */
	name?: string | null;
	bank_country?: RevolutBusinessBankCountryCode | null;
	currency?: RevolutBusinessAccountCurrency | null;
	/** Indicates the type of account. */
	type?: string | null;
	/** The bank account number of the counterparty. */
	account_no?: string | null;
	/** The IBAN number of the counterparty's account if applicable. */
	iban?: string | null;
	/** The sort code of the counterparty's account if applicable. */
	sort_code?: string | null;
	/** The routing number of the counterparty's account if applicable. */
	routing_number?: string | null;
	/** The BIC number of the counterparty's account if applicable. */
	bic?: string | null;
	/** The CLABE number of the counterparty's account if applicable. */
	clabe?: string | null;
	/** The IFSC number of the counterparty's account if applicable. */
	ifsc?: string | null;
	/** The BSB number of the counterparty's account if applicable. */
	bsb_code?: string | null;
	/** Routing method for US/USD transfers. Defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. */
	route?: string | null;
	/** Brazilian bank identification code (COMPE). Returned for BR counterparties. */
	bank_number?: string | null;
	/** Brazilian branch (agência) code. Returned for BR counterparties. */
	branch_code?: string | null;
	/** Bank account type. Returned for BR, CO, and CL counterparties. Defaults to `checking` for US ACH transfers. */
	account_type?: string | null;
	/** Tax identification number. Routed based on `bank_country` and recipient type: | Country | Recipient type | Tax ID type | Format | Example |… */
	tax_id?: string | null;
	/** National identification number. Specifies Colombian Cédula de Ciudadanía when `bank_country` is `CO` and `profile_type` is `personal`. */
	national_id?: string | null;
	/** The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format. Country-specific formats: | Country | Format description | Format | Example | |---------|-----------------------------|-----------------|-----------------| | **CO** | `+57` followed by 10 digits |… */
	phone?: string | null;
	/** Company registration number. Used for business LK counterparties. */
	business_registration_id?: string | null;
	/** Indicates the possibility of the recipient charges. :::warning This field is deprecated and should be disregarded. It is returned for legacy purposes only. ::: */
	recipient_charges?: string | null;
	address?: RevolutBusinessCounterpartyAddress | null;
};

/** The address of the counterparty's account. */
export type RevolutBusinessCounterpartyAddress = {
	/** Street line 1 information. */
	street_line1?: string | null;
	/** Street line 2 information. */
	street_line2?: string | null;
	/** The name of the region (state or province), for example, Ontario for Canada. */
	region?: string | null;
	/** The name of the city. */
	city?: string | null;
	/** The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code. */
	country?: string | null;
	/** The postcode of the counterparty address. */
	postcode?: string | null;
};

export type RevolutBusinessCounterpartyCard = {
	/** The ID of the counterparty's card. */
	id?: string | null;
	/** The name of the counterparty. */
	name?: string | null;
	/** The last four digits of the card number. */
	last_digits?: string | null;
	/** The card brand. */
	scheme?: string | null;
	country?: RevolutBusinessCountryCodeCard | null;
	currency?: RevolutBusinessCurrency | null;
};

/** The response containing supported bank countries and their available currencies. */
export type RevolutBusinessCounterpartyCountriesResponse = {
	/** A list of supported bank countries. */
	countries?: Array<RevolutBusinessCounterpartyCountry> | null;
};

/** A supported bank country with its available currencies. */
export type RevolutBusinessCounterpartyCountry = {
	country?: RevolutBusinessBankCountryCode | null;
	/** The currencies available for counterparty creation in this country. */
	currencies?: Array<RevolutBusinessCurrencyItem> | null;
};

/** Represents a contextual field and its rules. */
export type RevolutBusinessCounterpartyRequirementsField = {
	/** The name of the field to be provided in the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty) request body. Matches the field names in the Create a counterparty endpoint exactly (e.g. `first_name`, `last_name`, `tax_id`, `route`, `account_type`). */
	name?: string | null;
	/** Indicates whether this field must be provided when creating the counterparty. */
	required?: boolean | null;
	regex?: RevolutBusinessCounterpartyRequirementsFieldRegex | null;
	/** A list of allowed values for the field (enum). If provided, the field value must be one of these options. */
	options?: Array<RevolutBusinessCounterpartyRequirementsFieldOption> | null;
};

/** An allowed value option for the field. */
export type RevolutBusinessCounterpartyRequirementsFieldOption = {
	/** The accepted value to be passed to the API. */
	value?: string | null;
	/** Indicates the default option for the field if there is one. */
	default?: boolean | null;
};

/** Regular expression validation rules. */
export type RevolutBusinessCounterpartyRequirementsFieldRegex = {
	/** The regex pattern the field value must match. */
	pattern?: string | null;
	/** A human-readable description of the regex constraint. */
	description?: string | null;
};

/** The response containing applicable counterparty fields and their validation rules. */
export type RevolutBusinessCounterpartyRequirementsResponse = {
	/** A list of applicable and conditionally required fields for the specific counterparty context. */
	fields?: Array<RevolutBusinessCounterpartyRequirementsField> | null;
};

/** The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code. */
export type RevolutBusinessCountryCode = string;

/** The country of the card issuer, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code. */
export type RevolutBusinessCountryCodeCard = string;

/** The bank country of the merchant, provided as an [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code. Typically 3 letters, though in some cases, card networks might provide it as a 2-letter code. */
export type RevolutBusinessCountryCodeMerchant = string;

export type RevolutBusinessCreatePaymentDraftPaymentResponse = {
	/** The ID of the payment added to the draft. */
	id?: string | null;
};

export type RevolutBusinessCreatePaymentDraftResponse = {
	/** The ID of the payment draft created. */
	id?: string | null;
};

/** [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. */
export type RevolutBusinessCurrency = string;

/** An [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. */
export type RevolutBusinessCurrencyItem = string;

export type RevolutBusinessDepartment = {
	/** The ID of the department. */
	id?: string | null;
	/** The name of the department. */
	name?: string | null;
	/** The date and time the department was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the department was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
};

export type RevolutBusinessExchangeRateResponse = {
	/** The money to sell. */
	from?: RevolutBusinessAmountWithCurrency | null;
	/** The money to receive. */
	to?: RevolutBusinessAmountWithCurrency | null;
	/** The proposed exchange rate. */
	rate?: number | null;
	/** The expected fee for the transaction. */
	fee?: RevolutBusinessFee | null;
	/** The date of the proposed exchange rate in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	rate_date?: string | null;
};

export type RevolutBusinessExchangeReason = {
	/** Category code of the reason for the exchange. */
	code?: string | null;
	/** Category name of the reason for the exchange. */
	name?: string | null;
};

/** The list of available exchange reasons. */
export type RevolutBusinessExchangeReasons =
	Array<RevolutBusinessExchangeReason>;

export type RevolutBusinessExchangeResponse = {
	/** The ID of the created transaction. */
	id?: string | null;
	/** The type of the transaction. For money exchange, it is `exchange`. */
	type?: string | null;
	/** The reason why the transaction was failed or declined. Present only when the `state` parameter of the transaction is `declined` or `failed`. */
	reason_code?: string | null;
	/** The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	completed_at?: string | null;
	state?: RevolutBusinessTransactionState | null;
};

export type RevolutBusinessExpense = {
	/** The ID of the expense. */
	id?: string | null;
	state?: RevolutBusinessExpenseState | null;
	transaction_type?: RevolutBusinessExpenseTransactionType | null;
	/** The description of the expense. */
	description?: string | null;
	/** The date and time the expense was submitted in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	submitted_at?: string | null;
	/** The date and time the expense was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	completed_at?: string | null;
	/** The name of the [team member](https://developer.revolut.com/docs/api/business#delete-team-member) who made the transaction, refund request, or ATM withdrawal, or the name of the business if the related transaction is of type `fee`. */
	payer?: string | null;
	/** The name of the merchant. */
	merchant?: string | null;
	/** The ID of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. Not available for transactions of type `external`. */
	transaction_id?: string | null;
	/** The expense data depends on the type of the expense and whether it has been completed. Typically, it's the date and time of the expense [transaction](https://developer.revolut.com/docs/api/business#get-transaction) in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. - If the… */
	expense_date?: string | null;
	/** :::warning [Deprecated] This field is deprecated. Labels are now assigned per split and returned in `splits[].labels`. During the deprecation period, this field is still returned for backwards compatibility, and the labels are filled as follows: - For expenses created before the migration, the… */
	labels?: Record<string, RevolutBusinessLabelGroup> | null;
	/** The splits of the expense. A single expense can be divided into multiple parts (splits), for example, to allocate different portions of the expense to different categories. */
	splits?: Array<RevolutBusinessExpenseSplit> | null;
	/** The IDs of the receipts related to the expense. */
	receipt_ids?: Array<string> | null;
	/** The expense amount in billed currency. If the expense involves FX, this currency can differ from the currency of the splits. */
	spent_amount?: {
		amount?: RevolutBusinessAmount | null;
		currency?: RevolutBusinessCurrency | null;
	} | null;
};

export type RevolutBusinessExpenseSplit = {
	/** The original amount of the expense split. */
	amount?: {
		amount?: RevolutBusinessAmount | null;
		currency?: RevolutBusinessCurrency | null;
	} | null;
	category?: RevolutBusinessCategory | null;
	/** :::note This field replaces the expense-level `labels` field, which is now deprecated. During the deprecation period, the labels are filled as follows: - For expenses created before the migration, the expense-level label is copied to all splits of the expense. - For new expenses, the labels are… */
	labels?: Record<string, RevolutBusinessLabelGroup> | null;
	tax_rate?: RevolutBusinessTaxRate | null;
};

/** Indicates the state of the expense. Possible values: | Value | Description | | --- | --- | | **`missing_info`** | The expense is missing some required information. This is the initial state of the expense when it's first created. Once the missing information is provided, the expense is ready to… */
export type RevolutBusinessExpenseState = string;

/** The type of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. */
export type RevolutBusinessExpenseTransactionType = string;

export type RevolutBusinessExpenses = Array<RevolutBusinessExpense>;

export type RevolutBusinessFee = {
	/** The fee amount. */
	amount?: number | null;
	currency?: RevolutBusinessCurrency | null;
};

/** Estimated time and speed of funds arrival in relation to the current date and time. Present if such information is available. */
export type RevolutBusinessIndicativeQuoteEstimatedArrival = {
	/** The estimated arrival date provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	date?: string | null;
	/** The expected speed of the transfer. Possible values are: | Value | Description | | --- | --- | | **`instant`** | The funds are expected to reach the recipient **immediately** after the transfer is created. | | **`in_seconds`** | The funds are expected to reach the recipient **within 5 minutes**… */
	speed?: string | null;
};

/** Details of the total fee for the transfer. */
export type RevolutBusinessIndicativeQuoteFee = {
	/** Fee amount in major units. */
	amount?: number | null;
	currency?: RevolutBusinessCurrency | null;
	breakdown?: RevolutBusinessIndicativeQuoteFeeBreakdown | null;
};

/** Breakdown of transfer and exchange fees. When the total `fee` is zero, this field is omitted from the response. */
export type RevolutBusinessIndicativeQuoteFeeBreakdown = {
	transfer_fee?: RevolutBusinessSimpleFee | null;
	exchange_fee?: RevolutBusinessSimpleFee | null;
};

/** The expected processing attributes for a potential transfer. */
export type RevolutBusinessIndicativeQuoteResponse = {
	/** Amount the recipient receives before fees are deducted, in major units. */
	amount?: RevolutBusinessMoney | null;
	/** Total fee for the transfer (in source or target currency). */
	fee?: RevolutBusinessIndicativeQuoteFee | null;
	/** Total amount of money which will be charged on the sender's account. */
	estimated_total?: RevolutBusinessMoney | null;
	/** Exchange rate for the transfer. For same-currency transfers, this field is omitted from the response. */
	estimated_exchange_rate?: string | null;
	/** Amount of the money converted to the sender's currency. For same-currency transfers, this field is omitted from the response. */
	estimated_amount_after_exchange?: RevolutBusinessMoney | null;
	estimated_arrival?: RevolutBusinessIndicativeQuoteEstimatedArrival | null;
	/** Potential warnings regarding the quote: | Value | Description | | --- | --- | | **`volatile_fx_rate`** | Returned when the specified FX rate is volatile. | */
	warnings?: Array<string> | null;
};

/** A label group with the selected label from that group. For example, you might have a label group called **Department**, and the label you select from that group might be **HR**: `"Department": [ "HR" ]`. */
export type RevolutBusinessLabelGroup = Array<string>;

export type RevolutBusinessLabelGroupResponse = {
	/** The unique ID of the label group. */
	id?: string | null;
	/** The name of the label group. */
	name?: string | null;
	/** The date and time the label group was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the label group was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
};

export type RevolutBusinessLabelResponse = {
	/** The unique ID of the label. */
	id?: string | null;
	/** The name of the label. */
	name?: string | null;
	/** The date and time the label was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the label was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
};

/** The type of control to apply. */
export type RevolutBusinessMccControlType = string;

/** The MCC controls for card spending. They restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs). :::tip MCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services… */
export type RevolutBusinessMccControlsSchema = {
	control_type?: RevolutBusinessMccControlType | null;
	mccs?: RevolutBusinessMccs | null;
};

/** The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies. */
export type RevolutBusinessMccs = Array<string>;

/** The merchant-level controls for card spending. */
export type RevolutBusinessMerchantControlsSchema = {
	/** The type of control to apply. Possible values: | Value | Description | | --- | --- | | **`allow`** | Permits only the specified merchants. | | **`block`** | Blocks the specified merchants. | */
	control_type?: string | null;
	/** The list of IDs of merchants to which the control applies. :::tip To find merchant IDs, check transaction details (→ `merchant.id`). You can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all… */
	merchant_ids?: Array<string> | null;
};

/** A monetary amount and its associated currency. */
export type RevolutBusinessMoney = {
	/** Amount in major units. */
	amount?: number | null;
	currency?: RevolutBusinessCurrency | null;
};

/** An opaque cursor for the next page. Omitted when no further pages exist. Keep paginating as long as the response contains `next_page_token`, even when a page is empty. */
export type RevolutBusinessNextPageToken = string;

/** An opaque cursor of up to 4096 characters, taken from `next_page_token` in a previous response. Used for pagination when the total number of results exceeds the maximum number per page. To get the next page of results, make a new request and set `page_token` to the `next_page_token` value… */
export type RevolutBusinessPageToken = string;

export type RevolutBusinessPaymentDraftResponse = {
	/** The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	scheduled_for?: string | null;
	/** The title of the payment draft. */
	title?: string | null;
	/** The list of payments in the bulk. */
	payments?: Array<RevolutBusinessPaymentInfo> | null;
	/** The source from which the payment draft was created. */
	source?: string | null;
};

export type RevolutBusinessPaymentDraftsResponse = {
	/** The list of payment drafts that haven't been sent for processing. */
	payment_orders?: Array<RevolutBusinessPaymentOrderInfo> | null;
};

/** The details of the payment draft. */
export type RevolutBusinessPaymentInfo = {
	/** The ID of the payment. Do not confuse it with the [payment draft ID](https://developer.revolut.com/docs/api/business#get-payment-drafts#response) or [transaction ID](https://developer.revolut.com/docs/api/business#get-transaction). */
	id?: string | null;
	amount?: RevolutBusinessAmountWithCurrency | null;
	currency?: RevolutBusinessCurrency | null;
	/** The ID of the account to pay from. */
	account_id?: string | null;
	receiver?: RevolutBusinessPaymentReceiver | null;
	state?: RevolutBusinessPaymentState | null;
	/** The reason for the current state. */
	reason?: string | null;
	/** The description of the error message. */
	error_message?: string | null;
	/** The explanation of conversion process. */
	current_charge_options?: {
		from?: RevolutBusinessAmountWithCurrency | null;
		to?: RevolutBusinessAmountWithCurrency | null;
		rate?: string | null;
		fee?: RevolutBusinessAmountWithCurrency | null;
	} | null;
	/** The description of the transaction. */
	reference?: string | null;
	transfer_reason_code?: RevolutBusinessTransferReasonCode | null;
};

/** A list of payments. */
export type RevolutBusinessPaymentOrderInfo = {
	/** The ID of the payment draft. */
	id?: string | null;
	/** The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	scheduled_for?: string | null;
	/** The title of the payment draft. */
	title?: string | null;
	/** The number of payments in the payment draft. */
	payments_count?: number | null;
	/** The source from which the payment draft was created. */
	source?: string | null;
};

/** The details of the transfer recipient. If the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money. */
export type RevolutBusinessPaymentReceiver = {
	/** The ID of the receiving counterparty. */
	counterparty_id?: string | null;
	/** The ID of the receiving counterparty's account. Used for bank transfers. If the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money. */
	account_id?: string | null;
	/** The ID of the receiving counterparty's card. Used for card transfers. If the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money. */
	card_id?: string | null;
};

/** Represents a contextual field and its rules. */
export type RevolutBusinessPaymentRequirementsField = {
	/** The name of the field to be provided in the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body. Matches the field names in the `/pay` endpoint exactly. E.g. `reference`, `charge_bearer`, `transfer_reason_code`, `exchange_reason_code`, `fiscal_code`.… */
	name?: string | null;
	/** Indicates whether this field must be provided for the given transfer. */
	required?: boolean | null;
	validation?: RevolutBusinessPaymentRequirementsFieldValidation | null;
	/** A list of allowed values for the field (enum). If provided, the field value must be one of these options. */
	options?: Array<RevolutBusinessPaymentRequirementsFieldOption> | null;
};

/** An allowed value option for the field. */
export type RevolutBusinessPaymentRequirementsFieldOption = {
	/** The accepted value to be passed to the API. */
	value?: string | null;
	/** Indicates the default option for the field if there is one. */
	default?: boolean | null;
};

/** Regular expression validation rules. */
export type RevolutBusinessPaymentRequirementsFieldRegex = {
	/** The regex pattern the field value must match. */
	pattern?: string | null;
	/** A human-readable description of the regex constraint. */
	description?: string | null;
};

/** Validation rules applied to the field. */
export type RevolutBusinessPaymentRequirementsFieldValidation = {
	/** The minimum allowed character length for the field value. */
	min_length?: number | null;
	/** The maximum allowed character length for the field value. */
	max_length?: number | null;
	regex?: RevolutBusinessPaymentRequirementsFieldRegex | null;
};

/** The response containing applicable payment fields and their validation rules. */
export type RevolutBusinessPaymentRequirementsResponse = {
	/** A list of applicable and conditionally required fields for the specific payment context. */
	fields?: Array<RevolutBusinessPaymentRequirementsField> | null;
};

/** Indicates the state of the transaction. */
export type RevolutBusinessPaymentState = string;

export type RevolutBusinessPayoutLink = RevolutBusinessPayoutLinkInitialProps &
	RevolutBusinessPayoutLinkAdditionalProps;

/** The ID of the sender's account. */
export type RevolutBusinessPayoutLinkAccountId = string;

export type RevolutBusinessPayoutLinkAdditionalProps = {
	/** The ID of the counterparty created based on the recipient's details. :::note By default, the newly created counterparty is hidden from your counterparties list. To automatically save it when the link is claimed, pass the `save_counterparty` parameter set to `true`. Alternatively, you can add the… */
	counterparty_id?: string | null;
	/** The ID of the created transaction. Returned only if the payout has been claimed. */
	transaction_id?: string | null;
	/** The reason for which the payout link was cancelled. */
	cancellation_reason?: string | null;
};

/** The amount of money to be transferred. :::note The amount must be between £1 and £2,500, or equivalent in the selected currency. ::: */
export type RevolutBusinessPayoutLinkAmount = number;

/** The name of the counterparty provided by the sender. */
export type RevolutBusinessPayoutLinkCounterpartyName = string;

/** The date and time after which the payout link expires in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601). If the recipient doesn't claim the money before then, the payout link expires and is no longer available. The default and maximum value is the date and time of creating the link +… */
export type RevolutBusinessPayoutLinkExpiryDate = string;

export type RevolutBusinessPayoutLinkInitialProps = {
	/** The ID of the payout link. */
	id?: string | null;
	state?: RevolutBusinessPayoutLinkState | null;
	/** The date and time the payout link was created in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601). */
	created_at?: string | null;
	/** The date and time the payout link was last updated in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601). */
	updated_at?: string | null;
	counterparty_name?: RevolutBusinessPayoutLinkCounterpartyName | null;
	/** Indicates whether you chose to save the recipient as your counterparty upon link claim. If `false` then the counterparty will not show up on your counterparties list, for example, when you [retrieve your counterparties](https://developer.revolut.com/docs/api/business#get-counterparties).… */
	save_counterparty?: boolean | null;
	request_id?: RevolutBusinessPayoutLinkRequestId | null;
	expiry_date?: RevolutBusinessPayoutLinkExpiryDate | null;
	payout_methods?: RevolutBusinessPayoutLinkPayoutMethods | null;
	account_id?: RevolutBusinessPayoutLinkAccountId | null;
	amount?: RevolutBusinessPayoutLinkAmount | null;
	currency?: RevolutBusinessCurrency | null;
	/** The URL of the payout link. Returned only for active payout links. */
	url?: string | null;
	reference?: RevolutBusinessPayoutLinkReference | null;
	transfer_reason_code?: RevolutBusinessTransferReasonCode | null;
};

/** The list of payout methods that the recipient can use to claim the payout. */
export type RevolutBusinessPayoutLinkPayoutMethods =
	Array<RevolutBusinessPayoutMethod>;

/** The reference for the payout transaction, provided by the sender. */
export type RevolutBusinessPayoutLinkReference = string;

/** The ID of the request, provided by the sender. */
export type RevolutBusinessPayoutLinkRequestId = string;

/** The state that the payout link is in. Possible states are: | Value | Description | | --- | --- | | **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation).… */
export type RevolutBusinessPayoutLinkState = string;

/** A list of payout links */
export type RevolutBusinessPayoutLinks = Array<RevolutBusinessPayoutLink>;

/** The payout method that the recipient can use to claim the payout. | Value | Description | | --- | --- | | **`revolut`** | Revolut peer-to-peer (P2P) transfer | | **`bank_account`** | External bank transfer | | **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in… */
export type RevolutBusinessPayoutMethod = string;

/** The type of the counterparty. Indicates whether the recipient is an individual or a company. */
export type RevolutBusinessProfileType = string;

/** Successfully created resource. */
export type RevolutBusinessResourceCreatedResponse = {
	/** The ID of the created resource. */
	id?: string | null;
};

export type RevolutBusinessRole = {
	/** The ID of the role. This can be a UUID or other default role such as `OWNER`. */
	id?: string | null;
	/** The name of the role. */
	name?: string | null;
	/** The date and time the role was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the role was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
};

/** A specific fee component. */
export type RevolutBusinessSimpleFee = {
	/** Fee amount in major units. */
	amount?: number | null;
	currency?: RevolutBusinessCurrency | null;
};

/** The [spend program](https://help.revolut.com/business/help/making-paymentsbusiness/spend-controls/setting-card-presets-for-my-team-members/) assigned to the card. :::note To use this property, please contact [Revolut API Support](mailto:api-requests@revolut.com). ::: */
export type RevolutBusinessSpendProgram = {
	/** The name of the spend program. */
	label?: string | null;
};

/** The limit for transactions within a given period. */
export type RevolutBusinessSpendingLimitPeriodic = {
	/** The value of the spending limit. */
	amount?: number | null;
	currency?: RevolutBusinessTransactionLimitCurrency | null;
};

/** The limit for transactions within a given period, including spending limit utilisation. */
export type RevolutBusinessSpendingLimitPeriodicWithUsage =
	RevolutBusinessSpendingLimitPeriodic & {
		/** The amount used within the current spending-limit period, in the same currency and decimal representation as `amount`. Returned only when usage data is available. */
		usage?: number | null;
	};

/** The limit for a single transaction. */
export type RevolutBusinessSpendingLimitSingleTransaction = {
	/** The value of the spending limit. */
	amount?: number | null;
	currency?: RevolutBusinessTransactionLimitCurrency | null;
};

export type RevolutBusinessSpendingLimitsSchema = {
	/** The limit for a single transaction. */
	single?: RevolutBusinessSpendingLimitSingleTransaction | null;
	/** The daily limit for transactions. */
	day?: RevolutBusinessSpendingLimitPeriodic | null;
	/** The weekly limit for transactions. */
	week?: RevolutBusinessSpendingLimitPeriodic | null;
	/** The monthly limit for transactions. */
	month?: RevolutBusinessSpendingLimitPeriodic | null;
	/** The quarterly limit for transactions. */
	quarter?: RevolutBusinessSpendingLimitPeriodic | null;
	/** The yearly limit for transactions. */
	year?: RevolutBusinessSpendingLimitPeriodic | null;
	/** The all-time limit for transactions. */
	all_time?: RevolutBusinessSpendingLimitPeriodic | null;
};

/** All spending limits set for the card, including spending limit utilisation for periodic limits. */
export type RevolutBusinessSpendingLimitsWithUsage = {
	/** The limit for a single transaction. */
	single?: RevolutBusinessSpendingLimitSingleTransaction | null;
	/** The daily limit for transactions. */
	day?: RevolutBusinessSpendingLimitPeriodicWithUsage | null;
	/** The weekly limit for transactions. */
	week?: RevolutBusinessSpendingLimitPeriodicWithUsage | null;
	/** The monthly limit for transactions. */
	month?: RevolutBusinessSpendingLimitPeriodicWithUsage | null;
	/** The quarterly limit for transactions. */
	quarter?: RevolutBusinessSpendingLimitPeriodicWithUsage | null;
	/** The yearly limit for transactions. */
	year?: RevolutBusinessSpendingLimitPeriodicWithUsage | null;
	/** The all-time limit for transactions. */
	all_time?: RevolutBusinessSpendingLimitPeriodicWithUsage | null;
};

export type RevolutBusinessSpendingPeriodSchema = {
	/** The start date (inclusive) of the spending period, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DD`). Uses the [timezone set by the business](https://business.revolut.com/settings/appearance), or defaults to `Europe/London`. */
	start_date?: string | null;
	/** The end date (inclusive) of the spending period, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DD`). Uses the [timezone set by the business](https://business.revolut.com/settings/appearance), or defaults to `Europe/London`. */
	end_date?: string | null;
	/** The action to take after the end date of the spending period. */
	end_date_action?: string | null;
};

/** The supplier creation configuration for your business. */
export type RevolutBusinessSupplierConfigurationResponse = {
	/** Indicates whether suppliers that you create must have a currency set. This is required for some accounting integrations, such as NetSuite, QuickBooks Online, Zoho Books, and Visma eAccounting. */
	currency_required?: boolean | null;
	/** The currencies that your business can use for suppliers. */
	available_currencies?: Array<RevolutBusinessCurrencyItem> | null;
};

/** Details of the accounting integration that manages the supplier. */
export type RevolutBusinessSupplierIntegration = {
	/** The identifier of the integration type that manages the supplier. For example, `NETSUITE`, `QUICKBOOKS_ONLINE`, `XERO2`, or `FREEAGENT`. */
	qualifier?: string | null;
	/** The display name of the integration. */
	name?: string | null;
};

/** A simplified representation of the supplier. For more details, [retrieve the specific supplier](https://developer.revolut.com/docs/api/business#get-supplier) by ID. */
export type RevolutBusinessSupplierListItem = {
	/** The unique ID of the supplier. */
	id?: string | null;
	/** The name of the supplier. */
	name?: string | null;
	state?: RevolutBusinessSupplierState | null;
	/** The date and time the supplier was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the supplier was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The supplier's currency in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format. Absent when the supplier supports multiple currencies. */
	currency?: RevolutBusinessCurrency | null;
	/** The recipients mapped to the supplier. A mapping associates the supplier with a payment recipient from your [counterparties](https://developer.revolut.com/docs/api/business#tag-counterparties). */
	recipients?: Array<RevolutBusinessSupplierRecipient> | null;
	/** The reason for the latest failed export of the supplier to the connected accounting integration. Omitted when unavailable or when the supplier has already been exported. The API can return: | Value | Description | | --- | --- | | **`unsupported_multicurrency`** | The export failed because the… */
	export_failure_reason?: string | null;
};

/** A page of suppliers. */
export type RevolutBusinessSupplierListResponse = {
	/** The list of suppliers in the current page. */
	suppliers?: Array<RevolutBusinessSupplierListItem> | null;
	next_page_token?: RevolutBusinessPageToken | null;
};

/** The team member who created the supplier. */
export type RevolutBusinessSupplierMember = {
	/** The ID of the team member. */
	id?: string | null;
	/** The first name of the team member. */
	first_name?: string | null;
	/** The last name of the team member. */
	last_name?: string | null;
};

/** A recipient mapped to a supplier. */
export type RevolutBusinessSupplierRecipient = {
	/** The ID of your [counterparty](https://developer.revolut.com/docs/api/business#get-counterparty) that the recipient belongs to. */
	counterparty_id?: string | null;
	/** The ID of the recipient (account or card) within the counterparty. */
	recipient_id?: string | null;
	recipient_type?: RevolutBusinessSupplierRecipientType | null;
	/** The name of the recipient. */
	name?: string | null;
};

/** The type of the recipient. The API supports: | Value | Description | | --- | --- | | **`external`** | A recipient bank account belonging to the specified counterparty. | | **`internal`** | A Revolut recipient identified by the profile associated with the counterparty. | | **`card`** | A… */
export type RevolutBusinessSupplierRecipientType = string;

/** The details of a supplier. */
export type RevolutBusinessSupplierResponse = {
	/** The unique ID of the supplier. */
	id?: string | null;
	/** The name of the supplier. */
	name?: string | null;
	state?: RevolutBusinessSupplierState | null;
	/** The identifier of the supplier in the connected accounting integration. Omitted when unavailable. */
	external_id?: string | null;
	/** The date and time the supplier was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the supplier was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The supplier's currency in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format. Absent when the supplier supports multiple currencies. */
	currency?: RevolutBusinessCurrency | null;
	/** Indicates whether the supplier can be mapped to recipients in more than one currency. The value is `true` when the supplier has no currency set and `false` when a currency is set. */
	multi_currency_supported?: boolean | null;
	/** The recipients mapped to the supplier. A mapping associates the supplier with a payment recipient from your [counterparties](https://developer.revolut.com/docs/api/business#tag-counterparties). */
	recipients?: Array<RevolutBusinessSupplierRecipient> | null;
	/** The details of the team member who created the supplier. Omitted when: - The supplier was created through the API, because such a creation is business-scoped and no individual creator is recorded. - The stored creator's identity is no longer available, for example when the team member has left… */
	creator?: RevolutBusinessSupplierMember | null;
	/** The effective contact email of the supplier. The manually added override (`manual_override_email`) takes precedence over the email from the accounting integration. Omitted when neither value exists. */
	email?: string | null;
	/** The manually added contact email override set for the supplier. */
	manual_override_email?: string | null;
	integration?: RevolutBusinessSupplierIntegration | null;
};

/** The state of the supplier. The API can return: | Value | Description | | --- | --- | | **`active`** | The supplier is active. Suppliers created through the API are active immediately. | | **`pending`** | The supplier is awaiting asynchronous creation in the connected accounting system. When the… */
export type RevolutBusinessSupplierState = string;

/** The [tax rate](https://developer.revolut.com/docs/api/business#delete-tax-rate) applied to the expense split. */
export type RevolutBusinessTaxRate = {
	/** The ID of the tax rate. */
	id?: string | null;
	/** The name of the tax. */
	name?: string | null;
	/** The tax rate percentage applied to the taxable amount. For example, `23` for 23%. */
	percentage?: number | null;
};

export type RevolutBusinessTaxRateResponse = {
	/** The unique ID of the tax rate. */
	id?: string | null;
	/** The name of the tax. */
	name?: string | null;
	/** The date and time the tax rate was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the tax rate was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The tax rate percentage applied to the taxable amount. For example, `23` for 23%. :::note You cannot create negative tax rates manually. However, negative tax rates might be synced from your accounting software, if integrated. ::: */
	percentage?: number | null;
};

export type RevolutBusinessTeamMember = {
	/** The ID of the team member. */
	id?: string | null;
	/** The email of the team member. */
	email?: string | null;
	/** The team member's first name. */
	first_name?: string | null;
	/** The team member's last name. */
	last_name?: string | null;
	state?: RevolutBusinessTeamMemberState | null;
	/** The ID of the team member's [role](https://developer.revolut.com/docs/api/business#get-roles). This can be a UUID or other default role such as `Owner`. */
	role_id?: string | null;
	/** The date and time the team member was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the team member was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The ID of the [department](https://developer.revolut.com/docs/api/business#get-departments) the team member is assigned to. */
	department_id?: string | null;
	/** The ID of the team member's manager. */
	manager_id?: string | null;
};

/** The state that the team member is in. */
export type RevolutBusinessTeamMemberState = string;

export type RevolutBusinessTransaction = {
	/** The ID of the transaction. */
	id?: string | null;
	type?: RevolutBusinessTransactionType | null;
	/** The request ID that you provided previously. */
	request_id?: string | null;
	state?: RevolutBusinessTransactionState | null;
	/** The reason code when the transaction `state` is `declined` or `failed`. */
	reason_code?: string | null;
	/** The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the transaction was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. This is required when the transaction `state` is `completed`. */
	completed_at?: string | null;
	/** The scheduled date of the payment, if applicable. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	scheduled_for?: string | null;
	/** The ID of the original transaction to which this transaction is related. Returned, for example, when this transaction is a refund of the related transaction, or for transactions related to cashback. */
	related_transaction_id?: string | null;
	merchant?: RevolutBusinessTransactionMerchant | null;
	/** The payment reference. */
	reference?: string | null;
	/** The legs of the transaction: - For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the GBP account and into the EUR account. - For transactions in other cases, there is only 1 leg. */
	legs?: Array<RevolutBusinessTransactionLeg> | null;
	card?: RevolutBusinessTransactionCard | null;
	/** The authorization code from the card network. Returned for card transactions when the authorization code is available. */
	auth_code?: string | null;
};

/** The details of the card associated with the transaction. */
export type RevolutBusinessTransactionCard = {
	/** The ID of the card. */
	id?: string | null;
	/** The masked card number. */
	card_number?: string | null;
	/** The first name of the cardholder. */
	first_name?: string | null;
	/** The last name of the cardholder. */
	last_name?: string | null;
	/** The phone number of the cardholder in [E.164](https://en.wikipedia.org/wiki/E.164) format. */
	phone?: string | null;
	/** Card references ([`references`](https://developer.revolut.com/docs/api/business#get-card#response)). :::note These are the references that were assigned to the card at the time the transaction was made. Any [update](https://developer.revolut.com/docs/api/business#update-card-references) to card… */
	references?: Array<RevolutBusinessCardReference> | null;
};

export type RevolutBusinessTransactionCounterparty = {
	/** The ID of the counterparty account. */
	account_id?: string | null;
	account_type?: RevolutBusinessTransactionCounterpartyAccountType | null;
	/** The ID of the counterparty. */
	id?: string | null;
};

/** Indicates the type of the account. */
export type RevolutBusinessTransactionCounterpartyAccountType = string;

/** The legs of the transaction: - For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the BGP account and into the EUR account. - For transactions in other cases, there is only 1 leg. */
export type RevolutBusinessTransactionLeg = {
	/** The ID of the leg. */
	leg_id?: string | null;
	/** The amount of the transaction. */
	amount?: number | null;
	/** The amount of the transaction fee. */
	fee?: number | null;
	currency?: RevolutBusinessCurrency | null;
	/** The billing amount for cross-currency payments. */
	bill_amount?: number | null;
	bill_currency?: RevolutBusinessCurrency | null;
	/** The ID of the account that the transaction is associated with. */
	account_id?: string | null;
	counterparty?: RevolutBusinessTransactionCounterparty | null;
	/** The transaction leg purpose. */
	description?: string | null;
	/** The total balance of the account that the transaction is associated with. */
	balance?: number | null;
};

/** The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case. */
export type RevolutBusinessTransactionLimitCurrency = string;

/** The information about the merchant (only for card transactions). */
export type RevolutBusinessTransactionMerchant = {
	/** The ID of the merchant. */
	id?: string | null;
	/** The name of the merchant. If `full_name` is available and merchant mapping applies, this is the cleaned, mapped name. */
	name?: string | null;
	/** The original merchant name supplied by the card network. */
	full_name?: string | null;
	/** The city of the merchant. */
	city?: string | null;
	/** The category code of the merchant. */
	category_code?: string | null;
	country?: RevolutBusinessCountryCodeMerchant | null;
};

/** Indicates the transaction state. Possible values: | Value | Description | | --- | --- | | **`created`** | The transaction has been created and is either processed asynchronously or scheduled for a later time. | | **`pending`** | The transaction is pending until it's being processed. If the… */
export type RevolutBusinessTransactionState = string;

/** Indicates the transaction type. */
export type RevolutBusinessTransactionType = string;

export type RevolutBusinessTransactions = Array<RevolutBusinessTransaction>;

export type RevolutBusinessTransferReason = {
	country?: RevolutBusinessCountryCode | null;
	currency?: RevolutBusinessCurrency | null;
	/** Category name of the transfer reason. */
	code?: string | null;
	/** The description of the given transfer reason. */
	description?: string | null;
};

/** The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. You can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons). If a… */
export type RevolutBusinessTransferReasonCode = string;

export type RevolutBusinessTransferReasons =
	Array<RevolutBusinessTransferReason>;

export type RevolutBusinessTransferResponse = {
	/** The ID of the transaction created. */
	id?: string | null;
	state?: RevolutBusinessTransactionState | null;
	/** The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	completed_at?: string | null;
};

export type RevolutBusinessValidateAccountNameResponse = {
	/** Provider result code, including future codes. */
	result_code: string;
	reason?: { type?: string; code?: string };
	company_name?: string;
	individual_name?: { first_name?: string; last_name?: string };
	name_validation_id?: string;
};

export type RevolutBusinessWebhookV2 = {
	/** The ID of the webhook. */
	id?: string | null;
	/** The valid webhook URL that event notifications are sent to. The supported protocol is `https`. */
	url?: string | null;
	/** The list of event types that you are subscribed to. */
	events?: Array<RevolutBusinessWebhookEventType> | null;
	/** The signing secret for the webhook. */
	signing_secret?: string | null;
};

export type RevolutBusinessWebhookV2Basic = {
	/** The ID of the webhook. */
	id?: string | null;
	/** The valid webhook URL that event notifications are sent to. The supported protocol is `https`. */
	url?: string | null;
	/** The list of event types that you are subscribed to. */
	events?: Array<RevolutBusinessWebhookEventType> | null;
};

/** A webhook event */
export type RevolutBusinessWebhookEvent = {
	/** The ID of the webhook event. */
	id?: string | null;
	/** The date and time the event was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	created_at?: string | null;
	/** The date and time the event was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updated_at?: string | null;
	/** The ID of the webhook for which the event failed. */
	webhook_id?: string | null;
	/** The valid webhook URL that event notifications are sent to. The supported protocol is `https`. */
	webhook_url?: string | null;
	/** The details of the failed event. */
	payload?: Record<string, RevolutBusinessJsonValue> | null;
	/** The date and time the last attempt at the event delivery occurred in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	last_sent_date?: string | null;
};

/** The type of the webhook event to subscribe to. */
export type RevolutBusinessWebhookEventType = string;

export type RevolutBusinessWebhookEvents = Array<RevolutBusinessWebhookEvent>;

export type RevolutBusinessWebhooks = Array<RevolutBusinessWebhookV2Basic>;

export type RevolutBusinessOperationInputs = {
	'accountNames.validate': {
		details: RevolutBusinessValidateAccountNameRequestInput;
	};
	'accountingCategories.create': {
		/** The full name for the accounting category. */
		name: string;
		/** The code name for the accounting category. */
		code: string;
		/** The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item. */
		default_tax_rate_id?: string;
	};
	'accountingCategories.delete': {
		/** The ID of the accounting category to delete. */
		accounting_category_id: string;
	};
	'accountingCategories.get': {
		/** The ID of the accounting category to retrieve. */
		accounting_category_id: string;
	};
	'accountingCategories.list': {
		/** The page size, that is, the maximum number of accounting categories to return per page. To get the next page of results, use `page_token`. */
		limit?: RevolutBusinessLimitInput;
		page_token?: RevolutBusinessPageTokenInput;
	};
	'accountingCategories.update': {
		/** The ID of the accounting category to update. */
		accounting_category_id: string;
		/** The new full name for the accounting category. */
		name?: string;
		/** The new code name for the accounting category. */
		code?: string;
		/** The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item. */
		default_tax_rate_id?: string;
	};
	'accounts.get': {
		/** The ID of the account to retrieve. */
		account_id: string;
	};
	'accounts.list': Record<string, never>;
	'analytics.searchCashflow': {
		from: RevolutBusinessAnalyticsReportingPeriodStartInput;
		to: RevolutBusinessAnalyticsReportingPeriodEndInput;
		aggregation_cycle: RevolutBusinessAnalyticsAggregationCycleInput;
		filter?: RevolutBusinessAnalyticsCashflowFilterInput;
	};
	'analytics.searchIncome': {
		from: RevolutBusinessAnalyticsReportingPeriodStartInput;
		to: RevolutBusinessAnalyticsReportingPeriodEndInput;
		aggregation_cycle: RevolutBusinessAnalyticsAggregationCycleInput;
		filter?: RevolutBusinessAnalyticsIncomeFilterInput;
	};
	'analytics.searchIncomeBreakdown': {
		from: RevolutBusinessAnalyticsReportingPeriodStartInput;
		to: RevolutBusinessAnalyticsReportingPeriodEndInput;
		/** The dimension to group income by. */
		dimension: 'transaction_type' | 'currency';
		filter?: RevolutBusinessAnalyticsIncomeFilterInput;
		limit?: RevolutBusinessLimitInput;
		page_token?: RevolutBusinessAnalyticsPageTokenInput;
	};
	'analytics.searchSpending': {
		from: RevolutBusinessAnalyticsReportingPeriodStartInput;
		to: RevolutBusinessAnalyticsReportingPeriodEndInput;
		aggregation_cycle: RevolutBusinessAnalyticsAggregationCycleInput;
		filter?: RevolutBusinessAnalyticsSpendingFilterInput;
	};
	'analytics.searchSpendingBreakdown': {
		from: RevolutBusinessAnalyticsReportingPeriodStartInput;
		to: RevolutBusinessAnalyticsReportingPeriodEndInput;
		/** The dimension to group spending by. */
		dimension:
			| 'transaction_type'
			| 'merchant_category'
			| 'merchant_country'
			| 'merchant_group'
			| 'team_member'
			| 'currency'
			| 'spend_program';
		filter?: RevolutBusinessAnalyticsSpendingFilterInput;
		limit?: RevolutBusinessLimitInput;
		page_token?: RevolutBusinessAnalyticsPageTokenInput;
	};
	'analytics.searchTotalWealth': {
		from: RevolutBusinessAnalyticsReportingPeriodStartInput;
		to: RevolutBusinessAnalyticsReportingPeriodEndInput;
		filter?: RevolutBusinessAnalyticsTotalWealthFilterInput;
	};
	'analytics.searchTotalWealthBreakdown': {
		from: RevolutBusinessAnalyticsReportingPeriodStartInput;
		to: RevolutBusinessAnalyticsReportingPeriodEndInput;
		/** The dimension to group wealth by: | Dimension value | Example groupings | | --- | --- | | **`asset_type`** | `cash`, `savings_deposits`, `savings_mmf`, `merchant`, `crypto` | | **`asset_group`** | `cash`, `treasury`, `merchant` | */
		dimension: 'asset_type' | 'asset_group';
	};
	'cardInvitations.cancel': {
		/** The ID of the card invitation to cancel. */
		card_invitation_id: string;
	};
	'cardInvitations.create': {
		/** A unique ID of the request that you provide. There is no strict requirement on the format of this ID, but we suggest using v4 UUIDs. :::warning This ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for… */
		request_id: string;
		/** The period after which the card invitation expires if it hasn't been claimed or cancelled. Must be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format. The duration is counted from the card invitation creation. - **Minimum duration:** 1 day (`P1D`) - **Maximum… */
		expiry_period?: string;
		/** The ID of the team member who will be assigned as the holder of the card after the invitation is claimed. :::tip To retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members). ::: */
		holder_id: string;
		/** Specifies the type of the card. Must be set to `true`, as with the API, you can create only virtual cards. :::tip To create physical cards, use the [Revolut Business app](https://business.revolut.com). ::: */
		virtual: true;
		/** The label for the card to be issued, displayed in the UI to help distinguish between cards. If not specified, the default label will be set according to the card's type. For card invitations created via API, it's always `Virtual`. */
		label?: string;
		/** All spending limits set for the card. You can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time. If you try to specify 2 periodic limits at a time, it will result in an error. */
		spending_limits?: RevolutBusinessSpendingLimitsSchemaInput;
		/** The controls for the card's spending period. They let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date. If specified, you must provide at least one of these: - `start_date` - `end_date` together with `end_date_action` The… */
		spending_period?: RevolutBusinessSpendingPeriodSchemaInput;
		/** The list of merchant categories to be available for card spending. If not specified, all categories will be allowed. */
		categories?: Array<RevolutBusinessBusinessMerchantCategoryInput>;
		/** The merchant-level controls for card spending. They let you block or allow the card to only transact with specific merchants. */
		merchant_controls?: RevolutBusinessMerchantControlsSchemaInput;
		/** Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs). :::tip MCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for… */
		mcc_controls?: RevolutBusinessMccControlsSchemaInput;
		/** Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes. */
		countries?: Array<string>;
		/** The list of accounts to link to the card. If not specified, all accounts will be linked. To retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts). */
		accounts?: Array<string>;
	};
	'cardInvitations.get': {
		/** The ID of the card invitation. */
		card_invitation_id: string;
	};
	'cardInvitations.list': {
		/** Retrieves only card invitations created before this timestamp (`created_at` < `created_before`). Used for pagination. The default value is the current date and time at which you are calling the endpoint. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		created_before?: string;
		/** The maximum number of card invitations to return per page. To get to the next page, make a new request and use the `created_at` date of the last card invitation returned in the previous response as the value for `created_before`. */
		limit?: number;
		/** Retrieves card invitations filtered by the specified state(s). To specify multiple values, follow this pattern: `state={VALUE1}&state={VALUE2}`. If not provided, all states are returned. */
		state?: Array<RevolutBusinessCardInvitationStateInput>;
	};
	'cardInvitations.update': {
		/** The ID of the card invitation. */
		card_invitation_id: string;
		/** The label of the card. Cards without labels are not allowed. If set to `null`, the default label will be set according to the card's type. :::tip[Default labels] For virtual cards, the default label is `Virtual`. For physical cards, depending on the type, it can be, for example, `Standard` or… */
		label?: string | null;
		/** All spending limits to be set for the card. You can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time. If you try to specify 2 periodic limits at a time, it will result in an error. Use `null` as the value for a specific limit to… */
		spending_limits?: RevolutBusinessSpendingLimitsUpdateInput | null;
		/** The controls for the card's spending period. They let you set or modify the dates when the card should become available or unavailable for spending, and define what happens after the end date. If specified, you must provide at least one of these: - `start_date` - `end_date` together with… */
		spending_period?: RevolutBusinessSpendingPeriodUpdateInput | null;
		/** The list of merchant categories to be available for card spending. Use `null` to erase the value and reset to empty (all categories will be allowed). */
		categories?: Array<RevolutBusinessBusinessMerchantCategoryInput> | null;
		/** The merchant-level controls for card spending. They let you block or allow the card to only transact with specific merchants. */
		merchant_controls?: RevolutBusinessMerchantControlsSchemaInput;
		mcc_controls?: RevolutBusinessNullableMccControlsSchemaInput;
		/** The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes. */
		countries?: Array<string>;
		/** The list of accounts to link to the card. If not specified, all accounts will be linked. To retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts). */
		accounts?: Array<string>;
	};
	'cards.create': {
		/** A unique ID of the request that you provide. There is no strict requirement on the format of this ID, but we suggest using v4 UUIDs. :::warning This ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for… */
		request_id: string;
		/** The ID of the team member to assign as the holder of the card. :::tip To retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members). ::: For virtual cards (`virtual=true`), this field is optional. If not provided, the… */
		holder_id?: string;
		/** The list of [contacts](https://help.revolut.com/business/help/cards/more-on-cards/company-cards/) for the card. Up to 5 team members sharing the card, much like co-holders. Can be [edited](https://developer.revolut.com/docs/api/business#update-card-contacts). Allowed only for [company… */
		contact_ids?: Array<string>;
		/** The card product offered by the card provider for this card. In other words, the program that the card is issued under. Provided only for virtual cards with no holder ID (`virtual=true`, and `holder_id` not specified): - **Required** for [auto-issued… */
		product?: {
			/** The code of the card product. */
			code: string;
		};
		/** Specifies the type of the card. Must be set to `true`, as with the API, you can create only virtual cards. :::tip To create a physical card, use the [Revolut Business app](https://business.revolut.com). ::: */
		virtual: true;
		/** The label for the issued card, displayed in the UI to help distinguish between cards. If not specified, no label will be added. */
		label?: string;
		/** References for the card. Up to 5 name-value pairs assigned to the card for tracking. :::info Each time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track… */
		references?: RevolutBusinessCardReferencesInput;
		/** All spending limits set for the card. You can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time. If you try to specify 2 periodic limits at a time, it will result in an error. */
		spending_limits?: RevolutBusinessSpendingLimitsSchemaInput;
		/** The controls for the card's spending period. They let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date. If specified, you must provide at least one of these: - `start_date` - `end_date` together with `end_date_action` The… */
		spending_period?: RevolutBusinessSpendingPeriodSchemaInput;
		/** The list of merchant categories to be available for card spending. If not specified, all categories will be allowed. */
		categories?: Array<RevolutBusinessBusinessMerchantCategoryInput>;
		/** The merchant-level controls for card spending. They let you block or allow the card to only transact with specific merchants. */
		merchant_controls?: RevolutBusinessMerchantControlsSchemaInput;
		/** Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs). :::tip MCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for… */
		mcc_controls?: RevolutBusinessMccControlsSchemaInput;
		/** Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes. */
		countries?: Array<string>;
		/** The list of accounts to link to the card. If not specified, all accounts will be linked. To retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts). */
		accounts?: Array<string>;
	};
	'cards.delete': {
		/** The ID of the card. */
		card_id: string;
	};
	'cards.freeze': {
		/** The ID of the card to freeze. */
		card_id: string;
	};
	'cards.get': {
		/** The ID of the card. */
		card_id: string;
	};
	'cards.list': {
		/** Retrieves cards with `created_at` > `created_after`. Must be earlier than `created_before`, or the current date and time if `created_before` is not specified. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. The time component is optional — if you omit it, it defaults to… */
		created_after?: string;
		/** Retrieves cards with `created_at` < `created_before`. The default value is the current date and time at which you are calling the endpoint. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. The time component is optional — if you omit it, it defaults to `T00:00:00.000000Z`. */
		created_before?: string;
		/** The maximum number of cards to return per page. To get to the next page, make a new request and use the `created_at` date of the last card returned in the previous response as the value for `created_before`. */
		limit?: number;
	};
	'cards.lock': {
		/** The ID of the card to lock. */
		card_id: string;
	};
	'cards.replaceContacts': {
		/** The ID of the card whose contacts should be updated. */
		card_id: string;
		contact_ids: RevolutBusinessCardContactsInput;
	};
	'cards.replaceReferences': {
		/** The ID of the card whose references should be amended. */
		card_id: string;
		references: RevolutBusinessCardReferencesInput;
	};
	'cards.unfreeze': {
		/** The ID of the card to unfreeze. */
		card_id: string;
	};
	'cards.unlock': {
		/** The ID of the card to unlock. */
		card_id: string;
	};
	'cards.update': {
		/** The ID of the card. */
		card_id: string;
		/** The label of the card. */
		label?: string;
		/** All spending limits set for the card. You can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time. If you try to specify 2 periodic limits at a time, it will result in an error. Use `null` as the value for a specific limit to erase… */
		spending_limits?: RevolutBusinessSpendingLimitsUpdateInput | null;
		/** The controls for the card's spending period. They let you set or modify the dates when the card becomes available or unavailable for spending, and define what happens after the end date. If specified, you must provide at least one of these: - `start_date` - `end_date` together with… */
		spending_period?: RevolutBusinessSpendingPeriodUpdateInput | null;
		/** The list of merchant categories that will be available for card spending. Use `null` to erase the value and reset to empty (all categories will be allowed). */
		categories?: Array<RevolutBusinessBusinessMerchantCategoryInput> | null;
		/** The merchant-level controls for card spending. They let you block or allow the card to only transact with specific merchants. */
		merchant_controls?: RevolutBusinessMerchantControlsSchemaInput;
		mcc_controls?: RevolutBusinessNullableMccControlsSchemaInput;
		/** The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes. */
		countries?: Array<string>;
		/** The list of accounts to link to the card. If not specified, all accounts will be linked. To retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts). */
		accounts?: Array<string>;
	};
	'counterparties.create': {
		/** The type of the Revolut profile. Indicates whether the counterparty is a personal or business account. Provide it when adding a Revolut counterparty via Revtag. */
		profile_type?: 'personal' | 'business';
		/** The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty to add. */
		revtag?: string;
		/** The name of the counterparty, provided when the counterparty is being added via **Revtag**. If specified, `individual_name` and `company_name` must be empty. :::note The name that you provide must match or closely match the actual name associated with the account that you're trying to add.… */
		name?: string;
		/** The name of the counterparty, provided when the counterparty is a **company** (business account type) and is **not** being added via Revtag. If specified, `individual_name` and `name` must be empty. :::warning The `company_name` must contain at least 2 letters (not just characters). For example,… */
		company_name?: string;
		individual_name?: RevolutBusinessIndividualNameInput;
		bank_country?: RevolutBusinessBankCountryCodeInput;
		currency?: RevolutBusinessCurrencyInput;
		/** The bank account number of the counterparty. */
		account_no?: string;
		/** The IBAN number of the counterparty's account. This field is displayed for IBAN countries. */
		iban?: string;
		/** The sort code of the counterparty's account. This field is required for GBP accounts. */
		sort_code?: string;
		/** The routing number of the counterparty's account. This field is required for USD accounts. */
		routing_number?: string;
		/** The BIC number of the counterparty's account. This field is required for non-SEPA IBAN/SWIFT. */
		bic?: string;
		/** The CLABE number of the counterparty's account. This field is required for SWIFT MX. */
		clabe?: string;
		/** The IFSC number of the counterparty's account. This field is required for INR accounts. */
		ifsc?: string;
		/** The BSB number of the counterparty's account. This field is required for AUD accounts. */
		bsb_code?: string;
		address?: RevolutBusinessBeneficiaryAddressInput;
		/** Routing method for US USD transfers. When omitted, defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. Required when `bank_country` is `US` and the desired routing method differs from the default. */
		route?: 'ach' | 'fedwire' | 'swift';
		/** Brazilian bank identification code (COMPE). Required for BR counterparties. */
		bank_number?: string;
		/** Brazilian branch (agência) code. Required for BR counterparties. */
		branch_code?: string;
		/** Bank account type. Defaults to `checking` for US ACH transfers when omitted. Required for BR, CO, and CL counterparties. */
		account_type?: 'checking' | 'savings';
		/** Tax identification number. Required and routed based on `bank_country` and recipient type: | Country | Recipient type | Tax ID type | Format | Example |… */
		tax_id?: string;
		/** National identification number. Required when `bank_country` is `CO` and `profile_type` is `personal`, must specify Colombian Cédula de Ciudadanía. */
		national_id?: string;
		/** The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format. - For internal (Revolut) counterparties: the recipient's Revolut phone number used to look them up. - For external counterparties in CO, KR, and LK: the bank account phone number. Required when… */
		phone?: string;
		/** Company registration number. Required for business LK counterparties (`profile_type`: `business`). */
		business_registration_id?: string;
	};
	'counterparties.delete': {
		/** The ID of the counterparty to delete. */
		counterparty_id: string;
	};
	'counterparties.get': {
		/** The ID of the counterparty to retrieve. */
		counterparty_id: string;
	};
	'counterparties.getRequirements': {
		/** The country where the counterparty's bank account is located. */
		country: RevolutBusinessBankCountryCodeInput;
		/** The currency of the counterparty's bank account. */
		currency: RevolutBusinessCurrencyInput;
		/** The type of the counterparty profile. Indicates whether the counterparty is a personal or business account. */
		recipient_type: 'personal' | 'business';
		/** The routing method for the corridor. When omitted, the response includes fields for the default route. For example, for USD to US, the default is `ach`. */
		route?: string;
	};
	'counterparties.list': {
		/** The name of the counterparty to retrieve. It does not need to be an exact match, partial match is also supported. :::note Special characters must be properly URL-encoded. ::: */
		name?: string;
		/** The exact account number of the counterparty to retrieve. */
		account_no?: string;
		/** The exact sort code of the counterparty to retrieve. Only allowed in combination with the `account_no` parameter. */
		sort_code?: string;
		/** The exact IBAN of the counterparty to retrieve. */
		iban?: string;
		/** The exact BIC of the counterparty to retrieve. Only allowed in combination with the `iban` parameter. */
		bic?: string;
		/** Retrieves counterparties with `created_at` < `created_before`. The default value is the current date and time at which you are calling the endpoint. Provide it in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		created_before?: string;
		/** The maximum number of counterparties returned per page. To get to the next page, make a new request and use the `created_at` date of the last counterparty returned in the previous response as the value for `created_before`. */
		limit?: number;
	};
	'counterparties.listCountries': Record<string, never>;
	'counterparties.updatePaymentMethod': {
		/** The ID of the counterparty. */
		counterparty_id: string;
		/** The ID of the payment method to update. To get the `payment_method_id` for the bank account, [retrieve the counterparty](https://developer.revolut.com/docs/api/business#get-counterparty) and use the `id` from the `accounts` array in the response. */
		payment_method_id: string;
		address: RevolutBusinessUpdateCounterpartyPaymentMethodAddressInput;
	};
	'departments.create': {
		/** The name of the department. */
		name: string;
	};
	'departments.delete': {
		/** The ID of the department to delete. */
		department_id: string;
	};
	'departments.get': {
		/** The ID of the department to retrieve. */
		department_id: string;
	};
	'departments.list': {
		/** The maximum number of departments returned per page. To get to the next page, use the `next_page_token` from the previous response. */
		limit?: number;
		page_token?: RevolutBusinessPageTokenInput;
	};
	'departments.update': {
		/** The ID of the department to update. */
		department_id: string;
		/** The new name for the department. */
		name: string;
	};
	'exchange.convert': {
		from: RevolutBusinessExchangePartFromInput;
		to: RevolutBusinessExchangePartToInput;
		/** The reference for the exchange transaction, provided by you. It helps you to identify the transaction if you want to look it up later. */
		reference?: string;
		/** The ID of the request, provided by you. It helps you identify the transaction in your system. :::warning To ensure that an exchange transaction is not processed multiple times if there are network or system errors, the same `request_id` should be used for requests related to the same… */
		request_id: string;
		exchange_reason_code?: RevolutBusinessExchangeReasonCodeInput;
	};
	'exchange.getRate': {
		/** The currency that you exchange from in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format. */
		from: RevolutBusinessCurrencyInput;
		/** The amount of the currency to exchange **from**. The default value is `1.00`. */
		amount?: number;
		/** The currency that you exchange to in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format. */
		to: RevolutBusinessCurrencyInput;
	};
	'exchange.listReasons': Record<string, never>;
	'expenses.get': {
		/** The ID of the expense to retrieve. */
		expense_id: string;
	};
	'expenses.list': {
		/** The date and time to retrieve the expenses from, including this date-time. Corresponds to the value of `expense_date`. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Used also for pagination. To get back to the previous page of results, make a new request and use the… */
		from?: string;
		/** The date and time to retrieve the expenses to, excluding this date-time. Corresponds to the value of `expense_date`. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. The default value is the date and time at which you're calling the endpoint. Used also for pagination. To… */
		to?: string;
		/** The maximum number of the expenses to retrieve per page. To get the next page of results, make a new request and use the `expense_date` value from the last item of the previous page as the value for the `to` parameter. */
		count?: number;
		/** Retrieves the expenses in the specified state. */
		state?:
			| 'missing_info'
			| 'awaiting_review'
			| 'reverted'
			| 'pending_reimbursement'
			| 'refund_requested'
			| 'refunded'
			| 'approved'
			| 'rejected';
		/** The type of the transaction related to the expense. If provided, only expenses with transactions of this type are returned. */
		transaction_type?:
			| 'atm'
			| 'card_payment'
			| 'fee'
			| 'transfer'
			| 'external'
			| 'mileage_reimbursement'
			| 'rev_payment';
	};
	'labelGroups.create': {
		/** The name for the new label group. */
		name: string;
		/** The labels to create in the new group. The maximum number of labels you can create for a new group is 200. If you need to add more, you can add them later by [creating new labels individually](https://developer.revolut.com/docs/api/business#create-label). */
		labels: Array<RevolutBusinessCreateLabelRequestInput>;
	};
	'labelGroups.delete': {
		/** The ID of the label group to delete. */
		group_id: string;
	};
	'labelGroups.get': {
		/** The ID of the label group to retrieve. */
		group_id: string;
	};
	'labelGroups.list': {
		/** The page size, that is, the maximum number of label groups to return per page. To get the next page of results, use `page_token`. */
		limit?: RevolutBusinessLimitInput;
		page_token?: RevolutBusinessPageTokenInput;
	};
	'labelGroups.update': {
		/** The ID of the label group to update. */
		group_id: string;
		/** The new name for the label group. */
		name: string;
	};
	'labels.create': {
		/** The ID of the label group to which to add the new label. */
		group_id: string;
		/** The name for the new label. */
		name: string;
	};
	'labels.delete': {
		/** The ID of the label group to which the label belongs. */
		group_id: string;
		/** The ID of the label to delete. */
		label_id: string;
	};
	'labels.list': {
		/** The ID of the label group from which to retrieve labels. */
		group_id: string;
		/** The page size, that is, the maximum number of labels to return per page. To get the next page of results, use `page_token`. */
		limit?: RevolutBusinessLimitInput;
		page_token?: RevolutBusinessPageTokenInput;
	};
	'labels.update': {
		/** The ID of the label group to which the label belongs. */
		group_id: string;
		/** The ID of the label to update. */
		label_id: string;
		/** The new name for the label. */
		name: string;
	};
	'paymentDrafts.addPayment': {
		/** The ID of the payment draft to add the payment to. */
		payment_draft_id: string;
		/** The ID of the account to pay from. :::note You can specify only one account ID for multiple payments in the same payment draft. ::: */
		account_id: string;
		receiver: RevolutBusinessPaymentReceiverInput;
		/** The amount of the payment. */
		amount: number;
		currency: RevolutBusinessCurrencyInput;
		/** The reference for the payment. A piece of text or number you provide to help identify what the payment relates to. It can be used, for example, for reconciliation or tracking purposes. You might include an invoice number, account or transaction ID, or any other reference meaningful to you. */
		reference: string;
		/** The party that should bear the transaction fees related to the selected transaction route if applied. Possible options are: | Value | Description | | --- | --- | | **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the… */
		charge_bearer?: 'shared' | 'debtor';
		transfer_reason_code?: RevolutBusinessTransferReasonCodeInput;
	};
	'paymentDrafts.create': {
		/** The title of the payment draft. */
		title?: string;
		/** The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		schedule_for?: string;
		/** The details of the payment(s) to be made. */
		payments: Array<RevolutBusinessPaymentRequestInput>;
	};
	'paymentDrafts.delete': {
		/** The ID of the payment draft to delete. */
		payment_draft_id: string;
	};
	'paymentDrafts.deletePayment': {
		/** The ID of the payment draft that contains the payment. */
		payment_draft_id: string;
		/** The ID of the payment to delete. */
		payment_id: string;
	};
	'paymentDrafts.get': {
		/** The ID of the payment draft to retrieve. */
		payment_draft_id: string;
	};
	'paymentDrafts.list': {
		/** Filter payment drafts by the source from which they were created. | Value | Description | | --- | --- | | **`api`** | Only drafts created with the API (excluding the [Draft payment](https://developer.revolut.com/docs/api/open-banking#tag-draft-payment) endpoints). | | **`integration`** | Drafts… */
		source?: 'api' | 'integration' | 'email' | 'all';
	};
	'paymentDrafts.update': {
		/** The ID of the payment draft to update. */
		payment_draft_id: string;
		/** The title of the payment draft. To clear the title, provide `null`. */
		title?: string | null;
		/** The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. :::note The date must be in the future. ::: To clear the scheduled date, provide `null`. */
		schedule_for?: string | null;
	};
	'paymentDrafts.updatePayment': {
		/** The ID of the payment draft that contains the payment. */
		payment_draft_id: string;
		/** The ID of the payment to update. */
		payment_id: string;
		receiver?: RevolutBusinessPaymentReceiverInput;
		/** The amount of the payment. */
		amount?: number;
		currency?: RevolutBusinessCurrencyInput;
		/** The reference for the payment. A piece of text or number you provide to help identify what the payment relates to. It can be used, for example, for reconciliation or tracking purposes. */
		reference?: string;
		/** The party that should bear the transaction fees related to the selected transaction route if applied. | Value | Description | | --- | --- | | **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. | | **`debtor`** | Also known as **OUR**.… */
		charge_bearer?: 'shared' | 'debtor' | null;
		transfer_reason_code?: RevolutBusinessTransferReasonCodeInput;
	};
	'payments.create': {
		/** A unique identifier for the transaction, provided by you. This is used for idempotency to prevent duplicate payments. There are no strict format requirements, but we recommend using UUID v4 values. :::tip[Retrying requests safely with idempotency] If you do not receive a response (for example,… */
		request_id: string;
		/** The ID of the account that you send the funds from. */
		account_id: string;
		receiver: RevolutBusinessPaymentReceiverInput;
		/** The amount to transfer. */
		amount: number;
		currency: RevolutBusinessCurrencyInput;
		/** The reference for the payment. - For **BRL**\/**KRW**\/**VND**\/**COP**\/**LKR**\/**CLP**\/**NPR** company transfers, and all **INR** transfers: This field must specify the commercial invoice number. - For other corridors: A piece of text or number you provide to help identify what the payment… */
		reference?: string;
		charge_bearer?: RevolutBusinessChargeBearerInput;
		transfer_reason_code?: RevolutBusinessTransferReasonCodeInput;
		exchange_reason_code?: RevolutBusinessExchangeReasonCodeInput;
		/** Fiscal code of the payer, required for payments to Romanian tax authority beneficiaries (counterparty BIC: `TREZROBUXXX`). The business's own tax identification number (TIN) is attached automatically from the business profile. */
		fiscal_code?: string;
		/** The identifier returned by a preceding [account name validation (CoP)](https://developer.revolut.com/docs/api/business#validate-account-name) check. Pass this to link the CoP check to the payment, preventing rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24… */
		name_validation_id?: string;
	};
	'payments.getQuote': {
		/** The ID of the account from which the transfer will be made. */
		account_id: string;
		receiver: RevolutBusinessPaymentReceiverInput;
		/** The transfer amount in major units. */
		amount: number;
		currency: RevolutBusinessCurrencyInput;
		charge_bearer?: RevolutBusinessChargeBearerInput;
		transfer_reason_code?: RevolutBusinessTransferReasonCodeInput;
		exchange_reason_code?: RevolutBusinessExchangeReasonCodeInput;
	};
	'payments.getRequirements': {
		/** The ID of the account from which the transfer will be made. */
		account_id: string;
		receiver: RevolutBusinessPaymentReceiverInput;
	};
	'payoutLinks.cancel': {
		/** The ID of the link to cancel. */
		payout_link_id: string;
	};
	'payoutLinks.create': {
		counterparty_name: RevolutBusinessPayoutLinkCounterpartyNameInput;
		/** Indicates whether to save the recipient as your counterparty upon link claim. If `false` then the counterparty will not show up on your counterparties list, for example, when you retrieve your counterparties. However, you will still be able to retrieve this counterparty by its ID. If you don't… */
		save_counterparty?: boolean;
		/** The ID of the request, provided by the sender. :::warning To ensure that a link payment is not processed multiple times if there are network or system errors, the same `request_id` should be used for requests related to the same link. ::: */
		request_id: RevolutBusinessPayoutLinkRequestIdInput;
		account_id: RevolutBusinessPayoutLinkAccountIdInput;
		amount: RevolutBusinessPayoutLinkAmountInput;
		currency: RevolutBusinessCurrencyInput;
		/** The reference for the payout link. A piece of text or number you provide to help identify what the payment relates to. It can be used, for example, for reconciliation or tracking purposes. You might include an invoice number, account or transaction ID, or any other reference meaningful to you or… */
		reference: string;
		payout_methods?: RevolutBusinessPayoutLinkPayoutMethodsInput;
		expiry_period?: RevolutBusinessPayoutLinkExpiryPeriodInput;
		transfer_reason_code?: RevolutBusinessTransferReasonCodeInput;
	};
	'payoutLinks.get': {
		/** The ID of the link to retrieve. */
		payout_link_id: string;
	};
	'payoutLinks.list': {
		/** Retrieves links in the specified state(s). Use for filtering. To specify multiple values, follow this pattern: `state={VALUE1}&state={VALUE2}`. */
		state?: Array<RevolutBusinessPayoutLinkStateInput>;
		/** Retrieves links with `created_at` < `created_before`. The default value is the current date and time at which you are calling the endpoint. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		created_before?: string;
		/** The maximum number of links returned per page. To get to the next page, make a new request and use the `created_at` date of the last payout link returned in the previous response as the value for `created_before`. */
		limit?: number;
	};
	'roles.list': {
		/** Retrieves roles with `created_at` < `created_before`. The default value is the current date and time at which you are calling the endpoint. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		created_before?: string;
		/** The maximum number of roles returned per page. To get to the next page, make a new request and use the `created_at` date of the last role returned in the previous response as the value for `created_before`. */
		limit?: number;
	};
	'sandbox.topUp': {
		/** The ID of the account that you want to top up. */
		account_id: string;
		/** The amount with which you want to top up the account. */
		amount: number;
		/** The currency of the account that you want to top up. */
		currency: RevolutBusinessCurrencyInput;
		/** A short description for your top up. */
		reference?: string;
		/** The state to which you want to set the top-up transaction. */
		state?: 'pending' | 'completed' | 'reverted' | 'failed';
	};
	'sandbox.updateTransfer': {
		/** The ID of the transfer whose state you want to update. */
		id: string;
		/** Indicates the transaction state update. Possible values: - `complete` - Transaction is successfully processed. - `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible. - `decline` -… */
		action: 'complete' | 'revert' | 'decline' | 'fail';
	};
	'suppliers.archive': {
		/** The ID of the supplier to archive. */
		id: string;
	};
	'suppliers.create': {
		/** A unique key for this supplier creation, provided as a UUID and scoped to your business. Each key can create only one supplier. Reusing a previously used key returns a `409` error, regardless of the request payload. A used key remains consumed, including after the created supplier is archived.… */
		idempotencyKey: string;
		/** The name of the supplier. Must be unique among your active suppliers. */
		name: string;
		/** The recipient mappings to assign to the supplier. A mapping associates the supplier with a payment recipient from your [counterparties](https://developer.revolut.com/docs/api/business#tag-counterparties). You can replace the whole mapping set later with the [replace recipient mappings… */
		recipients: Array<{
			/** The ID of the counterparty that the recipient belongs to. The counterparty must belong to your business. */
			counterparty_id: string;
			/** The ID of the recipient (account or card) within the counterparty. */
			recipient_id: string;
			recipient_type: RevolutBusinessSupplierRecipientTypeInput;
		}>;
		/** The manually added contact email override for the supplier. Takes precedence over the contact email provided by the connected accounting integration. When set, the value appears in both `email` and `manual_override_email` in the response. Omit the field or send `null` for no override on creation. */
		email?: string | null;
		/** The currency to set for the supplier. Only applies when your business configuration requires a currency (`currency_required` is `true` in the [supplier creation configuration](https://developer.revolut.com/docs/api/business#get-supplier-configuration)). If your business does not require a… */
		currency?: RevolutBusinessCurrencyInput;
		/** Set to `true` to move recipient mappings that conflict with the supplier's currency from another supplier to this one, instead of returning a conflict. The other supplier keeps its mappings in non-conflicting currencies. */
		reassign?: boolean;
	};
	'suppliers.get': {
		/** The ID of the supplier to retrieve. */
		id: string;
	};
	'suppliers.getConfiguration': Record<string, never>;
	'suppliers.list': {
		/** The page size, that is, the maximum number of suppliers to return per page. To get the next page of results, use `page_token`. */
		limit?: RevolutBusinessLimitInput;
		page_token?: RevolutBusinessPageTokenInput;
		/** Retrieves only suppliers created at or after this timestamp (`created_at` >= `from`). Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		from?: string;
		/** Retrieves only suppliers created at or before this timestamp (`created_at` <= `to`). Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		to?: string;
		/** Retrieves suppliers filtered by the specified currencies. The filter matches the currency assigned to the supplier, so suppliers that support multiple currencies are **not** matched. To specify multiple values, follow this pattern: `currency={VALUE1}&currency={VALUE2}`. */
		currency?: Array<RevolutBusinessCurrencyItemInput>;
		/** The ID of the counterparty whose recipients you want to look up. Must be provided together with `recipient_id` and `recipient_type`. */
		counterparty_id?: string;
		/** The ID of the recipient to look up. Must be provided together with `counterparty_id` and `recipient_type`. */
		recipient_id?: string;
		/** The type of the recipient to look up. Must be provided together with `counterparty_id` and `recipient_id`. The API supports: | Value | Description | | --- | --- | | **`external`** | A recipient bank account belonging to the specified counterparty. | | **`internal`** | A Revolut recipient… */
		recipient_type?: 'external' | 'internal' | 'card' | 'biller' | 'pix';
	};
	'suppliers.replaceRecipients': {
		/** The ID of the supplier whose recipients you want to replace. */
		id: string;
		/** The **complete new** recipient mapping set, up to 100 entries before deduplication. Duplicate recipients are deduplicated. Send an empty array to remove all mappings from the supplier. */
		recipients: Array<RevolutBusinessSupplierRecipientReferenceInput>;
		/** Set to `true` to move recipient mappings that conflict with the supplier's currency from another supplier to this one, instead of returning a conflict. The other supplier keeps its mappings in non-conflicting currencies. When omitted or `null`, this defaults to `false`. */
		reassign?: boolean | null;
	};
	'suppliers.search': {
		/** The filters to apply to the search. */
		filter: {
			/** The partial supplier name to search for. The match is case-insensitive. */
			name: string;
			/** Restricts the search to suppliers with the given currencies. The filter matches the currency assigned to the supplier, so suppliers that support multiple currencies are **not** matched. */
			currency?: Array<RevolutBusinessCurrencyItemInput>;
			/** The creation date range to filter by. */
			created_at?: {
				/** The start of the creation date range to filter by (inclusive), in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
				from?: string;
				/** The end of the creation date range to filter by (inclusive), in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
				to?: string;
			};
		};
		limit?: RevolutBusinessLimitInput;
		page_token?: RevolutBusinessPageTokenInput;
	};
	'suppliers.update': {
		/** The ID of the supplier to update. */
		id: string;
		/** The new name of the supplier. Must be unique among your active suppliers. */
		name?: string;
		/** The manually added contact email override for the supplier. When set, the value appears in both `email` and `manual_override_email` in the response. Send an explicit `null` value to clear the override; `email` then falls back to the stored supplier email, if available. Omitting the field… */
		email?: string | null;
	};
	'taxRates.create': {
		/** The name of the tax. */
		name: string;
		/** The tax rate percentage applied to the taxable amount. For example, `23` for 23%. */
		percentage: number;
	};
	'taxRates.delete': {
		/** The ID of the tax rate to delete. */
		tax_rate_id: string;
	};
	'taxRates.get': {
		/** The ID of the tax rate to retrieve. */
		tax_rate_id: string;
	};
	'taxRates.list': {
		/** The page size, that is, the maximum number of tax rates to return per page. To get the next page of results, use `page_token`. */
		limit?: number;
		page_token?: RevolutBusinessPageTokenInput;
	};
	'taxRates.update': {
		/** The ID of the tax rate to update. */
		tax_rate_id: string;
		/** The new name for the tax rate. */
		name?: string;
	};
	'teamMembers.assignDepartment': {
		/** The ID of the team member to assign the department to. */
		team_member_id: string;
		/** The ID of the department to assign to the team member. */
		department_id: string;
	};
	'teamMembers.assignManager': {
		/** The ID of the team member to assign the manager to. */
		team_member_id: string;
		/** The ID of the manager to assign to the team member. */
		manager_id: string;
	};
	'teamMembers.delete': {
		/** The ID of the team member to delete. */
		team_member_id: string;
	};
	'teamMembers.get': {
		/** The ID of the team member to retrieve. */
		team_member_id: string;
	};
	'teamMembers.invite': {
		/** The email address of the invited member. */
		email: string;
		/** The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member. */
		role_id: string;
	};
	'teamMembers.list': {
		/** Retrieves team members with `created_at` < `created_before`. The default value is the current date and time at which you are calling the endpoint. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		created_before?: string;
		/** The maximum number of team members returned per page. To get to the next page, make a new request and use the `created_at` date of the last team member returned in the previous response as the value for `created_before`. */
		limit?: number;
	};
	'teamMembers.suspend': {
		/** The ID of the team member to suspend. */
		team_member_id: string;
	};
	'teamMembers.unassignDepartment': {
		/** The ID of the team member to remove the department from. */
		team_member_id: string;
	};
	'teamMembers.unassignManager': {
		/** The ID of the team member to remove the manager from. */
		team_member_id: string;
	};
	'teamMembers.unsuspend': {
		/** The ID of the team member to unsuspend. */
		team_member_id: string;
	};
	'teamMembers.updateRole': {
		/** The ID of the team member whose role to update. */
		team_member_id: string;
		/** The ID of the role to assign to the team member. For default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name. For custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles). */
		role_id: string;
	};
	'transactions.get': {
		/** The unique ID of the transaction. :::warning [Request ID deprecation] If `id_type=request_id` is provided, set this field to the request ID from payment creation instead of the transaction ID. This behavior is deprecated and will be removed in a future release. Use [`GET… */
		id: string;
		/** The type of ID to retrieve the transaction by. :::warning [Deprecated] This field is now deprecated and will be removed in a future release. To retrieve transactions by their unique transaction ID, use this endpoint. To retrieve transactions by request ID, use the [`GET… */
		id_type?: 'request_id';
	};
	'transactions.list': {
		/** The date and time you retrieve the historical transactions from, including this date-time. Corresponds to the `created_at` value of the transaction. Accepts a full date-time, for example `2026-01-01T09:15:15.406Z`, or a date, for example `2026-01-01`. Used also for pagination. To get back to the… */
		from?: string;
		/** The date and time you retrieve the historical transactions to, excluding this date-time. Corresponds to the `created_at` value of the transaction. Accepts a full date-time, for example `2026-01-01T09:15:15.406Z`, or a date, for example `2026-01-01`. The default value is the date and time at… */
		to?: string;
		/** The ID of the account */
		account?: string;
		/** The maximum number of the historical transactions to retrieve per page. To get the next page of results, make a new request and use the `created_at` date from the last item of the previous page as the value for the `to` parameter. */
		count?: number;
		/** The type of the historical transactions to retrieve. */
		type?: RevolutBusinessTransactionTypeInput;
		/** The request ID provided when the transaction was created. Lets you filter transactions related to that ID. When provided, the `from` query parameter is also required, and the search interval must not exceed 14 days. For older transactions, adjust the `to` parameter as well. */
		request_id?: string;
		/** The transaction [state(s)](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions#transaction-states) to filter by. To specify multiple values, follow this pattern: `state={VALUE1}&state={VALUE2}`. */
		state?: Array<
			'created' | 'pending' | 'completed' | 'declined' | 'failed' | 'reverted'
		>;
	};
	'transfers.create': {
		/** The ID of the request, provided by you. It helps you identify the transaction in your system. :::warning To ensure that a transfer is not processed multiple times if there are network or system errors, the same `request_id` should be used for requests related to the same transfer. ::: */
		request_id: string;
		/** The ID of the source account that you transfer the funds from. */
		source_account_id: string;
		/** The ID of the target account that you transfer the funds to. */
		target_account_id: string;
		/** The amount of the funds to be transferred. */
		amount: number;
		currency: RevolutBusinessCurrencyInput;
		/** The reference for the funds transfer. */
		reference?: string;
	};
	'transfers.listReasons': Record<string, never>;
	'webhooks.create': {
		/** A valid webhook URL to which to send event notifications. The supported protocol is `https`. */
		url: RevolutBusinessUrlInput;
		/** A list of event types to subscribe to. If you don't provide it, you're automatically subscribed to the [default event types](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks#default-event-types). */
		events?: Array<RevolutBusinessWebhookEventTypeInput>;
	};
	'webhooks.delete': {
		/** The ID of the webhook to delete. */
		webhook_id: string;
	};
	'webhooks.get': {
		/** The ID of the webhook to retrieve. */
		webhook_id: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.listFailedEvents': {
		/** The ID of the webhook for which to get the failed events. */
		webhook_id: string;
		/** The maximum number of events returned per page. To get to the next page, make a new request and use the `created_at` date of the last event returned in the previous response as value for `created_before`. */
		limit?: number;
		/** Retrieves events with `created_at` < `created_before`. Cannot be older than the current date minus 21 days. The default value is the current date and time at which you are calling the endpoint. Provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		created_before?: string;
	};
	'webhooks.rotateSecret': {
		/** The ID of the webhook for which to rotate the secret. */
		webhook_id: string;
		/** The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum… */
		expiration_period?: string;
	};
	'webhooks.update': {
		/** The ID of the webhook to update. */
		webhook_id: string;
		/** A valid webhook URL to which to send event notifications. The supported protocol is `https`. */
		url?: RevolutBusinessUrlInput;
		/** A list of event types to subscribe to. */
		events?: Array<RevolutBusinessWebhookEventTypeInput>;
	};
};

export type RevolutBusinessOperationOutputs = {
	'accountNames.validate': RevolutBusinessValidateAccountNameResponse;
	'accountingCategories.create': RevolutBusinessResourceCreatedResponse;
	'accountingCategories.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'accountingCategories.get': RevolutBusinessAccountingCategoryResponse;
	'accountingCategories.list': {
		next_page_token?: RevolutBusinessNextPageToken | null;
		/** The list of accounting categories. */
		accounting_categories?: Array<RevolutBusinessAccountingCategoryResponse> | null;
	};
	'accountingCategories.update': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': RevolutBusinessAccount;
	'accounts.list': RevolutBusinessAccounts;
	'analytics.searchCashflow': RevolutBusinessAnalyticsCashflowResponse;
	'analytics.searchIncome': RevolutBusinessAnalyticsIncomeSearchResponse;
	'analytics.searchIncomeBreakdown': RevolutBusinessAnalyticsIncomeBreakdownResponse;
	'analytics.searchSpending': RevolutBusinessAnalyticsSpendingSearchResponse;
	'analytics.searchSpendingBreakdown': RevolutBusinessAnalyticsSpendingBreakdownResponse;
	'analytics.searchTotalWealth': RevolutBusinessAnalyticsTotalWealthSearchResponse;
	'analytics.searchTotalWealthBreakdown': RevolutBusinessAnalyticsTotalWealthBreakdownResponse;
	'cardInvitations.cancel': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'cardInvitations.create': RevolutBusinessCardInvitationCreatedResponse;
	'cardInvitations.get': RevolutBusinessCardInvitationResponse;
	'cardInvitations.list': RevolutBusinessCardInvitationsResponse;
	'cardInvitations.update': RevolutBusinessCardInvitationUpdatedResponse;
	'cards.create': RevolutBusinessCardCreatedResponse;
	'cards.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'cards.freeze': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'cards.get': RevolutBusinessCardResponseWithTerminated;
	'cards.list': RevolutBusinessCardsResponse;
	'cards.lock': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'cards.replaceContacts': RevolutBusinessCardContacts;
	'cards.replaceReferences': RevolutBusinessCardReferences;
	'cards.unfreeze': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'cards.unlock': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'cards.update': RevolutBusinessCardResponse;
	'counterparties.create': RevolutBusinessCounterparty;
	'counterparties.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'counterparties.get': RevolutBusinessCounterparty;
	'counterparties.getRequirements': RevolutBusinessCounterpartyRequirementsResponse;
	'counterparties.list': RevolutBusinessCounterparties;
	'counterparties.listCountries': RevolutBusinessCounterpartyCountriesResponse;
	'counterparties.updatePaymentMethod': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'departments.create': {
		/** The ID of the created department. */
		id?: string | null;
	};
	'departments.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'departments.get': RevolutBusinessDepartment;
	'departments.list': {
		departments?: Array<RevolutBusinessDepartment> | null;
		next_page_token?: RevolutBusinessNextPageToken | null;
	};
	'departments.update': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'exchange.convert': RevolutBusinessExchangeResponse;
	'exchange.getRate': RevolutBusinessExchangeRateResponse;
	'exchange.listReasons': RevolutBusinessExchangeReasons;
	'expenses.get': RevolutBusinessExpense;
	'expenses.list': RevolutBusinessExpenses;
	'labelGroups.create': RevolutBusinessResourceCreatedResponse;
	'labelGroups.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'labelGroups.get': RevolutBusinessLabelGroupResponse;
	'labelGroups.list': {
		next_page_token?: RevolutBusinessNextPageToken | null;
		/** List of label groups. */
		label_groups?: Array<RevolutBusinessLabelGroupResponse> | null;
	};
	'labelGroups.update': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'labels.create': RevolutBusinessResourceCreatedResponse;
	'labels.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'labels.list': {
		next_page_token?: RevolutBusinessNextPageToken | null;
		/** List of labels in the specified group */
		labels?: Array<RevolutBusinessLabelResponse> | null;
	};
	'labels.update': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'paymentDrafts.addPayment': RevolutBusinessCreatePaymentDraftPaymentResponse;
	'paymentDrafts.create':
		| RevolutBusinessCreatePaymentDraftResponse
		| {
				/** RevolutBusiness accepted the call; it answered with no body. */ success: true;
		  };
	'paymentDrafts.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'paymentDrafts.deletePayment': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'paymentDrafts.get': RevolutBusinessPaymentDraftResponse;
	'paymentDrafts.list': RevolutBusinessPaymentDraftsResponse;
	'paymentDrafts.update': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'paymentDrafts.updatePayment': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'payments.create': RevolutBusinessTransferResponse;
	'payments.getQuote': RevolutBusinessIndicativeQuoteResponse;
	'payments.getRequirements': RevolutBusinessPaymentRequirementsResponse;
	'payoutLinks.cancel': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'payoutLinks.create': RevolutBusinessPayoutLinkInitialProps;
	'payoutLinks.get': RevolutBusinessPayoutLink;
	'payoutLinks.list': RevolutBusinessPayoutLinks;
	'roles.list': Array<RevolutBusinessRole>;
	'sandbox.topUp': {
		/** The ID of the account that was topped up. */
		id?: string | null;
		/** The state of the top-up transaction. */
		state?: string | null;
		/** The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		created_at?: string | null;
		/** The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		completed_at?: string | null;
	};
	'sandbox.updateTransfer': {
		/** The ID of the transfer whose state was updated. */
		id?: string | null;
		/** Indicates the simulated transaction state. Possible values: - `completed` - Transaction was successfully processed. - `reverted` - Transaction was reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible. -… */
		state?: string | null;
		/** The date and time the transfer was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		created_at?: string | null;
		/** The date and time the transfer was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		completed_at?: string | null;
	};
	'suppliers.archive': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'suppliers.create': RevolutBusinessSupplierResponse;
	'suppliers.get': RevolutBusinessSupplierResponse;
	'suppliers.getConfiguration': RevolutBusinessSupplierConfigurationResponse;
	'suppliers.list': RevolutBusinessSupplierListResponse;
	'suppliers.replaceRecipients': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'suppliers.search': RevolutBusinessSupplierListResponse;
	'suppliers.update': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'taxRates.create': RevolutBusinessResourceCreatedResponse;
	'taxRates.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'taxRates.get': RevolutBusinessTaxRateResponse;
	'taxRates.list': {
		next_page_token?: RevolutBusinessNextPageToken | null;
		tax_rates?: Array<RevolutBusinessTaxRateResponse> | null;
	};
	'taxRates.update': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.assignDepartment': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.assignManager': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.get': RevolutBusinessTeamMember;
	'teamMembers.invite': {
		/** The email address of the invited member. */
		email?: string | null;
		/** The ID of the invited member. */
		id?: string | null;
		/** The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member. */
		role_id?: string | null;
		/** The date and time when the member was created. */
		created_at?: string | null;
		/** The date and time when the member was last updated. */
		updated_at?: string | null;
	};
	'teamMembers.list': Array<RevolutBusinessTeamMember>;
	'teamMembers.suspend': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.unassignDepartment': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.unassignManager': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.unsuspend': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.updateRole': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'transactions.get': RevolutBusinessTransaction;
	'transactions.list': RevolutBusinessTransactions;
	'transfers.create': RevolutBusinessTransferResponse;
	'transfers.listReasons': RevolutBusinessTransferReasons;
	'webhooks.create': RevolutBusinessWebhookV2;
	'webhooks.delete': {
		/** RevolutBusiness accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': RevolutBusinessWebhookV2;
	'webhooks.list': RevolutBusinessWebhooks;
	'webhooks.listFailedEvents': RevolutBusinessWebhookEvents;
	'webhooks.rotateSecret': RevolutBusinessWebhookV2;
	'webhooks.update': RevolutBusinessWebhookV2Basic;
};
