// Generated from Adyen's OpenAPI spec (https://github.com/Adyen/adyen-openapi/tree/761de6c4cd72c146139fe5bf10aedeed6efef6c2/json,
// fetched 2026-12-08); adyen-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type AdyenJsonValue =
	| null
	| boolean
	| number
	| string
	| AdyenJsonValue[]
	| { [key: string]: AdyenJsonValue | undefined };

export const ADYEN_OPERATION_IDS = [
	'account.get',
	'applePay.sessions.create',
	'calculateTax.create',
	'cardDetails.create',
	'companies.androidApps.create',
	'companies.androidApps.get',
	'companies.androidApps.list',
	'companies.androidApps.update',
	'companies.androidCertificates.create',
	'companies.androidCertificates.list',
	'companies.apiCredentials.create',
	'companies.apiCredentials.generateApiKey',
	'companies.apiCredentials.get',
	'companies.apiCredentials.list',
	'companies.apiCredentials.update',
	'companies.apiCredentialsAllowedOrigins.create',
	'companies.apiCredentialsAllowedOrigins.delete',
	'companies.apiCredentialsAllowedOrigins.get',
	'companies.apiCredentialsAllowedOrigins.list',
	'companies.apiCredentialsGenerateClientKey.create',
	'companies.billingEntities.list',
	'companies.campaignManagement.create',
	'companies.campaignManagement.delete',
	'companies.campaignManagement.update',
	'companies.campaignManagementAccountHolders.get',
	'companies.campaignManagementStatus.create',
	'companies.clientCertificates.create',
	'companies.clientCertificates.list',
	'companies.get',
	'companies.list',
	'companies.merchants.list',
	'companies.nonprofits.create',
	'companies.shippingLocations.create',
	'companies.shippingLocations.list',
	'companies.terminalActions.get',
	'companies.terminalActions.list',
	'companies.terminalLogos.get',
	'companies.terminalLogos.update',
	'companies.terminalModels.list',
	'companies.terminalOrders.create',
	'companies.terminalOrders.get',
	'companies.terminalOrders.list',
	'companies.terminalOrders.update',
	'companies.terminalOrdersCancel.create',
	'companies.terminalProducts.list',
	'companies.terminalSettings.get',
	'companies.terminalSettings.update',
	'companies.terminalThemes.create',
	'companies.terminalThemes.delete',
	'companies.terminalThemes.get',
	'companies.terminalThemes.list',
	'companies.terminalThemes.update',
	'companies.terminalThemesApply.create',
	'companies.terminalThemesAssets.create',
	'companies.terminalThemesAssets.delete',
	'companies.terminalThemesAssetsReplace.create',
	'companies.terminalThemesUnapply.create',
	'companies.users.create',
	'companies.users.get',
	'companies.users.list',
	'companies.users.update',
	'companies.webhooks.create',
	'companies.webhooks.delete',
	'companies.webhooks.generateHmac',
	'companies.webhooks.get',
	'companies.webhooks.list',
	'companies.webhooks.test',
	'companies.webhooks.update',
	'donationCampaigns.create',
	'donations.create',
	'forward.create',
	'me.allowedOrigins.create',
	'me.allowedOrigins.delete',
	'me.allowedOrigins.get',
	'me.allowedOrigins.list',
	'me.generateClientKey.create',
	'merchants.activate',
	'merchants.apiCredentials.create',
	'merchants.apiCredentials.generateApiKey',
	'merchants.apiCredentials.get',
	'merchants.apiCredentials.list',
	'merchants.apiCredentials.update',
	'merchants.apiCredentialsAllowedOrigins.create',
	'merchants.apiCredentialsAllowedOrigins.delete',
	'merchants.apiCredentialsAllowedOrigins.get',
	'merchants.apiCredentialsAllowedOrigins.list',
	'merchants.apiCredentialsGenerateClientKey.create',
	'merchants.billingEntities.list',
	'merchants.create',
	'merchants.get',
	'merchants.list',
	'merchants.paymentMethodSettings.create',
	'merchants.paymentMethodSettings.get',
	'merchants.paymentMethodSettings.list',
	'merchants.paymentMethodSettings.update',
	'merchants.paymentMethodSettingsAddApplePayDomains.create',
	'merchants.paymentMethodSettingsGetApplePayDomains.get',
	'merchants.payoutSettings.create',
	'merchants.payoutSettings.delete',
	'merchants.payoutSettings.get',
	'merchants.payoutSettings.list',
	'merchants.payoutSettings.update',
	'merchants.shippingLocations.create',
	'merchants.shippingLocations.list',
	'merchants.splitConfigurations.addRule',
	'merchants.splitConfigurations.create',
	'merchants.splitConfigurations.delete',
	'merchants.splitConfigurations.get',
	'merchants.splitConfigurations.list',
	'merchants.splitConfigurations.update',
	'merchants.splitConfigurationsRules.delete',
	'merchants.splitConfigurationsRules.update',
	'merchants.splitConfigurationsRulesSplitLogic.update',
	'merchants.stores.create',
	'merchants.stores.get',
	'merchants.stores.list',
	'merchants.stores.update',
	'merchants.storesTerminalLogos.get',
	'merchants.storesTerminalLogos.update',
	'merchants.storesTerminalSettings.get',
	'merchants.storesTerminalSettings.update',
	'merchants.terminalLogos.get',
	'merchants.terminalLogos.update',
	'merchants.terminalModels.list',
	'merchants.terminalOrders.create',
	'merchants.terminalOrders.get',
	'merchants.terminalOrders.list',
	'merchants.terminalOrders.update',
	'merchants.terminalOrdersCancel.create',
	'merchants.terminalProducts.list',
	'merchants.terminalSettings.get',
	'merchants.terminalSettings.update',
	'merchants.terminalThemes.create',
	'merchants.terminalThemes.delete',
	'merchants.terminalThemes.get',
	'merchants.terminalThemes.list',
	'merchants.terminalThemes.update',
	'merchants.terminalThemesApply.create',
	'merchants.terminalThemesAssets.create',
	'merchants.terminalThemesAssets.delete',
	'merchants.terminalThemesAssetsReplace.create',
	'merchants.terminalThemesUnapply.create',
	'merchants.users.create',
	'merchants.users.get',
	'merchants.users.list',
	'merchants.users.update',
	'merchants.webhooks.create',
	'merchants.webhooks.delete',
	'merchants.webhooks.generateHmac',
	'merchants.webhooks.get',
	'merchants.webhooks.list',
	'merchants.webhooks.test',
	'merchants.webhooks.update',
	'orders.cancel.create',
	'orders.create',
	'paymentLinks.create',
	'paymentLinks.get',
	'paymentLinks.update',
	'paymentMethods.balance.create',
	'paymentMethods.list',
	'payments.cancel',
	'payments.cancelByReference',
	'payments.capture',
	'payments.create',
	'payments.refund',
	'payments.reverse',
	'payments.submitDetails',
	'payments.updateAmount',
	'paypal.updateOrder.create',
	'sessions.create',
	'sessions.get',
	'sessions.update',
	'storedPaymentMethods.create',
	'storedPaymentMethods.delete',
	'storedPaymentMethods.list',
	'stores.create',
	'stores.get',
	'stores.list',
	'stores.terminalLogos.get',
	'stores.terminalLogos.update',
	'stores.terminalSettings.get',
	'stores.terminalSettings.update',
	'stores.terminalThemesApply.create',
	'stores.terminalThemesUnapply.create',
	'stores.update',
	'terminals.list',
	'terminals.reassign.create',
	'terminals.scheduleActions.create',
	'terminals.terminalLogos.get',
	'terminals.terminalLogos.update',
	'terminals.terminalSettings.get',
	'terminals.terminalSettings.update',
	'terminals.terminalThemesApply.create',
	'terminals.terminalThemesUnapply.create',
	'validateShopperId.create',
	'verifyShopperTaxIdentification.create',
] as const;

export type AdyenOperationId = (typeof ADYEN_OPERATION_IDS)[number];

export type AdyenCheckoutAccountInfoInput = {
	/** Indicator for the length of time since this shopper account was created in the merchant's environment. Allowed values: * notApplicable * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	accountAgeIndicator?:
		| 'notApplicable'
		| 'thisTransaction'
		| 'lessThan30Days'
		| 'from30To60Days'
		| 'moreThan60Days';
	/** Date when the shopper's account was last changed. */
	accountChangeDate?: string;
	/** Indicator for the length of time since the shopper's account was last updated. Allowed values: * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	accountChangeIndicator?:
		| 'thisTransaction'
		| 'lessThan30Days'
		| 'from30To60Days'
		| 'moreThan60Days';
	/** Date when the shopper's account was created. */
	accountCreationDate?: string;
	/** Indicates the type of account. For example, for a multi-account card product. Allowed values: * notApplicable * credit * debit */
	accountType?: 'notApplicable' | 'credit' | 'debit';
	/** Number of attempts the shopper tried to add a card to their account in the last day. */
	addCardAttemptsDay?: number;
	/** Date the selected delivery address was first used. */
	deliveryAddressUsageDate?: string;
	/** Indicator for the length of time since this delivery address was first used. Allowed values: * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	deliveryAddressUsageIndicator?:
		| 'thisTransaction'
		| 'lessThan30Days'
		| 'from30To60Days'
		| 'moreThan60Days';
	/** Shopper's home phone number (including the country code). */
	homePhone?: string;
	/** Shopper's mobile phone number (including the country code). */
	mobilePhone?: string;
	/** Date when the shopper last changed their password. */
	passwordChangeDate?: string;
	/** Indicator when the shopper has changed their password. Allowed values: * notApplicable * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	passwordChangeIndicator?:
		| 'notApplicable'
		| 'thisTransaction'
		| 'lessThan30Days'
		| 'from30To60Days'
		| 'moreThan60Days';
	/** Number of all transactions (successful and abandoned) from this shopper in the past 24 hours. */
	pastTransactionsDay?: number;
	/** Number of all transactions (successful and abandoned) from this shopper in the past year. */
	pastTransactionsYear?: number;
	/** Date this payment method was added to the shopper's account. */
	paymentAccountAge?: string;
	/** Indicator for the length of time since this payment method was added to this shopper's account. Allowed values: * notApplicable * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	paymentAccountIndicator?:
		| 'notApplicable'
		| 'thisTransaction'
		| 'lessThan30Days'
		| 'from30To60Days'
		| 'moreThan60Days';
	/** Number of successful purchases in the last six months. */
	purchasesLast6Months?: number;
	/** Whether suspicious activity was recorded on this account. */
	suspiciousActivity?: boolean;
	/** Shopper's work phone number (including the country code). */
	workPhone?: string;
};

export type AdyenCheckoutAcctInfoInput = {
	/** Length of time that the cardholder has had the account with the 3DS Requestor. Allowed values: * **01** — No account * **02** — Created during this transaction * **03** — Less than 30 days * **04** — 30–60 days * **05** — More than 60 days */
	chAccAgeInd?: '01' | '02' | '03' | '04' | '05';
	/** Date that the cardholder’s account with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. Format: **YYYYMMDD** */
	chAccChange?: string;
	/** Length of time since the cardholder’s account information with the 3DS Requestor was last changed, including Billing or Shipping address, new payment account, or new user(s) added. Allowed values: * **01** — Changed during this transaction * **02** — Less than 30 days * **03** — 30–60 days *… */
	chAccChangeInd?: '01' | '02' | '03' | '04';
	/** Date that cardholder’s account with the 3DS Requestor had a password change or account reset. Format: **YYYYMMDD** */
	chAccPwChange?: string;
	/** Indicates the length of time since the cardholder’s account with the 3DS Requestor had a password change or account reset. Allowed values: * **01** — No change * **02** — Changed during this transaction * **03** — Less than 30 days * **04** — 30–60 days * **05** — More than 60 days */
	chAccPwChangeInd?: '01' | '02' | '03' | '04' | '05';
	/** Date that the cardholder opened the account with the 3DS Requestor. Format: **YYYYMMDD** */
	chAccString?: string;
	/** Number of purchases with this cardholder account during the previous six months. Max length: 4 characters. */
	nbPurchaseAccount?: string;
	/** String that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. Format: **YYYYMMDD** */
	paymentAccAge?: string;
	/** Indicates the length of time that the payment account was enrolled in the cardholder’s account with the 3DS Requestor. Allowed values: * **01** — No account (guest checkout) * **02** — During this transaction * **03** — Less than 30 days * **04** — 30–60 days * **05** — More than 60 days */
	paymentAccInd?: '01' | '02' | '03' | '04' | '05';
	/** Number of Add Card attempts in the last 24 hours. Max length: 3 characters. */
	provisionAttemptsDay?: string;
	/** String when the shipping address used for this transaction was first used with the 3DS Requestor. Format: **YYYYMMDD** */
	shipAddressUsage?: string;
	/** Indicates when the shipping address used for this transaction was first used with the 3DS Requestor. Allowed values: * **01** — This transaction * **02** — Less than 30 days * **03** — 30–60 days * **04** — More than 60 days */
	shipAddressUsageInd?: '01' | '02' | '03' | '04';
	/** Indicates if the Cardholder Name on the account is identical to the shipping Name used for this transaction. Allowed values: * **01** — Account Name identical to shipping Name * **02** — Account Name different to shipping Name */
	shipNameIndicator?: '01' | '02';
	/** Indicates whether the 3DS Requestor has experienced suspicious activity (including previous fraud) on the cardholder account. Allowed values: * **01** — No suspicious activity has been observed * **02** — Suspicious activity has been observed */
	suspiciousAccActivity?: '01' | '02';
	/** Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous 24 hours. Max length: 3 characters. */
	txnActivityDay?: string;
	/** Number of transactions (successful and abandoned) for this cardholder account with the 3DS Requestor across all payment accounts in the previous year. Max length: 3 characters. */
	txnActivityYear?: string;
};

export type AdyenCheckoutAchDetailsInput = {
	/** The account holder type (personal or business). */
	accountHolderType?: 'business' | 'personal';
	/** The bank account number (without separators). */
	bankAccountNumber?: string;
	/** The bank account type (checking, savings...). */
	bankAccountType?:
		| 'balance'
		| 'checking'
		| 'deposit'
		| 'general'
		| 'other'
		| 'payment'
		| 'savings';
	/** The bank routing number of the account. The field value is `nil` in most cases. */
	bankLocationId?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** Encrypted bank account number. The bank account number (without separators). */
	encryptedBankAccountNumber?: string;
	/** Encrypted location id. The bank routing number of the account. The field value is `nil` in most cases. */
	encryptedBankLocationId?: string;
	/** The name of the bank account holder. If you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example: * χ12 is converted to ch12. * üA is converted to euA. * Peter Møller is converted to Peter… */
	ownerName?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts. */
	transferInstrumentId?: string;
	/** **ach** */
	type?: 'ach' | 'ach_plaid';
};

export type AdyenCheckoutAddressInput = {
	/** The name of the city. Maximum length: 3000 characters. */
	city: string;
	/** The two-character ISO-3166-1 alpha-2 country code. For example, **US**. > If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`. */
	country: string;
	/** The number or name of the house. Maximum length: 3000 characters. */
	houseNumberOrName: string;
	/** A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries. */
	postalCode: string;
	/** The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada. > Required for the US and Canada. */
	stateOrProvince?: string;
	/** The name of the street. Maximum length: 3000 characters. > The house number should not be included in this field; it should be separately provided via `houseNumberOrName`. */
	street: string;
};

export type AdyenCheckoutAffirmDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The Affirm financing program to apply to this transaction. */
	financingProgram?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **affirm** */
	type?: 'affirm';
};

export type AdyenCheckoutAfterpayDetailsInput = {
	/** The address where to send the invoice. */
	billingAddress?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The address where the goods should be delivered. */
	deliveryAddress?: string;
	/** Shopper name, date of birth, phone number, and email address. */
	personalDetails?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **afterpay_default** */
	type:
		| 'afterpay_default'
		| 'afterpaytouch'
		| 'afterpaytouch_US'
		| 'afterpay_b2b'
		| 'clearpay';
};

export type AdyenCheckoutAgencyInput = {
	/** The reference number for the invoice, issued by the agency. * Encoding: ASCII * minLength: 1 character * maxLength: 6 characters * **additionalData key:** `airline.agency_invoice_number` */
	invoiceNumber?: string;
	/** The two-letter agency plan identifier. * Encoding: ASCII * minLength: 2 characters * maxLength: 2 characters * **additionalData key:** `airline.agency_plan_name` */
	planName?: string;
};

export type AdyenCheckoutAirlineInput = {
	agency?: AdyenCheckoutAgencyInput;
	/** The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * Encoding: Numeric * minLength: 1 character * maxLength: 11 characters * **additionalData key:** `airline.boarding_fee` */
	boardingFee?: number;
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier. * Format: IATA 3-digit accounting code (PAX) * Example: KLM = 074 * minLength: 3 characters * maxLength: 3 characters * Must not start with a space or be all spaces. * Must not… */
	code?: string;
	/** The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket. * Encoding: ASCII * minLength: 4 characters * maxLength: 4 characters * **additionalData key:** `airline.computerized_reservation_system` */
	computerizedReservationSystem?: string;
	/** The alphanumeric customer reference number. * Encoding: ASCII * maxLength: 20 characters * If you send more than 20 characters, the customer reference number is truncated * Must not start with a space or be all spaces. * **additionalData key:** `airline.customer_reference_number` */
	customerReferenceNumber?: string;
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier. * Encoding: ASCII * Example: KLM = KL * minLength: 2 characters * maxLength: 2 characters * Must not start with a space or be all spaces. * **additionalData key:**… */
	designatorCode?: string;
	/** A code that identifies the type of item bought. The description of the code can appear on credit card statements. * Encoding: ASCII * Example: Passenger ticket = 01 * minLength: 2 characters * maxLength: 2 characters * **additionalData key:** `airline.document_type` */
	documentType?: string;
	/** The flight departure date. Time is optional. * Format for date only: `yyyy-MM-dd` * Format for date and time: `yyyy-MM-ddTHH:mm` * Use local time of departure airport. * minLength: 10 characters * maxLength: 16 characters * **additionalData key:** `airline.flight_date` */
	flightDate?: string;
	legs?: Array<AdyenCheckoutLegInput>;
	/** The passenger's name, initials, and title. * Format: last name + first name or initials + title * Example: *FLYER / MARY MS* * minLength: 1 character * maxLength: 20 characters * If you send more than 20 characters, the name is truncated * Must not start with a space or be all spaces. * Must not… */
	passengerName: string;
	passengers?: Array<AdyenCheckoutPassengerInput>;
	ticket?: AdyenCheckoutTicketInput;
	travelAgency?: AdyenCheckoutTravelAgencyInput;
};

export type AdyenCheckoutAlmaDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** **Alma payment request fee type** */
	feeType?: 'merchantPays' | 'shopperPays';
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The payment method type. */
	type?: 'alma';
};

export type AdyenCheckoutAmazonPayDetailsInput = {
	/** This is the `amazonPayToken` that you obtained from the [Get Checkout Session](https://amazon-pay-acquirer-guide.s3-eu-west-1.amazonaws.com/v1/amazon-pay-api-v2/checkout-session.html#get-checkout-session) response. This token is used for API only integration specifically. */
	amazonPayToken?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The `checkoutSessionId` is used to identify the checkout session at the Amazon Pay side. This field is required only for drop-in and components integration, where it replaces the amazonPayToken. */
	checkoutSessionId?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **amazonpay** */
	type?: 'amazonpay';
};

export type AdyenCheckoutAmountInput = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount. */
	currency: string;
	/** The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units). */
	value: number;
};

export type AdyenCheckoutAncvDetailsInput = {
	/** ANCV account identification (email or account number) */
	beneficiaryId?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **ancv** */
	type?: 'ancv';
};

export type AdyenCheckoutAndroidPayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **androidpay** */
	type?: 'androidpay';
};

export type AdyenCheckoutApplePayDetailsInput = {
	/** The stringified and base64 encoded `paymentData` you retrieved from the Apple framework. */
	applePayToken: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **applepay** */
	type?: 'applepay';
};

export type AdyenCheckoutApplePayDonationsInput = {
	/** The stringified and base64 encoded `paymentData` you retrieved from the Apple framework. */
	applePayToken: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **applepay** */
	type?: 'applepay';
};

export type AdyenCheckoutApplicationInfoInput = {
	/** Adyen-developed software, such as libraries and plugins, used to interact with the Adyen API. For example, Magento plugin, Java API library, etc. */
	adyenLibrary?: AdyenCheckoutCommonFieldInput;
	/** Adyen-developed software to get payment details. For example, Checkout SDK, Secured Fields SDK, etc. */
	adyenPaymentSource?: AdyenCheckoutCommonFieldInput;
	/** Third-party developed platform used to initiate payment requests. For example, Magento, Zuora, etc. */
	externalPlatform?: AdyenCheckoutExternalPlatformInput;
	/** Merchant developed software, such as cashier application, used to interact with the Adyen API. */
	merchantApplication?: AdyenCheckoutCommonFieldInput;
	/** Merchant device information. */
	merchantDevice?: AdyenCheckoutMerchantDeviceInput;
	/** Shopper interaction device, such as terminal, mobile device or web browser, to initiate payment requests. */
	shopperInteractionDevice?: AdyenCheckoutShopperInteractionDeviceInput;
};

export type AdyenCheckoutAuPayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **aupay** */
	type?: 'aupay';
};

export type AdyenCheckoutAuthenticationDataInput = {
	/** Indicates when 3D Secure authentication should be attempted. This overrides all other rules, including [Dynamic 3D Secure settings](https://docs.adyen.com/risk-management/dynamic-3d-secure). Possible values: * **always**: Perform 3D Secure authentication. For browser-based payments, make sure… */
	attemptAuthentication?: 'always' | 'never';
	/** Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization. Default: **false**. */
	authenticationOnly?: boolean;
	/** Object with additional parameters for the 3D Secure authentication flow. */
	threeDSRequestData?: AdyenCheckoutThreeDSRequestDataInput;
};

export type AdyenCheckoutBacsDirectDebitDetailsInput = {
	/** The bank account number (without separators). */
	bankAccountNumber?: string;
	/** The bank routing number of the account. */
	bankLocationId?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The name of the bank account holder. */
	holderName?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts. */
	transferInstrumentId?: string;
	/** **directdebit_GB** */
	type?: 'directdebit_GB';
};

export type AdyenCheckoutBillDeskDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The issuer id of the shopper's selected bank. */
	issuer: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **billdesk** */
	type: 'billdesk_online' | 'billdesk_wallet';
};

export type AdyenCheckoutBillingAddressInput = {
	/** The name of the city. Maximum length: 3000 characters. */
	city: string;
	/** The two-character ISO-3166-1 alpha-2 country code. For example, **US**. > If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`. */
	country: string;
	/** The number or name of the house. Maximum length: 3000 characters. */
	houseNumberOrName: string;
	/** A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries. */
	postalCode: string;
	/** The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada. > Required for the US and Canada. */
	stateOrProvince?: string;
	/** The name of the street. Maximum length: 3000 characters. > The house number should not be included in this field; it should be separately provided via `houseNumberOrName`. */
	street: string;
};

export type AdyenCheckoutBlikDetailsInput = {
	/** BLIK code consisting of 6 digits. */
	blikCode?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **blik** */
	type?: 'blik';
};

export type AdyenCheckoutBrowserInfoInput = {
	/** The accept header value of the shopper's browser. */
	acceptHeader: string;
	/** The color depth of the shopper's browser in bits per pixel. This should be obtained by using the browser's `screen.colorDepth` property. Accepted values: 1, 4, 8, 15, 16, 24, 30, 32 or 48 bit color depth. */
	colorDepth: number;
	/** Boolean value indicating if the shopper's browser is able to execute Java. */
	javaEnabled: boolean;
	/** Boolean value indicating if the shopper's browser is able to execute JavaScript. A default 'true' value is assumed if the field is not present. */
	javaScriptEnabled?: boolean;
	/** The `navigator.language` value of the shopper's browser (as defined in IETF BCP 47). */
	language: string;
	/** The total height of the shopper's device screen in pixels. */
	screenHeight: number;
	/** The total width of the shopper's device screen in pixels. */
	screenWidth: number;
	/** Time difference between UTC time and the shopper's browser local time, in minutes. */
	timeZoneOffset: number;
	/** The user agent value of the shopper's browser. */
	userAgent: string;
};

export type AdyenCheckoutCalculationTypeInput = 'lrsTcs';

export type AdyenCheckoutCarRentalInput = {
	/** The customer service phone number of the car rental company. * Format: Alphanumeric * maxLength: 17 * For US and CA numbers must be 10 characters in length * Must not contain any special characters such as + or - * Must not start with a space or be all spaces. * Must not be all zeros. *… */
	customerServicePhoneNumber?: string;
	/** Indicates if the customer didn't pick up their rental car. * **additionalData key:** `carRental.noShowIndicator` */
	noShow?: boolean;
	pickupInfo?: AdyenCheckoutPickupInfoInput;
	/** Indicates whether the rental rate is daily or weekly. * **additionalData key:** `carRental.rateIndicator` */
	rateType?: 'daily' | 'weekly';
	/** The rental agreement number for the car rental. * Format: ASCII * maxLength: 9 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.rentalAgreementNumber` */
	rentalAgreementNumber?: string;
	/** The classification of the rental car. * Format: Alphanumeric * maxLength: 4 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.rentalClassId` */
	rentalClassId?: string;
	/** The number of days the car is rented for. * Format: Numeric * Max value: 9999 * **additionalData key:** `carRental.daysRented` */
	rentalDays?: number;
	/** Rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * Frequency of the rental rate is specified in the rateType field. * **additionalData key:** `carRental.rate` */
	rentalRate?: number;
	rentalSurcharges?: AdyenCheckoutRentalSurchargesInput;
	/** The name of the person renting the car. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.renterName` */
	renterName: string;
	returnInfo?: AdyenCheckoutReturnInfoInput;
	/** Indicates if the goods or services were tax-exempt, or if tax was not collected. * **additionalData key:** `carRental.taxExemptIndicator` */
	taxExempt?: boolean;
};

export type AdyenCheckoutCardDetailsInput = {
	/** The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper. */
	billingSequenceNumber?: string;
	/** Secondary brand of the card. For example: **plastix**, **hmclub**. */
	brand?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	'cupsecureplus.smscode'?: string;
	/** The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	cvc?: string;
	/** Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details. */
	encryptedCard?: string;
	/** The encrypted card number. */
	encryptedCardNumber?: string;
	/** The encrypted card expiry month. */
	encryptedExpiryMonth?: string;
	/** The encrypted card expiry year. */
	encryptedExpiryYear?: string;
	/** This field contains an encrypted, one-time password or an authentication code provided by the cardholder. */
	encryptedPassword?: string;
	/** The encrypted card verification code. */
	encryptedSecurityCode?: string;
	/** The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryMonth?: string;
	/** The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryYear?: string;
	/** The encoded fastlane data blob */
	fastlaneData?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** The name of the card holder. */
	holderName?: string;
	/** The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment. */
	networkPaymentReference?: string;
	/** The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	number?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India. */
	shopperNotificationReference?: string;
	/** An identifier used for the Click to Pay transaction. */
	srcCorrelationId?: string;
	/** The SRC reference for the Click to Pay token. */
	srcDigitalCardId?: string;
	/** The scheme that is being used for Click to Pay. */
	srcScheme?: string;
	/** The reference for the Click to Pay token. */
	srcTokenReference?: string;
	/** When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`. */
	storeClickToPayProfile?: boolean;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** Required for mobile integrations. Version of the 3D Secure 2 mobile SDK. */
	threeDS2SdkVersion?: string;
	/** Default payment method details. Common for scheme payment methods, and for simple payment method details. */
	type?:
		| 'bcmc'
		| 'scheme'
		| 'networkToken'
		| 'giftcard'
		| 'card'
		| 'clicktopay';
};

export type AdyenCheckoutCardDonationsInput = {
	/** The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper. */
	billingSequenceNumber?: string;
	/** Secondary brand of the card. For example: **plastix**, **hmclub**. */
	brand?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	'cupsecureplus.smscode'?: string;
	/** The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	cvc?: string;
	/** Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details. */
	encryptedCard?: string;
	/** The encrypted card number. */
	encryptedCardNumber?: string;
	/** The encrypted card expiry month. */
	encryptedExpiryMonth?: string;
	/** The encrypted card expiry year. */
	encryptedExpiryYear?: string;
	/** This field contains an encrypted, one-time password or an authentication code provided by the cardholder. */
	encryptedPassword?: string;
	/** The encrypted card verification code. */
	encryptedSecurityCode?: string;
	/** The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryMonth?: string;
	/** The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryYear?: string;
	/** The encoded fastlane data blob */
	fastlaneData?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** The name of the card holder. */
	holderName?: string;
	/** The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment. */
	networkPaymentReference?: string;
	/** The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	number?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India. */
	shopperNotificationReference?: string;
	/** An identifier used for the Click to Pay transaction. */
	srcCorrelationId?: string;
	/** The SRC reference for the Click to Pay token. */
	srcDigitalCardId?: string;
	/** The scheme that is being used for Click to Pay. */
	srcScheme?: string;
	/** The reference for the Click to Pay token. */
	srcTokenReference?: string;
	/** When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`. */
	storeClickToPayProfile?: boolean;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** Required for mobile integrations. Version of the 3D Secure 2 mobile SDK. */
	threeDS2SdkVersion?: string;
	/** Default payment method details. Common for scheme payment methods, and for simple payment method details. */
	type?:
		| 'bcmc'
		| 'scheme'
		| 'networkToken'
		| 'giftcard'
		| 'card'
		| 'clicktopay';
};

export type AdyenCheckoutCashAppDetailsInput = {
	/** Cash App issued cashtag for recurring payment */
	cashtag?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** Cash App issued customerId for recurring payment */
	customerId?: string;
	/** Cash App issued grantId for one time payment */
	grantId?: string;
	/** Cash App issued onFileGrantId for recurring payment */
	onFileGrantId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Cash App request id */
	requestId?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The payment method subtype. */
	subtype?: string;
	/** cashapp */
	type?: 'cashapp';
};

export type AdyenCheckoutCellulantDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The Cellulant issuer. */
	issuer?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **Cellulant** */
	type?: 'cellulant';
};

export type AdyenCheckoutCheckoutBankAccountInput = {
	/** The type of the bank account. */
	accountType?:
		| 'balance'
		| 'checking'
		| 'deposit'
		| 'general'
		| 'other'
		| 'payment'
		| 'savings';
	/** The bank account number (without separators). */
	bankAccountNumber?: string;
	/** The bank city. */
	bankCity?: string;
	/** The location id of the bank. The field value is `nil` in most cases. */
	bankLocationId?: string;
	/** The name of the bank. */
	bankName?: string;
	/** The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases. */
	bic?: string;
	/** Country code where the bank is located. A valid value is an ISO two-character country code (e.g. 'NL'). */
	countryCode?: string;
	/** The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN). */
	iban?: string;
	/** The name of the bank account holder. If you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example: * χ12 is converted to ch12. * üA is converted to euA. * Peter Møller is converted to Peter… */
	ownerName?: string;
	/** The bank account holder's tax ID. */
	taxId?: string;
};

export type AdyenCheckoutCheckoutForwardRequestCardInput = {
	/** The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is also known as: * CVV2/CVC2 – length: 3 digits * CID – length: 4 digits */
	cvc?: string;
	/** The encrypted card number. */
	encryptedCardNumber?: string;
	/** The encrypted expiryMonth */
	encryptedExpiryMonth?: string;
	/** The encrypted card expiry year. */
	encryptedExpiryYear?: string;
	/** The encrypted security code. */
	encryptedSecurityCode?: string;
	/** The card expiry month. Format: 2 digits, zero-padded for single digits. For example: * 03 = March * 11 = November */
	expiryMonth?: string;
	/** The card expiry year. */
	expiryYear?: string;
	/** The name of the cardholder. */
	holderName?: string;
	/** The card number. Only collect raw card data if you are fully [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). Format: Do not use separators. */
	number?: string;
	/** Default payment method details. Common for scheme payment methods, and for simple payment method details. */
	type?: 'scheme';
};

export type AdyenCheckoutCheckoutForwardRequestOptionsInput = {
	/** Set to **true** to check if the account tied to the card has been updated. */
	accountUpdate?: boolean;
	/** Set to **true** to receive a copy of the request Adyen is making to the third party in the response. Any sensitive information will be masked in the response you receive. This functionality is only available in the test environment. */
	dryRun?: boolean;
	/** The object that contains the details for forwarding a network token. */
	networkToken?: AdyenCheckoutCheckoutNetworkTokenOptionInput;
	/** Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `networkTxReference` that will be returned in the third party response. */
	networkTxReferencePaths?: Array<string>;
	/** Set to **true** to [tokenize](https://docs.adyen.com/online-payments/tokenization) the payment details. */
	tokenize?: boolean;
	/** Only include when `tokenize` is set to **true**.<br><br>A list of addresses to possible location(s) of the `transactionLinkId` that will be returned in the third party response. */
	transactionLinkIdPaths?: Array<string>;
};

export type AdyenCheckoutCheckoutNetworkTokenOptionInput = {
	/** Set to **true** to enable forwarding network token cryptograms. */
	includeCryptogram?: boolean;
	/** Set to **true** to forward the network token for a card. */
	useNetworkToken?: boolean;
};

export type AdyenCheckoutCheckoutOutgoingForwardRequestInput = {
	/** The request body that you want Adyen to forward to the third party on your behalf, in string format. Include key value pairs to specify the payment details, and use [placeholders](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders) for the values. Adyen… */
	body: string;
	/** Your credentials that are needed to authenticate with the third party. */
	credentials?: string;
	/** The request headers that will be included in the request Adyen makes to the third party on your behalf. Supports the `{{credentials}}` [placeholder](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#placeholders). */
	headers?: { [key: string]: string };
	/** The HTTP method to use for the request Adyen makes on your behalf to the third party. */
	httpMethod: 'post' | 'put' | 'patch';
	/** The suffix that Adyen needs to append to the `baseUrl` to construct the destination URL that belongs to the third party. This is usually the endpoint name for the request, for example, **\/payments**. */
	urlSuffix?: string;
};

export type AdyenCheckoutCheckoutSessionInstallmentOptionInput = {
	/** Defines the type of installment plan. If not set, defaults to **regular**. Possible values: * **regular** * **revolving** * **bonus** */
	plans?: Array<
		| 'bonus'
		| 'buynow_paylater'
		| 'interes_refund_prctg'
		| 'interest_bonus'
		| 'nointeres_refund_prctg'
		| 'nointerest_bonus'
		| 'refund_prctg'
		| 'regular'
		| 'revolving'
		| 'with_interest'
	>;
	/** Preselected number of installments offered for this payment method. */
	preselectedValue?: number;
	/** An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. */
	values?: Array<number>;
};

export type AdyenCheckoutCheckoutSessionThreeDS2RequestDataInput = {
	/** The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	homePhone?: AdyenCheckoutPhoneInput;
	/** The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	mobilePhone?: AdyenCheckoutPhoneInput;
	/** Indicates whether a challenge is requested for this transaction. Possible values: * **01** — No preference * **02** — No challenge requested * **03** — Challenge requested (3DS Requestor preference) * **04** — Challenge requested (Mandate) * **05** — No challenge (transactional risk analysis is… */
	threeDSRequestorChallengeInd?: '01' | '02' | '03' | '04' | '05' | '06';
	/** The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	workPhone?: AdyenCheckoutPhoneInput;
};

export type AdyenCheckoutCommonFieldInput = {
	/** Name of the field. For example, Name of External Platform. */
	name?: string;
	/** Version of the field. For example, Version of External Platform. */
	version?: string;
};

export type AdyenCheckoutCompanyInput = {
	/** The company website's home page. */
	homepage?: string;
	/** The company name. */
	name?: string;
	/** Registration number of the company. */
	registrationNumber?: string;
	/** Registry location of the company. */
	registryLocation?: string;
	/** Tax ID of the company. */
	taxId?: string;
	/** The company type. */
	type?: string;
};

export type AdyenCheckoutConfidenceScoreInput = {
	errors?: Array<string>;
	score?: number;
};

export type AdyenCheckoutDBaraiDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **dbarai** */
	type?: 'dbarai';
};

export type AdyenCheckoutDeliveryAddressInput = {
	/** The name of the city. Maximum length: 3000 characters. */
	city: string;
	/** The two-character ISO-3166-1 alpha-2 country code. For example, **US**. > If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`. */
	country: string;
	firstName?: string;
	/** The number or name of the house. Maximum length: 3000 characters. */
	houseNumberOrName: string;
	lastName?: string;
	/** A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries. */
	postalCode: string;
	/** The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada. > Required for the US and Canada. */
	stateOrProvince?: string;
	/** The name of the street. Maximum length: 3000 characters. > The house number should not be included in this field; it should be separately provided via `houseNumberOrName`. */
	street: string;
};

export type AdyenCheckoutDeliveryMethodInput = {
	/** The cost of this delivery method. */
	amount?: AdyenCheckoutAmountInput;
	/** The name of the delivery method as shown to the shopper. */
	description?: string;
	/** The reference of the delivery method. */
	reference?: string;
	/** If you display the PayPal lightbox with delivery methods, set to **true** for the delivery method that is selected. Only one delivery method can be selected at a time. */
	selected?: boolean;
	/** The type of the delivery method. */
	type?: 'Shipping';
};

export type AdyenCheckoutDestinationInput = {
	/** The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) or three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address. * Encoding: ASCII * Min length: 2 characters * Max length: 3 characters *… */
	countryCode?: string;
	/** The postal code of the destination address. * Encoding: ASCII * Max length: 10 characters * Must not start with a space. * For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000. * For Canada, it must be in 6 digits format. For example, M4B 1G5. * **additionalData… */
	postalCode?: string;
	/** The state or province code of the destination address. * Encoding: ASCII * Max length: 3 characters * Must not start with a space. * **additionalData key:** `enhancedSchemeData.destinationStateProvinceCode` */
	stateOrProvince?: string;
};

export type AdyenCheckoutDetailsRequestAuthenticationDataInput = {
	/** Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization. Default: **false**. */
	authenticationOnly?: boolean;
};

export type AdyenCheckoutDeviceRenderOptionsInput = {
	/** Supported SDK interface types. Allowed values: * native * html * both */
	sdkInterface?: 'native' | 'html' | 'both';
	/** UI types supported for displaying specific challenges. Allowed values: * text * singleSelect * outOfBand * otherHtml * multiSelect */
	sdkUiType?: Array<
		'multiSelect' | 'otherHtml' | 'outOfBand' | 'singleSelect' | 'text'
	>;
};

export type AdyenCheckoutDirectDebitAuDetailsInput = {
	/** The shopper's banking account number used to complete payment. */
	bankAccountNumber?: string;
	/** The shopper's BSB (their bank's branch code) number used to complete payment. */
	bankBranchCode?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The name of the bank account holder. */
	holderName: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **directdebit_AU** */
	type?: 'directdebit_AU';
};

export type AdyenCheckoutDokuDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The shopper's first name. */
	firstName: string;
	/** The shopper's last name. */
	lastName: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The shopper's email. */
	shopperEmail: string;
	/** **doku** */
	type:
		| 'doku_mandiri_va'
		| 'doku_cimb_va'
		| 'doku_danamon_va'
		| 'doku_bni_va'
		| 'doku_permata_lite_atm'
		| 'doku_bri_va'
		| 'doku_bca_va'
		| 'doku_alfamart'
		| 'doku_indomaret'
		| 'doku_wallet'
		| 'doku_ovo';
};

export type AdyenCheckoutDragonpayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The Dragonpay issuer value of the shopper's selected bank. Set this to an **id** of a Dragonpay issuer to preselect it. */
	issuer: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The shopper’s email address. */
	shopperEmail?: string;
	/** **dragonpay** */
	type:
		| 'dragonpay_ebanking'
		| 'dragonpay_otc_banking'
		| 'dragonpay_otc_non_banking'
		| 'dragonpay_otc_philippines';
};

export type AdyenCheckoutEBankingFinlandDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The Ebanking Finland issuer value of the shopper's selected bank. */
	issuer?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **ebanking_FI** */
	type: 'ebanking_FI';
};

export type AdyenCheckoutEcontextVoucherDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The shopper's first name. */
	firstName: string;
	/** The shopper's last name. */
	lastName: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The shopper's email. */
	shopperEmail: string;
	/** The shopper's contact number. It must have an international number format, for example **+31 20 779 1846**. Formats like **+31 (0)20 779 1846** or **0031 20 779 1846** are not accepted. */
	telephoneNumber: string;
	/** **econtextvoucher** */
	type:
		| 'econtext_seven_eleven'
		| 'econtext_online'
		| 'econtext'
		| 'econtext_stores'
		| 'econtext_atm';
};

export type AdyenCheckoutEftDetailsInput = {
	/** The bank account number (without separators). */
	bankAccountNumber?: string;
	/** The financial institution code. */
	bankCode?: string;
	/** The bank routing number of the account. */
	bankLocationId?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The name of the bank account holder. If you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example: * χ12 is converted to ch12. * üA is converted to euA. * Peter Møller is converted to Peter… */
	ownerName?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **eft** */
	type?: 'eft_directdebit_CA';
};

export type AdyenCheckoutEncryptedOrderDataInput = {
	/** The encrypted order data. */
	orderData: string;
	/** The `pspReference` that belongs to the order. */
	pspReference: string;
};

export type AdyenCheckoutEnhancedSchemeDataInput = {
	/** [Airline enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/airline/) that may be required for processing the transaction and/or for interchange savings. */
	airline?: AdyenCheckoutAirlineInput;
	/** [Car rental enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/car-rental/) that may be required for processing the transaction and/or for interchange savings. */
	carRental?: AdyenCheckoutCarRentalInput;
	/** Healthcare auto-substantiation amounts for FSA/HSA card transactions. The amounts are used to qualify for reduced interchange rates on healthcare-eligible cards. */
	healthcare?: AdyenCheckoutHealthcareInput;
	/** [Level 2 and Level 3 enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3/) that may be required for processing the transaction and/or for interchange savings. */
	levelTwoThree?: AdyenCheckoutLevelTwoThreeInput;
	/** [Lodging enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/lodging/) that may be required for processing the transaction and/or for interchange savings. */
	lodging?: AdyenCheckoutLodgingInput;
	/** [Temporary services enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/temporary-services/) that may be required for processing the transaction and/or for interchange savings. */
	temporaryServices?: AdyenCheckoutTemporaryServicesInput;
};

export type AdyenCheckoutExternalPlatformInput = {
	/** External platform integrator. */
	integrator?: string;
	/** Name of the field. For example, Name of External Platform. */
	name?: string;
	/** Version of the field. For example, Version of External Platform. */
	version?: string;
};

export type AdyenCheckoutExternalTokenDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryMonth?: string;
	/** The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryYear?: string;
	/** The name of the card holder. */
	holderName?: string;
	/** The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	number?: string;
	/** When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`. */
	storeClickToPayProfile?: boolean;
	/** Identifier used to fetch the token from the external service */
	storedPaymentMethodId: string;
	/** The external service from which to fetch the token. Supported only for specific companies. Contact Adyen if you want to use this feature. */
	subtype: 'hilton';
	/** The type of token. Allowed value: **externalToken**. */
	type: 'externalToken';
};

export type AdyenCheckoutFastlaneDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The encoded fastlane data blob */
	fastlaneData: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **fastlane** */
	type: 'fastlane';
};

export type AdyenCheckoutFolioInput = {
	/** The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.folioCashAdvances` */
	cashAdvances?: number;
	/** The card acceptor's internal invoice or billing ID reference number. * Format: Alphanumeric * Must not start with a space * Must not contain any special characters * Must not be all zeros. * **additionalData key:** `lodging.folioNumber` */
	number?: string;
};

export type AdyenCheckoutForexQuoteInput = {
	/** The account name. */
	account?: string;
	/** The account type. */
	accountType?: string;
	/** The base amount. */
	baseAmount?: AdyenCheckoutAmountInput;
	/** The base points. */
	basePoints: number;
	/** The buy rate. */
	buy?: AdyenCheckoutAmountInput;
	/** The interbank amount. */
	interbank?: AdyenCheckoutAmountInput;
	/** The reference assigned to the forex quote request. */
	reference?: string;
	/** The sell rate. */
	sell?: AdyenCheckoutAmountInput;
	/** The signature to validate the integrity. */
	signature?: string;
	/** The source of the forex quote. */
	source?: string;
	/** The type of forex. */
	type?: string;
	/** The date until which the forex quote is valid. */
	validTill: string;
};

export type AdyenCheckoutFundOriginInput = {
	/** The address where to send the invoice. */
	billingAddress?: AdyenCheckoutAddressInput;
	/** The email address of the person funding the money. */
	shopperEmail?: string;
	/** The name of the person funding the money. */
	shopperName?: AdyenCheckoutNameInput;
	/** The phone number of the person funding the money. */
	telephoneNumber?: string;
	/** The unique identifier of the wallet where the funds are coming from. */
	walletIdentifier?: string;
};

export type AdyenCheckoutFundRecipientInput = {
	/** The IBAN of the bank account where the funds are being transferred to. */
	IBAN?: string;
	/** The address where to send the invoice. */
	billingAddress?: AdyenCheckoutAddressInput;
	/** The payment method used by the shopper. */
	paymentMethod?: AdyenCheckoutCardDetailsInput;
	/** The email address of the shopper. */
	shopperEmail?: string;
	/** The name of the shopper. */
	shopperName?: AdyenCheckoutNameInput;
	/** Required for recurring payments. Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
	shopperReference?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** Required for back-to-back/purchase-driven-load transactions, where the funds are taken from the shopper's stored card when the wallet balance is insufficient. The final merchant who will receive the money, also known as a… */
	subMerchant?: AdyenCheckoutSubMerchantInput;
	/** The telephone number of the shopper. */
	telephoneNumber?: string;
	/** The unique identifier for the wallet the funds are being transferred to. You can use the shopper reference or any other identifier. */
	walletIdentifier?: string;
	/** The tax identifier of the person receiving the funds. */
	walletOwnerTaxId?: string;
	/** The purpose of a digital wallet transaction. */
	walletPurpose?:
		| 'identifiedBoleto'
		| 'transferDifferentWallet'
		| 'transferOwnWallet'
		| 'transferSameWallet'
		| 'unidentifiedBoleto';
};

export type AdyenCheckoutGenericIssuerPaymentMethodDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The issuer id of the shopper's selected bank. */
	issuer: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **genericissuer** */
	type:
		| 'onlineBanking_PL'
		| 'eps'
		| 'onlineBanking_SK'
		| 'onlineBanking_CZ'
		| 'onlinebanking_IN';
};

export type AdyenCheckoutGooglePayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** The selected payment card network. */
	googlePayCardNetwork?: string;
	/** The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response. */
	googlePayToken: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** Required for mobile integrations. Version of the 3D Secure 2 mobile SDK. */
	threeDS2SdkVersion?: string;
	/** **googlepay**, **paywithgoogle** */
	type?: 'googlepay';
};

export type AdyenCheckoutGooglePayDonationsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** The selected payment card network. */
	googlePayCardNetwork?: string;
	/** The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response. */
	googlePayToken: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** Required for mobile integrations. Version of the 3D Secure 2 mobile SDK. */
	threeDS2SdkVersion?: string;
	/** **googlepay**, **paywithgoogle** */
	type?: 'googlepay';
};

export type AdyenCheckoutHealthcareInput = {
	/** The dental amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	dentalValue?: number;
	/** The other medical amount not covered by the specific categories, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	otherMedicalValue?: number;
	/** The prescription/Rx amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	prescriptionValue?: number;
	/** The total healthcare amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	totalHealthcareValue: number;
	/** The vision/optical prescription amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	visionPrescriptionValue?: number;
};

export type AdyenCheckoutIdealDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it. */
	issuer?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **ideal** */
	type?: 'ideal';
};

export type AdyenCheckoutIdealDonationsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The iDEAL issuer value of the shopper's selected bank. Set this to an **id** of an iDEAL issuer to preselect it. */
	issuer?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **ideal** */
	type?: 'ideal';
};

export type AdyenCheckoutInstallmentOptionInput = {
	/** The maximum number of installments offered for this payment method. */
	maxValue?: number;
	/** Defines the type of installment plan. If not set, defaults to **regular**. Possible values: * **regular** * **revolving** */
	plans?: Array<
		| 'bonus'
		| 'buynow_paylater'
		| 'interes_refund_prctg'
		| 'interest_bonus'
		| 'nointeres_refund_prctg'
		| 'nointerest_bonus'
		| 'refund_prctg'
		| 'regular'
		| 'revolving'
		| 'with_interest'
	>;
	/** Preselected number of installments offered for this payment method. */
	preselectedValue?: number;
	/** An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. This cannot be specified simultaneously with `maxValue`. */
	values?: Array<number>;
};

export type AdyenCheckoutInstallmentsInput = {
	/** Defines the bonus percentage, refund percentage or if the transaction is Buy now Pay later. Used for [card installments in Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico) */
	extra?: number;
	/** The installment plan, used for [card installments in Japan](https://docs.adyen.com/payment-methods/cards/credit-card-installments#make-a-payment-japan). and [Mexico](https://docs.adyen.com/payment-methods/cards/credit-card-installments/#getting-paid-mexico). By default, this is set to **regular**. */
	plan?:
		| 'bonus'
		| 'buynow_paylater'
		| 'interes_refund_prctg'
		| 'interest_bonus'
		| 'nointeres_refund_prctg'
		| 'nointerest_bonus'
		| 'refund_prctg'
		| 'regular'
		| 'revolving'
		| 'with_interest';
	/** Defines the number of installments. Usually, the maximum allowed number of installments is capped. For example, it may not be possible to split a payment in more than 24 installments. The acquirer sets this upper limit, so its value may vary. This value can be zero for Installments processed in… */
	value: number;
};

export type AdyenCheckoutItemDetailLineInput = {
	/** The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes: * [UNSPSC commodity codes](https://www.ungm.org/public/unspsc) * [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx) * [NAICS commodity… */
	commodityCode?: string;
	/** A description of the item, that provides details about the purchase. For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service". * Encoding: ASCII * Max length: 26 characters *… */
	description?: string;
	/** The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].discountAmount` */
	discountAmount?: number;
	/** The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. * Encoding: ASCII. * Max length: 12 characters * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].productCode` */
	productCode?: string;
	/** The number of items. Must be an integer greater than zero. * Encoding: Numeric * Max value: 9999 * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].quantity` */
	quantity?: number;
	/** The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 See [Amount requirements for level 2/3… */
	totalAmount?: number;
	/** The unit of measurement for an item. * Encoding: ASCII * Max length: 3 characters * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitOfMeasure` */
	unitOfMeasure?: string;
	/** The unit price, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitPrice` */
	unitPrice?: number;
};

export type AdyenCheckoutKlarnaDetailsInput = {
	/** The address where to send the invoice. */
	billingAddress?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The address where the goods should be delivered. */
	deliveryAddress?: string;
	/** Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Klarna at authorization. */
	merchantData?: string;
	/** Shopper name, date of birth, phone number, and email address. */
	personalDetails?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The type of flow to initiate. */
	subtype?: string;
	/** **klarna** */
	type:
		| 'klarna'
		| 'klarnapayments'
		| 'klarnapayments_account'
		| 'klarnapayments_b2b'
		| 'klarna_paynow'
		| 'klarna_account'
		| 'klarna_b2b';
};

export type AdyenCheckoutKlarnaNetworkDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** A string containing a structured JSON object. This is a passthrough field used to enable custom features or data exchange with Klarna. */
	klarnaNetworkData?: string;
	/** The Klarna Network Payment Account identifier to use for the transaction. Required when `klarnaNetworkSessionToken` is provided. */
	klarnaNetworkPaymentAccountId?: string;
	/** The token obtained from the Klarna SDK during an Express Checkout flow. */
	klarnaNetworkSessionToken?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The type of flow to initiate. Defaults to redirect when omitted. */
	subtype?: 'redirect' | 'sdk';
	/** **klarna_network** */
	type: 'klarna_network';
};

export type AdyenCheckoutLegInput = {
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier. This field is required if the airline data includes leg details. * Example: KLM = KL * minLength: 2 characters * maxLength: 2 characters * Must not start with a space or be all… */
	carrierCode?: string;
	/** A one-letter travel class identifier. The following are common: * F: first class * J: business class * Y: economy class * W: premium economy * Encoding: ASCII * minLength: 1 character * maxLength: 1 character * Must not start with a space or be all spaces. * Must not be all zeros. *… */
	classOfTravel?: string;
	/** Date and time of travel in format `yyyy-MM-ddTHH:mm`. * Use local time of departure airport. * minLength: 16 characters * maxLength: 16 characters * **additionalData key:** `airline.leg[N].date_of_travel` */
	dateOfTravel?: string;
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport. This field is required if the airline data includes leg details. * Encoding: ASCII * Example: Amsterdam = AMS * minLength: 3 characters * maxLength: 3 characters * Must not start with a… */
	departureAirportCode?: string;
	/** The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * Encoding: Numeric * minLength: 1 * maxLength: 11 * Must not be all zeros. * **additionalData key:** `airline.leg[N].depart_tax` */
	departureTax?: number;
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport. This field is required if the airline data includes leg details. * Example: Amsterdam = AMS * Encoding: ASCII * minLength: 3 characters * maxLength: 3 characters * Must not start with a… */
	destinationAirportCode?: string;
	/** The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric. * minLength: 1 character * maxLength: 15 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.leg[N].fare_base_code` */
	fareBasisCode?: string;
	/** The flight identifier. * minLength: 1 character * maxLength: 5 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.leg[N].flight_number` */
	flightNumber?: string;
	/** A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not. * Encoding: ASCII * minLength: 1 character * maxLength: 1 character * **additionalData key:**… */
	stopOverCode?: string;
};

export type AdyenCheckoutLevelTwoThreeInput = {
	/** The reference number to identify the customer and their order. * Format: ASCII * Max length: 25 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `enhancedSchemeData.customerReference` */
	customerReferenceNumber?: string;
	/** The destination address information. */
	destination?: AdyenCheckoutDestinationInput;
	/** The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.dutyAmount` */
	dutyAmount?: number;
	/** The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.freightAmount` */
	freightAmount?: number;
	/** The list of item detail lines. */
	itemDetailLines?: Array<AdyenCheckoutItemDetailLineInput>;
	/** The date of the order. * Min Length: 10 characters * Max Length: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `enhancedSchemeData.orderDate` */
	orderDate?: string;
	/** The postal code of the address where the item is shipped from. * Encoding: ASCII * Max length: 10 characters * For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000. * For Canada, it must be in 6 digits format. For example, M4B 1G5. * **additionalData key:**… */
	shipFromPostalCode?: string;
	/** The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means… */
	totalTaxAmount?: number;
};

export type AdyenCheckoutLineItemInput = {
	/** Item amount excluding the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units). */
	amountExcludingTax?: number;
	/** Item amount including the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units). */
	amountIncludingTax?: number;
	/** Brand of the item. */
	brand?: string;
	/** Color of the item. */
	color?: string;
	/** Description of the line item. */
	description?: string;
	/** ID of the line item. */
	id?: string;
	/** Link to the picture of the purchased item. */
	imageUrl?: string;
	/** Item category, used by the payment methods PayPal and Ratepay. */
	itemCategory?: string;
	/** Manufacturer of the item. */
	manufacturer?: string;
	/** Marketplace seller id. */
	marketplaceSellerId?: string;
	/** Link to the purchased item. */
	productUrl?: string;
	/** Number of items. */
	quantity?: number;
	/** Email associated with the given product in the basket (usually in electronic gift cards). */
	receiverEmail?: string;
	/** Shipping company handling the return of the item. */
	returnShippingCompany?: string;
	/** Tracking number for the return of the item. */
	returnTrackingNumber?: string;
	/** Tracking URI for the return of the item. */
	returnTrackingUri?: string;
	/** An optional, free-text category for the item to be used in the risk evaluation. When provided, Protect uses this value to evaluate custom risk rules. */
	riskCategory?: string;
	/** Shipping company handling the delivery of the item. */
	shippingCompany?: string;
	/** Shipping method used to deliver the item. */
	shippingMethod?: string;
	/** Size of the item. */
	size?: string;
	/** Stock keeping unit. */
	sku?: string;
	/** Tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units). */
	taxAmount?: number;
	/** Tax percentage, represented as a [basis point](https://en.wikipedia.org/wiki/Basis_point) integer. For example: - **530** for 5.3% (five point three percent) - **2100** for 21% (twenty-one percent) */
	taxPercentage?: number;
	/** Tracking number for the delivery of the item. */
	trackingNumber?: string;
	/** Tracking URI for the delivery of the item. */
	trackingUri?: string;
	/** Universal Product Code. */
	upc?: string;
};

export type AdyenCheckoutLodgingInput = {
	/** The check-in date. * Min Length: 10 characters * Max Length: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `lodging.checkInDate` */
	checkInDate?: string;
	/** The check-out date. * Min Length: 10 characters * Max Length: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `lodging.checkOutDate` */
	checkOutDate?: string;
	/** The toll-free phone number for the lodging customer service. * Format: Alphanumeric * For US and CA numbers must be 10 characters in length * Must not start with a space * Must not contain any special characters such as + or - * Must not be all zeros. * **additionalData key:**… */
	customerServicePhoneNumber?: string;
	/** Indicates that the facility complies with the Hotel and Motel Fire Safety Act of 1990. * **additionalData key:** `lodging.fireSafetyActIndicator` */
	fireSafetyCompliance?: boolean;
	/** The folio information for the booking. */
	folio?: AdyenCheckoutFolioInput;
	/** Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.foodBeverageCharges` */
	foodBeverageCharges?: number;
	/** The category of lodging charges for the payment. * **additionalData key:** `lodging.specialProgramCode` */
	lodgingChargeType?: 'advanceDeposit' | 'noShow' | 'stay';
	/** Indicates if the customer didn't check in for their booking. * **additionalData key:** `lodging.noShowIndicator` */
	noShow?: boolean;
	/** The prepaid expenses for the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.prepaidExpenses` */
	prepaidExpenses?: number;
	/** The lodging property location's phone number. * Format: Alphanumeric * Min length: 10 characters * For US and CA numbers must be 10 characters in length * Must not start with a space * Must not contain any special characters such as + or - * Must not be all zeros. * **additionalData key:**… */
	propertyPhoneNumber?: string;
	/** The name of the person renting the room. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `lodging.renterName` */
	renterName?: string;
	/** The list of rooms booked. */
	rooms?: Array<AdyenCheckoutRoomInput>;
	/** The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.totalRoomTax` */
	totalRoomTax?: number;
	/** The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.totalTax` */
	totalTax?: number;
};

export type AdyenCheckoutLrsContextInput = {
	/** The purpose of the remittance under the Liberalised Remittance Scheme. Possible values: * **tourProgramme**: a tour program. * **travelNonTour**: travel that is not a tour program. * **education**: education. * **digital**: digital services. */
	remittancePurpose: AdyenCheckoutRemittancePurposeInput;
	/** The status of the INR 1 million Liberalised Remittance Scheme sublimit. Possible values: * **exceeded**: the sublimit is exceeded. * **notExceeded**: the sublimit is not exceeded. */
	sublimitStatus: AdyenCheckoutSublimitStatusInput;
};

export type AdyenCheckoutMandateInput = {
	/** The billing amount (in minor units) of the recurring transactions. */
	amount: string;
	/** The limitation rule of the billing amount. Possible values: * **max**: The transaction amount can not exceed the `amount`. * **exact**: The transaction amount should be the same as the `amount`. */
	amountRule?: 'max' | 'exact';
	/** The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date. Possible values: * **on**: On a specific date. * **before**: Before and on a specific date. * **after**: On and after a specific date. */
	billingAttemptsRule?: 'on' | 'before' | 'after';
	/** The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date. Possible values: 1-31 based on the `frequency`. */
	billingDay?: string;
	/** The number of transactions that can be performed within the given frequency. */
	count?: string;
	/** End date of the billing plan, in YYYY-MM-DD format. */
	endsAt: string;
	/** The frequency with which a shopper should be charged. Possible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**. */
	frequency:
		| 'adhoc'
		| 'daily'
		| 'weekly'
		| 'biWeekly'
		| 'monthly'
		| 'quarterly'
		| 'halfYearly'
		| 'yearly';
	/** The message shown by UPI to the shopper on the approval screen. */
	remarks?: string;
	/** Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date. */
	startsAt?: string;
};

export type AdyenCheckoutMasterpassDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** The Masterpass transaction ID. */
	masterpassTransactionId: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **masterpass** */
	type?: 'masterpass';
};

export type AdyenCheckoutMbwayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	shopperEmail: string;
	telephoneNumber: string;
	/** **mbway** */
	type?: 'mbway';
};

export type AdyenCheckoutMerchantDeviceInput = {
	/** Operating system running on the merchant device. */
	os?: string;
	/** Version of the operating system on the merchant device. */
	osVersion?: string;
	/** Merchant device reference. */
	reference?: string;
};

export type AdyenCheckoutMerchantRiskIndicatorInput = {
	/** Whether the chosen delivery address is identical to the billing address. */
	addressMatch?: boolean;
	/** Indicator regarding the delivery address. Allowed values: * `shipToBillingAddress` * `shipToVerifiedAddress` * `shipToNewAddress` * `shipToStore` * `digitalGoods` * `goodsNotShipped` * `other` */
	deliveryAddressIndicator?:
		| 'shipToBillingAddress'
		| 'shipToVerifiedAddress'
		| 'shipToNewAddress'
		| 'shipToStore'
		| 'digitalGoods'
		| 'goodsNotShipped'
		| 'other';
	/** The delivery email address (for digital goods). */
	deliveryEmail?: string;
	/** For Electronic delivery, the email address to which the merchandise was delivered. Maximum length: 254 characters. */
	deliveryEmailAddress?: string;
	/** The estimated delivery time for the shopper to receive the goods. Allowed values: * `electronicDelivery` * `sameDayShipping` * `overnightShipping` * `twoOrMoreDaysShipping` */
	deliveryTimeframe?:
		| 'electronicDelivery'
		| 'sameDayShipping'
		| 'overnightShipping'
		| 'twoOrMoreDaysShipping';
	/** For prepaid or gift card purchase, the purchase amount total of prepaid or gift card(s). */
	giftCardAmount?: AdyenCheckoutAmountInput;
	/** For prepaid or gift card purchase, total count of individual prepaid or gift cards/codes purchased. */
	giftCardCount?: number;
	/** For prepaid or gift card purchase, [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) three-digit currency code of the gift card, other than those listed in Table A.5 of the EMVCo 3D Secure Protocol and Core Functions Specification. */
	giftCardCurr?: string;
	/** For pre-order purchases, the expected date this product will be available to the shopper. */
	preOrderDate?: string;
	/** Indicator for whether this transaction is for pre-ordering a product. */
	preOrderPurchase?: boolean;
	/** Indicates whether Cardholder is placing an order for merchandise with a future availability or release date. */
	preOrderPurchaseInd?: string;
	/** Indicator for whether the shopper has already purchased the same items in the past. */
	reorderItems?: boolean;
	/** Indicates whether the cardholder is reordering previously purchased merchandise. */
	reorderItemsInd?: string;
	/** Indicates shipping method chosen for the transaction. */
	shipIndicator?: string;
};

export type AdyenCheckoutMobilePayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **mobilepay** */
	type?: 'mobilepay';
};

export type AdyenCheckoutMolPayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The shopper's bank. Specify this with the issuer value that corresponds to this bank. */
	issuer: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **molpay** */
	type: 'molpay_ebanking_fpx_MY' | 'molpay_ebanking_TH';
};

export type AdyenCheckoutNameInput = {
	/** The first name. */
	firstName: string;
	/** The last name. */
	lastName: string;
};

export type AdyenCheckoutOpenInvoiceDetailsInput = {
	/** The address where to send the invoice. */
	billingAddress?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The address where the goods should be delivered. */
	deliveryAddress?: string;
	/** Shopper name, date of birth, phone number, and email address. */
	personalDetails?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **openinvoice** */
	type?: 'openinvoice' | 'afterpay_directdebit' | 'atome_pos';
};

export type AdyenCheckoutOpiRequestInput = {
	/** When set to true, includes the OPI issuer ID in the response. */
	includeIssuerId?: boolean;
	/** When set to true, includes an OPI transaction token in the response when the payment creates a stored payment method. */
	includeTransToken?: boolean;
};

export type AdyenCheckoutPassengerInput = {
	/** The passenger's date of birth. * Format `yyyy-MM-dd` * minLength: 10 * maxLength: 10 * **additionalData key:** `airline.passenger[N].date_of_birth` */
	dateOfBirth?: string;
	/** The passenger's first name. > This field is required if the airline data includes passenger details or leg details. * Encoding: ASCII * **additionalData key:** `airline.passenger[N].first_name` */
	firstName?: string;
	/** The passenger's last name. > This field is required if the airline data includes passenger details or leg details. * Encoding: ASCII * **additionalData key:** `airline.passenger[N].last_name` */
	lastName?: string;
	/** The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs. * Encoding: ASCII * minLength: 3 characters * maxLength: 30 characters * **additionalData key:** `airline.passenger[N].phone_number` */
	phoneNumber?: string;
	/** The IATA passenger type code (PTC). * Encoding: ASCII * minLength: 3 characters * maxLength: 6 characters * **additionalData key:** `airline.passenger[N].traveller_type` */
	travellerType?: string;
};

export type AdyenCheckoutPayByBankAISDirectDebitDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **paybybank_AIS_DD** */
	type: 'paybybank_AIS_DD';
};

export type AdyenCheckoutPayByBankCADirectDebitDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The type of payment method */
	type: 'paybybank_ca';
};

export type AdyenCheckoutPayByBankDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The PayByBank issuer value of the shopper's selected bank. */
	issuer?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **paybybank** */
	type: 'paybybank';
};

export type AdyenCheckoutPayPalDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The unique ID associated with the order. */
	orderID?: string;
	/** IMMEDIATE_PAYMENT_REQUIRED or UNRESTRICTED */
	payeePreferred?: string;
	/** The unique ID associated with the payer. */
	payerID?: string;
	/** PAYPAL or PAYPAL_CREDIT */
	payerSelected?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The type of flow to initiate. */
	subtype?: 'express' | 'redirect' | 'sdk';
	/** **paypal** */
	type: 'paypal';
};

export type AdyenCheckoutPayPayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **paypay** */
	type?: 'paypay';
};

export type AdyenCheckoutPayToDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The shopper's banking details or payId reference, used to complete payment. */
	shopperAccountIdentifier?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **payto** */
	type?: 'payto';
};

export type AdyenCheckoutPayUUpiDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only. */
	shopperNotificationReference?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **payu_IN_upi** */
	type: 'payu_IN_upi';
	/** The virtual payment address for UPI. */
	virtualPaymentAddress?: string;
};

export type AdyenCheckoutPayWithGoogleDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response. */
	googlePayToken: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** Required for mobile integrations. Version of the 3D Secure 2 mobile SDK. */
	threeDS2SdkVersion?: string;
	/** **paywithgoogle** */
	type?: 'paywithgoogle';
};

export type AdyenCheckoutPayWithGoogleDonationsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** The `token` that you obtained from the [Google Pay API](https://developers.google.com/pay/api/web/reference/response-objects#PaymentData) `PaymentData` response. */
	googlePayToken: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** Required for mobile integrations. Version of the 3D Secure 2 mobile SDK. */
	threeDS2SdkVersion?: string;
	/** **paywithgoogle** */
	type?: 'paywithgoogle';
};

export type AdyenCheckoutPaymentCompletionDetailsInput = {
	/** A payment session identifier returned by the card issuer. */
	MD?: string;
	/** (3D) Payment Authentication Request data for the card issuer. */
	PaReq?: string;
	/** (3D) Payment Authentication Response data by the card issuer. */
	PaRes?: string;
	authorization_token?: string;
	/** PayPal-generated token for recurring payments. */
	billingToken?: string;
	/** The SMS verification code collected from the shopper. */
	'cupsecureplus.smscode'?: string;
	/** PayPal-generated third party access token. */
	facilitatorAccessToken?: string;
	/** A random number sent to the mobile phone number of the shopper to verify the payment. */
	oneTimePasscode?: string;
	/** PayPal-assigned ID for the order. */
	orderID?: string;
	/** PayPal-assigned ID for the payer (shopper). */
	payerID?: string;
	/** Payload appended to the `returnURL` as a result of the redirect. */
	payload?: string;
	/** PayPal-generated ID for the payment. */
	paymentID?: string;
	/** Value passed from the WeChat MiniProgram `wx.requestPayment` **complete** callback. Possible values: any value starting with `requestPayment:`. */
	paymentStatus?: string;
	/** The result of the redirect as appended to the `returnURL`. */
	redirectResult?: string;
	/** Value you received from the WeChat Pay SDK. */
	resultCode?: string;
	/** The query string as appended to the `returnURL` when using direct issuer links . */
	returnUrlQueryString?: string;
	/** Base64-encoded string returned by the Component after the challenge flow. It contains the following parameters: `transStatus`, `authorisationToken`. */
	threeDSResult?: string;
	/** Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `transStatus`. */
	'threeds2.challengeResult'?: string;
	/** Base64-encoded string returned by the Component after the challenge flow. It contains the following parameter: `threeDSCompInd`. */
	'threeds2.fingerprint'?: string;
	/** PayPalv2-generated token for recurring payments. */
	vaultToken?: string;
};

export type AdyenCheckoutPaymentDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The payment method type. */
	type?:
		| 'alipay'
		| 'multibanco'
		| 'bankTransfer'
		| 'bankTransfer_IBAN'
		| 'paynow'
		| 'affirm_pos'
		| 'iris'
		| 'wero'
		| 'trustly'
		| 'trustlyvector'
		| 'oney'
		| 'facilypay'
		| 'facilypay_3x'
		| 'facilypay_4x'
		| 'facilypay_6x'
		| 'facilypay_10x'
		| 'facilypay_12x'
		| 'unionpay'
		| 'kcp_banktransfer'
		| 'kcp_payco'
		| 'kcp_creditcard'
		| 'wechatpaySDK'
		| 'wechatpayQR'
		| 'wechatpayWeb'
		| 'molpay_boost'
		| 'wallet_IN'
		| 'payu_IN_cashcard'
		| 'payu_IN_nb'
		| 'paytm'
		| 'molpay_ebanking_VN'
		| 'molpay_ebanking_MY'
		| 'molpay_ebanking_direct_MY'
		| 'swish'
		| 'bizum'
		| 'walley'
		| 'walley_b2b'
		| 'paypo'
		| 'satispay'
		| 'scalapay'
		| 'scalapay_3x'
		| 'scalapay_4x'
		| 'molpay_fpx'
		| 'payme'
		| 'payme_pos'
		| 'konbini'
		| 'directEbanking'
		| 'boletobancario'
		| 'cashticket'
		| 'ikano'
		| 'karenmillen'
		| 'oasis'
		| 'warehouse'
		| 'primeiropay_boleto'
		| 'mada'
		| 'benefit'
		| 'knet'
		| 'omannet'
		| 'kcp_naverpay'
		| 'fawry'
		| 'atome'
		| 'naps'
		| 'nordea'
		| 'boletobancario_bradesco'
		| 'boletobancario_itau'
		| 'boletobancario_santander'
		| 'boletobancario_bancodobrasil'
		| 'boletobancario_hsbc'
		| 'molpay_maybank2u'
		| 'molpay_cimb'
		| 'molpay_rhb'
		| 'molpay_amb'
		| 'molpay_hlb'
		| 'molpay_affin_epg'
		| 'molpay_bankislam'
		| 'molpay_publicbank'
		| 'fpx_agrobank'
		| 'touchngo'
		| 'maybank2u_mae'
		| 'duitnow'
		| 'promptpay'
		| 'twint_pos'
		| 'alipay_hk'
		| 'alipay_hk_web'
		| 'alipay_hk_wap'
		| 'alipay_wap'
		| 'balanceplatform';
};

export type AdyenCheckoutPaymentMethodToStoreInput = {
	/** Secondary brand of the card. For example: **plastix**, **hmclub**. */
	brand?: string;
	/** The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	cvc?: string;
	/** The encrypted card. */
	encryptedCard?: string;
	/** The encrypted card number. */
	encryptedCardNumber?: string;
	/** The encrypted card expiry month. */
	encryptedExpiryMonth?: string;
	/** The encrypted card expiry year. */
	encryptedExpiryYear?: string;
	/** The encrypted card verification code. */
	encryptedSecurityCode?: string;
	/** The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryMonth?: string;
	/** The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryYear?: string;
	/** The name of the card holder. */
	holderName?: string;
	/** The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	number?: string;
	/** Set to **scheme**. */
	type?: string;
};

export type AdyenCheckoutPaymentValidationsInput = {
	name?: AdyenCheckoutPaymentValidationsNameRequestInput;
};

export type AdyenCheckoutPaymentValidationsNameRequestInput = {
	/** Set to **requested** to request a [name validation](https://docs.adyen.com/payment-methods/cards/name-validation) to verify if the cardholder name provided by the shopper matches the cardholder name on file at the issuing bank. */
	status: string;
};

export type AdyenCheckoutPhoneInput = {
	/** Country code. Length: 1–3 digits. */
	cc?: string;
	/** Subscriber number. Length: 4-15 digits. */
	subscriber?: string;
};

export type AdyenCheckoutPickupInfoInput = {
	/** The city where the car is rented. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.locationCity` */
	city?: string;
	/** The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. * maxLength: 2 characters * **additionalData key:** `carRental.locationCountry` */
	countryCode?: string;
	/** The pick-up date. * minLength: 10 characters * maxLength: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `carRental.checkOutDate` */
	date?: string;
	/** The state or province where the car is rented. * maxLength: 3 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.locationStateProvince` */
	stateOrProvince?: string;
};

export type AdyenCheckoutPixDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	pixRecurring?: AdyenCheckoutPixRecurringInput;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The payment method type. */
	type?: 'pix';
};

export type AdyenCheckoutPixPayByBankDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	deviceId?: string;
	issuer?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	riskSignals?: AdyenCheckoutPixPayByBankRiskSignalsInput;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **paybybank_pix** */
	type?: 'paybybank_pix';
};

export type AdyenCheckoutPixPayByBankRiskSignalsInput = {
	confidenceScore?: AdyenCheckoutConfidenceScoreInput;
	elapsedTimeSinceBoot?: number;
	isRootedDevice?: boolean;
	language?: string;
	osVersion?: string;
	screenBrightness?: number;
	screenDimensions?: AdyenCheckoutScreenDimensionsInput;
	userTimeZoneOffset?: number;
};

export type AdyenCheckoutPixRecurringInput = {
	/** The date on which the shopper's payment method will be charged, in YYYY-MM-DD format. */
	billingDate?: string;
	/** Flag used to define whether liquidation can happen only on business days */
	businessDayOnly?: boolean;
	/** End date of the billing plan, in YYYY-MM-DD format. The end date must align with the frequency and the start date of the billing plan. If left blank, the subscription will continue indefinitely unless it is cancelled by the shopper. */
	endsAt?: string;
	/** The frequency at which the shopper will be charged. */
	frequency?: 'weekly' | 'monthly' | 'quarterly' | 'half-yearly' | 'yearly';
	/** For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app. */
	minAmount?: AdyenCheckoutAmountInput;
	/** The pspReference for the failed recurring payment. Find this in AUTHORISATION webhook you received after the billing date. */
	originalPspReference?: string;
	/** For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment. */
	recurringAmount?: AdyenCheckoutAmountInput;
	/** The text that that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments. Maximum length: 35 characters. */
	recurringStatement?: string;
	/** When set to true, you can retry for failed recurring payments. The default value is true. */
	retryPolicy?: boolean;
	/** Start date of the billing plan, in YYYY-MM-DD format. The default value is the transaction date. */
	startsAt?: string;
};

export type AdyenCheckoutPlatformChargebackLogicInput = {
	/** The method of handling the chargeback. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**. */
	behavior?:
		| 'deductFromOneBalanceAccount'
		| 'deductAccordingToSplitRatio'
		| 'deductFromLiableAccount';
	/** The unique identifier of the balance account to which the chargeback fees are booked. By default, the chargeback fees are booked to your liable balance account. */
	costAllocationAccount?: string;
	/** The unique identifier of the balance account against which the disputed amount is booked. Required if `behavior` is **deductFromOneBalanceAccount**. */
	targetAccount?: string;
};

export type AdyenCheckoutPseDetailsInput = {
	/** The shopper's bank. */
	bank: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The client type. */
	clientType: string;
	/** The identification code. */
	identification: string;
	/** The identification type. */
	identificationType: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The payment method type. */
	type?: 'pse_payulatam';
};

export type AdyenCheckoutRakutenPayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **rakutenpay** */
	type?: 'rakutenpay';
};

export type AdyenCheckoutRatepayDetailsInput = {
	/** The address where to send the invoice. */
	billingAddress?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The address where the goods should be delivered. */
	deliveryAddress?: string;
	/** Shopper name, date of birth, phone number, and email address. */
	personalDetails?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **ratepay** */
	type: 'ratepay' | 'ratepay_directdebit';
};

export type AdyenCheckoutRecurringInput = {
	/** The type of recurring contract to be used. Possible values: * `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid). *… */
	contract?:
		| 'ONECLICK'
		| 'ONECLICK,RECURRING'
		| 'RECURRING'
		| 'PAYOUT'
		| 'EXTERNAL';
	/** A descriptive name for this detail. */
	recurringDetailName?: string;
	/** Date after which no further authorisations shall be performed. Only for 3D Secure 2. */
	recurringExpiry?: string;
	/** Minimum number of days between authorisations. Only for 3D Secure 2. */
	recurringFrequency?: string;
	/** The name of the token service. */
	tokenService?:
		| 'VISATOKENSERVICE'
		| 'MCTOKENSERVICE'
		| 'AMEXTOKENSERVICE'
		| 'TOKEN_SHARING';
};

export type AdyenCheckoutRemittancePurposeInput =
	| 'tourProgramme'
	| 'travelNonTour'
	| 'education'
	| 'digital';

export type AdyenCheckoutRentalSurchargesInput = {
	/** The fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `carRental.fuelCharges` */
	fuel?: number;
	/** Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `carRental.insuranceCharges` */
	insurance?: number;
	/** The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `carRental.oneWayDropOffCharges` */
	oneWayDropOff?: number;
};

export type AdyenCheckoutReturnInfoInput = {
	/** The city where the car must be returned. * Format: ASCII * maxLength: 18 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.returnCity` */
	city?: string;
	/** The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. * maxLength: 2 characters * **additionalData key:** `carRental.returnCountry` */
	countryCode?: string;
	/** The date by which the car must be returned. * minLength: 10 characters * maxLength: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `carRental.returnDate` */
	date?: string;
	/** The agency code, phone number, or address abbreviation. * Format: ASCII * maxLength: 10 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.returnLocationId` */
	locationId?: string;
	/** The state or province where the car must be returned. * Format: ASCII * maxLength: 3 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.returnStateProvince` */
	stateOrProvince?: string;
};

export type AdyenCheckoutRiskDataInput = {
	/** Contains client-side data, like the device fingerprint, cookies, and specific browser settings. */
	clientData?: string;
	/** Any custom fields used as part of the input to configured risk rules. */
	customFields?: { [key: string]: string };
	/** An integer value that is added to the normal fraud score. The value can be either positive or negative. */
	fraudOffset?: number;
	/** The risk profile to assign to this payment. When left empty, the merchant-level account's default risk profile will be applied. */
	profileReference?: string;
};

export type AdyenCheckoutRivertyDetailsInput = {
	/** The address where to send the invoice. */
	billingAddress?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The address where the goods should be delivered. */
	deliveryAddress?: string;
	/** A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting). */
	deviceFingerprint?: string;
	/** The iban number of the customer */
	iban?: string;
	/** Base64-encoded merchant metadata (Extra Merchant Data) forwarded to Riverty at authorization. */
	merchantData?: string;
	/** Shopper name, date of birth, phone number, and email address. */
	personalDetails?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The payment method subtype. */
	subtype?: string;
	/** **riverty** */
	type:
		| 'riverty'
		| 'riverty_account'
		| 'riverty_installments'
		| 'sepadirectdebit_riverty';
};

export type AdyenCheckoutRoomInput = {
	/** The total number of nights the room is booked for. * Format: Numeric * Must be a number between 1 and 99 * **additionalData key:** `lodging.room[N].numberOfNights` */
	numberOfNights?: number;
	/** Room rate per night, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.room[N].rate` */
	rate?: number;
};

export type AdyenCheckoutSDKEphemPubKeyInput = {
	/** The `crv` value as received from the 3D Secure 2 SDK. */
	crv?: string;
	/** The `kty` value as received from the 3D Secure 2 SDK. */
	kty?: string;
	/** The `x` value as received from the 3D Secure 2 SDK. */
	x?: string;
	/** The `y` value as received from the 3D Secure 2 SDK. */
	y?: string;
};

export type AdyenCheckoutSamsungPayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** The payload you received from the Samsung Pay SDK response. */
	samsungPayToken: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **samsungpay** */
	type?: 'samsungpay';
};

export type AdyenCheckoutScreenDimensionsInput = {
	height?: number;
	width?: number;
};

export type AdyenCheckoutSepaDirectDebitDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The date that the the shopper's bank account is charged. */
	dueDate?: string;
	/** The International Bank Account Number (IBAN). */
	iban?: string;
	/** The name of the bank account holder. */
	ownerName?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The unique identifier of your user's verified transfer instrument, which you can use to top up their balance accounts. */
	transferInstrumentId?: string;
	/** **sepadirectdebit** */
	type?: 'sepadirectdebit' | 'sepadirectdebit_amazonpay';
};

export type AdyenCheckoutSepaDirectDebitDonationsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **sepadirectdebit** */
	type?: 'sepadirectdebit';
};

export type AdyenCheckoutSessionAmountUpdateInput = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). */
	currency: string;
	/** The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	value: number;
};

export type AdyenCheckoutShopperIdPaymentMethodInput = {
	type: string;
};

export type AdyenCheckoutShopperInteractionDeviceInput = {
	/** Locale on the shopper interaction device. */
	locale?: string;
	/** Operating system running on the shopper interaction device. */
	os?: string;
	/** Version of the operating system on the shopper interaction device. */
	osVersion?: string;
};

export type AdyenCheckoutShopperNameInput = {
	/** The first name. */
	firstName: string;
	/** The last name. */
	lastName: string;
};

export type AdyenCheckoutShopperTaxIdentificationInput = {
	/** The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**. */
	taxCountryCode: string;
	/** The tax identification number submitted for verification. */
	taxIdentificationNumber: string;
	/** The type of tax identification. Supported value: **PAN**, an Indian Permanent Account Number. */
	taxIdentificationType: AdyenCheckoutTaxIdentificationTypeInput;
};

export type AdyenCheckoutShopperTaxInfoInput = {
	/** The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code associated with the provided tax identification number. Currently used only for Indian PA-CB tax verification, when applicable. */
	taxCountryCode: string;
	/** The shopper’s tax identification number. */
	taxIdentificationNumber: string;
};

export type AdyenCheckoutSplitInput = {
	/** The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**. * [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The… */
	account?: string;
	/** The amount of the split item. * Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms). * Required if `type` is **BalanceAccount**, **Commission**, **Surcharge**, **Default**, or **VAT** in your [Balance… */
	amount?: AdyenCheckoutSplitAmountInput;
	/** Your description for the split item. */
	description?: string;
	/** Your unique reference for the part of the payment booked to the specified `account`. This is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance… */
	reference?: string;
	/** The part of the payment you want to book to the specified `account`. Possible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): * **BalanceAccount**: Books part of the payment (specified in `amount`) to the specified `account`. * Transaction fees types that you… */
	type:
		| 'AcquiringFees'
		| 'AdyenCommission'
		| 'AdyenFees'
		| 'AdyenMarkup'
		| 'BalanceAccount'
		| 'Commission'
		| 'Default'
		| 'Interchange'
		| 'MarketPlace'
		| 'PaymentFee'
		| 'Remainder'
		| 'SchemeFee'
		| 'Surcharge'
		| 'Tip'
		| 'TopUp'
		| 'VAT';
};

export type AdyenCheckoutSplitAmountInput = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency. */
	currency?: string;
	/** The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	value: number;
};

export type AdyenCheckoutStoredPaymentMethodDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The payment method type. */
	type?:
		| 'alipay_plus'
		| 'alipay_plus_alipay_cn'
		| 'alipay_plus_alipay_hk'
		| 'alipay_plus_dana'
		| 'alipay_plus_gcash'
		| 'alipay_plus_kakaopay'
		| 'alipay_plus_kplus'
		| 'alipay_plus_naverpay'
		| 'alipay_plus_rabbitlinepay'
		| 'alipay_plus_tosspay'
		| 'alipay_plus_touchngo'
		| 'alipay_plus_truemoney'
		| 'bcmc_mobile'
		| 'bcmc_mobile_QR'
		| 'bcmc_mobile_app'
		| 'momo_wallet'
		| 'momo_wallet_app'
		| 'revolutpay'
		| 'paymaya_wallet'
		| 'grabpay_SG'
		| 'grabpay_MY'
		| 'grabpay_TH'
		| 'grabpay_ID'
		| 'grabpay_VN'
		| 'grabpay_PH'
		| 'oxxo'
		| 'gcash'
		| 'dana'
		| 'kakaopay'
		| 'truemoney'
		| 'paysafecard'
		| 'gopay_wallet';
};

export type AdyenCheckoutSubMerchantInput = {
	/** The city of the sub-merchant's address. * Format: Alphanumeric * Maximum length: 13 characters */
	city?: string;
	/** The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. * Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) * Fixed length: 3 characters */
	country?: string;
	/** The sub-merchant's 4-digit Merchant Category Code (MCC). * Format: Numeric * Fixed length: 4 digits */
	mcc?: string;
	/** The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement. * Format: Alphanumeric * Maximum length: 22 characters */
	name?: string;
	/** The tax ID of the sub-merchant. * Format: Numeric * Fixed length: 11 digits for the CPF or 14 digits for the CNPJ */
	taxId?: string;
};

export type AdyenCheckoutSubMerchantInfoInput = {
	/** Required for transactions performed by registered payment facilitators. The sub-merchant's address. */
	address?: AdyenCheckoutBillingAddressInput;
	/** Required for transactions performed by registered payment facilitators. The amount of the payment corresponding to each sub-merchant. This value will be different than the request amount if shopper is purchasing items at different sub-merchants' shops. */
	amount?: AdyenCheckoutAmountInput;
	/** Required for transactions performed by registered payment facilitators. The email associated with the sub-merchant's account. */
	email?: string;
	/** Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. * Format: Alphanumeric * Maximum length: 15 characters */
	id?: string;
	/** Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). * Format: Numeric * Fixed length: 4 digits */
	mcc?: string;
	/** Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement. Exception: for acquirers in Brazil, this value does not overwrite the… */
	name?: string;
	/** Required for transactions performed by registered payment facilitators. The phone number associated with the sub-merchant's account. */
	phoneNumber?: string;
	registeredSince?: string;
	/** Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant. * Format: Numeric * Fixed length: 11 digits for the CPF or 14 digits for the CNPJ */
	taxId?: string;
	/** Required for transactions performed by registered payment facilitators. The sub-merchant's URL on the platform, i.e. the sub-merchant's shop. */
	url?: string;
};

export type AdyenCheckoutSublimitStatusInput = 'exceeded' | 'notExceeded';

export type AdyenCheckoutSurchargeInput = {
	/** The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field. Review our [Surcharge compliance… */
	value: number;
};

export type AdyenCheckoutTaxCalculationContextInput = {
	/** The type of tax calculation. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source. */
	calculationType: AdyenCheckoutCalculationTypeInput;
	/** The shopper's declarations for the Indian Liberalised Remittance Scheme (LRS). */
	lrs: AdyenCheckoutLrsContextInput;
	/** The two-letter country code governing tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**. */
	taxCountryCode: string;
};

export type AdyenCheckoutTaxIdentificationTypeInput = 'PAN';

export type AdyenCheckoutTaxTotalInput = {
	amount?: AdyenCheckoutAmountInput;
};

export type AdyenCheckoutTaxableAmountInput = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount. */
	currency: string;
	/** The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units) */
	value: number;
};

export type AdyenCheckoutTemporaryServicesInput = {
	/** The name or ID of the person working in a temporary capacity. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `enhancedSchemeData.employeeName` */
	employeeName?: string;
	/** The billing period end date. * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `enhancedSchemeData.tempWeekEnding` */
	endDate?: string;
	/** The hourly rate for the temporary services, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.regularHoursRate` */
	hourRate?: number;
	/** The number of hours worked during the billing period. * Format: Numeric * **additionalData key:** `enhancedSchemeData.regularHoursWorked` */
	hoursWorked?: number;
	/** The job description of the person working in a temporary capacity. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `enhancedSchemeData.jobDescription` */
	jobDescription?: string;
	/** The name of the person requesting the temporary services. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `enhancedSchemeData.requestName` */
	serviceRequestor?: string;
	/** The billing period start date. * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `enhancedSchemeData.tempStartDate` */
	startDate?: string;
};

export type AdyenCheckoutThirdPartyTokenRedundancyInfoInput = {
	/** Request-specific parameter values to populate the template placeholders. Each key must match a placeholder defined in the template referenced by `requestTemplateCode`. */
	requestParameters?: { [key: string]: string };
	/** Identifier for the third-party token request template configured in your Adyen account. This template defines the structure and endpoint for token requests. */
	requestTemplateCode: string;
};

export type AdyenCheckoutThreeDS2RequestDataInput = {
	/** Additional information about the cardholder’s account provided by the 3DS Requestor. */
	acctInfo?: AdyenCheckoutAcctInfoInput;
	/** Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values: * **01** — Not applicable * **02** — Credit * **03** — Debit */
	acctType?: '01' | '02' | '03';
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform. */
	acquirerBIN?: string;
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456… */
	acquirerMerchantID?: string;
	/** Indicates whether the cardholder shipping address and cardholder billing address are the same. Allowed values: * **Y** — Shipping address matches billing address. * **N** — Shipping address does not match billing address. */
	addrMatch?: 'Y' | 'N';
	/** If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation. */
	authenticationOnly?: boolean;
	/** Possibility to specify a preference for receiving a challenge from the issuer. Allowed values: * `noPreference` * `requestNoChallenge` * `requestChallenge` * `requestChallengeAsMandate` */
	challengeIndicator?:
		| 'noPreference'
		| 'requestNoChallenge'
		| 'requestChallenge'
		| 'requestChallengeAsMandate';
	/** The environment of the shopper. Allowed values: * `app` * `browser` */
	deviceChannel: string;
	/** Display options for the 3D Secure 2 SDK. Optional and only for `deviceChannel` **app**. */
	deviceRenderOptions?: AdyenCheckoutDeviceRenderOptionsInput;
	/** The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	homePhone?: AdyenCheckoutPhoneInput;
	/** Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given… */
	mcc?: string;
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization.… */
	merchantName?: string;
	/** The `messageVersion` value indicating the 3D Secure 2 protocol version. */
	messageVersion?: string;
	/** The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	mobilePhone?: AdyenCheckoutPhoneInput;
	/** URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**. */
	notificationURL?: string;
	/** Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS. */
	payTokenInd?: boolean;
	/** Indicates the type of payment for which an authentication is requested (message extension) */
	paymentAuthenticationUseCase?: string;
	/** Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters. */
	purchaseInstalData?: string;
	/** Date after which no further authorisations shall be performed. Format: YYYYMMDD */
	recurringExpiry?: string;
	/** Indicates the minimum number of days between authorisations. Maximum length: 4 characters. */
	recurringFrequency?: string;
	/** The `sdkAppID` value as received from the 3D Secure 2 SDK. Required for `deviceChannel` set to **app**. */
	sdkAppID?: string;
	/** The `sdkEncData` value as received from the 3D Secure 2 SDK. Required for `deviceChannel` set to **app**. */
	sdkEncData?: string;
	/** The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK. Required for `deviceChannel` set to **app**. */
	sdkEphemPubKey?: AdyenCheckoutSDKEphemPubKeyInput;
	/** The maximum amount of time in minutes for the 3D Secure 2 authentication process. Optional and only for `deviceChannel` set to **app**. Defaults to **60** minutes. */
	sdkMaxTimeout?: number;
	/** The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK. Only for `deviceChannel` set to **app**. */
	sdkReferenceNumber?: string;
	/** The `sdkTransID` value as received from the 3D Secure 2 SDK. Only for `deviceChannel` set to **app**. */
	sdkTransID?: string;
	/** Version of the 3D Secure 2 mobile SDK. Only for `deviceChannel` set to **app**. */
	sdkVersion?: string;
	/** Completion indicator for the device fingerprinting. */
	threeDSCompInd?: string;
	/** Indicates the type of Authentication request. */
	threeDSRequestorAuthenticationInd?: string;
	/** Information about how the 3DS Requestor authenticated the cardholder before or during the transaction */
	threeDSRequestorAuthenticationInfo?: AdyenCheckoutThreeDSRequestorAuthenticationInfoInput;
	/** Indicates whether a challenge is requested for this transaction. Possible values: * **01** — No preference * **02** — No challenge requested * **03** — Challenge requested (3DS Requestor preference) * **04** — Challenge requested (Mandate) * **05** — No challenge (transactional risk analysis is… */
	threeDSRequestorChallengeInd?: '01' | '02' | '03' | '04' | '05' | '06';
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2. */
	threeDSRequestorID?: string;
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2. */
	threeDSRequestorName?: string;
	/** Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction. */
	threeDSRequestorPriorAuthenticationInfo?: AdyenCheckoutThreeDSRequestorPriorAuthenticationInfoInput;
	/** URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process. */
	threeDSRequestorURL?: string;
	/** Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values: * **01** — Goods/Service Purchase * **03** — Check Acceptance * **10** — Account Funding * **11** — Quasi-Cash Transaction * **28** — Prepaid Activation and Load */
	transType?: '01' | '03' | '10' | '11' | '28';
	/** Identify the type of the transaction being authenticated. */
	transactionType?:
		| 'goodsOrServicePurchase'
		| 'checkAcceptance'
		| 'accountFunding'
		| 'quasiCashTransaction'
		| 'prepaidActivationAndLoad';
	/** The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0. */
	whiteListStatus?: string;
	/** The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	workPhone?: AdyenCheckoutPhoneInput;
};

export type AdyenCheckoutThreeDS2RequestFieldsInput = {
	/** Additional information about the cardholder’s account provided by the 3DS Requestor. */
	acctInfo?: AdyenCheckoutAcctInfoInput;
	/** Indicates the type of account. For example, for a multi-account card product. Length: 2 characters. Allowed values: * **01** — Not applicable * **02** — Credit * **03** — Debit */
	acctType?: '01' | '02' | '03';
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The acquiring BIN enrolled for 3D Secure 2. This string should match the value that you will use in the authorisation. Use 123456 on the Test platform. */
	acquirerBIN?: string;
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchantId that is enrolled for 3D Secure 2 by the merchant's acquirer. This string should match the value that you will use in the authorisation. Use 123456… */
	acquirerMerchantID?: string;
	/** Indicates whether the cardholder shipping Address and cardholder billing address are the same. Allowed values: * **Y** — Shipping Address matches Billing Address. * **N** — Shipping Address does not match Billing Address. */
	addrMatch?: 'Y' | 'N';
	/** If set to true, you will only perform the [3D Secure 2 authentication](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only), and not the payment authorisation. */
	authenticationOnly?: boolean;
	/** Possibility to specify a preference for receiving a challenge from the issuer. Allowed values: * `noPreference` * `requestNoChallenge` * `requestChallenge` * `requestChallengeAsMandate` */
	challengeIndicator?:
		| 'noPreference'
		| 'requestNoChallenge'
		| 'requestChallenge'
		| 'requestChallengeAsMandate';
	/** Display options for the 3D Secure 2 SDK. Optional and only for `deviceChannel` **app**. */
	deviceRenderOptions?: AdyenCheckoutDeviceRenderOptionsInput;
	/** The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	homePhone?: AdyenCheckoutPhoneInput;
	/** Required for merchants that have been enrolled for 3D Secure 2 by another party than Adyen, mostly [authentication-only integrations](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The `mcc` is a four-digit code with which the previously given… */
	mcc?: string;
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only). The merchant name that the issuer presents to the shopper if they get a challenge. We recommend to use the same value that you will use in the authorization.… */
	merchantName?: string;
	/** The `messageVersion` value indicating the 3D Secure 2 protocol version. */
	messageVersion?: string;
	/** The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	mobilePhone?: AdyenCheckoutPhoneInput;
	/** URL to where the issuer should send the `CRes`. Required if you are not using components for `channel` **Web** or if you are using classic integration `deviceChannel` **browser**. */
	notificationURL?: string;
	/** Value **true** indicates that the transaction was de-tokenised prior to being received by the ACS. */
	payTokenInd?: boolean;
	/** Indicates the type of payment for which an authentication is requested (message extension) */
	paymentAuthenticationUseCase?: string;
	/** Indicates the maximum number of authorisations permitted for instalment payments. Length: 1–3 characters. */
	purchaseInstalData?: string;
	/** Date after which no further authorisations shall be performed. Format: YYYYMMDD */
	recurringExpiry?: string;
	/** Indicates the minimum number of days between authorisations. Maximum length: 4 characters. */
	recurringFrequency?: string;
	/** The `sdkAppID` value as received from the 3D Secure 2 SDK. */
	sdkAppID?: string;
	/** The `sdkEphemPubKey` value as received from the 3D Secure 2 SDK. */
	sdkEphemPubKey?: AdyenCheckoutSDKEphemPubKeyInput;
	/** The maximum amount of time in minutes for the 3D Secure 2 authentication process. Optional and only for `deviceChannel` set to **app**. Defaults to **60** minutes. */
	sdkMaxTimeout?: number;
	/** The `sdkReferenceNumber` value as received from the 3D Secure 2 SDK. */
	sdkReferenceNumber?: string;
	/** The `sdkTransID` value as received from the 3D Secure 2 SDK. */
	sdkTransID?: string;
	/** Completion indicator for the device fingerprinting. */
	threeDSCompInd?: string;
	/** Indicates the type of Authentication request. */
	threeDSRequestorAuthenticationInd?: string;
	/** Information about how the 3DS Requestor authenticated the cardholder before or during the transaction */
	threeDSRequestorAuthenticationInfo?: AdyenCheckoutThreeDSRequestorAuthenticationInfoInput;
	/** Indicates whether a challenge is requested for this transaction. Possible values: * **01** — No preference * **02** — No challenge requested * **03** — Challenge requested (3DS Requestor preference) * **04** — Challenge requested (Mandate) * **05** — No challenge (transactional risk analysis is… */
	threeDSRequestorChallengeInd?: '01' | '02' | '03' | '04' | '05' | '06';
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor identifier assigned by the Directory Server when you enrol for 3D Secure 2. */
	threeDSRequestorID?: string;
	/** Required for [authentication-only integration](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only) for Visa. Unique 3D Secure requestor name assigned by the Directory Server when you enrol for 3D Secure 2. */
	threeDSRequestorName?: string;
	/** Information about how the 3DS Requestor authenticated the cardholder as part of a previous 3DS transaction. */
	threeDSRequestorPriorAuthenticationInfo?: AdyenCheckoutThreeDSRequestorPriorAuthenticationInfoInput;
	/** URL of the (customer service) website that will be shown to the shopper in case of technical errors during the 3D Secure 2 process. */
	threeDSRequestorURL?: string;
	/** Identifies the type of transaction being authenticated. Length: 2 characters. Allowed values: * **01** — Goods/Service Purchase * **03** — Check Acceptance * **10** — Account Funding * **11** — Quasi-Cash Transaction * **28** — Prepaid Activation and Load */
	transType?: '01' | '03' | '10' | '11' | '28';
	/** Identify the type of the transaction being authenticated. */
	transactionType?:
		| 'goodsOrServicePurchase'
		| 'checkAcceptance'
		| 'accountFunding'
		| 'quasiCashTransaction'
		| 'prepaidActivationAndLoad';
	/** The `whiteListStatus` value returned from a previous 3D Secure 2 transaction, only applicable for 3D Secure 2 protocol version 2.2.0. */
	whiteListStatus?: string;
	/** The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	workPhone?: AdyenCheckoutPhoneInput;
};

export type AdyenCheckoutThreeDSRequestDataInput = {
	/** Dimensions of the 3DS2 challenge window to be displayed to the cardholder. Possible values: * **01** - size of 250x400 * **02** - size of 390x400 * **03** - size of 500x600 * **04** - size of 600x400 * **05** - Fullscreen */
	challengeWindowSize?: '01' | '02' | '03' | '04' | '05';
	/** Required to trigger the [data-only flow](https://docs.adyen.com/online-payments/3d-secure/data-only/). When set to **true**, forces the 3D Secure 2 data-only flow for all transactions where it is possible. */
	dataOnly?: 'false' | 'true';
	/** Indicates if [native 3D Secure authentication](https://docs.adyen.com/online-payments/3d-secure/native-3ds2) should be triggered when available. Adyen can still select to fallback to the redirect flow to optimize authorization rates and improve the shopper's experience. Possible values: *… */
	nativeThreeDS?: 'preferred' | 'disabled';
	/** The version of 3D Secure to use. Possible values: * **2.1.0** * **2.2.0** */
	threeDSVersion?: '2.1.0' | '2.2.0';
};

export type AdyenCheckoutThreeDSRequestorAuthenticationInfoInput = {
	/** Data that documents and supports a specific authentication process. Maximum length: 2048 bytes. */
	threeDSReqAuthData?: string;
	/** Mechanism used by the Cardholder to authenticate to the 3DS Requestor. Allowed values: * **01** — No 3DS Requestor authentication occurred (for example, cardholder “logged in” as guest). * **02** — Login to the cardholder account at the 3DS Requestor system using 3DS Requestor’s own credentials.… */
	threeDSReqAuthMethod?: '01' | '02' | '03' | '04' | '05' | '06';
	/** Date and time in UTC of the cardholder authentication. Format: YYYYMMDDHHMM */
	threeDSReqAuthTimestamp?: string;
};

export type AdyenCheckoutThreeDSRequestorPriorAuthenticationInfoInput = {
	/** Data that documents and supports a specific authentication process. Maximum length: 2048 bytes. */
	threeDSReqPriorAuthData?: string;
	/** Mechanism used by the Cardholder to previously authenticate to the 3DS Requestor. Allowed values: * **01** — Frictionless authentication occurred by ACS. * **02** — Cardholder challenge occurred by ACS. * **03** — AVS verified. * **04** — Other issuer methods. */
	threeDSReqPriorAuthMethod?: '01' | '02' | '03' | '04';
	/** Date and time in UTC of the prior cardholder authentication. Format: YYYYMMDDHHMM */
	threeDSReqPriorAuthTimestamp?: string;
	/** This data element provides additional information to the ACS to determine the best approach for handing a request. This data element contains an ACS Transaction ID for a prior authenticated transaction. For example, the first recurring transaction that was authenticated with the cardholder.… */
	threeDSReqPriorRef?: string;
};

export type AdyenCheckoutThreeDSecureDataInput = {
	/** In 3D Secure 2, this is the `transStatus` from the challenge result. If the transaction was frictionless, omit this parameter. */
	authenticationResponse?: 'Y' | 'N' | 'U' | 'A';
	/** The cardholder authentication value (base64 encoded, 20 bytes in a decoded form). */
	cavv?: string;
	/** The CAVV algorithm used. Include this only for 3D Secure 1. */
	cavvAlgorithm?: string;
	/** Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata). */
	challengeCancel?: '01' | '02' | '03' | '04' | '05' | '06' | '07';
	/** In 3D Secure 2, this is the `transStatus` from the `ARes`. */
	directoryResponse?: 'A' | 'C' | 'D' | 'I' | 'N' | 'R' | 'U' | 'Y';
	/** Supported for 3D Secure 2. The unique transaction identifier assigned by the Directory Server (DS) to identify a single transaction. */
	dsTransID?: string;
	/** The electronic commerce indicator. */
	eci?: string;
	/** Risk score calculated by Directory Server (DS). Required for Cartes Bancaires integrations. */
	riskScore?: string;
	/** The version of the 3D Secure protocol. */
	threeDSVersion?: string;
	/** Network token authentication verification value (TAVV). The network token cryptogram. */
	tokenAuthenticationVerificationValue?: string;
	/** Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values). */
	transStatusReason?: string;
	/** Supported for 3D Secure 1. The transaction identifier (Base64-encoded, 20 bytes in a decoded form). */
	xid?: string;
};

export type AdyenCheckoutTicketInput = {
	/** The address of the organization that issued the ticket. * minLength: 0 characters * maxLength: 16 characters * **additionalData key:** `airline.ticket_issue_address` */
	issueAddress?: string;
	/** The date that the ticket was issued to the passenger. * minLength: 10 characters * maxLength: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `airline.issue_date` */
	issueDate?: string;
	/** The ticket's unique identifier. * minLength: 1 character * maxLength: 15 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.ticket_number` */
	number?: string;
};

export type AdyenCheckoutTokenizedShopperTaxIdentificationInput = {
	/** The `verifiedShopperTaxIdentificationToken` returned by `/verifyShopperTaxIdentification`. Treat the token as opaque: do not parse or modify it. */
	verifiedShopperTaxIdentificationToken: string;
};

export type AdyenCheckoutTokenizedTaxCalculationInput = {
	/** The `taxCalculationToken` returned by `/calculateTax`. Treat the token as opaque: do not parse or modify it. */
	taxCalculationToken: string;
};

export type AdyenCheckoutTravelAgencyInput = {
	/** The unique identifier from IATA or ARC for the travel agency that issues the ticket. * Encoding: ASCII * minLength: 1 character * maxLength: 8 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.travel_agency_code` */
	code?: string;
	/** The name of the travel agency. * Encoding: ASCII * minLength: 1 character * maxLength: 25 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.travel_agency_name` */
	name?: string;
};

export type AdyenCheckoutTwintDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** The type of flow to initiate. */
	subtype?: string;
	/** The payment method type. */
	type?: 'twint';
};

export type AdyenCheckoutUpiCollectDetailsInput = {
	/** The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper. */
	billingSequenceNumber?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only. */
	shopperNotificationReference?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **upi_collect** */
	type: 'upi_collect';
	/** The virtual payment address for UPI. */
	virtualPaymentAddress?: string;
};

export type AdyenCheckoutUpiIntentDetailsInput = {
	/** TPAP (Third Party Application) Id that is being used to make the UPI payment */
	appId?: string;
	/** The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper. */
	billingSequenceNumber?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only. */
	shopperNotificationReference?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **upi_intent** */
	type: 'upi_intent';
};

export type AdyenCheckoutUpiQrDetailsInput = {
	/** The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper. */
	billingSequenceNumber?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used for recurring payment only. */
	shopperNotificationReference?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **upi_qr** */
	type: 'upi_qr';
};

export type AdyenCheckoutVippsDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	telephoneNumber: string;
	/** **vipps** */
	type?: 'vipps';
};

export type AdyenCheckoutVisaCheckoutDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: 'credit' | 'debit' | 'prepaid';
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **visacheckout** */
	type?: 'visacheckout';
	/** The Visa Click to Pay Call ID value. When your shopper selects a payment and/or a shipping address from Visa Click to Pay, you will receive a Visa Click to Pay Call ID. */
	visaCheckoutCallId: string;
};

export type AdyenCheckoutWeChatPayDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** **wechatpay** */
	type?: 'wechatpay' | 'wechatpay_pos';
};

export type AdyenCheckoutWeChatPayMiniProgramDetailsInput = {
	appId?: string;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	openid?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **wechatpayMiniProgram** */
	type?: 'wechatpayMiniProgram';
};

export type AdyenCheckoutZipDetailsInput = {
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string;
	/** Set this to **true** if the shopper would like to pick up and collect their order, instead of having the goods delivered to them. */
	clickAndCollect?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string;
	/** **zip** */
	type?: 'zip' | 'zip_pos';
};

export type AdyenManagementAccelInfoInput = {
	/** The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. Allowed values: - **pos** for in-person payments. - **billpay** for subscription payments, both the initial… */
	processingType?: 'billpay' | 'ecom' | 'pos';
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementAccelUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementAdditionalCommissionInput = {
	/** Unique identifier of the balance account to which the additional commission is booked. */
	balanceAccountId?: string;
	/** A fixed commission fee, in minor units. */
	fixedAmount?: number;
	/** A variable commission fee, in basis points. */
	variablePercentage?: number;
};

export type AdyenManagementAdditionalSettingsInput = {
	/** Object containing list of event codes for which the notification will be sent. */
	includeEventCodes?: Array<string>;
	/** Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled. For example, `includeCaptureDelayHours`: **true** means the standard… */
	properties?: { [key: string]: boolean };
};

export type AdyenManagementAddressInput = {
	/** The name of the city. */
	city?: string;
	/** The name of the company. */
	companyName?: string;
	/** The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	country?: string;
	/** The postal code. */
	postalCode?: string;
	/** The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. Applicable for the following countries: - Australia - Brazil - Canada - India - Mexico - New Zealand - United States */
	stateOrProvince?: string;
	/** The name of the street, and the house or building number. */
	streetAddress?: string;
	/** Additional address details, if any. */
	streetAddress2?: string;
};

export type AdyenManagementAffirmInfoInput = {
	/** Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made. */
	pricePlan?: string;
	/** Merchant support email used to manage disputes. */
	supportEmail: string;
};

export type AdyenManagementAffirmUpdateInfoInput = {
	/** Selected Affirm financing package. Choose from **core**, **standard**, or **signature**. Defaults to **core** if no selection made. */
	pricePlan?: string;
};

export type AdyenManagementAfterpayTouchInfoInput = {
	/** Support Email */
	supportEmail?: string;
	/** Support Url */
	supportUrl: string;
};

export type AdyenManagementAlipayPlusInfoInput = {
	/** The name of the company branch. Required for TrueMoney. */
	branchName?: string;
	/** The name of your mobile app. Required for TrueMoney. */
	merchantMobileAppName?: string;
	/** The description of the product or service. Required for TrueMoney. */
	productServiceDescription?: string;
	/** The currency used for settlement. Defaults to USD. */
	settlementCurrencyCode?: string;
};

export type AdyenManagementAmexInfoInput = {
	/** Merchant ID (MID) number. Format: 10 numeric characters. You must provide this field when you request `gatewayContract` or `paymentDesignatorContract` service levels. */
	midNumber?: string;
	/** Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. This is only applicable for `gatewayContract` and `paymentDesignatorContract` service levels. The default value is **false**. */
	reuseMidNumber?: boolean;
	/** Specifies the service level (settlement type) of this payment method. Possible values: * **noContract**: Adyen holds the contract with American Express. * **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly. *… */
	serviceLevel: 'noContract' | 'gatewayContract' | 'paymentDesignatorContract';
};

export type AdyenManagementAmountInput = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount. */
	currency: string;
	/** The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units). */
	value: number;
};

export type AdyenManagementAncvInfoInput = {
	/** ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment. Example: 10000008. */
	shopId: string;
};

export type AdyenManagementApplePayInfoInput = {
	/** The list of merchant domains. Maximum: 99 domains per request. For more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live). */
	domains: Array<string>;
};

export type AdyenManagementBcmcInfoInput = {
	/** Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled. */
	enableBcmcMobile?: boolean;
};

export type AdyenManagementBcmcUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementBoncardInfoInput = {
	/** The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters. Example: 5Z6G8PV9. */
	terminalId: string;
};

export type AdyenManagementBoncardUpdateInfoInput = {
	/** The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters. Example: 5Z6G8PV9. */
	terminalId?: string;
};

export type AdyenManagementCampaignStatusTransitionInput = 'activate' | 'end';

export type AdyenManagementCardholderReceiptInput = {
	/** The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** >… */
	headerForAuthorizedReceipt?: string;
};

export type AdyenManagementCarnetInfoInput = {
	/** Indicates whether to add the MCC acronym to the merchant name for Prosa acquirer in Mexico. When set to **true**, the MCC acronym is automatically appended to the merchant name. Default: **false**. */
	addMccAcronym?: boolean;
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementCartesBancairesInfoInput = {
	/** Cartes Bancaires SIRET. Format: 14 digits. */
	siret: string;
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementCartesBancairesUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementCashAppUpdateInfoInput = {
	/** The URL of the logo image shown in Cash App checkout next to payments. */
	logoUrl?: string;
	/** The merchant display name shown in Cash App checkout. */
	merchantName?: string;
};

export type AdyenManagementClearpayInfoInput = {
	/** Support Url */
	supportUrl: string;
};

export type AdyenManagementCommissionInput = {
	/** A fixed commission fee, in minor units. */
	fixedAmount?: number;
	/** A variable commission fee, in basis points. */
	variablePercentage?: number;
};

export type AdyenManagementConfigurationInput = {
	/** Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). */
	brand: string;
	/** Set to **true** to apply surcharges only to commercial/business cards. */
	commercial?: boolean;
	/** The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region. */
	country?: Array<string>;
	/** Currency and percentage or amount of the surcharge. */
	currencies: Array<AdyenManagementCurrencyInput>;
	/** Funding source. Possible values: * **Credit** * **Debit** */
	sources?: Array<string>;
};

export type AdyenManagementConnectivityInput = {
	/** Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity. Possible values: * **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the… */
	simcardStatus?: 'ACTIVATED' | 'INVENTORY';
	/** The list of local and public URLs to send notifications to when using local integrations. */
	terminalIPAddressURL?: AdyenManagementEventUrlInput;
};

export type AdyenManagementContactInput = {
	/** The individual's email address. */
	email?: string;
	/** The individual's first name. */
	firstName?: string;
	/** The infix in the individual's name, if any. */
	infix?: string;
	/** The individual's last name. */
	lastName?: string;
	/** The individual's phone number, specified as 10-14 digits with an optional `+` prefix. */
	phoneNumber?: string;
};

export type AdyenManagementCurrencyInput = {
	/** Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	amount?: number;
	/** Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**. */
	currencyCode: string;
	/** The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	maxAmount?: number;
	/** Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**. */
	percentage?: number;
};

export type AdyenManagementCustomNotificationInput = {
	/** The amount of the payment that the notification is about. Set the value in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	amount?: AdyenManagementAmountInput;
	/** The event that caused the notification to be sent.Currently supported values: * **AUTHORISATION** * **CANCELLATION** * **REFUND** * **CAPTURE** * **REPORT_AVAILABLE** * **CHARGEBACK** * **REQUEST_FOR_INFORMATION** * **NOTIFICATION_OF_CHARGEBACK** * **NOTIFICATIONTEST** * **ORDER_OPENED** *… */
	eventCode?: string;
	/** The time of the event. Format: [ISO 8601](http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDThh:mm:ssTZD. */
	eventDate?: string;
	/** Your reference for the custom test notification. */
	merchantReference?: string;
	/** The payment method for the payment that the notification is about. Possible values: * **amex** * **visa** * **mc** * **maestro** * **bcmc** * **paypal** * **sms** * **bankTransfer_NL** * **bankTransfer_DE** * **bankTransfer_BE** * **ideal** * **elv** * **sepadirectdebit** */
	paymentMethod?: string;
	/** A description of what caused the notification. */
	reason?: string;
	/** The outcome of the event which the notification is about. Set to either **true** or **false**. */
	success?: boolean;
};

export type AdyenManagementDccInput = {
	/** Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations). */
	enableDcc?: boolean;
};

export type AdyenManagementDinersInfoInput = {
	/** MID (Merchant ID) number. Required for merchants operating in Japan. Format: 14 numeric characters. */
	midNumber?: string;
	/** Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method. The default value is **false**. For merchants operating in Japan, this field is required and must be set to **true**. */
	reuseMidNumber: boolean;
	/** Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values: * **noContract**: Adyen holds the contract with JCB. * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your… */
	serviceLevel?: 'noContract' | 'gatewayContract';
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementDisplayTextFieldInput =
	| 'causeName'
	| 'nonprofitName';

export type AdyenManagementDonationAmountInput = {
	/** The donation amounts in minor units. The list must contain at least one amount and no more than three amounts. */
	amounts: Array<number>;
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes). */
	currencyCode: string;
};

export type AdyenManagementDonationAmountUpdateInput = {
	/** The donation amounts in minor units. The list must contain at least one amount and no more than three amounts. */
	amounts?: Array<number>;
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes). */
	currencyCode?: string;
};

export type AdyenManagementDonationFlowInput = 'oneStep' | 'twoStep';

export type AdyenManagementDonationTypeInput =
	| 'roundup'
	| 'fixedAmounts'
	| 'fixedAmountsRoundup';

export type AdyenManagementEbtInfoInput = {
	/** Food and Nutrition Administration (FNA) number for EBT. */
	fnaNumber: string;
};

export type AdyenManagementEbtUpdateInfoInput = {
	/** Food and Nutrition Administration (FNA) number for EBT. */
	fnaNumber: string;
};

export type AdyenManagementEventUrlInput = {
	/** One or more local URLs to send event notifications to when using Terminal API. */
	eventLocalUrls?: Array<AdyenManagementUrlInput>;
	/** One or more public URLs to send event notifications to when using Terminal API. */
	eventPublicUrls?: Array<AdyenManagementUrlInput>;
};

export type AdyenManagementFileInput = {
	/** The certificate content converted to a Base64-encoded string. */
	data: string;
	/** The name of the certificate. Must be unique across Wi-Fi profiles. */
	name: string;
};

export type AdyenManagementForceRebootDetailsInput = {
	/** The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s). */
	type?: 'ForceReboot';
};

export type AdyenManagementGenericPmWithTdiInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementGenericPmWithTdiUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementGivexInfoInput = {
	/** The three-character ISO currency code, such as **EUR**. */
	currencyCode: string;
	/** The password provided by the acquirer. */
	password: string;
	/** The sales channel used for the payment. */
	paymentFlow: 'Ecommerce' | 'POS';
	/** The username provided by the acquirer. */
	username: string;
};

export type AdyenManagementGooglePayInfoInput = {
	/** Google Pay [Merchant ID](https://support.google.com/paymentscenter/answer/7163092?hl=en). Character length and limitations: 16 alphanumeric characters or 20 numeric characters. */
	merchantId: string;
	/** Indicates whether the Google Pay Merchant ID is used for several merchant accounts. Default value: **false**. */
	reuseMerchantId?: boolean;
};

export type AdyenManagementGratuityInput = {
	/** Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown. */
	allowCustomAmount?: boolean;
	/** The currency that the tipping settings apply to. */
	currency?: string;
	/** Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip. The options can be a mix of: - A percentage of the transaction amount. Example: **5%** - A tip amount in [minor… */
	predefinedTipEntries?: Array<string>;
	/** Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**). */
	usePredefinedTipEntries?: boolean;
};

export type AdyenManagementHardwareInput = {
	/** The brightness of the display when the terminal is being used, expressed as a percentage. */
	displayMaximumBackLight?: number;
	/** The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23. */
	resetTotalsHour?: number;
	/** The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23. */
	restartHour?: number;
};

export type AdyenManagementHomeScreenSettingsInput = {
	/** Hide/show the navigation bar. */
	hideNavigationBar?: boolean;
	/** Show/hide the payments menu. */
	showPaymentsMenu?: boolean;
	/** Show/hide the settings menu. */
	showSettingsMenu?: boolean;
};

export type AdyenManagementInPersonDonationSettingsInput = {
	/** The default amount for donations. */
	defaultAmount?: AdyenManagementDonationAmountInput;
	/** The text shown on the payment terminal, either the name or the cause of the nonprofit organization. */
	displayTextField: AdyenManagementDisplayTextFieldInput;
	/** The interaction flow for in-person donations. Possible values: - **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. - **twoStep**: The shopper presents their payment method twice: after the payment and after the donation. */
	donationFlow: AdyenManagementDonationFlowInput;
	/** The type of donation to collect from the shopper. Possible values: - **roundup**: Round up the transaction amount. - **fixedAmounts**: Choose a fixed amount. - **fixedAmountsRoundup**: Round up, or choose a fixed amount. */
	donationType?: AdyenManagementDonationTypeInput;
	/** The merchant accounts for this sales channel that are associated with the donation campaign. */
	merchantAccounts?: Array<string>;
	/** Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000. */
	presentCardTimeoutMs?: number;
	/** The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000. */
	promptTimeoutMs?: number;
	/** The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign. */
	storeIds?: Array<string>;
};

export type AdyenManagementInPersonDonationSettingsUpdateInput = {
	/** The default amount for donations. */
	defaultAmount?: AdyenManagementDonationAmountUpdateInput | null;
	/** The text shown on the payment terminal, either the name or the cause of the nonprofit organization. */
	displayTextField?: AdyenManagementDisplayTextFieldInput;
	/** The interaction flow for in-person donations. Possible values: - **oneStep**: The shopper presents their payment method for the payment and the donation in one go, after the donation. - **twoStep**: The shopper presents their payment method twice: after the payment and after the donation. */
	donationFlow?: AdyenManagementDonationFlowInput;
	/** The type of donation to collect from the shopper. Possible values: - **roundup**: Round up the transaction amount. - **fixedAmounts**: Choose a fixed amount. - **fixedAmountsRoundup**: Round up, or choose a fixed amount. */
	donationType?: AdyenManagementDonationTypeInput | null;
	/** The merchant accounts for this sales channel that are associated with the donation campaign. */
	merchantAccounts?: Array<string> | null;
	/** Required if `donationFlow` is set to **twoStep**. The time, in milliseconds, that the terminal waits for the shopper to present their card. Defaults to **10000** (10 seconds). Range: 5000 to 15000. */
	presentCardTimeoutMs?: number | null;
	/** The time, in milliseconds, that the terminal waits for the shopper to make a selection on the donation screen. Defaults to **10000** (10 seconds). Range: 5000 to 15000. */
	promptTimeoutMs?: number | null;
	/** The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign. */
	storeIds?: Array<string> | null;
};

export type AdyenManagementInstallAndroidAppDetailsInput = {
	/** The unique identifier of the app to be installed. */
	appId?: string;
	/** Type of terminal action: Install an Android app. */
	type?: 'InstallAndroidApp';
};

export type AdyenManagementInstallAndroidCertificateDetailsInput = {
	/** The unique identifier of the certificate to be installed. */
	certificateId?: string;
	/** Type of terminal action: Install an Android certificate. */
	type?: 'InstallAndroidCertificate';
};

export type AdyenManagementJCBInfoInput = {
	/** MID (Merchant ID) number. Required for merchants operating in Japan or merchants operating in Canada, Australia and New Zealand when requesting `gatewayContract` or `paymentDesignatorContract` service levels.Format: 14 numeric characters for Japan, 10 numeric characters for Canada, Australia and… */
	midNumber?: string;
	/** Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. The default value is **false**.For merchants operating in Japan, this field is required and must be set to **true**. */
	reuseMidNumber?: boolean;
	/** Specifies the service level (settlement type) of this payment method. Required for merchants operating in Japan. Possible values: * **noContract**: Adyen holds the contract with JCB for merchants operating in Japan or American Express for merchants operating in Canada, Australia and New Zealand.… */
	serviceLevel?: 'noContract' | 'gatewayContract' | 'paymentDesignatorContract';
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementJapaneseLocalizedAddressInput = {
	/** The address fields in the specified character set. */
	fields: AdyenManagementJapaneseLocalizedAddressFieldsInput;
	/** The character set of the localized address. Possible values: **ja-Hani**, **ja-Kana**. */
	script: 'ja-Kana' | 'ja-Hani';
};

export type AdyenManagementJapaneseLocalizedAddressFieldsInput = {
	/** The building name, floor, and room number (建物名・階・部屋番号). */
	building?: string;
	/** The city (市区町村). Required for both `ja-Hani` and `ja-Kana` addresses. */
	city: string;
	/** The town or locality (町域 / 町名). */
	district?: string;
	/** The street address including chōme, block/lot, and house number (丁目・番地・号等). Required for both `ja-Hani` and `ja-Kana` addresses. */
	line1: string;
	/** The postal code (郵便番号). Required for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. Otherwise, the value in `address.postalCode` is used. */
	postalCode?: string;
	/** The prefecture, state, or province (都道府県). Required for both `ja-Hani` and `ja-Kana` addresses. */
	prefecture: string;
};

export type AdyenManagementKeyInput = {
	/** The unique identifier of the shared key. */
	identifier?: string;
	/** The secure passphrase to protect the shared key. Must consist of: * At least 12 characters. * At least 1 uppercase letter: `[A-Z]`. * At least 1 lowercase letter: `[a-z]`. * At least 1 digit: `[0-9]`. * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`,… */
	passphrase?: string;
	/** The version number of the shared key. */
	version?: number;
};

export type AdyenManagementKioskModeSettingsInput = {
	/** List of package names for apps allowed to run in kiosk mode. */
	allowedAppsInKioskMode?: Array<string>;
	/** The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`. */
	kioskAppOnStartup?: string;
};

export type AdyenManagementKlarnaInfoInput = {
	/** Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). Default value: **false**. */
	autoCapture?: boolean;
	/** The email address for disputes. */
	disputeEmail: string;
	/** The region of operation. For example, **NA**, **EU**, **CH**, **AU**. */
	region: 'NA' | 'EU' | 'CH' | 'AU';
	/** The email address of merchant support. */
	supportEmail: string;
};

export type AdyenManagementLinksInput = {
	/** Link to the resource itself. */
	self: AdyenManagementLinksElementInput;
};

export type AdyenManagementLinksElementInput = {
	href?: string;
};

export type AdyenManagementLocalShopperStatementInput = {
	/** The character set of the local shopper statement. Possible values: **ja-Hani**, **ja-Kana**. */
	script: string;
	/** The localized shopper statement in the specified character set. * For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols. * For `ja-Kana` the allowed characters are: * `Half-width katakana` * Letters: `a-z`, `A-Z` * Numbers: `0-9` * Symbols: `!`, `"`,… */
	value: string;
};

export type AdyenManagementLocalStoreNameInput = {
	/** The character set of the localized store name. Possible values: **ja-Hani**, **ja-Kana**. */
	script: string;
	/** The text of the localized store name in the specified character set. * For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols. * For `ja-Kana` the allowed characters are: * Half-width katakana * Letters: `a-z`, `A-Z` * Numbers: `0-9` * Symbols:… */
	value: string;
};

export type AdyenManagementLocalizationInput = {
	/** Language of the terminal. */
	language?: string;
	/** Secondary language of the terminal. */
	secondaryLanguage?: string;
	/** The time zone of the terminal. */
	timezone?: string;
};

export type AdyenManagementLocalizedInformationInput = {
	/** An array of local shopper statements. Card schemes use this in the bank statement. For Japan local shopper statements in both ja-Hani and ja-Kana are required. */
	localShopperStatement: Array<AdyenManagementLocalShopperStatementInput>;
	/** An array of localized store names. Used for payment method onboarding in Japan. Possible scripts: **ja-Hani**, **ja-Kana**. */
	localStoreName?: Array<AdyenManagementLocalStoreNameInput>;
	/** An array of localized addresses. Used for payment method onboarding in Japan. The `script` of each address selects which fields it carries, so each locale sends the fields its addresses have. For Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required. */
	localizedAddress?: Array<AdyenManagementJapaneseLocalizedAddressInput>;
};

export type AdyenManagementMealVoucherFRInfoInput = {
	/** Meal Voucher conecsId. Format: digits only */
	conecsId: string;
	/** Meal Voucher siret. Format: 14 digits. */
	siret: string;
	/** The list of additional payment methods. Allowed values: **mealVoucher_FR_endenred**, **mealVoucher_FR_groupeup**, **mealVoucher_FR_natixis**, **mealVoucher_FR_sodexo**. */
	subTypes: Array<string>;
};

export type AdyenManagementMinorUnitsMonetaryValueInput = {
	/** The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	amount?: number;
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). */
	currencyCode?: string;
};

export type AdyenManagementMotoInput = {
	/** Enable MOTO transactions. */
	enableMoto?: boolean;
	/** The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless… */
	maxAmount?: number;
};

export type AdyenManagementNameInput = {
	/** The first name. */
	firstName: string;
	/** The last name. */
	lastName: string;
};

export type AdyenManagementName2Input = {
	/** The first name. */
	firstName?: string;
	/** The last name. */
	lastName?: string;
};

export type AdyenManagementNexoInput = {
	/** The list of local and public URLs to send display notifications to when using Terminal API. */
	displayUrls?: AdyenManagementNotificationUrlInput;
	/** The key you share with Adyen to secure local communications when using Terminal API. */
	encryptionKey?: AdyenManagementKeyInput;
	/** The list of local and public URLs to send event notifications to when using Terminal API. */
	eventUrls?: AdyenManagementEventUrlInput;
	/** One or more URLs to send event messages to when using Terminal API. */
	nexoEventUrls?: Array<string>;
	/** Configures sending event notifications by pressing a button on a terminal, for example used for pay-at-table. */
	notification?: AdyenManagementNotificationInput;
};

export type AdyenManagementNotificationInput = {
	/** The type of event notification sent when you select the notification button. */
	category?: 'SaleWakeUp' | 'KeyPressed' | '';
	/** The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table. */
	details?: string;
	/** Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen. */
	enabled?: boolean;
	/** Shows or hides the event notification button on the screen of terminal models that have a keypad. */
	showButton?: boolean;
	/** The name of the notification button on the terminal screen. */
	title?: string;
};

export type AdyenManagementNotificationUrlInput = {
	/** One or more local URLs to send notifications to when using Terminal API. */
	localUrls?: Array<AdyenManagementUrlInput>;
	/** One or more public URLs to send notifications to when using Terminal API. */
	publicUrls?: Array<AdyenManagementUrlInput>;
};

export type AdyenManagementNyceInfoInput = {
	/** The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. Allowed values: - **pos** for in-person payments. - **billpay** for subscription payments, both the initial… */
	processingType?: 'billpay' | 'ecom' | 'pos';
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementNyceUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementOfflineProcessingInput = {
	/** The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	chipFloorLimit?: number;
};

export type AdyenManagementOnlineDonationSettingsInput = {
	/** The default amount for donations. */
	defaultAmount?: AdyenManagementDonationAmountInput;
	/** The type of donation to collect from the shopper. Possible values: - **roundup**: Round up the transaction amount. - **fixedAmounts**: Choose a fixed amount. - **fixedAmountsRoundup**: Round up, or choose a fixed amount. */
	donationType?: AdyenManagementDonationTypeInput;
	/** The merchant accounts for this sales channel that are associated with the donation campaign. */
	merchantAccounts?: Array<string>;
	/** The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign. */
	storeIds?: Array<string>;
};

export type AdyenManagementOnlineDonationSettingsUpdateInput = {
	/** The default amount for donations. */
	defaultAmount?: AdyenManagementDonationAmountUpdateInput | null;
	/** The type of donation to collect from the shopper. Possible values: - **roundup**: Round up the transaction amount. - **fixedAmounts**: Choose a fixed amount. - **fixedAmountsRoundup**: Round up, or choose a fixed amount. */
	donationType?: AdyenManagementDonationTypeInput | null;
	/** The merchant accounts for this sales channel that are associated with the donation campaign. */
	merchantAccounts?: Array<string> | null;
	/** The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign. */
	storeIds?: Array<string> | null;
};

export type AdyenManagementOpiInput = {
	/** Indicates if Pay at table is enabled. */
	enablePayAtTable?: boolean;
	/** The store number to use for Pay at Table. */
	payAtTableStoreNumber?: string;
	/** The URL and port number used for Pay at Table communication. */
	payAtTableURL?: string;
};

export type AdyenManagementOrderItemInput = {
	/** The unique identifier of the product. */
	id?: string;
	/** The number of installments for the specified product `id`. */
	installments?: number;
	/** The name of the product. */
	name?: string;
	/** The number of items with the specified product `id` included in the order. */
	quantity?: number;
};

export type AdyenManagementPasscodesInput = {
	/** The passcode for the Admin menu and the Settings menu. */
	adminMenuPin?: string;
	/** The passcode for referenced and unreferenced refunds on standalone terminals. */
	refundPin?: string;
	/** The passcode to unlock the terminal screen after a timeout. */
	screenLockPin?: string;
	/** The passcode for the Transactions menu. */
	txMenuPin?: string;
};

export type AdyenManagementPayAtTableInput = {
	/** Allowed authentication methods: Magswipe, Manual Entry. */
	authenticationMethod?: 'MAGSWIPE' | 'MKE';
	/** Enable Pay at table. */
	enablePayAtTable?: boolean;
	/** Sets the allowed payment instrument for Pay at table transactions. Can be: **cash** or **card**. If not set, the terminal presents both options. */
	paymentInstrument?: 'Cash' | 'Card' | null;
};

export type AdyenManagementPayByBankPlaidInfoInput = {
	/** Merchant logo (max. size 150kB). Format: Base64-encoded string. */
	logo?: string;
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementPayByBankPlaidUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementPayMeInfoInput = {
	/** Merchant display name */
	displayName: string;
	/** Merchant logo. Format: Base64-encoded string. */
	logo: string;
	/** The email address of merchant support. */
	supportEmail: string;
};

export type AdyenManagementPayPalInfoInput = {
	/** Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**. */
	directCapture?: boolean;
	/** PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters. */
	payerId: string;
	/** Your business email address. */
	subject: string;
};

export type AdyenManagementPayToInfoInput = {
	/** Merchant name displayed to the shopper in the Agreements */
	merchantName: string;
	/** Represents the purpose of the Agreements created, it relates to the business type **Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other */
	payToPurpose: string;
};

export type AdyenManagementPaymentInput = {
	/** The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format. Contact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to… */
	contactlessCurrency?: string;
	/** Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217). */
	hideMinorUnitsInCurrencies?: Array<string>;
};

export type AdyenManagementPixInfoInput = {
	/** Indicates whether to set up Pix Recurring (Pix Automático) instead of standard Pix. The default value is **false**. */
	allowRecurring?: boolean;
	/** Indicates whether to set up Pix Pay by Bank instead of standard Pix. The default value is **false**. */
	allowPayByBank?: boolean;
};

export type AdyenManagementProfileInput = {
	/** The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**. */
	authType: string;
	/** Indicates whether to automatically select the best authentication method available. Does not work on older terminal models. */
	autoWifi?: boolean;
	/** Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations. */
	bssType: string;
	/** The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection. */
	channel?: number;
	/** Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first. */
	defaultProfile?: boolean;
	/** Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above. */
	domainSuffix?: string;
	/** For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast** */
	eap?: string;
	/** For `authType` **wpa-eap** or **wpa2-eap**. The root certificate from the CA that signed the certificate of the RADIUS server that is part of your wireless network. */
	eapCaCert?: AdyenManagementFileInput;
	/** For `eap` **tls**. The certificate chain for the terminals. All terminals in the same network will use the same EAP client certificate. */
	eapClientCert?: AdyenManagementFileInput;
	/** For `eap` **tls**. The RSA private key for the client. Include the lines BEGIN RSA PRIVATE KEY and END RSA PRIVATE KEY. */
	eapClientKey?: AdyenManagementFileInput;
	/** For `eap` **tls**. The password of the RSA key file, if that file is password-protected. */
	eapClientPwd?: string;
	/** For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server. */
	eapIdentity?: string;
	/** For `eap` **tls**. The EAP intermediate certificate. */
	eapIntermediateCert?: AdyenManagementFileInput;
	/** For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server. */
	eapPwd?: string;
	/** Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network. */
	hiddenSsid?: boolean;
	/** Your name for the Wi-Fi profile. */
	name?: string;
	/** For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network. */
	psk?: string;
	/** The name of the wireless network. */
	ssid: string;
	/** The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip** */
	wsec: string;
};

export type AdyenManagementPulseInfoInput = {
	/** The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. Allowed values: - **pos** for in-person payments. - **billpay** for subscription payments, both the initial… */
	processingType?: 'billpay' | 'ecom' | 'pos';
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementPulseUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementReceiptOptionsInput = {
	/** The text of the first header line to be shown on the receipt. */
	headerLine1?: string;
	/** The text of the second header line to be shown on the receipt. */
	headerLine2?: string;
	/** The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px. */
	logo?: string;
	/** Indicates whether a screen appears asking if you want to print the shopper receipt. */
	promptBeforePrinting?: boolean;
	/** Data to print on the receipt as a QR code. This can include static text and the following variables: - `${merchantreference}`: the merchant reference of the transaction. - `${pspreference}`: the PSP reference of the transaction. For example,… */
	qrCodeData?: string;
};

export type AdyenManagementReceiptPrintingInput = {
	/** Print a merchant receipt when the payment is approved. */
	merchantApproved?: boolean;
	/** Print a merchant receipt when the transaction is cancelled. */
	merchantCancelled?: boolean;
	/** Print a merchant receipt when capturing the payment is approved. */
	merchantCaptureApproved?: boolean;
	/** Print a merchant receipt when capturing the payment is refused. */
	merchantCaptureRefused?: boolean;
	/** Print a merchant receipt when the refund is approved. */
	merchantRefundApproved?: boolean;
	/** Print a merchant receipt when the refund is refused. */
	merchantRefundRefused?: boolean;
	/** Print a merchant receipt when the payment is refused. */
	merchantRefused?: boolean;
	/** Print a merchant receipt when a previous transaction is voided. */
	merchantVoid?: boolean;
	/** Print a shopper receipt when the payment is approved. */
	shopperApproved?: boolean;
	/** Print a shopper receipt when the transaction is cancelled. */
	shopperCancelled?: boolean;
	/** Print a shopper receipt when capturing the payment is approved. */
	shopperCaptureApproved?: boolean;
	/** Print a shopper receipt when capturing the payment is refused. */
	shopperCaptureRefused?: boolean;
	/** Print a shopper receipt when the refund is approved. */
	shopperRefundApproved?: boolean;
	/** Print a shopper receipt when the refund is refused. */
	shopperRefundRefused?: boolean;
	/** Print a shopper receipt when the payment is refused. */
	shopperRefused?: boolean;
	/** Print a shopper receipt when a previous transaction is voided. */
	shopperVoid?: boolean;
};

export type AdyenManagementReferencedInput = {
	/** Indicates whether referenced refunds are enabled on the standalone terminal. */
	enableStandaloneRefunds?: boolean;
};

export type AdyenManagementRefundsInput = {
	/** Settings for referenced refunds. */
	referenced?: AdyenManagementReferencedInput;
	/** Settings for unreferenced refunds. */
	unreferenced?: AdyenManagementUnreferencedInput;
};

export type AdyenManagementReleaseUpdateDetailsInput = {
	/** Type of terminal action: Update Release. */
	type?: 'ReleaseUpdate';
	/** Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time. */
	updateAtFirstMaintenanceCall?: boolean;
};

export type AdyenManagementSepaDirectDebitInfoInput = {
	/** Creditor id */
	creditorId?: string;
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementSepaDirectDebitUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementSettingsInput = {
	/** The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz. */
	band?: string;
	/** Indicates whether roaming is enabled on the terminals. */
	roaming?: boolean;
	/** The connection time-out in seconds. Minimum value: 0. */
	timeout?: number;
};

export type AdyenManagementSignatureInput = {
	/** If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**). */
	askSignatureOnScreen?: boolean;
	/** Name that identifies the terminal. */
	deviceName?: string;
	/** Slogan shown on the start screen of the device. */
	deviceSlogan?: string;
	/** Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional. */
	skipSignature?: boolean;
};

export type AdyenManagementSodexoInfoInput = {
	/** Sodexo merchantContactPhone */
	merchantContactPhone: string;
};

export type AdyenManagementSofortInfoInput = {
	/** Sofort currency code. For example, **EUR**. */
	currencyCode: string;
	/** Sofort logo. Format: Base64-encoded string. */
	logo: string;
};

export type AdyenManagementSplitConfigurationLogicInput = {
	/** Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	acquiringFees?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
	/** Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. */
	additionalCommission?: AdyenManagementAdditionalCommissionInput;
	/** Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	adyenCommission?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
	/** Deducts the fees due to Adyen (markup or commission) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	adyenFees?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
	/** Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	adyenMarkup?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
	/** Specifies how and from which balance account(s) to deduct the chargeback amount. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**. */
	chargeback?:
		| 'deductFromLiableAccount'
		| 'deductFromOneBalanceAccount'
		| 'deductAccordingToSplitRatio';
	/** Deducts the chargeback costs from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount** */
	chargebackCostAllocation?:
		| 'deductFromLiableAccount'
		| 'deductFromOneBalanceAccount';
	/** Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account. */
	commission: AdyenManagementCommissionInput;
	/** Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC). > This field is in pilot phase, and not yet available for all platforms. */
	dcc?: AdyenManagementSplitDccInput;
	/** Deducts the interchange fee from specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	interchange?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
	/** Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying… */
	paymentFee?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
	/** Specifies how and from which balance account(s) to deduct the refund amount. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio** */
	refund?:
		| 'deductFromLiableAccount'
		| 'deductFromOneBalanceAccount'
		| 'deductAccordingToSplitRatio';
	/** Deducts the refund costs from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount** */
	refundCostAllocation?:
		| 'deductFromLiableAccount'
		| 'deductFromOneBalanceAccount';
	/** Books the amount left over after currency conversion to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount**. */
	remainder?: 'addToLiableAccount' | 'addToOneBalanceAccount';
	/** Deducts the scheme fee from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	schemeFee?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
	/** Books the surcharge amount to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount** */
	surcharge?: 'addToLiableAccount' | 'addToOneBalanceAccount';
	/** Books the tips (gratuity) to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount**. */
	tip?: 'addToLiableAccount' | 'addToOneBalanceAccount';
};

export type AdyenManagementSplitConfigurationRuleInput = {
	/** The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction. Possible values: * **domestic**: The card issuer and the store where the… */
	cardRegion?:
		| 'international'
		| 'intraEEA'
		| 'intraRegional'
		| 'interRegional'
		| 'domestic'
		| 'ANY';
	/** The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards. * **ANY** (default): The split logic applies to all cards, regardless of its usage type. * **commercial**: The split logic applies to commercial cards only. *… */
	cardUsageType?: 'commercial' | 'consumer' | 'ANY';
	/** The currency condition that defines whether the split logic applies. Its value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217). */
	currency: string;
	/** The funding source of the payment method. Possible values: * **credit** * **debit** * **prepaid** * **deferred_debit** * **charged** * **ANY** */
	fundingSource:
		| 'charged'
		| 'credit'
		| 'debit'
		| 'deferred_debit'
		| 'prepaid'
		| 'ANY';
	/** The payment method condition that defines whether the split logic applies. Possible values: * [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method. * **ANY**: Apply the split logic for all available… */
	paymentMethod: string;
	/** The sales channel condition that defines whether the split logic applies. Possible values: * **Ecommerce**: Online transactions where the cardholder is present. * **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). *… */
	shopperInteraction: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS' | 'ANY';
	/** Contains the split logic that is applied if the rule conditions are met. */
	splitLogic: AdyenManagementSplitConfigurationLogicInput;
};

export type AdyenManagementSplitDccInput = {
	accountHolderPercentage?: number;
};

export type AdyenManagementStandaloneInput = {
	/** The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code. */
	currencyCode?: string;
	/** Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal. */
	enableGratuities?: boolean;
	/** Enable standalone mode. */
	enableStandalone?: boolean;
	/** The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation. This property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the… */
	merchantReference?: string;
};

export type AdyenManagementStarInfoInput = {
	/** The type of transactions processed over this payment method. The recommended usage is to not specify a processing type. We then set up the payment method to process all transaction types. Allowed values: - **pos** for in-person payments. - **billpay** for subscription payments, both the initial… */
	processingType?: 'billpay' | 'ecom' | 'pos';
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementStarUpdateInfoInput = {
	/** Information regarding the transaction description. > You cannot configure the transaction description in the test environment. */
	transactionDescription?: AdyenManagementTransactionDescriptionInfoInput;
};

export type AdyenManagementStoreAndForwardInput = {
	/** The maximum amount that the terminal accepts for a single store-and-forward payment. */
	maxAmount?: Array<AdyenManagementMinorUnitsMonetaryValueInput>;
	/** The maximum number of store-and-forward transactions per terminal that you can process while offline. */
	maxPayments?: number;
	/** The type of card for which the terminal accepts store-and-forward payments. You can specify multiple card types. */
	supportedCardTypes?: AdyenManagementSupportedCardTypesInput;
};

export type AdyenManagementStoreLocationInput = {
	/** The name of the city. */
	city?: string;
	/** The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	country: string;
	/** The street address. */
	line1?: string;
	/** Second address line. */
	line2?: string;
	/** Third address line. */
	line3?: string;
	/** The postal code. */
	postalCode?: string;
	/** The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. Required for the following countries: - Australia - Brazil - Canada - India - Mexico - New Zealand - United States */
	stateOrProvince?: string;
};

export type AdyenManagementStoreSplitConfigurationInput = {
	/** The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split… */
	balanceAccountId?: string;
	/** The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/). */
	splitConfigurationId?: string;
};

export type AdyenManagementSubMerchantDataInput = {
	/** The email associated with the sub-merchant's account. */
	email: string;
	/** A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. * Format: Alphanumeric * Maximum length: 15 characters */
	id: string;
	/** The sub-merchant's 4-digit Merchant Category Code (MCC). * Format: Numeric * Fixed length: 4 digits */
	mcc: string;
	/** The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement. * Format: Alphanumeric * Maximum length: 22 characters */
	name: string;
};

export type AdyenManagementSupportedCardTypesInput = {
	/** Set to **true** to accept credit cards. */
	credit?: boolean;
	/** Set to **true** to accept debit cards. */
	debit?: boolean;
	/** Set to **true** to accept cards that allow deferred debit. */
	deferredDebit?: boolean;
	/** Set to **true** to accept prepaid cards. */
	prepaid?: boolean;
	/** Set to **true** to accept card types for which the terminal can't determine the funding source while offline. */
	unknown?: boolean;
};

export type AdyenManagementSurchargeInput = {
	/** Show the surcharge details on the terminal, so the shopper can confirm. */
	askConfirmation?: boolean;
	/** Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies. */
	configurations?: Array<AdyenManagementConfigurationInput>;
	/** Show the maximum surcharge rate to the shopper on the present card screen before they tap. */
	disclosureOnPresentCard?: boolean;
	/** Exclude the tip amount from the surcharge calculation. */
	excludeGratuityFromSurcharge?: boolean;
};

export type AdyenManagementSvsInfoInput = {
	/** The merchant ID (MID) that the acquirer recognizes you by. */
	authorisationMid: string;
	/** The three-character ISO currency code, example **USD** */
	currencyCode: string;
};

export type AdyenManagementSwishInfoInput = {
	/** Swish number. Format: 10 digits without spaces. For example, **1231111111**. */
	swishNumber: string;
};

export type AdyenManagementTapToPayInput = {
	/** The text shown on the screen during the Tap to Pay transaction. */
	merchantDisplayName?: string;
};

export type AdyenManagementTerminalInstructionsInput = {
	/** Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated. */
	adyenAppRestart?: boolean;
};

/** The terminal display mode. Possible values: **dark**, **light**. */
export type AdyenManagementThemeModeInput = 'dark' | 'light';

export type AdyenManagementTicketInfoInput = {
	/** Ticket requestorId */
	requestorId?: string;
};

export type AdyenManagementTimeoutsInput = {
	/** Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode. */
	fromActiveToSleep?: number;
};

export type AdyenManagementTransactionDescriptionInfoInput = {
	/** The text to be shown on the shopper's bank statement. We recommend sending a maximum of 22 characters, otherwise banks might truncate the string. Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**. */
	doingBusinessAsName?: string;
	/** The type of transaction description you want to use: - **fixed**: The transaction description set in this request is used for all payments with this payment method. - **append**: The transaction description set in this request is used as a base for all payments with this payment method. The… */
	type?: 'append' | 'dynamic' | 'fixed';
};

export type AdyenManagementTwintInfoInput = {
	/** Twint logo. Format: Base64-encoded string. */
	logo: string;
};

export type AdyenManagementUninstallAndroidAppDetailsInput = {
	/** The unique identifier of the app to be uninstalled. */
	appId?: string;
	/** Type of terminal action: Uninstall an Android app. */
	type?: 'UninstallAndroidApp';
};

export type AdyenManagementUninstallAndroidCertificateDetailsInput = {
	/** The unique identifier of the certificate to be uninstalled. */
	certificateId?: string;
	/** Type of terminal action: Uninstall an Android certificate. */
	type?: 'UninstallAndroidCertificate';
};

export type AdyenManagementUnreferencedInput = {
	/** Indicates whether unreferenced refunds are enabled on the terminal. > You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund… */
	enableUnreferencedRefunds?: boolean;
};

export type AdyenManagementUpdatableAddressInput = {
	/** The name of the city. */
	city?: string;
	/** The street address. */
	line1?: string;
	/** Second address line. */
	line2?: string;
	/** Third address line. */
	line3?: string;
	/** The postal code. */
	postalCode?: string;
	/** The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. Required for the following countries: - Australia - Brazil - Canada - India - Mexico - New Zealand - United States */
	stateOrProvince?: string;
};

export type AdyenManagementUrlInput = {
	/** Indicates if the message sent to this URL should be encrypted. */
	encrypted?: boolean;
	/** The password for authentication of the notifications. */
	password?: string;
	/** The URL in the format: http(s)://domain.com. */
	url?: string;
	/** The username for authentication of the notifications. */
	username?: string;
};

export type AdyenManagementValuelinkInfoInput = {
	/** Alternate Merchant Number */
	alternateMerchantNumber?: string;
	/** Authorisation Mid */
	authorisationMid: string;
	/** PIN Support. For ecommerce, PIN is required. */
	pinSupport: 'PIN' | 'NO PIN';
	/** Terminal ID */
	terminalId?: string;
};

export type AdyenManagementVippsInfoInput = {
	/** Vipps logo. Format: Base64-encoded string. */
	logo: string;
	/** Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization)) */
	subscriptionCancelUrl?: string;
};

export type AdyenManagementWeChatPayInfoInput = {
	/** The name of the contact person from merchant support. */
	contactPersonName: string;
	/** The email address of merchant support. */
	email: string;
};

export type AdyenManagementWeChatPayPosInfoInput = {
	/** The name of the contact person from merchant support. */
	contactPersonName: string;
	/** The email address of merchant support. */
	email: string;
};

export type AdyenManagementWifiProfilesInput = {
	/** List of remote Wi-Fi profiles. */
	profiles?: Array<AdyenManagementProfileInput>;
	/** General Wi-Fi settings. */
	settings?: AdyenManagementSettingsInput;
};

export type AdyenCheckoutAccountInfo = {
	/** Indicator for the length of time since this shopper account was created in the merchant's environment. Allowed values: * notApplicable * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	accountAgeIndicator?: string | null;
	/** Date when the shopper's account was last changed. */
	accountChangeDate?: string | null;
	/** Indicator for the length of time since the shopper's account was last updated. Allowed values: * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	accountChangeIndicator?: string | null;
	/** Date when the shopper's account was created. */
	accountCreationDate?: string | null;
	/** Indicates the type of account. For example, for a multi-account card product. Allowed values: * notApplicable * credit * debit */
	accountType?: string | null;
	/** Number of attempts the shopper tried to add a card to their account in the last day. */
	addCardAttemptsDay?: number | null;
	/** Date the selected delivery address was first used. */
	deliveryAddressUsageDate?: string | null;
	/** Indicator for the length of time since this delivery address was first used. Allowed values: * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	deliveryAddressUsageIndicator?: string | null;
	/** Shopper's home phone number (including the country code). */
	homePhone?: string | null;
	/** Shopper's mobile phone number (including the country code). */
	mobilePhone?: string | null;
	/** Date when the shopper last changed their password. */
	passwordChangeDate?: string | null;
	/** Indicator when the shopper has changed their password. Allowed values: * notApplicable * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	passwordChangeIndicator?: string | null;
	/** Number of all transactions (successful and abandoned) from this shopper in the past 24 hours. */
	pastTransactionsDay?: number | null;
	/** Number of all transactions (successful and abandoned) from this shopper in the past year. */
	pastTransactionsYear?: number | null;
	/** Date this payment method was added to the shopper's account. */
	paymentAccountAge?: string | null;
	/** Indicator for the length of time since this payment method was added to this shopper's account. Allowed values: * notApplicable * thisTransaction * lessThan30Days * from30To60Days * moreThan60Days */
	paymentAccountIndicator?: string | null;
	/** Number of successful purchases in the last six months. */
	purchasesLast6Months?: number | null;
	/** Whether suspicious activity was recorded on this account. */
	suspiciousActivity?: boolean | null;
	/** Shopper's work phone number (including the country code). */
	workPhone?: string | null;
};

export type AdyenCheckoutAddress = {
	/** The name of the city. Maximum length: 3000 characters. */
	city?: string | null;
	/** The two-character ISO-3166-1 alpha-2 country code. For example, **US**. > If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`. */
	country?: string | null;
	/** The number or name of the house. Maximum length: 3000 characters. */
	houseNumberOrName?: string | null;
	/** A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries. */
	postalCode?: string | null;
	/** The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada. > Required for the US and Canada. */
	stateOrProvince?: string | null;
	/** The name of the street. Maximum length: 3000 characters. > The house number should not be included in this field; it should be separately provided via `houseNumberOrName`. */
	street?: string | null;
};

export type AdyenCheckoutAgency = {
	/** The reference number for the invoice, issued by the agency. * Encoding: ASCII * minLength: 1 character * maxLength: 6 characters * **additionalData key:** `airline.agency_invoice_number` */
	invoiceNumber?: string | null;
	/** The two-letter agency plan identifier. * Encoding: ASCII * minLength: 2 characters * maxLength: 2 characters * **additionalData key:** `airline.agency_plan_name` */
	planName?: string | null;
};

export type AdyenCheckoutAirline = {
	agency?: AdyenCheckoutAgency | null;
	/** The amount charged for boarding the plane, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * Encoding: Numeric * minLength: 1 character * maxLength: 11 characters * **additionalData key:** `airline.boarding_fee` */
	boardingFee?: number | null;
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-digit accounting code (PAX) that identifies the carrier. * Format: IATA 3-digit accounting code (PAX) * Example: KLM = 074 * minLength: 3 characters * maxLength: 3 characters * Must not start with a space or be all spaces. * Must not… */
	code?: string | null;
	/** The [CRS](https://en.wikipedia.org/wiki/Computer_reservation_system) used to make the reservation and purchase the ticket. * Encoding: ASCII * minLength: 4 characters * maxLength: 4 characters * **additionalData key:** `airline.computerized_reservation_system` */
	computerizedReservationSystem?: string | null;
	/** The alphanumeric customer reference number. * Encoding: ASCII * maxLength: 20 characters * If you send more than 20 characters, the customer reference number is truncated * Must not start with a space or be all spaces. * **additionalData key:** `airline.customer_reference_number` */
	customerReferenceNumber?: string | null;
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier. * Encoding: ASCII * Example: KLM = KL * minLength: 2 characters * maxLength: 2 characters * Must not start with a space or be all spaces. * **additionalData key:**… */
	designatorCode?: string | null;
	/** A code that identifies the type of item bought. The description of the code can appear on credit card statements. * Encoding: ASCII * Example: Passenger ticket = 01 * minLength: 2 characters * maxLength: 2 characters * **additionalData key:** `airline.document_type` */
	documentType?: string | null;
	/** The flight departure date. Time is optional. * Format for date only: `yyyy-MM-dd` * Format for date and time: `yyyy-MM-ddTHH:mm` * Use local time of departure airport. * minLength: 10 characters * maxLength: 16 characters * **additionalData key:** `airline.flight_date` */
	flightDate?: string | null;
	legs?: Array<AdyenCheckoutLeg> | null;
	/** The passenger's name, initials, and title. * Format: last name + first name or initials + title * Example: *FLYER / MARY MS* * minLength: 1 character * maxLength: 20 characters * If you send more than 20 characters, the name is truncated * Must not start with a space or be all spaces. * Must not… */
	passengerName?: string | null;
	passengers?: Array<AdyenCheckoutPassenger> | null;
	ticket?: AdyenCheckoutTicket | null;
	travelAgency?: AdyenCheckoutTravelAgency | null;
};

export type AdyenCheckoutAmount = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount. */
	currency?: string | null;
	/** The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units). */
	value?: number | null;
};

export type AdyenCheckoutAmounts = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/). */
	currency?: string | null;
	/** The amounts of the donation (in [minor units](https://docs.adyen.com/development-resources/currency-codes/)). */
	values?: Array<number> | null;
};

export type AdyenCheckoutAppIdentifierInfo = {
	/** The Android package identifier for this app. */
	androidPackageId?: string | null;
	/** The iOS URL scheme for this app. */
	iosScheme?: string | null;
};

export type AdyenCheckoutApplePaySessionResponse = {
	/** Base64 encoded data you need to [complete the Apple Pay merchant validation](https://docs.adyen.com/payment-methods/apple-pay/api-only?tab=adyen-certificate-validation_1#complete-apple-pay-session-validation). */
	data?: string | null;
};

export type AdyenCheckoutApplicationInfo = {
	/** Adyen-developed software, such as libraries and plugins, used to interact with the Adyen API. For example, Magento plugin, Java API library, etc. */
	adyenLibrary?: AdyenCheckoutCommonField | null;
	/** Adyen-developed software to get payment details. For example, Checkout SDK, Secured Fields SDK, etc. */
	adyenPaymentSource?: AdyenCheckoutCommonField | null;
	/** Third-party developed platform used to initiate payment requests. For example, Magento, Zuora, etc. */
	externalPlatform?: AdyenCheckoutExternalPlatform | null;
	/** Merchant developed software, such as cashier application, used to interact with the Adyen API. */
	merchantApplication?: AdyenCheckoutCommonField | null;
	/** Merchant device information. */
	merchantDevice?: AdyenCheckoutMerchantDevice | null;
	/** Shopper interaction device, such as terminal, mobile device or web browser, to initiate payment requests. */
	shopperInteractionDevice?: AdyenCheckoutShopperInteractionDevice | null;
};

export type AdyenCheckoutAuthenticationData = {
	/** Indicates when 3D Secure authentication should be attempted. This overrides all other rules, including [Dynamic 3D Secure settings](https://docs.adyen.com/risk-management/dynamic-3d-secure). Possible values: * **always**: Perform 3D Secure authentication. For browser-based payments, make sure… */
	attemptAuthentication?: string | null;
	/** Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization. Default: **false**. */
	authenticationOnly?: boolean | null;
	/** Object with additional parameters for the 3D Secure authentication flow. */
	threeDSRequestData?: AdyenCheckoutThreeDSRequestData | null;
};

export type AdyenCheckoutBalanceCheckResponse = {
	/** Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**. */
	additionalData?: { [key: string]: string } | null;
	/** The balance for the payment method. */
	balance?: AdyenCheckoutAmount | null;
	/** The fraud result properties of the payment. */
	fraudResult?: AdyenCheckoutFraudResult | null;
	/** Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request. */
	pspReference?: string | null;
	/** If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values. For more information,… */
	refusalReason?: string | null;
	/** The result of the cancellation request. Possible values: * **Success** – Indicates that the balance check was successful. * **NotEnoughBalance** – Commonly indicates that the card did not have enough balance to pay the amount in the request, or that the currency of the balance on the card did… */
	resultCode?: string | null;
	/** The maximum spendable balance for a single transaction. Applicable to some gift cards. */
	transactionLimit?: AdyenCheckoutAmount | null;
};

export type AdyenCheckoutBillingAddress = {
	/** The name of the city. Maximum length: 3000 characters. */
	city?: string | null;
	/** The two-character ISO-3166-1 alpha-2 country code. For example, **US**. > If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`. */
	country?: string | null;
	/** The number or name of the house. Maximum length: 3000 characters. */
	houseNumberOrName?: string | null;
	/** A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries. */
	postalCode?: string | null;
	/** The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada. > Required for the US and Canada. */
	stateOrProvince?: string | null;
	/** The name of the street. Maximum length: 3000 characters. > The house number should not be included in this field; it should be separately provided via `houseNumberOrName`. */
	street?: string | null;
};

export type AdyenCheckoutCalculateTaxResponse = {
	/** The tax calculation results. */
	taxCalculation?: AdyenCheckoutTaxCalculation | null;
	/** The unique reference for the tax calculation. */
	taxCalculationReference?: string | null;
	/** The encrypted and signed token representing the tax calculation. Submit this value as `taxCalculation.taxCalculationToken` in `/payments`. */
	taxCalculationToken?: string | null;
};

export type AdyenCheckoutCalculationType = string;

export type AdyenCheckoutCancelOrderResponse = {
	/** A unique reference of the cancellation request. */
	pspReference?: string | null;
	/** The result of the cancellation request. Possible values: * **Received** – Indicates the cancellation has successfully been received by Adyen, and will be processed. */
	resultCode?: string | null;
};

export type AdyenCheckoutCarRental = {
	/** The customer service phone number of the car rental company. * Format: Alphanumeric * maxLength: 17 * For US and CA numbers must be 10 characters in length * Must not contain any special characters such as + or - * Must not start with a space or be all spaces. * Must not be all zeros. *… */
	customerServicePhoneNumber?: string | null;
	/** Indicates if the customer didn't pick up their rental car. * **additionalData key:** `carRental.noShowIndicator` */
	noShow?: boolean | null;
	pickupInfo?: AdyenCheckoutPickupInfo | null;
	/** Indicates whether the rental rate is daily or weekly. * **additionalData key:** `carRental.rateIndicator` */
	rateType?: string | null;
	/** The rental agreement number for the car rental. * Format: ASCII * maxLength: 9 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.rentalAgreementNumber` */
	rentalAgreementNumber?: string | null;
	/** The classification of the rental car. * Format: Alphanumeric * maxLength: 4 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.rentalClassId` */
	rentalClassId?: string | null;
	/** The number of days the car is rented for. * Format: Numeric * Max value: 9999 * **additionalData key:** `carRental.daysRented` */
	rentalDays?: number | null;
	/** Rental rate, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * Frequency of the rental rate is specified in the rateType field. * **additionalData key:** `carRental.rate` */
	rentalRate?: number | null;
	rentalSurcharges?: AdyenCheckoutRentalSurcharges | null;
	/** The name of the person renting the car. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.renterName` */
	renterName?: string | null;
	returnInfo?: AdyenCheckoutReturnInfo | null;
	/** Indicates if the goods or services were tax-exempt, or if tax was not collected. * **additionalData key:** `carRental.taxExemptIndicator` */
	taxExempt?: boolean | null;
};

export type AdyenCheckoutCardBrandDetails = {
	/** Indicates if the card supports FSA/HSA healthcare payments. */
	healthcare?: boolean | null;
	/** Indicates if you support the card brand. */
	supported?: boolean | null;
	/** The name of the card brand. */
	type?: string | null;
};

export type AdyenCheckoutCardDetails = {
	/** The sequence number for the debit. For example, send **2** if this is the second debit for the subscription. The sequence number is included in the notification sent to the shopper. */
	billingSequenceNumber?: string | null;
	/** Secondary brand of the card. For example: **plastix**, **hmclub**. */
	brand?: string | null;
	/** The checkout attempt identifier. */
	checkoutAttemptId?: string | null;
	'cupsecureplus.smscode'?: string | null;
	/** The card verification code. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	cvc?: string | null;
	/** Only include this for JSON Web Encryption (JWE) implementations. The JWE-encrypted card details. */
	encryptedCard?: string | null;
	/** The encrypted card number. */
	encryptedCardNumber?: string | null;
	/** The encrypted card expiry month. */
	encryptedExpiryMonth?: string | null;
	/** The encrypted card expiry year. */
	encryptedExpiryYear?: string | null;
	/** This field contains an encrypted, one-time password or an authentication code provided by the cardholder. */
	encryptedPassword?: string | null;
	/** The encrypted card verification code. */
	encryptedSecurityCode?: string | null;
	/** The card expiry month. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryMonth?: string | null;
	/** The card expiry year. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	expiryYear?: string | null;
	/** The encoded fastlane data blob */
	fastlaneData?: string | null;
	/** The funding source that should be used when multiple sources are available. For Brazilian combo cards, by default the funding source is credit. To use debit, set this value to **debit**. */
	fundingSource?: string | null;
	/** The name of the card holder. */
	holderName?: string | null;
	/** The transaction identifier from card schemes. This is the [`networkTxReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-additionalData-ResponseAdditionalDataCommon-networkTxReference) from the response to the first payment. */
	networkPaymentReference?: string | null;
	/** The card number. Only collect raw card data if you are [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide). */
	number?: string | null;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	recurringDetailReference?: string | null;
	/** Base64-encoded JSON object containing SDK related parameters required by the SDK */
	sdkData?: string | null;
	/** The `shopperNotificationReference` returned in the response when you requested to notify the shopper. Used only for recurring payments in India. */
	shopperNotificationReference?: string | null;
	/** An identifier used for the Click to Pay transaction. */
	srcCorrelationId?: string | null;
	/** The SRC reference for the Click to Pay token. */
	srcDigitalCardId?: string | null;
	/** The scheme that is being used for Click to Pay. */
	srcScheme?: string | null;
	/** The reference for the Click to Pay token. */
	srcTokenReference?: string | null;
	/** When enrolling a new user, this field determines whether to store the shopper's card in their Click to Pay profile. When this is set to **True**, the request must include `shopperEmail`, `shopperName`, and `telephoneNumber`. */
	storeClickToPayProfile?: boolean | null;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string | null;
	/** Required for mobile integrations. Version of the 3D Secure 2 mobile SDK. */
	threeDS2SdkVersion?: string | null;
	/** Default payment method details. Common for scheme payment methods, and for simple payment method details. */
	type?: string | null;
};

export type AdyenCheckoutCardDetailsResponse = {
	/** The list of brands identified for the card. */
	brands?: Array<AdyenCheckoutCardBrandDetails> | null;
	/** The funding source of the card, for example **DEBIT**, **CREDIT**, or **PREPAID**. */
	fundingSource?: string | null;
	/** Indicates if this is a commercial card or a consumer card. If **true**, it is a commercial card. If **false**, it is a consumer card. */
	isCardCommercial?: boolean | null;
	/** The two-letter country code of the country where the card was issued. */
	issuingCountryCode?: string | null;
};

export type AdyenCheckoutCheckoutAwaitAction = {
	/** Encoded payment data. */
	paymentData?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** **await** */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCheckoutBankTransferAction = {
	/** The account number of the bank transfer. */
	accountNumber?: string | null;
	/** The bank code of the bank transfer. */
	bankCode?: string | null;
	/** The name of the account holder. */
	beneficiary?: string | null;
	/** The BIC of the IBAN. */
	bic?: string | null;
	/** The branch code of the bank transfer. */
	branchCode?: string | null;
	/** The url to download payment details with. */
	downloadUrl?: string | null;
	/** The IBAN of the bank transfer. */
	iban?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** The transfer reference. */
	reference?: string | null;
	/** The routing number of the bank transfer. */
	routingNumber?: string | null;
	/** The e-mail of the shopper, included if an e-mail was sent to the shopper. */
	shopperEmail?: string | null;
	/** The sort code of the bank transfer. */
	sortCode?: string | null;
	/** The amount of the bank transfer. */
	totalAmount?: AdyenCheckoutAmount | null;
	/** The type of the action. */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCheckoutDelegatedAuthenticationAction = {
	/** A token needed to authorise a payment. */
	authorisationToken?: string | null;
	/** Encoded payment data. */
	paymentData?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** A token to pass to the delegatedAuthentication component. */
	token?: string | null;
	/** **delegatedAuthentication** */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCheckoutForwardAccountUpdateResult = {
	/** The result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater). Possible values: * NoChange * CardChanged * CardExpiryChanged * CloseAccount * ContactCardAccountHolder * Error */
	result?: string | null;
};

export type AdyenCheckoutCheckoutForwardNetworkTokenResult = {
	/** Indicates whether a network token was used in the forwarded request. When `true`, the Primary Account Number (PAN) was successfully swapped for a network token. When `false`, the request fell back to the PAN. */
	swapped?: boolean | null;
};

export type AdyenCheckoutCheckoutForwardResponse = {
	/** Account update details for the forwarded request, including the result of the [Real Time Account Updater](https://docs.adyen.com/online-payments/account-updater/real-time-account-updater). Returning the result of the Real Time Account Updater is in [pilot… */
	accountUpdate?: AdyenCheckoutCheckoutForwardAccountUpdateResult | null;
	/** Merchant defined payment reference. */
	merchantReference?: string | null;
	/** Network token details for the forwarded request, including whether the Primary Account Number (PAN) was successfully swapped for a network token. */
	networkToken?: AdyenCheckoutCheckoutForwardNetworkTokenResult | null;
	/** Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request. */
	pspReference?: string | null;
	/** The details of the response Adyen received from the third party. */
	response?: AdyenCheckoutCheckoutForwardResponseFromUrl | null;
	/** The unique identifier of the token. */
	storedPaymentMethodId?: string | null;
};

export type AdyenCheckoutCheckoutForwardResponseFromUrl = {
	/** The body of the response Adyen received from the third party, in string format. */
	body?: string | null;
	/** The HTTP headers of the response Adyen received from the third party. */
	headers?: { [key: string]: string } | null;
	/** The HTTP status of the response Adyen received from the third party. */
	status?: number | null;
};

export type AdyenCheckoutCheckoutNativeRedirectAction = {
	/** When the redirect URL must be accessed via POST, use this data to post to the redirect URL. */
	data?: { [key: string]: string } | null;
	/** Specifies the HTTP method, for example GET or POST. */
	method?: string | null;
	/** Native SDK's redirect data containing the direct issuer link and state data that must be submitted to the /v1/nativeRedirect/redirectResult. */
	nativeRedirectData?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** **nativeRedirect** */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCheckoutOrderResponse = {
	/** The initial amount of the order. */
	amount?: AdyenCheckoutAmount | null;
	/** The expiry date for the order. */
	expiresAt?: string | null;
	/** The encrypted order data. */
	orderData?: string | null;
	/** The `pspReference` that belongs to the order. */
	pspReference?: string | null;
	/** The merchant reference for the order. */
	reference?: string | null;
	/** The updated remaining amount. */
	remainingAmount?: AdyenCheckoutAmount | null;
};

export type AdyenCheckoutCheckoutQrCodeAction = {
	/** Expiry time of the QR code. */
	expiresAt?: string | null;
	/** Encoded payment data. */
	paymentData?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** The contents of the QR code as a UTF8 string. */
	qrCodeData?: string | null;
	/** **qrCode** */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCheckoutRedirectAction = {
	/** When the redirect URL must be accessed via POST, use this data to post to the redirect URL. */
	data?: { [key: string]: string } | null;
	/** Specifies the HTTP method, for example GET or POST. */
	method?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** **redirect** */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCheckoutSDKAction = {
	/** Encoded payment data. */
	paymentData?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** The data to pass to the SDK. */
	sdkData?: { [key: string]: string } | null;
	/** The type of the action. */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCheckoutSessionInstallmentOption = {
	/** Defines the type of installment plan. If not set, defaults to **regular**. Possible values: * **regular** * **revolving** * **bonus** */
	plans?: Array<string> | null;
	/** Preselected number of installments offered for this payment method. */
	preselectedValue?: number | null;
	/** An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. */
	values?: Array<number> | null;
};

export type AdyenCheckoutCheckoutSessionPatchSessionResponse = {
	sessionData?: string | null;
};

export type AdyenCheckoutCheckoutSessionThreeDS2RequestData = {
	/** The home phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	homePhone?: AdyenCheckoutPhone | null;
	/** The mobile phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	mobilePhone?: AdyenCheckoutPhone | null;
	/** Indicates whether a challenge is requested for this transaction. Possible values: * **01** — No preference * **02** — No challenge requested * **03** — Challenge requested (3DS Requestor preference) * **04** — Challenge requested (Mandate) * **05** — No challenge (transactional risk analysis is… */
	threeDSRequestorChallengeInd?: string | null;
	/** The work phone number provided by the cardholder. The phone number must consist of a country code, followed by the number. If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that require 3D Secure 2… */
	workPhone?: AdyenCheckoutPhone | null;
};

export type AdyenCheckoutCheckoutThreeDS2Action = {
	/** A token needed to authorise a payment. */
	authorisationToken?: string | null;
	/** Encoded payment data. */
	paymentData?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** A subtype of the token. */
	subtype?: string | null;
	/** A token to pass to the 3DS2 Component to get the fingerprint. */
	token?: string | null;
	/** **threeDS2** */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCheckoutVoucherAction = {
	/** The voucher alternative reference code. */
	alternativeReference?: string | null;
	/** A collection institution number (store number) for Econtext Pay-Easy ATM. */
	collectionInstitutionNumber?: string | null;
	/** The URL to download the voucher. */
	downloadUrl?: string | null;
	/** An entity number of Multibanco. */
	entity?: string | null;
	/** The date time of the voucher expiry. */
	expiresAt?: string | null;
	/** The initial amount. */
	initialAmount?: AdyenCheckoutAmount | null;
	/** The URL to the detailed instructions to make payment using the voucher. */
	instructionsUrl?: string | null;
	/** The issuer of the voucher. */
	issuer?: string | null;
	/** The shopper telephone number (partially masked). */
	maskedTelephoneNumber?: string | null;
	/** The merchant name. */
	merchantName?: string | null;
	/** The merchant reference. */
	merchantReference?: string | null;
	/** A Base64-encoded token containing all properties of the voucher. For iOS, you can use this to pass a voucher to Apple Wallet. */
	passCreationToken?: string | null;
	/** Encoded payment data. */
	paymentData?: string | null;
	/** Specifies the payment method. */
	paymentMethodType?: string | null;
	/** The voucher reference code. */
	reference?: string | null;
	/** The shopper email. */
	shopperEmail?: string | null;
	/** The shopper name. */
	shopperName?: string | null;
	/** The surcharge amount. */
	surcharge?: AdyenCheckoutAmount | null;
	/** The total amount (initial plus surcharge amount). */
	totalAmount?: AdyenCheckoutAmount | null;
	/** **voucher** */
	type?: string | null;
	/** Specifies the URL to redirect to. */
	url?: string | null;
};

export type AdyenCheckoutCommonField = {
	/** Name of the field. For example, Name of External Platform. */
	name?: string | null;
	/** Version of the field. For example, Version of External Platform. */
	version?: string | null;
};

export type AdyenCheckoutCompany = {
	/** The company website's home page. */
	homepage?: string | null;
	/** The company name. */
	name?: string | null;
	/** Registration number of the company. */
	registrationNumber?: string | null;
	/** Registry location of the company. */
	registryLocation?: string | null;
	/** Tax ID of the company. */
	taxId?: string | null;
	/** The company type. */
	type?: string | null;
};

export type AdyenCheckoutCreateCheckoutSessionResponse = {
	/** Shopper account information for 3D Secure 2. > For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow. */
	accountInfo?: AdyenCheckoutAccountInfo | null;
	/** If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification). Required to be in the same… */
	additionalAmount?: AdyenCheckoutAmount | null;
	/** This field contains additional data, which may be required for a particular payment request. The `additionalData` object consists of entries, each of which includes the key and value. */
	additionalData?: { [key: string]: string } | null;
	/** List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"allowedPaymentMethods":["ideal","applepay"]` */
	allowedPaymentMethods?: Array<string> | null;
	/** The amount of the payment. */
	amount?: AdyenCheckoutAmount | null;
	/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
	applicationInfo?: AdyenCheckoutApplicationInfo | null;
	/** Configuration data for 3DS payments. */
	authenticationData?: AdyenCheckoutAuthenticationData | null;
	/** The address where to send the invoice. */
	billingAddress?: AdyenCheckoutBillingAddress | null;
	/** List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"blockedPaymentMethods":["ideal","applepay"]` */
	blockedPaymentMethods?: Array<string> | null;
	/** The delay between the authorisation and scheduled auto-capture, specified in hours. */
	captureDelayHours?: number | null;
	/** The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`. Possible values: * **iOS** * **Android** * **Web** */
	channel?: string | null;
	/** Information regarding the company. */
	company?: AdyenCheckoutCompany | null;
	/** The shopper's two-letter country code. */
	countryCode?: string | null;
	/** The shopper's date of birth in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. */
	dateOfBirth?: string | null;
	/** The date and time when the purchased goods should be delivered. [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**. */
	deliverAt?: string | null;
	/** The address where the purchased goods should be delivered. */
	deliveryAddress?: AdyenCheckoutDeliveryAddress | null;
	/** When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition). */
	enableOneClick?: boolean | null;
	/** When true and `shopperReference` is provided, the payment details will be tokenized for payouts. */
	enablePayOut?: boolean | null;
	/** When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments. */
	enableRecurring?: boolean | null;
	/** [Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply. */
	enhancedSchemeData?: AdyenCheckoutEnhancedSchemeData | null;
	/** The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation. */
	expiresAt?: string | null;
	/** The person or entity funding the money. */
	fundOrigin?: AdyenCheckoutFundOrigin | null;
	/** the person or entity receiving the money */
	fundRecipient?: AdyenCheckoutFundRecipient | null;
	/** A unique identifier of the session. */
	id?: string | null;
	/** A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options. */
	installmentOptions?: {
		[key: string]: AdyenCheckoutCheckoutSessionInstallmentOption;
	} | null;
	/** Price and product information about the purchased items, to be included on the invoice sent to the shopper. > This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty. */
	lineItems?: Array<AdyenCheckoutLineItem> | null;
	/** The mandate details to initiate recurring transaction. */
	mandate?: AdyenCheckoutMandate | null;
	/** The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant. */
	mcc?: string | null;
	/** The merchant account identifier, with which you want to process the transaction. */
	merchantAccount?: string | null;
	/** This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle. The same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied… */
	merchantOrderReference?: string | null;
	/** Metadata consists of entries, each of which includes a key and a value. Limits: * Maximum 20 key-value pairs per request. * Maximum 20 characters per key. * Maximum 80 characters per value. */
	metadata?: { [key: string]: string } | null;
	/** Indicates the type of front end integration. Possible values: * **embedded** (default): Drop-in or Components integration * **hosted**: Hosted Checkout integration */
	mode?: string | null;
	/** Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires). */
	mpiData?: AdyenCheckoutThreeDSecureData | null;
	/** Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session. If you set this to **false**, you must… */
	payable?: boolean | null;
	/** Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model). */
	platformChargebackLogic?: AdyenCheckoutPlatformChargebackLogic | null;
	/** Date after which no further authorisations shall be performed. Only for 3D Secure 2. */
	recurringExpiry?: string | null;
	/** Minimum number of days between authorisations. Only for 3D Secure 2. */
	recurringFrequency?: string | null;
	/** Defines a recurring payment type. Required when creating a token to store payment details. Allowed values: * `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule. * `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable… */
	recurringProcessingModel?: string | null;
	/** Specifies the redirect method (GET or POST) when redirecting back from the issuer. */
	redirectFromIssuerMethod?: string | null;
	/** Specifies the redirect method (GET or POST) when redirecting to the issuer. */
	redirectToIssuerMethod?: string | null;
	/** The reference to uniquely identify a payment. */
	reference?: string | null;
	/** The URL to return to in case of a redirection. The format depends on the channel. * For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number. Example:… */
	returnUrl?: string | null;
	/** Any risk-related settings to apply to the payment. */
	riskData?: AdyenCheckoutRiskData | null;
	/** The payment session data you need to pass to your front end. */
	sessionData?: string | null;
	/** The shopper's email address. */
	shopperEmail?: string | null;
	/** The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks). > Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations,… */
	shopperIP?: string | null;
	/** Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer. For the web service API, Adyen assumes Ecommerce shopper interaction by default. This field has the following possible values: * `Ecommerce` - Online transactions… */
	shopperInteraction?: string | null;
	/** The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**. When using… */
	shopperLocale?: string | null;
	/** The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program. */
	shopperName?: AdyenCheckoutShopperName | null;
	/** Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
	shopperReference?: string | null;
	/** The text to be shown on the shopper's bank statement. We recommend sending a maximum of 22 characters, otherwise banks might truncate the string. Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**. */
	shopperStatement?: string | null;
	/** Set to true to show the payment amount per installment. */
	showInstallmentAmount?: boolean | null;
	/** Set to **true** to show a button that lets the shopper remove a stored payment method. */
	showRemovePaymentMethodButton?: boolean | null;
	/** The shopper's social security number. */
	socialSecurityNumber?: string | null;
	/** Boolean value indicating whether the card payment method should be split into separate debit and credit options. */
	splitCardFundingSources?: boolean | null;
	/** An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or… */
	splits?: Array<AdyenCheckoutSplit> | null;
	/** Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the… */
	store?: string | null;
	/** Specifies how payment methods should be filtered based on the 'store' parameter: - 'exclusive': Only payment methods belonging to the specified 'store' are returned. - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned. */
	storeFiltrationMode?: string | null;
	/** When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types). */
	storePaymentMethod?: boolean | null;
	/** Indicates if the details of the payment method will be stored for the shopper. Possible values: * **disabled** – No details will be stored (default). * **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their… */
	storePaymentMethodMode?: string | null;
	/** The shopper's telephone number. The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that… */
	telephoneNumber?: string | null;
	/** Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area. */
	themeId?: string | null;
	/** Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability. */
	thirdPartyTokenRedundancyInfo?: AdyenCheckoutThirdPartyTokenRedundancyInfo | null;
	/** Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments). */
	threeDS2RequestData?: AdyenCheckoutCheckoutSessionThreeDS2RequestData | null;
	/** Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization. Default: **false**. */
	threeDSAuthenticationOnly?: boolean | null;
	/** Set to true if the payment should be routed to a trusted MID. */
	trustedShopper?: boolean | null;
	/** The URL for the Hosted Checkout page. Redirect the shopper to this URL so they can make the payment. */
	url?: string | null;
};

export type AdyenCheckoutCreateOrderResponse = {
	/** Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**. */
	additionalData?: { [key: string]: string } | null;
	/** The initial amount of the order. */
	amount?: AdyenCheckoutAmount | null;
	/** The date that the order will expire. */
	expiresAt?: string | null;
	/** The fraud result properties of the payment. */
	fraudResult?: AdyenCheckoutFraudResult | null;
	/** The encrypted data that will be used by merchant for adding payments to the order. */
	orderData?: string | null;
	/** Adyen's 16-character reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request. */
	pspReference?: string | null;
	/** The reference provided by merchant for creating the order. */
	reference?: string | null;
	/** If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values. For more information,… */
	refusalReason?: string | null;
	/** The remaining amount in the order. */
	remainingAmount?: AdyenCheckoutAmount | null;
	/** The result of the order creation request. The value is always **Success**. */
	resultCode?: string | null;
};

export type AdyenCheckoutDeliveryAddress = {
	/** The name of the city. Maximum length: 3000 characters. */
	city?: string | null;
	/** The two-character ISO-3166-1 alpha-2 country code. For example, **US**. > If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`. */
	country?: string | null;
	firstName?: string | null;
	/** The number or name of the house. Maximum length: 3000 characters. */
	houseNumberOrName?: string | null;
	lastName?: string | null;
	/** A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries. */
	postalCode?: string | null;
	/** The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada. > Required for the US and Canada. */
	stateOrProvince?: string | null;
	/** The name of the street. Maximum length: 3000 characters. > The house number should not be included in this field; it should be separately provided via `houseNumberOrName`. */
	street?: string | null;
};

export type AdyenCheckoutDestination = {
	/** The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) or three-letter [ISO 3166-1 alpha-3 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) for the destination address. * Encoding: ASCII * Min length: 2 characters * Max length: 3 characters *… */
	countryCode?: string | null;
	/** The postal code of the destination address. * Encoding: ASCII * Max length: 10 characters * Must not start with a space. * For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000. * For Canada, it must be in 6 digits format. For example, M4B 1G5. * **additionalData… */
	postalCode?: string | null;
	/** The state or province code of the destination address. * Encoding: ASCII * Max length: 3 characters * Must not start with a space. * **additionalData key:** `enhancedSchemeData.destinationStateProvinceCode` */
	stateOrProvince?: string | null;
};

export type AdyenCheckoutDonation = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/). */
	currency?: string | null;
	/** The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types). Possible values: * **roundup**: a donation where the original transaction amount is rounded up as a donation. * **fixedAmounts**: a donation where you show fixed donations amounts that the shopper can… */
	donationType?: string | null;
	/** The maximum amount a transaction can be rounded up to make a donation. This field is only present when `donationType` is **roundup**. */
	maxRoundupAmount?: number | null;
	/** The [type of donation](https://docs.adyen.com/online-payments/donations/#donation-types). Possible values: * **roundup**: a donation where the original transaction amount is rounded up as a donation. * **fixedAmounts**: a donation where you show fixed donation amounts that the shopper can select… */
	type?: string | null;
	/** The fixed donation amounts in [minor units](https://docs.adyen.com/development-resources/currency-codes//#minor-units). This field is only present when `donationType` is **fixedAmounts**. */
	values?: Array<number> | null;
};

export type AdyenCheckoutDonationCampaign = {
	/** The object that contains the fixed donation amounts that the shopper can select from. */
	amounts?: AdyenCheckoutAmounts | null;
	/** The URL for the banner of the nonprofit or campaign. */
	bannerUrl?: string | null;
	/** The name of the donation campaign.. */
	campaignName?: string | null;
	/** The cause of the nonprofit. */
	causeName?: string | null;
	/** The object that contains the details of the donation. */
	donation?: AdyenCheckoutDonation | null;
	/** The unique campaign ID of the donation campaign. */
	id?: string | null;
	/** The URL for the logo of the nonprofit. */
	logoUrl?: string | null;
	/** The description of the nonprofit. */
	nonprofitDescription?: string | null;
	/** The name of the nonprofit organization that receives the donation. */
	nonprofitName?: string | null;
	/** The website URL of the nonprofit. */
	nonprofitUrl?: string | null;
	/** The URL of the terms and conditions page of the nonprofit and the campaign. */
	termsAndConditionsUrl?: string | null;
};

export type AdyenCheckoutDonationCampaignsResponse = {
	/** List of active donation campaigns for your merchant account. */
	donationCampaigns?: Array<AdyenCheckoutDonationCampaign> | null;
};

export type AdyenCheckoutDonationPaymentResponse = {
	/** Authorised amount in the transaction. */
	amount?: AdyenCheckoutAmount | null;
	/** The Adyen account name of your charity. We will provide you with this account name once your chosen charity has been [onboarded](https://docs.adyen.com/online-payments/donations#onboarding). */
	donationAccount?: string | null;
	/** Your unique resource identifier. */
	id?: string | null;
	/** The merchant account identifier, with which you want to process the transaction. */
	merchantAccount?: string | null;
	/** Action to be taken for completing the payment. */
	payment?: AdyenCheckoutPaymentResponse | null;
	/** The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens… */
	reference?: string | null;
	/** The status of the donation transaction. Possible values: * **completed** * **pending** * **refused** */
	status?: string | null;
};

export type AdyenCheckoutEnhancedSchemeData = {
	/** [Airline enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/airline/) that may be required for processing the transaction and/or for interchange savings. */
	airline?: AdyenCheckoutAirline | null;
	/** [Car rental enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/car-rental/) that may be required for processing the transaction and/or for interchange savings. */
	carRental?: AdyenCheckoutCarRental | null;
	/** Healthcare auto-substantiation amounts for FSA/HSA card transactions. The amounts are used to qualify for reduced interchange rates on healthcare-eligible cards. */
	healthcare?: AdyenCheckoutHealthcare | null;
	/** [Level 2 and Level 3 enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3/) that may be required for processing the transaction and/or for interchange savings. */
	levelTwoThree?: AdyenCheckoutLevelTwoThree | null;
	/** [Lodging enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/lodging/) that may be required for processing the transaction and/or for interchange savings. */
	lodging?: AdyenCheckoutLodging | null;
	/** [Temporary services enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/temporary-services/) that may be required for processing the transaction and/or for interchange savings. */
	temporaryServices?: AdyenCheckoutTemporaryServices | null;
};

export type AdyenCheckoutExternalPlatform = {
	/** External platform integrator. */
	integrator?: string | null;
	/** Name of the field. For example, Name of External Platform. */
	name?: string | null;
	/** Version of the field. For example, Version of External Platform. */
	version?: string | null;
};

export type AdyenCheckoutFolio = {
	/** The folio cash advances, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.folioCashAdvances` */
	cashAdvances?: number | null;
	/** The card acceptor's internal invoice or billing ID reference number. * Format: Alphanumeric * Must not start with a space * Must not contain any special characters * Must not be all zeros. * **additionalData key:** `lodging.folioNumber` */
	number?: string | null;
};

export type AdyenCheckoutFraudCheckResult = {
	/** The fraud score generated by the risk check. */
	accountScore?: number | null;
	/** The ID of the risk check. */
	checkId?: number | null;
	/** The name of the risk check. */
	name?: string | null;
};

export type AdyenCheckoutFraudResult = {
	/** The total fraud score generated by the risk checks. */
	accountScore?: number | null;
	/** The result of the individual risk checks. */
	results?: Array<AdyenCheckoutFraudCheckResult> | null;
};

export type AdyenCheckoutFundOrigin = {
	/** The address where to send the invoice. */
	billingAddress?: AdyenCheckoutAddress | null;
	/** The email address of the person funding the money. */
	shopperEmail?: string | null;
	/** The name of the person funding the money. */
	shopperName?: AdyenCheckoutName | null;
	/** The phone number of the person funding the money. */
	telephoneNumber?: string | null;
	/** The unique identifier of the wallet where the funds are coming from. */
	walletIdentifier?: string | null;
};

export type AdyenCheckoutFundRecipient = {
	/** The IBAN of the bank account where the funds are being transferred to. */
	IBAN?: string | null;
	/** The address where to send the invoice. */
	billingAddress?: AdyenCheckoutAddress | null;
	/** The payment method used by the shopper. */
	paymentMethod?: AdyenCheckoutCardDetails | null;
	/** The email address of the shopper. */
	shopperEmail?: string | null;
	/** The name of the shopper. */
	shopperName?: AdyenCheckoutName | null;
	/** Required for recurring payments. Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
	shopperReference?: string | null;
	/** This is the `recurringDetailReference` returned in the response when you created the token. */
	storedPaymentMethodId?: string | null;
	/** Required for back-to-back/purchase-driven-load transactions, where the funds are taken from the shopper's stored card when the wallet balance is insufficient. The final merchant who will receive the money, also known as a… */
	subMerchant?: AdyenCheckoutSubMerchant | null;
	/** The telephone number of the shopper. */
	telephoneNumber?: string | null;
	/** The unique identifier for the wallet the funds are being transferred to. You can use the shopper reference or any other identifier. */
	walletIdentifier?: string | null;
	/** The tax identifier of the person receiving the funds. */
	walletOwnerTaxId?: string | null;
	/** The purpose of a digital wallet transaction. */
	walletPurpose?: string | null;
};

export type AdyenCheckoutHealthcare = {
	/** The dental amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	dentalValue?: number | null;
	/** The other medical amount not covered by the specific categories, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	otherMedicalValue?: number | null;
	/** The prescription/Rx amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	prescriptionValue?: number | null;
	/** The total healthcare amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	totalHealthcareValue?: number | null;
	/** The vision/optical prescription amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 */
	visionPrescriptionValue?: number | null;
};

export type AdyenCheckoutInputDetail = {
	/** Configuration parameters for the required input. */
	configuration?: { [key: string]: string } | null;
	/** Input details can also be provided recursively. */
	details?: Array<AdyenCheckoutSubInputDetail> | null;
	/** Input details can also be provided recursively (deprecated). */
	inputDetails?: Array<AdyenCheckoutSubInputDetail> | null;
	/** In case of a select, the URL from which to query the items. */
	itemSearchUrl?: string | null;
	/** In case of a select, the items to choose from. */
	items?: Array<AdyenCheckoutItem> | null;
	/** The value to provide in the result. */
	key?: string | null;
	/** True if this input value is optional. */
	optional?: boolean | null;
	/** The type of the required input. */
	type?: string | null;
	/** The value can be pre-filled, if available. */
	value?: string | null;
};

export type AdyenCheckoutInstallmentOption = {
	/** The maximum number of installments offered for this payment method. */
	maxValue?: number | null;
	/** Defines the type of installment plan. If not set, defaults to **regular**. Possible values: * **regular** * **revolving** */
	plans?: Array<string> | null;
	/** Preselected number of installments offered for this payment method. */
	preselectedValue?: number | null;
	/** An array of the number of installments that the shopper can choose from. For example, **[2,3,5]**. This cannot be specified simultaneously with `maxValue`. */
	values?: Array<number> | null;
};

export type AdyenCheckoutItem = {
	/** The value to provide in the result. */
	id?: string | null;
	/** The display name. */
	name?: string | null;
};

export type AdyenCheckoutItemDetailLine = {
	/** The code that identifies the item in a standardized commodity coding scheme. There are different commodity coding schemes: * [UNSPSC commodity codes](https://www.ungm.org/public/unspsc) * [HS commodity codes](https://www.wcoomd.org/en/topics/nomenclature/overview.aspx) * [NAICS commodity… */
	commodityCode?: string | null;
	/** A description of the item, that provides details about the purchase. For Visa transactions with level 3 ESD, the description must not be the same or very similar to your merchant name, or, consist only of common words like "product", or "service". * Encoding: ASCII * Max length: 26 characters *… */
	description?: string | null;
	/** The discount amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].discountAmount` */
	discountAmount?: number | null;
	/** The product code. Must be a unique product code associated with the item or service. This can be your unique code for the item, or the manufacturer's product code. * Encoding: ASCII. * Max length: 12 characters * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].productCode` */
	productCode?: string | null;
	/** The number of items. Must be an integer greater than zero. * Encoding: Numeric * Max value: 9999 * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].quantity` */
	quantity?: number | null;
	/** The total amount for the line item, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 See [Amount requirements for level 2/3… */
	totalAmount?: number | null;
	/** The unit of measurement for an item. * Encoding: ASCII * Max length: 3 characters * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitOfMeasure` */
	unitOfMeasure?: string | null;
	/** The unit price, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.itemDetailLine[N].unitPrice` */
	unitPrice?: number | null;
};

export type AdyenCheckoutLeg = {
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) 2-letter accounting code (PAX) that identifies the carrier. This field is required if the airline data includes leg details. * Example: KLM = KL * minLength: 2 characters * maxLength: 2 characters * Must not start with a space or be all… */
	carrierCode?: string | null;
	/** A one-letter travel class identifier. The following are common: * F: first class * J: business class * Y: economy class * W: premium economy * Encoding: ASCII * minLength: 1 character * maxLength: 1 character * Must not start with a space or be all spaces. * Must not be all zeros. *… */
	classOfTravel?: string | null;
	/** Date and time of travel in format `yyyy-MM-ddTHH:mm`. * Use local time of departure airport. * minLength: 16 characters * maxLength: 16 characters * **additionalData key:** `airline.leg[N].date_of_travel` */
	dateOfTravel?: string | null;
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) three-letter airport code of the departure airport. This field is required if the airline data includes leg details. * Encoding: ASCII * Example: Amsterdam = AMS * minLength: 3 characters * maxLength: 3 characters * Must not start with a… */
	departureAirportCode?: string | null;
	/** The amount of [departure tax](https://en.wikipedia.org/wiki/Departure_tax) charged, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * Encoding: Numeric * minLength: 1 * maxLength: 11 * Must not be all zeros. * **additionalData key:** `airline.leg[N].depart_tax` */
	departureTax?: number | null;
	/** The [IATA](https://www.iata.org/services/pages/codes.aspx) 3-letter airport code of the destination airport. This field is required if the airline data includes leg details. * Example: Amsterdam = AMS * Encoding: ASCII * minLength: 3 characters * maxLength: 3 characters * Must not start with a… */
	destinationAirportCode?: string | null;
	/** The [fare basis code](https://en.wikipedia.org/wiki/Fare_basis_code), alphanumeric. * minLength: 1 character * maxLength: 15 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.leg[N].fare_base_code` */
	fareBasisCode?: string | null;
	/** The flight identifier. * minLength: 1 character * maxLength: 5 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.leg[N].flight_number` */
	flightNumber?: string | null;
	/** A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not. * Encoding: ASCII * minLength: 1 character * maxLength: 1 character * **additionalData key:**… */
	stopOverCode?: string | null;
};

export type AdyenCheckoutLevelTwoThree = {
	/** The reference number to identify the customer and their order. * Format: ASCII * Max length: 25 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `enhancedSchemeData.customerReference` */
	customerReferenceNumber?: string | null;
	/** The destination address information. */
	destination?: AdyenCheckoutDestination | null;
	/** The duty tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.dutyAmount` */
	dutyAmount?: number | null;
	/** The shipping amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.freightAmount` */
	freightAmount?: number | null;
	/** The list of item detail lines. */
	itemDetailLines?: Array<AdyenCheckoutItemDetailLine> | null;
	/** The date of the order. * Min Length: 10 characters * Max Length: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `enhancedSchemeData.orderDate` */
	orderDate?: string | null;
	/** The postal code of the address where the item is shipped from. * Encoding: ASCII * Max length: 10 characters * For the US, it must be in five or nine digits format. For example, 10001 or 10001-0000. * For Canada, it must be in 6 digits format. For example, M4B 1G5. * **additionalData key:**… */
	shipFromPostalCode?: string | null;
	/** The amount of state or provincial [tax included in the total transaction amount](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/l2-l3#requirements-to-send-level-2-3-esd), in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means… */
	totalTaxAmount?: number | null;
};

export type AdyenCheckoutLineItem = {
	/** Item amount excluding the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units). */
	amountExcludingTax?: number | null;
	/** Item amount including the tax, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units). */
	amountIncludingTax?: number | null;
	/** Brand of the item. */
	brand?: string | null;
	/** Color of the item. */
	color?: string | null;
	/** Description of the line item. */
	description?: string | null;
	/** ID of the line item. */
	id?: string | null;
	/** Link to the picture of the purchased item. */
	imageUrl?: string | null;
	/** Item category, used by the payment methods PayPal and Ratepay. */
	itemCategory?: string | null;
	/** Manufacturer of the item. */
	manufacturer?: string | null;
	/** Marketplace seller id. */
	marketplaceSellerId?: string | null;
	/** Link to the purchased item. */
	productUrl?: string | null;
	/** Number of items. */
	quantity?: number | null;
	/** Email associated with the given product in the basket (usually in electronic gift cards). */
	receiverEmail?: string | null;
	/** Shipping company handling the return of the item. */
	returnShippingCompany?: string | null;
	/** Tracking number for the return of the item. */
	returnTrackingNumber?: string | null;
	/** Tracking URI for the return of the item. */
	returnTrackingUri?: string | null;
	/** An optional, free-text category for the item to be used in the risk evaluation. When provided, Protect uses this value to evaluate custom risk rules. */
	riskCategory?: string | null;
	/** Shipping company handling the delivery of the item. */
	shippingCompany?: string | null;
	/** Shipping method used to deliver the item. */
	shippingMethod?: string | null;
	/** Size of the item. */
	size?: string | null;
	/** Stock keeping unit. */
	sku?: string | null;
	/** Tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes/#minor-units). */
	taxAmount?: number | null;
	/** Tax percentage, represented as a [basis point](https://en.wikipedia.org/wiki/Basis_point) integer. For example: - **530** for 5.3% (five point three percent) - **2100** for 21% (twenty-one percent) */
	taxPercentage?: number | null;
	/** Tracking number for the delivery of the item. */
	trackingNumber?: string | null;
	/** Tracking URI for the delivery of the item. */
	trackingUri?: string | null;
	/** Universal Product Code. */
	upc?: string | null;
};

export type AdyenCheckoutListStoredPaymentMethodsResponse = {
	/** Your merchant account. */
	merchantAccount?: string | null;
	/** Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters. > Your reference must not include personally identifiable information (PII), for example name or email address. */
	shopperReference?: string | null;
	/** List of all stored payment methods. */
	storedPaymentMethods?: Array<AdyenCheckoutStoredPaymentMethodResource> | null;
};

export type AdyenCheckoutLodging = {
	/** The check-in date. * Min Length: 10 characters * Max Length: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `lodging.checkInDate` */
	checkInDate?: string | null;
	/** The check-out date. * Min Length: 10 characters * Max Length: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `lodging.checkOutDate` */
	checkOutDate?: string | null;
	/** The toll-free phone number for the lodging customer service. * Format: Alphanumeric * For US and CA numbers must be 10 characters in length * Must not start with a space * Must not contain any special characters such as + or - * Must not be all zeros. * **additionalData key:**… */
	customerServicePhoneNumber?: string | null;
	/** Indicates that the facility complies with the Hotel and Motel Fire Safety Act of 1990. * **additionalData key:** `lodging.fireSafetyActIndicator` */
	fireSafetyCompliance?: boolean | null;
	/** The folio information for the booking. */
	folio?: AdyenCheckoutFolio | null;
	/** Any charges for food and beverages associated with the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.foodBeverageCharges` */
	foodBeverageCharges?: number | null;
	/** The category of lodging charges for the payment. * **additionalData key:** `lodging.specialProgramCode` */
	lodgingChargeType?: string | null;
	/** Indicates if the customer didn't check in for their booking. * **additionalData key:** `lodging.noShowIndicator` */
	noShow?: boolean | null;
	/** The prepaid expenses for the booking, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.prepaidExpenses` */
	prepaidExpenses?: number | null;
	/** The lodging property location's phone number. * Format: Alphanumeric * Min length: 10 characters * For US and CA numbers must be 10 characters in length * Must not start with a space * Must not contain any special characters such as + or - * Must not be all zeros. * **additionalData key:**… */
	propertyPhoneNumber?: string | null;
	/** The name of the person renting the room. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `lodging.renterName` */
	renterName?: string | null;
	/** The list of rooms booked. */
	rooms?: Array<AdyenCheckoutRoom> | null;
	/** The total room tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.totalRoomTax` */
	totalRoomTax?: number | null;
	/** The total tax amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.totalTax` */
	totalTax?: number | null;
};

export type AdyenCheckoutLrsContext = {
	/** The purpose of the remittance under the Liberalised Remittance Scheme. Possible values: * **tourProgramme**: a tour program. * **travelNonTour**: travel that is not a tour program. * **education**: education. * **digital**: digital services. */
	remittancePurpose?: AdyenCheckoutRemittancePurpose | null;
	/** The status of the INR 1 million Liberalised Remittance Scheme sublimit. Possible values: * **exceeded**: the sublimit is exceeded. * **notExceeded**: the sublimit is not exceeded. */
	sublimitStatus?: AdyenCheckoutSublimitStatus | null;
};

export type AdyenCheckoutMandate = {
	/** The billing amount (in minor units) of the recurring transactions. */
	amount?: string | null;
	/** The limitation rule of the billing amount. Possible values: * **max**: The transaction amount can not exceed the `amount`. * **exact**: The transaction amount should be the same as the `amount`. */
	amountRule?: string | null;
	/** The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date. Possible values: * **on**: On a specific date. * **before**: Before and on a specific date. * **after**: On and after a specific date. */
	billingAttemptsRule?: string | null;
	/** The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date. Possible values: 1-31 based on the `frequency`. */
	billingDay?: string | null;
	/** The number of transactions that can be performed within the given frequency. */
	count?: string | null;
	/** End date of the billing plan, in YYYY-MM-DD format. */
	endsAt?: string | null;
	/** The frequency with which a shopper should be charged. Possible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**. */
	frequency?: string | null;
	/** The message shown by UPI to the shopper on the approval screen. */
	remarks?: string | null;
	/** Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date. */
	startsAt?: string | null;
};

export type AdyenCheckoutMerchantDevice = {
	/** Operating system running on the merchant device. */
	os?: string | null;
	/** Version of the operating system on the merchant device. */
	osVersion?: string | null;
	/** Merchant device reference. */
	reference?: string | null;
};

export type AdyenCheckoutName = {
	/** The first name. */
	firstName?: string | null;
	/** The last name. */
	lastName?: string | null;
};

export type AdyenCheckoutOpiResponse = {
	/** The OPI issuer id. */
	issuerId?: string | null;
	/** The OPI transaction token. */
	transToken?: string | null;
};

export type AdyenCheckoutPassenger = {
	/** The passenger's date of birth. * Format `yyyy-MM-dd` * minLength: 10 * maxLength: 10 * **additionalData key:** `airline.passenger[N].date_of_birth` */
	dateOfBirth?: string | null;
	/** The passenger's first name. > This field is required if the airline data includes passenger details or leg details. * Encoding: ASCII * **additionalData key:** `airline.passenger[N].first_name` */
	firstName?: string | null;
	/** The passenger's last name. > This field is required if the airline data includes passenger details or leg details. * Encoding: ASCII * **additionalData key:** `airline.passenger[N].last_name` */
	lastName?: string | null;
	/** The passenger's phone number, including country code. This is an alphanumeric field that can include the '+' and '-' signs. * Encoding: ASCII * minLength: 3 characters * maxLength: 30 characters * **additionalData key:** `airline.passenger[N].phone_number` */
	phoneNumber?: string | null;
	/** The IATA passenger type code (PTC). * Encoding: ASCII * minLength: 3 characters * maxLength: 6 characters * **additionalData key:** `airline.passenger[N].traveller_type` */
	travellerType?: string | null;
};

export type AdyenCheckoutPayment = {
	/** Authorised amount in the transaction. */
	amount?: AdyenCheckoutAmount | null;
	/** Only returned for `resultCode`: **Authorised**. Details about the payment method used in the transaction. */
	paymentMethod?: AdyenCheckoutResponsePaymentMethod | null;
	/** Adyen's 16-character reference associated with the transaction/request. This value is globally unique. Use this reference when you communicate with us about this request. */
	pspReference?: string | null;
	/** The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes). Possible values: * **Authorised** – The payment was successfully authorised. This state serves as an indicator to proceed with the delivery of goods and services.… */
	resultCode?: string | null;
};

export type AdyenCheckoutPaymentAmountUpdateResponse = {
	/** The data blob for subsequent synchronous adjust authorisation calls. Returned when the synchronous flow is used. */
	adjustAuthorisationData?: string | null;
	/** The updated amount. */
	amount?: AdyenCheckoutAmount | null;
	/** The reason for the amount update. Possible values: * **delayedCharge** * **noShow** * **installment** */
	industryUsage?: string | null;
	/** Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment). > This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip. */
	lineItems?: Array<AdyenCheckoutLineItem> | null;
	/** The merchant account that is used to process the payment. */
	merchantAccount?: string | null;
	/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to update. */
	paymentPspReference?: string | null;
	/** Adyen's 16-character reference associated with the amount update request. */
	pspReference?: string | null;
	/** Your reference for the amount update request. Maximum length: 80 characters. */
	reference?: string | null;
	/** An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments). */
	splits?: Array<AdyenCheckoutSplit> | null;
	/** The status of your request. If you included `adjustAuthorisationData` in your request, possible values are the following: * **authorised** * **refused** Otherwise, the value is **received**. */
	status?: string | null;
};

export type AdyenCheckoutPaymentCancelResponse = {
	/** The merchant account that is used to process the payment. */
	merchantAccount?: string | null;
	/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to cancel. */
	paymentPspReference?: string | null;
	/** Adyen's 16-character reference associated with the cancel request. */
	pspReference?: string | null;
	/** Your reference for the cancel request. */
	reference?: string | null;
	/** The status of your request. This will always have the value **received**. */
	status?: string | null;
};

export type AdyenCheckoutPaymentCaptureResponse = {
	/** The captured amount. */
	amount?: AdyenCheckoutAmount | null;
	/** Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment). > This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip. */
	lineItems?: Array<AdyenCheckoutLineItem> | null;
	/** The merchant account that is used to process the payment. */
	merchantAccount?: string | null;
	/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to capture. */
	paymentPspReference?: string | null;
	/** Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model). */
	platformChargebackLogic?: AdyenCheckoutPlatformChargebackLogic | null;
	/** Adyen's 16-character reference associated with the capture request. */
	pspReference?: string | null;
	/** Your reference for the capture request. */
	reference?: string | null;
	/** An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or… */
	splits?: Array<AdyenCheckoutSplit> | null;
	/** The status of your request. This will always have the value **received**. */
	status?: string | null;
	/** List of sub-merchants. */
	subMerchants?: Array<AdyenCheckoutSubMerchantInfo> | null;
};

export type AdyenCheckoutPaymentDetailsResponse = {
	/** Action to be taken for completing the payment. When returned, only the 3D Secure action is needed in most cases. */
	action?: AdyenCheckoutCheckoutThreeDS2Action | null;
	/** Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**. */
	additionalData?: { [key: string]: string } | null;
	/** Authorised amount in the transaction. */
	amount?: AdyenCheckoutAmount | null;
	/** Donation Token containing payment details for Adyen Giving. */
	donationToken?: string | null;
	/** The fraud result properties of the payment. */
	fraudResult?: AdyenCheckoutFraudResult | null;
	/** The reference used during the /payments request. */
	merchantReference?: string | null;
	/** Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`. */
	opi?: AdyenCheckoutOpiResponse | null;
	/** Contains updated information regarding the order in case order information was provided in the request. */
	order?: AdyenCheckoutCheckoutOrderResponse | null;
	/** Details about the payment method used in the transaction. Only returned if `resultCode` is **Authorised**. */
	paymentMethod?: AdyenCheckoutResponsePaymentMethod | null;
	/** The object that contains the validation outcomes. Only returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request. */
	paymentValidations?: AdyenCheckoutPaymentValidationsResponse | null;
	/** Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request. */
	pspReference?: string | null;
	/** If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values. For more information,… */
	refusalReason?: string | null;
	/** Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons). */
	refusalReasonCode?: string | null;
	/** The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes). Possible values: * **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only… */
	resultCode?: string | null;
	/** The shopperLocale. */
	shopperLocale?: string | null;
	/** Response of the 3D Secure 2 authentication. */
	threeDS2ResponseData?: AdyenCheckoutThreeDS2ResponseData | null;
	/** Result of the 3D Secure 2 authentication. */
	threeDS2Result?: AdyenCheckoutThreeDS2Result | null;
	/** When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`. */
	threeDSPaymentData?: string | null;
};

export type AdyenCheckoutPaymentLinkResponse = {
	/** List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"allowedPaymentMethods":["ideal","applepay"]` */
	allowedPaymentMethods?: Array<string> | null;
	/** The payment amount and currency. */
	amount?: AdyenCheckoutAmount | null;
	/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
	applicationInfo?: AdyenCheckoutApplicationInfo | null;
	/** The address where to send the invoice. */
	billingAddress?: AdyenCheckoutAddress | null;
	/** List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"blockedPaymentMethods":["ideal","applepay"]` */
	blockedPaymentMethods?: Array<string> | null;
	/** The delay between the authorisation and scheduled auto-capture, specified in hours. */
	captureDelayHours?: number | null;
	/** The shopper's two-letter country code. */
	countryCode?: string | null;
	/** The shopper's date of birth. Format [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD */
	dateOfBirth?: string | null;
	/** The date and time when the purchased goods should be delivered. [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**. */
	deliverAt?: string | null;
	/** The address where the purchased goods should be delivered. */
	deliveryAddress?: AdyenCheckoutAddress | null;
	/** A short description visible on the payment page. Maximum length: 280 characters. */
	description?: string | null;
	/** The date when the payment link expires. [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**. The maximum expiry date is 70 days after the payment link is created. If not provided, the payment link… */
	expiresAt?: string | null;
	/** The person or entity funding the money. */
	fundOrigin?: AdyenCheckoutFundOrigin | null;
	/** the person or entity receiving the money */
	fundRecipient?: AdyenCheckoutFundRecipient | null;
	/** A unique identifier of the payment link. */
	id?: string | null;
	/** A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options. */
	installmentOptions?: { [key: string]: AdyenCheckoutInstallmentOption } | null;
	/** Price and product information about the purchased items, to be included on the invoice sent to the shopper. > This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty. */
	lineItems?: Array<AdyenCheckoutLineItem> | null;
	/** Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture). */
	manualCapture?: boolean | null;
	/** The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant. */
	mcc?: string | null;
	/** The merchant account identifier for which the payment link is created. */
	merchantAccount?: string | null;
	/** This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle. */
	merchantOrderReference?: string | null;
	/** Metadata consists of entries, each of which includes a key and a value. Limitations: * Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit" * Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit" * A key… */
	metadata?: { [key: string]: string } | null;
	/** Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms. */
	platformChargebackLogic?: AdyenCheckoutPlatformChargebackLogic | null;
	/** Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**. Possible values: * **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule. * **CardOnFile** – With a card-on-file (CoF) transaction, card… */
	recurringProcessingModel?: string | null;
	/** A reference that is used to uniquely identify the payment in future communications about the payment status. */
	reference?: string | null;
	/** List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information). Possible values: * **billingAddress** – The… */
	requiredShopperFields?: Array<string> | null;
	/** Website URL used for redirection after payment is completed. If provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL. */
	returnUrl?: string | null;
	/** Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only. */
	reusable?: boolean | null;
	/** Any risk-related settings to apply to the payment. */
	riskData?: AdyenCheckoutRiskData | null;
	/** The shopper's email address. */
	shopperEmail?: string | null;
	/** The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`. For a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language). */
	shopperLocale?: string | null;
	/** The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program. */
	shopperName?: AdyenCheckoutName | null;
	/** Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
	shopperReference?: string | null;
	/** The text to be shown on the shopper's bank statement. We recommend sending a maximum of 22 characters, otherwise banks might truncate the string. Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**. */
	shopperStatement?: string | null;
	/** Set to **false** to hide the button that lets the shopper remove a stored payment method. */
	showRemovePaymentMethodButton?: boolean | null;
	/** The shopper's social security number. */
	socialSecurityNumber?: string | null;
	/** Boolean value indicating whether the card payment method should be split into separate debit and credit options. */
	splitCardFundingSources?: boolean | null;
	/** An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or… */
	splits?: Array<AdyenCheckoutSplit> | null;
	/** Status of the payment link. Possible values: * **active**: The link can be used to make payments. * **expired**: The expiry date for the payment link has passed. Shoppers can no longer use the link to make payments. * **completed**: The shopper completed the payment. * **paymentPending**: The… */
	status?: string | null;
	/** The physical store, for which this payment is processed. */
	store?: string | null;
	/** Indicates if the details of the payment method will be stored for the shopper. Possible values: * **disabled** – No details will be stored (default). * **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their… */
	storePaymentMethodMode?: string | null;
	/** The shopper's telephone number. The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that… */
	telephoneNumber?: string | null;
	/** A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area. */
	themeId?: string | null;
	/** The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024. */
	threeDS2RequestData?: AdyenCheckoutCheckoutSessionThreeDS2RequestData | null;
	/** The date when the payment link status was updated. [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**. */
	updatedAt?: string | null;
	/** The URL at which the shopper can complete the payment. */
	url?: string | null;
};

export type AdyenCheckoutPaymentMethod = {
	/** A list of apps for this payment method. */
	apps?: Array<AdyenCheckoutPaymentMethodUPIApps> | null;
	/** Brand for the selected gift card. For example: plastix, hmclub. */
	brand?: string | null;
	/** List of possible brands. For example: visa, mc. */
	brands?: Array<string> | null;
	/** The configuration of the payment method. */
	configuration?: { [key: string]: string } | null;
	/** The funding source of the payment method. */
	fundingSource?: string | null;
	/** The group where this payment method belongs to. */
	group?: AdyenCheckoutPaymentMethodGroup | null;
	/** All input details to be provided to complete the payment with this payment method. */
	inputDetails?: Array<AdyenCheckoutInputDetail> | null;
	/** A list of issuers for this payment method. */
	issuers?: Array<AdyenCheckoutPaymentMethodIssuer> | null;
	/** The displayable name of this payment method. */
	name?: string | null;
	/** Indicates whether this payment method should be promoted or not. */
	promoted?: boolean | null;
	/** The unique payment method code. */
	type?: string | null;
};

export type AdyenCheckoutPaymentMethodGroup = {
	/** The name of the group. */
	name?: string | null;
	/** Echo data to be used if the payment method is displayed as part of this group. */
	paymentMethodData?: string | null;
	/** The unique code of the group. */
	type?: string | null;
};

export type AdyenCheckoutPaymentMethodIssuer = {
	/** A boolean value indicating whether this issuer is unavailable. Can be `true` whenever the issuer is offline. */
	disabled?: boolean | null;
	/** The unique identifier of this issuer, to submit in requests to /payments. */
	id?: string | null;
	/** A localized name of the issuer. */
	name?: string | null;
};

export type AdyenCheckoutPaymentMethodUPIApps = {
	/** The app identifier information containing iOS scheme and Android package ID. */
	appIdentifierInfo?: AdyenCheckoutAppIdentifierInfo | null;
	/** The unique identifier of this app, to submit in requests to /payments. */
	id?: string | null;
	/** A localized name of the app. */
	name?: string | null;
};

export type AdyenCheckoutPaymentMethodsResponse = {
	/** Detailed list of payment methods required to generate payment forms. */
	paymentMethods?: Array<AdyenCheckoutPaymentMethod> | null;
	/** List of all stored payment methods. */
	storedPaymentMethods?: Array<AdyenCheckoutStoredPaymentMethod> | null;
};

export type AdyenCheckoutPaymentRefundResponse = {
	/** The refund amount. */
	amount?: AdyenCheckoutAmount | null;
	/** This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund. */
	capturePspReference?: string | null;
	/** Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment). > This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip. */
	lineItems?: Array<AdyenCheckoutLineItem> | null;
	/** The merchant account that is used to process the payment. */
	merchantAccount?: string | null;
	/** Your reason for the refund request. */
	merchantRefundReason?: string | null;
	/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to refund. */
	paymentPspReference?: string | null;
	/** Adyen's 16-character reference associated with the refund request. */
	pspReference?: string | null;
	/** Your reference for the refund request. */
	reference?: string | null;
	/** An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or… */
	splits?: Array<AdyenCheckoutSplit> | null;
	/** The status of your request. This will always have the value **received**. */
	status?: string | null;
	/** The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area. Otherwise, you get an error and the refund fails. */
	store?: string | null;
};

export type AdyenCheckoutPaymentResponse = {
	/** Action to be taken for completing the payment. */
	action?:
		| (
				| AdyenCheckoutCheckoutAwaitAction
				| AdyenCheckoutCheckoutBankTransferAction
				| AdyenCheckoutCheckoutDelegatedAuthenticationAction
				| AdyenCheckoutCheckoutNativeRedirectAction
				| AdyenCheckoutCheckoutQrCodeAction
				| AdyenCheckoutCheckoutRedirectAction
				| AdyenCheckoutCheckoutSDKAction
				| AdyenCheckoutCheckoutThreeDS2Action
				| AdyenCheckoutCheckoutVoucherAction
		  )
		| null;
	/** Contains additional information about the payment. Some data fields are included only if you select them first: Go to **Customer Area** > **Developers** > **Additional data**. */
	additionalData?: { [key: string]: string } | null;
	/** Authorised amount in the transaction. */
	amount?: AdyenCheckoutAmount | null;
	/** Donation Token containing payment details for Adyen Giving. */
	donationToken?: string | null;
	/** The fraud result properties of the payment. */
	fraudResult?: AdyenCheckoutFraudResult | null;
	/** The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens… */
	merchantReference?: string | null;
	/** Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`. */
	opi?: AdyenCheckoutOpiResponse | null;
	/** Contains updated information regarding the order in case order information was provided in the request. */
	order?: AdyenCheckoutCheckoutOrderResponse | null;
	/** Details about the payment method used in the transaction. Only returned if `resultCode` is **Authorised**. */
	paymentMethod?: AdyenCheckoutResponsePaymentMethod | null;
	/** The object that contains the validation outcomes. Only returned if `resultCode` is **Authorised** and if you have requested a payment validation in the request. */
	paymentValidations?: AdyenCheckoutPaymentValidationsResponse | null;
	/** Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request. > For payment methods that require a redirect or additional action, you will get this value in the `/payments/details` response. */
	pspReference?: string | null;
	/** If the payment's authorisation is refused or an error occurs during authorisation, this field holds Adyen's mapped reason for the refusal or a description of the error. When a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values. For more information,… */
	refusalReason?: string | null;
	/** Code that specifies the refusal reason. For more information, see [Authorisation refusal reasons](https://docs.adyen.com/development-resources/refusal-reasons). */
	refusalReasonCode?: string | null;
	/** The result of the payment. For more information, see [Result codes](https://docs.adyen.com/online-payments/payment-result-codes). Possible values: * **AuthenticationFinished** – The payment has been successfully authenticated with 3D Secure 2. Returned for 3D Secure 2 authentication-only… */
	resultCode?: string | null;
	/** Response of the 3D Secure 2 authentication. */
	threeDS2ResponseData?: AdyenCheckoutThreeDS2ResponseData | null;
	/** Result of the 3D Secure 2 authentication. */
	threeDS2Result?: AdyenCheckoutThreeDS2Result | null;
	/** When non-empty, contains a value that you must submit to the `/payments/details` endpoint as `paymentData`. */
	threeDSPaymentData?: string | null;
};

export type AdyenCheckoutPaymentReversalResponse = {
	/** The merchant account that is used to process the payment. */
	merchantAccount?: string | null;
	/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment to reverse. */
	paymentPspReference?: string | null;
	/** Adyen's 16-character reference associated with the reversal request. */
	pspReference?: string | null;
	/** Your reference for the reversal request. */
	reference?: string | null;
	/** The status of your request. This will always have the value **received**. */
	status?: string | null;
};

export type AdyenCheckoutPaymentValidationsNameResponse = {
	/** Contains the raw response(s) returned by the scheme for the name validation. */
	rawResponse?: AdyenCheckoutPaymentValidationsNameResultRawResponse | null;
	/** Contains the scheme-agnostic match values returned by Adyen. */
	result?: AdyenCheckoutPaymentValidationsNameResultResponse | null;
	/** Informs you if the name validation was performed. Possible values: **performed**, **notPerformed**, **notSupported** */
	status?: string | null;
};

export type AdyenCheckoutPaymentValidationsNameResultRawResponse = {
	/** The raw first name validation result that Adyen received from the scheme. First name validation result is only returned for Visa. */
	firstName?: string | null;
	/** The raw full name validation result that Adyen received from the scheme. Full name is the only field that is validated for Mastercard */
	fullName?: string | null;
	/** The raw last name validation result that Adyen received from the scheme. Last name validation result is only returned for Visa. */
	lastName?: string | null;
	/** The raw middle name validation result that Adyen received from the scheme. Middle name validation result is only returned for Visa. */
	middleName?: string | null;
	/** The raw name validation status value that Adyen received from the scheme. Only returned for Visa. */
	status?: string | null;
};

export type AdyenCheckoutPaymentValidationsNameResultResponse = {
	/** Informs you if the first name your shopper provided matches the cardholder first name on file at the issuing bank. The first name is only validated for Visa. Possible values: **match**, **partialMatch**, **noMatch** */
	firstName?: string | null;
	/** Informs you if the full name your shopper provided matches the cardholder name on file at the issuing bank. The full name is the only field that is validated for Mastercard. Possible values: **match**, **partialMatch**, **noMatch** */
	fullName?: string | null;
	/** Informs you if the last name your shopper provided matches the cardholder last name on file at the issuing bank. The last name is only validated for Visa. Possible values: **match**, **partialMatch**, **noMatch** */
	lastName?: string | null;
	/** Informs you if the middle name your shopper provided matches the cardholder middle name on file at the issuing bank. The middle name is only validated for Visa. Possible values: **match**, **partialMatch**, **noMatch** */
	middleName?: string | null;
};

export type AdyenCheckoutPaymentValidationsResponse = {
	/** Object that contains the status and outcomes of the [name validation](https://docs.adyen.com/payment-methods/cards/name-validation). */
	name?: AdyenCheckoutPaymentValidationsNameResponse | null;
};

export type AdyenCheckoutPaypalUpdateOrderResponse = {
	/** The updated paymentData. */
	paymentData?: string | null;
	/** The status of the request. This indicates whether the order was successfully updated with PayPal. */
	status?: string | null;
};

export type AdyenCheckoutPhone = {
	/** Country code. Length: 1–3 digits. */
	cc?: string | null;
	/** Subscriber number. Length: 4-15 digits. */
	subscriber?: string | null;
};

export type AdyenCheckoutPickupInfo = {
	/** The city where the car is rented. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.locationCity` */
	city?: string | null;
	/** The country where the car is rented, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. * maxLength: 2 characters * **additionalData key:** `carRental.locationCountry` */
	countryCode?: string | null;
	/** The pick-up date. * minLength: 10 characters * maxLength: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `carRental.checkOutDate` */
	date?: string | null;
	/** The state or province where the car is rented. * maxLength: 3 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.locationStateProvince` */
	stateOrProvince?: string | null;
};

export type AdyenCheckoutPlatformChargebackLogic = {
	/** The method of handling the chargeback. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**. */
	behavior?: string | null;
	/** The unique identifier of the balance account to which the chargeback fees are booked. By default, the chargeback fees are booked to your liable balance account. */
	costAllocationAccount?: string | null;
	/** The unique identifier of the balance account against which the disputed amount is booked. Required if `behavior` is **deductFromOneBalanceAccount**. */
	targetAccount?: string | null;
};

export type AdyenCheckoutRemittancePurpose = string;

export type AdyenCheckoutRentalSurcharges = {
	/** The fuel charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `carRental.fuelCharges` */
	fuel?: number | null;
	/** Any insurance charges associated with the rental, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `carRental.insuranceCharges` */
	insurance?: number | null;
	/** The charge for not returning a car to the original rental location, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `carRental.oneWayDropOffCharges` */
	oneWayDropOff?: number | null;
};

export type AdyenCheckoutResponsePaymentMethod = {
	/** The card brand that the shopper used to pay. Only returned if `paymentMethod.type` is **scheme**. */
	brand?: string | null;
	/** The `paymentMethod.type` value used in the request. */
	type?: string | null;
};

export type AdyenCheckoutResult = string;

export type AdyenCheckoutReturnInfo = {
	/** The city where the car must be returned. * Format: ASCII * maxLength: 18 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.returnCity` */
	city?: string | null;
	/** The country where the car must be returned, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. * maxLength: 2 characters * **additionalData key:** `carRental.returnCountry` */
	countryCode?: string | null;
	/** The date by which the car must be returned. * minLength: 10 characters * maxLength: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `carRental.returnDate` */
	date?: string | null;
	/** The agency code, phone number, or address abbreviation. * Format: ASCII * maxLength: 10 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.returnLocationId` */
	locationId?: string | null;
	/** The state or province where the car must be returned. * Format: ASCII * maxLength: 3 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `carRental.returnStateProvince` */
	stateOrProvince?: string | null;
};

export type AdyenCheckoutRiskData = {
	/** Contains client-side data, like the device fingerprint, cookies, and specific browser settings. */
	clientData?: string | null;
	/** Any custom fields used as part of the input to configured risk rules. */
	customFields?: { [key: string]: string } | null;
	/** An integer value that is added to the normal fraud score. The value can be either positive or negative. */
	fraudOffset?: number | null;
	/** The risk profile to assign to this payment. When left empty, the merchant-level account's default risk profile will be applied. */
	profileReference?: string | null;
};

export type AdyenCheckoutRoom = {
	/** The total number of nights the room is booked for. * Format: Numeric * Must be a number between 1 and 99 * **additionalData key:** `lodging.room[N].numberOfNights` */
	numberOfNights?: number | null;
	/** Room rate per night, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `lodging.room[N].rate` */
	rate?: number | null;
};

export type AdyenCheckoutSessionResultResponse = {
	/** Contains additional information about the payment. Some fields are included only if you enable them. To enable these fields in your Customer Area, go to **Developers** > **Additional data**. */
	additionalData?: { [key: string]: string } | null;
	/** A unique identifier of the session. */
	id?: string | null;
	/** A list of all authorised payments done for this session. */
	payments?: Array<AdyenCheckoutPayment> | null;
	/** The unique reference that you provided in the original `/sessions` request. This identifies the payment and is used in all communication with you about the payment status. */
	reference?: string | null;
	/** The status of the session. The status included in the response doesn't get updated. Don't make the request again to check for payment status updates. Possible values: * **completed**: the shopper completed the payment, and the payment was authorized. * **paymentPending**: the shopper is in the… */
	status?: string | null;
};

export type AdyenCheckoutShopperInteractionDevice = {
	/** Locale on the shopper interaction device. */
	locale?: string | null;
	/** Operating system running on the shopper interaction device. */
	os?: string | null;
	/** Version of the operating system on the shopper interaction device. */
	osVersion?: string | null;
};

export type AdyenCheckoutShopperName = {
	/** The first name. */
	firstName?: string | null;
	/** The last name. */
	lastName?: string | null;
};

export type AdyenCheckoutSplit = {
	/** The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**. * [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The… */
	account?: string | null;
	/** The amount of the split item. * Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms). * Required if `type` is **BalanceAccount**, **Commission**, **Surcharge**, **Default**, or **VAT** in your [Balance… */
	amount?: AdyenCheckoutSplitAmount | null;
	/** Your description for the split item. */
	description?: string | null;
	/** Your unique reference for the part of the payment booked to the specified `account`. This is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance… */
	reference?: string | null;
	/** The part of the payment you want to book to the specified `account`. Possible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): * **BalanceAccount**: Books part of the payment (specified in `amount`) to the specified `account`. * Transaction fees types that you… */
	type?: string | null;
};

export type AdyenCheckoutSplitAmount = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency. */
	currency?: string | null;
	/** The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	value?: number | null;
};

export type AdyenCheckoutStandalonePaymentCancelResponse = {
	/** The merchant account that is used to process the payment. */
	merchantAccount?: string | null;
	/** The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment to cancel. */
	paymentReference?: string | null;
	/** Adyen's 16-character reference associated with the cancel request. */
	pspReference?: string | null;
	/** Your reference for the cancel request. */
	reference?: string | null;
	/** The status of your request. This will always have the value **received**. */
	status?: string | null;
};

export type AdyenCheckoutStoredPaymentMethod = {
	/** The bank account number (without separators). */
	bankAccountNumber?: string | null;
	/** The location id of the bank. The field value is `nil` in most cases. */
	bankLocationId?: string | null;
	/** The brand of the card. */
	brand?: string | null;
	/** The shopper’s Cash App Pay Cashtag. */
	cashtag?: string | null;
	/** The two-digit month when the card expires */
	expiryMonth?: string | null;
	/** The last two digits of the year the card expires. For example, **22** for the year 2022. */
	expiryYear?: string | null;
	/** The token issued by an external tokenization service representing the shopper's payment method */
	externalToken?: string | null;
	/** The name of the payment method holder. */
	holderName?: string | null;
	/** The IBAN of the bank account. */
	iban?: string | null;
	/** A unique identifier of this stored payment method. */
	id?: string | null;
	/** The shopper’s issuer account label */
	label?: string | null;
	/** The last four digits of the PAN. */
	lastFour?: string | null;
	/** The display name of the stored payment method. */
	name?: string | null;
	/** Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa. This contains either the Mastercard Trace ID or the Visa Transaction ID. */
	networkTxReference?: string | null;
	/** The name of the bank account holder. */
	ownerName?: string | null;
	/** The shopper’s email address. */
	shopperEmail?: string | null;
	/** The supported recurring processing models for this stored payment method. */
	supportedRecurringProcessingModels?: Array<string> | null;
	/** The supported shopper interactions for this stored payment method. */
	supportedShopperInteractions?: Array<string> | null;
	/** The type of payment method. */
	type?: string | null;
};

export type AdyenCheckoutStoredPaymentMethodResource = {
	/** The alias of the credit card number. Applies only to recurring contracts storing credit card details */
	alias?: string | null;
	/** The alias type of the credit card number. Applies only to recurring contracts storing credit card details. */
	aliasType?: string | null;
	/** The billing address associated with the stored payment method. */
	billingAddress?: AdyenCheckoutAddress | null;
	/** The brand of the card. */
	brand?: string | null;
	/** The bank identification number (BIN) of the card. */
	cardBin?: string | null;
	/** The date when the recurring details were created. */
	createdAt?: string | null;
	/** The month the card expires. */
	expiryMonth?: string | null;
	/** The last two digits of the year the card expires. For example, **22** for the year 2022. */
	expiryYear?: string | null;
	/** The response code returned by an external system (for example after a provisioning operation). */
	externalResponseCode?: string | null;
	/** The token reference of a linked token in an external system (for example a network token reference). */
	externalTokenReference?: string | null;
	/** The PSP reference of the first payment that created this recurring detail. */
	firstPspReference?: string | null;
	/** The unique payment method code. */
	holderName?: string | null;
	/** The IBAN of the bank account. */
	iban?: string | null;
	/** A unique identifier of this stored payment method. */
	id?: string | null;
	/** The name of the issuer of token or card. */
	issuerName?: string | null;
	/** The last four digits of the PAN. */
	lastFour?: string | null;
	/** Mandate details for the stored payment method. */
	mandate?: AdyenCheckoutTokenMandate | null;
	/** The display name of the stored payment method. */
	name?: string | null;
	/** Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa. This contains either the Mastercard Trace ID or the Visa Transaction ID. */
	networkTxReference?: string | null;
	/** Oracle Payment Interface (OPI) response fields such as `transToken` and `issuerId`. */
	opi?: AdyenCheckoutOpiResponse | null;
	/** The name of the bank account holder. */
	ownerName?: string | null;
	/** The shopper’s email address. */
	shopperEmail?: string | null;
	/** Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
	shopperReference?: string | null;
	/** Defines a recurring payment type. Allowed values: * `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule. * `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable one-click or omnichannel journeys, or simply to streamline… */
	supportedRecurringProcessingModels?: Array<string> | null;
	/** The type of payment method. */
	type?: string | null;
};

export type AdyenCheckoutSubInputDetail = {
	/** Configuration parameters for the required input. */
	configuration?: { [key: string]: string } | null;
	/** In case of a select, the items to choose from. */
	items?: Array<AdyenCheckoutItem> | null;
	/** The value to provide in the result. */
	key?: string | null;
	/** True if this input is optional to provide. */
	optional?: boolean | null;
	/** The type of the required input. */
	type?: string | null;
	/** The value can be pre-filled, if available. */
	value?: string | null;
};

export type AdyenCheckoutSubMerchant = {
	/** The city of the sub-merchant's address. * Format: Alphanumeric * Maximum length: 13 characters */
	city?: string | null;
	/** The three-letter country code of the sub-merchant's address. For example, **BRA** for Brazil. * Format: [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) * Fixed length: 3 characters */
	country?: string | null;
	/** The sub-merchant's 4-digit Merchant Category Code (MCC). * Format: Numeric * Fixed length: 4 digits */
	mcc?: string | null;
	/** The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement. * Format: Alphanumeric * Maximum length: 22 characters */
	name?: string | null;
	/** The tax ID of the sub-merchant. * Format: Numeric * Fixed length: 11 digits for the CPF or 14 digits for the CNPJ */
	taxId?: string | null;
};

export type AdyenCheckoutSubMerchantInfo = {
	/** Required for transactions performed by registered payment facilitators. The sub-merchant's address. */
	address?: AdyenCheckoutBillingAddress | null;
	/** Required for transactions performed by registered payment facilitators. The amount of the payment corresponding to each sub-merchant. This value will be different than the request amount if shopper is purchasing items at different sub-merchants' shops. */
	amount?: AdyenCheckoutAmount | null;
	/** Required for transactions performed by registered payment facilitators. The email associated with the sub-merchant's account. */
	email?: string | null;
	/** Required for transactions performed by registered payment facilitators. A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. * Format: Alphanumeric * Maximum length: 15 characters */
	id?: string | null;
	/** Required for transactions performed by registered payment facilitators. The sub-merchant's 4-digit Merchant Category Code (MCC). * Format: Numeric * Fixed length: 4 digits */
	mcc?: string | null;
	/** Required for transactions performed by registered payment facilitators. The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement. Exception: for acquirers in Brazil, this value does not overwrite the… */
	name?: string | null;
	/** Required for transactions performed by registered payment facilitators. The phone number associated with the sub-merchant's account. */
	phoneNumber?: string | null;
	registeredSince?: string | null;
	/** Required for transactions performed by registered payment facilitators. The tax ID of the sub-merchant. * Format: Numeric * Fixed length: 11 digits for the CPF or 14 digits for the CNPJ */
	taxId?: string | null;
	/** Required for transactions performed by registered payment facilitators. The sub-merchant's URL on the platform, i.e. the sub-merchant's shop. */
	url?: string | null;
};

export type AdyenCheckoutSublimitStatus = string;

export type AdyenCheckoutTaxAmount = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount. */
	currency?: string | null;
	/** The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units). */
	value?: number | null;
};

export type AdyenCheckoutTaxCalculation = {
	/** The merchant account identifier, with which you want to process the transaction. */
	merchantAccount?: string | null;
	/** The tax country, calculation type, and LRS declarations from the request. */
	taxCalculationContext?: AdyenCheckoutTaxCalculationContext | null;
	/** The individual tax components calculated by Adyen. */
	taxCalculations?: Array<AdyenCheckoutTaxCalculationComponent> | null;
	/** The taxable amount from the request, before tax. */
	taxableAmount?: AdyenCheckoutTaxAmount | null;
	/** The sum of `taxableAmount` and `totalTaxAmount`. Use this amount as `amount` in `/payments`. */
	totalAmount?: AdyenCheckoutTaxAmount | null;
	/** The sum of the individual tax amounts in `taxCalculations`. */
	totalTaxAmount?: AdyenCheckoutTaxAmount | null;
};

export type AdyenCheckoutTaxCalculationComponent = {
	/** The calculated tax amount of this component. */
	taxAmount?: AdyenCheckoutTaxAmount | null;
	/** The type of tax calculated. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source. */
	type?: AdyenCheckoutCalculationType | null;
};

export type AdyenCheckoutTaxCalculationContext = {
	/** The type of tax calculation. Supported value: **lrsTcs**, the Indian Liberalised Remittance Scheme Tax Collected at Source. */
	calculationType?: AdyenCheckoutCalculationType | null;
	/** The shopper's declarations for the Indian Liberalised Remittance Scheme (LRS). */
	lrs?: AdyenCheckoutLrsContext | null;
	/** The two-letter country code governing tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**. */
	taxCountryCode?: string | null;
};

export type AdyenCheckoutTaxIdentificationType = string;

export type AdyenCheckoutTemporaryServices = {
	/** The name or ID of the person working in a temporary capacity. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `enhancedSchemeData.employeeName` */
	employeeName?: string | null;
	/** The billing period end date. * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `enhancedSchemeData.tempWeekEnding` */
	endDate?: string | null;
	/** The hourly rate for the temporary services, in [minor units](https://docs.adyen.com/development-resources/currency-codes). * For example, 2000 means USD 20.00. * Encoding: Numeric * Max value: 10000000000 * **additionalData key:** `enhancedSchemeData.regularHoursRate` */
	hourRate?: number | null;
	/** The number of hours worked during the billing period. * Format: Numeric * **additionalData key:** `enhancedSchemeData.regularHoursWorked` */
	hoursWorked?: number | null;
	/** The job description of the person working in a temporary capacity. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `enhancedSchemeData.jobDescription` */
	jobDescription?: string | null;
	/** The name of the person requesting the temporary services. * Format: ASCII * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `enhancedSchemeData.requestName` */
	serviceRequestor?: string | null;
	/** The billing period start date. * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `enhancedSchemeData.tempStartDate` */
	startDate?: string | null;
};

export type AdyenCheckoutThirdPartyTokenRedundancyInfo = {
	/** Request-specific parameter values to populate the template placeholders. Each key must match a placeholder defined in the template referenced by `requestTemplateCode`. */
	requestParameters?: { [key: string]: string } | null;
	/** Identifier for the third-party token request template configured in your Adyen account. This template defines the structure and endpoint for token requests. */
	requestTemplateCode?: string | null;
};

export type AdyenCheckoutThreeDS2ResponseData = {
	acsChallengeMandated?: string | null;
	acsOperatorID?: string | null;
	acsReferenceNumber?: string | null;
	acsSignedContent?: string | null;
	acsTransID?: string | null;
	acsURL?: string | null;
	authenticationType?: string | null;
	cardHolderInfo?: string | null;
	cavvAlgorithm?: string | null;
	challengeIndicator?: string | null;
	dsReferenceNumber?: string | null;
	dsTransID?: string | null;
	exemptionIndicator?: string | null;
	messageVersion?: string | null;
	riskScore?: string | null;
	sdkEphemPubKey?: string | null;
	threeDSServerTransID?: string | null;
	transStatus?: string | null;
	transStatusReason?: string | null;
};

export type AdyenCheckoutThreeDS2Result = {
	/** The `authenticationValue` value as defined in the 3D Secure 2 specification. */
	authenticationValue?: string | null;
	/** The algorithm used by the ACS to calculate the authentication value, only for Cartes Bancaires integrations. */
	cavvAlgorithm?: string | null;
	/** Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata). */
	challengeCancel?: string | null;
	/** The `dsTransID` value as defined in the 3D Secure 2 specification. */
	dsTransID?: string | null;
	/** The `eci` value as defined in the 3D Secure 2 specification. */
	eci?: string | null;
	/** Indicates the exemption type that was applied by the issuer to the authentication, if exemption applied. Allowed values: * `lowValue` * `secureCorporate` * `trustedBeneficiary` * `transactionRiskAnalysis` */
	exemptionIndicator?: string | null;
	/** The `messageVersion` value as defined in the 3D Secure 2 specification. */
	messageVersion?: string | null;
	/** Risk score calculated by Cartes Bancaires Directory Server (DS). */
	riskScore?: string | null;
	/** Indicates whether a challenge is requested for this transaction. Possible values: * **01** — No preference * **02** — No challenge requested * **03** — Challenge requested (3DS Requestor preference) * **04** — Challenge requested (Mandate) * **05** — No challenge (transactional risk analysis is… */
	threeDSRequestorChallengeInd?: string | null;
	/** The `threeDSServerTransID` value as defined in the 3D Secure 2 specification. */
	threeDSServerTransID?: string | null;
	/** The `timestamp` value of the 3D Secure 2 authentication. */
	timestamp?: string | null;
	/** The `transStatus` value as defined in the 3D Secure 2 specification. */
	transStatus?: string | null;
	/** Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values). */
	transStatusReason?: string | null;
	/** The `whiteListStatus` value as defined in the 3D Secure 2 specification. */
	whiteListStatus?: string | null;
};

export type AdyenCheckoutThreeDSRequestData = {
	/** Dimensions of the 3DS2 challenge window to be displayed to the cardholder. Possible values: * **01** - size of 250x400 * **02** - size of 390x400 * **03** - size of 500x600 * **04** - size of 600x400 * **05** - Fullscreen */
	challengeWindowSize?: string | null;
	/** Required to trigger the [data-only flow](https://docs.adyen.com/online-payments/3d-secure/data-only/). When set to **true**, forces the 3D Secure 2 data-only flow for all transactions where it is possible. */
	dataOnly?: string | null;
	/** Indicates if [native 3D Secure authentication](https://docs.adyen.com/online-payments/3d-secure/native-3ds2) should be triggered when available. Adyen can still select to fallback to the redirect flow to optimize authorization rates and improve the shopper's experience. Possible values: *… */
	nativeThreeDS?: string | null;
	/** The version of 3D Secure to use. Possible values: * **2.1.0** * **2.2.0** */
	threeDSVersion?: string | null;
};

export type AdyenCheckoutThreeDSecureData = {
	/** In 3D Secure 2, this is the `transStatus` from the challenge result. If the transaction was frictionless, omit this parameter. */
	authenticationResponse?: string | null;
	/** The cardholder authentication value (base64 encoded, 20 bytes in a decoded form). */
	cavv?: string | null;
	/** The CAVV algorithm used. Include this only for 3D Secure 1. */
	cavvAlgorithm?: string | null;
	/** Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. For possible values, refer to [3D Secure API reference](https://docs.adyen.com/online-payments/3d-secure/api-reference#mpidata). */
	challengeCancel?: string | null;
	/** In 3D Secure 2, this is the `transStatus` from the `ARes`. */
	directoryResponse?: string | null;
	/** Supported for 3D Secure 2. The unique transaction identifier assigned by the Directory Server (DS) to identify a single transaction. */
	dsTransID?: string | null;
	/** The electronic commerce indicator. */
	eci?: string | null;
	/** Risk score calculated by Directory Server (DS). Required for Cartes Bancaires integrations. */
	riskScore?: string | null;
	/** The version of the 3D Secure protocol. */
	threeDSVersion?: string | null;
	/** Network token authentication verification value (TAVV). The network token cryptogram. */
	tokenAuthenticationVerificationValue?: string | null;
	/** Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values). */
	transStatusReason?: string | null;
	/** Supported for 3D Secure 1. The transaction identifier (Base64-encoded, 20 bytes in a decoded form). */
	xid?: string | null;
};

export type AdyenCheckoutTicket = {
	/** The address of the organization that issued the ticket. * minLength: 0 characters * maxLength: 16 characters * **additionalData key:** `airline.ticket_issue_address` */
	issueAddress?: string | null;
	/** The date that the ticket was issued to the passenger. * minLength: 10 characters * maxLength: 10 characters * Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): yyyy-MM-dd * **additionalData key:** `airline.issue_date` */
	issueDate?: string | null;
	/** The ticket's unique identifier. * minLength: 1 character * maxLength: 15 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.ticket_number` */
	number?: string | null;
};

export type AdyenCheckoutTokenMandate = {
	/** The type of account identifier for the masked account number. */
	accountIdType?: string | null;
	/** The billing amount (in minor units) of the recurring transactions. */
	amount?: string | null;
	/** The limitation rule of the billing amount. Possible values: * **max**: The transaction amount can not exceed the `amount`. * **exact**: The transaction amount should be the same as the `amount`. */
	amountRule?: string | null;
	/** The rule to specify the period, within which the recurring debit can happen, relative to the mandate recurring date. Possible values: * **on**: On a specific date. * **before**: Before and on a specific date. * **after**: On and after a specific date. */
	billingAttemptsRule?: string | null;
	/** The number of the day, on which the recurring debit can happen. Should be within the same calendar month as the mandate recurring date. Possible values: 1-31 based on the `frequency`. */
	billingDay?: string | null;
	/** The number of transactions that can be performed within the given frequency. */
	count?: string | null;
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). */
	currency?: string | null;
	/** End date of the billing plan, in YYYY-MM-DD format. */
	endsAt?: string | null;
	/** The frequency with which a shopper should be charged. Possible values: **adhoc**, **daily**, **weekly**, **biWeekly**, **monthly**, **quarterly**, **halfYearly**, **yearly**. */
	frequency?: string | null;
	/** The unique identifier of the mandate. */
	mandateId?: string | null;
	/** The masked account number associated with the mandate. */
	maskedAccountId?: string | null;
	/** For a billing plan where the payment amounts are variable, the minimum amount to charge the shopper for each recurring payment. When a shopper approves the billing plan, they can also specify a maximum amount in their banking app. */
	minAmount?: string | null;
	/** The previous value of the `mandateId`, if the scheme has replaced it. For UPI mandates, the `mandateId` is the Unique Mandate Number (UMN), which the scheme replaces when the mandate moves to another payment provider. In that case, this field holds the UMN the mandate was registered with before… */
	previousMandateId?: string | null;
	/** The provider-specific identifier for this mandate. */
	providerId?: string | null;
	/** The purpose code the mandate is registered with at the scheme. Possible values for UPI mandates: * **14**: The mandate can only be debited by the payment provider that registered it. * **AZ**: The mandate can be debited by any payment provider. */
	purposeCode?: string | null;
	/** For a billing plan where the payment amount is fixed, the amount the shopper will be charged for each recurring payment. */
	recurringAmount?: string | null;
	/** The text that will be shown on the shopper's bank statement for the recurring payments. We recommend to add a descriptive text about the subscription to let your shoppers recognize your recurring payments. Maximum length: 35 characters. */
	recurringStatement?: string | null;
	/** Additional remarks or notes about the mandate. */
	remarks?: string | null;
	/** When set to true, you can retry for failed recurring payments. The default value is true. */
	retryPolicy?: string | null;
	/** Start date of the billing plan, in YYYY-MM-DD format. By default, the transaction date. */
	startsAt?: string | null;
	/** The status of the mandate. Examples : active, revoked, completed, expired */
	status?: string | null;
	/** The transaction variant used for this mandate. */
	txVariant?: string | null;
};

export type AdyenCheckoutTravelAgency = {
	/** The unique identifier from IATA or ARC for the travel agency that issues the ticket. * Encoding: ASCII * minLength: 1 character * maxLength: 8 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.travel_agency_code` */
	code?: string | null;
	/** The name of the travel agency. * Encoding: ASCII * minLength: 1 character * maxLength: 25 characters * Must not start with a space or be all spaces. * Must not be all zeros. * **additionalData key:** `airline.travel_agency_name` */
	name?: string | null;
};

export type AdyenCheckoutValidateShopperIdResponse = {
	/** Reason for the result. */
	reason?: string | null;
	/** Result of the validation. Ex: valid, invalid, unknown */
	result?: AdyenCheckoutResult | null;
};

export type AdyenCheckoutVerifiedShopperTaxIdentification = {
	/** The masked name of the tax identification holder. The full name is not returned. */
	maskedName?: string | null;
	/** The two-letter country code governing the shopper's tax processing, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Supported value: **IN**. */
	taxCountryCode?: string | null;
	/** The type of verified tax identification. Supported value: **PAN**, an Indian Permanent Account Number. */
	taxIdentificationType?: AdyenCheckoutTaxIdentificationType | null;
};

export type AdyenCheckoutVerifyShopperTaxIdentificationResponse = {
	/** The human-readable reason for an **INVALID** or **UNKNOWN** verification result. */
	reason?: string | null;
	/** The code for an unsuccessful verification, if available. */
	reasonCode?: string | null;
	/** The result of verifying the shopper's tax identification. Possible results for this endpoint: * **VALID**: verification succeeded. The response includes a token and masked tax identification. * **INVALID**: the tax identification is invalid or unsupported. The response includes a `reason` and no… */
	result?: AdyenCheckoutResult | null;
	/** The unique reference for the verification. Returned only when `result` is **VALID**. */
	taxVerificationReference?: string | null;
	/** The masked representation of the verified tax identification. Returned only when `result` is **VALID**. */
	verifiedShopperTaxIdentification?: AdyenCheckoutVerifiedShopperTaxIdentification | null;
	/** The encrypted and signed token representing a successful verification. Returned only when `result` is **VALID**. Submit this value as `shopperTaxIdentification.verifiedShopperTaxIdentificationToken` in `/payments` with the same `shopperReference` used for verification. */
	verifiedShopperTaxIdentificationToken?: string | null;
};

export type AdyenManagementAccelResponseInfo = {
	/** Indicates the processing flow for the payment method. Possible values: - **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. - **sale**: You do not need to separately… */
	networkProcessingMode?: string | null;
	/** The type of transactions processed over this payment method. Allowed values: - **pos** for in-person payments. - **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. - **ecom** for… */
	processingType?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementAdditionalCommission = {
	/** Unique identifier of the balance account to which the additional commission is booked. */
	balanceAccountId?: string | null;
	/** A fixed commission fee, in minor units. */
	fixedAmount?: number | null;
	/** A variable commission fee, in basis points. */
	variablePercentage?: number | null;
};

export type AdyenManagementAdditionalSettingsResponse = {
	/** Object containing list of event codes for which the notification will not be sent. */
	excludeEventCodes?: Array<string> | null;
	/** Object containing list of event codes for which the notification will be sent. */
	includeEventCodes?: Array<string> | null;
	/** Object containing boolean key-value pairs. The key can be any [standard webhook additional setting](https://docs.adyen.com/development-resources/webhooks/additional-settings), and the value indicates if the setting is enabled. For example, `includeCaptureDelayHours`: **true** means the standard… */
	properties?: { [key: string]: boolean } | null;
};

export type AdyenManagementAddress = {
	/** The name of the city. */
	city?: string | null;
	/** The name of the company. */
	companyName?: string | null;
	/** The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	country?: string | null;
	/** The postal code. */
	postalCode?: string | null;
	/** The state or province as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. Applicable for the following countries: - Australia - Brazil - Canada - India - Mexico - New Zealand - United States */
	stateOrProvince?: string | null;
	/** The name of the street, and the house or building number. */
	streetAddress?: string | null;
	/** Additional address details, if any. */
	streetAddress2?: string | null;
};

export type AdyenManagementAffirmResponseInfo = {
	/** Affirm public API key */
	publicApiKey?: string | null;
};

export type AdyenManagementAfterpayTouchResponseInfo = {
	/** Support Email */
	supportEmail?: string | null;
	/** Support Url */
	supportUrl?: string | null;
};

export type AdyenManagementAlipayPlusResponseInfo = {
	/** The currency used for settlement. */
	settlementCurrencyCode?: string | null;
};

export type AdyenManagementAllowedOrigin = {
	/** References to resources linked to the allowed origin. */
	_links?: AdyenManagementLinks | null;
	/** Domain of the allowed origin. */
	domain?: string | null;
	/** Unique identifier of the allowed origin. */
	id?: string | null;
};

export type AdyenManagementAllowedOriginsResponse = {
	/** List of allowed origins. */
	data?: Array<AdyenManagementAllowedOrigin> | null;
};

export type AdyenManagementAmexResponseInfo = {
	/** Merchant ID (MID) number. */
	midNumber?: string | null;
	/** Indicates whether the Amex Merchant ID is reused from a previously setup Amex payment method. */
	reuseMidNumber?: boolean | null;
	/** The service level (settlement type) of this payment method. Possible values: * **noContract**: Adyen holds the contract with American Express. * **gatewayContract**: American Express receives the settlement and handles disputes, then pays out to you or your sub-merchant directly. *… */
	serviceLevel?: string | null;
};

export type AdyenManagementAncvResponseInfo = {
	/** ANCV [Shop ID](https://static.ancv.com/ddmc/connect/PTL/PAP_PTL_avec_interm%C3%A9diaire_Raccordement_et_Shop_ID.pdf). Format: exactly 8 numeric characters with the first digit set as **1** in the live environment and **9** in the test environment. Example: 10000008. */
	shopId?: string | null;
};

export type AdyenManagementAndroidApp = {
	/** The description that was provided when uploading the app. The description is not shown on the terminal. */
	description?: string | null;
	/** The error code of the Android app with the `status` of either **error** or **invalid**. */
	errorCode?: string | null;
	/** The list of errors of the Android app. */
	errors?: Array<AdyenManagementAndroidAppError> | null;
	/** The unique identifier of the app. */
	id?: string | null;
	/** The app name that is shown on the terminal. */
	label?: string | null;
	/** The package name that uniquely identifies the Android app. */
	packageName?: string | null;
	/** The status of the app. Possible values: * `processing`: the app is being signed and converted to a format that the terminal can handle. * `error`: something went wrong. Check that the app matches the [requirements](https://docs.adyen.com/point-of-sale/android-terminals/app-requirements). *… */
	status?: string | null;
	/** The version number of the app. */
	versionCode?: number | null;
	/** The app version number that is shown on the terminal. */
	versionName?: string | null;
};

export type AdyenManagementAndroidAppError = {
	/** The error code of the Android app with the `status` of either **error** or **invalid**. */
	errorCode?: string | null;
	/** The list of payment terminal models to which the returned `errorCode` applies. */
	terminalModels?: Array<string> | null;
};

export type AdyenManagementAndroidAppsResponse = {
	/** Apps uploaded for Android payment terminals. */
	data?: Array<AdyenManagementAndroidApp> | null;
};

export type AdyenManagementAndroidCertificate = {
	/** The description that was provided when uploading the certificate. */
	description?: string | null;
	/** The file format of the certificate, as indicated by the file extension. For example, **.cert** or **.pem**. */
	extension?: string | null;
	/** The unique identifier of the certificate. */
	id?: string | null;
	/** The file name of the certificate. For example, **mycert**. */
	name?: string | null;
	/** The date when the certificate stops to be valid. */
	notAfter?: string | null;
	/** The date when the certificate starts to be valid. */
	notBefore?: string | null;
	/** The status of the certificate. */
	status?: string | null;
};

export type AdyenManagementAndroidCertificatesResponse = {
	/** Uploaded Android certificates for Android payment terminals. */
	data?: Array<AdyenManagementAndroidCertificate> | null;
};

export type AdyenManagementApiCredential = {
	/** References to resources linked to the API credential. */
	_links?: AdyenManagementApiCredentialLinks | null;
	/** Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration. */
	active?: boolean | null;
	/** List of IP addresses from which your client can make requests. If the list is empty, we allow requests from any IP. If the list is not empty and we get a request from an IP which is not on the list, you get a security error. */
	allowedIpAddresses?: Array<string> | null;
	/** List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential. */
	allowedOrigins?: Array<AdyenManagementAllowedOrigin> | null;
	/** Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations. */
	clientKey?: string | null;
	/** Description of the API credential. */
	description?: string | null;
	/** Unique identifier of the API credential. */
	id?: string | null;
	/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. */
	roles?: Array<string> | null;
	/** The subject DN of the certificate issued by Adyen. */
	subjectDN?: string | null;
	/** The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**. */
	username?: string | null;
};

export type AdyenManagementApiCredentialLinks = {
	/** List of allowed origins. */
	allowedOrigins?: AdyenManagementLinksElement | null;
	/** Company account that the API credential is linked to. Only present for company-level webhooks. */
	company?: AdyenManagementLinksElement | null;
	/** Generates a new API key. When you generate a new one, the existing key remains valid for 24 hours. */
	generateApiKey?: AdyenManagementLinksElement | null;
	/** Generates a new client key, used to authenticate client-side requests. When you generate a new one, the existing key remains valid for 24 hours. */
	generateClientKey?: AdyenManagementLinksElement | null;
	/** The merchant account that the API credential is linked to. Only present for merchant-level API credentials. */
	merchant?: AdyenManagementLinksElement | null;
	/** Link to the resource itself. */
	self?: AdyenManagementLinksElement | null;
};

export type AdyenManagementApplePayResponseInfo = {
	/** The list of merchant domains. For more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live). */
	domains?: Array<string> | null;
};

export type AdyenManagementAssociatedPaymentMethod = {
	/** Indicates whether the payment method is enabled (**true**) or disabled (**false**). */
	enabled?: boolean | null;
	/** The identifier of the payment method. */
	id?: string | null;
	/** Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). For payment method variant **cartebancaire**, method-specific details are returned in the… */
	type?: string | null;
};

export type AdyenManagementBcmcResponseInfo = {
	/** Indicates if [Bancontact mobile](https://docs.adyen.com/payment-methods/bancontact/bancontact-mobile) is enabled. */
	enableBcmcMobile?: boolean | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementBillingEntitiesResponse = {
	/** List of legal entities that can be used for the billing of orders. */
	data?: Array<AdyenManagementBillingEntity> | null;
};

export type AdyenManagementBillingEntity = {
	/** The address details of the billing entity. */
	address?: AdyenManagementAddress | null;
	/** The email address of the billing entity. */
	email?: string | null;
	/** The unique identifier of the billing entity, for use as `billingEntityId` when creating an order. */
	id?: string | null;
	/** The unique name of the billing entity. */
	name?: string | null;
	/** The tax number of the billing entity. */
	taxId?: string | null;
};

export type AdyenManagementBoncardResponseInfo = {
	/** The TerminalID that Boncard assigns to the merchant. Format: 6 to 10 alphanumeric characters. Example: 5Z6G8PV9. */
	terminalId?: string | null;
};

export type AdyenManagementCardholderReceipt = {
	/** The structure of the header to show on the shopper receipt. You can define the order of one or two header lines and blank lines. For example, **header1,header2,filler**. The text of the header lines is defined in the Customer Area under **In-person payments** > **Terminal settings** >… */
	headerForAuthorizedReceipt?: string | null;
};

export type AdyenManagementCarnetResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementCartesBancairesResponseInfo = {
	/** Cartes Bancaires SIRET. Format: 14 digits. */
	siret?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementCertificateSearchResponse = {
	data?: Array<AdyenManagementClientCertificateWithChain> | null;
};

export type AdyenManagementClearpayResponseInfo = {
	/** Support Url */
	supportUrl?: string | null;
};

export type AdyenManagementClientCertificateWithChain = {
	/** Certificate chain with intermediates and Management Certificate Authority Root which excludes the signed client certificate leaf */
	caChain?: Array<string> | null;
	/** The unique identifier of the client certificate */
	id?: string | null;
	/** Signed client certificate as a Base64-encoded DER string */
	leaf?: string | null;
	/** Serial number of client certificate */
	serialNumber?: string | null;
	/** Subject DN (Distinguished Name) of client certificate. Server-generated from `companyId` and `apiCredential`; see the enroll operation for details. */
	subjectDN?: string | null;
};

export type AdyenManagementCommission = {
	/** A fixed commission fee, in minor units. */
	fixedAmount?: number | null;
	/** A variable commission fee, in basis points. */
	variablePercentage?: number | null;
};

export type AdyenManagementCompany = {
	/** References to resources connected with this company. */
	_links?: AdyenManagementCompanyLinks | null;
	/** List of available data centers. Adyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers. */
	dataCenters?: Array<AdyenManagementDataCenter> | null;
	/** Your description for the company account, maximum 300 characters */
	description?: string | null;
	/** The unique identifier of the company account. */
	id?: string | null;
	/** The legal or trading name of the company. */
	name?: string | null;
	/** Your reference to the account */
	reference?: string | null;
	/** The status of the company account. Possible values: * **Active**: Users can log in. Processing and payout capabilities depend on the status of the merchant account. * **Inactive**: Users can log in. Payment processing and payouts are disabled. * **Closed**: The company account is closed and this… */
	status?: string | null;
};

export type AdyenManagementCompanyApiCredential = {
	/** References to resources linked to the API credential. */
	_links?: AdyenManagementApiCredentialLinks | null;
	/** Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration. */
	active?: boolean | null;
	/** List of IP addresses from which your client can make requests. If the list is empty, we allow requests from any IP. If the list is not empty and we get a request from an IP which is not on the list, you get a security error. */
	allowedIpAddresses?: Array<string> | null;
	/** List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential. */
	allowedOrigins?: Array<AdyenManagementAllowedOrigin> | null;
	/** List of merchant accounts that the API credential has explicit access to. If the credential has access to a company, this implies access to all merchant accounts and no merchants for that company will be included. */
	associatedMerchantAccounts?: Array<string> | null;
	/** Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations. */
	clientKey?: string | null;
	/** Description of the API credential. */
	description?: string | null;
	/** Unique identifier of the API credential. */
	id?: string | null;
	/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. */
	roles?: Array<string> | null;
	/** The subject DN of the certificate issued by Adyen. */
	subjectDN?: string | null;
	/** The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**. */
	username?: string | null;
};

export type AdyenManagementCompanyLinks = {
	apiCredentials?: AdyenManagementLinksElement | null;
	/** Link to the resource itself. */
	self?: AdyenManagementLinksElement | null;
	users?: AdyenManagementLinksElement | null;
	webhooks?: AdyenManagementLinksElement | null;
};

export type AdyenManagementCompanyUser = {
	/** References to resources connected with this user. */
	_links?: AdyenManagementLinks | null;
	/** The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user. */
	accountGroups?: Array<string> | null;
	/** Indicates whether this user is active. */
	active?: boolean | null;
	/** Set of apps available to this user */
	apps?: Array<string> | null;
	/** The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user. */
	associatedMerchantAccounts?: Array<string> | null;
	/** The email address of the user. */
	email?: string | null;
	/** The unique identifier of the user. */
	id?: string | null;
	/** The user's full name. */
	name?: AdyenManagementName | null;
	/** The list of [roles](https://docs.adyen.com/account/user-roles) for this user. */
	roles?: Array<string> | null;
	/** The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**. */
	timeZoneCode?: string | null;
	/** The username for this user. */
	username?: string | null;
};

export type AdyenManagementConfiguration = {
	/** Payment method, like **eftpos_australia** or **mc**. See the [possible values](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). */
	brand?: string | null;
	/** Set to **true** to apply surcharges only to commercial/business cards. */
	commercial?: boolean | null;
	/** The country/region of the card issuer. If used, the surcharge settings only apply to the card issued in that country/region. */
	country?: Array<string> | null;
	/** Currency and percentage or amount of the surcharge. */
	currencies?: Array<AdyenManagementCurrency> | null;
	/** Funding source. Possible values: * **Credit** * **Debit** */
	sources?: Array<string> | null;
};

export type AdyenManagementConnectivity = {
	/** Indicates the status of the SIM card in the payment terminal. Can be updated and received only at terminal level, and only for models that support cellular connectivity. Possible values: * **ACTIVATED**: the SIM card is activated. Cellular connectivity may still need to be enabled on the… */
	simcardStatus?: string | null;
	/** The list of local and public URLs to send notifications to when using local integrations. */
	terminalIPAddressURL?: AdyenManagementEventUrl | null;
};

export type AdyenManagementContact = {
	/** The individual's email address. */
	email?: string | null;
	/** The individual's first name. */
	firstName?: string | null;
	/** The infix in the individual's name, if any. */
	infix?: string | null;
	/** The individual's last name. */
	lastName?: string | null;
	/** The individual's phone number, specified as 10-14 digits with an optional `+` prefix. */
	phoneNumber?: string | null;
};

export type AdyenManagementCreateApiCredentialResponse = {
	/** References to resources linked to the API credential. */
	_links?: AdyenManagementApiCredentialLinks | null;
	/** Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration. */
	active?: boolean | null;
	/** List of IP addresses from which your client can make requests. If the list is empty, we allow requests from any IP. If the list is not empty and we get a request from an IP which is not on the list, you get a security error. */
	allowedIpAddresses?: Array<string> | null;
	/** List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential. */
	allowedOrigins?: Array<AdyenManagementAllowedOrigin> | null;
	/** The API key for the API credential that was created. */
	apiKey?: string | null;
	/** Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations. */
	clientKey?: string | null;
	/** Description of the API credential. */
	description?: string | null;
	/** Unique identifier of the API credential. */
	id?: string | null;
	/** The password for the API credential that was created. */
	password?: string | null;
	/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. */
	roles?: Array<string> | null;
	/** The subject DN of the certificate issued by Adyen. */
	subjectDN?: string | null;
	/** The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**. */
	username?: string | null;
};

export type AdyenManagementCreateCompanyApiCredentialResponse = {
	/** References to resources linked to the API credential. */
	_links?: AdyenManagementApiCredentialLinks | null;
	/** Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration. */
	active?: boolean | null;
	/** List of IP addresses from which your client can make requests. If the list is empty, we allow requests from any IP. If the list is not empty and we get a request from an IP which is not on the list, you get a security error. */
	allowedIpAddresses?: Array<string> | null;
	/** List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential. */
	allowedOrigins?: Array<AdyenManagementAllowedOrigin> | null;
	/** The API key for the API credential that was created. */
	apiKey?: string | null;
	/** List of merchant accounts that the API credential has access to. */
	associatedMerchantAccounts?: Array<string> | null;
	/** Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations. */
	clientKey?: string | null;
	/** Description of the API credential. */
	description?: string | null;
	/** Unique identifier of the API credential. */
	id?: string | null;
	/** The password for the API credential that was created. */
	password?: string | null;
	/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. */
	roles?: Array<string> | null;
	/** The subject DN of the certificate issued by Adyen. */
	subjectDN?: string | null;
	/** The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**. */
	username?: string | null;
};

export type AdyenManagementCreateCompanyUserResponse = {
	/** References to resources connected with this user. */
	_links?: AdyenManagementLinks | null;
	/** The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user. */
	accountGroups?: Array<string> | null;
	/** Indicates whether this user is active. */
	active?: boolean | null;
	/** Set of apps available to this user */
	apps?: Array<string> | null;
	/** The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user. */
	associatedMerchantAccounts?: Array<string> | null;
	/** The email address of the user. */
	email?: string | null;
	/** The unique identifier of the user. */
	id?: string | null;
	/** The user's full name. */
	name?: AdyenManagementName | null;
	/** The list of [roles](https://docs.adyen.com/account/user-roles) for this user. */
	roles?: Array<string> | null;
	/** The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**. */
	timeZoneCode?: string | null;
	/** The username for this user. */
	username?: string | null;
};

export type AdyenManagementCreateMerchantResponse = {
	/** The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). */
	businessLineId?: string | null;
	/** The unique identifier of the company account. */
	companyId?: string | null;
	/** Your description for the merchant account, maximum 300 characters. */
	description?: string | null;
	/** The unique identifier of the merchant account. If Adyen set up a template for the `reference`, then the `id` will have the same value as the `reference` that you sent in the request. Otherwise, the value is generated by Adyen. */
	id?: string | null;
	/** The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). */
	legalEntityId?: string | null;
	/** Partner pricing plan for the merchant, applicable for merchants under AfP managed company accounts. */
	pricingPlan?: string | null;
	/** Your reference for the merchant account. */
	reference?: string | null;
};

/** The response containing the created terminal theme details. */
export type AdyenManagementCreateThemeResponse = {
	/** The unique identifier of the theme. This value is generated by Adyen. */
	id?: string | null;
	/** The terminal display mode. Possible values: **dark**, **light**. */
	mode?: AdyenManagementThemeMode | null;
	/** The name of the theme. */
	name?: string | null;
};

export type AdyenManagementCreateUserResponse = {
	/** References to resources connected with this user. */
	_links?: AdyenManagementLinks | null;
	/** The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user. */
	accountGroups?: Array<string> | null;
	/** Indicates whether this user is active. */
	active?: boolean | null;
	/** Set of apps available to this user */
	apps?: Array<string> | null;
	/** The email address of the user. */
	email?: string | null;
	/** The unique identifier of the user. */
	id?: string | null;
	/** The user's full name. */
	name?: AdyenManagementName | null;
	/** The list of [roles](https://docs.adyen.com/account/user-roles) for this user. */
	roles?: Array<string> | null;
	/** The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**. */
	timeZoneCode?: string | null;
	/** The username for this user. */
	username?: string | null;
};

export type AdyenManagementCupResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementCurrency = {
	/** Surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	amount?: number | null;
	/** Three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, **AUD**. */
	currencyCode?: string | null;
	/** The maximum surcharge amount per transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	maxAmount?: number | null;
	/** Surcharge percentage per transaction. The maximum number of decimal places is two. For example, **1%** or **2.27%**. */
	percentage?: number | null;
};

export type AdyenManagementDataCenter = {
	/** The unique [live URL prefix](https://docs.adyen.com/development-resources/live-endpoints#live-url-prefix) for your live endpoint. Each data center has its own live URL prefix. This field is empty for requests made in the test environment. */
	livePrefix?: string | null;
	/** The name assigned to a data center, for example **EU** for the European data center. Possible values are: * **default**: the European data center. This value is always returned in the test environment. * **AU** * **EU** * **US** */
	name?: string | null;
};

export type AdyenManagementDcc = {
	/** Enable Dynamic Currency Conversion (DCC). When you enable DCC, you are responsible for complying with [DCC receipt requirements and terms of use](https://help.adyen.com/en_US/knowledge/in-person-payments/terminal-features/dynamic-currency-conversion-dcc-rules-regulations). */
	enableDcc?: boolean | null;
};

export type AdyenManagementDinersResponseInfo = {
	/** MID (Merchant ID) number. */
	midNumber?: string | null;
	/** Indicates whether the JCB Merchant ID is reused from a previously configured JCB payment method. */
	reuseMidNumber?: boolean | null;
	/** The service level (settlement type) of this payment method. Possible values: * **noContract**: Adyen holds the contract with JCB. * **gatewayContract**: JCB receives the settlement and handles disputes, then pays out to you or your sub-merchant directly. */
	serviceLevel?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementDiscoverResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementDisplayTextField = string;

export type AdyenManagementDonationAmount = {
	/** The donation amounts in minor units. The list must contain at least one amount and no more than three amounts. */
	amounts?: Array<number> | null;
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes). */
	currencyCode?: string | null;
};

export type AdyenManagementDonationCampaign = {
	/** The unique identifiers of the account holders associated with the donation campaign. */
	accountHolderIds?: Array<string> | null;
	/** The date and time when the campaign started, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00 */
	activatedAt?: string | null;
	/** The date and time when the campaign stopped, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. For example, 2026-06-18T10:28:59.820+00:00. */
	endedAt?: string | null;
	/** The unique identifier of the donation campaign. This value is generated by Adyen. */
	id?: string | null;
	/** The settings for in-person donations collected as part of the campaign. */
	inPerson?: AdyenManagementInPersonDonationSettingsResponse | null;
	/** The name of the donation campaign. */
	name?: string | null;
	/** The nonprofit cause that the campaign supports. */
	nonprofitCause?: AdyenManagementDonationCampaignNonprofitCause | null;
	/** The settings for online donations collected as part of the campaign. */
	online?: AdyenManagementOnlineDonationSettingsResponse | null;
	/** The current status of the donation campaign. */
	status?: AdyenManagementDonationCampaignStatus | null;
};

export type AdyenManagementDonationCampaignNonprofitCause = {
	/** The URL to the banner showing the cause that the nonprofit organization supports. */
	bannerUrl?: string | null;
	/** The unique identifier of the nonprofit cause. This value is generated by Adyen. */
	causeId?: string | null;
	/** The description of the cause that the nonprofit supports. */
	description?: string | null;
	/** The URL to the website of the nonprofit organization. */
	globalWebsiteUrl?: string | null;
	/** The United Nations Sustainable Development Goals (UN SDGs) supported by the nonprofit organization, specified in the format `unsdg_<number>`, where the number is the number of the UN SDG. For example, **unsdg_1**. */
	goals?: Array<string> | null;
	/** The URL to the logo of the nonprofit organization. */
	logoUrl?: string | null;
	/** The name of the nonprofit organization. */
	nonprofitName?: string | null;
	/** The URL to the terms and conditions of the nonprofit organization. */
	termsAndConditionsUrl?: string | null;
};

export type AdyenManagementDonationCampaignStatus = string;

export type AdyenManagementDonationFlow = string;

export type AdyenManagementDonationType = string;

export type AdyenManagementEFTDirectDebitCAResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementEbtResponseInfo = {
	/** Food and Nutrition Administration (FNA) number for EBT. */
	fnaNumber?: string | null;
};

export type AdyenManagementEftPosAustraliaResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementEventUrl = {
	/** One or more local URLs to send event notifications to when using Terminal API. */
	eventLocalUrls?: Array<AdyenManagementUrl> | null;
	/** One or more public URLs to send event notifications to when using Terminal API. */
	eventPublicUrls?: Array<AdyenManagementUrl> | null;
};

export type AdyenManagementExternalTerminalAction = {
	/** The type of terminal action: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, or **UninstallAndroidCertificate**. */
	actionType?: string | null;
	/** Technical information about the terminal action. */
	config?: string | null;
	/** The date and time when the action was carried out. */
	confirmedAt?: string | null;
	/** The unique ID of the terminal action. */
	id?: string | null;
	/** The result message for the action. */
	result?: string | null;
	/** The date and time when the action was scheduled to happen. */
	scheduledAt?: string | null;
	/** The status of the terminal action: **pending**, **successful**, **failed**, **cancelled**, or **tryLater**. */
	status?: string | null;
	/** The unique ID of the terminal that the action applies to. */
	terminalId?: string | null;
};

export type AdyenManagementFile = {
	/** The certificate content converted to a Base64-encoded string. */
	data?: string | null;
	/** The name of the certificate. Must be unique across Wi-Fi profiles. */
	name?: string | null;
};

export type AdyenManagementForceRebootDetails = {
	/** The type of terminal action. The value **ForceReboot** triggers an immediate reboot of the specified terminal(s). */
	type?: string | null;
};

export type AdyenManagementGenerateApiKeyResponse = {
	/** The generated API key. */
	apiKey?: string | null;
};

export type AdyenManagementGenerateClientKeyResponse = {
	/** Generated client key */
	clientKey?: string | null;
};

export type AdyenManagementGenerateHmacKeyResponse = {
	/** The HMAC key generated for this webhook. */
	hmacKey?: string | null;
};

export type AdyenManagementGirocardResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementGivexResponseInfo = {
	/** The three-character ISO currency code */
	currencyCode?: string | null;
	/** The password provided by the acquirer. */
	password?: string | null;
	/** The sales channel used for the payment. */
	paymentFlow?: string | null;
	/** The username provided by the acquirer. */
	username?: string | null;
};

export type AdyenManagementGooglePayResponseInfo = {
	/** Google Pay [Merchant ID] */
	merchantId?: string | null;
	/** Indicates whether the Google Pay Merchant ID is used for several merchant accounts. */
	reuseMerchantId?: boolean | null;
};

export type AdyenManagementGratuity = {
	/** Indicates whether one of the predefined tipping options is to let the shopper enter a custom tip. If **true**, only three of the other options defined in `predefinedTipEntries` are shown. */
	allowCustomAmount?: boolean | null;
	/** The currency that the tipping settings apply to. */
	currency?: string | null;
	/** Tipping options the shopper can choose from if `usePredefinedTipEntries` is **true**. The maximum number of predefined options is four, or three plus the option to enter a custom tip. The options can be a mix of: - A percentage of the transaction amount. Example: **5%** - A tip amount in [minor… */
	predefinedTipEntries?: Array<string> | null;
	/** Indicates whether the terminal shows a prompt to enter a tip (**false**), or predefined tipping options to choose from (**true**). */
	usePredefinedTipEntries?: boolean | null;
};

export type AdyenManagementHardware = {
	/** The brightness of the display when the terminal is being used, expressed as a percentage. */
	displayMaximumBackLight?: number | null;
	/** The hour of the day when the terminal is set to reset the Totals report. By default, the reset hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23. */
	resetTotalsHour?: number | null;
	/** The hour of the day when the terminal is set to reboot to apply the configuration and software updates. By default, the restart hour is at 6:00 AM in the timezone of the terminal. Minimum value: 0, maximum value: 23. */
	restartHour?: number | null;
};

export type AdyenManagementHomeScreenSettings = {
	/** Hide/show the navigation bar. */
	hideNavigationBar?: boolean | null;
	/** Show/hide the payments menu. */
	showPaymentsMenu?: boolean | null;
	/** Show/hide the settings menu. */
	showSettingsMenu?: boolean | null;
};

export type AdyenManagementIdName = {
	/** The identifier of the terminal model. */
	id?: string | null;
	/** The name of the terminal model. */
	name?: string | null;
};

export type AdyenManagementIdealResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementInPersonDonationSettingsResponse = {
	/** The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default. */
	amounts?: Array<AdyenManagementDonationAmount> | null;
	/** The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes). */
	defaultCurrency?: string | null;
	/** The text shown on the payment terminal, asking the shopper for a donation. */
	displayTextField?: AdyenManagementDisplayTextField | null;
	/** The interaction flow for in-person donations: complete payment for the purchase and the donation in one go, or separately. */
	donationFlow?: AdyenManagementDonationFlow | null;
	/** The type of donation to collect from the shopper. Possible values: - **roundup**: Round up the transaction amount. - **fixedAmounts**: Choose a fixed amount. - **fixedAmountsRoundup**: Round up, or choose a fixed amount. */
	donationType?: AdyenManagementDonationType | null;
	/** The merchant accounts for this sales channel that are associated with the donation campaign. */
	merchantAccounts?: Array<string> | null;
	/** The time, in milliseconds, that the terminal waits for the shopper to present their card. */
	presentCardTimeoutMs?: number | null;
	/** The time, in milliseconds, that the terminal waits for the shopper to respond to the text asking for a donation. */
	promptTimeoutMs?: number | null;
	/** The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign. */
	storeIds?: Array<string> | null;
};

export type AdyenManagementInstallAndroidAppDetails = {
	/** The unique identifier of the app to be installed. */
	appId?: string | null;
	/** Type of terminal action: Install an Android app. */
	type?: string | null;
};

export type AdyenManagementInstallAndroidCertificateDetails = {
	/** The unique identifier of the certificate to be installed. */
	certificateId?: string | null;
	/** Type of terminal action: Install an Android certificate. */
	type?: string | null;
};

export type AdyenManagementInstalledAPKs = {
	/** The date and time when the app was installed. */
	confirmationDate?: string | null;
	/** The package name of the app. */
	packageName?: string | null;
	/** The version name of the app. */
	versionName?: string | null;
};

export type AdyenManagementInteracCardResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementJCBResponseInfo = {
	/** MID (Merchant ID) number. */
	midNumber?: string | null;
	/** Indicates whether the JCB Merchant ID is reused from a previously setup JCB payment method. */
	reuseMidNumber?: boolean | null;
	/** Specifies the service level (settlement type) of this payment method. */
	serviceLevel?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementJapaneseLocalizedAddress = {
	/** The address fields in the specified character set. */
	fields?: AdyenManagementJapaneseLocalizedAddressFields | null;
	/** The character set of the localized address. Possible values: **ja-Hani**, **ja-Kana**. */
	script?: string | null;
};

export type AdyenManagementJapaneseLocalizedAddressFields = {
	/** The building name, floor, and room number (建物名・階・部屋番号). */
	building?: string | null;
	/** The city (市区町村). Required for both `ja-Hani` and `ja-Kana` addresses. */
	city?: string | null;
	/** The town or locality (町域 / 町名). */
	district?: string | null;
	/** The street address including chōme, block/lot, and house number (丁目・番地・号等). Required for both `ja-Hani` and `ja-Kana` addresses. */
	line1?: string | null;
	/** The postal code (郵便番号). Required for both `ja-Hani` and `ja-Kana` addresses only when `address.postalCode` is omitted. Otherwise, the value in `address.postalCode` is used. */
	postalCode?: string | null;
	/** The prefecture, state, or province (都道府県). Required for both `ja-Hani` and `ja-Kana` addresses. */
	prefecture?: string | null;
};

export type AdyenManagementKey = {
	/** The unique identifier of the shared key. */
	identifier?: string | null;
	/** The secure passphrase to protect the shared key. Must consist of: * At least 12 characters. * At least 1 uppercase letter: `[A-Z]`. * At least 1 lowercase letter: `[a-z]`. * At least 1 digit: `[0-9]`. * At least 1 special character. Limited to the following: `~`, `!`, `@`, `#`, `$`, `%`, `^`,… */
	passphrase?: string | null;
	/** The version number of the shared key. */
	version?: number | null;
};

export type AdyenManagementKioskModeSettings = {
	/** List of package names for apps allowed to run in kiosk mode. */
	allowedAppsInKioskMode?: Array<string> | null;
	/** The package name of the app to launch on startup. This must be one of the apps included in `allowedAppsInKioskMode`. */
	kioskAppOnStartup?: string | null;
};

export type AdyenManagementKlarnaResponseInfo = {
	/** Indicates the status of [Automatic capture](https://docs.adyen.com/online-payments/capture#automatic-capture). */
	autoCapture?: boolean | null;
	/** The email address for disputes. */
	disputeEmail?: string | null;
	/** The region of operation. */
	region?: string | null;
	/** The email address of merchant support. */
	supportEmail?: string | null;
};

export type AdyenManagementLinks = {
	/** Link to the resource itself. */
	self?: AdyenManagementLinksElement | null;
};

export type AdyenManagementLinksElement = {
	href?: string | null;
};

export type AdyenManagementListCompanyApiCredentialsResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of API credentials. */
	data?: Array<AdyenManagementCompanyApiCredential> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListCompanyResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of companies. */
	data?: Array<AdyenManagementCompany> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListCompanyUsersResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of users. */
	data?: Array<AdyenManagementCompanyUser> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListDonationCampaignsResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of donation campaigns. */
	campaigns?: Array<AdyenManagementDonationCampaign> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListExternalTerminalActionsResponse = {
	/** The list of terminal actions. */
	data?: Array<AdyenManagementExternalTerminalAction> | null;
};

export type AdyenManagementListMerchantApiCredentialsResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of API credentials. */
	data?: Array<AdyenManagementApiCredential> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListMerchantResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of merchant accounts. */
	data?: Array<AdyenManagementMerchant> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListMerchantUsersResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of users. */
	data?: Array<AdyenManagementUser> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListNonprofitsResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** The supported nonprofit organizations. */
	nonprofits?: Array<AdyenManagementNonprofit> | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListStoresResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** List of stores */
	data?: Array<AdyenManagementStore> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementListTerminalsResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of terminals and their details. */
	data?: Array<AdyenManagementTerminal> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

/** The response with the paginated list of terminal themes containing the metadata of the themes. */
export type AdyenManagementListThemesResponse = {
	/** The list of themes for the requested page. */
	data?: Array<AdyenManagementThemeSummary> | null;
	/** Indicates whether there are more themes after the current page. */
	hasNextPage?: boolean | null;
};

export type AdyenManagementListWebhooksResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** Reference to the account. */
	accountReference?: string | null;
	/** The list of webhooks configured for this account. */
	data?: Array<AdyenManagementWebhook> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
};

export type AdyenManagementLocalShopperStatement = {
	/** The character set of the local shopper statement. Possible values: **ja-Hani**, **ja-Kana**. */
	script?: string | null;
	/** The localized shopper statement in the specified character set. * For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers, and symbols. * For `ja-Kana` the allowed characters are: * `Half-width katakana` * Letters: `a-z`, `A-Z` * Numbers: `0-9` * Symbols: `!`, `"`,… */
	value?: string | null;
};

export type AdyenManagementLocalStoreName = {
	/** The character set of the localized store name. Possible values: **ja-Hani**, **ja-Kana**. */
	script?: string | null;
	/** The text of the localized store name in the specified character set. * For `ja-Hani` the allowed characters are: Full-width kanji including letters, numbers and symbols. * For `ja-Kana` the allowed characters are: * Half-width katakana * Letters: `a-z`, `A-Z` * Numbers: `0-9` * Symbols:… */
	value?: string | null;
};

export type AdyenManagementLocalization = {
	/** Language of the terminal. */
	language?: string | null;
	/** Secondary language of the terminal. */
	secondaryLanguage?: string | null;
	/** The time zone of the terminal. */
	timezone?: string | null;
};

export type AdyenManagementLocalizedInformation = {
	/** An array of local shopper statements. Card schemes use this in the bank statement. For Japan local shopper statements in both ja-Hani and ja-Kana are required. */
	localShopperStatement?: Array<AdyenManagementLocalShopperStatement> | null;
	/** An array of localized store names. Used for payment method onboarding in Japan. Possible scripts: **ja-Hani**, **ja-Kana**. */
	localStoreName?: Array<AdyenManagementLocalStoreName> | null;
	/** An array of localized addresses. Used for payment method onboarding in Japan. The `script` of each address selects which fields it carries, so each locale sends the fields its addresses have. For Japanese stores, both **ja-Hani** and **ja-Kana** addresses are required. */
	localizedAddress?: Array<AdyenManagementJapaneseLocalizedAddress> | null;
};

export type AdyenManagementLogo = {
	/** The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal. */
	data?: string | null;
};

export type AdyenManagementMCResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementMaestroResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementMaestroUSAResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementMeApiCredential = {
	/** References to resources linked to the API credential. */
	_links?: AdyenManagementApiCredentialLinks | null;
	/** Indicates if the API credential is enabled. Must be set to **true** to use the credential in your integration. */
	active?: boolean | null;
	/** List of IP addresses from which your client can make requests. If the list is empty, we allow requests from any IP. If the list is not empty and we get a request from an IP which is not on the list, you get a security error. */
	allowedIpAddresses?: Array<string> | null;
	/** List containing the [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) linked to the API credential. */
	allowedOrigins?: Array<AdyenManagementAllowedOrigin> | null;
	/** Public key used for [client-side authentication](https://docs.adyen.com/development-resources/client-side-authentication). The client key is required for Drop-in and Components integrations. */
	clientKey?: string | null;
	/** Name of the company linked to the API credential. */
	companyName?: string | null;
	/** Description of the API credential. */
	description?: string | null;
	/** Unique identifier of the API credential. */
	id?: string | null;
	/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. */
	roles?: Array<string> | null;
	/** The subject DN of the certificate issued by Adyen. */
	subjectDN?: string | null;
	/** The name of the [API credential](https://docs.adyen.com/development-resources/api-credentials), for example **ws@Company.TestCompany**. */
	username?: string | null;
};

export type AdyenManagementMealVoucherFRResponseInfo = {
	/** Meal Voucher conecsId. */
	conecsId?: string | null;
	/** Meal Voucher siret. */
	siret?: string | null;
	/** The list of additional payment methods. */
	subTypes?: Array<string> | null;
};

export type AdyenManagementMerchant = {
	/** References to resources connected with this merchant. */
	_links?: AdyenManagementMerchantLinks | null;
	/** The [capture delay](https://docs.adyen.com/online-payments/capture#capture-delay) set for the merchant account. Possible values: * **Immediate** * **Manual** * Number of days from **1** to **29** */
	captureDelay?: string | null;
	/** The unique identifier of the company account this merchant belongs to */
	companyId?: string | null;
	/** List of available data centers. Adyen has several data centers around the world.In the URL that you use for making API requests, we recommend you use the live URL prefix from the data center closest to your shoppers. */
	dataCenters?: Array<AdyenManagementDataCenter> | null;
	/** The default [`shopperInteraction`](https://docs.adyen.com/api-explorer/#/CheckoutService/v68/post/payments__reqParam_shopperInteraction) value used when processing payments through this merchant account. */
	defaultShopperInteraction?: string | null;
	/** Your description for the merchant account, maximum 300 characters */
	description?: string | null;
	/** The unique identifier of the merchant account. */
	id?: string | null;
	/** The city where the legal entity of this merchant account is registered. */
	merchantCity?: string | null;
	/** The name of the legal entity associated with the merchant account. */
	name?: string | null;
	/** Only applies to merchant accounts managed by Adyen's partners. The name of the pricing plan assigned to the merchant account. */
	pricingPlan?: string | null;
	/** The currency of the country where the legal entity of this merchant account is registered. Format: [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). For example, a legal entity based in the United States has USD as the primary settlement currency. */
	primarySettlementCurrency?: string | null;
	/** Reference of the merchant account. */
	reference?: string | null;
	/** The URL for the ecommerce website used with this merchant account. */
	shopWebAddress?: string | null;
	/** The status of the merchant account. Possible values: * **PreActive**: The merchant account has been created. Users cannot access the merchant account in the Customer Area. The account cannot process payments. * **Active**: Users can access the merchant account in the Customer Area. If the… */
	status?: string | null;
};

export type AdyenManagementMerchantLinks = {
	apiCredentials?: AdyenManagementLinksElement | null;
	/** Link to the resource itself. */
	self?: AdyenManagementLinksElement | null;
	users?: AdyenManagementLinksElement | null;
	webhooks?: AdyenManagementLinksElement | null;
};

export type AdyenManagementMinorUnitsMonetaryValue = {
	/** The transaction amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	amount?: number | null;
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). */
	currencyCode?: string | null;
};

export type AdyenManagementMoto = {
	/** Enable MOTO transactions. */
	enableMoto?: boolean | null;
	/** The maximum amount for MOTO transactions. You need to set the currency for this amount using the [`standalone.currencyCode`](https://docs.adyen.com/api-explorer/Management/1/patch/companies/(companyId)/terminalSettings#request-standalone-currencyCode) parameter. Do not enable standalone, unless… */
	maxAmount?: number | null;
};

export type AdyenManagementName = {
	/** The first name. */
	firstName?: string | null;
	/** The last name. */
	lastName?: string | null;
};

export type AdyenManagementNexo = {
	/** The list of local and public URLs to send display notifications to when using Terminal API. */
	displayUrls?: AdyenManagementNotificationUrl | null;
	/** The key you share with Adyen to secure local communications when using Terminal API. */
	encryptionKey?: AdyenManagementKey | null;
	/** The list of local and public URLs to send event notifications to when using Terminal API. */
	eventUrls?: AdyenManagementEventUrl | null;
	/** One or more URLs to send event messages to when using Terminal API. */
	nexoEventUrls?: Array<string> | null;
	/** Configures sending event notifications by pressing a button on a terminal, for example used for pay-at-table. */
	notification?: AdyenManagementNotification | null;
};

export type AdyenManagementNonprofit = {
	/** The causes that the nonprofit supports. */
	causes?: Array<AdyenManagementNonprofitCause> | null;
	/** The description of the nonprofit. */
	description?: string | null;
	/** The goals of the nonprofit. */
	goals?: Array<string> | null;
	/** The unique identifier of the nonprofit organization. This value is generated by Adyen. */
	id?: string | null;
	/** The locales that the nonprofit supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format. */
	locales?: Array<string> | null;
	/** The URL to the logo of the nonprofit. */
	logoUrl?: string | null;
	/** The name of the nonprofit. */
	name?: string | null;
	/** The regions where the nonprofit operates, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	regions?: Array<string> | null;
	/** The URL to the terms and conditions of the nonprofit. */
	termsAndConditionsUrl?: string | null;
	/** The URL to the website of the nonprofit. */
	website?: string | null;
};

export type AdyenManagementNonprofitCause = {
	/** The URL to the banner of the cause. */
	bannerUrl?: string | null;
	/** The description of the cause. */
	description?: string | null;
	/** The unique identifier of the cause. This value is generated by Adyen. */
	id?: string | null;
	/** The locales that the cause supports, in [IETF BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) format. */
	locales?: Array<string> | null;
	/** The name of the cause. */
	name?: string | null;
};

export type AdyenManagementNotification = {
	/** The type of event notification sent when you select the notification button. */
	category?: string | null;
	/** The text shown in the prompt which opens when you select the notification button. For example, the description of the input box for pay-at-table. */
	details?: string | null;
	/** Enables sending event notifications either by pressing the Confirm key on terminals with a keypad or by tapping the event notification button on the terminal screen. */
	enabled?: boolean | null;
	/** Shows or hides the event notification button on the screen of terminal models that have a keypad. */
	showButton?: boolean | null;
	/** The name of the notification button on the terminal screen. */
	title?: string | null;
};

export type AdyenManagementNotificationUrl = {
	/** One or more local URLs to send notifications to when using Terminal API. */
	localUrls?: Array<AdyenManagementUrl> | null;
	/** One or more public URLs to send notifications to when using Terminal API. */
	publicUrls?: Array<AdyenManagementUrl> | null;
};

export type AdyenManagementNyceResponseInfo = {
	/** Indicates the processing flow for the payment method. Possible values: - **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. - **sale**: You do not need to separately… */
	networkProcessingMode?: string | null;
	/** The type of transactions processed over this payment method. Allowed values: - **pos** for in-person payments. - **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. - **ecom** for… */
	processingType?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementOfflineProcessing = {
	/** The maximum offline transaction amount for chip cards, in the processing currency and specified in [minor units](https://docs.adyen.com/development-resources/currency-codes). */
	chipFloorLimit?: number | null;
};

export type AdyenManagementOnlineDonationSettingsResponse = {
	/** The currency and fixed amounts for donations. We automatically add calculated amounts in other currencies for participating stores that use a different currency than the default. */
	amounts?: Array<AdyenManagementDonationAmount> | null;
	/** The currency that was used in the request to set fixed donation amounts. Format: three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes). */
	defaultCurrency?: string | null;
	/** The type of donation to collect from the shopper. Possible values: - **roundup**: Round up the transaction amount. - **fixedAmounts**: Choose a fixed amount. - **fixedAmountsRoundup**: Round up, or choose a fixed amount. */
	donationType?: AdyenManagementDonationType | null;
	/** The merchant accounts for this sales channel that are associated with the donation campaign. */
	merchantAccounts?: Array<string> | null;
	/** The Adyen-generated unique identifiers of stores for this sales channel that are associated with the donation campaign. */
	storeIds?: Array<string> | null;
};

export type AdyenManagementOpi = {
	/** Indicates if Pay at table is enabled. */
	enablePayAtTable?: boolean | null;
	/** The store number to use for Pay at Table. */
	payAtTableStoreNumber?: string | null;
	/** The URL and port number used for Pay at Table communication. */
	payAtTableURL?: string | null;
};

export type AdyenManagementOrderItem = {
	/** The unique identifier of the product. */
	id?: string | null;
	/** The number of installments for the specified product `id`. */
	installments?: number | null;
	/** The name of the product. */
	name?: string | null;
	/** The number of items with the specified product `id` included in the order. */
	quantity?: number | null;
};

export type AdyenManagementPaginationLinks = {
	/** The first page. */
	first?: AdyenManagementLinksElement | null;
	/** The last page. */
	last?: AdyenManagementLinksElement | null;
	/** The next page. Only present if there is a next page. */
	next?: AdyenManagementLinksElement | null;
	/** The previous page. Only present if there is a previous page. */
	prev?: AdyenManagementLinksElement | null;
	/** The current page. */
	self?: AdyenManagementLinksElement | null;
};

export type AdyenManagementPasscodes = {
	/** The passcode for the Admin menu and the Settings menu. */
	adminMenuPin?: string | null;
	/** The passcode for referenced and unreferenced refunds on standalone terminals. */
	refundPin?: string | null;
	/** The passcode to unlock the terminal screen after a timeout. */
	screenLockPin?: string | null;
	/** The passcode for the Transactions menu. */
	txMenuPin?: string | null;
};

export type AdyenManagementPayAtTable = {
	/** Allowed authentication methods: Magswipe, Manual Entry. */
	authenticationMethod?: string | null;
	/** Enable Pay at table. */
	enablePayAtTable?: boolean | null;
	/** Sets the allowed payment instrument for Pay at table transactions. Can be: **cash** or **card**. If not set, the terminal presents both options. */
	paymentInstrument?: string | null;
};

export type AdyenManagementPayByBankPlaidResponseInfo = {
	/** Merchant logo */
	logo?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementPayMeResponseInfo = {
	/** Merchant display name */
	displayName?: string | null;
	/** Merchant logo. Format: Base64-encoded string. */
	logo?: string | null;
	/** The email address of merchant support. */
	supportEmail?: string | null;
};

export type AdyenManagementPayPalResponseInfo = {
	/** Indicates if direct (immediate) capture for PayPal is enabled. If set to **true**, this setting overrides the [capture](https://docs.adyen.com/online-payments/capture) settings of your merchant account. Default value: **true**. */
	directCapture?: boolean | null;
	/** PayPal Merchant ID. Character length and limitations: 13 single-byte alphanumeric characters. */
	payerId?: string | null;
	/** Your business email address. */
	subject?: string | null;
};

export type AdyenManagementPayToResponseInfo = {
	/** Merchant name displayed to the shopper in the Agreements */
	merchantName?: string | null;
	/** Represents the purpose of the Agreements created, it relates to the business type **Allowed values**: mortgage, utility, loan, gambling, retail, salary, personal, government, pension, tax, other */
	payToPurpose?: string | null;
};

export type AdyenManagementPayment = {
	/** The default currency for contactless payments on the payment terminal, in three-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code format. Contact Adyen before you update this setting for the first time. To enable you to change the contactless currency, we first need to… */
	contactlessCurrency?: string | null;
	/** Hides the minor units for the listed [ISO currency codes](https://en.wikipedia.org/wiki/ISO_4217). */
	hideMinorUnitsInCurrencies?: Array<string> | null;
};

export type AdyenManagementPaymentMethod = {
	/** **accel** details */
	accel?: AdyenManagementAccelResponseInfo | null;
	/** **affirm** details */
	affirm?: AdyenManagementAffirmResponseInfo | null;
	/** **afterpaytouch** details */
	afterpayTouch?: AdyenManagementAfterpayTouchResponseInfo | null;
	/** **alipay_plus** details */
	alipayPlus?: AdyenManagementAlipayPlusResponseInfo | null;
	/** Indicates whether receiving payments is allowed. This value is set to **true** by Adyen after screening your merchant account. */
	allowed?: boolean | null;
	/** **amex** details */
	amex?: AdyenManagementAmexResponseInfo | null;
	/** **ancv** details */
	ancv?: AdyenManagementAncvResponseInfo | null;
	/** **applepay** details */
	applePay?: AdyenManagementApplePayResponseInfo | null;
	/** Payment methods that were also updated as part of an associated transition. */
	associatedPaymentMethods?: Array<AdyenManagementAssociatedPaymentMethod> | null;
	/** **bcmc** (Bancontact) details */
	bcmc?: AdyenManagementBcmcResponseInfo | null;
	/** **boncard** details */
	boncard?: AdyenManagementBoncardResponseInfo | null;
	/** The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms). */
	businessLineId?: string | null;
	/** **carnet** details */
	carnet?: AdyenManagementCarnetResponseInfo | null;
	/** **cartesbancaires** details */
	cartesBancaires?: AdyenManagementCartesBancairesResponseInfo | null;
	/** **clearpay** details */
	clearpay?: AdyenManagementClearpayResponseInfo | null;
	/** The list of countries where a payment method is available. By default, all countries supported by the payment method. */
	countries?: Array<string> | null;
	/** **cup** (China Union Pay) details */
	cup?: AdyenManagementCupResponseInfo | null;
	/** The list of currencies that a payment method supports. By default, all currencies supported by the payment method. */
	currencies?: Array<string> | null;
	/** The list of custom routing flags to route payment to the intended acquirer. */
	customRoutingFlags?: Array<string> | null;
	/** **diners** details */
	diners?: AdyenManagementDinersResponseInfo | null;
	/** **discover** details */
	discover?: AdyenManagementDiscoverResponseInfo | null;
	/** **ebt** details */
	ebt?: AdyenManagementEbtResponseInfo | null;
	/** **eft_directdebit_CA** (EFT PAD) details */
	eft_directdebit_CA?: AdyenManagementEFTDirectDebitCAResponseInfo | null;
	/** **eftpos_australia** details */
	eftpos_australia?: AdyenManagementEftPosAustraliaResponseInfo | null;
	/** Indicates whether the payment method is enabled (**true**) or disabled (**false**). */
	enabled?: boolean | null;
	/** **girocard** details */
	girocard?: AdyenManagementGirocardResponseInfo | null;
	/** **givex** details */
	givex?: AdyenManagementGivexResponseInfo | null;
	/** **googlepay** details */
	googlePay?: AdyenManagementGooglePayResponseInfo | null;
	/** The identifier of the resource. */
	id?: string | null;
	/** **ideal** details */
	ideal?: AdyenManagementIdealResponseInfo | null;
	/** **interac_card** details */
	interac_card?: AdyenManagementInteracCardResponseInfo | null;
	/** **jcb** details */
	jcb?: AdyenManagementJCBResponseInfo | null;
	/** **klarna** or its variant details */
	klarna?: AdyenManagementKlarnaResponseInfo | null;
	/** **maestro** details */
	maestro?: AdyenManagementMaestroResponseInfo | null;
	/** **maestro_usa** details */
	maestro_usa?: AdyenManagementMaestroUSAResponseInfo | null;
	/** **mc** details */
	mc?: AdyenManagementMCResponseInfo | null;
	/** **mealVoucher_FR** details */
	mealVoucher_FR?: AdyenManagementMealVoucherFRResponseInfo | null;
	/** The Merchant Category Code (MCC) associated with the payment method. */
	merchantCategoryCode?: string | null;
	/** The Merchant Identifier (MID) associated with the payment method. */
	mid?: string | null;
	/** **nyce** details */
	nyce?: AdyenManagementNyceResponseInfo | null;
	/** **paybybank_plaid** details */
	paybybank_plaid?: AdyenManagementPayByBankPlaidResponseInfo | null;
	/** **paybybank_plaid_ca** details */
	paybybank_plaid_ca?: AdyenManagementPayByBankPlaidResponseInfo | null;
	/** **payme** details */
	payme?: AdyenManagementPayMeResponseInfo | null;
	/** **paypal** details */
	paypal?: AdyenManagementPayPalResponseInfo | null;
	/** **payto** details */
	payto?: AdyenManagementPayToResponseInfo | null;
	/** **pix** details */
	pix?: AdyenManagementPixResponseInfo | null;
	/** **pulse** details */
	pulse?: AdyenManagementPulseResponseInfo | null;
	/** Your reference for the payment method. Supported characters a-z, A-Z, 0-9. */
	reference?: string | null;
	/** **sepadirectdebit** details */
	sepadirectdebit?: AdyenManagementSepaDirectDebitResponseInfo | null;
	/** The sales channel. */
	shopperInteraction?: string | null;
	/** **sodexo** details */
	sodexo?: AdyenManagementSodexoResponseInfo | null;
	/** Sofort details. */
	sofort?: AdyenManagementSofortResponseInfo | null;
	/** **star** details */
	star?: AdyenManagementStarResponseInfo | null;
	/** The unique identifier of the store for which to configure the payment method, if any. */
	storeIds?: Array<string> | null;
	/** **svs** details */
	svs?: AdyenManagementSvsResponseInfo | null;
	/** **swish** or its variant details */
	swish?: AdyenManagementSwishResponseInfo | null;
	/** **ticket** (Edenred Brazil) details */
	ticket?: AdyenManagementTicketResponseInfo | null;
	/** **twint** details */
	twint?: AdyenManagementTwintResponseInfo | null;
	/** Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). For payment method variant **cartebancaire**, method-specific details are returned in the… */
	type?: string | null;
	/** **valuelink** details */
	valuelink?: AdyenManagementValuelinkResponseInfo | null;
	/** Payment method status. Possible values: * **valid** * **pending** * **invalid** * **rejected** */
	verificationStatus?: string | null;
	/** **vipps** details */
	vipps?: AdyenManagementVippsResponseInfo | null;
	/** **visa** details */
	visa?: AdyenManagementVisaResponseInfo | null;
	/** **wechatpay** details */
	wechatpay?: AdyenManagementWeChatPayResponseInfo | null;
	/** **wechatpay_pos** details */
	wechatpay_pos?: AdyenManagementWeChatPayPosResponseInfo | null;
};

export type AdyenManagementPaymentMethodResponse = {
	/** Pagination references. */
	_links?: AdyenManagementPaginationLinks | null;
	/** The list of supported payment methods and their details. */
	data?: Array<AdyenManagementPaymentMethod> | null;
	/** Total number of items. */
	itemsTotal?: number | null;
	/** Total number of pages. */
	pagesTotal?: number | null;
	/** The payment method types that were not successfully requested and their corresponding errors. */
	typesWithErrors?: Array<string> | null;
};

export type AdyenManagementPayoutSettings = {
	/** Indicates if payouts to the bank account are allowed. This value is set automatically based on the status of the verification process. The value is: * **true** if `verificationStatus` is **valid**. * **false** for all other values. */
	allowed?: boolean | null;
	/** Indicates if payouts to this bank account are enabled. Default: **true**. To receive payouts into this bank account, both `enabled` and `allowed` must be **true**. */
	enabled?: boolean | null;
	/** The date when Adyen starts paying out to this bank account. Format: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**. If not specified, the `enabled` field indicates if payouts are enabled for this bank account. If a date is… */
	enabledFromDate?: string | null;
	/** The unique identifier of the payout setting. */
	id?: string | null;
	/** Determines how long it takes for the funds to reach the bank account. Adyen pays out based on the [payout frequency](https://docs.adyen.com/account/getting-paid#payout-frequency). Depending on the currencies and banks involved in transferring the money, it may take up to three days for the… */
	priority?: string | null;
	/** The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account. */
	transferInstrumentId?: string | null;
	/** The status of the verification process for the bank account. Possible values: * **valid**: the verification was successful. * **pending**: the verification is in progress. * **invalid**: the information provided is not complete. * **rejected**: there are reasons to refuse working with this entity. */
	verificationStatus?: string | null;
};

export type AdyenManagementPayoutSettingsResponse = {
	/** The list of payout accounts. */
	data?: Array<AdyenManagementPayoutSettings> | null;
};

export type AdyenManagementPixResponseInfo = {
	/** Indicates whether the Pix payment method is set up as Pix Recurring (Pix Automático) instead of standard Pix. */
	allowRecurring?: boolean | null;
	/** Indicates whether the Pix payment method is set up as Pix Pay by Bank instead of standard Pix. */
	allowPayByBank?: boolean | null;
};

export type AdyenManagementProfile = {
	/** The type of Wi-Fi network. Possible values: **wpa-psk**, **wpa2-psk**, **wpa-eap**, **wpa2-eap**. */
	authType?: string | null;
	/** Indicates whether to automatically select the best authentication method available. Does not work on older terminal models. */
	autoWifi?: boolean | null;
	/** Use **infra** for infrastructure-based networks. This applies to most networks. Use **adhoc** only if the communication is p2p-based between base stations. */
	bssType?: string | null;
	/** The channel number of the Wi-Fi network. The recommended setting is **0** for automatic channel selection. */
	channel?: number | null;
	/** Indicates whether this is your preferred wireless network. If **true**, the terminal will try connecting to this network first. */
	defaultProfile?: boolean | null;
	/** Specifies the server domain name for EAP-TLS and EAP-PEAP WiFi profiles on Android 11 and above. */
	domainSuffix?: string | null;
	/** For `authType` **wpa-eap** or **wpa2-eap**. Possible values: **tls**, **peap**, **leap**, **fast** */
	eap?: string | null;
	/** For `authType` **wpa-eap** or **wpa2-eap**. The root certificate from the CA that signed the certificate of the RADIUS server that is part of your wireless network. */
	eapCaCert?: AdyenManagementFile | null;
	/** For `eap` **tls**. The certificate chain for the terminals. All terminals in the same network will use the same EAP client certificate. */
	eapClientCert?: AdyenManagementFile | null;
	/** For `eap` **tls**. The RSA private key for the client. Include the lines BEGIN RSA PRIVATE KEY and END RSA PRIVATE KEY. */
	eapClientKey?: AdyenManagementFile | null;
	/** For `eap` **tls**. The password of the RSA key file, if that file is password-protected. */
	eapClientPwd?: string | null;
	/** For `authType` **wpa-eap** or **wpa2-eap**. The EAP-PEAP username from your MS-CHAP account. Must match the configuration of your RADIUS server. */
	eapIdentity?: string | null;
	/** For `eap` **tls**. The EAP intermediate certificate. */
	eapIntermediateCert?: AdyenManagementFile | null;
	/** For `eap` **peap**. The EAP-PEAP password from your MS-CHAP account. Must match the configuration of your RADIUS server. */
	eapPwd?: string | null;
	/** Indicates if the network doesn't broadcast its SSID. Mandatory for Android terminals, because these terminals rely on this setting to be able to connect to any network. */
	hiddenSsid?: boolean | null;
	/** Your name for the Wi-Fi profile. */
	name?: string | null;
	/** For `authType` **wpa-psk or **wpa2-psk**. The password to the wireless network. */
	psk?: string | null;
	/** The name of the wireless network. */
	ssid?: string | null;
	/** The type of encryption. Possible values: **auto**, **ccmp** (recommended), **tkip** */
	wsec?: string | null;
};

export type AdyenManagementPulseResponseInfo = {
	/** Indicates the processing flow for the payment method. Possible values: - **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. - **sale**: You do not need to separately… */
	networkProcessingMode?: string | null;
	/** The type of transactions processed over this payment method. Allowed values: - **pos** for in-person payments. - **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. - **ecom** for… */
	processingType?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementReceiptOptions = {
	/** The text of the first header line to be shown on the receipt. */
	headerLine1?: string | null;
	/** The text of the second header line to be shown on the receipt. */
	headerLine2?: string | null;
	/** The receipt logo converted to a Base64-encoded string. The image must be a .bmp file of < 256 KB, dimensions 240 (H) x 384 (W) px. */
	logo?: string | null;
	/** Indicates whether a screen appears asking if you want to print the shopper receipt. */
	promptBeforePrinting?: boolean | null;
	/** Data to print on the receipt as a QR code. This can include static text and the following variables: - `${merchantreference}`: the merchant reference of the transaction. - `${pspreference}`: the PSP reference of the transaction. For example,… */
	qrCodeData?: string | null;
};

export type AdyenManagementReceiptPrinting = {
	/** Print a merchant receipt when the payment is approved. */
	merchantApproved?: boolean | null;
	/** Print a merchant receipt when the transaction is cancelled. */
	merchantCancelled?: boolean | null;
	/** Print a merchant receipt when capturing the payment is approved. */
	merchantCaptureApproved?: boolean | null;
	/** Print a merchant receipt when capturing the payment is refused. */
	merchantCaptureRefused?: boolean | null;
	/** Print a merchant receipt when the refund is approved. */
	merchantRefundApproved?: boolean | null;
	/** Print a merchant receipt when the refund is refused. */
	merchantRefundRefused?: boolean | null;
	/** Print a merchant receipt when the payment is refused. */
	merchantRefused?: boolean | null;
	/** Print a merchant receipt when a previous transaction is voided. */
	merchantVoid?: boolean | null;
	/** Print a shopper receipt when the payment is approved. */
	shopperApproved?: boolean | null;
	/** Print a shopper receipt when the transaction is cancelled. */
	shopperCancelled?: boolean | null;
	/** Print a shopper receipt when capturing the payment is approved. */
	shopperCaptureApproved?: boolean | null;
	/** Print a shopper receipt when capturing the payment is refused. */
	shopperCaptureRefused?: boolean | null;
	/** Print a shopper receipt when the refund is approved. */
	shopperRefundApproved?: boolean | null;
	/** Print a shopper receipt when the refund is refused. */
	shopperRefundRefused?: boolean | null;
	/** Print a shopper receipt when the payment is refused. */
	shopperRefused?: boolean | null;
	/** Print a shopper receipt when a previous transaction is voided. */
	shopperVoid?: boolean | null;
};

export type AdyenManagementReferenced = {
	/** Indicates whether referenced refunds are enabled on the standalone terminal. */
	enableStandaloneRefunds?: boolean | null;
};

export type AdyenManagementRefunds = {
	/** Settings for referenced refunds. */
	referenced?: AdyenManagementReferenced | null;
	/** Settings for unreferenced refunds. */
	unreferenced?: AdyenManagementUnreferenced | null;
};

export type AdyenManagementReleaseUpdateDetails = {
	/** Type of terminal action: Update Release. */
	type?: string | null;
	/** Boolean flag that tells if the terminal should update at the first next maintenance call. If false, terminal will update on its configured reboot time. */
	updateAtFirstMaintenanceCall?: boolean | null;
};

export type AdyenManagementReprocessAndroidAppResponse = {
	/** The result of the reprocess. */
	Message?: string | null;
};

export type AdyenManagementRequestActivationResponse = {
	/** The unique identifier of the company account. */
	companyId?: string | null;
	/** The unique identifier of the merchant account you requested to activate. */
	merchantId?: string | null;
};

export type AdyenManagementScheduleTerminalActionsResponse = {
	/** Information about the action to take. */
	actionDetails?:
		| (
				| AdyenManagementForceRebootDetails
				| AdyenManagementInstallAndroidAppDetails
				| AdyenManagementInstallAndroidCertificateDetails
				| AdyenManagementReleaseUpdateDetails
				| AdyenManagementUninstallAndroidAppDetails
				| AdyenManagementUninstallAndroidCertificateDetails
		  )
		| null;
	/** A list containing a terminal ID and an action ID for each terminal that the action was scheduled for. */
	items?: Array<AdyenManagementTerminalActionScheduleDetail> | null;
	/** The date and time when the action should happen. Format: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** The action is sent with the first [maintenance… */
	scheduledAt?: string | null;
	/** The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store. */
	storeId?: string | null;
	/** The validation errors that occurred in the list of terminals, and for each error the IDs of the terminals that the error applies to. */
	terminalsWithErrors?: { [key: string]: Array<string> } | null;
	/** The number of terminals for which scheduling the action failed. */
	totalErrors?: number | null;
	/** The number of terminals for which the action was successfully scheduled. This doesn't mean the action has happened yet. */
	totalScheduled?: number | null;
};

export type AdyenManagementSepaDirectDebitResponseInfo = {
	/** Creditor id */
	creditorId?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementSettings = {
	/** The preferred Wi-Fi band, for use if the terminals support multiple bands. Possible values: All, 2.4GHz, 5GHz. */
	band?: string | null;
	/** Indicates whether roaming is enabled on the terminals. */
	roaming?: boolean | null;
	/** The connection time-out in seconds. Minimum value: 0. */
	timeout?: number | null;
};

export type AdyenManagementShippingLocation = {
	/** The address details of the shipping location. */
	address?: AdyenManagementAddress | null;
	/** The contact details for the shipping location. */
	contact?: AdyenManagementContact | null;
	/** The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order. */
	id?: string | null;
	/** The unique name of the shipping location. */
	name?: string | null;
};

export type AdyenManagementShippingLocationsResponse = {
	/** Physical locations where orders can be shipped to. */
	data?: Array<AdyenManagementShippingLocation> | null;
};

export type AdyenManagementSignature = {
	/** If `skipSignature` is false, indicates whether the shopper should provide a signature on the display (**true**) or on the merchant receipt (**false**). */
	askSignatureOnScreen?: boolean | null;
	/** Name that identifies the terminal. */
	deviceName?: string | null;
	/** Slogan shown on the start screen of the device. */
	deviceSlogan?: string | null;
	/** Skip asking for a signature. This is possible because all global card schemes (American Express, Diners, Discover, JCB, MasterCard, VISA, and UnionPay) regard a signature as optional. */
	skipSignature?: boolean | null;
};

export type AdyenManagementSodexoResponseInfo = {
	/** Sodexo merchantContactPhone */
	merchantContactPhone?: string | null;
};

export type AdyenManagementSofortResponseInfo = {
	/** Sofort currency code. For example, **EUR**. */
	currencyCode?: string | null;
	/** Sofort logo. Format: Base64-encoded string. */
	logo?: string | null;
};

export type AdyenManagementSplitConfiguration = {
	/** Your description for the split configuration. */
	description?: string | null;
	/** Array of rules that define the split configuration behavior. */
	rules?: Array<AdyenManagementSplitConfigurationRule> | null;
	/** Unique identifier of the split configuration. */
	splitConfigurationId?: string | null;
};

export type AdyenManagementSplitConfigurationList = {
	/** List of split configurations applied to the stores under the merchant account. */
	data?: Array<AdyenManagementSplitConfiguration> | null;
};

export type AdyenManagementSplitConfigurationLogic = {
	/** Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	acquiringFees?: string | null;
	/** Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. */
	additionalCommission?: AdyenManagementAdditionalCommission | null;
	/** Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	adyenCommission?: string | null;
	/** Deducts the fees due to Adyen (markup or commission) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	adyenFees?: string | null;
	/** Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	adyenMarkup?: string | null;
	/** Specifies how and from which balance account(s) to deduct the chargeback amount. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**. */
	chargeback?: string | null;
	/** Deducts the chargeback costs from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount** */
	chargebackCostAllocation?: string | null;
	/** Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account. */
	commission?: AdyenManagementCommission | null;
	/** Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC). > This field is in pilot phase, and not yet available for all platforms. */
	dcc?: AdyenManagementSplitDcc | null;
	/** Deducts the interchange fee from specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	interchange?: string | null;
	/** Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying… */
	paymentFee?: string | null;
	/** Specifies how and from which balance account(s) to deduct the refund amount. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio** */
	refund?: string | null;
	/** Deducts the refund costs from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount** */
	refundCostAllocation?: string | null;
	/** Books the amount left over after currency conversion to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount**. */
	remainder?: string | null;
	/** Deducts the scheme fee from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
	schemeFee?: string | null;
	/** Unique identifier of the collection of split instructions that are applied when the rule conditions are met. */
	splitLogicId?: string | null;
	/** Books the surcharge amount to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount** */
	surcharge?: string | null;
	/** Books the tips (gratuity) to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount**. */
	tip?: string | null;
};

export type AdyenManagementSplitConfigurationRule = {
	/** The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction. Possible values: * **domestic**: The card issuer and the store where the… */
	cardRegion?: string | null;
	/** The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards. * **ANY** (default): The split logic applies to all cards, regardless of its usage type. * **commercial**: The split logic applies to commercial cards only. *… */
	cardUsageType?: string | null;
	/** The currency condition that defines whether the split logic applies. Its value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217). */
	currency?: string | null;
	/** The funding source of the payment method. Possible values: * **credit** * **debit** * **prepaid** * **deferred_debit** * **charged** * **ANY** */
	fundingSource?: string | null;
	/** The payment method condition that defines whether the split logic applies. Possible values: * [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method. * **ANY**: Apply the split logic for all available… */
	paymentMethod?: string | null;
	/** The unique identifier of the split configuration rule. */
	ruleId?: string | null;
	/** The sales channel condition that defines whether the split logic applies. Possible values: * **Ecommerce**: Online transactions where the cardholder is present. * **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). *… */
	shopperInteraction?: string | null;
	/** Contains the split logic that is applied if the rule conditions are met. */
	splitLogic?: AdyenManagementSplitConfigurationLogic | null;
};

export type AdyenManagementSplitDcc = {
	accountHolderPercentage?: number | null;
};

export type AdyenManagementStandalone = {
	/** The default currency of the standalone payment terminal as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code. */
	currencyCode?: string | null;
	/** Indicates whether the tipping options specified in `gratuities` are enabled on the standalone terminal. */
	enableGratuities?: boolean | null;
	/** Enable standalone mode. */
	enableStandalone?: boolean | null;
	/** The merchant reference to be sent with every transaction when the terminal is in standalone mode. Used for reconciliation. This property also accepts one or more variables as input, together with plain text. When this property reaches the terminal, the terminal replaces the variables with the… */
	merchantReference?: string | null;
};

export type AdyenManagementStarResponseInfo = {
	/** Indicates the processing flow for the payment method. Possible values: - **auth**: If you have not [configured automatic capture](https://docs.adyen.com/online-payments/capture#types-of-capture) for the transaction, you must manually capture the funds. - **sale**: You do not need to separately… */
	networkProcessingMode?: string | null;
	/** The type of transactions processed over this payment method. Allowed values: - **pos** for in-person payments. - **billpay** for subscription payments, both the initial payment and the later recurring payments. These transactions have `recurringProcessingModel` **Subscription**. - **ecom** for… */
	processingType?: string | null;
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementStore = {
	/** Reference to resources connected with the store. */
	_links?: AdyenManagementLinks | null;
	/** The address of the store. */
	address?: AdyenManagementStoreLocation | null;
	/** The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businesslines__resParam_id) that the store is associated with. If not specified, the business line of the merchant account is used. Required when there are multiple business lines under… */
	businessLineIds?: Array<string> | null;
	/** The description of the store. */
	description?: string | null;
	/** The unique identifier of the store, used by certain payment methods and tax authorities. Required for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators. Optional for SIRET in France, up to 14 digits. Optional for Zip in Australia, up to… */
	externalReferenceId?: string | null;
	/** The unique identifier of the store. This value is generated by Adyen. */
	id?: string | null;
	/** The localized information of the store. */
	localizedInformation?: AdyenManagementLocalizedInformation | null;
	/** The unique identifier of the merchant account that the store belongs to. */
	merchantId?: string | null;
	/** The phone number of the store, including '+' and country code in the [E.164](https://en.wikipedia.org/wiki/E.164) format. */
	phoneNumber?: string | null;
	/** A reference to recognize the store by. Also known as the store code. Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_) */
	reference?: string | null;
	/** The store name shown on the shopper's bank or credit card statement and on the shopper receipt. */
	shopperStatement?: string | null;
	/** Rules for Adyen for Platforms merchants to split the transaction amount and fees. */
	splitConfiguration?: AdyenManagementStoreSplitConfiguration | null;
	/** The status of the store. Possible values are: - **active**. This value is assigned automatically when a store is created. - **inactive**. The terminals under the store are blocked from accepting new transactions, but capturing outstanding transactions is still possible. - **closed**. This status… */
	status?: string | null;
	/** The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals. */
	subMerchantData?: AdyenManagementSubMerchantData | null;
};

export type AdyenManagementStoreAndForward = {
	/** The maximum amount that the terminal accepts for a single store-and-forward payment. */
	maxAmount?: Array<AdyenManagementMinorUnitsMonetaryValue> | null;
	/** The maximum number of store-and-forward transactions per terminal that you can process while offline. */
	maxPayments?: number | null;
	/** The type of card for which the terminal accepts store-and-forward payments. You can specify multiple card types. */
	supportedCardTypes?: AdyenManagementSupportedCardTypes | null;
};

export type AdyenManagementStoreLocation = {
	/** The name of the city. */
	city?: string | null;
	/** The two-letter country code in [ISO_3166-1_alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	country?: string | null;
	/** The street address. */
	line1?: string | null;
	/** Second address line. */
	line2?: string | null;
	/** Third address line. */
	line3?: string | null;
	/** The postal code. */
	postalCode?: string | null;
	/** The state or province code as defined in [ISO 3166-2](https://www.iso.org/standard/72483.html). For example, **ON** for Ontario, Canada. Required for the following countries: - Australia - Brazil - Canada - India - Mexico - New Zealand - United States */
	stateOrProvince?: string | null;
};

export type AdyenManagementStoreSplitConfiguration = {
	/** The [unique identifier of the balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__queryParam_id) to which the split amount must be booked, depending on the defined [split… */
	balanceAccountId?: string | null;
	/** The unique identifier of the [split configuration profile](https://docs.adyen.com/platforms/automatic-split-configuration/create-split-configuration/). */
	splitConfigurationId?: string | null;
};

export type AdyenManagementSubMerchantData = {
	/** The email associated with the sub-merchant's account. */
	email?: string | null;
	/** A unique identifier that you create for the sub-merchant, used by schemes to identify the sub-merchant. * Format: Alphanumeric * Maximum length: 15 characters */
	id?: string | null;
	/** The sub-merchant's 4-digit Merchant Category Code (MCC). * Format: Numeric * Fixed length: 4 digits */
	mcc?: string | null;
	/** The name of the sub-merchant. Based on scheme specifications, this value will overwrite the shopper statement that will appear in the card statement. * Format: Alphanumeric * Maximum length: 22 characters */
	name?: string | null;
};

export type AdyenManagementSupportedCardTypes = {
	/** Set to **true** to accept credit cards. */
	credit?: boolean | null;
	/** Set to **true** to accept debit cards. */
	debit?: boolean | null;
	/** Set to **true** to accept cards that allow deferred debit. */
	deferredDebit?: boolean | null;
	/** Set to **true** to accept prepaid cards. */
	prepaid?: boolean | null;
	/** Set to **true** to accept card types for which the terminal can't determine the funding source while offline. */
	unknown?: boolean | null;
};

export type AdyenManagementSurcharge = {
	/** Show the surcharge details on the terminal, so the shopper can confirm. */
	askConfirmation?: boolean | null;
	/** Surcharge fees or percentages for specific cards, funding sources (credit or debit), and currencies. */
	configurations?: Array<AdyenManagementConfiguration> | null;
	/** Show the maximum surcharge rate to the shopper on the present card screen before they tap. */
	disclosureOnPresentCard?: boolean | null;
	/** Exclude the tip amount from the surcharge calculation. */
	excludeGratuityFromSurcharge?: boolean | null;
};

export type AdyenManagementSvsResponseInfo = {
	/** The merchant ID (MID) that the acquirer recognizes you by. */
	authorisationMid?: string | null;
	/** The three-character ISO currency code, example **USD** */
	currencyCode?: string | null;
};

export type AdyenManagementSwishResponseInfo = {
	/** Swish number. Format: 10 digits without spaces. For example, **1231111111**. */
	swishNumber?: string | null;
};

export type AdyenManagementTapToPay = {
	/** The text shown on the screen during the Tap to Pay transaction. */
	merchantDisplayName?: string | null;
};

export type AdyenManagementTerminal = {
	/** Indicates the account level to which the terminal is assigned, the [assignment status](https://docs.adyen.com/point-of-sale/automating-terminal-management/assign-terminals-api), and where the terminals is in the process of being reassigned to. */
	assignment?: AdyenManagementTerminalAssignment | null;
	/** The [regional base URL](https://docs.adyen.com/api-explorer/terminal-api/1/overview#endpoints-for-cloud-communications) to use for sending Terminal API requests when using cloud communications. */
	cloudDeviceApiEndpoint?: string | null;
	/** Information about bluetooth, cellular, ethernet and wifi connectivity for the terminal. */
	connectivity?: AdyenManagementTerminalConnectivity | null;
	/** The country code of the country where the terminal is located. */
	countryCode?: string | null;
	/** The software release currently in use on the terminal. */
	firmwareVersion?: string | null;
	/** The unique identifier of the terminal. */
	id?: string | null;
	/** A list of Android apps installed on the terminal. */
	installedAPKs?: Array<AdyenManagementInstalledAPKs> | null;
	/** Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago. */
	lastActivityAt?: string | null;
	/** Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago. */
	lastTransactionAt?: string | null;
	/** The model name of the terminal. */
	model?: string | null;
	/** The exact time of the terminal reboot, in the timezone of the terminal in **HH:mm** format. */
	restartLocalTime?: string | null;
	/** The serial number of the terminal. */
	serialNumber?: string | null;
};

export type AdyenManagementTerminalActionScheduleDetail = {
	/** The ID of the action on the specified terminal. */
	id?: string | null;
	/** The unique ID of the terminal that the action applies to. */
	terminalId?: string | null;
};

export type AdyenManagementTerminalAssignment = {
	/** The unique identifier of the company account to which terminal is assigned. */
	companyId?: string | null;
	/** The unique identifier of the merchant account to which terminal is assigned. */
	merchantId?: string | null;
	/** Indicates where the terminal is in the process of being reassigned to. */
	reassignmentTarget?: AdyenManagementTerminalReassignmentTarget | null;
	/** The status of the reassignment. Possible values: * `reassignmentInProgress`: the terminal was boarded and is now scheduled to remove the configuration. Wait for the terminal to synchronize with the Adyen platform. * `deployed`: the terminal is deployed and reassigned. * `inventory`: the terminal… */
	status?: string | null;
	/** The unique identifier of the store to which terminal is assigned. */
	storeId?: string | null;
};

export type AdyenManagementTerminalConnectivity = {
	bluetooth?: AdyenManagementTerminalConnectivityBluetooth | null;
	cellular?: AdyenManagementTerminalConnectivityCellular | null;
	ethernet?: AdyenManagementTerminalConnectivityEthernet | null;
	wifi?: AdyenManagementTerminalConnectivityWifi | null;
};

export type AdyenManagementTerminalConnectivityBluetooth = {
	/** The terminal's Bluetooth IP address. */
	ipAddress?: string | null;
	/** The terminal's Bluetooth MAC address. */
	macAddress?: string | null;
};

export type AdyenManagementTerminalConnectivityCellular = {
	/** The integrated circuit card identifier (ICCID) of the primary SIM card in the terminal. */
	iccid?: string | null;
	/** The integrated circuit card identifier (ICCID) of the secondary SIM card in the terminal, typically used for a [third-party SIM card](https://docs.adyen.com/point-of-sale/design-your-integration/network-and-connectivity/cellular-failover/#using-a-third-party-sim-card). */
	iccid2?: string | null;
	/** On a terminal that supports 3G or 4G connectivity, indicates the status of the primary SIM card in the terminal. */
	status?: string | null;
};

export type AdyenManagementTerminalConnectivityEthernet = {
	/** The terminal's ethernet IP address. */
	ipAddress?: string | null;
	/** The ethernet link negotiation that the terminal uses. */
	linkNegotiation?: string | null;
	/** The terminal's ethernet MAC address. */
	macAddress?: string | null;
};

export type AdyenManagementTerminalConnectivityWifi = {
	/** The terminal's IP address in the Wi-Fi network. */
	ipAddress?: string | null;
	/** The terminal's MAC address in the Wi-Fi network. */
	macAddress?: string | null;
	/** The SSID of the Wi-Fi network that the terminal is connected to. */
	ssid?: string | null;
};

export type AdyenManagementTerminalInstructions = {
	/** Indicates whether the Adyen app on the payment terminal restarts automatically when the configuration is updated. */
	adyenAppRestart?: boolean | null;
};

export type AdyenManagementTerminalModelsResponse = {
	/** The terminal models that the API credential has access to. */
	data?: Array<AdyenManagementIdName> | null;
};

export type AdyenManagementTerminalOrder = {
	/** The details of the entity that the order is billed to. */
	billingEntity?: AdyenManagementBillingEntity | null;
	/** The merchant-defined purchase order number. This will be printed on the packing list. */
	customerOrderReference?: string | null;
	/** The unique identifier of the order. */
	id?: string | null;
	/** The products included in the order. */
	items?: Array<AdyenManagementOrderItem> | null;
	/** The date and time that the order was placed, in UTC ISO 8601 format. For example, "2011-12-03T10:15:30Z". */
	orderDate?: string | null;
	/** The details of the location where the order is shipped to. */
	shippingLocation?: AdyenManagementShippingLocation | null;
	/** The processing status of the order. */
	status?: string | null;
	/** The URL, provided by the carrier company, where the shipment can be tracked. */
	trackingUrl?: string | null;
};

export type AdyenManagementTerminalOrdersResponse = {
	/** List of orders for payment terminal packages and parts. */
	data?: Array<AdyenManagementTerminalOrder> | null;
};

export type AdyenManagementTerminalProduct = {
	/** Information about items included and integration options. */
	description?: string | null;
	/** The unique identifier of the product. */
	id?: string | null;
	/** A list of parts included in the terminal package. */
	itemsIncluded?: Array<string> | null;
	/** The descriptive name of the product. */
	name?: string | null;
	/** The price of the product. */
	price?: AdyenManagementTerminalProductPrice | null;
};

export type AdyenManagementTerminalProductPrice = {
	/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). */
	currency?: string | null;
	/** The price of the item. */
	value?: number | null;
};

export type AdyenManagementTerminalProductsResponse = {
	/** Terminal products that can be ordered. */
	data?: Array<AdyenManagementTerminalProduct> | null;
};

export type AdyenManagementTerminalReassignmentTarget = {
	/** The unique identifier of the company account to which the terminal is reassigned. */
	companyId?: string | null;
	/** Indicates if the terminal is reassigned to the inventory of the merchant account. - If **true**, the terminal is in the inventory of the merchant account and cannot process transactions. - If **false**, the terminal is reassigned directly to the merchant account and can process transactions. */
	inventory?: boolean | null;
	/** The unique identifier of the merchant account to which the terminal is reassigned. */
	merchantId?: string | null;
	/** The unique identifier of the store to which the terminal is reassigned. */
	storeId?: string | null;
};

export type AdyenManagementTerminalSettings = {
	/** Settings to define the header of the shopper receipt. */
	cardholderReceipt?: AdyenManagementCardholderReceipt | null;
	/** Settings for terminal connectivity features. */
	connectivity?: AdyenManagementConnectivity | null;
	/** Settings for Dynamic Currency Conversion (DCC). */
	dcc?: AdyenManagementDcc | null;
	/** Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip. */
	gratuities?: Array<AdyenManagementGratuity> | null;
	/** Settings for terminal hardware features. */
	hardware?: AdyenManagementHardware | null;
	/** Settings for the home screen. */
	homeScreen?: AdyenManagementHomeScreenSettings | null;
	/** Settings for kiosk mode. */
	kioskMode?: AdyenManagementKioskModeSettings | null;
	/** Settings for localization. */
	localization?: AdyenManagementLocalization | null;
	/** Settings for Mail Order/Telephone Order transactions. */
	moto?: AdyenManagementMoto | null;
	/** Settings for a Terminal API integration. */
	nexo?: AdyenManagementNexo | null;
	/** Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features. */
	offlineProcessing?: AdyenManagementOfflineProcessing | null;
	/** Settings for an Oracle Payment Interface (OPI) integration. */
	opi?: AdyenManagementOpi | null;
	/** Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features. */
	passcodes?: AdyenManagementPasscodes | null;
	/** Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features. */
	payAtTable?: AdyenManagementPayAtTable | null;
	/** Settings for payment features. */
	payment?: AdyenManagementPayment | null;
	/** Generic receipt settings. */
	receiptOptions?: AdyenManagementReceiptOptions | null;
	/** Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for. */
	receiptPrinting?: AdyenManagementReceiptPrinting | null;
	/** Settings for refunds. */
	refunds?: AdyenManagementRefunds | null;
	/** Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment. */
	showCalculatedPercentageTippingAmount?: boolean | null;
	/** Settings to skip signature, sign on display, or sign on receipt. */
	signature?: AdyenManagementSignature | null;
	/** Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**. */
	skipTipConfirmationOnTerminal?: boolean | null;
	/** Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features. */
	standalone?: AdyenManagementStandalone | null;
	/** Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure. */
	storeAndForward?: AdyenManagementStoreAndForward | null;
	/** Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features. */
	surcharge?: AdyenManagementSurcharge | null;
	/** Settings for Tap to Pay. */
	tapToPay?: AdyenManagementTapToPay | null;
	/** Settings to define the behaviour of the payment terminal. */
	terminalInstructions?: AdyenManagementTerminalInstructions | null;
	/** Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out). */
	timeouts?: AdyenManagementTimeouts | null;
	/** Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks. */
	wifiProfiles?: AdyenManagementWifiProfiles | null;
};

export type AdyenManagementTestOutput = {
	/** Unique identifier of the merchant account that the notification is about. */
	merchantId?: string | null;
	/** A short, human-readable explanation of the test result. Your server must respond with **HTTP 2xx* for the test webhook to be successful (`data.status`: **success**). Find out more about [accepting notifications](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks) You can use… */
	output?: string | null;
	/** The [body of the notification webhook](https://docs.adyen.com/development-resources/webhooks/understand-notifications#notification-structure) that was sent to your server. */
	requestSent?: string | null;
	/** The HTTP response code for your server's response to the test webhook. You can use the value of this field together with the the [`output`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/merchants/{merchantId}/webhooks/{id}/test__resParam_data-output) field value to troubleshoot… */
	responseCode?: string | null;
	/** The time between sending the test webhook and receiving the response from your server. You can use it as an indication of how long your server takes to process a webhook notification. Measured in milliseconds, for example **304 ms**. */
	responseTime?: string | null;
	/** The status of the test request. Possible values are: * **success**, `data.responseCode`: **2xx**. * **failed**, in all other cases. You can use the value of the… */
	status?: string | null;
};

export type AdyenManagementTestWebhookResponse = {
	/** List with test results. Each test webhook we send has a list element with the result. */
	data?: Array<AdyenManagementTestOutput> | null;
};

/** A single asset within a terminal theme, with a CDN URL. */
export type AdyenManagementThemeAsset = {
	/** The terminal model that the asset is for. Must be one of the supported terminal models. */
	model?: string | null;
	/** The screen type that the asset is for. Possible values: **logo**, **homeScreen**, **idleScreen**, **afterPaymentScreen**, **shopperEngagementScreen**. */
	type?: string | null;
	/** The CDN URL for this asset, including the token as a query parameter (?token=). This URL is valid for 24 hours. */
	url?: string | null;
};

/** The terminal display mode. Possible values: **dark**, **light**. */
export type AdyenManagementThemeMode = string;

/** The summary for a terminal theme in a list response. */
export type AdyenManagementThemeSummary = {
	/** The unique identifier of the theme. */
	id?: string | null;
	/** The terminal display mode. Possible values: **dark**, **light**. */
	mode?: AdyenManagementThemeMode | null;
	/** The name of the theme. */
	name?: string | null;
};

/** The response containing full terminal theme details including asset CDN URLs. */
export type AdyenManagementThemeWithAssetDetails = {
	/** The list of assets that have been added to the theme, including the CDN URLs of the assets. */
	assets?: Array<AdyenManagementThemeAsset> | null;
	/** The unique identifier of the theme. */
	id?: string | null;
	/** The terminal display mode. Possible values: **dark**, **light**. */
	mode?: AdyenManagementThemeMode | null;
	/** The name of the theme. */
	name?: string | null;
};

export type AdyenManagementTicketResponseInfo = {
	/** Ticket requestorId */
	requestorId?: string | null;
};

export type AdyenManagementTimeouts = {
	/** Indicates the number of seconds of inactivity after which the terminal display goes into sleep mode. */
	fromActiveToSleep?: number | null;
};

export type AdyenManagementTransactionDescriptionResponseInfo = {
	/** The text to be shown on the shopper's bank statement. We recommend sending a maximum of 22 characters, otherwise banks might truncate the string. Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**. */
	doingBusinessAsName?: string | null;
	/** The type of transaction description you want to use: - **fixed**: The transaction description set in this request is used for all payments with this payment method. - **append**: The transaction description set in this request is used as a base for all payments with this payment method. The… */
	type?: string | null;
};

export type AdyenManagementTwintResponseInfo = {
	/** Twint logo. Format: Base64-encoded string. */
	logo?: string | null;
};

export type AdyenManagementUninstallAndroidAppDetails = {
	/** The unique identifier of the app to be uninstalled. */
	appId?: string | null;
	/** Type of terminal action: Uninstall an Android app. */
	type?: string | null;
};

export type AdyenManagementUninstallAndroidCertificateDetails = {
	/** The unique identifier of the certificate to be uninstalled. */
	certificateId?: string | null;
	/** Type of terminal action: Uninstall an Android certificate. */
	type?: string | null;
};

export type AdyenManagementUnreferenced = {
	/** Indicates whether unreferenced refunds are enabled on the terminal. > You're fully liable for losses resulting from fraudulent or duplicate unreferenced refunds. We recommend that you [set an unreferenced refund limit and a refund… */
	enableUnreferencedRefunds?: boolean | null;
};

/** The response containing the updated terminal theme details. */
export type AdyenManagementUpdateThemeResponse = {
	/** The unique identifier of the theme. */
	id?: string | null;
	/** The terminal display mode. Possible values: **dark**, **light**. */
	mode?: AdyenManagementThemeMode | null;
	/** The name of the theme. */
	name?: string | null;
};

export type AdyenManagementUploadAndroidAppResponse = {
	/** The unique identifier of the uploaded Android app. */
	id?: string | null;
};

export type AdyenManagementUploadAndroidCertificateResponse = {
	/** The unique identifier of the uploaded Android certificate. */
	id?: string | null;
};

export type AdyenManagementUrl = {
	/** Indicates if the message sent to this URL should be encrypted. */
	encrypted?: boolean | null;
	/** The password for authentication of the notifications. */
	password?: string | null;
	/** The URL in the format: http(s)://domain.com. */
	url?: string | null;
	/** The username for authentication of the notifications. */
	username?: string | null;
};

export type AdyenManagementUser = {
	/** References to resources connected with this user. */
	_links?: AdyenManagementLinks | null;
	/** The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user. */
	accountGroups?: Array<string> | null;
	/** Indicates whether this user is active. */
	active?: boolean | null;
	/** Set of apps available to this user */
	apps?: Array<string> | null;
	/** The email address of the user. */
	email?: string | null;
	/** The unique identifier of the user. */
	id?: string | null;
	/** The user's full name. */
	name?: AdyenManagementName | null;
	/** The list of [roles](https://docs.adyen.com/account/user-roles) for this user. */
	roles?: Array<string> | null;
	/** The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**. */
	timeZoneCode?: string | null;
	/** The username for this user. */
	username?: string | null;
};

export type AdyenManagementValuelinkResponseInfo = {
	/** Alternate Merchant Number */
	alternateMerchantNumber?: string | null;
	/** Authorisation Mid */
	authorisationMid?: string | null;
	/** PIN Support. For ecommerce, PIN is required. */
	pinSupport?: string | null;
	/** Terminal ID */
	terminalId?: string | null;
};

export type AdyenManagementVippsResponseInfo = {
	/** Vipps logo. Format: Base64-encoded string. */
	logo?: string | null;
	/** Vipps subscription cancel url (required in case of [recurring payments](https://docs.adyen.com/online-payments/tokenization)) */
	subscriptionCancelUrl?: string | null;
};

export type AdyenManagementVisaResponseInfo = {
	/** Information regarding the transaction description. */
	transactionDescription?: AdyenManagementTransactionDescriptionResponseInfo | null;
};

export type AdyenManagementWeChatPayPosResponseInfo = {
	/** The name of the contact person from merchant support. */
	contactPersonName?: string | null;
	/** The email address of merchant support. */
	email?: string | null;
};

export type AdyenManagementWeChatPayResponseInfo = {
	/** The name of the contact person from merchant support. */
	contactPersonName?: string | null;
	/** The email address of merchant support. */
	email?: string | null;
};

export type AdyenManagementWebhook = {
	/** References to resources connected with this webhook. */
	_links?: AdyenManagementWebhookLinks | null;
	/** Indicates if expired SSL certificates are accepted. Default value: **false**. */
	acceptsExpiredCertificate?: boolean | null;
	/** Indicates if self-signed SSL certificates are accepted. Default value: **false**. */
	acceptsSelfSignedCertificate?: boolean | null;
	/** Indicates if untrusted SSL certificates are accepted. Default value: **false**. */
	acceptsUntrustedRootCertificate?: boolean | null;
	/** Reference to the account the webook is set on. */
	accountReference?: string | null;
	/** Indicates if the webhook configuration is active. The field must be **true** for you to receive webhooks about events related an account. */
	active?: boolean | null;
	/** Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional… */
	additionalSettings?: AdyenManagementAdditionalSettingsResponse | null;
	/** The alias of our SSL certificate. When you receive a notification from us, the alias from the HMAC signature will match this alias. */
	certificateAlias?: string | null;
	/** Format or protocol for receiving webhooks. Possible values: * **soap** * **http** * **json** */
	communicationFormat?: string | null;
	/** Your description for this webhook configuration. */
	description?: string | null;
	/** SSL version to access the public webhook URL specified in the `url` field. Possible values: * **TLSv1.3** * **TLSv1.2** * **HTTP** - Only allowed on Test environment. If not specified, the webhook will use `sslVersion`: **TLSv1.2**. */
	encryptionProtocol?: string | null;
	/** Shows how merchant accounts are included in company-level webhooks. Possible values: * **includeAccounts** * **excludeAccounts** * **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`. */
	filterMerchantAccountType?: string | null;
	/** A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`. Required if `filterMerchantAccountType` is either: * **includeAccounts** * **excludeAccounts** Not needed for… */
	filterMerchantAccounts?: Array<string> | null;
	/** Indicates if the webhook configuration has errors that need troubleshooting. If the value is **true**, troubleshoot the configuration using the [testing endpoint](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookid}/test). */
	hasError?: boolean | null;
	/** Indicates if the webhook is password protected. */
	hasPassword?: boolean | null;
	/** The [checksum](https://en.wikipedia.org/wiki/Key_checksum_value) of the HMAC key generated for this webhook. You can use this value to uniquely identify the HMAC key configured for this webhook. */
	hmacKeyCheckValue?: string | null;
	/** Unique identifier for this webhook. */
	id?: string | null;
	/** Network type for Terminal API details webhooks. */
	networkType?: string | null;
	/** Indicates if the SOAP action header needs to be populated. Default value: **false**. Only applies if `communicationFormat`: **soap**. */
	populateSoapActionHeader?: boolean | null;
	/** The type of webhook. Possible values are: - **standard** - **account-settings-notification** - **banktransfer-notification** - **boletobancario-notification** - **directdebit-notification** - **ach-notification-of-change-notification** - **direct-debit-notice-of-change-notification** -… */
	type?: string | null;
	/** Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**. */
	url?: string | null;
	/** Username to access the webhook URL. */
	username?: string | null;
};

export type AdyenManagementWebhookLinks = {
	/** The company account that the webhook is configured for. Only present for company-level webhooks. */
	company?: AdyenManagementLinksElement | null;
	/** Generate an HMAC key. */
	generateHmac?: AdyenManagementLinksElement | null;
	/** The merchant account that the webhook is configured for. Only present for merchant-level webhooks. */
	merchant?: AdyenManagementLinksElement | null;
	/** Link to the resource itself. */
	self?: AdyenManagementLinksElement | null;
	/** Test the webhook setup. */
	testWebhook?: AdyenManagementLinksElement | null;
};

export type AdyenManagementWifiProfiles = {
	/** List of remote Wi-Fi profiles. */
	profiles?: Array<AdyenManagementProfile> | null;
	/** General Wi-Fi settings. */
	settings?: AdyenManagementSettings | null;
};

export type AdyenOperationInputs = {
	'account.get': Record<string, never>;
	'applePay.sessions.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** This is the name that your shoppers will see in the Apple Pay interface. The value returned as `configuration.merchantName` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. */
		displayName: string;
		/** The domain name you provided when you added Apple Pay in your Customer Area. This must match the `window.location.hostname` of the web shop. */
		domainName: string;
		/** Your merchant identifier registered with Apple Pay. Use the value of the `configuration.merchantId` field from the [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. */
		merchantIdentifier: string;
	};
	'calculateTax.create': {
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** The context used to calculate the tax. */
		taxCalculationContext: AdyenCheckoutTaxCalculationContextInput;
		/** The amount on which Adyen calculates the tax. The value must be greater than zero. */
		taxableAmount: AdyenCheckoutTaxableAmountInput;
	};
	'cardDetails.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** A minimum of the first six digits of the card number. The full card number gives the best result. You must be [fully PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide) to collect raw card data. Alternatively, you can use the `encryptedCardNumber` field. */
		cardNumber?: string;
		/** The shopper country code. Format: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) Example: NL or DE */
		countryCode?: string;
		/** The encrypted card number. */
		encryptedCardNumber?: string;
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** Your reference to uniquely identify the shopper that owns the `storedPaymentMethodId`. Required when `storedPaymentMethodId` is provided. */
		shopperReference?: string;
		/** The unique identifier of the stored payment method to look up, as returned by [`/storedPaymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/get/storedPaymentMethods). Use this to get the details of a stored card that is not present at charge time. When provided,… */
		storedPaymentMethodId?: string;
		/** The card brands you support. This is the [`brands`](https://docs.adyen.com/api-explorer/Checkout/latest/post/paymentMethods#responses-200-paymentMethods-brands) array from your [`/paymentMethods`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/paymentMethods) response. If not… */
		supportedBrands?: Array<string>;
	};
	'companies.androidApps.create': {
		/** The unique identifier of the company account. */
		companyId: string;
	};
	'companies.androidApps.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the app. */
		id: string;
	};
	'companies.androidApps.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 20 items on a page. */
		pageSize?: number;
		/** The package name that uniquely identifies the Android app. */
		packageName?: string;
		/** The version number of the app. */
		versionCode?: number;
	};
	'companies.androidApps.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the app. */
		id: string;
	};
	'companies.androidCertificates.create': {
		/** The unique identifier of the company account. */
		companyId: string;
	};
	'companies.androidCertificates.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 20 items on a page. */
		pageSize?: number;
		/** The name of the certificate. */
		certificateName?: string;
	};
	'companies.apiCredentials.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential. */
		allowedOrigins?: Array<string>;
		/** List of merchant accounts that the API credential has access to. */
		associatedMerchantAccounts?: Array<string>;
		/** Description of the API credential. */
		description?: string;
		/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials. */
		roles?: Array<string>;
	};
	'companies.apiCredentials.generateApiKey': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
	};
	'companies.apiCredentials.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
	};
	'companies.apiCredentials.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
	};
	'companies.apiCredentials.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
		/** Indicates if the API credential is enabled. */
		active?: boolean;
		/** The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential. */
		allowedOrigins?: Array<string>;
		/** List of merchant accounts that the API credential has access to. */
		associatedMerchantAccounts?: Array<string>;
		/** Description of the API credential. */
		description?: string;
		/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials. */
		roles?: Array<string>;
		/** The subject DN of the certificate issued by Adyen. */
		subjectDN?: string;
	};
	'companies.apiCredentialsAllowedOrigins.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
		/** References to resources linked to the allowed origin. */
		_links?: AdyenManagementLinksInput;
		/** Domain of the allowed origin. */
		domain: string;
		/** Unique identifier of the allowed origin. */
		id?: string;
	};
	'companies.apiCredentialsAllowedOrigins.delete': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
		/** Unique identifier of the allowed origin. */
		originId: string;
	};
	'companies.apiCredentialsAllowedOrigins.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
		/** Unique identifier of the allowed origin. */
		originId: string;
	};
	'companies.apiCredentialsAllowedOrigins.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
	};
	'companies.apiCredentialsGenerateClientKey.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
	};
	'companies.billingEntities.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The name of the billing entity. */
		name?: string;
	};
	'companies.campaignManagement.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifiers of the account holders associated with the donation campaign. */
		accountHolderIds?: Array<string>;
		/** The settings for in-person donations collected as part of the campaign. */
		inPerson?: AdyenManagementInPersonDonationSettingsInput;
		/** The name of the donation campaign. */
		name: string;
		/** The unique identifier of the nonprofit cause that the campaign supports. */
		nonprofitCauseId: string;
		/** The settings for online donations collected as part of the campaign. */
		online?: AdyenManagementOnlineDonationSettingsInput;
	};
	'companies.campaignManagement.delete': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the donation campaign to be deleted. */
		donationCampaignId: string;
	};
	'companies.campaignManagement.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the donation campaign to be updated. */
		donationCampaignId: string;
		/** The unique identifiers of the account holders associated with the donation campaign. */
		accountHolderIds?: Array<string> | null;
		/** The settings for in-person donations collected as part of the campaign. */
		inPerson?: AdyenManagementInPersonDonationSettingsUpdateInput | null;
		/** The name of the donation campaign. */
		name?: string;
		/** The settings for online donations collected as part of the campaign. */
		online?: AdyenManagementOnlineDonationSettingsUpdateInput | null;
	};
	'companies.campaignManagementAccountHolders.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the account holder. */
		accountHolderId: string;
		/** The campaign status to return campaigns that match. Allowed values: **inactive**, **active**, or **ended**. */
		status?: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
	};
	'companies.campaignManagementStatus.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the donation campaign to activate or end. */
		donationCampaignId: string;
		/** The desired status change. Possible values: **activate** or **end**. */
		status: AdyenManagementCampaignStatusTransitionInput;
	};
	'companies.clientCertificates.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'. NOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH… */
		apiCredential: string;
		/** Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling. */
		certificateSigningRequest: string;
	};
	'companies.clientCertificates.list': {
		/** The unique identifier of the company account. */
		companyId: string;
	};
	'companies.get': {
		/** The unique identifier of the company account. */
		companyId: string;
	};
	'companies.list': {
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
	};
	'companies.merchants.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
	};
	'companies.nonprofits.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** A query to return nonprofit organizations for, maximum 100 characters. For example, `&searchTerm=clean%20water`. */
		searchTerm?: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
		/** One or more United Nations Sustainable Development Goals to return nonprofit organizations for. Format: `unsdg_<number>`, for example, `&goal=unsdg_6&goal=unsdg_2`. */
		goal?: Array<string>;
		/** The unique identifiers of the account holders to be included in a donation campaign. */
		accountHolderIds: Array<string>;
	};
	'companies.shippingLocations.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The address details of the shipping location. */
		address?: AdyenManagementAddressInput;
		/** The contact details for the shipping location. */
		contact?: AdyenManagementContactInput;
		/** The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order. */
		id?: string;
		/** The unique name of the shipping location. */
		name?: string;
	};
	'companies.shippingLocations.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The name of the shipping location. */
		name?: string;
		/** The number of locations to skip. */
		offset?: number;
		/** The number of locations to return. */
		limit?: number;
	};
	'companies.terminalActions.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the terminal action. */
		actionId: string;
	};
	'companies.terminalActions.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 20 items on a page. */
		pageSize?: number;
		/** Returns terminal actions with the specified status. Allowed values: **pending**, **successful**, **failed**, **cancelled**, **tryLater**. */
		status?: string;
		/** Returns terminal actions of the specified type. Allowed values: **InstallAndroidApp**, **UninstallAndroidApp**, **InstallAndroidCertificate**, **UninstallAndroidCertificate**. */
		type?: string;
	};
	'companies.terminalLogos.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The terminal model. Possible values: E355, VX675WIFIBT, VX680, VX690, VX700, VX820, M400, MX925, P400Plus, UX300, UX410, V200cPlus, V240mPlus, V400cPlus, V400m, e280, e285, e285p, S1E, S1EL, S1F2, S1L, S1U, S7T. */
		model: string;
	};
	'companies.terminalLogos.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The terminal model. Possible values: E355, VX675WIFIBT, VX680, VX690, VX700, VX820, M400, MX925, P400Plus, UX300, UX410, V200cPlus, V240mPlus, V400cPlus, V400m, e280, e285, e285p, S1E, S1EL, S1F2, S1L, S1U, S7T. */
		model: string;
		/** The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal. */
		data?: string;
	};
	'companies.terminalModels.list': {
		/** The unique identifier of the company account. */
		companyId: string;
	};
	'companies.terminalOrders.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The identification of the billing entity to use for the order. > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request. */
		billingEntityId?: string;
		/** The merchant-defined purchase order reference. */
		customerOrderReference?: string;
		/** The products included in the order. */
		items?: Array<AdyenManagementOrderItemInput>;
		/** Type of order */
		orderType?: string;
		/** The identification of the shipping location to use for the order. */
		shippingLocationId?: string;
		/** The tax number of the billing entity. */
		taxId?: string;
	};
	'companies.terminalOrders.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the order. */
		orderId: string;
	};
	'companies.terminalOrders.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Your purchase order number. */
		customerOrderReference?: string;
		/** The order status. Possible values (not case-sensitive): Placed, Confirmed, Cancelled, Shipped, Delivered. */
		status?: string;
		/** The number of orders to skip. */
		offset?: number;
		/** The number of orders to return. */
		limit?: number;
	};
	'companies.terminalOrders.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the order. */
		orderId: string;
		/** The identification of the billing entity to use for the order. > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request. */
		billingEntityId?: string;
		/** The merchant-defined purchase order reference. */
		customerOrderReference?: string;
		/** The products included in the order. */
		items?: Array<AdyenManagementOrderItemInput>;
		/** Type of order */
		orderType?: string;
		/** The identification of the shipping location to use for the order. */
		shippingLocationId?: string;
		/** The tax number of the billing entity. */
		taxId?: string;
	};
	'companies.terminalOrdersCancel.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the order. */
		orderId: string;
	};
	'companies.terminalProducts.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The country to return products for, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **US** */
		country: string;
		/** The terminal model to return products for. Use the ID returned in the [GET `/terminalModels`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/companies/{companyId}/terminalModels) response. For example, **Verifone.M400** */
		terminalModelId?: string;
		/** The number of products to skip. */
		offset?: number;
		/** The number of products to return. */
		limit?: number;
	};
	'companies.terminalSettings.get': {
		/** The unique identifier of the company account. */
		companyId: string;
	};
	'companies.terminalSettings.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Settings to define the header of the shopper receipt. */
		cardholderReceipt?: AdyenManagementCardholderReceiptInput | null;
		/** Settings for terminal connectivity features. */
		connectivity?: AdyenManagementConnectivityInput | null;
		/** Settings for Dynamic Currency Conversion (DCC). */
		dcc?: AdyenManagementDccInput | null;
		/** Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip. */
		gratuities?: Array<AdyenManagementGratuityInput> | null;
		/** Settings for terminal hardware features. */
		hardware?: AdyenManagementHardwareInput | null;
		/** Settings for the home screen. */
		homeScreen?: AdyenManagementHomeScreenSettingsInput | null;
		/** Settings for kiosk mode. */
		kioskMode?: AdyenManagementKioskModeSettingsInput | null;
		/** Settings for localization. */
		localization?: AdyenManagementLocalizationInput | null;
		/** Settings for Mail Order/Telephone Order transactions. */
		moto?: AdyenManagementMotoInput | null;
		/** Settings for a Terminal API integration. */
		nexo?: AdyenManagementNexoInput | null;
		/** Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features. */
		offlineProcessing?: AdyenManagementOfflineProcessingInput | null;
		/** Settings for an Oracle Payment Interface (OPI) integration. */
		opi?: AdyenManagementOpiInput | null;
		/** Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features. */
		passcodes?: AdyenManagementPasscodesInput | null;
		/** Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features. */
		payAtTable?: AdyenManagementPayAtTableInput | null;
		/** Settings for payment features. */
		payment?: AdyenManagementPaymentInput | null;
		/** Generic receipt settings. */
		receiptOptions?: AdyenManagementReceiptOptionsInput | null;
		/** Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for. */
		receiptPrinting?: AdyenManagementReceiptPrintingInput | null;
		/** Settings for refunds. */
		refunds?: AdyenManagementRefundsInput | null;
		/** Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment. */
		showCalculatedPercentageTippingAmount?: boolean | null;
		/** Settings to skip signature, sign on display, or sign on receipt. */
		signature?: AdyenManagementSignatureInput | null;
		/** Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**. */
		skipTipConfirmationOnTerminal?: boolean | null;
		/** Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features. */
		standalone?: AdyenManagementStandaloneInput | null;
		/** Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure. */
		storeAndForward?: AdyenManagementStoreAndForwardInput | null;
		/** Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features. */
		surcharge?: AdyenManagementSurchargeInput | null;
		/** Settings for Tap to Pay. */
		tapToPay?: AdyenManagementTapToPayInput | null;
		/** Settings to define the behaviour of the payment terminal. */
		terminalInstructions?: AdyenManagementTerminalInstructionsInput | null;
		/** Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out). */
		timeouts?: AdyenManagementTimeoutsInput | null;
		/** Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks. */
		wifiProfiles?: AdyenManagementWifiProfilesInput | null;
	};
	'companies.terminalThemes.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background. */
		mode: AdyenManagementThemeModeInput;
		/** The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters. */
		name: string;
	};
	'companies.terminalThemes.delete': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
	};
	'companies.terminalThemes.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
	};
	'companies.terminalThemes.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The number of themes to return per page. If not specified, the list has 10 themes per page. */
		pageSize?: number;
		/** The number of the page to fetch. If not specified, the list starts from page 1. */
		page?: number;
		/** A search term to filter themes by name. The match is case-insensitive and returns any theme with a name that contains the search term. */
		search?: string;
	};
	'companies.terminalThemes.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
		/** The terminal display mode. Possible values: **dark**, **light**. */
		mode?: 'dark' | 'light';
		/** The name of the theme. Must be unique per account within the same company context. */
		name?: string | null;
	};
	'companies.terminalThemesApply.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
	};
	'companies.terminalThemesAssets.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
		/** The screen type or screen element that the asset is for: - **logo**: your logo. Only supported if `model` is **All**. - **homeScreen**: the default background screen. - **idleScreen**: a screensaver shown when the terminal is inactive. Only supported if `model` is **SFO1** or **M450**. -… */
		type:
			| 'logo'
			| 'homeScreen'
			| 'idleScreen'
			| 'afterPaymentScreen'
			| 'shopperEngagementScreen';
		/** The Android terminal model that the asset is for. Use **All** only if the `type` is **logo**. For every other screen type specify a single Android terminal model such as **AMS1**. */
		model:
			| 'All'
			| 'SFO1'
			| 'M450'
			| 'S1F2'
			| 'S1E2L'
			| 'S1F2L'
			| 'S1F4Pro'
			| 'S1E4Pro'
			| 'S1U2'
			| 'S1U2M4'
			| 'LDN1'
			| 'AMS1'
			| 'P630';
		/** The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type… */
		file: FileInput;
	};
	'companies.terminalThemesAssets.delete': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
		/** The screen type or screen element that the asset is for: - **logo**: your logo. Only supported if `model` is **All**. - **homeScreen**: the default background screen. - **idleScreen**: a screensaver shown when the terminal is inactive. Only supported if `model` is **SFO1** or **M450**. -… */
		type:
			| 'logo'
			| 'homeScreen'
			| 'idleScreen'
			| 'afterPaymentScreen'
			| 'shopperEngagementScreen';
		/** The Android terminal model that the asset is for. Use **All** only if the `type` is **logo**. For every other screen type specify a single Android terminal model such as **AMS1**. */
		model:
			| 'All'
			| 'SFO1'
			| 'M450'
			| 'S1F2'
			| 'S1E2L'
			| 'S1F2L'
			| 'S1F4Pro'
			| 'S1E4Pro'
			| 'S1U2'
			| 'S1U2M4'
			| 'LDN1'
			| 'AMS1'
			| 'P630';
	};
	'companies.terminalThemesAssetsReplace.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
		/** The screen type or screen element that the asset is for: - **logo**: your logo. Only supported if `model` is **All**. - **homeScreen**: the default background screen. - **idleScreen**: a screensaver shown when the terminal is inactive. Only supported if `model` is **SFO1** or **M450**. -… */
		type:
			| 'logo'
			| 'homeScreen'
			| 'idleScreen'
			| 'afterPaymentScreen'
			| 'shopperEngagementScreen';
		/** The Android terminal model that the asset is for. Use **All** only if the `type` is **logo**. For every other screen type specify a single Android terminal model such as **AMS1**. */
		model:
			| 'All'
			| 'SFO1'
			| 'M450'
			| 'S1F2'
			| 'S1E2L'
			| 'S1F2L'
			| 'S1F4Pro'
			| 'S1E4Pro'
			| 'S1U2'
			| 'S1U2M4'
			| 'LDN1'
			| 'AMS1'
			| 'P630';
		/** The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type… */
		file: FileInput;
	};
	'companies.terminalThemesUnapply.create': {
		/** The unique identifier of the company account. */
		companyId: string;
	};
	'companies.users.create': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user. */
		accountGroups?: Array<string>;
		/** The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user. */
		associatedMerchantAccounts?: Array<string>;
		/** The email address of the user. */
		email: string;
		/** The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user. Possible values: **Email** or **SSO** */
		loginMethod?: string;
		/** The user's full name. Allowed length: 1—80 characters. */
		name: AdyenManagementNameInput;
		/** The list of [roles](https://docs.adyen.com/account/user-roles) for this user. */
		roles?: Array<string>;
		/** The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**. */
		timeZoneCode?: string;
		/** The user's email address that will be their username. Must be the same as the one in the `email` field. */
		username: string;
	};
	'companies.users.get': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the user. */
		userId: string;
	};
	'companies.users.list': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The number of the page to return. */
		pageNumber?: number;
		/** The number of items to have on a page. Maximum value is **100**. The default is **10** items on a page. */
		pageSize?: number;
		/** The partial or complete username to select all users that match. */
		username?: string;
	};
	'companies.users.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** The unique identifier of the user. */
		userId: string;
		/** The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user. */
		accountGroups?: Array<string>;
		/** Indicates whether this user is active. */
		active?: boolean;
		/** The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with. */
		associatedMerchantAccounts?: Array<string>;
		/** The email address of the user. */
		email?: string;
		/** The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user. Possible values: **Email** or **SSO** */
		loginMethod?: string;
		/** The user's full name. */
		name?: AdyenManagementName2Input;
		/** The list of [roles](https://docs.adyen.com/account/user-roles) for this user. */
		roles?: Array<string>;
		/** The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**. */
		timeZoneCode?: string;
	};
	'companies.webhooks.create': {
		/** Unique identifier of the [company account](https://docs.adyen.com/account/account-structure#company-account). */
		companyId: string;
		/** Indicates if expired SSL certificates are accepted. Default value: **false**. */
		acceptsExpiredCertificate?: boolean;
		/** Indicates if self-signed SSL certificates are accepted. Default value: **false**. */
		acceptsSelfSignedCertificate?: boolean;
		/** Indicates if untrusted SSL certificates are accepted. Default value: **false**. */
		acceptsUntrustedRootCertificate?: boolean;
		/** Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account. */
		active: boolean;
		/** Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional… */
		additionalSettings?: AdyenManagementAdditionalSettingsInput;
		/** Format or protocol for receiving webhooks. Possible values: * **soap** * **http** * **json** */
		communicationFormat: 'http' | 'json' | 'soap';
		/** Your description for this webhook configuration. */
		description?: string;
		/** SSL version to access the public webhook URL specified in the `url` field. Possible values: * **TLSv1.3** * **TLSv1.2** * **HTTP** - Only allowed on Test environment. If not specified, the webhook will use `sslVersion`: **TLSv1.2**. */
		encryptionProtocol?: 'HTTP' | 'TLSv1.2' | 'TLSv1.3';
		/** Shows how merchant accounts are filtered when configuring the webhook. Possible values: * **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`. * **includeAccounts** : The webhook is configured for the merchant accounts listed in… */
		filterMerchantAccountType:
			| 'allAccounts'
			| 'excludeAccounts'
			| 'includeAccounts';
		/** A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`. Required if `filterMerchantAccountType` is either: * **includeAccounts** * **excludeAccounts** Not needed for… */
		filterMerchantAccounts: Array<string>;
		/** Network type for Terminal API notification webhooks. Possible values: * **public** * **local** Default Value: **public**. */
		networkType?: 'local' | 'public';
		/** Password to access the webhook URL. */
		password?: string;
		/** Indicates if the SOAP action header needs to be populated. Default value: **false**. Only applies if `communicationFormat`: **soap**. */
		populateSoapActionHeader?: boolean;
		/** The type of webhook that is being created. Possible values are: - **standard** - **account-settings-notification** - **banktransfer-notification** - **boletobancario-notification** - **directdebit-notification** - **ach-notification-of-change-notification** -… */
		type: string;
		/** Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**. */
		url: string;
		/** Username to access the webhook URL. */
		username?: string;
	};
	'companies.webhooks.delete': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
	};
	'companies.webhooks.generateHmac': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
	};
	'companies.webhooks.get': {
		/** Unique identifier of the [company account](https://docs.adyen.com/account/account-structure#company-account). */
		companyId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
	};
	'companies.webhooks.list': {
		/** Unique identifier of the [company account](https://docs.adyen.com/account/account-structure#company-account). */
		companyId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
	};
	'companies.webhooks.test': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
		/** List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values. If not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to… */
		merchantIds?: Array<string>;
		/** Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**. */
		notification?: AdyenManagementCustomNotificationInput;
		/** List of event codes for which to send test notifications. Only the webhook types below are supported. Possible values if webhook `type`: **standard**: * **AUTHORISATION** * **CHARGEBACK_REVERSED** * **ORDER_CLOSED** * **ORDER_OPENED** * **PAIDOUT_REVERSED** * **PAYOUT_THIRDPARTY** *… */
		types?: Array<string>;
	};
	'companies.webhooks.update': {
		/** The unique identifier of the company account. */
		companyId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
		/** Indicates if expired SSL certificates are accepted. Default value: **false**. */
		acceptsExpiredCertificate?: boolean;
		/** Indicates if self-signed SSL certificates are accepted. Default value: **false**. */
		acceptsSelfSignedCertificate?: boolean;
		/** Indicates if untrusted SSL certificates are accepted. Default value: **false**. */
		acceptsUntrustedRootCertificate?: boolean;
		/** Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account. */
		active?: boolean;
		/** Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional… */
		additionalSettings?: AdyenManagementAdditionalSettingsInput;
		/** Format or protocol for receiving webhooks. Possible values: * **soap** * **http** * **json** */
		communicationFormat?: 'http' | 'json' | 'soap';
		/** Your description for this webhook configuration. */
		description?: string;
		/** SSL version to access the public webhook URL specified in the `url` field. Possible values: * **TLSv1.3** * **TLSv1.2** * **HTTP** - Only allowed on Test environment. If not specified, the webhook will use `sslVersion`: **TLSv1.2**. */
		encryptionProtocol?: 'HTTP' | 'TLSv1.2' | 'TLSv1.3';
		/** Shows how merchant accounts are filtered when configuring the webhook. Possible values: * **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`. * **excludeAccounts**: The webhook is not configured for the merchant accounts listed in… */
		filterMerchantAccountType?:
			| 'allAccounts'
			| 'excludeAccounts'
			| 'includeAccounts';
		/** A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`. Required if `filterMerchantAccountType` is either: * **includeAccounts** * **excludeAccounts** Not needed for… */
		filterMerchantAccounts?: Array<string>;
		/** Network type for Terminal API notification webhooks. Possible values: * **public** * **local** Default Value: **public**. */
		networkType?: 'local' | 'public';
		/** Password to access the webhook URL. */
		password?: string;
		/** Indicates if the SOAP action header needs to be populated. Default value: **false**. Only applies if `communicationFormat`: **soap**. */
		populateSoapActionHeader?: boolean;
		/** Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**. */
		url?: string;
		/** Username to access the webhook URL. */
		username?: string;
	};
	'donationCampaigns.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes/). */
		currency: string;
		/** The label that is assigned to the donation campaign. */
		label?: string;
		/** Locale on the shopper interaction device. */
		locale?: string;
		/** Your merchant account identifier. */
		merchantAccount: string;
		/** Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the… */
		store?: string;
	};
	'donations.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** Shopper account information for 3D Secure 2. > For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow. */
		accountInfo?: AdyenCheckoutAccountInfoInput;
		/** The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero). */
		amount: AdyenCheckoutAmountInput;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** Data for 3DS authentication. */
		authenticationData?: AdyenCheckoutAuthenticationDataInput;
		/** The address where to send the invoice. > The `billingAddress` object is required in the following scenarios. Include all of the fields within this object. >* For 3D Secure 2 transactions in all browser-based and mobile implementations. >* For cross-border payouts to and from Canada. */
		billingAddress?: AdyenCheckoutBillingAddressInput;
		/** The shopper's browser information. > For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect. > >… */
		browserInfo?: AdyenCheckoutBrowserInfoInput;
		/** The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`. Possible values: * iOS * Android * Web */
		channel?: 'iOS' | 'Android' | 'Web';
		/** Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey. */
		checkoutAttemptId?: string;
		/** The shopper country code. Format: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) Example: NL or DE */
		countryCode?: string;
		/** The shopper's date of birth. Format [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD */
		dateOfBirth?: string;
		/** The address where the purchased goods should be delivered. */
		deliveryAddress?: AdyenCheckoutDeliveryAddressInput;
		/** A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting). */
		deviceFingerprint?: string;
		/** Donation account to which the transaction is credited. */
		donationAccount?: string;
		/** The donation campaign ID received in the `/donationCampaigns` call. */
		donationCampaignId?: string;
		/** PSP reference of the transaction from which the donation token is generated. Required when `donationToken` is provided. */
		donationOriginalPspReference?: string;
		/** Donation token received in the `/payments` call. */
		donationToken?: string;
		/** Price and product information about the purchased items, to be included on the invoice sent to the shopper. > This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty. */
		lineItems?: Array<AdyenCheckoutLineItemInput>;
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** Additional risk fields for 3D Secure 2. > For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow. */
		merchantRiskIndicator?: AdyenCheckoutMerchantRiskIndicatorInput;
		/** Metadata consists of entries, each of which includes a key and a value. Limits: * Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit". * Maximum 20 characters per key. * Maximum 80 characters per value. */
		metadata?: { [key: string]: string };
		/** Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires). */
		mpiData?: AdyenCheckoutThreeDSecureDataInput;
		/** > Required for browser-based (`channel` **Web**) 3D Secure 2 transactions. Set this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash. > If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the… */
		origin?: string;
		/** The type and required details of a payment method to use. When `donationToken` is provided, the payment method is derived from the token and this field becomes optional. If you are [PCI compliant](https://docs.adyen.com/development-resources/pci-dss-compliance-guide), and make donations using… */
		paymentMethod?:
			| AdyenCheckoutApplePayDonationsInput
			| AdyenCheckoutCardDonationsInput
			| AdyenCheckoutGooglePayDonationsInput
			| AdyenCheckoutIdealDonationsInput
			| AdyenCheckoutPayWithGoogleDonationsInput
			| AdyenCheckoutSepaDirectDebitDonationsInput;
		/** Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details. Allowed values: * `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule. * `CardOnFile` – With a card-on-file (CoF) transaction, card… */
		recurringProcessingModel?:
			| 'CardOnFile'
			| 'Subscription'
			| 'UnscheduledCardOnFile';
		/** Specifies the redirect method (GET or POST) when redirecting back from the issuer. */
		redirectFromIssuerMethod?: string;
		/** Specifies the redirect method (GET or POST) when redirecting to the issuer. */
		redirectToIssuerMethod?: string;
		/** The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens… */
		reference: string;
		/** The URL to return to in case of a redirection. The format depends on the channel. * For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number. Example:… */
		returnUrl: string;
		/** The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format. For example: 2020-07-18T15:42:40.428+01:00 */
		sessionValidity?: string;
		/** The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`. */
		shopperEmail?: string;
		/** The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks). > Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations,… */
		shopperIP?: string;
		/** Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer. For the web service API, Adyen assumes Ecommerce shopper interaction by default. This field has the following possible values: * `Ecommerce` - Online transactions… */
		shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS';
		/** The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**. When using… */
		shopperLocale?: string;
		/** The shopper's full name. */
		shopperName?: AdyenCheckoutShopperNameInput;
		/** Required for recurring payments. Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters. > Your reference must not include personally identifiable information (PII), for example name or email address. */
		shopperReference?: string;
		/** The shopper's social security number. */
		socialSecurityNumber?: string;
		/** Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the… */
		store?: string;
		/** The shopper's telephone number. The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that… */
		telephoneNumber?: string;
		/** Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation. */
		threeDS2RequestData?: AdyenCheckoutThreeDS2RequestFieldsInput;
	};
	'forward.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The amount of the forwarded payment. */
		amount?: AdyenCheckoutAmountInput;
		/** The base URL of the third party API, where Adyen will send the request to forward the payment details. */
		baseUrl: string;
		/** Your merchant account. */
		merchantAccount: string;
		/** Merchant defined payment reference. */
		merchantReference?: string;
		/** The customizations that can be applied when making a forward request. */
		options?: AdyenCheckoutCheckoutForwardRequestOptionsInput;
		/** The card details. */
		paymentMethod?: AdyenCheckoutCheckoutForwardRequestCardInput;
		/** The [details of the request](https://docs.adyen.com/online-payments/tokenization/forward-payment-details#request-to-adyen-card) that you want to forward to the third-party. */
		request: AdyenCheckoutCheckoutOutgoingForwardRequestInput;
		/** Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. This parameter is required unless the request is for PAN forwarding and `options.tokenize` is false (the default). > Your reference must not… */
		shopperReference?: string;
		/** The unique identifier of the token that you want to forward to the third party. This is the `storedPaymentMethodId` you received in the webhook after you created the token. */
		storedPaymentMethodId?: string;
	};
	'me.allowedOrigins.create': {
		/** References to resources linked to the allowed origin. */
		_links?: AdyenManagementLinksInput;
		/** Domain of the allowed origin. */
		domain: string;
		/** Unique identifier of the allowed origin. */
		id?: string;
	};
	'me.allowedOrigins.delete': {
		/** Unique identifier of the allowed origin. */
		originId: string;
	};
	'me.allowedOrigins.get': {
		/** Unique identifier of the allowed origin. */
		originId: string;
	};
	'me.allowedOrigins.list': Record<string, never>;
	'me.generateClientKey.create': Record<string, never>;
	'merchants.activate': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
	};
	'merchants.apiCredentials.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential. */
		allowedOrigins?: Array<string>;
		/** Description of the API credential. */
		description?: string;
		/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials. */
		roles?: Array<string>;
	};
	'merchants.apiCredentials.generateApiKey': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
	};
	'merchants.apiCredentials.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
	};
	'merchants.apiCredentials.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
	};
	'merchants.apiCredentials.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
		/** Indicates if the API credential is enabled. */
		active?: boolean;
		/** The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential. */
		allowedOrigins?: Array<string>;
		/** Description of the API credential. */
		description?: string;
		/** List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials. */
		roles?: Array<string>;
		/** The subject DN of the certificate issued by Adyen. */
		subjectDN?: string;
	};
	'merchants.apiCredentialsAllowedOrigins.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
		/** References to resources linked to the allowed origin. */
		_links?: AdyenManagementLinksInput;
		/** Domain of the allowed origin. */
		domain: string;
		/** Unique identifier of the allowed origin. */
		id?: string;
	};
	'merchants.apiCredentialsAllowedOrigins.delete': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
		/** Unique identifier of the allowed origin. */
		originId: string;
	};
	'merchants.apiCredentialsAllowedOrigins.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
		/** Unique identifier of the allowed origin. */
		originId: string;
	};
	'merchants.apiCredentialsAllowedOrigins.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
	};
	'merchants.apiCredentialsGenerateClientKey.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the API credential. */
		apiCredentialId: string;
	};
	'merchants.billingEntities.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The name of the billing entity. */
		name?: string;
	};
	'merchants.create': {
		/** The unique identifier of the [business line](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines). Required for an Adyen for Platforms Manage integration. */
		businessLineId?: string;
		/** The unique identifier of the company account. */
		companyId: string;
		/** Your description for the merchant account, maximum 300 characters. */
		description?: string;
		/** The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities). Required for an Adyen for Platforms Manage integration. */
		legalEntityId?: string;
		/** Sets the pricing plan for the merchant account. Required for an Adyen for Platforms Manage integration. Your Adyen contact will provide the values that you can use. */
		pricingPlan?: string;
		/** Your reference for the merchant account. To make this reference the unique identifier of the merchant account, your Adyen contact can set up a template on your company account. The template can have 6 to 255 characters with upper- and lower-case letters, underscores, and numbers. When your… */
		reference?: string;
		/** List of sales channels that the merchant will process payments with */
		salesChannels?: Array<string>;
	};
	'merchants.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
	};
	'merchants.list': {
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
	};
	'merchants.paymentMethodSettings.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Details to provide if `type` is **accel**. */
		accel?: AdyenManagementAccelInfoInput;
		/** Details to provide if `type` is **affirm**. */
		affirm?: AdyenManagementAffirmInfoInput;
		/** Details to provide if `type` is **afterpaytouch**. */
		afterpayTouch?: AdyenManagementAfterpayTouchInfoInput;
		/** Details to provide if `type` is **alipay_plus**. */
		alipayPlus?: AdyenManagementAlipayPlusInfoInput;
		/** Details to provide if `type` is **amex**. For merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together. */
		amex?: AdyenManagementAmexInfoInput;
		/** Details to provide if `type` is **ancv**. */
		ancv?: AdyenManagementAncvInfoInput;
		/** Details to provide if `type` is **applepay**. */
		applePay?: AdyenManagementApplePayInfoInput;
		/** Details to provide if `type` is **bcmc** (Bancontact). */
		bcmc?: AdyenManagementBcmcInfoInput;
		/** Details to provide if `type` is **boncard**. */
		boncard?: AdyenManagementBoncardInfoInput;
		/** The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms). */
		businessLineId?: string;
		/** Details to provide if `type` is **carnet**. */
		carnet?: AdyenManagementCarnetInfoInput;
		/** Details to provide if `type` is **cartebancaire**. */
		cartesBancaires?: AdyenManagementCartesBancairesInfoInput;
		/** Details to provide if `type` is **clearpay**. */
		clearpay?: AdyenManagementClearpayInfoInput;
		/** The list of countries where a payment method is available. By default, all countries supported by the payment method. */
		countries?: Array<string>;
		/** Details to provide if `type` is **cup** (China Union Pay). */
		cup?: AdyenManagementGenericPmWithTdiInfoInput;
		/** The list of currencies that a payment method supports. By default, all currencies supported by the payment method. */
		currencies?: Array<string>;
		/** The list of custom routing flags to route payment to the intended acquirer. */
		customRoutingFlags?: Array<string>;
		/** Details to provide if `type` is **diners**. For merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific… */
		diners?: AdyenManagementDinersInfoInput;
		/** Details to provide if `type` is **discover**. For merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested,… */
		discover?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **ebt**. */
		ebt?: AdyenManagementEbtInfoInput;
		/** Details to provide if `type` is **eft_directdebit_CA** (EFT PAD). */
		eft_directdebit_CA?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **eftpos_australia**. */
		eftpos_australia?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **girocard**. */
		girocard?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **givex**. */
		givex?: AdyenManagementGivexInfoInput;
		/** Details to provide if `type` is **googlepay**. */
		googlePay?: AdyenManagementGooglePayInfoInput;
		/** Details to provide if `type` is **ideal**. */
		ideal?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **interac_card**. */
		interac_card?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **jcb**. For merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required. For merchants operating outside of Japan, these fields are not required. For merchants operating in Australia, New Zealand & Canada, JCB and American… */
		jcb?: AdyenManagementJCBInfoInput;
		/** Details to provide if `type` is **klarna** or its variant. You can use the following payment method `type` values for Klarna: * **klarna**: Klarna Pay Later * **klarna_account**: Klarna Pay over time * **klarna_paynow**: Klarna Pay now * **klarna_b2b**: [Billie via… */
		klarna?: AdyenManagementKlarnaInfoInput;
		/** Details to provide if `type` is **maestro**. In the US, `maestro` is not supported; use `maestro_usa` instead. */
		maestro?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **maestro_usa**. Only for Maestro USA, otherwise use `maestro`. */
		maestro_usa?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **mc**. */
		mc?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **mealVoucher_FR**. */
		mealVoucher_FR?: AdyenManagementMealVoucherFRInfoInput;
		/** Details to provide if `type` is **nyce**. */
		nyce?: AdyenManagementNyceInfoInput;
		/** Details to provide if `type` is **paybybank_plaid**. */
		paybybank_plaid?: AdyenManagementPayByBankPlaidInfoInput;
		/** Details to provide if `type` is **paybybank_plaid_ca**. */
		paybybank_plaid_ca?: AdyenManagementPayByBankPlaidInfoInput;
		/** Details to provide if `type` is **payme**. */
		payme?: AdyenManagementPayMeInfoInput;
		/** Details to provide if `type` is **paypal**. */
		paypal?: AdyenManagementPayPalInfoInput;
		/** Details to provide if `type` is **payto**. */
		payto?: AdyenManagementPayToInfoInput;
		/** Details to provide if `type` is **pix**. */
		pix?: AdyenManagementPixInfoInput;
		/** Details to provide if `type` is **pulse**. */
		pulse?: AdyenManagementPulseInfoInput;
		/** Your reference for the payment method. Supported characters a-z, A-Z, 0-9. */
		reference?: string;
		/** Details to provide if `type` is **sepadirectdebit**. */
		sepadirectdebit?: AdyenManagementSepaDirectDebitInfoInput;
		/** The sales channel. Required if: - The merchant account does not have a sales channel. - `type` is **alipay**. When you provide this field, it overrides the default sales channel set on the merchant account. Possible values: **eCommerce**, **pos**, **contAuth**, and **moto**. */
		shopperInteraction?: 'eCommerce' | 'pos' | 'moto' | 'contAuth';
		/** Details to provide if `type` is **sodexo**. */
		sodexo?: AdyenManagementSodexoInfoInput;
		/** Sofort details. */
		sofort?: AdyenManagementSofortInfoInput;
		/** Details to provide if `type` is **star**. */
		star?: AdyenManagementStarInfoInput;
		/** The unique identifier of the store for which to configure the payment method, if any. */
		storeIds?: Array<string>;
		/** Details to provide if `type` is **svs**. */
		svs?: AdyenManagementSvsInfoInput;
		/** Details to provide if `type` is **swish**. - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen). - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship… */
		swish?: AdyenManagementSwishInfoInput;
		/** Details to provide if `type` is **ticket** (Edenred Brazil). */
		ticket?: AdyenManagementTicketInfoInput;
		/** Details to provide if `type` is **twint**. */
		twint?: AdyenManagementTwintInfoInput;
		/** Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api). For payment method variant **cartebancaire**, method-specific details are returned in the… */
		type:
			| 'abrapetite'
			| 'abrapetite_credit'
			| 'abrapetite_debit'
			| 'abrapetite_prepaid'
			| 'accel'
			| 'ach'
			| 'affirm'
			| 'afterpaytouch'
			| 'alelo'
			| 'alipay'
			| 'alipay_hk'
			| 'alipay_plus'
			| 'alipay_plus_alipay_cn'
			| 'alipay_plus_alipay_hk'
			| 'alipay_plus_dana'
			| 'alipay_plus_gcash'
			| 'alipay_plus_kakaopay'
			| 'alipay_plus_kplus'
			| 'alipay_plus_naverpay'
			| 'alipay_plus_rabbitlinepay'
			| 'alipay_plus_tosspay'
			| 'alipay_plus_touchngo'
			| 'alipay_plus_truemoney'
			| 'alipay_wap'
			| 'amex'
			| 'ancv'
			| 'applepay'
			| 'avancard'
			| 'avancard_credit'
			| 'avancard_debit'
			| 'banese_card'
			| 'banese_card_credit'
			| 'banese_card_debit'
			| 'banese_card_prepaid'
			| 'bcmc'
			| 'blik'
			| 'blik_pos'
			| 'boncard'
			| 'br_schemes'
			| 'carnet'
			| 'cartebancaire'
			| 'cashapp'
			| 'clearpay'
			| 'clicktopay'
			| 'cooper'
			| 'cooper_credit'
			| 'cooper_debit'
			| 'cooper_food_debit'
			| 'cooper_meal_debit'
			| 'cooper_prepaid'
			| 'cooper_private_credit'
			| 'cooper_retail_credit'
			| 'credtodos'
			| 'credtodos_private_credit'
			| 'credtodos_private_debit'
			| 'cup'
			| 'diners'
			| 'directdebit_GB'
			| 'discover'
			| 'ebanking_FI'
			| 'ebt'
			| 'eft_directdebit_CA'
			| 'eftpos_australia'
			| 'elo'
			| 'elocredit'
			| 'elodebit'
			| 'girocard'
			| 'givex'
			| 'googlepay'
			| 'green_card'
			| 'green_card_credit'
			| 'green_card_debit'
			| 'green_card_food_prepaid'
			| 'green_card_meal_prepaid'
			| 'green_card_prepaid'
			| 'hiper'
			| 'hipercard'
			| 'ideal'
			| 'interac_card'
			| 'jcb'
			| 'klarna'
			| 'klarna_account'
			| 'klarna_b2b'
			| 'klarna_paynow'
			| 'le_card'
			| 'le_card_credit'
			| 'le_card_debit'
			| 'maestro'
			| 'maestro_usa'
			| 'maxifrota'
			| 'maxifrota_prepaid'
			| 'mbway'
			| 'mc'
			| 'mcdebit'
			| 'mealVoucher_FR'
			| 'megaleve'
			| 'megaleve_credit'
			| 'megaleve_debit'
			| 'mobilepay'
			| 'multibanco'
			| 'nutricash'
			| 'nutricash_prepaid'
			| 'nyce'
			| 'onlineBanking_PL'
			| 'paybybank'
			| 'paybybank_plaid'
			| 'paybybank_plaid_ca'
			| 'payme'
			| 'payme_pos'
			| 'paynow'
			| 'paynow_pos'
			| 'paypal'
			| 'payto'
			| 'personal_card'
			| 'personal_card_credit'
			| 'personal_card_debit'
			| 'pix'
			| 'pulse'
			| 'romcard'
			| 'romcard_credit'
			| 'romcard_debit'
			| 'senff'
			| 'senff_credit'
			| 'sepadirectdebit'
			| 'sodexo'
			| 'star'
			| 'svs'
			| 'swish'
			| 'ticket'
			| 'todo_giftcard'
			| 'trustly'
			| 'twint'
			| 'twint_pos'
			| 'up_brazil'
			| 'up_brazil_credit'
			| 'up_brazil_debit'
			| 'up_brazil_prepaid'
			| 'vale_refeicao'
			| 'vale_refeicao_prepaid'
			| 'valuelink'
			| 'vegas_card'
			| 'vegas_card_credit'
			| 'vegas_card_debit'
			| 'vero_card'
			| 'vero_card_credit'
			| 'vero_card_debit'
			| 'vero_card_prepaid'
			| 'vipps'
			| 'visa'
			| 'visadebit'
			| 'vpay'
			| 'wechatpay'
			| 'wechatpay_pos'
			| 'wero';
		/** Details to provide if `type` is **valuelink**. */
		valuelink?: AdyenManagementValuelinkInfoInput;
		/** Details to provide if `type` is **vipps**. */
		vipps?: AdyenManagementVippsInfoInput;
		/** Details to provide if `type` is **visa**. */
		visa?: AdyenManagementGenericPmWithTdiInfoInput;
		/** Details to provide if `type` is **wechatpay**. */
		wechatpay?: AdyenManagementWeChatPayInfoInput;
		/** Details to provide if `type` is **wechatpay_pos**. */
		wechatpay_pos?: AdyenManagementWeChatPayPosInfoInput;
	};
	'merchants.paymentMethodSettings.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the payment method. */
		paymentMethodId: string;
	};
	'merchants.paymentMethodSettings.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the store for which to return the payment methods. */
		storeId?: string;
		/** The unique identifier of the Business Line for which to return the payment methods. */
		businessLineId?: string;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
		/** The number of the page to fetch. */
		pageNumber?: number;
	};
	'merchants.paymentMethodSettings.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the payment method. */
		paymentMethodId: string;
		/** Details to provide if `type` is **accel**. */
		accel?: AdyenManagementAccelUpdateInfoInput;
		/** Details to provide if `type` is **affirm**. */
		affirm?: AdyenManagementAffirmUpdateInfoInput;
		/** Details to provide if `type` is **bcmc** (Bancontact). */
		bcmc?: AdyenManagementBcmcUpdateInfoInput;
		/** Details to provide if `type` is **boncard**. */
		boncard?: AdyenManagementBoncardUpdateInfoInput;
		/** Details to provide if `type` is **carnet**. */
		carnet?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **cartebancaire**. */
		cartesBancaires?: AdyenManagementCartesBancairesUpdateInfoInput;
		/** Details to provide if `type` is **cashapp**. */
		cashapp?: AdyenManagementCashAppUpdateInfoInput;
		/** The list of countries where a payment method is available. By default, all countries supported by the payment method. */
		countries?: Array<string>;
		/** Details to provide if `type` is **cup** (China Union Pay). */
		cup?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** The list of currencies that a payment method supports. By default, all currencies supported by the payment method. */
		currencies?: Array<string>;
		/** Custom routing flags for acquirer routing. */
		customRoutingFlags?: Array<string>;
		/** Details to provide if `type` is **diners**. For merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific… */
		diners?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **discover**. For merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested,… */
		discover?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **ebt**. */
		ebt?: AdyenManagementEbtUpdateInfoInput;
		/** Details to provide if `type` is **eft_directdebit_CA** (EFT PAD). */
		eft_directdebit_CA?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **eftpos_australia**. */
		eftpos_australia?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Indicates whether the payment method is enabled (**true**) or disabled (**false**). */
		enabled?: boolean;
		/** Details to provide if `type` is **girocard**. */
		girocard?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **ideal**. */
		ideal?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **interac_card**. */
		interac_card?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **jcb**. For merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required. For merchants operating outside of Japan, these fields are not required. */
		jcb?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **maestro**. In the US, `maestro` is not supported; use `maestro_usa` instead. */
		maestro?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **maestro_usa**. Only for Maestro USA, otherwise use `maestro`. */
		maestro_usa?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **mc**. */
		mc?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
		/** Details to provide if `type` is **nyce**. */
		nyce?: AdyenManagementNyceUpdateInfoInput;
		/** Details to provide if `type` is **paybybank_plaid**. */
		paybybank_plaid?: AdyenManagementPayByBankPlaidUpdateInfoInput;
		/** Details to provide if `type` is **paybybank_plaid_ca**. */
		paybybank_plaid_ca?: AdyenManagementPayByBankPlaidUpdateInfoInput;
		/** Details to provide if `type` is **pulse**. */
		pulse?: AdyenManagementPulseUpdateInfoInput;
		/** Details to provide if `type` is **sepadirectdebit**. */
		sepadirectdebit?: AdyenManagementSepaDirectDebitUpdateInfoInput;
		/** Details to provide if `type` is **star**. */
		star?: AdyenManagementStarUpdateInfoInput;
		/** The store for this payment method */
		storeId?: string;
		/** The list of stores for this payment method */
		storeIds?: Array<string>;
		/** Details to provide if `type` is **visa**. */
		visa?: AdyenManagementGenericPmWithTdiUpdateInfoInput;
	};
	'merchants.paymentMethodSettingsAddApplePayDomains.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the payment method. */
		paymentMethodId: string;
		/** The list of merchant domains. Maximum: 99 domains per request. For more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live). */
		domains: Array<string>;
	};
	'merchants.paymentMethodSettingsGetApplePayDomains.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the payment method. */
		paymentMethodId: string;
	};
	'merchants.payoutSettings.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Indicates if payouts to this bank account are enabled. Default: **true**. To receive payouts into this bank account, both `enabled` and `allowed` must be **true**. */
		enabled?: boolean;
		/** The date when Adyen starts paying out to this bank account. Format: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**. If not specified, the `enabled` field indicates if payouts are enabled for this bank account. If a date is… */
		enabledFromDate?: string;
		/** The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account. */
		transferInstrumentId: string;
	};
	'merchants.payoutSettings.delete': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the payout setting. */
		payoutSettingsId: string;
	};
	'merchants.payoutSettings.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the payout setting. */
		payoutSettingsId: string;
	};
	'merchants.payoutSettings.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
	};
	'merchants.payoutSettings.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the payout setting. */
		payoutSettingsId: string;
		/** Indicates if payouts to this bank account are enabled. Default: **true**. To receive payouts into this bank account, both `enabled` and `allowed` must be **true**. */
		enabled?: boolean;
	};
	'merchants.shippingLocations.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The address details of the shipping location. */
		address?: AdyenManagementAddressInput;
		/** The contact details for the shipping location. */
		contact?: AdyenManagementContactInput;
		/** The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order. */
		id?: string;
		/** The unique name of the shipping location. */
		name?: string;
	};
	'merchants.shippingLocations.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The name of the shipping location. */
		name?: string;
		/** The number of locations to skip. */
		offset?: number;
		/** The number of locations to return. */
		limit?: number;
	};
	'merchants.splitConfigurations.addRule': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the split configuration. */
		splitConfigurationId: string;
		/** The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction. Possible values: * **domestic**: The card issuer and the store where the… */
		cardRegion?:
			| 'international'
			| 'intraEEA'
			| 'intraRegional'
			| 'interRegional'
			| 'domestic'
			| 'ANY';
		/** The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards. * **ANY** (default): The split logic applies to all cards, regardless of its usage type. * **commercial**: The split logic applies to commercial cards only. *… */
		cardUsageType?: 'commercial' | 'consumer' | 'ANY';
		/** The currency condition that defines whether the split logic applies. Its value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217). */
		currency: string;
		/** The funding source of the payment method. Possible values: * **credit** * **debit** * **prepaid** * **deferred_debit** * **charged** * **ANY** */
		fundingSource:
			| 'charged'
			| 'credit'
			| 'debit'
			| 'deferred_debit'
			| 'prepaid'
			| 'ANY';
		/** The payment method condition that defines whether the split logic applies. Possible values: * [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method. * **ANY**: Apply the split logic for all available… */
		paymentMethod: string;
		/** The sales channel condition that defines whether the split logic applies. Possible values: * **Ecommerce**: Online transactions where the cardholder is present. * **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). *… */
		shopperInteraction: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS' | 'ANY';
		/** Contains the split logic that is applied if the rule conditions are met. */
		splitLogic: AdyenManagementSplitConfigurationLogicInput;
	};
	'merchants.splitConfigurations.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Your description for the split configuration. */
		description: string;
		/** Array of rules that define the split configuration behavior. */
		rules: Array<AdyenManagementSplitConfigurationRuleInput>;
	};
	'merchants.splitConfigurations.delete': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the split configuration. */
		splitConfigurationId: string;
	};
	'merchants.splitConfigurations.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the split configuration. */
		splitConfigurationId: string;
	};
	'merchants.splitConfigurations.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
	};
	'merchants.splitConfigurations.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the split configuration. */
		splitConfigurationId: string;
		/** Your description for the split configuration. */
		description: string;
	};
	'merchants.splitConfigurationsRules.delete': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the split configuration. */
		splitConfigurationId: string;
		ruleId: string;
	};
	'merchants.splitConfigurationsRules.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The identifier of the split configuration. */
		splitConfigurationId: string;
		/** The unique identifier of the split configuration rule. */
		ruleId: string;
		/** The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards. * **ANY** (default): The split logic applies to all cards, regardless of its usage type. * **commercial**: The split logic applies to commercial cards only. *… */
		cardUsageType?: 'commercial' | 'consumer' | 'ANY';
		/** The currency condition that defines whether the split logic applies. Its value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217). */
		currency: string;
		/** The funding source of the payment method. Possible values: * **credit** * **debit** * **prepaid** * **deferred_debit** * **charged** * **ANY** */
		fundingSource: string;
		/** The payment method condition that defines whether the split logic applies. Possible values: * [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method. * **ANY**: Apply the split logic for all available… */
		paymentMethod: string;
		/** The sales channel condition that defines whether the split logic applies. Possible values: * **Ecommerce**: Online transactions where the cardholder is present. * **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). *… */
		shopperInteraction: string;
	};
	'merchants.splitConfigurationsRulesSplitLogic.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the split configuration. */
		splitConfigurationId: string;
		/** The unique identifier of the split configuration rule. */
		ruleId: string;
		/** The unique identifier of the split configuration split. */
		splitLogicId: string;
		/** Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
		acquiringFees?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
		/** Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. */
		additionalCommission?: AdyenManagementAdditionalCommissionInput;
		/** Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
		adyenCommission?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
		/** Deducts the fees due to Adyen (markup or commission) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
		adyenFees?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
		/** Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
		adyenMarkup?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
		/** Specifies how and from which balance account(s) to deduct the chargeback amount. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**. */
		chargeback?:
			| 'deductFromLiableAccount'
			| 'deductFromOneBalanceAccount'
			| 'deductAccordingToSplitRatio';
		/** Deducts the chargeback costs from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount** */
		chargebackCostAllocation?:
			| 'deductFromLiableAccount'
			| 'deductFromOneBalanceAccount';
		/** Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account. */
		commission: AdyenManagementCommissionInput;
		/** Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC). > This field is in pilot phase, and not yet available for all platforms. */
		dcc?: AdyenManagementSplitDccInput;
		/** Deducts the interchange fee from specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
		interchange?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
		/** Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying… */
		paymentFee?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
		/** Specifies how and from which balance account(s) to deduct the refund amount. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio** */
		refund?:
			| 'deductFromLiableAccount'
			| 'deductFromOneBalanceAccount'
			| 'deductAccordingToSplitRatio';
		/** Deducts the refund costs from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount** */
		refundCostAllocation?:
			| 'deductFromLiableAccount'
			| 'deductFromOneBalanceAccount';
		/** Books the amount left over after currency conversion to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount**. */
		remainder?: 'addToLiableAccount' | 'addToOneBalanceAccount';
		/** Deducts the scheme fee from the specified balance account. Possible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**. */
		schemeFee?: 'deductFromLiableAccount' | 'deductFromOneBalanceAccount';
		/** Books the surcharge amount to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount** */
		surcharge?: 'addToLiableAccount' | 'addToOneBalanceAccount';
		/** Books the tips (gratuity) to the specified balance account. Possible values: **addToLiableAccount**, **addToOneBalanceAccount**. */
		tip?: 'addToLiableAccount' | 'addToOneBalanceAccount';
	};
	'merchants.stores.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The address of the store. */
		address: AdyenManagementStoreLocationInput;
		/** The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with. If not specified, the business line of the merchant account is used. Required when there are multiple business lines under… */
		businessLineIds?: Array<string>;
		/** Your description of the store. */
		description: string;
		/** The unique identifier of the store, used by certain payment methods and tax authorities. Required for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators. Optional for SIRET in France, up to 14 digits. Optional for Zip in Australia, up to… */
		externalReferenceId?: string;
		/** Localized information about the store. */
		localizedInformation?: AdyenManagementLocalizedInformationInput;
		/** The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**. You can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start… */
		phoneNumber: string;
		/** Your reference to recognize the store by. Also known as the store code. Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_). If you do not provide a reference in your POST request, it is populated with the Adyen-generated… */
		reference?: string;
		/** The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt. Maximum length: 22 characters; can't be all numbers. */
		shopperStatement: string;
		/** Rules for Adyen for Platforms merchants to split the transaction amount and fees. */
		splitConfiguration?: AdyenManagementStoreSplitConfigurationInput;
		/** The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals. */
		subMerchantData?: AdyenManagementSubMerchantDataInput;
	};
	'merchants.stores.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the store. */
		storeId: string;
	};
	'merchants.stores.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
		/** The reference of the store. */
		reference?: string;
	};
	'merchants.stores.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the store. */
		storeId: string;
		/** The address of the store. It is not possible to update the country of the store. */
		address?: AdyenManagementUpdatableAddressInput;
		/** The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with. */
		businessLineIds?: Array<string>;
		/** The description of the store. */
		description?: string;
		/** The unique identifier of the store, used by certain payment methods and tax authorities. Required for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators. Optional for SIRET in France, up to 14 digits. Optional for Zip in Australia, up to… */
		externalReferenceId?: string;
		/** The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**. You can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start… */
		phoneNumber?: string;
		/** Rules for Adyen for Platforms merchants to split the transaction amount and fees. */
		splitConfiguration?: AdyenManagementStoreSplitConfigurationInput;
		/** The status of the store. Possible values are: - **active**: This value is assigned automatically when a store is created. - **inactive**: The maximum [transaction limits and number of Store-and-Forward… */
		status?: 'active' | 'closed' | 'inactive';
		/** The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals. */
		subMerchantData?: AdyenManagementSubMerchantDataInput;
	};
	'merchants.storesTerminalLogos.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The reference that identifies the store. */
		reference: string;
		/** The terminal model. Possible values: E355, VX675WIFIBT, VX680, VX690, VX700, VX820, M400, MX925, P400Plus, UX300, UX410, V200cPlus, V240mPlus, V400cPlus, V400m, e280, e285, e285p, S1E, S1EL, S1F2, S1L, S1U, S7T. */
		model: string;
	};
	'merchants.storesTerminalLogos.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The reference that identifies the store. */
		reference: string;
		/** The terminal model. Possible values: E355, VX675WIFIBT, VX680, VX690, VX700, VX820, M400, MX925, P400Plus, UX300, UX410, V200cPlus, V240mPlus, V400cPlus, V400m, e280, e285, e285p, S1E, S1EL, S1F2, S1L, S1U, S7T */
		model: string;
		/** The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal. */
		data?: string;
	};
	'merchants.storesTerminalSettings.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The reference that identifies the store. */
		reference: string;
	};
	'merchants.storesTerminalSettings.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The reference that identifies the store. */
		reference: string;
		/** Settings to define the header of the shopper receipt. */
		cardholderReceipt?: AdyenManagementCardholderReceiptInput | null;
		/** Settings for terminal connectivity features. */
		connectivity?: AdyenManagementConnectivityInput | null;
		/** Settings for Dynamic Currency Conversion (DCC). */
		dcc?: AdyenManagementDccInput | null;
		/** Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip. */
		gratuities?: Array<AdyenManagementGratuityInput> | null;
		/** Settings for terminal hardware features. */
		hardware?: AdyenManagementHardwareInput | null;
		/** Settings for the home screen. */
		homeScreen?: AdyenManagementHomeScreenSettingsInput | null;
		/** Settings for kiosk mode. */
		kioskMode?: AdyenManagementKioskModeSettingsInput | null;
		/** Settings for localization. */
		localization?: AdyenManagementLocalizationInput | null;
		/** Settings for Mail Order/Telephone Order transactions. */
		moto?: AdyenManagementMotoInput | null;
		/** Settings for a Terminal API integration. */
		nexo?: AdyenManagementNexoInput | null;
		/** Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features. */
		offlineProcessing?: AdyenManagementOfflineProcessingInput | null;
		/** Settings for an Oracle Payment Interface (OPI) integration. */
		opi?: AdyenManagementOpiInput | null;
		/** Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features. */
		passcodes?: AdyenManagementPasscodesInput | null;
		/** Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features. */
		payAtTable?: AdyenManagementPayAtTableInput | null;
		/** Settings for payment features. */
		payment?: AdyenManagementPaymentInput | null;
		/** Generic receipt settings. */
		receiptOptions?: AdyenManagementReceiptOptionsInput | null;
		/** Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for. */
		receiptPrinting?: AdyenManagementReceiptPrintingInput | null;
		/** Settings for refunds. */
		refunds?: AdyenManagementRefundsInput | null;
		/** Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment. */
		showCalculatedPercentageTippingAmount?: boolean | null;
		/** Settings to skip signature, sign on display, or sign on receipt. */
		signature?: AdyenManagementSignatureInput | null;
		/** Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**. */
		skipTipConfirmationOnTerminal?: boolean | null;
		/** Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features. */
		standalone?: AdyenManagementStandaloneInput | null;
		/** Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure. */
		storeAndForward?: AdyenManagementStoreAndForwardInput | null;
		/** Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features. */
		surcharge?: AdyenManagementSurchargeInput | null;
		/** Settings for Tap to Pay. */
		tapToPay?: AdyenManagementTapToPayInput | null;
		/** Settings to define the behaviour of the payment terminal. */
		terminalInstructions?: AdyenManagementTerminalInstructionsInput | null;
		/** Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out). */
		timeouts?: AdyenManagementTimeoutsInput | null;
		/** Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks. */
		wifiProfiles?: AdyenManagementWifiProfilesInput | null;
	};
	'merchants.terminalLogos.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The terminal model. Possible values: E355, VX675WIFIBT, VX680, VX690, VX700, VX820, M400, MX925, P400Plus, UX300, UX410, V200cPlus, V240mPlus, V400cPlus, V400m, e280, e285, e285p, S1E, S1EL, S1F2, S1L, S1U, S7T. */
		model: string;
	};
	'merchants.terminalLogos.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The terminal model. Allowed values: E355, VX675WIFIBT, VX680, VX690, VX700, VX820, M400, MX925, P400Plus, UX300, UX410, V200cPlus, V240mPlus, V400cPlus, V400m, e280, e285, e285p, S1E, S1EL, S1F2, S1L, S1U, S7T. */
		model: string;
		/** The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal. */
		data?: string;
	};
	'merchants.terminalModels.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
	};
	'merchants.terminalOrders.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The identification of the billing entity to use for the order. > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request. */
		billingEntityId?: string;
		/** The merchant-defined purchase order reference. */
		customerOrderReference?: string;
		/** The products included in the order. */
		items?: Array<AdyenManagementOrderItemInput>;
		/** Type of order */
		orderType?: string;
		/** The identification of the shipping location to use for the order. */
		shippingLocationId?: string;
		/** The tax number of the billing entity. */
		taxId?: string;
	};
	'merchants.terminalOrders.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the order. */
		orderId: string;
	};
	'merchants.terminalOrders.list': {
		merchantId: string;
		/** Your purchase order number. */
		customerOrderReference?: string;
		/** The order status. Possible values (not case-sensitive): Placed, Confirmed, Cancelled, Shipped, Delivered. */
		status?: string;
		/** The number of orders to skip. */
		offset?: number;
		/** The number of orders to return. */
		limit?: number;
	};
	'merchants.terminalOrders.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the order. */
		orderId: string;
		/** The identification of the billing entity to use for the order. > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request. */
		billingEntityId?: string;
		/** The merchant-defined purchase order reference. */
		customerOrderReference?: string;
		/** The products included in the order. */
		items?: Array<AdyenManagementOrderItemInput>;
		/** Type of order */
		orderType?: string;
		/** The identification of the shipping location to use for the order. */
		shippingLocationId?: string;
		/** The tax number of the billing entity. */
		taxId?: string;
	};
	'merchants.terminalOrdersCancel.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the order. */
		orderId: string;
	};
	'merchants.terminalProducts.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The country to return products for, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **US** */
		country: string;
		/** The terminal model to return products for. Use the ID returned in the [GET `/terminalModels`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/merchants/{merchantId}/terminalModels) response. For example, **Verifone.M400** */
		terminalModelId?: string;
		/** The number of products to skip. */
		offset?: number;
		/** The number of products to return. */
		limit?: number;
	};
	'merchants.terminalSettings.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
	};
	'merchants.terminalSettings.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Settings to define the header of the shopper receipt. */
		cardholderReceipt?: AdyenManagementCardholderReceiptInput | null;
		/** Settings for terminal connectivity features. */
		connectivity?: AdyenManagementConnectivityInput | null;
		/** Settings for Dynamic Currency Conversion (DCC). */
		dcc?: AdyenManagementDccInput | null;
		/** Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip. */
		gratuities?: Array<AdyenManagementGratuityInput> | null;
		/** Settings for terminal hardware features. */
		hardware?: AdyenManagementHardwareInput | null;
		/** Settings for the home screen. */
		homeScreen?: AdyenManagementHomeScreenSettingsInput | null;
		/** Settings for kiosk mode. */
		kioskMode?: AdyenManagementKioskModeSettingsInput | null;
		/** Settings for localization. */
		localization?: AdyenManagementLocalizationInput | null;
		/** Settings for Mail Order/Telephone Order transactions. */
		moto?: AdyenManagementMotoInput | null;
		/** Settings for a Terminal API integration. */
		nexo?: AdyenManagementNexoInput | null;
		/** Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features. */
		offlineProcessing?: AdyenManagementOfflineProcessingInput | null;
		/** Settings for an Oracle Payment Interface (OPI) integration. */
		opi?: AdyenManagementOpiInput | null;
		/** Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features. */
		passcodes?: AdyenManagementPasscodesInput | null;
		/** Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features. */
		payAtTable?: AdyenManagementPayAtTableInput | null;
		/** Settings for payment features. */
		payment?: AdyenManagementPaymentInput | null;
		/** Generic receipt settings. */
		receiptOptions?: AdyenManagementReceiptOptionsInput | null;
		/** Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for. */
		receiptPrinting?: AdyenManagementReceiptPrintingInput | null;
		/** Settings for refunds. */
		refunds?: AdyenManagementRefundsInput | null;
		/** Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment. */
		showCalculatedPercentageTippingAmount?: boolean | null;
		/** Settings to skip signature, sign on display, or sign on receipt. */
		signature?: AdyenManagementSignatureInput | null;
		/** Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**. */
		skipTipConfirmationOnTerminal?: boolean | null;
		/** Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features. */
		standalone?: AdyenManagementStandaloneInput | null;
		/** Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure. */
		storeAndForward?: AdyenManagementStoreAndForwardInput | null;
		/** Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features. */
		surcharge?: AdyenManagementSurchargeInput | null;
		/** Settings for Tap to Pay. */
		tapToPay?: AdyenManagementTapToPayInput | null;
		/** Settings to define the behaviour of the payment terminal. */
		terminalInstructions?: AdyenManagementTerminalInstructionsInput | null;
		/** Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out). */
		timeouts?: AdyenManagementTimeoutsInput | null;
		/** Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks. */
		wifiProfiles?: AdyenManagementWifiProfilesInput | null;
	};
	'merchants.terminalThemes.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background. */
		mode: AdyenManagementThemeModeInput;
		/** The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters. */
		name: string;
	};
	'merchants.terminalThemes.delete': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
	};
	'merchants.terminalThemes.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
	};
	'merchants.terminalThemes.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The number of themes to return per page. If not specified, the list has 10 themes per page. */
		pageSize?: number;
		/** The number of the page to fetch. If not specified, the list starts from page 1. */
		page?: number;
		/** A search term to filter themes by name. The match is case-insensitive and returns any theme with a name that contains the search term. */
		search?: string;
	};
	'merchants.terminalThemes.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
		/** The terminal display mode. Possible values: **dark**, **light**. */
		mode?: 'dark' | 'light';
		/** The name of the theme. Must be unique per account within the same company context. */
		name?: string | null;
	};
	'merchants.terminalThemesApply.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
	};
	'merchants.terminalThemesAssets.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
		/** The screen type or screen element that the asset is for: - **logo**: your logo. Only supported if `model` is **All**. - **homeScreen**: the default background screen. - **idleScreen**: a screensaver shown when the terminal is inactive. Only supported if `model` is **SFO1** or **M450**. -… */
		type:
			| 'logo'
			| 'homeScreen'
			| 'idleScreen'
			| 'afterPaymentScreen'
			| 'shopperEngagementScreen';
		/** The Android terminal model that the asset is for. Use **All** only if the `type` is **logo**. For every other screen type specify a single Android terminal model such as **AMS1**. */
		model:
			| 'All'
			| 'SFO1'
			| 'M450'
			| 'S1F2'
			| 'S1E2L'
			| 'S1F2L'
			| 'S1F4Pro'
			| 'S1E4Pro'
			| 'S1U2'
			| 'S1U2M4'
			| 'LDN1'
			| 'AMS1'
			| 'P630';
		/** The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type… */
		file: FileInput;
	};
	'merchants.terminalThemesAssets.delete': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
		/** The screen type or screen element that the asset is for: - **logo**: your logo. Only supported if `model` is **All**. - **homeScreen**: the default background screen. - **idleScreen**: a screensaver shown when the terminal is inactive. Only supported if `model` is **SFO1** or **M450**. -… */
		type:
			| 'logo'
			| 'homeScreen'
			| 'idleScreen'
			| 'afterPaymentScreen'
			| 'shopperEngagementScreen';
		/** The Android terminal model that the asset is for. Use **All** only if the `type` is **logo**. For every other screen type specify a single Android terminal model such as **AMS1**. */
		model:
			| 'All'
			| 'SFO1'
			| 'M450'
			| 'S1F2'
			| 'S1E2L'
			| 'S1F2L'
			| 'S1F4Pro'
			| 'S1E4Pro'
			| 'S1U2'
			| 'S1U2M4'
			| 'LDN1'
			| 'AMS1'
			| 'P630';
	};
	'merchants.terminalThemesAssetsReplace.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
		/** The screen type or screen element that the asset is for: - **logo**: your logo. Only supported if `model` is **All**. - **homeScreen**: the default background screen. - **idleScreen**: a screensaver shown when the terminal is inactive. Only supported if `model` is **SFO1** or **M450**. -… */
		type:
			| 'logo'
			| 'homeScreen'
			| 'idleScreen'
			| 'afterPaymentScreen'
			| 'shopperEngagementScreen';
		/** The Android terminal model that the asset is for. Use **All** only if the `type` is **logo**. For every other screen type specify a single Android terminal model such as **AMS1**. */
		model:
			| 'All'
			| 'SFO1'
			| 'M450'
			| 'S1F2'
			| 'S1E2L'
			| 'S1F2L'
			| 'S1F4Pro'
			| 'S1E4Pro'
			| 'S1U2'
			| 'S1U2M4'
			| 'LDN1'
			| 'AMS1'
			| 'P630';
		/** The asset file. The part must declare a specific supported Content-Type; which Content-Type is accepted depends on the asset `type` and terminal `model` (see the endpoint description for the full mapping). The file extension is derived from it. A request with a generic or missing Content-Type… */
		file: FileInput;
	};
	'merchants.terminalThemesUnapply.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
	};
	'merchants.users.create': {
		/** Unique identifier of the merchant. */
		merchantId: string;
		/** The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user. */
		accountGroups?: Array<string>;
		/** The email address of the user. */
		email: string;
		/** The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user. Possible values: **Email** or **SSO** */
		loginMethod?: string;
		/** The user's full name. Allowed length: 1—80 characters. */
		name: AdyenManagementNameInput;
		/** The list of [roles](https://docs.adyen.com/account/user-roles) for this user. */
		roles?: Array<string>;
		/** The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**. */
		timeZoneCode?: string;
		/** The user's email address that will be their username. Must be the same as the one in the `email` field. */
		username: string;
	};
	'merchants.users.get': {
		/** Unique identifier of the merchant. */
		merchantId: string;
		/** Unique identifier of the user. */
		userId: string;
	};
	'merchants.users.list': {
		/** Unique identifier of the merchant. */
		merchantId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page. Maximum value is **100**. The default is **10** items on a page. */
		pageSize?: number;
		/** The partial or complete username to select all users that match. */
		username?: string;
	};
	'merchants.users.update': {
		/** Unique identifier of the merchant. */
		merchantId: string;
		/** Unique identifier of the user. */
		userId: string;
		/** The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user. */
		accountGroups?: Array<string>;
		/** Sets the status of the user to active (**true**) or inactive (**false**). */
		active?: boolean;
		/** The email address of the user. */
		email?: string;
		/** The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user. Possible values: **Email** or **SSO** */
		loginMethod?: string;
		/** The user's full name. */
		name?: AdyenManagementName2Input;
		/** The list of [roles](https://docs.adyen.com/account/user-roles) for this user. */
		roles?: Array<string>;
		/** The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**. */
		timeZoneCode?: string;
	};
	'merchants.webhooks.create': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Indicates if expired SSL certificates are accepted. Default value: **false**. */
		acceptsExpiredCertificate?: boolean;
		/** Indicates if self-signed SSL certificates are accepted. Default value: **false**. */
		acceptsSelfSignedCertificate?: boolean;
		/** Indicates if untrusted SSL certificates are accepted. Default value: **false**. */
		acceptsUntrustedRootCertificate?: boolean;
		/** Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account. */
		active: boolean;
		/** Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional… */
		additionalSettings?: AdyenManagementAdditionalSettingsInput;
		/** Format or protocol for receiving webhooks. Possible values: * **soap** * **http** * **json** */
		communicationFormat: 'http' | 'json' | 'soap';
		/** Your description for this webhook configuration. */
		description?: string;
		/** SSL version to access the public webhook URL specified in the `url` field. Possible values: * **TLSv1.3** * **TLSv1.2** * **HTTP** - Only allowed on Test environment. If not specified, the webhook will use `sslVersion`: **TLSv1.2**. */
		encryptionProtocol?: 'HTTP' | 'TLSv1.2' | 'TLSv1.3';
		/** Network type for Terminal API notification webhooks. Possible values: * **public** * **local** Default Value: **public**. */
		networkType?: 'local' | 'public';
		/** Password to access the webhook URL. */
		password?: string;
		/** Indicates if the SOAP action header needs to be populated. Default value: **false**. Only applies if `communicationFormat`: **soap**. */
		populateSoapActionHeader?: boolean;
		/** The type of webhook that is being created. Possible values are: - **standard** - **account-settings-notification** - **banktransfer-notification** - **boletobancario-notification** - **directdebit-notification** - **ach-notification-of-change-notification** -… */
		type: string;
		/** Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**. */
		url: string;
		/** Username to access the webhook URL. */
		username?: string;
	};
	'merchants.webhooks.delete': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
	};
	'merchants.webhooks.generateHmac': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		webhookId: string;
	};
	'merchants.webhooks.get': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
	};
	'merchants.webhooks.list': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
	};
	'merchants.webhooks.test': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
		/** Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**. */
		notification?: AdyenManagementCustomNotificationInput;
		/** List of event codes for which to send test notifications. Only the webhook types below are supported. Possible values if webhook `type`: **standard**: * **AUTHORISATION** * **CHARGEBACK_REVERSED** * **ORDER_CLOSED** * **ORDER_OPENED** * **PAIDOUT_REVERSED** * **PAYOUT_THIRDPARTY** *… */
		types?: Array<string>;
	};
	'merchants.webhooks.update': {
		/** The unique identifier of the merchant account. */
		merchantId: string;
		/** Unique identifier of the webhook configuration. */
		webhookId: string;
		/** Indicates if expired SSL certificates are accepted. Default value: **false**. */
		acceptsExpiredCertificate?: boolean;
		/** Indicates if self-signed SSL certificates are accepted. Default value: **false**. */
		acceptsSelfSignedCertificate?: boolean;
		/** Indicates if untrusted SSL certificates are accepted. Default value: **false**. */
		acceptsUntrustedRootCertificate?: boolean;
		/** Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account. */
		active?: boolean;
		/** Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional… */
		additionalSettings?: AdyenManagementAdditionalSettingsInput;
		/** Format or protocol for receiving webhooks. Possible values: * **soap** * **http** * **json** */
		communicationFormat?: 'http' | 'json' | 'soap';
		/** Your description for this webhook configuration. */
		description?: string;
		/** SSL version to access the public webhook URL specified in the `url` field. Possible values: * **TLSv1.3** * **TLSv1.2** * **HTTP** - Only allowed on Test environment. If not specified, the webhook will use `sslVersion`: **TLSv1.2**. */
		encryptionProtocol?: 'HTTP' | 'TLSv1.2' | 'TLSv1.3';
		/** Network type for Terminal API notification webhooks. Possible values: * **public** * **local** Default Value: **public**. */
		networkType?: 'local' | 'public';
		/** Password to access the webhook URL. */
		password?: string;
		/** Indicates if the SOAP action header needs to be populated. Default value: **false**. Only applies if `communicationFormat`: **soap**. */
		populateSoapActionHeader?: boolean;
		/** Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**. */
		url?: string;
		/** Username to access the webhook URL. */
		username?: string;
	};
	'orders.cancel.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The merchant account identifier that orderData belongs to. */
		merchantAccount: string;
		/** The order request object that contains a pspReference that represents the order and the matching encrypted order data. */
		order: AdyenCheckoutEncryptedOrderDataInput;
	};
	'orders.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The total amount of the order. */
		amount: AdyenCheckoutAmountInput;
		/** The date when the order should expire. If not provided, the default expiry duration is 1 day. [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**. */
		expiresAt?: string;
		/** The merchant account identifier, with which you want to process the order. */
		merchantAccount: string;
		/** A custom reference identifying the order. */
		reference: string;
	};
	'paymentLinks.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"allowedPaymentMethods":["ideal","applepay"]` */
		allowedPaymentMethods?: Array<string>;
		/** The payment amount and currency. */
		amount: AdyenCheckoutAmountInput;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** The address where to send the invoice. */
		billingAddress?: AdyenCheckoutAddressInput;
		/** List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"blockedPaymentMethods":["ideal","applepay"]` */
		blockedPaymentMethods?: Array<string>;
		/** The delay between the authorisation and scheduled auto-capture, specified in hours. */
		captureDelayHours?: number;
		/** The shopper's two-letter country code. */
		countryCode?: string;
		/** The shopper's date of birth. Format [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD */
		dateOfBirth?: string;
		/** The date and time when the purchased goods should be delivered. [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**. */
		deliverAt?: string;
		/** The address where the purchased goods should be delivered. */
		deliveryAddress?: AdyenCheckoutAddressInput;
		/** A short description visible on the payment page. Maximum length: 280 characters. */
		description?: string;
		/** The date when the payment link expires. [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**. The maximum expiry date is 70 days after the payment link is created. If not provided, the payment link… */
		expiresAt?: string;
		/** The person or entity funding the money. */
		fundOrigin?: AdyenCheckoutFundOriginInput;
		/** the person or entity receiving the money */
		fundRecipient?: AdyenCheckoutFundRecipientInput;
		/** A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options. */
		installmentOptions?: { [key: string]: AdyenCheckoutInstallmentOptionInput };
		/** Price and product information about the purchased items, to be included on the invoice sent to the shopper. > This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty. */
		lineItems?: Array<AdyenCheckoutLineItemInput>;
		/** Indicates if the payment must be [captured manually](https://docs.adyen.com/online-payments/capture). */
		manualCapture?: boolean;
		/** The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant. */
		mcc?: string;
		/** The merchant account identifier for which the payment link is created. */
		merchantAccount: string;
		/** This reference allows linking multiple transactions to each other for reporting purposes (for example, order auth-rate). The reference should be unique per billing cycle. */
		merchantOrderReference?: string;
		/** Metadata consists of entries, each of which includes a key and a value. Limitations: * Maximum 20 key-value pairs per request. Otherwise, error "177" occurs: "Metadata size exceeds limit" * Maximum 20 characters per key. Otherwise, error "178" occurs: "Metadata key size exceeds limit" * A key… */
		metadata?: { [key: string]: string };
		/** Dictates the behavior of how a potential chargeback should be booked when using Adyen Platforms. */
		platformChargebackLogic?: AdyenCheckoutPlatformChargebackLogicInput;
		/** Defines a recurring payment type. Required when `storePaymentMethodMode` is set to **askForConsent** or **enabled**. Possible values: * **Subscription** – A transaction for a fixed or variable amount, which follows a fixed schedule. * **CardOnFile** – With a card-on-file (CoF) transaction, card… */
		recurringProcessingModel?:
			| 'CardOnFile'
			| 'Subscription'
			| 'UnscheduledCardOnFile';
		/** A reference that is used to uniquely identify the payment in future communications about the payment status. */
		reference: string;
		/** List of fields that the shopper has to provide on the payment page before completing the payment. For more information, refer to [Provide shopper information](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#shopper-information). Possible values: * **billingAddress** – The… */
		requiredShopperFields?: Array<
			| 'billingAddress'
			| 'deliveryAddress'
			| 'shopperEmail'
			| 'shopperName'
			| 'telephoneNumber'
		>;
		/** Website URL used for redirection after payment is completed. If provided, a **Continue** button will be shown on the payment page. If shoppers select the button, they are redirected to the specified URL. */
		returnUrl?: string;
		/** Indicates whether the payment link can be reused for multiple payments. If not provided, this defaults to **false** which means the link can be used for one successful payment only. */
		reusable?: boolean;
		/** Any risk-related settings to apply to the payment. */
		riskData?: AdyenCheckoutRiskDataInput;
		/** The shopper's email address. */
		shopperEmail?: string;
		/** The language to be used in the payment page, specified by a combination of a language and country code. For example, `en-US`. For a list of shopper locales that Pay by Link supports, refer to [Language and localization](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#language). */
		shopperLocale?: string;
		/** The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program. */
		shopperName?: AdyenCheckoutNameInput;
		/** Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
		shopperReference?: string;
		/** The text to be shown on the shopper's bank statement. We recommend sending a maximum of 22 characters, otherwise banks might truncate the string. Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**. */
		shopperStatement?: string;
		/** Set to **false** to hide the button that lets the shopper remove a stored payment method. */
		showRemovePaymentMethodButton?: boolean;
		/** The shopper's social security number. */
		socialSecurityNumber?: string;
		/** Boolean value indicating whether the card payment method should be split into separate debit and credit options. */
		splitCardFundingSources?: boolean;
		/** An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or… */
		splits?: Array<AdyenCheckoutSplitInput>;
		/** The physical store, for which this payment is processed. */
		store?: string;
		/** Indicates if the details of the payment method will be stored for the shopper. Possible values: * **disabled** – No details will be stored (default). * **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their… */
		storePaymentMethodMode?: 'askForConsent' | 'disabled' | 'enabled';
		/** The shopper's telephone number. The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that… */
		telephoneNumber?: string;
		/** A [theme](https://docs.adyen.com/unified-commerce/pay-by-link/payment-links/api#themes) to customize the appearance of the payment page. If not specified, the payment page is rendered according to the theme set as default in your Customer Area. */
		themeId?: string;
		/** The cardholder phone number need to be part of the authentication message for payment data. It is a requirement for Visa Secure Authentication Data Field Mandate effective August 2024. */
		threeDS2RequestData?: AdyenCheckoutCheckoutSessionThreeDS2RequestDataInput;
	};
	'paymentLinks.get': {
		/** Unique identifier of the payment link. */
		linkId: string;
	};
	'paymentLinks.update': {
		/** Unique identifier of the payment link. */
		linkId: string;
		/** Status of the payment link. Possible values: * **expired** */
		status: 'expired';
	};
	'paymentMethods.balance.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** Shopper account information for 3D Secure 2. > For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow. */
		accountInfo?: AdyenCheckoutAccountInfoInput;
		/** If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification). Required to be in the same… */
		additionalAmount?: AdyenCheckoutAmountInput;
		/** This field contains additional data, which may be required for a particular payment request. The `additionalData` object consists of entries, each of which includes the key and value. */
		additionalData?: { [key: string]: string };
		/** The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero). */
		amount: AdyenCheckoutAmountInput;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** The address where to send the invoice. > The `billingAddress` object is required in the following scenarios. Include all of the fields within this object. >* For 3D Secure 2 transactions in all browser-based and mobile implementations. >* For cross-border payouts to and from Canada. */
		billingAddress?: AdyenCheckoutAddressInput;
		/** The shopper's browser information. > The 3D Secure 2 guidance for `browserInfo` applies to the later `/payments` request, not to this balance check. For browser-based 3D Secure 2 payments, include complete `browserInfo`. For mobile app integrations that can be routed to a 3D Secure 2 redirect,… */
		browserInfo?: AdyenCheckoutBrowserInfoInput;
		/** The delay between the authorisation and scheduled auto-capture, specified in hours. */
		captureDelayHours?: number;
		/** The shopper's date of birth. Format [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD */
		dateOfBirth?: string;
		/** The forex quote as returned in the response of the forex service. */
		dccQuote?: AdyenCheckoutForexQuoteInput;
		/** The address where the purchased goods should be delivered. */
		deliveryAddress?: AdyenCheckoutAddressInput;
		/** The date and time the purchased goods should be delivered. Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD Example: 2017-07-17T13:42:40.428+01:00 */
		deliveryDate?: string;
		/** A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting). */
		deviceFingerprint?: string;
		/** An integer value that is added to the normal fraud score. The value can be either positive or negative. */
		fraudOffset?: number;
		/** Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments). */
		installments?: AdyenCheckoutInstallmentsInput;
		/** The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used. Currently,… */
		localizedShopperStatement?: { [key: string]: string };
		/** The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant. */
		mcc?: string;
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle. The same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied… */
		merchantOrderReference?: string;
		/** Additional risk fields for 3D Secure 2. > For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow. */
		merchantRiskIndicator?: AdyenCheckoutMerchantRiskIndicatorInput;
		/** Metadata consists of entries, each of which includes a key and a value. Limits: * Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit". * Maximum 20 characters per key. * Maximum 80 characters per value. */
		metadata?: { [key: string]: string };
		/** When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead. */
		orderReference?: string;
		/** The collection that contains the type of the payment method and its specific information. */
		paymentMethod: { [key: string]: string };
		/** The recurring settings for the payment. Use this property when you want to enable [recurring payments](https://docs.adyen.com/classic-integration/recurring-payments). */
		recurring?: AdyenCheckoutRecurringInput;
		/** Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details. Allowed values: * `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule. * `CardOnFile` – With a card-on-file (CoF) transaction, card… */
		recurringProcessingModel?:
			| 'CardOnFile'
			| 'Subscription'
			| 'UnscheduledCardOnFile';
		/** The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement. If you need to provide multiple references for a transaction, separate them with hyphens… */
		reference?: string;
		/** Some payment methods require defining a value for this field to specify how to process the transaction. For the Bancontact payment method, it can be set to: * `maestro` (default), to be processed like a Maestro card, or * `bcmc`, to be processed like a Bancontact card. */
		selectedBrand?: string;
		/** The `recurringDetailReference` you want to use for this payment. The value `LATEST` can be used to select the most recently stored recurring detail. */
		selectedRecurringDetailReference?: string;
		/** A session ID used to identify a payment session. */
		sessionId?: string;
		/** The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`. */
		shopperEmail?: string;
		/** The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks). > Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations,… */
		shopperIP?: string;
		/** Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer. For the web service API, Adyen assumes Ecommerce shopper interaction by default. This field has the following possible values: * `Ecommerce` - Online transactions… */
		shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS';
		/** The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**. When using… */
		shopperLocale?: string;
		/** The shopper's full name. */
		shopperName?: AdyenCheckoutNameInput;
		/** Required for recurring payments. Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
		shopperReference?: string;
		/** The text to be shown on the shopper's bank statement. We recommend sending a maximum of 22 characters, otherwise banks might truncate the string. Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**. */
		shopperStatement?: string;
		/** The shopper's social security number. */
		socialSecurityNumber?: string;
		/** An array of objects specifying how the payment should be split when using either Adyen for Platforms for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/split-payments), or standalone… */
		splits?: Array<AdyenCheckoutSplitInput>;
		/** Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the… */
		store?: string;
		/** The shopper's telephone number. The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that… */
		telephoneNumber?: string;
		/** Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation. */
		threeDS2RequestData?: AdyenCheckoutThreeDS2RequestDataInput;
		/** Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization. Default: **false**. */
		threeDSAuthenticationOnly?: boolean;
		/** The reference value to aggregate sales totals in reporting. When not specified, the store field is used (if available). */
		totalsGroup?: string;
		/** Set to true if the payment should be routed to a trusted MID. */
		trustedShopper?: boolean;
	};
	'paymentMethods.list': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** This field contains additional data, which may be required for a particular payment request. The `additionalData` object consists of entries, each of which includes the key and value. */
		additionalData?: { [key: string]: string };
		/** List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"allowedPaymentMethods":["ideal","applepay"]` */
		allowedPaymentMethods?: Array<string>;
		/** The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero). */
		amount?: AdyenCheckoutAmountInput;
		/** List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"blockedPaymentMethods":["ideal","applepay"]` */
		blockedPaymentMethods?: Array<string>;
		/** The shopper's browser information. > For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect. > >… */
		browserInfo?: AdyenCheckoutBrowserInfoInput;
		/** The platform where a payment transaction takes place. This field can be used for filtering out payment methods that are only available on specific platforms. Possible values: * iOS * Android * Web */
		channel?: 'iOS' | 'Android' | 'Web';
		/** The shopper country code. Format: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) Example: NL or DE */
		countryCode?: string;
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** The order information required for partial payments. */
		order?: AdyenCheckoutEncryptedOrderDataInput;
		/** A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates. */
		shopperConversionId?: string;
		/** The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the `telephoneNumber`. */
		shopperEmail?: string;
		/** The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks). > Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations,… */
		shopperIP?: string;
		/** The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**. When using… */
		shopperLocale?: string;
		/** Required for recurring payments. Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
		shopperReference?: string;
		/** Boolean value indicating whether the card payment method should be split into separate debit and credit options. */
		splitCardFundingSources?: boolean;
		/** Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the… */
		store?: string;
		/** Specifies how payment methods should be filtered based on the `store` parameter: - **exclusive**: Only payment methods belonging to the specified `store` are returned. - **inclusive**: Payment methods from the `store` and those not associated with any other store are returned. */
		storeFiltrationMode?: 'exclusive' | 'inclusive' | 'skipFilter';
		/** The shopper's telephone number. The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that… */
		telephoneNumber?: string;
	};
	'payments.cancel': {
		/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment that you want to cancel. */
		paymentPspReference: string;
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** The merchant account that is used to process the payment. */
		merchantAccount: string;
		/** Your reference for the cancel request. Maximum length: 80 characters. */
		reference?: string;
	};
	'payments.cancelByReference': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** The merchant account that is used to process the payment. */
		merchantAccount: string;
		/** The [`reference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_reference) of the payment that you want to cancel. */
		paymentReference: string;
		/** Your reference for the cancel request. Maximum length: 80 characters. */
		reference?: string;
	};
	'payments.capture': {
		/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment that you want to capture. */
		paymentPspReference: string;
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount. */
		amount: AdyenCheckoutAmountInput;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** Enhanced scheme data that may be required for processing the payment. For example, airline information. */
		enhancedSchemeData?: AdyenCheckoutEnhancedSchemeDataInput;
		/** Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment). > This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip. */
		lineItems?: Array<AdyenCheckoutLineItemInput>;
		/** The merchant account that is used to process the payment. */
		merchantAccount: string;
		/** Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model). */
		platformChargebackLogic?: AdyenCheckoutPlatformChargebackLogicInput;
		/** Your reference for the capture request. Maximum length: 80 characters. */
		reference?: string;
		/** An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or… */
		splits?: Array<AdyenCheckoutSplitInput>;
		/** A List of sub-merchants. */
		subMerchants?: Array<AdyenCheckoutSubMerchantInfoInput>;
	};
	'payments.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** Shopper account information for 3D Secure 2. > For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow. */
		accountInfo?: AdyenCheckoutAccountInfoInput;
		/** If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification). Required to be in the same… */
		additionalAmount?: AdyenCheckoutAmountInput;
		/** This field contains additional data, which may be required for a particular payment request. The `additionalData` object consists of entries, each of which includes the key and value. */
		additionalData?: { [key: string]: string };
		/** The amount information for the transaction (in [minor units](https://docs.adyen.com/development-resources/currency-codes)). For [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) requests, set amount to 0 (zero). */
		amount: AdyenCheckoutAmountInput;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** Data for 3DS authentication. */
		authenticationData?: AdyenCheckoutAuthenticationDataInput;
		/** The details of the bank account, from which the payment should be made. > Either `bankAccount` or `card` field must be provided in a payment request. */
		bankAccount?: AdyenCheckoutCheckoutBankAccountInput;
		/** The address where to send the invoice. > The `billingAddress` object is required in the following scenarios. Include all of the fields within this object. >* For 3D Secure 2 transactions in all browser-based and mobile implementations. >* For cross-border payouts to and from Canada. */
		billingAddress?: AdyenCheckoutBillingAddressInput;
		/** The shopper's browser information. > For 3D Secure, the full object is required for web integrations. For mobile app integrations, include the `userAgent` and `acceptHeader` fields to indicate that your integration can support a redirect in case a payment is routed to 3D Secure 2 redirect. > >… */
		browserInfo?: AdyenCheckoutBrowserInfoInput;
		/** The [delay between the authorization and automatic capture](https://docs.adyen.com/online-payments/capture?tab=delayed-individual_2#delayed-automatic-capture) of the payment, specified in hours. Maximum value: **672** (28 days). */
		captureDelayHours?: number;
		/** The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`. Possible values: * iOS * Android * Web */
		channel?: 'iOS' | 'Android' | 'Web';
		/** Checkout attempt ID that corresponds to the Id generated by the client SDK for tracking user payment journey. */
		checkoutAttemptId?: string;
		/** Information regarding the company. */
		company?: AdyenCheckoutCompanyInput;
		/** The shopper country code. Format: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) Example: NL or DE */
		countryCode?: string;
		/** The shopper's date of birth. Format [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD */
		dateOfBirth?: string;
		/** The forex quote as returned in the response of the forex service. */
		dccQuote?: AdyenCheckoutForexQuoteInput;
		/** The date and time the purchased goods should be delivered. Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD Example: 2017-07-17T13:42:40.428+01:00 */
		deliverAt?: string;
		/** The address where the purchased goods should be delivered. */
		deliveryAddress?: AdyenCheckoutDeliveryAddressInput;
		/** The date and time the purchased goods should be delivered. Format [ISO 8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DDThh:mm:ss.sssTZD Example: 2017-07-17T13:42:40.428+01:00 */
		deliveryDate?: string;
		/** A string containing the shopper's device fingerprint. For more information, refer to [Device fingerprinting](https://docs.adyen.com/risk-management/device-fingerprinting). */
		deviceFingerprint?: string;
		/** When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition). */
		enableOneClick?: boolean;
		/** When true and `shopperReference` is provided, the payment details will be tokenized for payouts. */
		enablePayOut?: boolean;
		/** When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments. */
		enableRecurring?: boolean;
		/** [Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply. */
		enhancedSchemeData?: AdyenCheckoutEnhancedSchemeDataInput;
		/** The type of the entity the payment is processed for. */
		entityType?: 'NaturalPerson' | 'CompanyName';
		/** An integer value that is added to the normal fraud score. The value can be either positive or negative. */
		fraudOffset?: number;
		/** The person or entity funding the money. */
		fundOrigin?: AdyenCheckoutFundOriginInput;
		/** the person or entity receiving the money */
		fundRecipient?: AdyenCheckoutFundRecipientInput;
		/** The reason for the amount update. Possible values: * **delayedCharge** * **noShow** * **installment** */
		industryUsage?: 'delayedCharge' | 'installment' | 'noShow';
		/** Contains installment settings. For more information, refer to [Installments](https://docs.adyen.com/payment-methods/cards/credit-card-installments). */
		installments?: AdyenCheckoutInstallmentsInput;
		/** Price and product information about the purchased items, to be included on the invoice sent to the shopper. > This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty. */
		lineItems?: Array<AdyenCheckoutLineItemInput>;
		/** The `localizedShopperStatement` field lets you use dynamic values for your shopper statement in a local character set. If this parameter is left empty, not provided, or not applicable (in case of cross-border transactions), then **shopperStatement** is used. Currently,… */
		localizedShopperStatement?: { [key: string]: string };
		/** The mandate details to initiate recurring transaction. */
		mandate?: AdyenCheckoutMandateInput;
		/** The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant. */
		mcc?: string;
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** You can use this reference to link multiple transactions to one another (for example, to track order authorization rate). For each billing cycle, this reference should be unique. After the first authorized payment attempt, do not reuse the reference. If you use this parameter, include it in all… */
		merchantOrderReference?: string;
		/** Additional risk fields for 3D Secure 2. > For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow. */
		merchantRiskIndicator?: AdyenCheckoutMerchantRiskIndicatorInput;
		/** Metadata consists of entries, each of which includes a key and a value. Limits: * Maximum 20 key-value pairs per request. When exceeding, the "177" error occurs: "Metadata size exceeds limit". * Maximum 20 characters per key. * Maximum 80 characters per value. */
		metadata?: { [key: string]: string };
		/** Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires). */
		mpiData?: AdyenCheckoutThreeDSecureDataInput;
		/** Configuration for Oracle Payment Interface (OPI) integrations. */
		opi?: AdyenCheckoutOpiRequestInput;
		/** The order information required for partial payments. */
		order?: AdyenCheckoutEncryptedOrderDataInput;
		/** When you are doing multiple partial (gift card) payments, this is the `pspReference` of the first payment. We use this to link the multiple payments to each other. As your own reference for linking multiple payments, use the `merchantOrderReference`instead. */
		orderReference?: string;
		/** > Required for browser-based (`channel` **Web**) 3D Secure 2 transactions. Set this to the origin URL of the page where you are rendering the Drop-in/Component. Do not include subdirectories and a trailing slash. > If `origin` is missing or incorrect, 3D Secure 2 cannot be initiated and the… */
		origin?: string;
		/** The type and required details of a payment method to use. */
		paymentMethod:
			| AdyenCheckoutAchDetailsInput
			| AdyenCheckoutAffirmDetailsInput
			| AdyenCheckoutAfterpayDetailsInput
			| AdyenCheckoutAlmaDetailsInput
			| AdyenCheckoutAmazonPayDetailsInput
			| AdyenCheckoutAncvDetailsInput
			| AdyenCheckoutAndroidPayDetailsInput
			| AdyenCheckoutApplePayDetailsInput
			| AdyenCheckoutAuPayDetailsInput
			| AdyenCheckoutBacsDirectDebitDetailsInput
			| AdyenCheckoutBillDeskDetailsInput
			| AdyenCheckoutBlikDetailsInput
			| AdyenCheckoutCardDetailsInput
			| AdyenCheckoutCashAppDetailsInput
			| AdyenCheckoutCellulantDetailsInput
			| AdyenCheckoutDBaraiDetailsInput
			| AdyenCheckoutDirectDebitAuDetailsInput
			| AdyenCheckoutDokuDetailsInput
			| AdyenCheckoutDragonpayDetailsInput
			| AdyenCheckoutEBankingFinlandDetailsInput
			| AdyenCheckoutEcontextVoucherDetailsInput
			| AdyenCheckoutEftDetailsInput
			| AdyenCheckoutExternalTokenDetailsInput
			| AdyenCheckoutFastlaneDetailsInput
			| AdyenCheckoutGenericIssuerPaymentMethodDetailsInput
			| AdyenCheckoutGooglePayDetailsInput
			| AdyenCheckoutIdealDetailsInput
			| AdyenCheckoutKlarnaDetailsInput
			| AdyenCheckoutKlarnaNetworkDetailsInput
			| AdyenCheckoutMasterpassDetailsInput
			| AdyenCheckoutMbwayDetailsInput
			| AdyenCheckoutMobilePayDetailsInput
			| AdyenCheckoutMolPayDetailsInput
			| AdyenCheckoutOpenInvoiceDetailsInput
			| AdyenCheckoutPayByBankAISDirectDebitDetailsInput
			| AdyenCheckoutPayByBankCADirectDebitDetailsInput
			| AdyenCheckoutPayByBankDetailsInput
			| AdyenCheckoutPayPalDetailsInput
			| AdyenCheckoutPayPayDetailsInput
			| AdyenCheckoutPayToDetailsInput
			| AdyenCheckoutPayUUpiDetailsInput
			| AdyenCheckoutPayWithGoogleDetailsInput
			| AdyenCheckoutPaymentDetailsInput
			| AdyenCheckoutPixDetailsInput
			| AdyenCheckoutPixPayByBankDetailsInput
			| AdyenCheckoutPseDetailsInput
			| AdyenCheckoutRakutenPayDetailsInput
			| AdyenCheckoutRatepayDetailsInput
			| AdyenCheckoutRivertyDetailsInput
			| AdyenCheckoutSamsungPayDetailsInput
			| AdyenCheckoutSepaDirectDebitDetailsInput
			| AdyenCheckoutStoredPaymentMethodDetailsInput
			| AdyenCheckoutTwintDetailsInput
			| AdyenCheckoutUpiCollectDetailsInput
			| AdyenCheckoutUpiIntentDetailsInput
			| AdyenCheckoutUpiQrDetailsInput
			| AdyenCheckoutVippsDetailsInput
			| AdyenCheckoutVisaCheckoutDetailsInput
			| AdyenCheckoutWeChatPayDetailsInput
			| AdyenCheckoutWeChatPayMiniProgramDetailsInput
			| AdyenCheckoutZipDetailsInput;
		/** The object that you can use to enable payment validations for a transaction. */
		paymentValidations?: AdyenCheckoutPaymentValidationsInput;
		/** Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model). */
		platformChargebackLogic?: AdyenCheckoutPlatformChargebackLogicInput;
		/** Date after which no further authorisations shall be performed. Only for 3D Secure 2. */
		recurringExpiry?: string;
		/** Minimum number of days between authorisations. Only for 3D Secure 2. */
		recurringFrequency?: string;
		/** Defines a recurring payment type. Required when creating a token to store payment details or using stored payment details. Allowed values: * `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule. * `CardOnFile` – With a card-on-file (CoF) transaction, card… */
		recurringProcessingModel?:
			| 'CardOnFile'
			| 'Subscription'
			| 'UnscheduledCardOnFile';
		/** Specifies the redirect method (GET or POST) when redirecting back from the issuer. */
		redirectFromIssuerMethod?: string;
		/** Specifies the redirect method (GET or POST) when redirecting to the issuer. */
		redirectToIssuerMethod?: string;
		/** The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. To provide multiple references for one transaction, separate the reference values with the hyphen (`-`) character. We strongly recommend that you use a unique value for… */
		reference: string;
		/** The URL to return to in case of a redirection. The format depends on the channel. * For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number. Example:… */
		returnUrl: string;
		/** Contains risk data, such as client-side data, used to identify risk for a transaction. */
		riskData?: AdyenCheckoutRiskDataInput;
		/** The date and time until when the session remains valid, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format. For example: 2020-07-18T15:42:40.428+01:00 */
		sessionValidity?: string;
		/** A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API requests. You can use this to get insights into conversion rates. */
		shopperConversionId?: string;
		/** The shopper's email address, in valid [RFC-5322](https://www.rfc-editor.org/rfc/rfc5322) format. We recommend that you provide this data, because it is used in velocity fraud checks. > Required for Visa and JCB transactions that require 3D Secure 2 authentication if you did not include the… */
		shopperEmail?: string;
		/** The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks). > Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations,… */
		shopperIP?: string;
		/** Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer. For the web service API, Adyen assumes Ecommerce shopper interaction by default. This field has the following possible values: * `Ecommerce` - Online transactions… */
		shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS';
		/** The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**. When using… */
		shopperLocale?: string;
		/** The shopper's full name. */
		shopperName?: AdyenCheckoutShopperNameInput;
		/** Required for recurring payments. Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters. > Your reference must not include personally identifiable information (PII), for example name or email address. */
		shopperReference?: string;
		/** The text to be shown on the shopper's bank statement. We recommend sending a maximum of 22 characters, otherwise banks might truncate the string. Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**. */
		shopperStatement?: string;
		/** The shopper's tax identification, verified by Adyen. Contains the token returned by `/verifyShopperTaxIdentification`. */
		shopperTaxIdentification?: AdyenCheckoutTokenizedShopperTaxIdentificationInput;
		/** The tax info of the shopper */
		shopperTaxInfo?: AdyenCheckoutShopperTaxInfoInput;
		/** The shopper's social security number. */
		socialSecurityNumber?: string;
		/** An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or… */
		splits?: Array<AdyenCheckoutSplitInput>;
		/** Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the… */
		store?: string;
		/** When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types). */
		storePaymentMethod?: boolean;
		/** This field contains additional information on the submerchant, who is onboarded to an acquirer through a payment facilitator or aggregator */
		subMerchants?: Array<AdyenCheckoutSubMerchantInfoInput>;
		/** The [surcharge](https://docs.adyen.com/online-payments/surcharge/) amount to apply to the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes). When you apply surcharge, include the surcharge in the `amount.value` field. Review our [Surcharge compliance… */
		surcharge?: AdyenCheckoutSurchargeInput;
		/** The tax calculated by Adyen for this payment. Contains the token returned by `/calculateTax`. */
		taxCalculation?: AdyenCheckoutTokenizedTaxCalculationInput;
		/** The shopper's telephone number. The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that… */
		telephoneNumber?: string;
		/** Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability. */
		thirdPartyTokenRedundancyInfo?: AdyenCheckoutThirdPartyTokenRedundancyInfoInput;
		/** Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments) or [Classic integration](https://docs.adyen.com/classic-integration) documentation. */
		threeDS2RequestData?: AdyenCheckoutThreeDS2RequestFieldsInput;
		/** Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization. Default: **false**. */
		threeDSAuthenticationOnly?: boolean;
		/** Set to true if the payment should be routed to a trusted MID. */
		trustedShopper?: boolean;
	};
	'payments.refund': {
		/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment that you want to refund. */
		paymentPspReference: string;
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount. */
		amount: AdyenCheckoutAmountInput;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund. */
		capturePspReference?: string;
		/** Enhanced scheme data that may be required for processing the payment. For example, airline information. */
		enhancedSchemeData?: AdyenCheckoutEnhancedSchemeDataInput;
		/** Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment). > This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip. */
		lineItems?: Array<AdyenCheckoutLineItemInput>;
		/** The merchant account that is used to process the payment. */
		merchantAccount: string;
		/** The reason for the refund request. Possible values: * **FRAUD** * **CUSTOMER REQUEST** * **RETURN** * **DUPLICATE** * **OTHER** */
		merchantRefundReason?:
			| 'FRAUD'
			| 'CUSTOMER REQUEST'
			| 'RETURN'
			| 'DUPLICATE'
			| 'OTHER'
			| null;
		/** Your reference for the refund request. Maximum length: 80 characters. */
		reference?: string;
		/** An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or… */
		splits?: Array<AdyenCheckoutSplitInput>;
		/** The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area. Otherwise, you get an error and the refund fails. */
		store?: string;
	};
	'payments.reverse': {
		/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment that you want to reverse. */
		paymentPspReference: string;
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** The merchant account that is used to process the payment. */
		merchantAccount: string;
		/** Your reference for the reversal request. Maximum length: 80 characters. */
		reference?: string;
	};
	'payments.submitDetails': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** Data for 3DS authentication. */
		authenticationData?: AdyenCheckoutDetailsRequestAuthenticationDataInput;
		/** Use this collection to submit the details that were returned as a result of the `/payments` call. */
		details: AdyenCheckoutPaymentCompletionDetailsInput;
		/** Encoded payment data. For [authorizing a payment after using 3D Secure 2 Authentication-only](https://docs.adyen.com/online-payments/3d-secure/other-3ds-flows/authentication-only/#authorise-the-payment-with-adyen): If you received `resultCode`: **AuthenticationNotRequired** in the `/payments`… */
		paymentData?: string;
		/** Change the `authenticationOnly` indicator originally set in the `/payments` request. Only needs to be set if you want to modify the value set previously. */
		threeDSAuthenticationOnly?: boolean;
	};
	'payments.updateAmount': {
		/** The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the payment. */
		paymentPspReference: string;
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The type of adjustment. Possible values: * **cardholderInitiatedTransaction** * **merchantInitiatedTransaction** */
		adjustAuthType?:
			| 'cardholderInitiatedTransaction'
			| 'merchantInitiatedTransaction';
		/** The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message. */
		adjustAuthorisationData?: string;
		/** The updated amount. The `currency` must match the currency used in authorisation. */
		amount: AdyenCheckoutAmountInput;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** The reason for the amount update. Possible values: * **delayedCharge** * **noShow** * **installment** */
		industryUsage?: 'delayedCharge' | 'installment' | 'noShow';
		/** Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment). > This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip. */
		lineItems?: Array<AdyenCheckoutLineItemInput>;
		/** The merchant account that is used to process the payment. */
		merchantAccount: string;
		/** Authentication data from a [merchant plug-in (MPI)](https://en.wikipedia.org/wiki/Merchant_plug-in) like Mastercard SecureCode, Visa Secure, or Cartes Bancaires. Required for cardholder-initiated transaction (CIT) adjustments. */
		mpiData?: AdyenCheckoutThreeDSecureDataInput;
		/** Your reference for the amount update request. Maximum length: 80 characters. */
		reference?: string;
		/** An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments). */
		splits?: Array<AdyenCheckoutSplitInput>;
	};
	'paypal.updateOrder.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The updated final payment amount. This amount is the item total plus the shipping costs of the selected `deliveryMethod`. */
		amount?: AdyenCheckoutAmountInput;
		/** The delivery address for this order. */
		deliveryAddress?: AdyenCheckoutDeliveryAddressInput;
		/** The list of new delivery methods and the cost of each. */
		deliveryMethods?: Array<AdyenCheckoutDeliveryMethodInput>;
		/** The discount amount for this order. */
		discountAmount?: AdyenCheckoutAmountInput;
		/** The `paymentData` from the client side. This value changes every time you make a `/paypal/updateOrder` request. */
		paymentData?: string;
		/** The original `pspReference` from the `/payments` response. */
		pspReference?: string;
		/** The original `sessionId` from the `/sessions` response. */
		sessionId?: string;
		/** The shipping amount for this order. */
		shippingAmount?: AdyenCheckoutAmountInput;
		/** Total tax amount from the order. */
		taxTotal?: AdyenCheckoutTaxTotalInput;
	};
	'sessions.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** Shopper account information for 3D Secure 2. > For 3D Secure 2 transactions, we recommend that you include this object to increase the chances of achieving a frictionless flow. */
		accountInfo?: AdyenCheckoutAccountInfoInput;
		/** If you want a [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification) request to use a non-zero value, assign this value to `additionalAmount` (while the amount must be still set to 0 to trigger BIN or card verification). Required to be in the same… */
		additionalAmount?: AdyenCheckoutAmountInput;
		/** This field contains additional data, which may be required for a particular payment request. The `additionalData` object consists of entries, each of which includes the key and value. */
		additionalData?: { [key: string]: string };
		/** List of payment methods to be presented to the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"allowedPaymentMethods":["ideal","applepay"]` */
		allowedPaymentMethods?: Array<string>;
		/** The amount of the payment. */
		amount: AdyenCheckoutAmountInput;
		/** Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions). */
		applicationInfo?: AdyenCheckoutApplicationInfoInput;
		/** Configuration data for 3DS payments. */
		authenticationData?: AdyenCheckoutAuthenticationDataInput;
		/** The address where to send the invoice. */
		billingAddress?: AdyenCheckoutBillingAddressInput;
		/** List of payment methods to be hidden from the shopper. To refer to payment methods, use their [payment method type](https://docs.adyen.com/payment-methods/payment-method-types). Example: `"blockedPaymentMethods":["ideal","applepay"]` */
		blockedPaymentMethods?: Array<string>;
		/** The delay between the authorisation and scheduled auto-capture, specified in hours. */
		captureDelayHours?: number;
		/** The platform where a payment transaction takes place. This field is optional for filtering out payment methods that are only available on specific platforms. If this value is not set, then we will try to infer it from the `sdkVersion` or `token`. Possible values: * **iOS** * **Android** * **Web** */
		channel?: 'iOS' | 'Android' | 'Web';
		/** Information regarding the company. */
		company?: AdyenCheckoutCompanyInput;
		/** The shopper's two-letter country code. */
		countryCode?: string;
		/** The shopper's date of birth. Format [ISO-8601](https://www.w3.org/TR/NOTE-datetime): YYYY-MM-DD */
		dateOfBirth?: string;
		/** The date and time when the purchased goods should be delivered. [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**. */
		deliverAt?: string;
		/** The address where the purchased goods should be delivered. */
		deliveryAddress?: AdyenCheckoutDeliveryAddressInput;
		/** When true and `shopperReference` is provided, the shopper will be asked if the payment details should be stored for future [one-click payments](https://docs.adyen.com/get-started-with-adyen/payment-glossary/#one-click-payments-definition). */
		enableOneClick?: boolean;
		/** When true and `shopperReference` is provided, the payment details will be tokenized for payouts. */
		enablePayOut?: boolean;
		/** When true and `shopperReference` is provided, the payment details will be stored for [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types) where the shopper is not present, such as subscription or automatic top-up payments. */
		enableRecurring?: boolean;
		/** [Enhanced scheme data](https://docs.adyen.com/payment-methods/cards/enhanced-scheme-data/) that may be required for processing the payment and/or interchange savings can apply. */
		enhancedSchemeData?: AdyenCheckoutEnhancedSchemeDataInput;
		/** The date the session expires in [ISO8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. When not specified, the expiry date is set to 1 hour after session creation. You cannot set the session expiry to more than 24 hours after session creation. */
		expiresAt?: string;
		/** The person or entity funding the money. */
		fundOrigin?: AdyenCheckoutFundOriginInput;
		/** the person or entity receiving the money */
		fundRecipient?: AdyenCheckoutFundRecipientInput;
		/** A set of key-value pairs that specifies the installment options available per payment method. The key must be a payment method name in lowercase. For example, **card** to specify installment options for all cards, or **visa** or **mc**. The value must be an object containing the installment options. */
		installmentOptions?: {
			[key: string]: AdyenCheckoutCheckoutSessionInstallmentOptionInput;
		};
		/** Price and product information about the purchased items, to be included on the invoice sent to the shopper. > This field is required for 3x 4x Oney, Affirm, Afterpay, Clearpay, Klarna, Ratepay, and Riverty. */
		lineItems?: Array<AdyenCheckoutLineItemInput>;
		/** The mandate details to initiate recurring transaction. */
		mandate?: AdyenCheckoutMandateInput;
		/** The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) (MCC) is a four-digit number, which relates to a particular market segment. This code reflects the predominant activity that is conducted by the merchant. */
		mcc?: string;
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** This reference allows linking multiple transactions to each other for reporting purposes (i.e. order auth-rate). The reference should be unique per billing cycle. The same merchant order reference should never be reused after the first authorised attempt. If used, this field should be supplied… */
		merchantOrderReference?: string;
		/** Metadata consists of entries, each of which includes a key and a value. Limits: * Maximum 20 key-value pairs per request. * Maximum 20 characters per key. * Maximum 80 characters per value. */
		metadata?: { [key: string]: string };
		/** Indicates the type of front end integration. Possible values: * **embedded** (default): Drop-in or Components integration * **hosted**: Hosted Checkout integration */
		mode?: 'embedded' | 'hosted';
		/** Authentication data produced by an MPI (Mastercard SecureCode, Visa Secure, or Cartes Bancaires). */
		mpiData?: AdyenCheckoutThreeDSecureDataInput;
		/** Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session. If you set this to **false**, you must… */
		payable?: boolean;
		/** Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model). */
		platformChargebackLogic?: AdyenCheckoutPlatformChargebackLogicInput;
		/** Date after which no further authorisations shall be performed. Only for 3D Secure 2. */
		recurringExpiry?: string;
		/** Minimum number of days between authorisations. Only for 3D Secure 2. */
		recurringFrequency?: string;
		/** Defines a recurring payment type. Required when creating a token to store payment details. Allowed values: * `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule. * `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable… */
		recurringProcessingModel?:
			| 'CardOnFile'
			| 'Subscription'
			| 'UnscheduledCardOnFile';
		/** Specifies the redirect method (GET or POST) when redirecting back from the issuer. */
		redirectFromIssuerMethod?: string;
		/** Specifies the redirect method (GET or POST) when redirecting to the issuer. */
		redirectToIssuerMethod?: string;
		/** The reference to uniquely identify a payment. */
		reference: string;
		/** The URL to return to in case of a redirection. The format depends on the channel. * For web, include the protocol `http://` or `https://`. You can also include your own additional query parameters, for example, shopper ID or order reference number. Example:… */
		returnUrl: string;
		/** Any risk-related settings to apply to the payment. */
		riskData?: AdyenCheckoutRiskDataInput;
		/** Use this if you made a `/paymentMethods` request to get the payment methods for the shopper's checkout session. A unique ID to [connect the shopper to a single checkout session](https://docs.adyen.com/online-payments/checkout-settings#checkout-shopper-conversion-id) that uses multiple API… */
		shopperConversionId?: string;
		/** The shopper's email address. */
		shopperEmail?: string;
		/** The shopper's IP address. We recommend that you provide this data, as it is used in a number of risk checks (for instance, number of payment attempts or location-based checks). > Required for Visa and JCB transactions that require 3D Secure 2 authentication for all web and mobile integrations,… */
		shopperIP?: string;
		/** Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer. For the web service API, Adyen assumes Ecommerce shopper interaction by default. This field has the following possible values: * `Ecommerce` - Online transactions… */
		shopperInteraction?: 'Ecommerce' | 'ContAuth' | 'Moto' | 'POS';
		/** The language for the payment. The value combines the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) country code. For example, **nl-NL**. When using… */
		shopperLocale?: string;
		/** The shopper's full name. This object is required for some payment methods such as AfterPay, Klarna, or if you're enrolled in the PayPal Seller Protection program. */
		shopperName?: AdyenCheckoutShopperNameInput;
		/** Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. > Your reference must not include personally identifiable information (PII) such as name or email address. */
		shopperReference?: string;
		/** The text to be shown on the shopper's bank statement. We recommend sending a maximum of 22 characters, otherwise banks might truncate the string. Allowed characters: **a-z**, **A-Z**, **0-9**, spaces, and special characters **. , ' _ - ? + * /**. */
		shopperStatement?: string;
		/** Set to true to show the payment amount per installment. */
		showInstallmentAmount?: boolean;
		/** Set to **true** to show a button that lets the shopper remove a stored payment method. */
		showRemovePaymentMethodButton?: boolean;
		/** The shopper's social security number. */
		socialSecurityNumber?: string;
		/** Boolean value indicating whether the card payment method should be split into separate debit and credit options. */
		splitCardFundingSources?: boolean;
		/** An array of objects specifying how to split a payment when using [Adyen for Platforms](https://docs.adyen.com/platforms/process-payments#providing-split-information), [Classic Platforms integration](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information), or… */
		splits?: Array<AdyenCheckoutSplitInput>;
		/** Required for Adyen for Platforms integrations if you are a platform model. This is your [reference](https://docs.adyen.com/api-explorer/Management/3/post/merchants/(merchantId)/stores#request-reference) (on [balance platform](https://docs.adyen.com/platforms)) or the… */
		store?: string;
		/** Specifies how payment methods should be filtered based on the 'store' parameter: - 'exclusive': Only payment methods belonging to the specified 'store' are returned. - 'inclusive': Payment methods from the 'store' and those not associated with any other store are returned. */
		storeFiltrationMode?: 'exclusive' | 'inclusive' | 'skipFilter';
		/** When true and `shopperReference` is provided, the payment details will be stored for future [recurring payments](https://docs.adyen.com/online-payments/tokenization/#recurring-payment-types). */
		storePaymentMethod?: boolean;
		/** Indicates if the details of the payment method will be stored for the shopper. Possible values: * **disabled** – No details will be stored (default). * **askForConsent** – If the `shopperReference` is provided, the Drop-in/Component shows a checkbox where the shopper can select to store their… */
		storePaymentMethodMode?: 'askForConsent' | 'disabled' | 'enabled';
		/** The shopper's telephone number. The phone number must include a plus sign (+) and a country code (1-3 digits), followed by the number (4-15 digits). If the value you provide does not follow the guidelines, we do not submit it for authentication. > Required for Visa and JCB transactions that… */
		telephoneNumber?: string;
		/** Sets a custom theme for [Hosted Checkout](https://docs.adyen.com/online-payments/build-your-integration/?platform=Web&integration=Hosted+Checkout). The value can be any of the **Theme ID** values from your Customer Area. */
		themeId?: string;
		/** Configuration for creating redundant payment tokens with third-party token vaults using the Adyen Forward API. This feature requires Forward API webhook integration and pre-configured templates in your Adyen account. Contact your Adyen account manager for setup and availability. */
		thirdPartyTokenRedundancyInfo?: AdyenCheckoutThirdPartyTokenRedundancyInfoInput;
		/** Request fields for 3D Secure 2. To check if any of the following fields are required for your integration, refer to [Online payments](https://docs.adyen.com/online-payments). */
		threeDS2RequestData?: AdyenCheckoutCheckoutSessionThreeDS2RequestDataInput;
		/** Required to trigger the [authentication-only flow](https://docs.adyen.com/online-payments/3d-secure/authentication-only/). If set to **true**, you will only perform the 3D Secure 2 authentication, and will not proceed to the payment authorization. Default: **false**. */
		threeDSAuthenticationOnly?: boolean;
		/** Set to true if the payment should be routed to a trusted MID. */
		trustedShopper?: boolean;
	};
	'sessions.get': {
		/** A unique identifier of the session. */
		sessionId: string;
		/** The `sessionResult` value from the Drop-in or Component. */
		sessionResult: string;
	};
	'sessions.update': {
		sessionId: string;
		/** The amount to update for the payment session. */
		amount: AdyenCheckoutSessionAmountUpdateInput;
		/** Indicates if the session is payable. If the payment amount is final, set this to **true** to indicate that the session is payable, so that the shopper can proceed to submit the payment. When you set this to **true**, you can no longer update the session. If you set this to **false**, you must… */
		payable?: boolean;
		/** The encoded payment session data from the `beforeSubmit` callback from [Drop-in](https://docs.adyen.com/online-payments/build-your-integration/sessions-flow?platform=Web&integration=Drop-in#update-the-session-amount) or [the… */
		sessionData: string;
	};
	'storedPaymentMethods.create': {
		/** A unique identifier for the message with a maximum of 64 characters (we recommend a UUID). */
		idempotencyKey?: string;
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** Configuration for Oracle Payment Interface (OPI) integrations. */
		opi?: AdyenCheckoutOpiRequestInput;
		/** Contains the information required to store a payment method. */
		paymentMethod: AdyenCheckoutPaymentMethodToStoreInput;
		/** Defines a recurring payment type. Required when creating a token to store payment details. Allowed values: * `Subscription` – A transaction for a fixed or variable amount, which follows a fixed schedule. * `CardOnFile` – With a card-on-file (CoF) transaction, card details are stored to enable… */
		recurringProcessingModel:
			| 'CardOnFile'
			| 'Subscription'
			| 'UnscheduledCardOnFile';
		/** The shopper's email address. We recommend that you provide this data, as it is used in velocity fraud checks. */
		shopperEmail?: string;
		/** The IP address of a shopper. */
		shopperIP?: string;
		/** A unique identifier for the shopper (for example, user ID or account ID). */
		shopperReference: string;
	};
	'storedPaymentMethods.delete': {
		/** The unique identifier of the token. */
		storedPaymentMethodId: string;
		/** Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters. > Your reference must not include personally identifiable information (PII), for example name or email address. */
		shopperReference: string;
		/** Your merchant account. */
		merchantAccount: string;
	};
	'storedPaymentMethods.list': {
		/** Your reference to uniquely identify this shopper, for example user ID or account ID. Minimum length: 3 characters. > Your reference must not include personally identifiable information (PII), for example name or email address. */
		shopperReference?: string;
		/** Your merchant account. */
		merchantAccount?: string;
	};
	'stores.create': {
		/** The address of the store. */
		address: AdyenManagementStoreLocationInput;
		/** The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with. If not specified, the business line of the merchant account is used. Required when there are multiple business lines under… */
		businessLineIds?: Array<string>;
		/** Your description of the store. */
		description: string;
		/** The unique identifier of the store, used by certain payment methods and tax authorities. Required for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators. Optional for SIRET in France, up to 14 digits. Optional for Zip in Australia, up to… */
		externalReferenceId?: string;
		/** Localized information about the store. */
		localizedInformation?: AdyenManagementLocalizedInformationInput;
		/** The unique identifier of the merchant account that the store belongs to. */
		merchantId: string;
		/** The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**. You can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start… */
		phoneNumber: string;
		/** Your reference to recognize the store by. Also known as the store code. Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_). If you do not provide a reference in your POST request, it is populated with the Adyen-generated… */
		reference?: string;
		/** The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt. Maximum length: 22 characters; can't be all numbers. */
		shopperStatement: string;
		/** Rules for Adyen for Platforms merchants to split the transaction amount and fees. */
		splitConfiguration?: AdyenManagementStoreSplitConfigurationInput;
		/** The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals. */
		subMerchantData?: AdyenManagementSubMerchantDataInput;
	};
	'stores.get': {
		/** The unique identifier of the store. */
		storeId: string;
	};
	'stores.list': {
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 10 items on a page. */
		pageSize?: number;
		/** The reference of the store. */
		reference?: string;
		/** The unique identifier of the merchant account. */
		merchantId?: string;
	};
	'stores.terminalLogos.get': {
		/** The unique identifier of the store. */
		storeId: string;
		/** The terminal model. Possible values: E355, VX675WIFIBT, VX680, VX690, VX700, VX820, M400, MX925, P400Plus, UX300, UX410, V200cPlus, V240mPlus, V400cPlus, V400m, e280, e285, e285p, S1E, S1EL, S1F2, S1L, S1U, S7T. */
		model: string;
	};
	'stores.terminalLogos.update': {
		/** The unique identifier of the store. */
		storeId: string;
		/** The terminal model. Possible values: E355, VX675WIFIBT, VX680, VX690, VX700, VX820, M400, MX925, P400Plus, UX300, UX410, V200cPlus, V240mPlus, V400cPlus, V400m, e280, e285, e285p, S1E, S1EL, S1F2, S1L, S1U, S7T. */
		model: string;
		/** The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal. */
		data?: string;
	};
	'stores.terminalSettings.get': {
		/** The unique identifier of the store. */
		storeId: string;
	};
	'stores.terminalSettings.update': {
		/** The unique identifier of the store. */
		storeId: string;
		/** Settings to define the header of the shopper receipt. */
		cardholderReceipt?: AdyenManagementCardholderReceiptInput | null;
		/** Settings for terminal connectivity features. */
		connectivity?: AdyenManagementConnectivityInput | null;
		/** Settings for Dynamic Currency Conversion (DCC). */
		dcc?: AdyenManagementDccInput | null;
		/** Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip. */
		gratuities?: Array<AdyenManagementGratuityInput> | null;
		/** Settings for terminal hardware features. */
		hardware?: AdyenManagementHardwareInput | null;
		/** Settings for the home screen. */
		homeScreen?: AdyenManagementHomeScreenSettingsInput | null;
		/** Settings for kiosk mode. */
		kioskMode?: AdyenManagementKioskModeSettingsInput | null;
		/** Settings for localization. */
		localization?: AdyenManagementLocalizationInput | null;
		/** Settings for Mail Order/Telephone Order transactions. */
		moto?: AdyenManagementMotoInput | null;
		/** Settings for a Terminal API integration. */
		nexo?: AdyenManagementNexoInput | null;
		/** Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features. */
		offlineProcessing?: AdyenManagementOfflineProcessingInput | null;
		/** Settings for an Oracle Payment Interface (OPI) integration. */
		opi?: AdyenManagementOpiInput | null;
		/** Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features. */
		passcodes?: AdyenManagementPasscodesInput | null;
		/** Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features. */
		payAtTable?: AdyenManagementPayAtTableInput | null;
		/** Settings for payment features. */
		payment?: AdyenManagementPaymentInput | null;
		/** Generic receipt settings. */
		receiptOptions?: AdyenManagementReceiptOptionsInput | null;
		/** Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for. */
		receiptPrinting?: AdyenManagementReceiptPrintingInput | null;
		/** Settings for refunds. */
		refunds?: AdyenManagementRefundsInput | null;
		/** Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment. */
		showCalculatedPercentageTippingAmount?: boolean | null;
		/** Settings to skip signature, sign on display, or sign on receipt. */
		signature?: AdyenManagementSignatureInput | null;
		/** Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**. */
		skipTipConfirmationOnTerminal?: boolean | null;
		/** Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features. */
		standalone?: AdyenManagementStandaloneInput | null;
		/** Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure. */
		storeAndForward?: AdyenManagementStoreAndForwardInput | null;
		/** Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features. */
		surcharge?: AdyenManagementSurchargeInput | null;
		/** Settings for Tap to Pay. */
		tapToPay?: AdyenManagementTapToPayInput | null;
		/** Settings to define the behaviour of the payment terminal. */
		terminalInstructions?: AdyenManagementTerminalInstructionsInput | null;
		/** Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out). */
		timeouts?: AdyenManagementTimeoutsInput | null;
		/** Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks. */
		wifiProfiles?: AdyenManagementWifiProfilesInput | null;
	};
	'stores.terminalThemesApply.create': {
		/** The unique identifier of the store. */
		storeId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
	};
	'stores.terminalThemesUnapply.create': {
		/** The unique identifier of the store. */
		storeId: string;
	};
	'stores.update': {
		/** The unique identifier of the store. */
		storeId: string;
		/** The address of the store. It is not possible to update the country of the store. */
		address?: AdyenManagementUpdatableAddressInput;
		/** The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with. */
		businessLineIds?: Array<string>;
		/** The description of the store. */
		description?: string;
		/** The unique identifier of the store, used by certain payment methods and tax authorities. Required for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators. Optional for SIRET in France, up to 14 digits. Optional for Zip in Australia, up to… */
		externalReferenceId?: string;
		/** The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**. You can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start… */
		phoneNumber?: string;
		/** Rules for Adyen for Platforms merchants to split the transaction amount and fees. */
		splitConfiguration?: AdyenManagementStoreSplitConfigurationInput;
		/** The status of the store. Possible values are: - **active**: This value is assigned automatically when a store is created. - **inactive**: The maximum [transaction limits and number of Store-and-Forward… */
		status?: 'active' | 'closed' | 'inactive';
		/** The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals. */
		subMerchantData?: AdyenManagementSubMerchantDataInput;
	};
	'terminals.list': {
		/** Returns terminals with an ID that contains the specified string. If present, other query parameters are ignored. */
		searchQuery?: string;
		/** Returns one or more terminals associated with the one-time passwords specified in the request. If this query parameter is used, other query parameters are ignored. */
		otpQuery?: string;
		/** Returns terminals located in the countries specified by their [two-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). */
		countries?: string;
		/** Returns terminals that belong to the merchant accounts specified by their unique merchant account ID. */
		merchantIds?: string;
		/** Returns terminals that are assigned to the [stores](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores) specified by their unique store ID. */
		storeIds?: string;
		/** Returns terminals of the [models](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/companies/{companyId}/terminalModels) specified in the format *brand.model*. */
		brandModels?: string;
		/** The number of the page to fetch. */
		pageNumber?: number;
		/** The number of items to have on a page, maximum 100. The default is 20 items on a page. */
		pageSize?: number;
	};
	'terminals.reassign.create': {
		/** The unique identifier of the payment terminal. */
		terminalId: string;
		/** The unique identifier of the company account to which the terminal is reassigned. */
		companyId?: string;
		/** Must be specified when reassigning terminals to a merchant account: - If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions. - If set to **false**, reassigns terminals directly to the merchant account and the terminals can… */
		inventory?: boolean;
		/** The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field. */
		merchantId?: string;
		/** The unique identifier of the store to which the terminal is reassigned. */
		storeId?: string;
	};
	'terminals.scheduleActions.create': {
		/** Information about the action to take. */
		actionDetails?:
			| AdyenManagementForceRebootDetailsInput
			| AdyenManagementInstallAndroidAppDetailsInput
			| AdyenManagementInstallAndroidCertificateDetailsInput
			| AdyenManagementReleaseUpdateDetailsInput
			| AdyenManagementUninstallAndroidAppDetailsInput
			| AdyenManagementUninstallAndroidCertificateDetailsInput;
		/** The date and time when the action should happen. Format: [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339), but without the **Z** before the time offset. For example, **2021-11-15T12:16:21+0100** The action is sent with the first [maintenance… */
		scheduledAt?: string;
		/** The unique ID of the [store](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/stores). If present, all terminals in the `terminalIds` list must be assigned to this store. */
		storeId?: string;
		/** A list of unique IDs of the terminals to apply the action to. You can extract the IDs from the [GET `/terminals`](https://docs.adyen.com/api-explorer/#/ManagementService/latest/get/terminals) response. Maximum length: 100 IDs. */
		terminalIds?: Array<string>;
	};
	'terminals.terminalLogos.get': {
		/** The unique identifier of the payment terminal. */
		terminalId: string;
	};
	'terminals.terminalLogos.update': {
		/** The unique identifier of the payment terminal. */
		terminalId: string;
		/** The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal. */
		data?: string;
	};
	'terminals.terminalSettings.get': {
		/** The unique identifier of the payment terminal. */
		terminalId: string;
	};
	'terminals.terminalSettings.update': {
		/** The unique identifier of the payment terminal. */
		terminalId: string;
		/** Settings to define the header of the shopper receipt. */
		cardholderReceipt?: AdyenManagementCardholderReceiptInput | null;
		/** Settings for terminal connectivity features. */
		connectivity?: AdyenManagementConnectivityInput | null;
		/** Settings for Dynamic Currency Conversion (DCC). */
		dcc?: AdyenManagementDccInput | null;
		/** Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip. */
		gratuities?: Array<AdyenManagementGratuityInput> | null;
		/** Settings for terminal hardware features. */
		hardware?: AdyenManagementHardwareInput | null;
		/** Settings for the home screen. */
		homeScreen?: AdyenManagementHomeScreenSettingsInput | null;
		/** Settings for kiosk mode. */
		kioskMode?: AdyenManagementKioskModeSettingsInput | null;
		/** Settings for localization. */
		localization?: AdyenManagementLocalizationInput | null;
		/** Settings for Mail Order/Telephone Order transactions. */
		moto?: AdyenManagementMotoInput | null;
		/** Settings for a Terminal API integration. */
		nexo?: AdyenManagementNexoInput | null;
		/** Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features. */
		offlineProcessing?: AdyenManagementOfflineProcessingInput | null;
		/** Settings for an Oracle Payment Interface (OPI) integration. */
		opi?: AdyenManagementOpiInput | null;
		/** Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features. */
		passcodes?: AdyenManagementPasscodesInput | null;
		/** Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features. */
		payAtTable?: AdyenManagementPayAtTableInput | null;
		/** Settings for payment features. */
		payment?: AdyenManagementPaymentInput | null;
		/** Generic receipt settings. */
		receiptOptions?: AdyenManagementReceiptOptionsInput | null;
		/** Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for. */
		receiptPrinting?: AdyenManagementReceiptPrintingInput | null;
		/** Settings for refunds. */
		refunds?: AdyenManagementRefundsInput | null;
		/** Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment. */
		showCalculatedPercentageTippingAmount?: boolean | null;
		/** Settings to skip signature, sign on display, or sign on receipt. */
		signature?: AdyenManagementSignatureInput | null;
		/** Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**. */
		skipTipConfirmationOnTerminal?: boolean | null;
		/** Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features. */
		standalone?: AdyenManagementStandaloneInput | null;
		/** Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure. */
		storeAndForward?: AdyenManagementStoreAndForwardInput | null;
		/** Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features. */
		surcharge?: AdyenManagementSurchargeInput | null;
		/** Settings for Tap to Pay. */
		tapToPay?: AdyenManagementTapToPayInput | null;
		/** Settings to define the behaviour of the payment terminal. */
		terminalInstructions?: AdyenManagementTerminalInstructionsInput | null;
		/** Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out). */
		timeouts?: AdyenManagementTimeoutsInput | null;
		/** Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks. */
		wifiProfiles?: AdyenManagementWifiProfilesInput | null;
	};
	'terminals.terminalThemesApply.create': {
		/** The unique identifier of the terminal. */
		terminalId: string;
		/** The unique identifier of the terminal theme. */
		id: string;
	};
	'terminals.terminalThemesUnapply.create': {
		/** The unique identifier of the terminal. */
		terminalId: string;
	};
	'validateShopperId.create': {
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** paymentMethod */
		paymentMethod: AdyenCheckoutShopperIdPaymentMethodInput;
		shopperEmail?: string;
		shopperIP?: string;
		shopperReference?: string;
	};
	'verifyShopperTaxIdentification.create': {
		/** The merchant account identifier, with which you want to process the transaction. */
		merchantAccount: string;
		/** Your reference to uniquely identify this shopper, for example user ID or account ID. The value is case-sensitive and must be at least three characters. Use the same `shopperReference` in `/payments`. > Your reference must not include personally identifiable information (PII), for example name or… */
		shopperReference: string;
		/** The shopper's tax identification to verify. */
		shopperTaxIdentification: AdyenCheckoutShopperTaxIdentificationInput;
	};
};

export type AdyenOperationOutputs = {
	'account.get': AdyenManagementMeApiCredential;
	'applePay.sessions.create': AdyenCheckoutApplePaySessionResponse;
	'calculateTax.create': AdyenCheckoutCalculateTaxResponse;
	'cardDetails.create': AdyenCheckoutCardDetailsResponse;
	'companies.androidApps.create': AdyenManagementUploadAndroidAppResponse;
	'companies.androidApps.get': AdyenManagementAndroidApp;
	'companies.androidApps.list': AdyenManagementAndroidAppsResponse;
	'companies.androidApps.update': AdyenManagementReprocessAndroidAppResponse;
	'companies.androidCertificates.create': AdyenManagementUploadAndroidCertificateResponse;
	'companies.androidCertificates.list': AdyenManagementAndroidCertificatesResponse;
	'companies.apiCredentials.create': AdyenManagementCreateCompanyApiCredentialResponse;
	'companies.apiCredentials.generateApiKey': AdyenManagementGenerateApiKeyResponse;
	'companies.apiCredentials.get': AdyenManagementCompanyApiCredential;
	'companies.apiCredentials.list': AdyenManagementListCompanyApiCredentialsResponse;
	'companies.apiCredentials.update': AdyenManagementCompanyApiCredential;
	'companies.apiCredentialsAllowedOrigins.create': AdyenManagementAllowedOrigin;
	'companies.apiCredentialsAllowedOrigins.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'companies.apiCredentialsAllowedOrigins.get': AdyenManagementAllowedOrigin;
	'companies.apiCredentialsAllowedOrigins.list': AdyenManagementAllowedOriginsResponse;
	'companies.apiCredentialsGenerateClientKey.create': AdyenManagementGenerateClientKeyResponse;
	'companies.billingEntities.list': AdyenManagementBillingEntitiesResponse;
	'companies.campaignManagement.create': AdyenManagementDonationCampaign;
	'companies.campaignManagement.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'companies.campaignManagement.update': AdyenManagementDonationCampaign;
	'companies.campaignManagementAccountHolders.get': AdyenManagementListDonationCampaignsResponse;
	'companies.campaignManagementStatus.create': AdyenManagementDonationCampaign;
	'companies.clientCertificates.create': AdyenManagementClientCertificateWithChain;
	'companies.clientCertificates.list': AdyenManagementCertificateSearchResponse;
	'companies.get': AdyenManagementCompany;
	'companies.list': AdyenManagementListCompanyResponse;
	'companies.merchants.list': AdyenManagementListMerchantResponse;
	'companies.nonprofits.create': AdyenManagementListNonprofitsResponse;
	'companies.shippingLocations.create': AdyenManagementShippingLocation;
	'companies.shippingLocations.list': AdyenManagementShippingLocationsResponse;
	'companies.terminalActions.get': AdyenManagementExternalTerminalAction;
	'companies.terminalActions.list': AdyenManagementListExternalTerminalActionsResponse;
	'companies.terminalLogos.get': AdyenManagementLogo;
	'companies.terminalLogos.update': AdyenManagementLogo;
	'companies.terminalModels.list': AdyenManagementTerminalModelsResponse;
	'companies.terminalOrders.create': AdyenManagementTerminalOrder;
	'companies.terminalOrders.get': AdyenManagementTerminalOrder;
	'companies.terminalOrders.list': AdyenManagementTerminalOrdersResponse;
	'companies.terminalOrders.update': AdyenManagementTerminalOrder;
	'companies.terminalOrdersCancel.create': AdyenManagementTerminalOrder;
	'companies.terminalProducts.list': AdyenManagementTerminalProductsResponse;
	'companies.terminalSettings.get': AdyenManagementTerminalSettings;
	'companies.terminalSettings.update': AdyenManagementTerminalSettings;
	'companies.terminalThemes.create': AdyenManagementCreateThemeResponse;
	'companies.terminalThemes.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'companies.terminalThemes.get': AdyenManagementThemeWithAssetDetails;
	'companies.terminalThemes.list': AdyenManagementListThemesResponse;
	'companies.terminalThemes.update': AdyenManagementUpdateThemeResponse;
	'companies.terminalThemesApply.create': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'companies.terminalThemesAssets.create': AdyenManagementThemeAsset;
	'companies.terminalThemesAssets.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'companies.terminalThemesAssetsReplace.create': AdyenManagementThemeAsset;
	'companies.terminalThemesUnapply.create': AdyenJsonValue;
	'companies.users.create': AdyenManagementCreateCompanyUserResponse;
	'companies.users.get': AdyenManagementCompanyUser;
	'companies.users.list': AdyenManagementListCompanyUsersResponse;
	'companies.users.update': AdyenManagementCompanyUser;
	'companies.webhooks.create': AdyenManagementWebhook;
	'companies.webhooks.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'companies.webhooks.generateHmac': AdyenManagementGenerateHmacKeyResponse;
	'companies.webhooks.get': AdyenManagementWebhook;
	'companies.webhooks.list': AdyenManagementListWebhooksResponse;
	'companies.webhooks.test': AdyenManagementTestWebhookResponse;
	'companies.webhooks.update': AdyenManagementWebhook;
	'donationCampaigns.create': AdyenCheckoutDonationCampaignsResponse;
	'donations.create': AdyenCheckoutDonationPaymentResponse;
	'forward.create': AdyenCheckoutCheckoutForwardResponse;
	'me.allowedOrigins.create': AdyenManagementAllowedOrigin;
	'me.allowedOrigins.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'me.allowedOrigins.get': AdyenManagementAllowedOrigin;
	'me.allowedOrigins.list': AdyenManagementAllowedOriginsResponse;
	'me.generateClientKey.create': AdyenManagementGenerateClientKeyResponse;
	'merchants.activate':
		| AdyenManagementRequestActivationResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentials.create':
		| AdyenManagementCreateApiCredentialResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentials.generateApiKey':
		| AdyenManagementGenerateApiKeyResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentials.get':
		| AdyenManagementApiCredential
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentials.list':
		| AdyenManagementListMerchantApiCredentialsResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentials.update':
		| AdyenManagementApiCredential
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentialsAllowedOrigins.create':
		| AdyenManagementAllowedOrigin
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentialsAllowedOrigins.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'merchants.apiCredentialsAllowedOrigins.get':
		| AdyenManagementAllowedOrigin
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentialsAllowedOrigins.list':
		| AdyenManagementAllowedOriginsResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.apiCredentialsGenerateClientKey.create':
		| AdyenManagementGenerateClientKeyResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.billingEntities.list':
		| AdyenManagementBillingEntitiesResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.create':
		| AdyenManagementCreateMerchantResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.get':
		| AdyenManagementMerchant
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.list':
		| AdyenManagementListMerchantResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.paymentMethodSettings.create':
		| AdyenManagementPaymentMethod
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.paymentMethodSettings.get':
		| AdyenManagementPaymentMethod
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.paymentMethodSettings.list':
		| AdyenManagementPaymentMethodResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.paymentMethodSettings.update':
		| AdyenManagementPaymentMethod
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.paymentMethodSettingsAddApplePayDomains.create': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'merchants.paymentMethodSettingsGetApplePayDomains.get':
		| AdyenManagementApplePayResponseInfo
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.payoutSettings.create':
		| AdyenManagementPayoutSettings
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.payoutSettings.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'merchants.payoutSettings.get':
		| AdyenManagementPayoutSettings
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.payoutSettings.list':
		| AdyenManagementPayoutSettingsResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.payoutSettings.update':
		| AdyenManagementPayoutSettings
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.shippingLocations.create':
		| AdyenManagementShippingLocation
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.shippingLocations.list':
		| AdyenManagementShippingLocationsResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurations.addRule':
		| AdyenManagementSplitConfiguration
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurations.create':
		| AdyenManagementSplitConfiguration
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurations.delete':
		| AdyenManagementSplitConfiguration
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurations.get':
		| AdyenManagementSplitConfiguration
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurations.list':
		| AdyenManagementSplitConfigurationList
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurations.update':
		| AdyenManagementSplitConfiguration
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurationsRules.delete':
		| AdyenManagementSplitConfiguration
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurationsRules.update':
		| AdyenManagementSplitConfiguration
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.splitConfigurationsRulesSplitLogic.update':
		| AdyenManagementSplitConfiguration
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.stores.create':
		| AdyenManagementStore
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.stores.get':
		| AdyenManagementStore
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.stores.list':
		| AdyenManagementListStoresResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.stores.update':
		| AdyenManagementStore
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.storesTerminalLogos.get':
		| AdyenManagementLogo
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.storesTerminalLogos.update':
		| AdyenManagementLogo
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.storesTerminalSettings.get':
		| AdyenManagementTerminalSettings
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.storesTerminalSettings.update':
		| AdyenManagementTerminalSettings
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalLogos.get':
		| AdyenManagementLogo
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalLogos.update':
		| AdyenManagementLogo
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalModels.list':
		| AdyenManagementTerminalModelsResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalOrders.create':
		| AdyenManagementTerminalOrder
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalOrders.get':
		| AdyenManagementTerminalOrder
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalOrders.list':
		| AdyenManagementTerminalOrdersResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalOrders.update':
		| AdyenManagementTerminalOrder
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalOrdersCancel.create':
		| AdyenManagementTerminalOrder
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalProducts.list':
		| AdyenManagementTerminalProductsResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalSettings.get':
		| AdyenManagementTerminalSettings
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalSettings.update':
		| AdyenManagementTerminalSettings
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.terminalThemes.create': AdyenManagementCreateThemeResponse;
	'merchants.terminalThemes.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'merchants.terminalThemes.get': AdyenManagementThemeWithAssetDetails;
	'merchants.terminalThemes.list': AdyenManagementListThemesResponse;
	'merchants.terminalThemes.update': AdyenManagementUpdateThemeResponse;
	'merchants.terminalThemesApply.create': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'merchants.terminalThemesAssets.create': AdyenManagementThemeAsset;
	'merchants.terminalThemesAssets.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'merchants.terminalThemesAssetsReplace.create': AdyenManagementThemeAsset;
	'merchants.terminalThemesUnapply.create': AdyenJsonValue;
	'merchants.users.create':
		| AdyenManagementCreateUserResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.users.get':
		| AdyenManagementUser
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.users.list':
		| AdyenManagementListMerchantUsersResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.users.update':
		| AdyenManagementUser
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.webhooks.create':
		| AdyenManagementWebhook
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.webhooks.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'merchants.webhooks.generateHmac':
		| AdyenManagementGenerateHmacKeyResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.webhooks.get':
		| AdyenManagementWebhook
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.webhooks.list':
		| AdyenManagementListWebhooksResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.webhooks.test':
		| AdyenManagementTestWebhookResponse
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'merchants.webhooks.update':
		| AdyenManagementWebhook
		| {
				/** Adyen accepted the call; it answered with no body. */ success: true;
		  };
	'orders.cancel.create': AdyenCheckoutCancelOrderResponse;
	'orders.create': AdyenCheckoutCreateOrderResponse;
	'paymentLinks.create': AdyenCheckoutPaymentLinkResponse;
	'paymentLinks.get': AdyenCheckoutPaymentLinkResponse;
	'paymentLinks.update': AdyenCheckoutPaymentLinkResponse;
	'paymentMethods.balance.create': AdyenCheckoutBalanceCheckResponse;
	'paymentMethods.list': AdyenCheckoutPaymentMethodsResponse;
	'payments.cancel': AdyenCheckoutPaymentCancelResponse;
	'payments.cancelByReference': AdyenCheckoutStandalonePaymentCancelResponse;
	'payments.capture': AdyenCheckoutPaymentCaptureResponse;
	'payments.create': AdyenCheckoutPaymentResponse;
	'payments.refund': AdyenCheckoutPaymentRefundResponse;
	'payments.reverse': AdyenCheckoutPaymentReversalResponse;
	'payments.submitDetails': AdyenCheckoutPaymentDetailsResponse;
	'payments.updateAmount': AdyenCheckoutPaymentAmountUpdateResponse;
	'paypal.updateOrder.create': AdyenCheckoutPaypalUpdateOrderResponse;
	'sessions.create': AdyenCheckoutCreateCheckoutSessionResponse;
	'sessions.get': AdyenCheckoutSessionResultResponse;
	'sessions.update': AdyenCheckoutCheckoutSessionPatchSessionResponse;
	'storedPaymentMethods.create': AdyenCheckoutStoredPaymentMethodResource;
	'storedPaymentMethods.delete': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'storedPaymentMethods.list': AdyenCheckoutListStoredPaymentMethodsResponse;
	'stores.create': AdyenManagementStore;
	'stores.get': AdyenManagementStore;
	'stores.list': AdyenManagementListStoresResponse;
	'stores.terminalLogos.get': AdyenManagementLogo;
	'stores.terminalLogos.update': AdyenManagementLogo;
	'stores.terminalSettings.get': AdyenManagementTerminalSettings;
	'stores.terminalSettings.update': AdyenManagementTerminalSettings;
	'stores.terminalThemesApply.create': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'stores.terminalThemesUnapply.create': AdyenJsonValue;
	'stores.update': AdyenManagementStore;
	'terminals.list': AdyenManagementListTerminalsResponse;
	'terminals.reassign.create': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'terminals.scheduleActions.create': AdyenManagementScheduleTerminalActionsResponse;
	'terminals.terminalLogos.get': AdyenManagementLogo;
	'terminals.terminalLogos.update': AdyenManagementLogo;
	'terminals.terminalSettings.get': AdyenManagementTerminalSettings;
	'terminals.terminalSettings.update': AdyenManagementTerminalSettings;
	'terminals.terminalThemesApply.create': {
		/** Adyen accepted the call; it answered with no body. */
		success: true;
	};
	'terminals.terminalThemesUnapply.create': AdyenJsonValue;
	'validateShopperId.create': AdyenCheckoutValidateShopperIdResponse;
	'verifyShopperTaxIdentification.create': AdyenCheckoutVerifyShopperTaxIdentificationResponse;
};
