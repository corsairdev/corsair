// Generated from Finmo's OpenAPI spec (https://dash.readme.com/api/v1/api-registry/o4kasmrkfwo03,
// fetched 2026-12-12); finmo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type FinmoJsonValue =
	| null
	| boolean
	| number
	| string
	| FinmoJsonValue[]
	| { [key: string]: FinmoJsonValue | undefined };

export const FINMO_OPERATION_IDS = [
	'cardTokens.get',
	'cardTokens.list',
	'checkouts.cancel',
	'checkouts.create',
	'checkouts.get',
	'checkouts.list',
	'customers.checkWalletReadiness',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.getFields',
	'customers.list',
	'customers.setGlobalAccountEnabled',
	'customers.update',
	'fxConversions.create',
	'fxConversions.get',
	'fxConversions.list',
	'fxConversions.simulate',
	'fxRates.get',
	'fxRates.quote',
	'payinIntents.capture',
	'payinIntents.create',
	'payinIntents.get',
	'payinIntents.increaseAuthorization',
	'payinIntents.list',
	'payinMethods.getRequiredFields',
	'payinMethods.list',
	'payins.cancel',
	'payins.create',
	'payins.downloadMemo',
	'payins.get',
	'payins.list',
	'payins.simulate',
	'paymentPlans.create',
	'paymentPlans.delete',
	'paymentPlans.get',
	'paymentPlans.list',
	'payoutBeneficiaries.create',
	'payoutBeneficiaries.get',
	'payoutBeneficiaries.list',
	'payoutBeneficiaries.update',
	'payoutBeneficiaries.validate',
	'payoutMethods.getRequiredFields',
	'payoutMethods.list',
	'payoutSenders.create',
	'payoutSenders.delete',
	'payoutSenders.get',
	'payoutSenders.list',
	'payoutSenders.update',
	'payoutSenders.validate',
	'payouts.create',
	'payouts.downloadMemo',
	'payouts.get',
	'payouts.list',
	'payouts.simulate',
	'qrCodes.decode',
	'recurringPayins.chargeNow',
	'recurringPayins.create',
	'recurringPayins.get',
	'recurringPayins.list',
	'refunds.create',
	'refunds.get',
	'refunds.list',
	'refunds.simulate',
	'transactions.get',
	'transactions.list',
	'virtualAccounts.create',
	'virtualAccounts.delete',
	'virtualAccounts.get',
	'virtualAccounts.list',
	'virtualAccounts.simulatePayin',
	'walletTransactions.get',
	'walletTransactions.list',
	'walletTransfers.create',
	'walletTransfers.get',
	'walletTransfers.list',
	'wallets.create',
	'wallets.get',
	'wallets.list',
	'webhookNotifications.get',
	'webhookNotifications.list',
	'webhookNotifications.resend',
] as const;

export type FinmoOperationId = (typeof FINMO_OPERATION_IDS)[number];

export type FinmoOperationInputs = {
	'cardTokens.get': {
		/** Card Tokenization reference (card_tkn_*) */
		card_tkn_id: string;
	};
	'cardTokens.list': {
		/** Max number of records per page. Default is 10 per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
		/** Filter by Card Holder Name */
		card_holder_name?: string;
		/** Filter by XO User ID */
		xo_user_id?: string;
		/** Filter by Card Tokenization ID */
		card_tkn_id?: string;
		/** Filter by Card Brand (supports multiple values) */
		card_brand?: string;
	};
	'checkouts.cancel': {
		/** Checkout Id (xo_*) */
		checkout_id: string;
	};
	'checkouts.create': {
		/** Transaction amount. The number of decimal place will be different for each currency according to ISO 4217 */
		amount: number;
		/** List of items that sum up together to match 'amount'. Example: { 'laptop': 2000, 'taxes': 100 } */
		amount_breakdown?: Record<string, FinmoJsonValue>;
		/** Transaction currency */
		currency: string;
		/** Merchant country code. ISO 3166-1, 2-char alphabetic code */
		country: string;
		/** The link that the page will be redirected to after transaction. Either advanced_redirect_url or redirect_url should be present */
		redirect_url: string;
		/** The link that the page will be redirected in the different cases. Either advanced_redirect_url or redirect_url should be present */
		advanced_redirect_url?: {
			/** The link that the page will be redirected in the case of cancellation */
			cancelled_url?: string;
			/** The link that the page will be redirected in the case of completion */
			completed_url?: string;
			/** The link that the page will be redirected in the case of expiration */
			expired_url?: string;
			/** The link that the page will be redirected in the case of failure */
			failed_url?: string;
			/** The link that the page will be redirected in the case of success */
			succeeded_url?: string;
			/** The link that the page will be redirected while awaiting funds */
			awaiting_funds_url?: string;
		};
		/** Transaction Description */
		description?: string;
		/** Category to include for the transaction (For e.g. BANK, EWALLET, CARD etc) Currently only 'BANK' and 'EWALLET' are supported */
		include_category?: Array<string>;
		/** Category to exclude for the transaction (For e.g. BANK, EWALLET, CARD etc) Currently only 'BANK' and 'EWALLET' are supported If the include_category parameter is present then this parameter will not be considered */
		exclude_category?: Array<string>;
		/** Payin-Method to be included for the transaction */
		include_payin_method?: Array<string>;
		/** Payin-Method to be excluded for the transaction If the include_payin_method parameter is present then this parameter will not be considered */
		exclude_payin_method?: Array<string>;
		/** Provide the Wallet ID where the funds are to be credited. If no wallet id is provided, we assume its the Organization Payin wallet */
		credit_wallet_id?: string;
		/** Customer reference (customer_*) */
		customer_id?: string;
		/** Fees Wallet ID (wallet_*) */
		fees_wallet_id?: string;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
		organization_reference_id?: string;
		/** Email to recieve the checkout link */
		notification_email?: string;
		/** Country code of the mobile number to receive the checkout link */
		notification_phone_country_code?: string;
		/** Mobile Number to receive the checkout link without the country code */
		notification_phone_number?: string;
		/** Epoch timestamp at which the payment expires */
		expire_at?: number;
		/** Custom Data */
		metadata?: {
			'any-custom-ref'?: string;
		};
		/** Provide an email if you would like to send a receipt to your customer or yourself after the payin or refund is successfully completed */
		receipt_email?: string;
		/** Dynamic webhook URL of the transaction otherwise the one configured on the dashboard would be used */
		webhook_url?: string;
		/** Name of payin method */
		payin_method_name?: string;
		/** Required parameters of payin method */
		payin_method_param?: {
			payid_reference?: string;
		};
		/** Type of payin */
		payin_type?: string;
		/** Configuration for recurring payments */
		recurring_payin?: {
			/** Frequency of recurring payments */
			frequency?: 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
			/** Start date for recurring payments */
			start_at?: string;
			/** Whether the recurring amount is fixed */
			is_recurring_amount_fixed?: boolean;
		};
		/** Configuration for payment capture */
		capture_config?: {
			/** Delay in seconds before capturing the payment */
			capture_delay?: number;
			/** Type of capture (immediate , delayed , manual) */
			capture_type?: 'IMMEDIATE' | 'DELAYED' | 'MANUAL';
		};
		/** Configure links to your legal policies so customers can review them before completing the payment. */
		tnc_and_policies_url?: {
			/** Terms and conditions URL */
			tnc_url?: string;
			/** Refund policy URL */
			refund_policy_url?: string;
			/** Return policy URL */
			return_policy_url?: string;
		};
	};
	'checkouts.get': {
		/** Checkout Reference Id (xo_*) */
		checkout_id: string;
	};
	'checkouts.list': {
		/** List checkout session by checkout status (CREATED, COMPLETED, EXPIRED, CANCELLED) */
		status?: 'CREATED' | 'PENDING' | 'COMPLETED' | 'EXPIRED' | 'CANCELLED';
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** List checkout session for a specific customer_id */
		customer_id?: string;
		/** List checkout sessions for a specific wallet_id. If you donot provide the wallet_id, it will fetch all transaction from the Organization Payin wallet */
		credit_wallet_id?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'customers.checkWalletReadiness': {
		/** Customer Reference (customer_*) */
		customer: string;
	};
	'customers.create': {
		/** Description about Customer */
		description?: string;
		/** Type of customer Company or Individual */
		type: string;
		/** Organization Reference Id */
		organization_reference_id?: string;
		/** Custom Data */
		metadata?: Record<string, FinmoJsonValue>;
		/** Purpose of opening the account */
		account_usage_purpose: string;
		/** **Conditionally Required:** Either an Individual object or a Company object must be specified, but not both. */
		company?: {
			/** Name */
			name: string;
			/** Company registration number For 'sole-prop' business, please create an individual customer */
			registration_number: string;
			/** Country of Incorporation. (ISO 3166-1, 2-char alphabetic code) */
			incorporation_country: string;
			/** Date of Incorporation */
			incorporation_date: string;
			/** Company Email Address */
			email?: string;
			/** Address Line 1 */
			address_line1: string;
			/** Address Line 2 */
			address_line2?: string;
			/** City */
			address_city: string;
			/** State */
			address_state: string;
			/** Country */
			address_country: string;
			/** Valid Zip/Postal Code */
			address_zip_code: string;
			/** Country Code */
			phone_country_code: string;
			/** Phone Number */
			phone_number: string;
			/** org_document_id of the incorporation certificate */
			incorporation_certificate_document_id: string;
			/** org_document_id of the address proof */
			address_proof_document_id: string;
			/** **Conditionally Required:** Authorized user (Should be present when type is company) */
			authorized_user?: {
				/** First Name */
				first_name: string;
				/** Last Name */
				last_name: string;
				/** Date of birth */
				dob: string;
				/** Email Id */
				email?: string;
				/** Indentity Custom type */
				identification_custom_type?: string;
				/** Type of identity document: WORK_PERMIT, PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, OTHERS */
				identification_type: string;
				/** Indentity Value */
				identification_value: string;
				/** Nationality */
				nationality: string;
				/** Address Line 1 */
				address_line1: string;
				/** Address Line 2 */
				address_line2?: string;
				/** State */
				address_state: string;
				/** City */
				address_city: string;
				/** Country */
				address_country: string;
				/** Valid Zip/Postal Code */
				address_zip_code: string;
				/** Country of residence */
				country_of_residence: string;
				/** Country Code */
				phone_country_code: string;
				/** Phone Number */
				phone_number: string;
				/** org_document_id of the identification document */
				identification_document_id: string;
				/** org_document_id of the address proof */
				address_proof_document_id: string;
			};
		};
		/** **Conditionally Required:** Either an Individual object or a Company object must be specified, but not both. */
		individual?: {
			/** First Name */
			first_name: string;
			/** Last Name */
			last_name: string;
			/** Date of birth */
			dob: string;
			/** Email Id */
			email?: string;
			/** Type of identity document: WORK_PERMIT, PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, OTHERS */
			identification_type: string;
			/** Indentity Custom type */
			identification_custom_type?: string;
			/** Indentity Value */
			identification_value: string;
			/** Address Line 1 */
			address_line1: string;
			/** Address Line 2 */
			address_line2?: string;
			/** City */
			address_city: string;
			/** State */
			address_state: string;
			/** Country */
			address_country: string;
			/** Valid Zip/Postal Code */
			address_zip_code: string;
			/** Country of residence */
			country_of_residence: string;
			/** Nationality */
			nationality: string;
			/** Country Code */
			phone_country_code: string;
			/** Phone Number */
			phone_number: string;
			/** org_document_id of the identification document */
			identification_document_id: string;
			/** org_document_id of the address proof */
			address_proof_document_id: string;
		};
	};
	'customers.delete': {
		/** Customer Reference (customer_*) */
		customer_id: string;
	};
	'customers.get': {
		/** Customer Reference (customer_*) */
		customer: string;
		/** Include deleted customer */
		include_deleted?: boolean;
	};
	'customers.getFields': {
		/** Type of customer - individual or company */
		type: 'individual' | 'company';
	};
	'customers.list': {
		/** type of customer - individual or company */
		type?: string;
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** Include deleted customers */
		include_deleted?: boolean;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transaction record per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'customers.setGlobalAccountEnabled': {
		/** Customer Reference ID (customer_*) */
		customer_id: string;
		is_gca_enabled: boolean;
	};
	'customers.update': {
		/** Customer Reference (customer_*) */
		customer_id: string;
		/** Description about Customer */
		description?: string;
		/** Type of Customer (company or individual) */
		type?: string;
		/** Organization Reference Id */
		organization_reference_id?: string;
		/** Flag to enable/disable the customer */
		is_enabled?: boolean;
		/** Custom Data */
		metadata?: Record<string, FinmoJsonValue>;
		/** Purpose of opening the account */
		account_usage_purpose?: string;
		/** **Conditionally Required:** Either an Individual object or a Company object must be specified, but not both. */
		company?: {
			/** Name */
			name?: string;
			/** Company registration number For 'sole-prop' business, please create an individual customer */
			registration_number?: string;
			/** Country of Incorporation. (ISO 3166-1, 2-char alphabetic code) */
			incorporation_country?: string;
			/** Date of Incorporation */
			incorporation_date?: string;
			/** Company Email Address */
			email?: string;
			/** Address Line 1 */
			address_line1?: string;
			/** Address Line 2 */
			address_line2?: string;
			/** City */
			address_city?: string;
			/** State */
			address_state?: string;
			/** Country */
			address_country?: string;
			/** Valid Zip/Postal Code */
			address_zip_code?: string;
			/** Country Code */
			phone_country_code?: string;
			/** Phone Number */
			phone_number?: string;
			/** org_document_id of the incorporation certificate */
			incorporation_certificate_document_id?: string;
			/** org_document_id of the address proof */
			address_proof_document_id?: string;
			/** **Conditionally Required:** Authorized user (Should be present when type is company) */
			authorized_user?: {
				/** First Name */
				first_name?: string;
				/** Last Name */
				last_name?: string;
				/** Date of birth */
				dob?: string;
				/** Email Id */
				email?: string;
				/** Indentity Custom type */
				identification_custom_type?: string;
				/** Type of identity document: WORK_PERMIT, PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, OTHERS */
				identification_type?: string;
				/** Indentity Value */
				identification_value?: string;
				/** Nationality */
				nationality?: string;
				/** Address Line 1 */
				address_line1?: string;
				/** Address Line 2 */
				address_line2?: string;
				/** State */
				address_state?: string;
				/** City */
				address_city?: string;
				/** Country */
				address_country?: string;
				/** Valid Zip/Postal Code */
				address_zip_code?: string;
				/** Country of residence */
				country_of_residence?: string;
				/** Country Code */
				phone_country_code?: string;
				/** Phone Number */
				phone_number?: string;
				/** org_document_id of the Identification document */
				identification_document_id?: string;
				/** org_document_id of the address proof */
				address_proof_document_id?: string;
			};
		};
		/** **Conditionally Required:** Either an Individual object or a Company object must be specified, but not both. */
		individual?: {
			/** First Name */
			first_name: string;
			/** Last Name */
			last_name: string;
			/** Date of birth */
			dob: string;
			/** Email Id */
			email: string;
			/** Type of identity document: WORK_PERMIT, PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, OTHERS */
			identification_type: string;
			/** Indentity Custom type */
			identification_custom_type?: string;
			/** Indentity Value */
			identification_value: string;
			/** Address Line 1 */
			address_line1: string;
			/** Address Line 2 */
			address_line2?: string;
			/** City */
			address_city: string;
			/** State */
			address_state: string;
			/** Country */
			address_country: string;
			/** Valid Zip/Postal Code */
			address_zip_code: string;
			/** Country of residence */
			country_of_residence: string;
			/** Nationality */
			nationality: string;
			/** Country Code */
			phone_country_code: string;
			/** Phone Number */
			phone_number: string;
			/** org_document_id of the Identification document */
			identification_document_id: string;
			/** org_document_id of the address proof */
			address_proof_document_id: string;
		};
	};
	'fxConversions.create': {
		environment?: 'production' | 'sandbox';
		/** Source (sending) currency code. It has to be a valid ISO 4217 currency code. */
		source_currency: string;
		/** Target (receiving) currency code. It has to be a valid ISO 4217 currency code. */
		target_currency: string;
		/** **Conditionally required:** Either source_amount or target_amount is required, never both. Amount in source currency. */
		source_amount?: number | null;
		/** **Conditionally required:** Either source_amount or target_amount is required, never both. Amount in target currency. */
		target_amount?: number | null;
		/** FX Rate ID received in Get FX Rates API response. */
		fx_rate_id?: string;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
		organization_reference_id?: string;
		/** Custom webhook url. If it is not provided, webhook will be triggered to the endpoint configured in the Dashboard. */
		webhook_url?: string;
		/** Custom Data */
		metadata?: Record<string, FinmoJsonValue>;
	};
	'fxConversions.get': {
		/** FX conversion reference (fx_conv_*) */
		fx_conversion_id: string;
		environment?: 'production' | 'sandbox';
	};
	'fxConversions.list': {
		/** List transactions by FX-Conversion status (PENDING, COMPLETED) */
		status?: string;
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'fxConversions.simulate': {
		environment?: 'production' | 'sandbox';
		/** FX conversion reference (fx_conv_*) */
		fx_conversion_id: string;
		/** The status you want to simulate it to. If not passed the default value is taken as COMPLETED */
		status?: string;
	};
	'fxRates.get': {
		/** FX rate reference (fx_rate_*) */
		fx_rate_id: string;
	};
	'fxRates.quote': {
		environment?: 'production' | 'sandbox';
		/** Source (sending) currency code. It has to be a valid ISO 4217 currency code. */
		source_currency: string;
		/** Target (receiving) currency code. It has to be a valid ISO 4217 currency code. */
		target_currency: string;
		/** **Conditionally required:** Either source_amount or target_amount is required, never both. Amount in source currency. */
		source_amount?: number | null;
		/** **Conditionally required:** Either source_amount or target_amount is required, never both. Amount in target currency. */
		target_amount?: number | null;
	};
	'payinIntents.capture': {
		/** Payin Intent reference (payin_intent_*) */
		payin_intent_id: string;
		/** PARTIAL | FULL */
		capture_type?: string;
		/** Total number of captures */
		total_capture_count?: number;
		/** Amount to be captured */
		capture_amount?: number;
	};
	'payinIntents.create': {
		/** Customer ID (customer_*) */
		customer_id?: string;
		/** Payin method name. */
		payin_method_name: string;
		/** Card Tokenization ID (card_tkn_*) */
		card_tokenization_id?: string;
		/** Transaction amount */
		amount: number;
		/** ISO 4217 currency code */
		currency: string;
		/** ISO 3166-1 alpha-2 country code */
		country?: string;
		/** Webhook URL for intent updates */
		webhook_url?: string;
		/** Delay in days before auto capture (1 to 7 Days) */
		capture_delay?: number;
		/** Whether to auto capture the payment */
		is_auto_capture?: boolean;
		/** Redirect URL on success/failure if advanced_redirect_url not provided */
		redirect_url: string;
		advanced_redirect_url?: {
			completed_url?: string;
			expired_url?: string;
			cancelled_url?: string;
			failed_url?: string;
			awaiting_funds_url?: string;
			payment_authorized_url?: string;
		};
		/** Custom key-value metadata */
		metadata?: Record<string, FinmoJsonValue>;
	};
	'payinIntents.get': {
		/** Payin Intent reference (payin_intent_*) */
		payin_intent_id: string;
	};
	'payinIntents.increaseAuthorization': {
		/** Payin Intent reference (payin_intent_*) */
		payin_intent_id: string;
		/** Amount to increment by */
		increase_amount_by?: number;
	};
	'payinIntents.list': {
		/** Max number of records per page. Default is 10 per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
		/** EPOCH timestamp (in seconds) for start time filter */
		start_time?: number;
		/** EPOCH timestamp (in seconds) for end time filter */
		end_time?: number;
		/** Filter by Payin Intent ID (supports multiple values) */
		payin_intent_id?: string;
		/** Filter by Recurring Payin ID (supports multiple values) */
		recurring_payin_id?: string;
		/** Filter by amount (supports multiple values) */
		amount?: string;
		/** Filter by status (CREATED, COMPLETED, FAILED, EXPIRED, CANCELLED) */
		status?: 'CREATED' | 'COMPLETED' | 'FAILED' | 'EXPIRED' | 'CANCELLED';
		/** Filter by auth status (CREATED, AUTHORIZED, CAPTURED, PARTIALLY_CAPTURED, CANCELLED, FAILED, EXPIRED) */
		auth_status?:
			| 'CREATED'
			| 'AUTHORIZED'
			| 'CAPTURED'
			| 'PARTIALLY_CAPTURED'
			| 'CANCELLED'
			| 'FAILED'
			| 'EXPIRED';
		/** Filter by Customer ID (supports multiple values) */
		customer_id?: string;
	};
	'payinMethods.getRequiredFields': {
		/** Payin Method Name (For e.g. au_bank_npp) */
		payin_method_name: string;
	};
	'payinMethods.list': {
		/** Country Code (ISO 3166-1, 2-char alphabetic code) */
		country: string;
		/** Currency Code (ISO 4217, 3-char alphabetic code) */
		currency: string;
		/** true or false (This field means if a Payin method can be used to generate a Virtual Account for the country, currency combination */
		is_va_allowed?: boolean;
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'payins.cancel': {
		/** Payin Reference (payin_*) */
		payin_id: string;
	};
	'payins.create': {
		/** Transaction amount. The number of decimal place will be different for each currency according to ISO 4217 */
		amount: number;
		/** Transaction currency. It has to be a valid ISO 4217 currency code */
		currency: string;
		/** Payin method name to be used for this Payin (For e.g. au_bank_npp) */
		payin_method_name: string;
		/** This is an optional field which may be required depending upon payin method. You will receive these params from Get Required Fields by Payin method API */
		payin_method_param: {
			payid_reference?: string;
		};
		/** URL link that the page will be redirected in the case of success or failure. It is required only if advanced_redirect_url is not present */
		redirect_url?: string;
		advanced_redirect_url?: {
			/** Redirect url when payin is cancelled */
			cancelled_url: string;
			/** Redirect url when payin is successful */
			completed_url: string;
			/** Redirect url when payin expires */
			expired_url: string;
			/** Redirect url when payin is failed */
			failed_url: string;
		};
		/** Fees Wallet ID(wallet_*) */
		fees_wallet_id?: string;
		/** Organization Payin Wallet ID (implicit) or customers Wallet ID. It is mandatory if customer has more than 2 linked wallets. If you dont provide anything in this field, it defaults to Payin wallet and funds will be credit to that wallet */
		credit_wallet_id?: string;
		/** Type of the PAYIN, defaults to DIRECT_PAYIN */
		payin_type?: string;
		/** Email of the recipient */
		receipt_email?: string;
		/** Checkout ID (xo_*) */
		checkout_id?: string;
		/** Transaction Description */
		description?: string;
		/** Customer_id. Its useful in scenarios where a merchant wants to create a customer profile and save their card tokens for future transactions */
		customer_id?: string;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
		organization_reference_id?: string;
		/** Custom Data */
		metadata?: {
			'any-custom-ref'?: string;
		};
		/** EPOCH timestamp at which the payment expires */
		expire_at?: number;
		/** Custom webhook url for the payin. If it is not provided, webhook will be triggered to the endpoint configured in the Dashboard */
		webhook_url?: string;
	};
	'payins.downloadMemo': {
		/** Payin reference ID (payin_*) */
		payin_id: string;
	};
	'payins.get': {
		/** Payin reference (payin_*) */
		payin_id: string;
	};
	'payins.list': {
		/** List transactions by Payin Status (PENDING, COMPLETED, EXPIRED, CANCELLED, CREATED & FAILED) */
		status?:
			| 'PENDING'
			| 'COMPLETED'
			| 'EXPIRED'
			| 'CANCELLED'
			| 'CREATED'
			| 'FAILED';
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** List transactions for a specific customer_id */
		customer_id?: string;
		/** List transactions for a specific wallet_id. If you don't provide the wallet_id, it will fetch all transaction from the Organization Payin wallet */
		credit_wallet_id?: string;
		/** Payin method name */
		payin_method_name?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'payins.simulate': {
		/** Use this to provide transaction amount in case of partial payment. The number of decimal place will be different for each currency according to ISO 4217 */
		amount?: number;
		/** Transaction currency in case of partial payment */
		currency?: string;
		/** Payin reference (payin_*) */
		payin_id: string;
		/** COMPLETED or CANCELLED */
		status: 'COMPLETED' | 'CANCELLED';
	};
	'paymentPlans.create': {
		/** Name of the payment plan. Must be between 3-250 characters */
		payment_plan_name: string;
		/** Frequency of the payment plan */
		frequency: 'WEEKLY' | 'MONTHLY' | 'YEARLY' | 'QUARTERLY';
		/** Currency code for the payment plan. Must be a valid ISO 4217 currency code */
		currency: string;
		/** Country code for the payment plan. Must be a valid ISO country code */
		country: string;
		/** Amount per cycle for fixed amount plans. Required if plan_schedule is not provided */
		amount_per_cycle?: number;
		/** Whether the payment plan supports auto-debit functionality */
		is_auto_debit?: boolean;
		/** Whether the payment plan uses fixed amounts per cycle */
		is_fixed_amount?: boolean;
		/** Initial delay in minutes before the first payment is processed */
		initial_activation_delay?: number;
		/** Custom schedule for variable amount plans. Required if amount_per_cycle is not provided */
		plan_schedule?: Array<{
			/** Payment amount for this cycle */
			amount: number;
			/** Time period (in cycles) when this payment should occur */
			time_period: number;
		}>;
		/** Number of cycles for the payment plan. Required if plan_schedule is not provided */
		number_of_cycles?: number;
		/** Description of the payment plan */
		description?: string;
	};
	'paymentPlans.delete': {
		/** Payment Plan Reference (payment_plan_*) */
		payment_plan_id: string;
	};
	'paymentPlans.get': {
		/** Payment Plan reference (payment_plan_*) */
		payment_plan_id: string;
	};
	'paymentPlans.list': {
		/** Filter by frequency. Accepts single or multiple values */
		frequency?: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' | 'QUARTERLY';
		/** ISO country code */
		country?: string;
		/** Filter by payment plan id */
		payment_plan_id?: string;
		/** Filter by payment plan name (partial match) */
		payment_plan_name?: string;
		/** ISO 4217 currency code */
		currency?: string;
		/** Whether the plan supports auto-debit */
		is_auto_debit?: boolean;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of payment plans per page. Default is 10 per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'payoutBeneficiaries.create': {
		/** type can be either 'individual' or 'company' based on the beneficiary */
		type: 'company' | 'individual';
		/** Display Name of the payout beneficiary */
		beneficiary_name: string;
		/** Beneficiary Currency */
		currency?: string;
		/** **Conditionally required:** Either an Individual object or a Company object must be specified, but not both. */
		company?: {
			/** City */
			address_city?: string;
			/** Country */
			address_country?: string;
			/** Address Line 1 */
			address_line1?: string;
			/** Address Line 2 */
			address_line2?: string;
			/** State */
			address_state?: string;
			/** Valid Zip/postal code */
			address_zip_code?: string;
			/** Email Id of company */
			company_email?: string;
			/** Incorporation Country */
			incorporation_country?: string;
			/** Name */
			name: string;
			/** Phone country Code */
			phone_country_code?: string;
			/** Mobile Number */
			phone_number?: string;
			/** Company Registration Number */
			registration_number?: string;
			/** Identification Type (ID Specific) */
			identification_type?: string;
			/** Identification Value (ID Specific) */
			identification_value?: string;
		};
		/** **Conditionally required:** Either an Individual object or a Company object must be specified, but not both. */
		individual?: {
			/** City */
			address_city?: string;
			/** Country */
			address_country?: string;
			/** Address Line 1 */
			address_line1?: string;
			/** Address Line 2 */
			address_line2?: string;
			/** State */
			address_state?: string;
			/** Valid Zip/postal code */
			address_zip_code?: string;
			country_of_residence?: string;
			/** Date of Birth */
			dob?: string;
			/** Email Id */
			email?: string;
			/** First Name */
			first_name: string;
			/** Identity custom type */
			identification_custom_type?: string;
			/** Type of identity document: WORK_PERMIT, PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, OTHERS */
			identification_type?: string;
			/** Indentity Document Number */
			identification_value?: string;
			/** Last Name */
			last_name: string;
			/** Nationality */
			nationality?: string;
			/** Phone Country Code */
			phone_country_code?: string;
			/** Phone Number */
			phone_number?: string;
		};
		/** Description of Transaction */
		description?: string;
		/** Bank Country */
		bank_country?: string;
		/** Name of the Bank */
		bank_name?: string;
		/** Account Number */
		account_number?: string;
		/** BSB (AU specific) */
		bsb?: string;
		/** Swift Code */
		bic_swift?: string;
		/** We strongly recommend to provide an intermediary bank for all wire transfers using SWIFT to banks and non-banking financial institutions in Europe, Africa and USA. This will reduce delays in crediting funds with beneficiary especially if its to a non-banking FI. */
		intermediary_bic_swift?: string;
		/** IBAN (EU & UK specific) */
		iban?: string;
		/** ABA Routing Number (US Specific) */
		aba?: string;
		/** Sort Code (UK & IE specific) */
		sort_code?: string;
		/** NPP PayID (AU Specific) */
		pay_id?: string;
		/** Mention the type of PayID,It takes values ["EMAIL, PHONE, ORG, ABN"] */
		pay_id_type?: string;
		/** IFSC code */
		ifsc?: string;
		/** Branch Code */
		branch_code?: string;
		/** Bank Code */
		bank_code?: string;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
		organization_reference_id?: string;
		/** Custom Data */
		metadata?: Record<string, FinmoJsonValue>;
		/** Proxy Type (SG Specific) */
		proxy_type?: string;
		/** Proxy Value (SG Specific) */
		proxy_value?: string;
		/** Controls specific checks during beneficiary creation. */
		payout_beneficiary_controls?: {
			is_payout_beneficiary_on_name_mismatch_allowed?: boolean;
		};
	};
	'payoutBeneficiaries.get': {
		/** Payout beneficiary Id (po_ben_*) */
		payout_beneficiary_id: string;
		/** Include deleted beneficiary */
		include_deleted?: boolean;
	};
	'payoutBeneficiaries.list': {
		/** Beneficiary type (individual or company) */
		type?: 'company' | 'individual';
		/** Include deleted beneficiaries */
		include_deleted?: boolean;
		/** Beneficiary creation date (Format: YYYY-MM-DD) */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'payoutBeneficiaries.update': {
		/** Payout beneficiary Id (po_ben_*) */
		payout_beneficiary_id: string;
		/** type can be either 'individual' or 'company' based on the beneficiary */
		type?: 'company' | 'individual';
		/** Display Name of the payout beneficiary */
		beneficiary_name?: string;
		/** Beneficiary Currency */
		currency?: string;
		/** **Conditionally required:** Either an Individual object or a Company object must be specified, but not both. */
		company?: {
			/** City */
			address_city?: string;
			/** Country */
			address_country?: string;
			/** Address Line 1 */
			address_line1?: string;
			/** Address Line 2 */
			address_line2?: string;
			/** State */
			address_state?: string;
			/** Valid Zip/postal code */
			address_zip_code?: string;
			/** Email Id of company */
			company_email?: string;
			/** Incorporation Country */
			incorporation_country?: string;
			/** Name */
			name: string;
			/** Phone country Code */
			phone_country_code?: string;
			/** Mobile Number */
			phone_number?: string;
			/** Company Registration Number */
			registration_number?: string;
			/** Identification Type (ID Specific) */
			identification_type?: string;
			/** Identification Value (ID Specific) */
			identification_value?: string;
		};
		/** **Conditionally required:** Either an Individual object or a Company object must be specified, but not both. */
		individual?: {
			/** City */
			address_city?: string;
			/** Country */
			address_country?: string;
			/** Address Line 1 */
			address_line1?: string;
			/** Address Line 2 */
			address_line2?: string;
			/** State */
			address_state?: string;
			/** Valid Zip/postal code */
			address_zip_code?: string;
			country_of_residence?: string;
			/** Date of Birth */
			dob?: string;
			/** Email Id */
			email?: string;
			/** First Name */
			first_name: string;
			/** Identity custom type */
			identification_custom_type?: string;
			/** Type of identity document: WORK_PERMIT, PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, OTHERS */
			identification_type?: string;
			/** Indentity Document Number */
			identification_value?: string;
			/** Last Name */
			last_name: string;
			/** Nationality */
			nationality?: string;
			/** Phone Country Code */
			phone_country_code?: string;
			/** Phone Number */
			phone_number?: string;
		};
		/** Description of Transaction */
		description?: string;
		/** Bank Country */
		bank_country?: string;
		/** Name of the Bank */
		bank_name?: string;
		/** Account Number */
		account_number?: string;
		/** BSB (AU specific) */
		bsb?: string;
		/** Swift Code */
		bic_swift?: string;
		/** We strongly recommend to provide an intermediary bank for all wire transfers using SWIFT to banks and non-banking financial institutions in Europe, Africa and USA. This will reduce delays in crediting funds with beneficiary especially if its to a non-banking FI. */
		intermediary_bic_swift?: string;
		/** IBAN (EU & UK specific) */
		iban?: string;
		/** ABA Routing Number (US Specific) */
		aba?: string;
		/** Sort Code (UK & IE specific) */
		sort_code?: string;
		/** NPP PayID (AU Specific) */
		pay_id?: string;
		/** Mention the type of PayID,It takes values ["EMAIL, PHONE, ORG, ABN"] */
		pay_id_type?: string;
		/** IFSC code */
		ifsc?: string;
		/** Branch Code */
		branch_code?: string;
		/** Bank Code */
		bank_code?: string;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
		organization_reference_id?: string;
		/** Custom Data */
		metadata?: Record<string, FinmoJsonValue>;
		/** Proxy Type (SG Specific) */
		proxy_type?: FinmoJsonValue;
		/** Proxy Value (SG Specific) */
		proxy_value?: FinmoJsonValue;
		/** Controls specific checks during beneficiary updation. */
		payout_beneficiary_controls?: {
			is_payout_beneficiary_on_name_mismatch_allowed?: boolean;
		};
	};
	'payoutBeneficiaries.validate': {
		/** If true, beneficiary name will be validated against the payout beneficiary name */
		is_beneficiary_name_match_enabled?: boolean;
		/** **Conditionally required:** Payout beneficiary reference (po_ben_*). (Either beneficiary_id or payout_beneficiary can be passed both cannot be passed) */
		beneficiary_id?: string;
		/** Name of Payout Method */
		payout_method_name: string;
		/** **Conditionally required:** Beneficiary Details. (Either of beneficiary_id or payout_beneficiary must be provided) */
		payout_beneficiary?: {
			/** type can be either 'individual' or 'company' based on the beneficiary */
			type: 'company' | 'individual';
			/** Display Name of the payout beneficiary */
			beneficiary_name: string;
			/** Beneficiary Currency */
			currency?: string;
			/** **Conditionally required:** Either an Individual object or a Company object must be specified, but not both. */
			company?: {
				/** City */
				address_city?: string;
				/** Country */
				address_country?: string;
				/** Address Line 1 */
				address_line1?: string;
				/** Address Line 2 */
				address_line2?: string;
				/** State */
				address_state?: string;
				/** Valid Zip/postal code */
				address_zip_code?: string;
				/** Email Id of company */
				company_email?: string;
				/** Incorporation Country */
				incorporation_country?: string;
				/** Name */
				name: string;
				/** Phone country Code */
				phone_country_code?: string;
				/** Mobile Number */
				phone_number?: string;
				/** Company Registration Number */
				registration_number?: string;
			};
			/** **Conditionally required:** Either an Individual object or a Company object must be specified, but not both. */
			individual?: {
				/** City */
				address_city?: string;
				/** Country */
				address_country?: string;
				/** Address Line 1 */
				address_line1?: string;
				/** Address Line 2 */
				address_line2?: string;
				/** State */
				address_state?: string;
				/** Valid Zip/postal code */
				address_zip_code?: string;
				country_of_residence?: string;
				/** Date of Birth */
				dob?: string;
				/** Email Id */
				email?: string;
				/** First Name */
				first_name: string;
				/** Identity custom type */
				identification_custom_type?: string;
				/** Type of identity document: WORK_PERMIT, PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, OTHERS */
				identification_type?: string;
				/** Indentity Document Number */
				identification_value?: string;
				/** Last Name */
				last_name: string;
				/** Nationality */
				nationality?: string;
				/** Phone Country Code */
				phone_country_code?: string;
				/** Phone Number */
				phone_number?: string;
			};
			/** Description of Transaction */
			description?: string;
			/** Bank Country */
			bank_country?: string;
			/** Name of the Bank */
			bank_name?: string;
			/** Account Number */
			account_number?: string;
			/** BSB (AU specific) */
			bsb?: string;
			/** Swift Code */
			bic_swift?: string;
			/** IBAN (EU & UK specific) */
			iban?: string;
			/** ABA Routing Number (US Specific) */
			aba?: string;
			/** Sort Code (UK & IE specific) */
			sort_code?: string;
			/** NPP PayID (AU Specific) */
			pay_id?: string;
			/** Mention the type of PayID,It takes values ["EMAIL, PHONE, ORG, ABN"] */
			pay_id_type?: string;
			/** IFSC code */
			ifsc?: string;
			/** Branch Code */
			branch_code?: string;
			/** Bank Code */
			bank_code?: string;
			/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
			organization_reference_id?: string;
			/** Custom Data */
			metadata?: Record<string, FinmoJsonValue>;
		};
	};
	'payoutMethods.getRequiredFields': {
		/** Payout Method Name (For e.g. au_bank_acct) */
		payout_method_name: string;
	};
	'payoutMethods.list': {
		/** Country Code (ISO 3166-1, 2-char alphabetic code) */
		sender_country: string;
		/** Currency Code (ISO 4217, 3-char alphabetic code) */
		sender_currency: string;
		/** Country Code (ISO 3166-1, 2-char alphabetic code) */
		beneficiary_country: string;
		/** Currency Code (ISO 4217, 3-char alphabetic code) */
		beneficiary_currency: string;
		/** DOMESTIC or GCA */
		payout_method_class?: 'DOMESTIC' | 'GCA';
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'payoutSenders.create': {
		/** Name of the payout sender */
		sender_name: string;
		/** Type of sender. Must be either 'individual' or 'company' */
		type: 'individual' | 'company';
		/** Description of the payout sender */
		description?: string;
		/** Custom metadata object */
		metadata?: Record<string, FinmoJsonValue> | null;
		/** Email address */
		email?: string;
		/** A reference you can later use to identify this payout sender, such as an order number. Can only be alphanumeric and must be unique. */
		organization_reference_id?: string;
		/** Address line 1 */
		address_line1?: string;
		/** Address line 2 */
		address_line2?: string;
		/** City */
		address_city?: string;
		/** State or province */
		address_state?: string;
		/** Country code (ISO 3166-1 alpha-2) */
		address_country?: string;
		/** ZIP or postal code */
		address_zip_code?: string;
		/** Phone number */
		phone_number?: string;
		/** Phone country code (e.g., +1, +61) */
		phone_country_code?: string;
		/** Phone number in E.164 format */
		phone_number_e164?: string;
		/** **Conditionally required:** If type is 'individual', then this field is mandatory */
		individual?: {
			/** First name */
			first_name?: string;
			/** Last name */
			last_name?: string;
			/** Date of birth (Format: YYYY-MM-DD) */
			dob?: string;
			/** Nationality (ISO 3166-1 alpha-2 country code) */
			nationality?: string;
			/** Country of residence (ISO 3166-1 alpha-2 country code) */
			country_of_residence?: string;
			/** Type of identity document: PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, WORK_PERMIT, OTHERS */
			identification_type?: string;
			/** Custom identification type (required if identification_type is OTHERS) */
			identification_custom_type?: string;
			/** Identification document number */
			identification_value?: string;
		} | null;
		/** **Conditionally required:** If type is 'company', then this field is mandatory */
		company?: {
			/** Company name */
			name?: string;
			/** Company registration number */
			registration_number?: string;
			/** Country of incorporation (ISO 3166-1 alpha-2 country code) */
			incorporation_country?: string;
		} | null;
	};
	'payoutSenders.delete': {
		/** Payout sender ID (po_sender_*) */
		payout_sender_id: string;
	};
	'payoutSenders.get': {
		/** payout sender reference (po_sender_*) */
		payout_sender_id: string;
	};
	'payoutSenders.list': {
		/** Page number (default- 1) */
		page?: number;
		/** Records per page (default- 10) */
		limit?: number;
		/** Filter by sender ID */
		payout_sender_id?: string;
		/** Filter by type (individual or company) */
		type?: 'company' | 'individual';
		/** Filter by sender name */
		sender_name?: string;
		/** Filter by email */
		email?: string;
		/** Filter by organization reference ID */
		organization_reference_id?: string;
		/** Filter by address line 1 */
		address_line1?: string;
		/** Filter by address line 2 */
		address_line2?: string;
		/** Filter by city */
		address_city?: string;
		/** Filter by state */
		address_state?: string;
		/** Filter by country */
		address_country?: string;
		/** Filter by zip code */
		address_zip_code?: string;
		/** Filter by phone number */
		phone_number?: string;
		/** Filter by phone country code */
		phone_country_code?: string;
		/** Filter by E.164 phone number */
		phone_number_e164?: string;
		/** Filter by description */
		description?: string;
		/** Filter by active status */
		is_active?: boolean;
		/** Filter by creation date (Format YYYY-MM-DD) */
		created_at?: string;
	};
	'payoutSenders.update': {
		/** Payout sender ID (po_sender_*) */
		payout_sender_id: string;
		/** Name of the payout sender */
		sender_name?: string;
		/** Type of sender. Must be either 'individual' or 'company' */
		type?: 'individual' | 'company';
		/** Description of the payout sender */
		description?: string;
		/** Custom metadata object */
		metadata?: Record<string, FinmoJsonValue> | null;
		/** Email address */
		email?: string;
		/** A reference you can later use to identify this payout sender */
		organization_reference_id?: string;
		/** Address line 1 */
		address_line1?: string;
		/** Address line 2 */
		address_line2?: string;
		/** City */
		address_city?: string;
		/** State or province */
		address_state?: string;
		/** Country code (ISO 3166-1 alpha-2) */
		address_country?: string;
		/** ZIP or postal code */
		address_zip_code?: string;
		/** Phone number */
		phone_number?: string;
		/** Phone country code (e.g., +1, +61) */
		phone_country_code?: string;
		/** Phone number in E.164 format */
		phone_number_e164?: string;
		/** Individual details (required if type is 'individual') */
		individual?: {
			/** First name */
			first_name?: string;
			/** Last name */
			last_name?: string;
			/** Date of birth (Format: YYYY-MM-DD) */
			dob?: string;
			/** Nationality (ISO 3166-1 alpha-2 country code) */
			nationality?: string;
			/** Country of residence (ISO 3166-1 alpha-2 country code) */
			country_of_residence?: string;
			/** Type of identity document: PASSPORT, NATIONAL_ID, DRIVERS_LICENCE, WORK_PERMIT, OTHERS */
			identification_type?: string;
			/** Custom identification type (required if identification_type is OTHERS) */
			identification_custom_type?: string;
			/** Identification document number */
			identification_value?: string;
		} | null;
		/** Company details (required if type is 'company') */
		company?: {
			/** Company name */
			name?: string;
			/** Company registration number */
			registration_number?: string;
			/** Country of incorporation (ISO 3166-1 alpha-2 country code) */
			incorporation_country?: string;
		} | null;
	};
	'payoutSenders.validate': {
		/** Payout method name (required) */
		payout_method_name: string;
		/** Payout sender ID to validate an existing sender (optional) */
		payout_sender_id?: string;
		/** Inline payout sender data to validate (optional) */
		payout_sender?: {
			sender_name?: string;
			type?: 'individual' | 'company';
			description?: string | null;
			metadata?: Record<string, FinmoJsonValue> | null;
			email?: string | null;
			organization_reference_id?: string | null;
			address_line1?: string | null;
			address_line2?: string | null;
			address_city?: string | null;
			address_state?: string | null;
			address_country?: string | null;
			address_zip_code?: string | null;
			phone_number?: string | null;
			phone_country_code?: string | null;
			phone_number_e164?: string | null;
			individual?: {
				first_name?: string | null;
				last_name?: string | null;
				dob?: string | null;
				nationality?: string | null;
				country_of_residence?: string | null;
				identification_type?:
					| 'WORK_PERMIT'
					| 'PASSPORT'
					| 'NATIONAL_ID'
					| 'DRIVERS_LICENCE'
					| 'OTHERS'
					| null;
				identification_custom_type?: string | null;
				identification_value?: string | null;
			} | null;
			company?: {
				name?: string | null;
				registration_number?: string | null;
				incorporation_country?: string | null;
			} | null;
		} | null;
	};
	'payouts.create': {
		/** Sender transaction amount. The number of decimal place will be different for each currency according to ISO 4217 */
		sender_amount: number;
		/** Sender transaction currency */
		sender_currency: string;
		/** Sender transaction country */
		sender_country?: string;
		/** Beneficiary transaction amount. The number of decimal place will be different for each currency according to ISO 4217 */
		beneficiary_amount: number;
		/** Beneficiary transaction currency */
		beneficiary_currency: string;
		/** Beneficiary transaction country */
		beneficiary_country?: string;
		/** Payout method name (for e.g. au_bank_npp) */
		payout_method_name: string;
		/** FX rate reference */
		fx_rate_id?: string;
		/** **Conditionally required:** Organization Payout Wallet ID (implicit) or customer's Wallet ID. If you dont provide anything in this field, it assumes Payout wallet by default and funds will be debited from this wallet */
		debit_wallet_id?: string;
		/** Fees wallet Id */
		fees_wallet_id?: string;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
		organization_reference_id?: string;
		/** Transaction description */
		description?: string;
		/** You will receive these params from Get Required fields by Payout method API */
		payout_method_param?: Record<string, FinmoJsonValue>;
		/** **Conditionally required:** You will receive these params from Get Required fields by Payout method API. Either pass the beneficiary params or provide the beneficiary token created using Create Beneficiary API */
		payout_beneficiary_param?: {
			account_number: string;
			bsb: string;
			individual?: {
				first_name: string;
				last_name: string;
			};
		};
		/** Controls specific checks during account validation. */
		payout_controls?: {
			is_beneficiary_name_match_enabled?: boolean;
			is_payout_on_name_mismatch_allowed?: boolean;
		};
		/** **Conditionally required:** Either pass the beneficiary params or provide the beneficiary token created using Create Beneficiary API */
		payout_beneficiary_id?: string;
		/** **Conditionally required:** Either pass the sender params or provide the sender token created using Create sender API */
		payout_sender_id?: string;
		/** **Conditionally required:** You will receive these params from Get Required fields by Payout method API. Either pass the sender params or provide the sender token created using Create sender API */
		payout_sender_param?: {
			/** Type of sender. Must be either 'individual' or 'company' */
			type: 'company' | 'individual';
			/** Company details (required if type is 'company') */
			company?: {
				name?: string;
				incorporation_country?: string;
				registration_number?: string;
				address_line1?: string;
				address_city?: string;
			} | null;
		};
		/** The list of Purpose Codes of the transaction can be found <a href="https://finmo-assets.s3.ap-southeast-2.amazonaws.com/FinmoPurposeCodes.pdf" target="_blank">here</a> */
		purpose_code: string;
		/** Provide an email if you would like to send a receipt to your customer or yourself after the payout is successfully completed */
		receipt_email?: string;
		/** Payout Reference */
		payout_reference?: string;
		/** Custom webhook url for this payout. If not provided we will notify you on whats configured on the Dashboard */
		webhook_url?: string;
		/** Custom Data */
		metadata?: {
			'any-custom-ref': string;
		};
	};
	'payouts.downloadMemo': {
		/** Payout reference ID (payout_*) */
		payout_id: string;
	};
	'payouts.get': {
		/** payout Reference Id (payout_*) */
		payout_id: string;
	};
	'payouts.list': {
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
		/** List transactions by Payout Status (PENDING, COMPLETED, FAILED) */
		status?: string;
		/** Payout method name */
		payout_method_name?: string;
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
	};
	'payouts.simulate': {
		/** Beneficiary transaction amount */
		beneficiary_amount?: string;
		/** Beneficiary transaction currency */
		beneficiary_currency?: string;
		/** Payout reference (payout_*) */
		payout_id: string;
		/** Final status of the payout. Possible values: COMPLETED, FAILED, RETURNED */
		status: string;
	};
	'qrCodes.decode': {
		/** The raw QR code string to decode (QRPH or PayNow format) */
		qr_code_text: string;
		/** Target currency of the QR code. Supported values are `PHP` (Philippines - QRPH) */
		currency: 'PHP';
	};
	'recurringPayins.chargeNow': {
		/** Recurring Payin reference (recur_payin_*) */
		recurring_payin_id: string;
		/** Amount to be charged */
		amount: number;
	};
	'recurringPayins.create': {
		/** Customer ID (cus_*). Optional but recommended for customer-specific recurring payments */
		customer_id?: string;
		/** Payin method Name to be used for recurring payments */
		payin_method_name: string;
		/** Payment plan ID (payment_plan_*). If provided, other payment plan fields will be ignored */
		payment_plan_id?: string;
		/** Whether payments should be automatically debited without customer intervention */
		is_auto_debit?: boolean;
		/** Frequency of recurring payments. Required if payment_plan_id is not provided */
		frequency?: 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
		/** Currency code for the recurring payment (ISO 4217). Required if payment_plan_id is not provided */
		currency?: string;
		/** Country code for the recurring payment (ISO 3166-1 alpha-2). Required if payment_plan_id is not provided */
		country?: string;
		/** Amount for each recurring payment. Required if is_recurring_amount_fixed is true or not provided */
		amount?: number;
		/** Start date and time for the recurring payments (ISO 8601 format) */
		start_at: string;
		/** End date and time for the recurring payments (ISO 8601 format). Optional */
		end_at?: string;
		/** Delay in minutes before the first payment is processed. Optional */
		initial_activation_delay?: number;
		/** Whether the recurring amount is fixed. If false, amount field is not required */
		is_recurring_amount_fixed?: boolean;
	};
	'recurringPayins.get': {
		/** Recurring Payin reference (recur_payin_*) */
		recurring_payin_id: string;
	};
	'recurringPayins.list': {
		/** Max number of records per page. Default is 10 per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
		/** EPOCH timestamp (in seconds) for start time filter */
		start_time?: number;
		/** EPOCH timestamp (in seconds) for end time filter */
		end_time?: number;
		/** Filter by Recurring Payin ID (supports multiple) */
		recurring_payin_id?: string;
		/** Filter by Payment Plan ID (supports multiple) */
		payment_plan_id?: string;
		/** Filter by Customer ID (supports multiple) */
		customer_id?: string;
		/** Filter by recurring amount */
		amount?: number;
		/** Filter by frequency ( WEEKLY, MONTHLY, QUARTERLY, YEARLY) */
		frequency?: string;
		/** Filter by status (CREATED, ACTIVE, CANCELLED, COMPLETED) */
		status?: string;
	};
	'refunds.create': {
		/** Payin reference (payin_*) */
		payin_id: string;
		/** FULL or PARTIAL Default type is 'FULL'. In case of 'PARTIAL' refund, please provide the amount & currency */
		type?: 'FULL' | 'PARTIAL';
		/** **Conditionally required:** Refund amount if type is 'partial'. The number of decimal place will be different for each currency according to ISO 4217 */
		amount?: number;
		/** **Conditionally required:** Reason for refund can be provided in the description */
		currency?: string;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. By default, Payin's organization_reference_id will apply. */
		organization_reference_id?: string;
		/** Custom webhook url for this refund. If not provided we will notify you on whats configured on the Dashboard */
		webhook_url?: string;
		/** Custom Data */
		metadata?: Record<string, FinmoJsonValue>;
	};
	'refunds.get': {
		/** Refund Reference (refund_*) */
		refund_id: string;
	};
	'refunds.list': {
		/** List refunds by their status (PENDING, COMPLETED & FAILED) */
		status?: 'PENDING' | 'COMPLETED' | 'FAILED';
		/** List all refunds with the original Payin_id */
		payin_id?: string;
		/** Max number of transactions per page. Default is 10 transactions per page */
		amount?: number;
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'refunds.simulate': {
		/** Refund reference (xo_*) */
		refund_id: string;
	};
	'transactions.get': {
		/** Transaction Reference (txn_*) */
		transaction_id: string;
	};
	'transactions.list': {
		/** Fetch all wallet transactions by Customer_id */
		customer_id?: string;
		/** Event Type (PAYIN, PAYOUT, REFUND, VA_PAYIN etc.) */
		event_type?: string;
		/** Settlement status (true or false) */
		is_settled?: boolean;
		/** Finmo reconciliation status (true or false) */
		is_reconciled?: boolean;
		/** UTC date. If you need to use local time then use start_time and end_time fields */
		created_at?: string;
		/** EPOCH Timestamp */
		start_time?: number;
		/** EPOCH Timestamp */
		end_time?: number;
		/** Max number of transaction record per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'virtualAccounts.create': {
		/** VA currency */
		currency: string;
		/** Customer reference (customer_*) */
		customer_id?: string;
		/** Scope of the VA, can be "CUSTOMER" or "MASTER" */
		scope?: 'CUSTOMER' | 'MASTER';
		/** **Conditionally required:** Either credit_wallet_id or credit_wallet_category should be present. Wallet ID is needed when a customer is linked to more than one wallet. If you pass a customer_id and its linked to a customer wallet, all funds are deposited there. But if the customer_id is linked… */
		credit_wallet_id?: string;
		/** **Conditionally required:** Either credit_wallet_id or credit_wallet_category should be present Credit Wallet Category. Category can be "PAYIN", "PAYOUT", "FEES", "GENERAL". */
		credit_wallet_category?: 'PAYIN' | 'PAYOUT' | 'FEES' | 'GENERAL';
		/** Fees Wallet ID */
		fees_wallet_id?: string;
		/** VA reference or description can be passed */
		description?: string;
		/** Payment method name. If you pass a Payin Method here that does not support the currency you passed, the API will fail */
		payin_method_name: string;
		/** Provide the params required by the Payin method */
		payin_method_param?: Record<string, FinmoJsonValue>;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
		organization_reference_id?: string;
		webhook_url?: string;
		/** Custom Data */
		metadata?: {
			'any-custom-ref'?: string;
		};
	};
	'virtualAccounts.delete': {
		/** Virtual Account Reference (va_*) */
		virtual_account_id: string;
	};
	'virtualAccounts.get': {
		/** Virtual Account Reference (va_*) */
		virtual_account_id: string;
		/** Include deleted virtual account */
		include_deleted?: boolean;
	};
	'virtualAccounts.list': {
		/** List VA for a specific Customer */
		customer_id?: string;
		/** Include deleted virtual accounts */
		include_deleted?: boolean;
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'virtualAccounts.simulatePayin': {
		/** Virtual Account Reference (va_*) */
		virtual_account_id: string;
		/** Funding amount. The number of decimal place will be different for each currency according to ISO 4217 */
		amount: number;
		/** VA currency [ISO 4217 format] */
		currency: string;
	};
	'walletTransactions.get': {
		/** Wallet transaction reference number (w_txn_*) */
		wallet_transaction_id: string;
	};
	'walletTransactions.list': {
		/** Fetch all wallet transactions by Customer_id */
		customer_id?: string;
		/** Fetch all wallet transactions by wallet_id. You can pass the wallet_id of Payin, Payout, Fee or Customer wallet */
		wallet_id?: string;
		/** Type of Wallet Transaction (Debit, Credit, Reserve, Release) */
		type?: 'DEBIT' | 'CREDIT' | 'RESERVE' | 'RELEASE';
		/** Event Type (PAYIN, PAYOUT, REFUND, VIRTUAL_ACCOUNT) */
		event_type?: 'PAYIN' | 'PAYOUT' | 'REFUND' | 'VIRTUAL_ACCOUNT';
		/** Tag (FEES). This will fetch all fee transactions */
		tag?: string;
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transaction record per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'walletTransfers.create': {
		/** Wallet ID, from where the funds are to be debited. */
		debit_wallet_id: string;
		/** Wallet ID, where the funds are to be credited. */
		credit_wallet_id?: string;
		/** Alias of wallet where the funds are to be credited. */
		credit_wallet_alias_id?: string;
		/** Transaction amount. The number of decimal place will be different for each currency according to ISO 4217. */
		amount: number;
		/** Transaction Currency */
		currency: string;
		/** Transaction Description */
		description?: string;
		/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. */
		organization_reference_id?: string;
		/** Dynamic webhook URL of the transaction otherwise the one configured on the dashboard would be used. */
		webhook_url?: string;
		/** Custom Data */
		metadata?: Record<string, FinmoJsonValue>;
	};
	'walletTransfers.get': {
		/** Wallet Fund transfer Id (wtf_*) */
		wallet_fund_transfer_id: string;
	};
	'walletTransfers.list': {
		/** List wallet fund transfer for a specific transaction using reference ID (wft_*) */
		wallet_fund_transfer_id?: string;
		/** List wallet fund transfer for a specific wallet where the funds are to be credited. */
		debit_wallet_id?: string;
		/** List wallet fund transfer for a specific wallet from where the funds are to be debited. */
		credit_wallet_id?: string;
		/** List wallet fund transfer for a specific customer where the funds are to be debited. */
		debit_customer_id?: string;
		/** List wallet fund transfer for a specific customer where the funds are to be credited. */
		credit_customer_id?: string;
		/** List wallet fund transfer for a specific amount. */
		amount?: number;
		/** List wallet fund transfer for a specific currency. */
		currency?: string;
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transactions per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'wallets.create': {
		/** Customer reference (customer_*) */
		customer_id?: string;
		/** **Conditionally required:** Wallet Currency ("AUD"). Either currency or currency_list has to be passed */
		currency?: string;
		/** **Conditionally required:** Wallet Currency List (["USD", "AUD"]). Either currency or currency_list has to be passed */
		currency_list?: Array<string>;
		/** Description for wallet creation */
		description?: string;
		/** Dynamic webhook url */
		webhook_url?: string;
	};
	'wallets.get': {
		/** Wallet reference Id (wallet_*) */
		wallet_id: string;
	};
	'wallets.list': {
		/** Filter your wallets by type of wallet. Supported values are payin, payout, fees, general. Note: general category wallets are classified as customer wallet */
		category?: 'PAYIN' | 'PAYOUT' | 'FEES' | 'GENERAL' | 'GCA';
		/** YYYY-MM-DD (UTC date). If you wish to search based on local time then use start_time and end_time fields */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transaction record per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
		/** Customer reference id (use this to return all the wallets for a customer) */
		customer_id?: string;
	};
	'webhookNotifications.get': {
		/** Webhook reference (webhook_*) */
		webhook_id: string;
	};
	'webhookNotifications.list': {
		/** Filter webhooks by event_type */
		event_type?: string;
		/** Filter webhooks by event_id. For e.g. if you have the Payin_id you can use it to find out any associated webhook */
		event_id?: string;
		/** Provide the date in YYYY-MM-DD format. This returns all webhook for this day */
		created_at?: string;
		/** EPOCH timestamp */
		start_time?: number;
		/** EPOCH timestamp */
		end_time?: number;
		/** Max number of transaction record per page. Default is 10 transactions per page */
		limit?: number;
		/** The page number to return. If unspecified, the first page is returned */
		page?: number;
	};
	'webhookNotifications.resend': {
		/** Webhook reference (webhook_*) */
		webhook_id: string;
	};
};

export type FinmoOperationOutputs = {
	'cardTokens.get': {
		data?: {
			card_tkn_id?: string | null;
			card_holder_name?: string | null;
			card_brand?: string | null;
			card_sub_brand?: string | null;
			card_number?: string | null;
			expiry_month?: string | null;
			expiry_year?: string | null;
			session_url?: string | null;
			bin?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'cardTokens.list': {
		data?: Array<{
			card_tkn_id?: string | null;
			card_holder_name?: string | null;
			card_brand?: string | null;
			card_sub_brand?: string | null;
			card_number?: string | null;
			expiry_month?: string | null;
			expiry_year?: string | null;
			session_url?: string | null;
			bin?: string | null;
		}> | null;
	};
	'checkouts.cancel': {
		data?: {
			advanced_redirect_url?: string | null;
			amount?: number | null;
			amount_breakdown?: string | null;
			associated_payin_id?: Array<string> | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			checkout_token?: string | null;
			checkout_url?: string | null;
			country?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			is_cancelled?: boolean | null;
			is_expired?: boolean | null;
			metadata?: string | null;
			notification_email?: string | null;
			notification_phone_country_code?: string | null;
			notification_phone_number?: string | null;
			notification_phone_number_e164?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payin_id?: string | null;
			receipt_email?: string | null;
			redirect_url?: string | null;
			status?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
			tnc_and_policies_url?: {
				/** Terms and conditions URL */
				tnc_url?: string | null;
				/** Refund policy URL */
				refund_policy_url?: string | null;
				/** Return policy URL */
				return_policy_url?: string | null;
			} | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'checkouts.create': {
		data?: {
			advanced_redirect_url?: string | null;
			amount?: number | null;
			amount_breakdown?: string | null;
			associated_payin_id?: Array<string> | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			checkout_token?: string | null;
			checkout_url?: string | null;
			country?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			is_cancelled?: boolean | null;
			is_expired?: boolean | null;
			metadata?: string | null;
			notification_email?: string | null;
			notification_phone_country_code?: string | null;
			notification_phone_number?: string | null;
			notification_phone_number_e164?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payin_id?: string | null;
			receipt_email?: string | null;
			redirect_url?: string | null;
			status?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
			tnc_and_policies_url?: {
				/** Terms and conditions URL */
				tnc_url?: string | null;
				/** Refund policy URL */
				refund_policy_url?: string | null;
				/** Return policy URL */
				return_policy_url?: string | null;
			} | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'checkouts.get': {
		data?: {
			advanced_redirect_url?: string | null;
			amount?: number | null;
			amount_breakdown?: string | null;
			associated_payin_id?: Array<string> | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			checkout_token?: string | null;
			checkout_url?: string | null;
			country?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			is_cancelled?: boolean | null;
			is_expired?: boolean | null;
			metadata?: string | null;
			notification_email?: string | null;
			notification_phone_country_code?: string | null;
			notification_phone_number?: string | null;
			notification_phone_number_e164?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payin_id?: string | null;
			receipt_email?: string | null;
			redirect_url?: string | null;
			status?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
			tnc_and_policies_url?: {
				/** Terms and conditions URL */
				tnc_url?: string | null;
				/** Refund policy URL */
				refund_policy_url?: string | null;
				/** Return policy URL */
				return_policy_url?: string | null;
			} | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'checkouts.list': {
		data?: Array<{
			advanced_redirect_url?: string | null;
			amount?: number | null;
			amount_breakdown?: string | null;
			associated_payin_id?: Array<string> | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			checkout_token?: string | null;
			checkout_url?: string | null;
			country?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			is_cancelled?: boolean | null;
			is_expired?: boolean | null;
			metadata?: (string | null | Record<string, FinmoJsonValue>) | null;
			notification_email?: string | null;
			notification_phone_country_code?: string | null;
			notification_phone_number?: string | null;
			notification_phone_number_e164?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payin_id?: string | null;
			receipt_email?: string | null;
			redirect_url?: string | null;
			status?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
			tnc_and_policies_url?: {
				/** Terms and conditions URL */
				tnc_url?: string | null;
				/** Refund policy URL */
				refund_policy_url?: string | null;
				/** Return policy URL */
				return_policy_url?: string | null;
			} | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'customers.checkWalletReadiness': {
		data?: {
			is_wallet_ready?: boolean | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'customers.create': {
		data?: {
			created_at?: string | null;
			created_by?: string | null;
			customer_id?: string | null;
			description?: string | null;
			gca_activated_at?: string | null;
			gca_activation_status?: string | null;
			account_usage_purpose?: string | null;
			individual?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				country_of_residence?: string | null;
				dob?: string | null;
				email?: string | null;
				first_name?: string | null;
				identification_custom_type?: string | null;
				identification_type?: string | null;
				identification_value?: string | null;
				last_name?: string | null;
				nationality?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				identification_document_id?: string | null;
				address_proof_document_id?: string | null;
			} | null;
			is_enabled?: boolean | null;
			is_active?: boolean | null;
			status?: string | null;
			is_gca_enabled?: (boolean | string) | null;
			is_wallet_ready?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'customers.delete': {
		data?: {
			created_at?: string | null;
			created_by?: string | null;
			customer_id?: string | null;
			description?: string | null;
			gca_activated_at?: string | null;
			gca_activation_status?: string | null;
			individual?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				country_of_residence?: string | null;
				dob?: string | null;
				email?: string | null;
				first_name?: string | null;
				identification_custom_type?: string | null;
				identification_type?: string | null;
				identification_value?: string | null;
				last_name?: string | null;
				nationality?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				identification_document_id?: string | null;
				address_proof_document_id?: string | null;
			} | null;
			is_enabled?: boolean | null;
			status?: string | null;
			is_active?: boolean | null;
			is_gca_enabled?: (boolean | string) | null;
			is_wallet_ready?: boolean | null;
			metadata?: Record<string, FinmoJsonValue> | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'customers.get': {
		data?: {
			company?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				incorporation_date?: string | null;
				incorporation_certificate_document_id?: string | null;
				address_proof_document_id?: string | null;
				authorized_user?: {
					address_city?: string | null;
					address_country?: string | null;
					address_line1?: string | null;
					address_line2?: string | null;
					address_state?: string | null;
					address_zip_code?: string | null;
					country_of_residence?: string | null;
					dob?: string | null;
					email?: string | null;
					first_name?: string | null;
					identification_custom_type?: string | null;
					identification_type?: string | null;
					identification_value?: string | null;
					last_name?: string | null;
					nationality?: string | null;
					phone_country_code?: string | null;
					phone_number?: string | null;
					phone_number_e164?: string | null;
					address_proof_document_id?: string | null;
					identification_document_id?: string | null;
				} | null;
				email?: string | null;
				incorporation_country?: string | null;
				name?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				registration_number?: string | null;
			} | null;
			created_at?: string | null;
			created_by?: string | null;
			customer_id?: string | null;
			description?: string | null;
			gca_activated_at?: string | null;
			gca_activation_status?: string | null;
			is_enabled?: boolean | null;
			account_usage_purpose?: string | null;
			status?: string | null;
			is_active?: boolean | null;
			is_gca_enabled?: (boolean | string) | null;
			is_wallet_ready?: boolean | null;
			is_deleted?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'customers.getFields': {
		/** JSON schema object describing the customer fields structure */
		data?: {
			type?: string | null;
			/** Object containing property definitions */
			properties?: Record<string, FinmoJsonValue> | null;
			/** Array of required field names */
			required?: Array<string> | null;
			/** Whether additional properties are allowed */
			additionalProperties?: boolean | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'customers.list': {
		data?: Array<{
			company?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				incorporation_date?: string | null;
				incorporation_certificate_document_id?: string | null;
				address_proof_document_id?: string | null;
				authorized_user?: {
					address_city?: string | null;
					address_country?: string | null;
					address_line1?: string | null;
					address_line2?: string | null;
					address_state?: string | null;
					address_zip_code?: string | null;
					country_of_residence?: string | null;
					dob?: string | null;
					email?: string | null;
					first_name?: string | null;
					identification_custom_type?: string | null;
					identification_type?: string | null;
					identification_value?: string | null;
					last_name?: string | null;
					nationality?: string | null;
					phone_country_code?: string | null;
					phone_number?: string | null;
					phone_number_e164?: string | null;
					address_proof_document_id?: string | null;
					identification_document_id?: string | null;
				} | null;
				email?: string | null;
				incorporation_country?: string | null;
				name?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				registration_number?: string | null;
			} | null;
			created_at?: string | null;
			created_by?: string | null;
			customer_id?: string | null;
			description?: string | null;
			gca_activated_at?: string | null;
			gca_activation_status?: string | null;
			is_enabled?: boolean | null;
			account_usage_purpose?: string | null;
			status?: string | null;
			is_active?: boolean | null;
			is_gca_enabled?: (boolean | string) | null;
			is_wallet_ready?: boolean | null;
			is_deleted?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'customers.setGlobalAccountEnabled': {
		data?: {
			company?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				incorporation_date?: string | null;
				incorporation_certificate_document_id?: string | null;
				address_proof_document_id?: string | null;
				authorized_user?: {
					address_city?: string | null;
					address_country?: string | null;
					address_line1?: string | null;
					address_line2?: string | null;
					address_state?: string | null;
					address_zip_code?: string | null;
					country_of_residence?: string | null;
					dob?: string | null;
					email?: string | null;
					first_name?: string | null;
					identification_custom_type?: string | null;
					identification_type?: string | null;
					identification_value?: string | null;
					last_name?: string | null;
					nationality?: string | null;
					phone_country_code?: string | null;
					phone_number?: string | null;
					phone_number_e164?: string | null;
					identification_document_id?: string | null;
					address_proof_document_id?: string | null;
				} | null;
				email?: string | null;
				incorporation_country?: string | null;
				name?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				registration_number?: string | null;
			} | null;
			created_at?: string | null;
			created_by?: string | null;
			customer_id?: string | null;
			description?: string | null;
			gca_activated_at?: string | null;
			gca_activation_status?: string | null;
			is_active?: boolean | null;
			is_enabled?: boolean | null;
			status?: string | null;
			account_usage_purpose?: string | null;
			is_gca_enabled?: (boolean | string) | null;
			is_wallet_ready?: boolean | null;
			is_deleted?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'customers.update': {
		data?: {
			created_at?: string | null;
			customer_id?: string | null;
			description?: string | null;
			account_usage_purpose?: string | null;
			individual?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				country_of_residence?: string | null;
				dob?: string | null;
				email?: string | null;
				first_name?: string | null;
				identification_custom_type?: string | null;
				identification_type?: string | null;
				identification_value?: string | null;
				last_name?: string | null;
				nationality?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				identification_document_id?: string | null;
				address_proof_document_id?: string | null;
			} | null;
			is_enabled?: boolean | null;
			status?: string | null;
			is_active?: boolean | null;
			is_wallet_ready?: boolean | null;
			metadata?: Record<string, FinmoJsonValue> | null;
			org_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'fxConversions.create': {
		data?: {
			completed_at?: string | null;
			convert_at?: string | null;
			created_at?: string | null;
			credit_transaction_id?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			customer_id?: string | null;
			debit_transaction_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			fixed_side?: string | null;
			fx_conversion_id?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			invoice_id?: string | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			scope?: string | null;
			settle_by?: string | null;
			source_amount?: number | null;
			source_currency?: string | null;
			status?: string | null;
			target_amount?: number | null;
			target_currency?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'fxConversions.get': {
		data?: {
			completed_at?: string | null;
			convert_at?: string | null;
			created_at?: string | null;
			credit_transaction_id?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			customer_id?: string | null;
			debit_transaction_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			fixed_side?: string | null;
			fx_conversion_id?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			invoice_id?: string | null;
			metadata?: {
				payout_id?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			scope?: string | null;
			settle_by?: string | null;
			source_amount?: number | null;
			source_currency?: string | null;
			status?: string | null;
			target_amount?: number | null;
			target_currency?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'fxConversions.list': {
		data?: Array<{
			completed_at?: string | null;
			convert_at?: string | null;
			created_at?: string | null;
			credit_transaction_id?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			customer_id?: string | null;
			debit_transaction_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			fixed_side?: string | null;
			fx_conversion_id?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			invoice_id?: string | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			scope?: string | null;
			settle_by?: string | null;
			source_amount?: number | null;
			source_currency?: string | null;
			status?: string | null;
			target_amount?: number | null;
			target_currency?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'fxConversions.simulate': {
		data?: {
			completed_at?: string | null;
			convert_at?: string | null;
			created_at?: string | null;
			credit_transaction_id?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			customer_id?: string | null;
			debit_transaction_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			fixed_side?: string | null;
			fx_conversion_id?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			invoice_id?: string | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			scope?: string | null;
			settle_by?: string | null;
			source_amount?: number | null;
			source_currency?: string | null;
			status?: string | null;
			target_amount?: number | null;
			target_currency?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'fxRates.get': {
		data?: {
			created_at?: string | null;
			customer_id?: string | null;
			expire_at?: string | null;
			fixed_side?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			org_id?: string | null;
			settle_by?: string | null;
			source_amount?: number | null;
			source_currency?: string | null;
			target_amount?: number | null;
			target_currency?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'fxRates.quote': {
		data?: {
			created_at?: string | null;
			customer_id?: string | null;
			expire_at?: string | null;
			fixed_side?: string | null;
			fx_rate?: string | null;
			fx_rate_id?: string | null;
			org_id?: string | null;
			settle_by?: string | null;
			source_amount?: string | null;
			source_currency?: string | null;
			target_amount?: string | null;
			target_currency?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payinIntents.capture': Record<string, FinmoJsonValue>;
	'payinIntents.create': {
		data?: {
			payin_intent_id?: string | null;
			payin_intent_token?: string | null;
			recurring_payin_id?: string | null;
			checkout_id?: string | null;
			payin_id?: string | null;
			org_id?: string | null;
			customer_id?: string | null;
			payin_method_id?: string | null;
			redirect_url?: string | null;
			advanced_redirect_url?: Record<string, FinmoJsonValue> | null;
			is_auto_debit?: boolean | null;
			is_auto_capture?: boolean | null;
			is_captured?: boolean | null;
			country?: string | null;
			currency?: string | null;
			amount?: number | null;
			captured_amount?: number | null;
			status?: string | null;
			auth_status?: string | null;
			additional_data?: Record<string, FinmoJsonValue> | null;
			created_at?: string | null;
			connector_id?: string | null;
			card_tokenization_id?: string | null;
			capture_delay?: number | null;
			total_capture_count?: number | null;
			metadata?: Record<string, FinmoJsonValue> | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payinIntents.get': {
		data?: {
			payin_intent_id?: string | null;
			payin_intent_token?: string | null;
			recurring_payin_id?: string | null;
			checkout_id?: string | null;
			payin_id?: string | null;
			org_id?: string | null;
			customer_id?: string | null;
			payin_method_id?: string | null;
			redirect_url?: string | null;
			advanced_redirect_url?: {
				completed_url?: string | null;
				expired_url?: string | null;
				cancelled_url?: string | null;
				failed_url?: string | null;
				awaiting_funds_url?: string | null;
				payment_authorized_url?: string | null;
			} | null;
			is_auto_debit?: boolean | null;
			is_auto_capture?: boolean | null;
			is_captured?: boolean | null;
			country?: string | null;
			currency?: string | null;
			amount?: number | null;
			captured_amount?: number | null;
			status?: string | null;
			auth_status?: string | null;
			additional_data?: {
				every_x_days?: number | null;
				auth_increment_log?: Array<{
					date?: string | null;
					amount_increased_by?: number | null;
				}> | null;
				capture_payment_log?: Array<{
					capture_amount?: number | null;
					capture_count?: string | null;
				}> | null;
			} | null;
			created_at?: string | null;
			connector_id?: string | null;
			card_tokenization_id?: string | null;
			capture_delay?: number | null;
			total_capture_count?: number | null;
			metadata?: Record<string, FinmoJsonValue> | null;
			org_name?: string | null;
		} | null;
	};
	'payinIntents.increaseAuthorization': Record<string, FinmoJsonValue>;
	'payinIntents.list': {
		data?: Array<{
			payin_intent_id?: string | null;
			payin_intent_token?: string | null;
			recurring_payin_id?: string | null;
			checkout_id?: string | null;
			payin_id?: string | null;
			customer_id?: string | null;
			payin_method_id?: string | null;
			redirect_url?: string | null;
			advanced_redirect_url?: {
				completed_url?: string | null;
				expired_url?: string | null;
				cancelled_url?: string | null;
				failed_url?: string | null;
				awaiting_funds_url?: string | null;
				payment_authorized_url?: string | null;
			} | null;
			is_auto_debit?: boolean | null;
			is_auto_capture?: boolean | null;
			is_captured?: boolean | null;
			country?: string | null;
			currency?: string | null;
			amount?: number | null;
			captured_amount?: number | null;
			status?: string | null;
			auth_status?: string | null;
			additional_data?: Record<string, FinmoJsonValue> | null;
			created_at?: string | null;
			connector_id?: string | null;
			card_tokenization_id?: string | null;
			capture_delay?: number | null;
			total_capture_count?: number | null;
			metadata?: Record<string, FinmoJsonValue> | null;
		}> | null;
	};
	'payinMethods.getRequiredFields': {
		data?: {
			country?: string | null;
			currency?: string | null;
			default_expiry_time_seconds?: string | null;
			is_cancellable?: boolean | null;
			is_multiple_refund_allowed?: boolean | null;
			is_over_refundable?: boolean | null;
			is_partially_refundable?: boolean | null;
			is_payin_allowed?: boolean | null;
			is_refundable?: boolean | null;
			is_va_allowed?: boolean | null;
			max_amount?: number | null;
			max_expiration_time_in_seconds?: string | null;
			min_amount?: number | null;
			payin_method_category?: string | null;
			payin_method_class?: string | null;
			payin_method_description?: string | null;
			payin_method_group?: string | null;
			payin_method_id?: string | null;
			payin_method_instruction?: Array<string> | null;
			payin_method_logo?: string | null;
			payin_method_name?: string | null;
			payin_method_param?: Array<{
				field_description?: string | null;
				label?: string | null;
				mandatory?: boolean | null;
				name?: string | null;
				regex?: string | null;
				regex_description?: string | null;
				type?: string | null;
			}> | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payinMethods.list': {
		data?: Array<{
			country?: string | null;
			currency?: string | null;
			is_enabled?: boolean | null;
			is_payin_allowed?: boolean | null;
			is_va_allowed?: boolean | null;
			payin_method_category?: string | null;
			payin_method_class?: string | null;
			payin_method_description?: string | null;
			payin_method_group?: string | null;
			payin_method_id?: string | null;
			payin_method_logo?: string | null;
			payin_method_name?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payins.cancel': {
		data?: {
			additional_data?: Record<string, FinmoJsonValue> | null;
			advanced_redirect_url?: string | null;
			amount?: number | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_completely_refunded?: boolean | null;
			is_fees_charged?: boolean | null;
			is_multiple_refund_allowed?: boolean | null;
			is_over_refundable?: boolean | null;
			is_paid?: boolean | null;
			is_partially_paid?: boolean | null;
			is_partially_refundable?: boolean | null;
			is_reconciled?: boolean | null;
			is_refund_initiated?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: string | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			pay_code?: {
				text?: string | null;
			} | null;
			payin_id?: string | null;
			payin_method_category?: string | null;
			payin_method_description?: string | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			payin_type?: string | null;
			receipt_email?: string | null;
			redirect_url?: string | null;
			refund_amount_completed?: string | null;
			refund_amount_requested?: string | null;
			refund_currency_completed?: string | null;
			refund_currency_requested?: string | null;
			refund_status?: string | null;
			sender_party_detail?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payins.create': {
		data?: {
			/** Varies with different payins */
			additional_data?: Record<string, FinmoJsonValue> | null;
			advanced_redirect_url?: string | null;
			amount?: number | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_completely_refunded?: boolean | null;
			is_fees_charged?: boolean | null;
			is_multiple_refund_allowed?: boolean | null;
			is_over_refundable?: boolean | null;
			is_paid?: boolean | null;
			is_partially_paid?: boolean | null;
			is_partially_refundable?: boolean | null;
			is_reconciled?: boolean | null;
			is_refund_initiated?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: string | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			/** Object containing payment method–specific information returned after a payin is created. The contents of this object vary based on the payin_method_name. */
			pay_code?: {
				text?: string | null;
				/** Returned when the payment method requires the user to be redirected to complete the payment */
				redirect_url?: string | null;
			} | null;
			payin_id?: string | null;
			payin_method_category?: string | null;
			payin_method_description?: string | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			payin_type?: string | null;
			reciept_email?: string | null;
			redirect_url?: string | null;
			refund_amount_completed?: string | null;
			refund_amount_requested?: string | null;
			refund_currency_completed?: string | null;
			refund_currency_requested?: string | null;
			refund_status?: string | null;
			sender_party_detail?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payins.downloadMemo': FileOutput;
	'payins.get': {
		data?: {
			additional_data?: Record<string, FinmoJsonValue> | null;
			advanced_redirect_url?: string | null;
			amount?: number | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_completely_refunded?: boolean | null;
			is_fees_charged?: boolean | null;
			is_multiple_refund_allowed?: boolean | null;
			is_over_refundable?: boolean | null;
			is_paid?: boolean | null;
			is_partially_paid?: boolean | null;
			is_partially_refundable?: boolean | null;
			is_reconciled?: boolean | null;
			is_refund_initiated?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: string | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			pay_code?: {
				text?: string | null;
			} | null;
			payin_id?: string | null;
			payin_method_category?: string | null;
			payin_method_description?: string | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			payin_type?: string | null;
			receipt_email?: string | null;
			redirect_url?: string | null;
			refund_amount_completed?: string | null;
			refund_amount_requested?: string | null;
			refund_currency_completed?: string | null;
			refund_currency_requested?: string | null;
			refund_status?: string | null;
			sender_party_detail?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payins.list': {
		data?: Array<{
			additional_data?: Record<string, FinmoJsonValue> | null;
			advanced_redirect_url?: string | null;
			amount?: number | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_completely_refunded?: boolean | null;
			is_fees_charged?: boolean | null;
			is_multiple_refund_allowed?: boolean | null;
			is_over_refundable?: boolean | null;
			is_paid?: boolean | null;
			is_partially_paid?: boolean | null;
			is_partially_refundable?: boolean | null;
			is_reconciled?: boolean | null;
			is_refund_initiated?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: string | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			pay_code?: {
				qr_code?: string | null;
			} | null;
			payin_id?: string | null;
			payin_method_category?: string | null;
			payin_method_description?: string | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			payin_type?: string | null;
			reciept_email?: string | null;
			redirect_url?: string | null;
			refund_amount_completed?: string | null;
			refund_amount_requested?: string | null;
			refund_currency_completed?: string | null;
			refund_currency_requested?: string | null;
			refund_status?: string | null;
			sender_party_detail?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payins.simulate': {
		data?: {
			additional_data?: {
				bank_reference_id?: string | null;
			} | null;
			advanced_redirect_url?: string | null;
			amount?: number | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: number | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: number | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_completely_refunded?: boolean | null;
			is_fees_charged?: boolean | null;
			is_multiple_refund_allowed?: boolean | null;
			is_over_refundable?: boolean | null;
			is_paid?: boolean | null;
			is_partially_paid?: boolean | null;
			is_partially_refundable?: boolean | null;
			is_reconciled?: boolean | null;
			is_refund_initiated?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: number | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			pay_code?: {
				text?: string | null;
			} | null;
			payin_id?: string | null;
			payin_method_category?: string | null;
			payin_method_description?: string | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			payin_type?: string | null;
			reciept_email?: string | null;
			redirect_url?: string | null;
			refund_amount_completed?: string | null;
			refund_amount_requested?: string | null;
			refund_currency_completed?: string | null;
			refund_currency_requested?: string | null;
			refund_status?: string | null;
			sender_party_detail?: {
				account_holder_name?: string | null;
				account_number?: string | null;
				bsb?: string | null;
				payment_reference_id?: string | null;
				sender_description?: string | null;
				sender_reference?: string | null;
			} | null;
			status?: string | null;
			tax_on_fees?: number | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'paymentPlans.create': {
		data?: {
			/** Unique identifier for the payment plan */
			payment_plan_id?: string | null;
			/** Name of the payment plan */
			payment_plan_name?: string | null;
			/** Currency code for the payment plan */
			currency?: string | null;
			/** Country code for the payment plan */
			country?: string | null;
			/** Frequency of the payment plan */
			frequency?: string | null;
			/** Total amount for the entire payment plan */
			total_amount?: number | null;
			/** Whether the payment plan supports auto-debit functionality */
			is_auto_debit?: boolean | null;
			/** Initial delay in minutes before the first payment is processed */
			initial_activation_delay?: number | null;
			/** Human readable text for initial activation delay */
			initial_activation_delay_text?: string | null;
			/** Number of cycles for the payment plan */
			number_of_cycles?: number | null;
			/** Amount per cycle for fixed amount plans */
			amount_per_cycle?: number | null;
			/** Custom schedule for variable amount plans */
			plan_schedule?: Array<{
				amount?: number | null;
				time_period?: number | null;
			}> | null;
			/** Timestamp when the payment plan was created */
			created_at?: string | null;
			/** Timestamp when the payment plan was last updated */
			updated_at?: string | null;
			/** Whether the payment plan is currently active */
			is_active?: boolean | null;
			/** Description of the payment plan */
			description?: string | null;
			/** Whether the payment plan uses fixed amounts per cycle */
			is_fixed_amount?: boolean | null;
		} | null;
		/** Unique identifier for the API request */
		request_id?: string | null;
		/** Timestamp when the request was processed */
		request_time?: string | null;
		/** HTTP status code */
		status_code?: number | null;
		/** HTTP status text */
		status_text?: string | null;
		/** Whether the request was successful */
		success?: boolean | null;
	};
	'paymentPlans.delete': {
		data?: {
			payment_plan_id?: string | null;
			payment_plan_name?: string | null;
			currency?: string | null;
			country?: string | null;
			frequency?: string | null;
			total_amount?: number | null;
			is_auto_debit?: boolean | null;
			initial_activation_delay?: number | null;
			initial_activation_delay_text?: string | null;
			number_of_cycles?: number | null;
			amount_per_cycle?: number | null;
			plan_schedule?: Array<{
				amount?: number | null;
				time_period?: number | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			deleted_at?: string | null;
			org_id?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'paymentPlans.get': {
		data?: {
			payment_plan_id?: string | null;
			payment_plan_name?: string | null;
			currency?: string | null;
			country?: string | null;
			frequency?: string | null;
			total_amount?: number | null;
			is_auto_debit?: boolean | null;
			initial_activation_delay?: number | null;
			initial_activation_delay_text?: string | null;
			number_of_cycles?: number | null;
			amount_per_cycle?: number | null;
			plan_schedule?: Array<{
				amount?: number | null;
				time_period?: number | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
			is_active?: boolean | null;
			description?: string | null;
			is_fixed_amount?: boolean | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'paymentPlans.list': {
		data?: Array<{
			payment_plan_id?: string | null;
			payment_plan_name?: string | null;
			currency?: string | null;
			country?: string | null;
			frequency?: string | null;
			total_amount?: number | null;
			is_auto_debit?: boolean | null;
			initial_activation_delay?: number | null;
			initial_activation_delay_text?: string | null;
			number_of_cycles?: number | null;
			amount_per_cycle?: number | null;
			plan_schedule?: Array<{
				amount?: number | null;
				time_period?: number | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
			is_active?: boolean | null;
			description?: string | null;
			is_fixed_amount?: boolean | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutBeneficiaries.create': {
		data?: {
			aba?: string | null;
			account_number?: string | null;
			bank_code?: string | null;
			bank_country?: string | null;
			bank_name?: string | null;
			beneficiary_name?: string | null;
			bic_swift?: string | null;
			intermediary_bic_swift?: string | null;
			branch_code?: string | null;
			bsb?: string | null;
			company?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				company_email?: string | null;
				company_incorporation_country?: string | null;
				name?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				registration_number?: string | null;
				identification_type?: string | null;
				identification_value?: string | null;
			} | null;
			created_at?: string | null;
			created_by?: string | null;
			currency?: string | null;
			description?: string | null;
			iban?: string | null;
			ifsc?: string | null;
			is_active?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			pay_id?: string | null;
			pay_id_type?: string | null;
			payout_beneficiary_id?: string | null;
			proxy_type?: string | null;
			proxy_value?: string | null;
			sort_code?: string | null;
			type?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutBeneficiaries.get': {
		data?: Array<{
			aba?: string | null;
			account_number?: string | null;
			bank_code?: string | null;
			bank_country?: string | null;
			bank_name?: string | null;
			bic_swift?: string | null;
			intermediary_bic_swift?: string | null;
			branch_code?: string | null;
			bsb?: string | null;
			created_at?: string | null;
			created_by?: string | null;
			currency?: string | null;
			description?: string | null;
			iban?: string | null;
			ifsc?: string | null;
			individual?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				country_of_residence?: string | null;
				dob?: string | null;
				email?: string | null;
				first_name?: string | null;
				identification_custom_type?: string | null;
				identification_type?: string | null;
				identification_value?: string | null;
				last_name?: string | null;
				nationality?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
			} | null;
			additional_data?: {
				change_log?: Array<{
					timestamp?: string | null;
					updated_by?: string | null;
					fields?: {
						key_name?: {
							prev_value?: string | null;
							new_value?: string | null;
						} | null;
					} | null;
				}> | null;
			} | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			pay_id?: string | null;
			pay_id_type?: string | null;
			payout_beneficiary_id?: string | null;
			proxy_type?: string | null;
			proxy_value?: string | null;
			sort_code?: string | null;
			type?: string | null;
			updated_at?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutBeneficiaries.list': {
		data?: Array<{
			aba?: string | null;
			account_number?: string | null;
			bank_code?: string | null;
			bank_country?: string | null;
			bank_name?: string | null;
			bic_swift?: string | null;
			intermediary_bic_swift?: string | null;
			branch_code?: string | null;
			bsb?: string | null;
			created_at?: string | null;
			created_by?: string | null;
			currency?: string | null;
			description?: string | null;
			iban?: string | null;
			ifsc?: string | null;
			individual?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				country_of_residence?: string | null;
				dob?: string | null;
				email?: string | null;
				first_name?: string | null;
				identification_custom_type?: string | null;
				identification_type?: string | null;
				identification_value?: string | null;
				last_name?: string | null;
				nationality?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
			} | null;
			additional_data?: {
				change_log?: Array<{
					timestamp?: string | null;
					updated_by?: string | null;
					fields?: {
						key_name?: {
							prev_value?: string | null;
							new_value?: string | null;
						} | null;
					} | null;
				}> | null;
			} | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			pay_id?: string | null;
			pay_id_type?: string | null;
			payout_beneficiary_id?: string | null;
			proxy_type?: string | null;
			proxy_value?: string | null;
			sort_code?: string | null;
			type?: string | null;
			updated_at?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutBeneficiaries.update': {
		data?: {
			aba?: string | null;
			account_number?: string | null;
			bank_code?: string | null;
			bank_country?: string | null;
			bank_name?: string | null;
			beneficiary_name?: string | null;
			bic_swift?: string | null;
			intermediary_bic_swift?: string | null;
			branch_code?: string | null;
			bsb?: string | null;
			company?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				company_email?: string | null;
				company_incorporation_country?: string | null;
				name?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				registration_number?: string | null;
				identification_type?: string | null;
				identification_value?: string | null;
			} | null;
			additional_data?: {
				change_log?: Array<{
					timestamp?: string | null;
					updated_by?: string | null;
					fields?: {
						key_name?: {
							prev_value?: string | null;
							new_value?: string | null;
						} | null;
					} | null;
				}> | null;
			} | null;
			created_at?: string | null;
			created_by?: string | null;
			currency?: string | null;
			description?: string | null;
			iban?: string | null;
			ifsc?: string | null;
			is_active?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			pay_id?: string | null;
			pay_id_type?: string | null;
			payout_beneficiary_id?: string | null;
			proxy_type?: string | null;
			proxy_value?: string | null;
			sort_code?: string | null;
			type?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutBeneficiaries.validate': {
		data?: {
			aba?: string | null;
			account_number?: string | null;
			bank_code?: string | null;
			bank_country?: string | null;
			bank_name?: string | null;
			beneficiary_name?: string | null;
			bic_swift?: string | null;
			intermediary_bic_swift?: string | null;
			branch_code?: string | null;
			bsb?: string | null;
			company?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				company_email?: string | null;
				company_incorporation_country?: string | null;
				name?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				registration_number?: string | null;
				identification_type?: string | null;
				identification_value?: string | null;
			} | null;
			additional_data?: {
				account_holder_name?: string | null;
				validation_status?: string | null;
				response_code?: string | null;
				validation_result?: string | null;
			} | null;
			created_at?: string | null;
			created_by?: string | null;
			currency?: string | null;
			description?: string | null;
			iban?: string | null;
			ifsc?: string | null;
			is_active?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			pay_id?: string | null;
			pay_id_type?: string | null;
			payout_beneficiary_id?: string | null;
			proxy_type?: string | null;
			proxy_value?: string | null;
			sort_code?: string | null;
			type?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutMethods.getRequiredFields': {
		data?: {
			beneficiary_country?: string | null;
			beneficiary_currency?: string | null;
			currency?: string | null;
			is_contract_required?: (boolean | string) | null;
			is_returnable?: (boolean | string) | null;
			max_amount?: number | null;
			min_amount?: number | null;
			payout_beneficiary_param?: {
				base_param?: Array<{
					field_description?: string | null;
					mandatory?: boolean | null;
					name?: string | null;
					regex?: string | null;
					regex_description?: string | null;
					type?: string | null;
				}> | null;
				company?: Array<{
					field_description?: string | null;
					mandatory?: boolean | null;
					name?: string | null;
					regex?: string | null;
					regex_description?: string | null;
					type?: string | null;
				}> | null;
				individual?: Array<{
					field_description?: string | null;
					mandatory?: boolean | null;
					name?: string | null;
					regex?: string | null;
					regex_description?: string | null;
					type?: string | null;
				}> | null;
			} | null;
			payout_method_category?: string | null;
			payout_method_class?: string | null;
			payout_method_description?: string | null;
			payout_method_group?: string | null;
			payout_method_id?: string | null;
			payout_method_logo?: string | null;
			payout_method_name?: string | null;
			payout_method_param?: Record<string, FinmoJsonValue> | null;
			payout_sender_param?: {
				type?: string | null;
				company?: {
					name?: string | null;
					incorporation_country?: string | null;
					registration_number?: string | null;
					address_line1?: string | null;
					address_city?: string | null;
				} | null;
			} | null;
			sender_country?: string | null;
			sender_currency?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutMethods.list': {
		data?: Array<{
			beneficiary_country?: string | null;
			beneficiary_currency?: string | null;
			is_enabled?: boolean | null;
			is_returnable?: (boolean | string) | null;
			max_amount?: number | null;
			min_amount?: number | null;
			payout_method_category?: string | null;
			payout_method_class?: string | null;
			payout_method_description?: string | null;
			payout_method_group?: string | null;
			payout_method_id?: string | null;
			payout_method_logo?: string | null;
			payout_method_name?: string | null;
			sender_country?: string | null;
			sender_currency?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutSenders.create': {
		data?: {
			payout_sender_id?: string | null;
			org_id?: string | null;
			type?: string | null;
			sender_name?: string | null;
			description?: string | null;
			metadata?: Record<string, FinmoJsonValue> | null;
			email?: string | null;
			organization_reference_id?: string | null;
			address_line1?: string | null;
			address_line2?: string | null;
			address_city?: string | null;
			address_state?: string | null;
			address_country?: string | null;
			address_zip_code?: string | null;
			phone_number?: string | null;
			phone_country_code?: string | null;
			phone_number_e164?: string | null;
			individual?: {
				first_name?: string | null;
				last_name?: string | null;
				dob?: string | null;
				nationality?: string | null;
				country_of_residence?: string | null;
				identification_type?: string | null;
				identification_custom_type?: string | null;
				identification_value?: string | null;
			} | null;
			company?: {
				name?: string | null;
				registration_number?: string | null;
				incorporation_country?: string | null;
			} | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutSenders.delete': {
		data?: {
			payout_sender_id?: string | null;
			org_id?: string | null;
			type?: string | null;
			sender_name?: string | null;
			description?: string | null;
			metadata?: Record<string, FinmoJsonValue> | null;
			email?: string | null;
			organization_reference_id?: string | null;
			address_line1?: string | null;
			address_line2?: string | null;
			address_city?: string | null;
			address_state?: string | null;
			address_country?: string | null;
			address_zip_code?: string | null;
			phone_number?: string | null;
			phone_country_code?: string | null;
			phone_number_e164?: string | null;
			individual?: {
				first_name?: string | null;
				last_name?: string | null;
				dob?: string | null;
				nationality?: string | null;
				country_of_residence?: string | null;
				identification_type?: string | null;
				identification_custom_type?: string | null;
				identification_value?: string | null;
			} | null;
			company?: {
				name?: string | null;
				registration_number?: string | null;
				incorporation_country?: string | null;
			} | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutSenders.get': {
		data?: {
			company?: {
				address_city?: string | null;
				address_country?: string | null;
				address_line1?: string | null;
				address_line2?: string | null;
				address_state?: string | null;
				address_zip_code?: string | null;
				company_email?: string | null;
				company_incorporation_country?: string | null;
				name?: string | null;
				phone_country_code?: string | null;
				phone_number?: string | null;
				phone_number_e164?: string | null;
				registration_number?: string | null;
			} | null;
			created_at?: string | null;
			created_by?: string | null;
			description?: string | null;
			is_active?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payout_sender_id?: string | null;
			sender_name?: string | null;
			type?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutSenders.list': {
		data?: Array<{
			payout_sender_id?: string | null;
			org_id?: string | null;
			type?: string | null;
			sender_name?: string | null;
			description?: string | null;
			metadata?: Record<string, FinmoJsonValue> | null;
			email?: string | null;
			organization_reference_id?: string | null;
			address_line1?: string | null;
			address_line2?: string | null;
			address_city?: string | null;
			address_state?: string | null;
			address_country?: string | null;
			address_zip_code?: string | null;
			phone_number?: string | null;
			phone_country_code?: string | null;
			phone_number_e164?: string | null;
			individual?: {
				first_name?: string | null;
				last_name?: string | null;
				dob?: string | null;
				nationality?: string | null;
				country_of_residence?: string | null;
				identification_type?: string | null;
				identification_custom_type?: string | null;
				identification_value?: string | null;
			} | null;
			company?: {
				name?: string | null;
				registration_number?: string | null;
				incorporation_country?: string | null;
			} | null;
			additional_data?: Record<string, FinmoJsonValue> | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: string | null;
		}> | null;
		_metadata?: {
			page?: number | null;
			page_count?: number | null;
			total_count?: number | null;
			current_page_count?: number | null;
			max_per_page?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
				previous?: string | null;
				first?: string | null;
				last?: string | null;
			} | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutSenders.update': {
		data?: {
			payout_sender_id?: string | null;
			org_id?: string | null;
			type?: string | null;
			sender_name?: string | null;
			description?: string | null;
			metadata?: Record<string, FinmoJsonValue> | null;
			email?: string | null;
			organization_reference_id?: string | null;
			address_line1?: string | null;
			address_line2?: string | null;
			address_city?: string | null;
			address_state?: string | null;
			address_country?: string | null;
			address_zip_code?: string | null;
			phone_number?: string | null;
			phone_country_code?: string | null;
			phone_number_e164?: string | null;
			individual?: {
				first_name?: string | null;
				last_name?: string | null;
				dob?: string | null;
				nationality?: string | null;
				country_of_residence?: string | null;
				identification_type?: string | null;
				identification_custom_type?: string | null;
				identification_value?: string | null;
			} | null;
			company?: {
				name?: string | null;
				registration_number?: string | null;
				incorporation_country?: string | null;
			} | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payoutSenders.validate': {
		sender_name?: string | null;
		type?: string | null;
		description?: string | null;
		metadata?: Record<string, FinmoJsonValue> | null;
		email?: string | null;
		organization_reference_id?: string | null;
		address_line1?: string | null;
		address_line2?: string | null;
		address_city?: string | null;
		address_state?: string | null;
		address_country?: string | null;
		address_zip_code?: string | null;
		phone_number?: string | null;
		phone_country_code?: string | null;
		phone_number_e164?: string | null;
		individual?: {
			first_name?: string | null;
			last_name?: string | null;
			dob?: string | null;
			nationality?: string | null;
			country_of_residence?: string | null;
			identification_type?: string | null;
			identification_custom_type?: string | null;
			identification_value?: string | null;
		} | null;
		company?: {
			name?: string | null;
			registration_number?: string | null;
			incorporation_country?: string | null;
		} | null;
	};
	'payouts.create': {
		data?: {
			additional_data?: string | null;
			beneficiary_amount?: number | null;
			beneficiary_country?: string | null;
			beneficiary_currency?: string | null;
			bulk_payout_id?: string | null;
			created_at?: string | null;
			customer_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			fx_conversion_id?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			is_chargeable?: boolean | null;
			is_fees_charged?: boolean | null;
			is_paid?: boolean | null;
			is_reconciled?: boolean | null;
			is_returnable?: (boolean | string) | null;
			is_returned?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: string | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			payout_beneficiary_id?: string | null;
			payout_beneficiary_param?: {
				account_number?: string | null;
				bank_country?: string | null;
				bsb?: string | null;
				currency?: string | null;
				individual?: {
					first_name?: string | null;
					last_name?: string | null;
				} | null;
				type?: string | null;
			} | null;
			payout_id?: string | null;
			payout_method_name?: string | null;
			payout_method_param?: Record<string, FinmoJsonValue> | null;
			payout_reference?: string | null;
			payout_returned_transaction_id?: string | null;
			payout_returned_wallet_id?: string | null;
			payout_returned_wallet_transaction_id?: string | null;
			payout_sender_id?: string | null;
			payout_sender_param?: {
				type?: string | null;
				company?: {
					name?: string | null;
					incorporation_country?: string | null;
					registration_number?: string | null;
					address_line1?: string | null;
					address_city?: string | null;
				} | null;
			} | null;
			payout_type?: string | null;
			purpose_code?: string | null;
			reason_for_failure?: string | null;
			reason_for_return?: string | null;
			receipt_email?: string | null;
			released_at?: string | null;
			returned_amount?: string | null;
			returned_at?: string | null;
			returned_currency?: string | null;
			scope?: string | null;
			sender_amount?: number | null;
			sender_country?: string | null;
			sender_currency?: string | null;
			statement_descriptor?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payouts.downloadMemo': FileOutput;
	'payouts.get': {
		data?: {
			additional_data?: string | null;
			beneficiary_amount?: number | null;
			beneficiary_country?: string | null;
			beneficiary_currency?: string | null;
			bulk_payout_id?: string | null;
			created_at?: string | null;
			customer_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			fx_conversion_id?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			is_chargeable?: boolean | null;
			is_fees_charged?: boolean | null;
			is_paid?: boolean | null;
			is_reconciled?: boolean | null;
			is_returnable?: (boolean | string) | null;
			is_returned?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: string | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			payout_beneficiary_id?: string | null;
			payout_beneficiary_param?: {
				account_number?: string | null;
				bank_country?: string | null;
				bsb?: string | null;
				currency?: string | null;
				individual?: {
					first_name?: string | null;
					last_name?: string | null;
				} | null;
				type?: string | null;
			} | null;
			payout_id?: string | null;
			payout_method_name?: string | null;
			payout_method_param?: Record<string, FinmoJsonValue> | null;
			payout_reference?: string | null;
			payout_returned_transaction_id?: string | null;
			payout_returned_wallet_id?: string | null;
			payout_returned_wallet_transaction_id?: string | null;
			payout_sender_id?: string | null;
			payout_sender_param?: Record<string, FinmoJsonValue> | null;
			payout_type?: string | null;
			purpose_code?: string | null;
			reason_for_failure?: string | null;
			reason_for_return?: string | null;
			receipt_email?: string | null;
			released_at?: string | null;
			returned_amount?: string | null;
			returned_at?: string | null;
			returned_currency?: string | null;
			scope?: string | null;
			sender_amount?: number | null;
			sender_country?: string | null;
			sender_currency?: string | null;
			statement_descriptor?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payouts.list': {
		data?: {
			beneficiary_amount?: number | null;
			beneficiary_currency?: string | null;
			created_at?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			fx_conversion_id?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			is_fees_charged?: boolean | null;
			is_paid?: boolean | null;
			is_reconciled?: boolean | null;
			is_returned?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: string | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			payout_beneficiary_id?: string | null;
			payout_beneficiary_param?: {
				account_number?: string | null;
				bank_country?: string | null;
				bsb?: string | null;
				currency?: string | null;
				individual?: Record<string, FinmoJsonValue> | null;
				name?: string | null;
				type?: string | null;
			} | null;
			payout_id?: string | null;
			payout_method_name?: string | null;
			payout_method_param?: Record<string, FinmoJsonValue> | null;
			payout_returned_transaction_id?: string | null;
			payout_returned_wallet_id?: string | null;
			payout_returned_wallet_transaction_id?: string | null;
			payout_sender_id?: string | null;
			payout_sender_param?: Record<string, FinmoJsonValue> | null;
			payout_type?: string | null;
			purpose_code?: string | null;
			returned_amount?: string | null;
			returned_at?: string | null;
			returned_currency?: string | null;
			sender_amount?: number | null;
			sender_currency?: string | null;
			statement_descriptor?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'payouts.simulate': {
		data?: {
			additional_data?: string | null;
			beneficiary_amount?: number | null;
			beneficiary_country?: string | null;
			beneficiary_currency?: string | null;
			bulk_payout_id?: string | null;
			created_at?: string | null;
			customer_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			fx_conversion_id?: string | null;
			fx_rate?: number | null;
			fx_rate_id?: string | null;
			is_chargeable?: boolean | null;
			is_fees_charged?: boolean | null;
			is_paid?: boolean | null;
			is_reconciled?: boolean | null;
			is_returnable?: (boolean | string) | null;
			is_returned?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: string | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			payout_beneficiary_id?: string | null;
			payout_beneficiary_param?: {
				account_number?: string | null;
				bank_country?: string | null;
				bsb?: string | null;
				currency?: string | null;
				individual?: {
					first_name?: string | null;
					last_name?: string | null;
				} | null;
				type?: string | null;
			} | null;
			payout_id?: string | null;
			payout_method_name?: string | null;
			payout_method_param?: Record<string, FinmoJsonValue> | null;
			payout_reference?: string | null;
			payout_returned_transaction_id?: string | null;
			payout_returned_wallet_id?: string | null;
			payout_returned_wallet_transaction_id?: string | null;
			payout_sender_id?: string | null;
			payout_sender_param?: Record<string, FinmoJsonValue> | null;
			payout_type?: string | null;
			purpose_code?: string | null;
			reason_for_failure?: string | null;
			reason_for_return?: string | null;
			receipt_email?: string | null;
			released_at?: string | null;
			returned_amount?: string | null;
			returned_at?: string | null;
			returned_currency?: string | null;
			scope?: string | null;
			sender_amount?: number | null;
			sender_country?: string | null;
			sender_currency?: string | null;
			statement_descriptor?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'qrCodes.decode': {
		success?: boolean | null;
		status_code?: number | null;
		status_text?: string | null;
		request_id?: string | null;
		request_time?: string | null;
		data?: {
			/** Status of the QR code decoding */
			status?: boolean | null;
			/** Message from the QR code decoding from the connector */
			message?: string | null;
			/** Unique reference number extracted from the QR code */
			reference_number?: string | null;
			/** Name of the payment beneficiary as encoded in the QR code */
			name?: string | null;
			/** Payment amount encoded in the QR code (if present) */
			amount?: string | null;
		} | null;
	};
	'recurringPayins.chargeNow': Record<string, FinmoJsonValue>;
	'recurringPayins.create': {
		data?: {
			/** Unique identifier for the recurring payin */
			recurring_payin_id?: string | null;
			/** Payment plan ID if linked to a payment plan */
			payment_plan_id?: string | null;
			/** Customer ID if linked to a customer */
			customer_id?: string | null;
			/** Token for the recurring payin used in redirect URLs */
			recurring_payin_token?: string | null;
			/** Redirect URL for customer to complete recurring payment setup */
			redirect_url?: string | null;
			/** Delay in minutes before first payment */
			initial_activation_delay?: number | null;
			/** Human readable text for activation delay */
			initial_activation_delay_text?: string | null;
			/** Whether payments are automatically debited */
			is_auto_debit?: boolean | null;
			/** Whether the recurring amount is fixed */
			is_amount_fixed?: boolean | null;
			/** Whether payments are triggered manually */
			is_triggered_manually?: boolean | null;
			/** Country code for the recurring payment */
			country?: string | null;
			/** Currency code for the recurring payment */
			currency?: string | null;
			/** Amount for each recurring payment */
			amount?: number | null;
			/** Current status of the recurring payin */
			status?: string | null;
			/** Frequency of recurring payments */
			frequency?: string | null;
			/** Start date and time for recurring payments */
			start_at?: string | null;
			/** End date and time for recurring payments */
			end_at?: string | null;
			/** Date and time when recurring payin was created */
			created_at?: string | null;
			/** Date and time for the next scheduled payment */
			next_installment_at?: string | null;
			/** Additional data for the recurring payin */
			additional_data?: {
				contract_activation_on?: string | null;
				contract_activated_at?: string | null;
				total_installments_completed?: number | null;
			} | null;
			/** Whether the recurring payin is currently active */
			is_active?: boolean | null;
		} | null;
		/** Unique identifier for the API request */
		request_id?: string | null;
		/** Timestamp when the request was processed */
		request_time?: string | null;
		/** HTTP status code */
		status_code?: number | null;
		/** HTTP status text */
		status_text?: string | null;
		/** Whether the request was successful */
		success?: boolean | null;
	};
	'recurringPayins.get': {
		data?: {
			recurring_payin_id?: string | null;
			payment_plan_id?: string | null;
			customer_id?: string | null;
			recurring_payin_token?: string | null;
			redirect_url?: string | null;
			initial_activation_delay?: number | null;
			initial_activation_delay_text?: string | null;
			is_auto_debit?: boolean | null;
			is_amount_fixed?: boolean | null;
			is_triggered_manually?: boolean | null;
			country?: string | null;
			currency?: string | null;
			amount?: number | null;
			status?: string | null;
			frequency?: string | null;
			start_at?: string | null;
			end_at?: string | null;
			created_at?: string | null;
			next_installment_at?: string | null;
			additional_data?: Record<string, FinmoJsonValue> | null;
			is_active?: boolean | null;
			org_name?: string | null;
		} | null;
	};
	'recurringPayins.list': {
		data?: Array<{
			recurring_payin_id?: string | null;
			payment_plan_id?: string | null;
			customer_id?: string | null;
			recurring_payin_token?: string | null;
			redirect_url?: string | null;
			initial_activation_delay?: number | null;
			initial_activation_delay_text?: string | null;
			is_auto_debit?: boolean | null;
			is_amount_fixed?: boolean | null;
			is_triggered_manually?: boolean | null;
			country?: string | null;
			currency?: string | null;
			amount?: number | null;
			status?: string | null;
			frequency?: string | null;
			start_at?: string | null;
			end_at?: string | null;
			created_at?: string | null;
			next_installment_at?: string | null;
			additional_data?: Record<string, FinmoJsonValue> | null;
			is_active?: boolean | null;
		}> | null;
	};
	'refunds.create': {
		data?: {
			amount?: number | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			is_fees_charged?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payin_id?: string | null;
			payin_method_name?: string | null;
			receipt_email?: string | null;
			refund_id?: string | null;
			refunded_at?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'refunds.get': {
		data?: {
			amount?: number | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			is_fees_charged?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payin_id?: string | null;
			payin_method_name?: string | null;
			receipt_email?: string | null;
			refund_id?: string | null;
			refunded_at?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'refunds.list': {
		data?: Array<{
			amount?: number | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			is_fees_charged?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payin_id?: string | null;
			payin_method_name?: string | null;
			receipt_email?: string | null;
			refund_id?: string | null;
			refunded_at?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'refunds.simulate': {
		data?: {
			amount?: number | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: number | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: number | null;
			is_fees_charged?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			payin_id?: string | null;
			payin_method_name?: string | null;
			receipt_email?: string | null;
			refund_id?: string | null;
			refunded_at?: string | null;
			status?: string | null;
			tax_on_fees?: number | null;
			transaction_id?: string | null;
			type?: string | null;
			updated_at?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'transactions.get': {
		data?: {
			additional_data?: string | null;
			amount?: number | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			event_description?: string | null;
			event_id?: string | null;
			event_name?: string | null;
			event_type?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: number | null;
			fees_without_tax?: number | null;
			invoice_id?: string | null;
			is_reconciled?: boolean | null;
			is_settled?: boolean | null;
			net_amount?: number | null;
			org_id?: string | null;
			scope?: string | null;
			settlement_id?: string | null;
			tax_on_fees?: number | null;
			transaction_id?: string | null;
			updated_at?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'transactions.list': {
		data?: Array<{
			additional_data?: string | null;
			amount?: number | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			event_description?: string | null;
			event_id?: string | null;
			event_name?: string | null;
			event_type?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: number | null;
			fees_without_tax?: number | null;
			invoice_id?: string | null;
			is_reconciled?: boolean | null;
			is_settled?: boolean | null;
			net_amount?: number | null;
			org_id?: string | null;
			scope?: string | null;
			settlement_id?: string | null;
			tax_on_fees?: number | null;
			transaction_id?: string | null;
			updated_at?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'virtualAccounts.create': {
		data?: {
			category?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			deleted_at?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: number | null;
			fees_without_tax?: number | null;
			is_active?: boolean | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_deleted?: boolean | null;
			is_expired?: boolean | null;
			is_fees_charged?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			pay_code?: {
				text?: string | null;
			} | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			scope?: string | null;
			tax_on_fees?: number | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'virtualAccounts.delete': {
		data?: {
			category?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			deleted_at?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: number | null;
			fees_without_tax?: number | null;
			is_active?: boolean | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_deleted?: boolean | null;
			is_expired?: boolean | null;
			is_fees_charged?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			pay_code?: {
				text?: string | null;
			} | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			scope?: string | null;
			tax_on_fees?: number | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'virtualAccounts.get': {
		data?: {
			category?: string | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			deleted_at?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_without_tax?: number | null;
			fees_including_tax?: number | null;
			fees_currency?: string | null;
			is_active?: boolean | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_deleted?: boolean | null;
			is_expired?: boolean | null;
			is_fees_charged?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: {
				client_reference?: string | null;
				'customer-name'?: string | null;
				'order-id'?: string | null;
			} | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			pay_code?: {
				text?: string | null;
			} | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			payin_wallet_id?: string | null;
			scope?: string | null;
			tax_on_fees?: number | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		success?: boolean | null;
	};
	'virtualAccounts.list': {
		_metadata?: {
			current_page_count?: number | null;
			links?: {
				first?: string | null;
				last?: string | null;
				next?: string | null;
				previous?: string | null;
				self?: string | null;
			} | null;
			max_per_page?: number | null;
			page?: number | null;
			page_count?: number | null;
			total_count?: number | null;
		} | null;
		data?: Array<{
			category?: string | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			deleted_at?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_without_tax?: number | null;
			fees_including_tax?:
				| (number | null | string | null | FinmoJsonValue | null)
				| null;
			fees_currency?: string | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			is_expired?: boolean | null;
			is_fees_charged?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: {
				client_reference?: string | null;
				'customer-name'?: string | null;
				'order-id'?: string | null;
			} | null;
			org_id?: string | null;
			pay_code?: {
				text?: string | null;
			} | null;
			payin_method_name?: string | null;
			payin_method_param?: {
				payid_reference?: string | null;
			} | null;
			payin_wallet_id?: string | null;
			scope?: string | null;
			tax_on_fees?:
				| (number | null | string | null | FinmoJsonValue | null)
				| null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		success?: boolean | null;
	};
	'virtualAccounts.simulatePayin': {
		data?: {
			advanced_redirect_url?: string | null;
			amount?: number | null;
			cancelled_at?: string | null;
			checkout_id?: string | null;
			created_at?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			expire_at?: string | null;
			expired_at?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			is_cancellable?: boolean | null;
			is_chargeable?: boolean | null;
			is_completely_refunded?: boolean | null;
			is_fees_charged?: boolean | null;
			is_over_refundable?: boolean | null;
			is_paid?: boolean | null;
			is_partially_paid?: boolean | null;
			is_partially_refundable?: boolean | null;
			is_reconciled?: boolean | null;
			is_refund_initiated?: boolean | null;
			is_refundable?: boolean | null;
			metadata?: string | null;
			org_id?: string | null;
			organization_reference_id?: string | null;
			paid_amount?: number | null;
			paid_at?: string | null;
			paid_currency?: string | null;
			pay_code?: {
				text?: string | null;
			} | null;
			payin_id?: string | null;
			payin_method_category?: string | null;
			payin_method_description?: string | null;
			payin_method_name?: string | null;
			payin_method_param?: string | null;
			payin_type?: string | null;
			redirect_url?: string | null;
			refund_amount_completed?: string | null;
			refund_amount_requested?: string | null;
			refund_currency_completed?: string | null;
			refund_currency_requested?: string | null;
			refund_status?: string | null;
			sender_party_detail?: {
				account_number?: string | null;
				bsb_number?: string | null;
				holder_first_name?: string | null;
			} | null;
			status?: string | null;
			tax_on_fees?: string | null;
			transaction_id?: string | null;
			updated_at?: string | null;
			virtual_account_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'walletTransactions.get': {
		data?: {
			amount?: number | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			event_description?: string | null;
			event_id?: string | null;
			event_name?: string | null;
			event_type?: string | null;
			invoice_id?: string | null;
			is_settled?: boolean | null;
			is_to_be_settled?: boolean | null;
			org_id?: string | null;
			revenue_recognization_batch_id?: string | null;
			revenue_recognization_status?: string | null;
			running_actual_balance?: number | null;
			running_available_balance?: number | null;
			scope?: string | null;
			settled_at?: string | null;
			settlement_id?: string | null;
			settlement_status?: string | null;
			tag?: string | null;
			to_be_settled_at?: string | null;
			type?: string | null;
			updated_at?: string | null;
			wallet_account_id?: string | null;
			wallet_id?: string | null;
			wallet_transaction_id?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'walletTransactions.list': {
		data?: Array<{
			amount?: number | null;
			created_at?: string | null;
			currency?: string | null;
			customer_id?: string | null;
			description?: string | null;
			event_description?: string | null;
			event_id?: string | null;
			event_name?: string | null;
			event_type?: string | null;
			invoice_id?: string | null;
			is_settled?: boolean | null;
			is_to_be_settled?: boolean | null;
			org_id?: string | null;
			revenue_recognization_batch_id?: string | null;
			revenue_recognization_status?: string | null;
			running_actual_balance?: number | null;
			running_available_balance?: number | null;
			scope?: string | null;
			settled_at?: string | null;
			settlement_id?: string | null;
			settlement_status?: string | null;
			tag?: (string | null | Array<string>) | null;
			to_be_settled_at?: string | null;
			type?: string | null;
			updated_at?: string | null;
			wallet_account_id?: string | null;
			wallet_id?: string | null;
			wallet_transaction_id?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'walletTransfers.create': {
		data?: {
			additional_data?: string | null;
			amount?: number | null;
			created_at?: string | null;
			credit_customer_id?: string | null;
			credit_org_id?: string | null;
			credit_transaction_id?: string | null;
			credit_wallet_alias_id?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			debit_customer_id?: string | null;
			debit_org_id?: string | null;
			debit_transaction_id?: string | null;
			debit_wallet_alias_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: string | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: string | null;
			invoice_id?: string | null;
			metadata?: string | null;
			organization_reference_id?: string | null;
			status?: string | null;
			tax_on_fees?: string | null;
			updated_at?: string | null;
			wallet_fund_transfer_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'walletTransfers.get': {
		data?: {
			additional_data?: string | null;
			amount?: number | null;
			created_at?: string | null;
			credit_customer_id?: string | null;
			credit_org_id?: string | null;
			credit_transaction_id?: string | null;
			credit_wallet_alias_id?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			debit_customer_id?: string | null;
			debit_org_id?: string | null;
			debit_transaction_id?: string | null;
			debit_wallet_alias_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: number | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: number | null;
			invoice_id?: string | null;
			metadata?: string | null;
			organization_reference_id?: string | null;
			status?: string | null;
			tax_on_fees?: number | null;
			updated_at?: string | null;
			wallet_fund_transfer_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'walletTransfers.list': {
		data?: Array<{
			additional_data?: string | null;
			amount?: number | null;
			created_at?: string | null;
			credit_customer_id?: string | null;
			credit_org_id?: string | null;
			credit_transaction_id?: string | null;
			credit_wallet_alias_id?: string | null;
			credit_wallet_id?: string | null;
			credit_wallet_transaction_id?: string | null;
			currency?: string | null;
			debit_customer_id?: string | null;
			debit_org_id?: string | null;
			debit_transaction_id?: string | null;
			debit_wallet_alias_id?: string | null;
			debit_wallet_id?: string | null;
			debit_wallet_transaction_id?: string | null;
			description?: string | null;
			fees_currency?: string | null;
			fees_including_tax?: number | null;
			fees_wallet_id?: string | null;
			fees_wallet_transaction_id?: string | null;
			fees_without_tax?: number | null;
			invoice_id?: string | null;
			metadata?: string | null;
			organization_reference_id?: string | null;
			status?: string | null;
			tax_on_fees?: number | null;
			updated_at?: string | null;
			wallet_fund_transfer_id?: string | null;
			webhook_url?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'wallets.create': {
		data?: {
			category?: string | null;
			created_at?: string | null;
			customer_id?: string | null;
			deleted_at?: string | null;
			description?: string | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			raw_data?: string | null;
			scope?: string | null;
			updated_at?: string | null;
			wallet_account?: Array<{
				actual_balance?: number | null;
				available_balance?: number | null;
				created_at?: string | null;
				currency?: string | null;
				deleted_at?: string | null;
				is_active?: boolean | null;
				is_deleted?: boolean | null;
				is_settlement_allowed?: boolean | null;
				org_id?: string | null;
				updated_at?: string | null;
				wallet_account_id?: string | null;
				wallet_id?: string | null;
			}> | null;
			wallet_alias?: string | null;
			wallet_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'wallets.get': {
		data?: {
			category?: string | null;
			created_at?: string | null;
			customer_id?: string | null;
			deleted_at?: string | null;
			description?: string | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			scope?: string | null;
			updated_at?: string | null;
			wallet_account?: Array<{
				actual_balance?: number | null;
				available_balance?: number | null;
				created_at?: string | null;
				currency?: string | null;
				deleted_at?: string | null;
				is_active?: boolean | null;
				is_deleted?: boolean | null;
				is_settlement_allowed?: boolean | null;
				org_id?: string | null;
				updated_at?: string | null;
				wallet_account_id?: string | null;
				wallet_id?: string | null;
			}> | null;
			wallet_alias?: string | null;
			wallet_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'wallets.list': {
		data?: Array<{
			category?: string | null;
			created_at?: string | null;
			customer_id?: string | null;
			deleted_at?: string | null;
			description?: string | null;
			is_active?: boolean | null;
			is_deleted?: boolean | null;
			metadata?: {
				'any-custom-ref'?: string | null;
			} | null;
			org_id?: string | null;
			scope?: string | null;
			updated_at?: string | null;
			wallet_alias?: string | null;
			wallet_id?: string | null;
			webhook_url?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'webhookNotifications.get': {
		data?: {
			created_at?: string | null;
			event_description?: string | null;
			event_detail?: {
				advanced_redirect_url?: string | null;
				amount?: number | null;
				cancelled_at?: string | null;
				checkout_id?: string | null;
				created_at?: string | null;
				credit_wallet_id?: string | null;
				credit_wallet_transaction_id?: string | null;
				currency?: string | null;
				customer_id?: string | null;
				description?: string | null;
				expire_at?: string | null;
				expired_at?: string | null;
				fees_currency?: string | null;
				fees_including_tax?: string | null;
				fees_wallet_id?: string | null;
				fees_wallet_transaction_id?: string | null;
				fees_without_tax?: string | null;
				is_completely_refunded?: boolean | null;
				is_fees_charged?: boolean | null;
				is_over_refundable?: boolean | null;
				is_paid?: boolean | null;
				is_partially_paid?: boolean | null;
				is_partially_refundable?: boolean | null;
				is_reconciled?: boolean | null;
				is_refund_initiated?: boolean | null;
				is_refundable?: boolean | null;
				metadata?: {
					'any-custom-ref'?: string | null;
				} | null;
				org_id?: string | null;
				organization_reference_id?: string | null;
				paid_amount?: string | null;
				paid_at?: string | null;
				paid_currency?: string | null;
				pay_code?: {
					text?: string | null;
				} | null;
				payin_id?: string | null;
				payin_method_category?: string | null;
				payin_method_description?: string | null;
				payin_method_name?: string | null;
				payin_method_param?: {
					payid_reference?: string | null;
				} | null;
				payin_type?: string | null;
				redirect_url?: string | null;
				refund_amount_completed?: string | null;
				refund_amount_requested?: string | null;
				refund_currency_completed?: string | null;
				refund_currency_requested?: string | null;
				refund_status?: string | null;
				sender_party_detail?: string | null;
				status?: string | null;
				tax_on_fees?: string | null;
				transaction_id?: string | null;
				updated_at?: string | null;
				virtual_account_id?: string | null;
				webhook_url?: string | null;
			} | null;
			event_id?: string | null;
			event_name?: string | null;
			event_type?: string | null;
			org_id?: string | null;
			status?: string | null;
			updated_at?: string | null;
			webhook_notification_id?: string | null;
			webhook_url?: string | null;
		} | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'webhookNotifications.list': {
		data?: Array<{
			created_at?: string | null;
			event_description?: string | null;
			event_detail?: {
				advanced_redirect_url?: string | null;
				amount?: number | null;
				associated_payin_id?: Array<string> | null;
				cancelled_at?: string | null;
				checkout_id?: string | null;
				checkout_token?: string | null;
				checkout_url?: string | null;
				country?: string | null;
				created_at?: string | null;
				credit_wallet_id?: string | null;
				credit_wallet_transaction_id?: string | null;
				currency?: string | null;
				customer_id?: string | null;
				description?: string | null;
				expire_at?: string | null;
				expired_at?: string | null;
				fees_currency?: string | null;
				fees_including_tax?:
					| (number | null | string | null | FinmoJsonValue | null)
					| null;
				fees_wallet_id?: string | null;
				fees_wallet_transaction_id?: string | null;
				fees_without_tax?:
					| (number | null | string | null | FinmoJsonValue | null)
					| null;
				is_cancelled?: boolean | null;
				is_completely_refunded?: boolean | null;
				is_customer_said_amount_paid?: boolean | null;
				is_expired?: boolean | null;
				is_fees_charged?: boolean | null;
				is_over_refundable?: boolean | null;
				is_paid?: boolean | null;
				is_partially_paid?: boolean | null;
				is_partially_refundable?: boolean | null;
				is_reconciled?: boolean | null;
				is_refund_initiated?: boolean | null;
				is_refundable?: boolean | null;
				metadata?:
					| (
							| (
									| FinmoJsonValue
									| null
									| {
											'any-custom-ref'?: string | null;
									  }
							  )
							| string
							| null
							| FinmoJsonValue
							| null
					  )
					| null;
				notification_email?: string | null;
				notification_phone_country_code?: string | null;
				notification_phone_number?: string | null;
				notification_phone_number_e164?: string | null;
				org_id?: string | null;
				organization_reference_id?: string | null;
				paid_amount?:
					| (number | null | string | null | FinmoJsonValue | null)
					| null;
				paid_at?: string | null;
				paid_currency?: string | null;
				pay_code?: {
					text?: string | null;
				} | null;
				payin_id?: string | null;
				payin_method_category?: string | null;
				payin_method_description?: string | null;
				payin_method_name?: string | null;
				payin_method_param?:
					| (
							| (
									| FinmoJsonValue
									| null
									| {
											payid_reference?: string | null;
									  }
							  )
							| string
							| null
							| FinmoJsonValue
							| null
					  )
					| null;
				payin_type?: string | null;
				redirect_url?: string | null;
				refund_amount_completed?: string | null;
				refund_amount_requested?: string | null;
				refund_currency_completed?: string | null;
				refund_currency_requested?: string | null;
				refund_status?: string | null;
				sender_party_detail?:
					| (
							| (
									| FinmoJsonValue
									| null
									| {
											account_number?: string | null;
											bsb_number?: string | null;
											holder_first_name?: string | null;
									  }
							  )
							| string
							| null
							| FinmoJsonValue
							| null
					  )
					| null;
				status?: string | null;
				tax_on_fees?:
					| (number | null | string | null | FinmoJsonValue | null)
					| null;
				transaction_id?: string | null;
				updated_at?: string | null;
				virtual_account_id?: string | null;
				webhook_url?: string | null;
			} | null;
			event_id?: string | null;
			event_name?: string | null;
			event_type?: string | null;
			org_id?: string | null;
			status?: string | null;
			updated_at?: string | null;
			webhook_notification_id?: string | null;
			webhook_url?: string | null;
		}> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
	'webhookNotifications.resend': {
		data?: Record<string, FinmoJsonValue> | null;
		request_id?: string | null;
		request_time?: string | null;
		status_code?: number | null;
		status_text?: string | null;
		success?: boolean | null;
	};
};
