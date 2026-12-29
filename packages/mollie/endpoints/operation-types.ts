// Generated from Mollie's OpenAPI spec (https://github.com/mollie/openapi (specs.yaml, OpenAPI 3.1, commit b57df551 of 2026-12-09; 145 of 153 routes),
// fetched 2026-12-10); mollie-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type MollieJsonValue =
	| null
	| boolean
	| number
	| string
	| MollieJsonValue[]
	| { [key: string]: MollieJsonValue | undefined };

export const MOLLIE_OPERATION_IDS = [
	'balanceTransfers.create',
	'balanceTransfers.get',
	'balanceTransfers.list',
	'balances.get',
	'balances.getPrimary',
	'balances.getReport',
	'balances.list',
	'balances.listTransactions',
	'businessAccounts.verifyPayee',
	'capabilities.list',
	'captures.create',
	'captures.get',
	'captures.list',
	'chargebacks.get',
	'chargebacks.list',
	'chargebacks.listAll',
	'checkoutSessions.create',
	'checkoutSessions.get',
	'clientLinks.create',
	'clients.get',
	'clients.getBillingConfiguration',
	'clients.list',
	'clients.updateBillingConfiguration',
	'customers.create',
	'customers.createPayment',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.listPayments',
	'customers.update',
	'disputes.createDefense',
	'disputes.createResolution',
	'disputes.get',
	'disputes.getDefense',
	'disputes.list',
	'disputes.listDefenses',
	'disputes.listForPayment',
	'draftTransfers.cancel',
	'draftTransfers.create',
	'draftTransfers.get',
	'draftTransfers.list',
	'files.get',
	'files.list',
	'files.upload',
	'invoiceTemplates.create',
	'invoiceTemplates.delete',
	'invoiceTemplates.get',
	'invoiceTemplates.list',
	'invoiceTemplates.update',
	'invoices.get',
	'invoices.list',
	'mandates.create',
	'mandates.get',
	'mandates.list',
	'mandates.revoke',
	'methods.disable',
	'methods.disableIssuer',
	'methods.enable',
	'methods.enableIssuer',
	'methods.get',
	'methods.list',
	'methods.listAll',
	'onboarding.getStatus',
	'onboarding.submit',
	'organizations.get',
	'organizations.getCurrent',
	'organizations.getPartnerStatus',
	'paymentLinks.create',
	'paymentLinks.delete',
	'paymentLinks.get',
	'paymentLinks.list',
	'paymentLinks.listPayments',
	'paymentLinks.update',
	'payments.cancel',
	'payments.create',
	'payments.get',
	'payments.list',
	'payments.releaseAuthorization',
	'payments.update',
	'payouts.cancel',
	'payouts.create',
	'payouts.get',
	'payouts.list',
	'permissions.get',
	'permissions.list',
	'profiles.create',
	'profiles.delete',
	'profiles.get',
	'profiles.getCurrent',
	'profiles.list',
	'profiles.update',
	'refunds.cancel',
	'refunds.create',
	'refunds.get',
	'refunds.list',
	'refunds.listAll',
	'reports.create',
	'reports.get',
	'routes.create',
	'routes.get',
	'routes.list',
	'salesInvoices.create',
	'salesInvoices.delete',
	'salesInvoices.get',
	'salesInvoices.list',
	'salesInvoices.update',
	'settlements.get',
	'settlements.getNext',
	'settlements.getOpen',
	'settlements.list',
	'settlements.listCaptures',
	'settlements.listChargebacks',
	'settlements.listPayments',
	'settlements.listRefunds',
	'subscriptions.cancel',
	'subscriptions.create',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.listAll',
	'subscriptions.listPayments',
	'subscriptions.update',
	'taxSchemes.create',
	'taxSchemes.delete',
	'taxSchemes.get',
	'taxSchemes.list',
	'taxSchemes.update',
	'terminals.get',
	'terminals.getPairingCode',
	'terminals.list',
	'terminals.listPairingCodes',
	'terminals.requestPairingCode',
	'terminals.revokePairingCode',
	'transfers.get',
	'unmatchedCreditTransfers.get',
	'unmatchedCreditTransfers.list',
	'unmatchedCreditTransfers.match',
	'unmatchedCreditTransfers.return',
	'wallets.requestApplePaySession',
	'webhookEvents.get',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.test',
	'webhooks.update',
] as const;

export type MollieOperationId = (typeof MOLLIE_OPERATION_IDS)[number];

/** The format of the account number. */
export type MollieAccountNumberFormatInput = 'iban';

export type MollieAddressInput = {
	/** A street and street number. */
	streetAndNumber: string;
	/** A postal code. This field may be required if the provided country has a postal code system. */
	postalCode: string;
	city: string;
	/** A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	country: string;
};

/** In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field. */
export type MollieAmountInput = {
	/** A three-character ISO 4217 currency code. */
	currency: string;
	/** A string containing an exact monetary amount in the given currency. */
	value: string;
};

/** In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field. */
export type MollieAmountNullableInput = {
	/** A three-character ISO 4217 currency code. */
	currency: string;
	/** A string containing an exact monetary amount in the given currency. */
	value: string;
} | null;

export type MollieBalanceReportGroupingInput =
	| 'status-balances'
	| 'transaction-categories';

/** The type of the transfer. Different fees may apply to different types of transfers. */
export type MollieBalanceTransferCategoryInput =
	| 'invoice_collection'
	| 'purchase'
	| 'chargeback'
	| 'refund'
	| 'service_penalty'
	| 'discount_compensation'
	| 'manual_correction'
	| 'other_fee';

/** Defines the type of the party. At the moment, only `organization` is supported. */
export type MollieBalanceTransferPartyTypeInput = 'organization';

export type MollieBalanceTokenInput = string;

/** A related API item that can be embedded into the billing configuration response. */
export type MollieBillingConfigurationEmbedInput =
	| 'tax-scheme'
	| 'invoice-template';

/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. Required for payment method `alma`, `in3`, `klarna`,… */
export type MollieBillingAddressInput = MolliePaymentAddressInput & {
	/** The name of the organization, in case the addressee is an organization. Required for payment method `billie`. */
	organizationName?: MollieJsonValue;
};

export type MollieBusinessAccountTransferTokenInput = string;

/** The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not provided, the customer will be redirected to the `redirectUrl` instead — see above. Mollie will always give you status updates via webhooks, including for the canceled status. This… */
export type MollieCancelUrlInput = string | null;

/** Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) and capture at a later time. This field needs to be set to `manual` for method `riverty`. */
export type MollieCaptureModeInput = 'automatic' | 'manual' | null;

export type MollieCaptureTokenInput = string;

export type MollieChargebackTokenInput = string;

export type MollieConnectBalanceTransferTokenInput = string;

export type MollieConnectRouteTokenInput = string;

/** The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
export type MollieCreatedAtInput = string;

/** The bank account details of the creditor (recipient) for Verification of Payee. */
export type MollieCreditorBankAccountInput = {
	/** The full name of the creditor account holder to verify against bank records. */
	accountHolderName: string;
	/** The format of the bank account details provided. */
	format: MollieAccountNumberFormatInput;
	/** The bank account details of the creditor. */
	accountNumber: string;
};

export type MollieCurrenciesInput =
	| 'EUR'
	| 'GBP'
	| 'CHF'
	| 'DKK'
	| 'NOK'
	| 'PLN'
	| 'SEK'
	| 'USD'
	| 'CZK'
	| 'HUF'
	| 'AUD'
	| 'CAD'
	| 'RON';

export type MollieCustomerTokenInput = string;

/** The description of the payment will be shown to your customer on their card or bank statement when possible. We truncate the description automatically according to the limits of the used payment method. The description is also visible in any exports you generate. We recommend you use a unique… */
export type MollieDescriptionInput = string;

/** Related resources to include in the dispute response. */
export type MollieDisputeEmbedInput = 'evidence' | 'resolution' | null;

/** Sort direction for disputes ordered by response deadline. */
export type MollieDisputeSortResponseDueBeforeInput = 'desc' | null;

/** Sort direction for disputes ordered by their latest update. */
export type MollieDisputeSortUpdatedAtInput = 'asc' | null;

/** The current status of the dispute. */
export type MollieDisputeStatusInput =
	| 'open'
	| 'response-required'
	| 'under-review'
	| 'lost'
	| 'won';

export type MollieDisputeDefenseTokenInput = string;

export type MollieDisputeTokenInput = string;

/** A party involved in the draft transfer, representing either the debtor (sender) or creditor (recipient). Contains the party's name and account details. */
export type MollieDraftTransferPartyInput = {
	/** The full name of the account holder. */
	fullName: string;
	/** The bank account details of the party. */
	account: {
		/** The IBAN (International Bank Account Number) of the account holder. */
		iban: string;
	};
};

/** The status of the draft transfer. */
export type MollieDraftTransferStatusInput =
	| 'pending-review'
	| 'approved'
	| 'declined';

export type MollieDraftTransferTokenInput = string;

/** The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect as omitting the field. */
export type MollieDueDateInput = string | null;

/** A party involved in the balance transfer, either the sender or the receiver. */
export type MollieEntityBalanceTransferPartyInput = {
	type: MollieBalanceTransferPartyTypeInput;
	/** Identifier of the party. For example, this contains the organization token if the type is `organization`. */
	id: MollieOrganizationTokenInput;
	/** The transfer description for the transfer party. This is the description that will appear in the financial reports of the party. */
	description: string;
};

export type MollieEntityPaymentRouteInput = {
	mode: MollieModeInput;
	/** The portion of the total payment amount being routed. Currently only `EUR` payments can be routed. */
	amount: MollieAmountInput;
	/** The destination of this portion of the payment. */
	destination: {
		type: MollieRouteDestinationTypeInput;
		/** Required for destination type `organization`. The ID of the connected organization the funds should be routed to. */
		organizationId: MollieOrganizationTokenInput;
	};
	/** Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The date must be given in `YYYY-MM-DD` format. If no date is given, the funds become available to the connected merchant as soon as the payment succeeds. */
	releaseDate?: string | null;
};

/** The type of evidence attached to a dispute defense. */
export type MollieEvidenceTypeInput =
	| 'shipping-proof'
	| 'customer-communication'
	| 'refund-proof'
	| 'cancellation-policy'
	| 'terms-of-service'
	| 'receipt'
	| 'other';

/** The purpose of the file. */
export type MollieFilePurposeInput = 'dispute-evidence';

export type MollieFileTokenInput = string;

/** An atomic delivery method used to send invoices generated with this template. */
export type MollieInvoiceTemplateDeliveryMethodInput = 'email' | 'e-invoice';

/** The locale used for invoices generated with this template. */
export type MollieInvoiceTemplateLocaleInput =
	| 'en_US'
	| 'nl_NL'
	| 'fr_FR'
	| 'de_DE';

export type MollieInvoiceTemplateTokenInput = string;

export type MollieInvoiceTokenInput = string;

/** **Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.** **⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information on the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**… */
export type MollieIssuerInput = string | null;

export type MollieLineCategoriesInput =
	| 'eco'
	| 'gift'
	| 'meal'
	| 'sport_culture'
	| 'additional'
	| 'consume';

/** Sets the language for customer-facing content and communications. */
export type MollieLocaleInput =
	| 'ca_ES'
	| 'cs_CZ'
	| 'da_DK'
	| 'de_AT'
	| 'de_CH'
	| 'de_DE'
	| 'de_LU'
	| 'el_GR'
	| 'en_BE'
	| 'en_GB'
	| 'en_NL'
	| 'en_US'
	| 'es_ES'
	| 'fi_FI'
	| 'fr_BE'
	| 'fr_FR'
	| 'fr_LU'
	| 'hu_HU'
	| 'is_IS'
	| 'it_IT'
	| 'lt_LT'
	| 'lv_LV'
	| 'nb_NO'
	| 'nl_BE'
	| 'nl_NL'
	| 'pl_PL'
	| 'pt_PT'
	| 'sk_SK'
	| 'sl_SI'
	| 'sv_SE'
	| 'tr_TR'
	| null;

/** Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale is highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser language will be used instead if supported by the payment method. You… */
export type MollieLocale2Input = MollieLocaleInput;

/** Sets the language for customer-facing content and communications. */
export type MollieLocaleResponseInput =
	| 'ca_ES'
	| 'cs_CZ'
	| 'da_DK'
	| 'de_AT'
	| 'de_CH'
	| 'de_DE'
	| 'de_LU'
	| 'el_GR'
	| 'en_BE'
	| 'en_GB'
	| 'en_NL'
	| 'en_US'
	| 'es_ES'
	| 'fi_FI'
	| 'fr_BE'
	| 'fr_FR'
	| 'fr_LU'
	| 'hu_HU'
	| 'is_IS'
	| 'it_IT'
	| 'lt_LT'
	| 'lv_LV'
	| 'nb_NO'
	| 'nl_BE'
	| 'nl_NL'
	| 'pl_PL'
	| 'pt_PT'
	| 'sk_SK'
	| 'sl_SI'
	| 'sv_SE'
	| 'tr_TR'
	| null;

/** Payment method of the mandate. SEPA Direct Debit and PayPal mandates can be created directly. */
export type MollieMandateMethodInput = 'creditcard' | 'directdebit' | 'paypal';

/** An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be present and can contain one or both of the following values: */
export type MollieMandateScopesInput =
	| 'customer-present'
	| 'customer-not-present';

export type MollieMandateTokenInput = string;

/** Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. */
export type MollieMetadataInput =
	| (string | number | Record<string, MollieJsonValue> | Array<string>)
	| null;

export type MollieMethodInput =
	| 'alma'
	| 'applepay'
	| 'bacs'
	| 'bancomatpay'
	| 'bancontact'
	| 'banktransfer'
	| 'belfius'
	| 'billie'
	| 'billink'
	| 'bizum'
	| 'blik'
	| 'creditcard'
	| 'directdebit'
	| 'eps'
	| 'giftcard'
	| 'ideal'
	| 'in3'
	| 'kbc'
	| 'klarna'
	| 'mbway'
	| 'mobilepay'
	| 'multibanco'
	| 'mybank'
	| 'paybybank'
	| 'paypal'
	| 'paysafecard'
	| 'pointofsale'
	| 'przelewy24'
	| 'riverty'
	| 'satispay'
	| 'swish'
	| 'trustly'
	| 'twint'
	| 'vipps'
	| 'voucher'
	| 'wero'
	| null;

/** Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment method and your customer will skip the selection screen and is sent directly to the chosen payment method. The parameter enables you to fully integrate the payment method selection… */
export type MollieMethodIdInput =
	| 'alma'
	| 'applepay'
	| 'bacs'
	| 'bancomatpay'
	| 'bancontact'
	| 'banktransfer'
	| 'belfius'
	| 'billie'
	| 'billink'
	| 'bizum'
	| 'blik'
	| 'creditcard'
	| 'directdebit'
	| 'eps'
	| 'giftcard'
	| 'googlepay'
	| 'ideal'
	| 'in3'
	| 'kbc'
	| 'klarna'
	| 'mbway'
	| 'mobilepay'
	| 'multibanco'
	| 'mybank'
	| 'paybybank'
	| 'paypal'
	| 'paysafecard'
	| 'pointofsale'
	| 'przelewy24'
	| 'riverty'
	| 'satispay'
	| 'swish'
	| 'trustly'
	| 'twint'
	| 'vipps'
	| 'voucher'
	| 'wero'
	| null;

export type MollieMethodIdWithIssuerInput = 'voucher' | 'giftcard';

export type MollieMethodIncludeWalletsParameterInput = 'applepay' | 'googlepay';

/** Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment method and your customer will skip the selection screen and is sent directly to the chosen payment method. The parameter enables you to fully integrate the payment method selection… */
export type MollieMethodRequestInput =
	| MollieMethodInput
	| Array<MollieMethodInput>;

export type MollieMethodResourceParameterInput = 'payments' | 'orders';

/** Whether this entity was created in live mode or in test mode. */
export type MollieModeInput = 'live' | 'test';

/** You can enable test mode by setting `testmode` to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
export type MollieOauthTestmodeInput = boolean;

/** Whether to create the entity in test mode or live mode. You can enable test mode by setting `testmode` to `true`. */
export type MollieOauthTestmodeCreateInput = boolean;

/** Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in The United Kingdom, and shifted VAT for merchants in the European Union. The field can be omitted for merchants residing in other countries. */
export type MollieOnboardingVatRegulationInput =
	| 'dutch'
	| 'british'
	| 'shifted'
	| null;

export type MollieOrganizationTokenInput = string;

export type MolliePaymentAddressInput = {
	/** The title of the person, for example *Mr.* or *Mrs.*. */
	title?: string;
	/** The given name (first name) of the person should be at least two characters and cannot contain only numbers. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	givenName?: string;
	/** The given family name (surname) of the person should be at least two characters and cannot contain only numbers. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	familyName?: string;
	/** The name of the organization, in case the addressee is an organization. */
	organizationName?: string;
	/** A street and street number. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	streetAndNumber?: string;
	/** Any additional addressing details, for example an apartment number. */
	streetAdditional?: string;
	/** A postal code. This field may be required if the provided country has a postal code system. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	postalCode?: string;
	/** A valid e-mail address. If you provide the email address for a `banktransfer` payment, we will automatically send the instructions email upon payment creation. The language of the email will follow the locale parameter of the payment. Required for payment methods `alma`, `billie`, `in3`,… */
	email?: string;
	/** If provided, it must be in the [E.164](https://en.wikipedia.org/wiki/E.164) format. For example: +31208202070. */
	phone?: string;
	/** A city name. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	city?: string;
	/** The top-level administrative subdivision of the country. For example: Noord-Holland. */
	region?: string;
	/** A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	country?: string;
};

/** An object containing payment details collected during the payment process. For example, details may include the customer's card or bank details and a payment reference. For the full list of details, please refer to the [method-specific parameters](https://docs.mollie.com/reference/extra-payment-parameters) guide. */
export type MolliePaymentDetailsInput = {
	/** The customer's name, if made available by the payment method. For card payments, refer to `details.cardHolder`. */
	consumerName?: string | null;
	/** The customer's account reference. For banking-based payment methods — such as iDEAL — this is normally either an IBAN or a domestic bank account number. For PayPal, the account reference is an email address. For card and Bancontact payments, refer to `details.cardNumber`. */
	consumerAccount?: string | null;
	/** The BIC of the customer's bank account, if applicable. */
	consumerBic?: string | null;
	/** For wallet payment methods — such as Apple Pay and PayPal — the shipping address is often already known by the wallet provider. In these cases the shipping address may be available as a payment detail. */
	shippingAddress?: Record<string, MollieJsonValue> | null;
	/** The customer's masked card number. */
	cardNumber?: string | null;
	/** The name of the bank that the customer will need to make the bank transfer payment towards. */
	bankName?: string;
	/** The bank account number the customer will need to make the bank transfer payment towards. */
	bankAccount?: string;
	/** The BIC of the bank the customer will need to make the bank transfer payment towards. */
	bankBic?: string;
	/** The Mollie-generated reference the customer needs to use when transfering the amount. Do not apply any formatting here; show it to the customer as-is. */
	transferReference?: string | null;
	/** Bizum payment reference of the transaction. */
	bizumReference?: string | null;
	/** A unique fingerprint for this specific card. Can be used to identify returning customers. */
	cardFingerprint?: string | null;
	/** The customer's name as shown on their card. */
	cardHolder?: string | null;
	cardAudience?: MolliePaymentDetailsCardAuditionResponseInput;
	cardLabel?: MolliePaymentDetailsCardLabelResponseInput;
	/** The ISO 3166-1 alpha-2 country code of the country the card was issued in. */
	cardCountryCode?: string | null;
	/** The expiry date (`MM/YY`) of the card as displayed on the card. */
	cardExpiryDate?: string | null;
	cardFunding?: MolliePaymentDetailsCardFundingResponseInput;
	/** The level of security applied during card processing. Possible values: `normal` `3dsecure` */
	cardSecurity?: MolliePaymentDetailsCardSecurityResponseInput;
	feeRegion?: MolliePaymentDetailsFeeRegionResponseInput;
	/** The first6 and last4 digits of the card number. */
	cardMaskedNumber?: string | null;
	/** The outcome of authentication attempted on transactions enforced by 3DS (ie valid only for `oneoff` and `first`). */
	card3dsEci?: string | null;
	/** The first6 digit of the card bank identification number. */
	cardBin?: string | null;
	/** The issuer of the Card. */
	cardIssuer?: string | null;
	/** A failure code to help understand why the payment failed. */
	failureReason?: MolliePaymentDetailsFailureReasonResponseInput;
	/** A human-friendly failure message that can be shown to the customer. The message is translated in accordance with the payment's locale setting. */
	failureMessage?: string | null;
	/** The wallet used when creating the payment. */
	wallet?: MolliePaymentDetailsWalletResponseInput;
	/** Multibanco payment reference of the transaction. */
	multibancoReference?: string | null;
	/** Multibanco entity reference of the transaction. */
	multibancoEntity?: string | null;
	/** PayPal's reference for the payment. */
	paypalReference?: string | null;
	/** ID of the customer's PayPal account. */
	paypalPayerId?: string | null;
	/** Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal payments, if the information is made available by PayPal. Classic values: `Eligible` `Ineligible` `Partially Eligible - INR Only` `Partially Eligible - Unauth Only` `PartiallyEligible`… */
	sellerProtection?: MolliePaymentDetailsSellerProtectionResponseInput;
	/** An amount object containing the fee PayPal will charge for this transaction. The field may be omitted if PayPal will not charge a fee for this transaction. */
	paypalFee?: MollieAmountNullableInput;
	/** The paysafecard customer reference either provided via the API or otherwise auto-generated by Mollie. */
	customerReference?: string;
	/** The ID of the terminal device where the payment took place on. */
	terminalId?: string;
	/** The first 6 digits & last 4 digits of the customer's masked card number. */
	maskedNumber?: string | null;
	/** The creditor identifier indicates who is authorized to execute the payment. In this case, it is a reference to Mollie. */
	creditorIdentifier?: string | null;
	/** Estimated date the payment is debited from the customer's bank account, in `YYYY-MM-DD` format. */
	dueDate?: string | null;
	/** Date the payment has been signed by the customer, in `YYYY-MM-DD` format. Only available if the payment has been signed. */
	signatureDate?: string | null;
	/** The official reason why this payment has failed. A detailed description of each reason is available on the website of the European Payments Council. */
	bankReasonCode?: string | null;
	/** A human-friendly description of the failure reason. */
	bankReason?: string | null;
	/** The end-to-end identifier you provided in the batch file. */
	endToEndIdentifier?: string | null;
	/** The mandate reference you provided in the batch file. */
	mandateReference?: string | null;
	/** The batch reference you provided in the batch file. */
	batchReference?: string | null;
	/** The file reference you provided in the batch file. */
	fileReference?: string | null;
	/** **Optional include.** If a QR code was requested during payment creation for a QR-compatible payment method, the QR code details will be available in this object. The QR code can be scanned by the customer to complete the payment on their mobile device. For example, Bancontact QR payments can be… */
	qrCode?: {
		/** The height of the QR code image in pixels. */
		height?: number;
		/** The width of the QR code image in pixels. */
		width?: number;
		/** The URL to the QR code image. */
		src?: string;
	};
	/** For payments with gift cards: the masked gift card number of the first gift card applied to the payment. */
	voucherNumber?: string;
	/** An array of detail objects for each gift card that was used on this payment, if any. */
	giftcards?: Array<Record<string, MollieJsonValue>>;
	/** For payments with vouchers: the brand name of the first voucher applied. */
	issuer?: string;
	/** An array of detail objects for each voucher that was used on this payment, if any. */
	vouchers?: Array<Record<string, MollieJsonValue>>;
	/** An amount object for the amount that remained after all gift cards or vouchers were applied. */
	remainderAmount?: MollieAmountInput;
	/** The payment method used to pay the remainder amount, after all gift cards or vouchers were applied. */
	remainderMethod?: string;
	/** **Optional include.** The full payment method details of the remainder payment. */
	remainderDetails?: Record<string, MollieJsonValue>;
} | null;

/** The card's target audience, if known. */
export type MolliePaymentDetailsCardAuditionResponseInput =
	| 'consumer'
	| 'business'
	| null;

/** The card type. */
export type MolliePaymentDetailsCardFundingResponseInput =
	| 'debit'
	| 'credit'
	| 'prepaid'
	| 'deferred-debit'
	| null;

/** The card's label, if known. */
export type MolliePaymentDetailsCardLabelResponseInput =
	| 'American Express'
	| 'Carta Si'
	| 'Carte Bleue'
	| 'Cartes Bancaires'
	| 'Dankort'
	| 'Diners Club'
	| 'Discover'
	| 'JCB'
	| 'Laser'
	| 'Maestro'
	| 'Mastercard'
	| 'Unionpay'
	| 'Visa'
	| 'Vpay'
	| null;

/** The level of security applied during card processing. */
export type MolliePaymentDetailsCardSecurityResponseInput =
	| 'normal'
	| '3dsecure'
	| null;

/** A failure code to help understand why the payment failed. */
export type MolliePaymentDetailsFailureReasonResponseInput =
	| 'authentication_abandoned'
	| 'authentication_failed'
	| 'authentication_required'
	| 'authentication_unavailable_acs'
	| 'card_declined'
	| 'card_expired'
	| 'inactive_card'
	| 'insufficient_funds'
	| 'invalid_cvv'
	| 'invalid_card_holder_name'
	| 'invalid_card_number'
	| 'invalid_card_type'
	| 'possible_fraud'
	| 'refused_by_issuer'
	| 'unknown_reason'
	| null;

/** The applicable card fee region. */
export type MolliePaymentDetailsFeeRegionResponseInput =
	| 'american-express'
	| 'amex-intra-eea'
	| 'carte-bancaire'
	| 'cartes-bancaires-business'
	| 'cartes-bancaires-consumer'
	| 'domestic'
	| 'inter'
	| 'intra-eu'
	| 'intra-eu-corporate'
	| 'intra_eea'
	| 'maestro'
	| 'mastercard-credit-business-domestic'
	| 'mastercard-credit-consumer-domestic'
	| 'mastercard-credit-consumer-intra-eea'
	| 'mastercard-debit-business-domestic'
	| 'mastercard-debit-business-intra-eea'
	| 'mastercard-debit-consumer-domestic'
	| 'mastercard-debit-consumer-inter'
	| 'mastercard-debit-consumer-intra-eea'
	| 'other'
	| 'visa-credit-business-domestic'
	| 'visa-credit-consumer-domestic'
	| 'visa-credit-consumer-inter'
	| 'visa-credit-consumer-intra-eea'
	| 'visa-debit-business-domestic'
	| 'visa-debit-business-intra-eea'
	| 'visa-debit-consumer-domestic'
	| 'visa-debit-consumer-inter'
	| 'visa-debit-consumer-intra-eea'
	| null;

/** Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal payments, and if the information is made available by PayPal. */
export type MolliePaymentDetailsSellerProtectionResponseInput =
	| 'ELIGIBLE'
	| 'PARTIALLY_ELIGIBLE'
	| 'NOT_ELIGIBLE'
	| 'Eligible'
	| 'Ineligible'
	| 'Partially Eligible - INR Only'
	| 'Partially Eligible - Unauth Only'
	| 'Partially Eligible'
	| 'None'
	| 'Active'
	| 'Fraud Control - Unauth Premium Eligible'
	| null;

/** The wallet used when creating the payment. */
export type MolliePaymentDetailsWalletResponseInput =
	| 'applepay'
	| 'googlepay'
	| null;

export type MolliePaymentLineItemInput = {
	type?: MolliePaymentLineTypeInput;
	/** A description of the line item. For example *LEGO 4440 Forest Police Station*. */
	description: string;
	/** The number of items. */
	quantity: number;
	/** The unit for the quantity. For example *pcs*, *kg*, or *cm*. */
	quantityUnit?: string;
	/** The price of a single item including VAT. For example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each. For types `discount`, `store_credit`, and `gift_card`, the unit price must be negative. The unit price can be zero in case of free items. */
	unitPrice: MollieAmountInput;
	/** Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount type. */
	discountAmount?: MollieAmountInput;
	/** The total amount of the line, including VAT and discounts. Should match the following formula: `(unitPrice × quantity) - discountAmount`. The sum of all `totalAmount` values of all order lines should be equal to the full payment amount. */
	totalAmount: MollieAmountInput;
	/** The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and not as a float, to ensure the correct number of decimals are passed. */
	vatRate?: string;
	/** The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be calculated with the formula `totalAmount × (vatRate / (100 + vatRate))`. Any deviations from this will result in an error. For example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT… */
	vatAmount?: MollieAmountInput;
	/** The SKU, EAN, ISBN or UPC of the product sold. */
	sku?: string;
	/** An array with the voucher categories, in case of a line eligible for a voucher. See the [Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information. */
	categories?: Array<MollieLineCategoriesInput>;
	/** A link pointing to an image of the product sold. */
	imageUrl?: string;
	/** A link pointing to the product page in your web shop of the product sold. */
	productUrl?: string;
};

/** The type of product purchased. For example, a physical or a digital product. The `tip` payment line type is not available when creating a payment. */
export type MolliePaymentLineTypeInput =
	| 'physical'
	| 'digital'
	| 'shipping_fee'
	| 'discount'
	| 'store_credit'
	| 'gift_card'
	| 'surcharge'
	| 'tip';

/** The type of product purchased. For example, a physical or a digital product. The `tip` payment line type is not available when creating a payment. */
export type MolliePaymentLineTypeResponseInput =
	| 'physical'
	| 'digital'
	| 'shipping_fee'
	| 'discount'
	| 'store_credit'
	| 'gift_card'
	| 'surcharge'
	| 'tip';

export type MolliePaymentLinkMethodInput =
	| 'applepay'
	| 'bacs'
	| 'bancomatpay'
	| 'bancontact'
	| 'banktransfer'
	| 'belfius'
	| 'billie'
	| 'blik'
	| 'creditcard'
	| 'eps'
	| 'giftcard'
	| 'googlepay'
	| 'ideal'
	| 'in3'
	| 'kbc'
	| 'klarna'
	| 'mbway'
	| 'multibanco'
	| 'mybank'
	| 'paybybank'
	| 'paypal'
	| 'paysafecard'
	| 'pointofsale'
	| 'przelewy24'
	| 'riverty'
	| 'satispay'
	| 'swish'
	| 'trustly'
	| 'twint'
	| 'voucher'
	| 'wero';

/** An array of payment methods that are allowed to be used for this payment link. When this parameter is not provided or is an empty array, all enabled payment methods will be available. */
export type MolliePaymentLinkMethodsInput =
	Array<MolliePaymentLinkMethodInput> | null;

export type MolliePaymentLinkSequenceTypeInput = 'oneoff' | 'first';

export type MolliePaymentLinkTokenInput = string;

export type MolliePaymentTokenInput = string;

export type MolliePermissionTokenInput = string;

/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. When using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and Organization tokens, the `profileId` is required. For more information, see [Authentication](https://docs.mollie.com/reference/authentication). */
export type MollieProfileIdInput = MollieProfileTokenInput;

/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
export type MollieProfileTokenInput = string;

export type MollieRecurringLineItemInput = {
	/** A description of the recurring item. If not present, the main description of the item will be used. */
	description?: string;
	/** Cadence unit of the recurring item. For example: `12 months`, `52 weeks` or `365 days`. Possible values: `... days`, `... weeks`, `... months`. */
	interval: string;
	/** Total amount and currency of the recurring item. */
	amount?: MollieAmountInput;
	/** Total number of charges for the subscription to complete. Leave empty for ongoing subscription. */
	times?: number;
	/** The start date of the subscription if it does not start right away (format `YYYY-MM-DD`) */
	startDate?: string | null;
};

/** The URL your customer will be redirected to after the payment process. It could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the right page referencing the order when your customer returns. The parameter is normally required, but can be… */
export type MollieRedirectUrlInput = string | null;

/** The type of source. Currently only the source type `organization` is supported. */
export type MollieRefundRoutingReversalsSourceTypeInput = 'organization';

export type MollieRefundTokenInput = string;

/** The type of report to generate. Determines which other fields the request needs, and which fields show up on the resulting report. */
export type MollieReportTypeInput = 'transaction-margin';

export type MollieReportTokenInput = string;

/** The type of resolution applied to the dispute. */
export type MollieResolutionTypeInput = 'loss-accepted';

/** For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT rates you have used for the order to ensure your customer's country matches the VAT country. Use this parameter to restrict the payment methods available to your customer to those… */
export type MollieRestrictPaymentMethodsToCountryInput = string | null;

/** The type of destination. Currently only the destination type `organization` is supported. */
export type MollieRouteDestinationTypeInput = 'organization';

export type MollieSalesInvoiceDiscountInput = {
	type: MollieSalesInvoiceDiscountTypeInput;
	/** A string containing an exact monetary amount in the given currency, or the percentage. */
	value: string;
} | null;

/** The type of discount. */
export type MollieSalesInvoiceDiscountTypeInput = 'amount' | 'percentage';

export type MollieSalesInvoiceEmailDetailsInput = {
	/** The subject of the email to be sent. */
	subject: string;
	/** The body of the email to be sent. To add newline characters, you can use `\n`. */
	body: string;
} | null;

export type MollieSalesInvoiceLineItemInput = {
	/** A description of the line item. For example *LEGO 4440 Forest Police Station*. */
	description: string;
	/** The number of items. */
	quantity: number;
	/** The vat rate to be applied to this line item. */
	vatRate: string;
	/** The price of a single item excluding VAT. For example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each. The unit price can be zero in case of free items. */
	unitPrice: MollieAmountInput;
	/** The discount to be applied to the line item. */
	discount?: MollieSalesInvoiceDiscountInput;
};

export type MollieSalesInvoicePaymentDetailsInput = {
	source: MollieSalesInvoicePaymentDetailsSourceInput;
	/** A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and `payment`. */
	sourceReference?: string | null;
};

/** The way through which the invoice is to be set to paid. */
export type MollieSalesInvoicePaymentDetailsSourceInput =
	| 'manual'
	| 'payment-link'
	| 'payment';

/** The payment term to be set on the invoice. */
export type MollieSalesInvoicePaymentTermInput =
	| '7 days'
	| '14 days'
	| '30 days'
	| '45 days'
	| '60 days'
	| '90 days'
	| '120 days'
	| null;

export type MollieSalesInvoiceRecipientInput = {
	type: MollieSalesInvoiceRecipientTypeInput;
	/** The title of the `consumer` type recipient, for example Mr. or Mrs.. */
	title?: string | null;
	/** The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain only numbers. */
	givenName?: string | null;
	/** The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain only numbers. */
	familyName?: string | null;
	/** The trading name of the `business` type recipient. */
	organizationName?: string | null;
	/** The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber` has to be provided. */
	organizationNumber?: string | null;
	/** The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber` has to be provided. */
	vatNumber?: string | null;
	/** The email address of the recipient. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
	email: string;
	/** The phone number of the recipient. */
	phone?: string | null;
	/** A street and street number. */
	streetAndNumber: string;
	/** Any additional addressing details, for example an apartment number. */
	streetAdditional?: string | null;
	/** A postal code. */
	postalCode: string;
	/** The recipient's city. */
	city: string;
	/** The recipient's region. */
	region?: string | null;
	/** A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	country: string;
	locale: MollieSalesInvoiceRecipientLocaleInput;
} | null;

/** The locale for the recipient, to be used for translations in PDF generation and payment pages. */
export type MollieSalesInvoiceRecipientLocaleInput =
	| 'en_US'
	| 'en_GB'
	| 'nl_NL'
	| 'nl_BE'
	| 'de_DE'
	| 'de_AT'
	| 'de_CH'
	| 'fr_FR'
	| 'fr_BE';

/** The type of recipient, either `consumer` or `business`. This will determine what further fields are required on the `recipient` object. */
export type MollieSalesInvoiceRecipientTypeInput = 'consumer' | 'business';

/** The status for the invoice to end up in. A `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to the recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to mark it as paid. It can then… */
export type MollieSalesInvoiceStatusInput = 'draft' | 'issued' | 'paid';

/** The status for the invoice to end up in. A `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to the recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to mark it as paid. It can then… */
export type MollieSalesInvoiceStatusUpdateInput =
	| 'draft'
	| 'issued'
	| 'paid'
	| 'cancelled'
	| 'payment-reversed';

/** The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the price. `inclusive` means the prices you are providing to us already contain the VAT you want to apply. */
export type MollieSalesInvoiceVatModeInput = 'exclusive' | 'inclusive';

/** The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it. */
export type MollieSalesInvoiceVatSchemeInput = 'standard' | 'one-stop-shop';

export type MollieSalesInvoiceTokenInput = string;

export type MollieSequenceTypeInput = 'oneoff' | 'first' | 'recurring';

export type MollieSessionLineItemInput = {
	type?: MolliePaymentLineTypeResponseInput;
	/** A description of the line item. For example *LEGO 4440 Forest Police Station*. */
	description: string;
	/** The number of items. */
	quantity: number;
	/** The unit for the quantity. For example *pcs*, *kg*, or *cm*. */
	quantityUnit?: string;
	/** The price of a single item including VAT. For example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each. For types `discount`, `store_credit`, and `gift_card`, the unit price must be negative. The unit price can be zero in case of free items. */
	unitPrice: MollieAmountInput;
	/** Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount type. */
	discountAmount?: MollieAmountInput;
	/** The total amount of the line, including VAT and discounts. Should match the following formula: `(unitPrice × quantity) - discountAmount`. The sum of all `totalAmount` values of all order lines should be equal to the full payment amount. */
	totalAmount: MollieAmountInput;
	/** The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and not as a float, to ensure the correct number of decimals are passed. */
	vatRate?: string;
	/** The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be calculated with the formula `totalAmount × (vatRate / (100 + vatRate))`. Any deviations from this will result in an error. For example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT… */
	vatAmount?: MollieAmountInput;
	/** The SKU, EAN, ISBN or UPC of the product sold. */
	sku?: string;
	/** A link pointing to an image of the product sold. */
	imageUrl?: string;
	/** A link pointing to the product page in your web shop of the product sold. */
	productUrl?: string;
};

/** Customer details that should be collected during checkout. */
export type MollieSessionRequiredCustomerDetailsInput =
	| 'email'
	| 'billing-address'
	| 'shipping-address';

export type MollieSessionSequenceTypeInput = 'oneoff' | 'first';

export type MollieSessionTokenInput = string;

export type MollieSettlementTokenInput = string;

/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. */
export type MollieShippingAddressInput = MolliePaymentAddressInput;

export type MollieSortingInput = 'asc' | 'desc';

/** This object offers details about the status of a payment. Currently it is only available for point-of-sale payments. You can find more information about the possible values of this object on [this page](https://docs.mollie.com/reference/status-reasons).** */
export type MollieStatusReasonInput = {
	code: string &
		(
			| MollieStatusReasonCardSchemeResponseInput
			| MollieStatusReasonMerchantResponseInput
			| MollieStatusReasonTerminalResponseInput
			| MollieStatusReasonVoucherResponseInput
		);
	/** A description of the status reason, localized according to the payment `locale`. */
	message: string;
} | null;

export type MollieStatusReasonCardSchemeResponseInput =
	| 'approved_or_completed_successfully'
	| 'refer_to_card_issuer'
	| 'invalid_merchant'
	| 'capture_card'
	| 'do_not_honor'
	| 'error'
	| 'partial_approval'
	| 'invalid_transaction'
	| 'invalid_amount'
	| 'invalid_issuer'
	| 'lost_card'
	| 'stolen_card'
	| 'insufficient_funds'
	| 'expired_card'
	| 'invalid_pin'
	| 'transaction_not_permitted_to_cardholder'
	| 'transaction_not_allowed_at_terminal'
	| 'exceeds_withdrawal_amount_limit'
	| 'restricted_card'
	| 'security_violation'
	| 'exceeds_withdrawal_count_limit'
	| 'allowable_number_of_pin_tries_exceeded'
	| 'no_reason_to_decline'
	| 'cannot_verify_pin'
	| 'issuer_unavailable'
	| 'unable_to_route_transaction'
	| 'duplicate_transaction'
	| 'system_malfunction'
	| 'honor_with_id'
	| 'invalid_card_number'
	| 'format_error'
	| 'contact_card_issuer'
	| 'pin_not_changed'
	| 'invalid_nonexistent_to_account_specified'
	| 'invalid_nonexistent_from_account_specified'
	| 'invalid_nonexistent_account_specified'
	| 'lifecycle_related'
	| 'domestic_debit_transaction_not_allowed'
	| 'policy_related'
	| 'fraud_security_related'
	| 'invalid_authorization_life_cycle'
	| 'purchase_amount_only_no_cash_back_allowed'
	| 'cryptographic_failure'
	| 'unacceptable_pin'
	| 'refer_to_card_issuer_special_condition'
	| 'pick_up_card_special_condition'
	| 'vip_approval'
	| 'invalid_account_number'
	| 're_enter_transaction'
	| 'no_action_taken'
	| 'unable_to_locate_record'
	| 'file_temporarily_unavailable'
	| 'no_credit_account'
	| 'closed_account'
	| 'no_checking_account'
	| 'no_savings_account'
	| 'suspected_fraud'
	| 'transaction_does_not_fulfill_aml_requirement'
	| 'pin_data_required'
	| 'unable_to_locate_previous_message'
	| 'previous_message_located_inconsistent_data'
	| 'blocked_first_used'
	| 'transaction_reversed'
	| 'credit_issuer_unavailable'
	| 'pin_cryptographic_error_found'
	| 'negative_online_cam_result'
	| 'violation_of_law'
	| 'force_stip'
	| 'cash_service_not_available'
	| 'cashback_request_exceeds_issuer_limit'
	| 'decline_for_cvv2_failure'
	| 'transaction_amount_exceeds_pre_authorized_amount'
	| 'invalid_biller_information'
	| 'pin_change_unblock_request_declined'
	| 'unsafe_pin'
	| 'card_authentication_failed'
	| 'stop_payment_order'
	| 'revocation_of_authorization'
	| 'revocation_of_all_authorizations'
	| 'forward_to_issuer_xa'
	| 'forward_to_issuer_xd'
	| 'unable_to_go_online'
	| 'additional_customer_authentication_required';

export type MollieStatusReasonMerchantResponseInput =
	| 'merchant_id_not_found'
	| 'merchant_account_closed'
	| 'terminal_id_not_found'
	| 'terminal_closed'
	| 'invalid_category_code'
	| 'invalid_currency'
	| 'missing_cvv2_cvc2'
	| 'cvv2_not_allowed'
	| 'merchant_not_registered_vbv'
	| 'merchant_not_registered_for_amex'
	| 'transaction_not_permitted_at_terminal'
	| 'agreement_terminal_not_related'
	| 'invalid_processor_id'
	| 'invalid_merchant_data'
	| 'sub_merchant_account_closed';

export type MollieStatusReasonTerminalResponseInput =
	| 'terminal_busy'
	| 'terminal_unreachable';

export type MollieStatusReasonVoucherResponseInput =
	| 'service_failed'
	| 'invalid_operation'
	| 'authorization_error'
	| 'login_failed_without_reason'
	| 'invalid_retailer'
	| 'refer_to_card_issuer'
	| 'card_does_not_exist'
	| 'expired_card'
	| 'card_is_blocked'
	| 'insufficient_funds'
	| 'invalid_card_id'
	| 'card_is_transferred'
	| 'card_is_not_active'
	| 'incorrect_purchase_value'
	| 'card_not_available'
	| 'wrong_currency'
	| 'login_failed_unknown_user'
	| 'login_failed_invalid_password'
	| 'invalid_pin'
	| 'invalid_ean_code';

/** The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used. */
export type MollieSubscriptionMethodInput =
	| 'creditcard'
	| 'directdebit'
	| 'paypal'
	| null;

export type MollieSubscriptionTokenInput = string;

/** The VAT situation applied to this group of billable variants. Defaults to `standard` when omitted. */
export type MollieTaxSchemeVatTreatmentInput = 'standard' | 'exempt';

export type MollieTaxSchemeTokenInput = string;

export type MollieTerminalPairingCodeTokenInput = string;

export type MollieTerminalTokenInput = string;

/** Most API credentials are specifically created for either live mode or test mode, in which case this parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting `testmode` to `true`. Test entities cannot be retrieved when the… */
export type MollieTestmodeInput = boolean | null;

/** Whether to create the entity in test mode or live mode. Most API credentials are specifically created for either live mode or test mode, in which case this parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting `testmode`… */
export type MollieTestmodeCreateInput = boolean | null;

/** Whether the entity was created in test mode or live mode. This field does not update the mode of the entity. Most API credentials are specifically created for either live mode or test mode, in which case this parameter must not be sent. For organization-level credentials such as OAuth access… */
export type MollieTestmodePatchInput = boolean;

export type MollieUnmatchedCreditTransferTokenInput = string;

/** The list of events to enable for this webhook. You may specify `'*'` to add all events, except those that require explicit selection. */
export type MollieWebhookEventTypesInput =
	| 'payment.paid'
	| 'payment.authorized'
	| 'payment.failed'
	| 'payment.canceled'
	| 'payment.expired'
	| 'payment.pending'
	| 'refund.queued'
	| 'refund.pending'
	| 'refund.processing'
	| 'refund.refunded'
	| 'refund.failed'
	| 'refund.canceled'
	| 'chargeback.received'
	| 'chargeback.reversed'
	| 'capture.succeeded'
	| 'capture.failed'
	| 'payment-link.paid'
	| 'balance-transaction.created'
	| 'payout.initiated'
	| 'payout.processing-at-bank'
	| 'payout.completed'
	| 'payout.canceled'
	| 'payout.failed'
	| 'sales-invoice.created'
	| 'sales-invoice.issued'
	| 'sales-invoice.canceled'
	| 'sales-invoice.paid'
	| 'sales-invoice.e-invoice-failed'
	| 'sales-invoice.e-invoice-issued'
	| 'business-account-transfer.requested'
	| 'business-account-transfer.initiated'
	| 'business-account-transfer.pending-review'
	| 'business-account-transfer.processed'
	| 'business-account-transfer.failed'
	| 'business-account-transfer.blocked'
	| 'business-account-transfer.returned'
	| 'business-account-draft-transfer.created'
	| 'business-account-draft-transfer.approved'
	| 'business-account-draft-transfer.declined'
	| 'business-account.created'
	| 'unmatched-credit-transfer.received'
	| 'unmatched-credit-transfer.matched'
	| 'unmatched-credit-transfer.returned'
	| 'unmatched-credit-transfer.expired'
	| 'unmatched-credit-transfer.match.completed'
	| 'unmatched-credit-transfer.match.failed'
	| 'unmatched-credit-transfer.return.completed'
	| 'unmatched-credit-transfer.return.failed'
	| 'report.completed'
	| 'report.failed'
	| 'dispute.created'
	| 'dispute.updated'
	| 'dispute.resolved'
	| 'file.accepted'
	| 'file.rejected'
	| 'file.failed'
	| '*';

export type MollieWebhookEventTokenInput = string;

export type MollieWebhookTokenInput = string;

/** The webhook URL where we will send payment status updates to. The webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment. The webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use webhook… */
export type MollieWebhookUrlInput = string | null;

/** An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a `type` field. */
export type MollieLinks = {
	self?: MollieUrl | null;
	payment?: MollieUrl | null;
	defenses?: MollieUrl | null;
	documentation?: MollieUrl | null;
};

/** The account holder details and bank account information for the business account. */
export type MollieAccountDetails = {
	/** The name of the account holder. */
	accountHolderName?: string | null;
	/** A name of the account. */
	name?: string | null;
	/** The currency of the account in ISO 4217 format. */
	currency?: string | null;
	/** The IBAN (International Bank Account Number) of the account. */
	iban?: string | null;
	/** The BIC (Bank Identifier Code) of the account. */
	bic?: string | null;
};

/** The format of the account number. */
export type MollieAccountNumberFormatResponse = string;

/** The status of the business account. */
export type MollieAccountStatus = string;

export type MollieAddress = {
	/** A street and street number. */
	streetAndNumber?: string | null;
	/** A postal code. This field may be required if the provided country has a postal code system. */
	postalCode?: string | null;
	city?: string | null;
	/** A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	country?: string | null;
};

/** In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field. */
export type MollieAmount = {
	/** A three-character ISO 4217 currency code. */
	currency?: string | null;
	/** A string containing an exact monetary amount in the given currency. */
	value?: string | null;
};

/** In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field. */
export type MollieAmountNullable = {
	/** A three-character ISO 4217 currency code. */
	currency?: string | null;
	/** A string containing an exact monetary amount in the given currency. */
	value?: string | null;
} | null;

/** The balance of the business account. */
export type MollieBalance = {
	/** The total available balance of the business account. */
	total?: MollieAmount | null;
};

export type MollieBalanceCardAudience = string;

export type MollieBalanceCardIssuer = string;

export type MollieBalanceCardRegion = string;

export type MollieBalanceFeeType = string;

export type MollieBalancePrepaymentPartType = string;

export type MollieBalanceReportGrouping = string;

/** The status of the balance. */
export type MollieBalanceStatus = string;

export type MollieBalanceTransactionType = string;

/** The type of the transfer. Different fees may apply to different types of transfers. */
export type MollieBalanceTransferCategoryResponse = string;

/** The default destination of automatic scheduled transfers. Currently only `bank-account` is supported. * `bank-account` — Transfer the balance amount to an external bank account */
export type MollieBalanceTransferDestinationType = string;

/** The frequency with which the available amount on the balance will be settled to the configured transfer destination. Settlements created during weekends or on bank holidays will take place on the next business day. */
export type MollieBalanceTransferFrequency = string;

/** Defines the type of the party. At the moment, only `organization` is supported. */
export type MollieBalanceTransferPartyTypeResponse = string;

/** The status of the transfer. */
export type MollieBalanceTransferStatus = string;

/** A machine-readable code that indicates the reason for the transfer's status. */
export type MollieBalanceTransferStatusReasonResponse = string;

export type MollieBalanceToken = string;

export type MollieBalanceTransactionToken = string;

export type MollieBusinessAccountResponse = MollieEntityBusinessAccount & {
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		/** The URL to this business account. */
		self?: MollieUrl | null;
		/** The URL to the business account endpoint documentation. */
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieBusinessAccountToken = string;

export type MollieBusinessAccountTransactionToken = string;

export type MollieBusinessAccountTransferToken = string;

/** The industry associated with the profile's trade name or brand. Please refer to the [business category list](https://docs.mollie.com/reference/common-data-types#business-category) for all possible options. */
export type MollieBusinessCategory = string | null;

/** The status of the requirement depends on its due date. If no due date is given, the status will be `requested`. */
export type MollieCapabilityRequirementStatus = string;

export type MollieCapabilityStatus = string;

export type MollieCapabilityStatusReason = string | null;

/** Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) and capture at a later time. This field needs to be set to `manual` for method `riverty`. */
export type MollieCaptureModeResponse = string | null;

export type MollieCaptureResponse = MollieEntityCaptureResponse;

/** The capture's status. */
export type MollieCaptureStatusResponse = string;

export type MollieCaptureToken = string;

export type MollieChargebackToken = string;

export type MollieClientLinkResponse = MollieEntityClientLinkResponse &
	Record<string, MollieJsonValue>;

export type MollieConnectBalanceTransferToken = string;

export type MollieConnectRouteToken = string;

export type MollieCreateWebhook = {
	/** Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this subscription. */
	id?: string | null;
	/** The subscription's events destination. */
	url?: string | null;
	/** The identifier uniquely referring to the profile that created the subscription. */
	profileId?: string | null;
	/** The subscription's date time of creation. */
	createdAt?: string | null;
	/** The subscription's name. */
	name?: string | null;
	/** The events types that are subscribed. */
	eventTypes?: Array<MollieWebhookEventTypesResponse> | null;
	status?: MollieWebhookStatus | null;
	mode?: MollieMode | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
	/** Whether the subscription's signing secret (Mollie's `webhookSecret`) was stored on the connected account for the webhook signature check. The secret itself is never returned. */
	webhookSecretStored?: boolean | null;
};

/** The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
export type MollieCreatedAt = string;

/** Indicates whether the entry is a credit or debit from the perspective of the account holder. */
export type MollieCreditDebitIndicator = string;

/** The bank account details of the creditor (recipient) for Verification of Payee. */
export type MollieCreditorBankAccountResponse = {
	/** The full name of the creditor account holder to verify against bank records. */
	accountHolderName?: string | null;
	/** The format of the bank account details provided. */
	format?: MollieAccountNumberFormatResponse | null;
	/** The bank account details of the creditor. */
	accountNumber?: string | null;
};

export type MollieCurrencies = string;

export type MollieCustomerResponse = MollieEntityCustomerResponse &
	Record<string, MollieJsonValue>;

export type MollieCustomerToken = string;

/** The processing state of the defense submission. */
export type MollieDefenseStatus = string;

/** Indicates who submitted the dispute defense. */
export type MollieDefenseSubmitter = string;

/** The current status of the dispute. */
export type MollieDisputeStatus = string;

export type MollieDisputeDefenseToken = string;

export type MollieDisputeResolutionToken = string;

export type MollieDisputeToken = string;

/** A party involved in the draft transfer, representing either the debtor (sender) or creditor (recipient). Contains the party's name and account details. */
export type MollieDraftTransferParty = {
	/** The full name of the account holder. */
	fullName?: string | null;
	/** The bank account details of the party. */
	account?: {
		/** The IBAN (International Bank Account Number) of the account holder. */
		iban?: string | null;
	} | null;
};

export type MollieDraftTransferResponse = MollieEntityDraftTransferResponse;

/** The reason for the draft transfer's current status. `null` unless `status` is `declined`. */
export type MollieDraftTransferStatusReason = {
	code?: MollieDraftTransferStatusReasonCodeResponse | null;
	/** A human-readable explanation of the status reason. For `declined-by-initiator`, this includes the initiator's free-text reason when they provided one. */
	message?: string | null;
} | null;

/** A machine-readable code that indicates the reason for the draft transfer's current status. */
export type MollieDraftTransferStatusReasonCodeResponse = string;

/** The status of the draft transfer. */
export type MollieDraftTransferStatusResponse = string;

export type MollieDraftTransferToken = string;

export type MollieEntityBalance = {
	/** Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this balance. */
	id?: MollieBalanceToken | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	/** The balance's ISO 4217 currency code. */
	currency?: MollieCurrencies | null;
	/** The description or name of the balance. Can be used to denote the purpose of the balance. */
	description?: string | null;
	status?: MollieBalanceStatus | null;
	transferFrequency?: MollieBalanceTransferFrequency | null;
	transferThreshold?: (MollieAmount & MollieJsonValue) | null;
	/** The transfer reference set to be included in all the transfers for this balance. */
	transferReference?: string | null;
	/** The destination where the available amount will be automatically transferred to according to the configured transfer frequency. */
	transferDestination?: {
		type?: MollieBalanceTransferDestinationType | null;
		/** The configured bank account number of the beneficiary the balance amount is to be transferred to. */
		bankAccount?: string | null;
		/** The full name of the beneficiary the balance amount is to be transferred to. */
		beneficiaryName?: string | null;
	} | null;
	availableAmount?: (MollieAmount & MollieJsonValue) | null;
	pendingAmount?: (MollieAmount & MollieJsonValue) | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityBalanceReport = {
	/** Indicates the response contains a balance report object. Will always contain the string `balance-report` for this endpoint. */
	resource?: string | null;
	/** The ID of the balance this report is generated for. */
	balanceId?: MollieBalanceToken | null;
	/** The time zone used for the from and until parameters. Currently only time zone `Europe/Amsterdam` is supported. */
	timeZone?: string | null;
	/** The start date of the report, in `YYYY-MM-DD` format. The from date is 'inclusive', and in Central European Time. This means a report with for example `from=2024-01-01` will include movements of 2024-01-01 00:00:00 CET and onwards. */
	from?: string | null;
	/** The end date of the report, in `YYYY-MM-DD` format. The until date is 'exclusive', and in Central European Time. This means a report with for example `until=2024-02-01` will include movements up until 2024-01-31 23:59:59 CET. */
	until?: string | null;
	grouping?: MollieBalanceReportGrouping | null;
	/** Totals are grouped according to the chosen grouping rule. The example response should give a good idea of what a typical grouping looks like. If grouping `status-balances` is chosen, the main grouping is as follows: * `pendingBalance` containing an `open`, `pending`, `movedToAvailable`, and… */
	totals?: {
		/** The pending balance. Only available if grouping is `status-balances`. */
		pendingBalance?: {
			open?: MollieSubGroup | null;
			close?: MollieSubGroup | null;
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
		} | null;
		/** The available balance. Only available if grouping is `status-balances`. */
		availableBalance?: {
			open?: MollieSubGroup | null;
			movedFromPending?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
			close?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		open?: {
			pending?: MollieSubGroup | null;
			available?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		close?: {
			pending?: MollieSubGroup | null;
			available?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		payments?: {
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		refunds?: {
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		chargebacks?: {
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		capital?: {
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		transfers?: {
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		'fee-prepayments'?: {
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		corrections?: {
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
		} | null;
		/** Only available on `transaction-categories` grouping. */
		topups?: {
			pending?: MollieSubGroup | null;
			movedToAvailable?: MollieSubGroup | null;
			immediatelyAvailable?: MollieSubGroup | null;
		} | null;
	} | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityBalanceTransaction = {
	/** Indicates the response contains a balance transaction object. Will always contain the string `balance-transaction` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this balance transaction. */
	id?: MollieBalanceTransactionToken | null;
	/** The type of transaction, for example `payment` or `refund`. Values include the below examples, although this list is not definitive. * Regular payment processing: `payment` `capture` `unauthorized-direct-debit` `failed-payment` * Refunds and chargebacks: `refund` `returned-refund` `chargeback`… */
	type?: MollieBalanceTransactionType | null;
	/** The final amount that was moved to or from the balance. If the transaction moves funds away from the balance, for example when it concerns a refund, the amount will be negative. */
	resultAmount?: MollieAmount | null;
	/** The amount that was to be moved to or from the balance, excluding deductions. If the transaction moves funds away from the balance, for example when it concerns a refund, the amount will be negative. */
	initialAmount?: MollieAmount | null;
	/** The total amount of deductions withheld from the movement. For example, if we charge a €0.29 fee on a €10 payment, the deductions amount will be `{"currency":"EUR", "value":"-0.29"}`. When moving funds to a balance, we always round the deduction to a 'real' amount. Any differences between these… */
	deductions?: MollieAmountNullable | null;
	/** A detailed breakdown of the deductions withheld from the movement. Each field represents a specific type of deduction applied to the transaction. Only the applicable fields will be present. */
	deductionDetails?: {
		/** The amount deducted for all transaction fees. */
		fees?: MollieAmountNullable | null;
		/** The amount deducted for commissions (e.g Application fees). */
		commissions?: MollieAmountNullable | null;
		/** The amount deducted for Mollie Capital repayments. */
		repayments?: MollieAmountNullable | null;
		/** The amount deducted for rolling reservations. */
		reservations?: MollieAmountNullable | null;
	} | null;
	/** Depending on the type of the balance transaction, we will try to give more context about the specific event that triggered it. For example, the context object for a payment transaction will look like `{"paymentId": "tr_5B8cwPMGnU6qLbRvo7qEZo", "paymentDescription": "Description"}`. Below is a… */
	context?: {
		paymentId?: MolliePaymentToken | null;
		paymentDescription?: string | null;
		captureId?: MollieCaptureToken | null;
		captureDescription?: string | null;
		refundId?: MollieRefundToken | null;
		refundDescription?: string | null;
		chargebackId?: MollieChargebackToken | null;
		chargebackDescription?: string | null;
		transferId?: MollieTransferToken | null;
		settlementId?: MollieSettlementToken | null;
		invoiceId?: MollieInvoiceToken | null;
		payingOwner?: MollieOrganizationToken | null;
		paymentOwner?: MollieOrganizationToken | null;
		organizationId?: MollieOrganizationToken | null;
		feeType?: string | null;
		feeId?: string | null;
	} | null;
	createdAt?: MollieCreatedAt | null;
};

/** A party involved in the balance transfer, either the sender or the receiver. */
export type MollieEntityBalanceTransferPartyResponse = {
	type?: MollieBalanceTransferPartyTypeResponse | null;
	/** Identifier of the party. For example, this contains the organization token if the type is `organization`. */
	id?: MollieOrganizationToken | null;
	/** The transfer description for the transfer party. This is the description that will appear in the financial reports of the party. */
	description?: string | null;
};

export type MollieEntityBalanceTransferResponse = {
	/** Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie will always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`. */
	id?: MollieConnectBalanceTransferToken | null;
	/** The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00. */
	amount?: MollieAmount | null;
	source?: MollieEntityBalanceTransferPartyResponse | null;
	destination?: MollieEntityBalanceTransferPartyResponse | null;
	/** The transfer description for initiating party. */
	description?: string | null;
	status?: MollieBalanceTransferStatus | null;
	/** The reason for the current status of the transfer, if applicable. */
	statusReason?: {
		code?: MollieBalanceTransferStatusReasonResponse | null;
		/** A description of the status reason, localized according to the transfer. */
		message?: string | null;
	} | null;
	category?: MollieBalanceTransferCategoryResponse | null;
	/** A JSON object that you can attach to a balance transfer. This can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB. */
	metadata?: Record<string, MollieJsonValue> | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is not executed (yet). */
	executedAt?: string | null;
	testmode?: MollieOauthTestmodeCreate | null;
	mode?: MollieMode | null;
};

/** The billing configuration is a singleton resource: every client has exactly one instance, reflecting the platform's invoicing setup for that client. It has no identifier of its own — its lifecycle is tied to the parent client. */
export type MollieEntityBillingConfiguration = {
	/** The identifier of the tax scheme attached to this client, or `null` if none is attached. */
	taxSchemeId?: string | null;
	/** The identifier of the invoice template attached to this client, or `null` if none is attached. */
	invoiceTemplateId?: string | null;
	/** Objects embedded via the `_embed` query string parameter, if requested and present. */
	_embedded?: {
		/** The embedded tax scheme object, present when `_embed=tax-scheme` was requested. */
		taxScheme?: MollieEntityTaxScheme | null;
		/** The embedded invoice template object, present when `_embed=invoice-template` was requested. */
		invoiceTemplate?: MollieEntityInvoiceTemplate | null;
	} | null;
};

export type MollieEntityBusinessAccount = {
	/** Indicates the response contains a business account object. Will always contain the string `business-account` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this business account. Mollie assigns this identifier at account creation time. */
	id?: MollieBusinessAccountToken | null;
	accountDetails?: MollieAccountDetails | null;
	balance?: MollieBalance | null;
	status?: MollieAccountStatus | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
};

export type MollieEntityCapability = {
	/** Always the word `capability` for this resource type. */
	resource?: string | null;
	/** A unique name for this capability like `payments` / `settlements`. */
	name?: string | null;
	status?: MollieCapabilityStatus | null;
	statusReason?: MollieCapabilityStatusReason | null;
	requirements?: Array<MollieEntityCapabilityRequirement> | null;
};

export type MollieEntityCapabilityRequirement = {
	/** The name of this requirement, referring to the task to be fulfilled by the organization to enable or re-enable the capability. The name is unique among other requirements of the same capability. Examples include `needs-data` and `process-first-payment`. */
	id?: string | null;
	status?: MollieCapabilityRequirementStatus | null;
	/** Due date until the requirement must be fulfilled, if any. The date is shown in ISO-8601 format. */
	dueDate?: string | null;
	_links?: {
		/** If known, a deep link to the Mollie dashboard of the client, where the requirement can be fulfilled. For example, where necessary documents are to be uploaded. */
		dashboard?: MollieUrl | null;
	} | null;
};

export type MollieEntityCaptureResponse = {
	/** Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`. */
	id?: MollieCaptureToken | null;
	mode?: MollieMode | null;
	/** The description of the capture. */
	description?: string | null;
	/** The amount captured. If no amount is provided, the full authorized amount is captured. */
	amount?: MollieAmountNullable | null;
	status?: MollieCaptureStatusResponse | null;
	metadata?: MollieMetadata | null;
	/** The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`. The full payment object can be retrieved via the payment URL in the `_links` object. */
	paymentId?: MolliePaymentToken | null;
	/** The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example: `shp_gNapNy9qQTUFZYnCrCF7J`. */
	shipmentId?: MollieShipmentToken | null;
	/** The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field is omitted if the capture is not settled (yet). */
	settlementId?: MollieSettlementToken | null;
	createdAt?: MollieCreatedAt | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [payment](https://docs.mollie.com/reference/get-payment) that this capture belongs to. */
		payment?: MollieUrl | null;
		/** The API resource URL of the [settlement](https://docs.mollie.com/reference/get-settlement) this capture has been settled with. Not present if not yet settled. */
		settlement?: MollieUrlNullable | null;
		/** The API resource URL of the [shipment](https://docs.mollie.com/reference/get-shipment) this capture is associated with. Not present if it isn't associated with a shipment. */
		shipment?: MollieUrlNullable | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityChargeback = {
	/** Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`. */
	id?: MollieChargebackToken | null;
	/** The amount charged back by the customer. */
	amount?: MollieAmount | null;
	/** Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments. */
	reason?: {
		/** Technical code provided by the bank. */
		code?: string | null;
		/** A more detailed human-friendly description. */
		description?: string | null;
	} | null;
	/** The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`. The full payment object can be retrieved via the payment URL in the `_links` object. */
	paymentId?: MolliePaymentToken | null;
	/** The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field is omitted if the refund is not settled (yet). */
	settlementId?: MollieSettlementToken | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the chargeback was reversed if applicable, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	reversedAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [payment](https://docs.mollie.com/reference/get-payment) that this chargeback belongs to. */
		payment?: MollieUrl | null;
		/** The API resource URL of the [settlement](https://docs.mollie.com/reference/get-settlement) this chargeback has been settled with. Not present if not yet settled. */
		settlement?: MollieUrlNullable | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityClient = {
	/** Indicates the response contains a client object. Will always contain the string `client` for this resource type. */
	resource?: string | null;
	/** The identifier uniquely referring to this client. Example: `org_12345678`. */
	id?: MollieOrganizationToken | null;
	/** The commission object. */
	commission?: {
		/** The commission count. */
		count?: number | null;
	} | null;
	/** The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	organizationCreatedAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the client's organization. */
		organization?: MollieUrl | null;
		/** The API resource URL of the client's onboarding status. */
		onboarding?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityClientLinkResponse = {
	/** Indicates the response contains a client link object. Will always contain the string `client-link` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`. */
	id?: string | null;
	/** Personal data of your customer. */
	owner?: {
		/** The email address of your customer. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
		email?: string | null;
		/** The given name (first name) of your customer. */
		givenName?: string | null;
		/** The family name (surname) of your customer. */
		familyName?: string | null;
		/** Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred language of the logged in merchant will be used and this parameter is ignored. When this parameter is omitted, the browser language will be used instead. */
		locale?: MollieLocaleResponse | null;
	} | null;
	/** Name of the organization. */
	name?: string | null;
	/** Address of the organization. */
	address?: {
		/** The street name and house number of the organization. */
		streetAndNumber?: string | null;
		/** The postal code of the organization. Required if a street address is provided and if the country has a postal code system. */
		postalCode?: string | null;
		/** The city of the organization. Required if a street address is provided. */
		city?: string | null;
		/** The country of the address in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
		country?: string | null;
	} | null;
	/** The registration number of the organization at their local chamber of commerce. */
	registrationNumber?: string | null;
	/** The VAT number of the organization, if based in the European Union. VAT numbers are verified against the international registry *VIES*. */
	vatNumber?: string | null;
	/** The legal entity type of the organization, based on its country of origin. Please refer to the [legal entity list](https://docs.mollie.com/reference/common-data-types#legal-entity) for all possible options. */
	legalEntity?: string | null;
	/** The registration office that the organization was registered at. Please refer to the [registration office list](https://docs.mollie.com/reference/common-data-types#registration-office) for all possible options. */
	registrationOffice?: string | null;
	/** The incorporation date of the organization (format `YYYY-MM-DD`) */
	incorporationDate?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The link you can send your customer to, where they can either log in and link their account, or sign up and proceed with onboarding. */
		clientLink?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityCustomerResponse = {
	/** Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`. */
	id?: MollieCustomerToken | null;
	mode?: MollieMode | null;
	/** The full name of the customer. */
	name?: string | null;
	/** The email address of the customer. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
	email?: string | null;
	/** Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if absolutely necessary. If not provided, the browser language will be used which is typically highly accurate. */
	locale?: MollieLocaleResponse | null;
	metadata?: MollieMetadata | null;
	createdAt?: MollieCreatedAt | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		dashboard?: MollieUrl | null;
		/** The API resource URL of the [payments](https://docs.mollie.com/reference/list-payments) linked to this customer. Omitted if no such payments exist (yet). */
		payments?: MollieUrlNullable | null;
		/** The API resource URL of the [mandates](https://docs.mollie.com/reference/list-mandates) linked to this customer. Omitted if no such mandates exist (yet). */
		mandates?: MollieUrlNullable | null;
		/** The API resource URL of the [subscriptions](https://docs.mollie.com/reference/list-subscriptions) linked to this customer. Omitted if no such subscriptions exist (yet). */
		subscriptions?: MollieUrlNullable | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityDispute = {
	/** Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint. */
	resource?: string | null;
	id?: MollieDisputeToken | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	/** The timestamp of the latest accepted update to the dispute. */
	updatedAt?: string | null;
	/** The deadline by which a response to the dispute is expected, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	responseDueBefore?: string | null;
	/** Details about the dispute reason. */
	reason?: {
		/** The reason code received from the payment method provider. */
		code?: string | null;
		/** A human-readable description of the dispute reason. */
		description?: string | null;
	} | null;
	status?: MollieDisputeStatus | null;
	amount?: MollieAmount | null;
	paymentId?: MolliePaymentToken | null;
	/** An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		payment?: MollieUrl | null;
		defenses?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityDisputeDefense = {
	/** Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense` for this endpoint. */
	resource?: string | null;
	id?: MollieDisputeDefenseToken | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	submitter?: MollieDefenseSubmitter | null;
	status?: MollieDefenseStatus | null;
	/** Additional information provided with the defense. */
	description?: string | null;
	/** Evidence files attached to the defense. A defense can contain up to 50 items. */
	evidence?: Array<{
		fileId?: (MollieFileToken & MollieJsonValue) | null;
		/** Description of the evidence. */
		description?: string | null;
		type?: MollieEvidenceTypeResponse | null;
	}> | null;
	/** An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityDisputeEmbedded = {
	resource?: MollieResource | null;
	id?: MollieId | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	updatedAt?: MollieUpdatedAt | null;
	responseDueBefore?: MollieResponseDueBefore | null;
	reason?: MollieReason | null;
	status?: MollieStatus | null;
	amount?: MollieAmount | null;
	paymentId?: MolliePaymentId | null;
	/** An object with the embedded resources you requested via the `embed` query string parameter. Only present when the `embed` parameter was used. */
	_embedded?: {
		/** Evidence files submitted by the customer or supplied by the payment method provider. Every file download link is single-use and expires 10 minutes after this response was generated. Fetch the dispute again with `embed=evidence` to get fresh links. */
		evidence?: Array<{
			/** Indicates the item is an evidence object. Will always contain the string `evidence`. */
			resource?: string | null;
			/** Evidence item type. */
			type?: string | null;
			/** The identifier uniquely referring to this evidence item. */
			id?: string | null;
			fileId?: MollieFileToken | null;
			/** A description supplied by the customer or payment provider. */
			description?: string | null;
			_links?: {
				download?: {
					href?: string | null;
					type?: string | null;
					expiresAt?: string | null;
				} | null;
			} | null;
		}> | null;
		resolution?: (MollieEntityDisputeResolution & MollieJsonValue) | null;
	} | null;
	_links?: MollieLinks | null;
};

export type MollieEntityDisputeResolution = {
	/** Indicates the response contains a dispute resolution object. Will always contain the string `dispute-resolution` for this endpoint. */
	resource?: string | null;
	id?: MollieDisputeResolutionToken | null;
	type?: MollieResolutionTypeResponse | null;
	outcome?: MollieResolutionOutcome | null;
	/** Additional outcome details from the payment provider or card scheme. */
	outcomeDetails?: string | null;
	createdAt?: MollieCreatedAt | null;
};

export type MollieEntityDraftTransferResponse = {
	/** Indicates the response contains a draft transfer object. Will always contain the string `business-account-draft-transfer` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer creation time. */
	id?: MollieDraftTransferToken | null;
	mode?: MollieMode | null;
	/** The IBAN of the debtor's (sender) Mollie Business Account. */
	debtorIban?: string | null;
	/** The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time. */
	debtor?: MollieDraftTransferParty | null;
	/** The creditor (recipient) of the draft transfer, including their name and account details. */
	creditor?: MollieDraftTransferParty | null;
	/** The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00. Only `EUR` is supported. */
	amount?: MollieAmount | null;
	/** A short description of the draft transfer. Once approved, this will appear on the bank statement of both the debtor and creditor. */
	description?: string | null;
	/** The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format. */
	scheduledExecutionDate?: string | null;
	status?: MollieDraftTransferStatusResponse | null;
	statusReason?: MollieDraftTransferStatusReason | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `status` is `approved`. */
	approvedAt?: string | null;
	/** The date and time the draft transfer was declined by the initiator, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is `declined-by-initiator`. */
	declinedAt?: string | null;
	/** The date and time the draft transfer was deleted via the [Cancel draft transfer](https://docs.mollie.com/reference/cancel-draft-transfer) endpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is `deleted-by-creator`. */
	deletedAt?: string | null;
	testmode?: MollieTestmodeCreate | null;
	/** Links to related resources. */
	_links?: {
		/** The URL to this draft transfer. */
		self?: {
			href?: string | null;
			type?: string | null;
		} | null;
	} | null;
};

export type MollieEntityFile = {
	/** Indicates the response contains a file object. Will always contain the string `file` for this endpoint. */
	resource?: string | null;
	id?: MollieFileToken | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	/** The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	expiresAt?: string | null;
	/** The original filename. */
	filename?: string | null;
	/** File size in bytes. */
	sizeInBytes?: number | null;
	purpose?: MollieFilePurposeResponse | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. */
	profileId?: string | null;
	status?: MollieFileStatus | null;
	/** A more detailed explanation of the file's status. It will be `null` when the status is `pending` or `accepted`. */
	statusReason?: string | null;
	/** An object with several URL objects relevant to the file. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityInvoice = {
	/** Indicates that the response contains an invoice object. Will always contain the string `invoice` for this endpoint. */
	resource?: string | null;
	id?: MollieInvoiceToken | null;
	/** The reference number of the invoice. An example value would be: `2024.10000`. */
	reference?: string | null;
	/** The VAT number to which the invoice was issued to, if applicable. */
	vatNumber?: string | null;
	status?: MollieInvoiceStatus | null;
	netAmount?: (MollieAmount & MollieJsonValue) | null;
	vatAmount?: (MollieAmount & MollieJsonValue) | null;
	grossAmount?: (MollieAmount & MollieJsonValue) | null;
	/** The collection of products which make up the invoice. */
	lines?: Array<{
		/** The administrative period in `YYYY-MM` on which the line should be booked. */
		period?: string | null;
		/** Description of the product. */
		description?: string | null;
		/** Number of products invoiced. For example, the number of payments. */
		count?: number | null;
		/** VAT percentage rate that applies to this product. */
		vatPercentage?: number | null;
		/** Line item amount excluding VAT. */
		amount?: MollieAmount | null;
	}> | null;
	/** The invoice date in `YYYY-MM-DD` format. */
	issuedAt?: string | null;
	/** The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format. */
	paidAt?: string | null;
	/** The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format. */
	dueAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		/** URL to the current invoice resource. */
		self?: MollieUrl | null;
		/** URL to a downloadable PDF of the invoice. */
		pdf?: MollieUrl | null;
		/** URL to the API documentation. */
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityInvoiceTemplate = {
	/** Indicates the response contains an invoice template object. Will always contain the string `invoice-template` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this invoice template. Mollie assigns this identifier at invoice template creation time. */
	id?: MollieInvoiceTemplateToken | null;
	/** A name to help identify this invoice template. */
	name?: string | null;
	locale?: MollieInvoiceTemplateLocaleResponse | null;
	/** A memo shown on the invoice for invoices generated with this template. */
	memo?: string | null;
	/** The delivery methods used to send invoices generated with this template. Both `email` and `e-invoice` can be requested together. */
	deliveryMethods?: Array<MollieInvoiceTemplateDeliveryMethodResponse> | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityMandateResponse = {
	/** Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`. */
	id?: MollieMandateToken | null;
	mode?: MollieMode | null;
	method?: MollieMandateMethodResponse | null;
	/** The customer's name. */
	consumerName?: string | null;
	/** The customer's IBAN. Required for SEPA Direct Debit mandates. */
	consumerAccount?: string | null;
	/** The BIC of the customer's bank. */
	consumerBic?: string | null;
	/** The customer's email address. Required for PayPal mandates. */
	consumerEmail?: string | null;
	details?: {
		/** The customer's name. Available for SEPA Direct Debit and PayPal mandates. */
		consumerName?: string | null;
		/** The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates. */
		consumerAccount?: string | null;
		/** The BIC of the customer's bank. Available for SEPA Direct Debit mandates. */
		consumerBic?: string | null;
		/** The card holder's name. Available for card mandates. */
		cardHolder?: string | null;
		/** The last four digits of the card number. Available for card mandates. */
		cardNumber?: string | null;
		/** The card's expiry date in `YYYY-MM-DD` format. Available for card mandates. */
		cardExpiryDate?: string | null;
		cardLabel?: MollieMandateDetailsCardLabelResponse | null;
		/** Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify returning customers. */
		cardFingerprint?: string | null;
	} | null;
	/** The date when the mandate was signed in `YYYY-MM-DD` format. */
	signatureDate?: string | null;
	/** A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will decline Direct Debit payments if the mandate reference is not unique. */
	mandateReference?: string | null;
	/** The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates. Must provide either this field or `payPalVaultId`, but not both. */
	paypalBillingAgreementId?: string | null;
	/** The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates. Must provide either this field or `paypalBillingAgreementId`, but not both. */
	payPalVaultId?: string | null;
	/** An array defining the eligible use cases for the mandate. This field will always be present and can contain one or both of the following values: */
	scopes?: Array<MollieMandateScopesResponse> | null;
	status?: MollieMandateStatusResponse | null;
	/** The identifier referring to the [customer](https://docs.mollie.com/reference/get-customer) this mandate was linked to. */
	customerId?: MollieCustomerToken | null;
	createdAt?: MollieCreatedAt | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [customer](https://docs.mollie.com/reference/get-customer) that this mandate belongs to. */
		customer?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityMethod = {
	/** Indicates the response contains a payment method object. Will always contain the string `method` for this endpoint. */
	resource?: string | null;
	/** The unique identifier of the payment method. When used during [payment creation](https://docs.mollie.com/reference/create-payment), the payment method selection screen will be skipped. */
	id?: MollieMethodId | null;
	/** The full name of the payment method. If a `locale` parameter is provided, the name is translated to the given locale if possible. */
	description?: string | null;
	minimumAmount?: (MollieAmount & MollieJsonValue) | null;
	/** The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null` is returned instead. */
	maximumAmount?: MollieAmountNullable | null;
	/** URLs of images representing the payment method. */
	image?: {
		/** The URL pointing to an icon of 32 by 24 pixels. */
		size1x?: string | null;
		/** The URL pointing to an icon of 64 by 48 pixels. */
		size2x?: string | null;
		/** The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can scale to any desired size without compromising visual quality. */
		svg?: string | null;
	} | null;
	status?: MollieMethodStatus | null;
	/** **Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant for iDEAL, KBC/CBC, gift cards, and vouchers. */
	issuers?: Array<{
		resource?: string | null;
		id?: string | null;
		/** The full name of the issuer. */
		name?: string | null;
		/** URLs of images representing the issuer. required: - size1x - size2x - svg */
		image?: {
			/** The URL pointing to an icon of 32 by 24 pixels. */
			size1x?: string | null;
			/** The URL pointing to an icon of 64 by 48 pixels. */
			size2x?: string | null;
			/** The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can scale to any desired size without compromising visual quality. */
			svg?: string | null;
		} | null;
	}> | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityMethodGet = MollieEntityMethod & {
	/** The unique identifier of the payment method. When used during [payment creation](https://docs.mollie.com/reference/create-payment), the payment method selection screen will be skipped. */
	id?: MollieMethodId | null;
};

export type MollieEntityOnboardingStatus = {
	/** Indicates the response contains an onboarding status object. Will always contain the string `onboarding` for this resource type. */
	resource?: string | null;
	/** The name of the organization. */
	name?: string | null;
	status?: MollieOnboardingStatus | null;
	/** Whether the organization can receive payments. */
	canReceivePayments?: boolean | null;
	/** Whether the organization can receive settlements to their external bank account. */
	canReceiveSettlements?: boolean | null;
	/** The sign up date time of the organization in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	signedUpAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** Direct link to the onboarding process in the Mollie dashboard. The merchant can be redirected to this page to complete their onboarding. */
		dashboard?: MollieUrl | null;
		/** The API resource URL of the organization. */
		organization?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityOrganization = {
	/** Indicates the response contains an organization object. Will always contain the string `organization` for this resource type. */
	resource?: string | null;
	id?: MollieOrganizationToken | null;
	/** The name of the organization. */
	name?: string | null;
	/** The email address associated with the organization. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
	email?: string | null;
	/** The preferred locale of the merchant, as set in their Mollie dashboard. */
	locale?: MollieLocaleResponse | null;
	/** The address of the organization. */
	address?: MollieAddress | null;
	/** The registration number of the organization at their local chamber of commerce. */
	registrationNumber?: string | null;
	/** The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT numbers are verified against the international registry *VIES*. The field is not present for merchants residing in other countries. */
	vatNumber?: string | null;
	vatRegulation?: MollieOrganizationVatRegulation | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** Direct link to the organization's Mollie dashboard. */
		dashboard?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityPairingCode = {
	/** Indicates the response contains a terminal pairing code object. Will always contain the string `terminal-pairing-code` for this endpoint. */
	resource?: string | null;
	/** The unique identifier of the pairing code. Example: `termpc_R7gX5Ea9bC4DkFj3G`. */
	id?: MollieTerminalPairingCodeToken | null;
	mode?: MollieMode | null;
	/** The human-readable pairing code to be entered on the terminal. This code is multi-use and will expire after the time indicated in `expiresAt`. */
	code?: string | null;
	/** The ID of the profile the terminal is being paired with. */
	profileId?: string | null;
	status?: MolliePairingCodeStatus | null;
	/** Additional pairing code data, present only when requested via the `include` parameter. */
	details?: {
		/** The QR code representation of the pairing code. */
		qrCode?: {
			height?: number | null;
			width?: number | null;
			src?: string | null;
		} | null;
	} | null;
	/** The date and time the pairing code expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Pairing codes expire 90 days after creation. After this time, the code can no longer be used to pair a terminal. */
	expiresAt?: string | null;
	/** The date and time the pairing code was revoked, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the code has not been revoked. */
	revokedAt?: string | null;
	createdAt?: MollieCreatedAt | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** A link to the profile resource that the terminal will be paired with. */
		profile?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityPaymentLink = {
	/** Indicates the response contains a payment link object. Will always contain the string `payment-link` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`. */
	id?: MolliePaymentLinkToken | null;
	mode?: MollieMode | null;
	/** A short description of the payment link. The description is visible in the Dashboard and will be shown on the customer's bank or card statement when possible. */
	description?: string | null;
	/** The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an amount. */
	amount?: MollieAmountNullable | null;
	/** The minimum amount of the payment link. This property is only allowed when there is no amount provided. The customer will be prompted to enter a value greater than or equal to the minimum amount. */
	minimumAmount?: MollieAmountNullable | null;
	/** Whether the payment link is archived. Customers will not be able to complete payments on archived payment links. */
	archived?: boolean | null;
	/** The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided, the customer will be shown a generic message after completing the payment. */
	redirectUrl?: string | null;
	/** The webhook URL where we will send payment status updates to. The webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments resulting from the payment link. The webhookUrl must be reachable from Mollie's point of view, so you cannot use… */
	webhookUrl?: string | null;
	/** Optionally provide the order lines for the payment. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the payment. Required for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`. */
	lines?: Array<MolliePaymentLineItemResponse> | null;
	/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. Required for payment method `in3`, `klarna`, `billie` and… */
	billingAddress?: MolliePaymentAddress | null;
	/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. */
	shippingAddress?: MolliePaymentAddress | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
	profileId?: string | null;
	/** Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple payments using the same link. If no value is specified, the field defaults to `false`, allowing only a single payment per link. */
	reusable?: boolean | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the payment link became paid, in ISO 8601 format. */
	paidAt?: string | null;
	/** The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front, the payment link will not expire automatically. */
	expiresAt?: string | null;
	allowedMethods?: MolliePaymentLinkMethodsResponse | null;
	/** With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie merchants. If you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this `applicationFee` parameter. If a payment on the payment link… */
	applicationFee?: {
		/** The fee that you wish to charge. Be careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge a €0.99 fee on a €1.00 payment. */
		amount?: MollieAmount | null;
		/** The description of the application fee. This will appear on settlement reports towards both you and the connected merchant. */
		description?: string | null;
	} | null;
	/** If set to `first`, a payment mandate is established right after a payment is made by the customer. Defaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment. The mandate ID can be retrieved by making a call to the [Payment Link Payments… */
	sequenceType?: MolliePaymentLinkSequenceTypeResponse | null;
	/** **Only relevant when `sequenceType` is set to `first`** The ID of the [customer](https://docs.mollie.com/reference/get-customer) the payment link is being created for. If a value is not provided, the customer will be required to input relevant information which will be used to establish a mandate after the payment is made. */
	customerId?: string | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The URL your customer should visit to make the payment. This is where you should redirect the customer to. */
		paymentLink?: MollieUrl | null;
	} | null;
};

export type MollieEntityPaymentResponse = {
	/** Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie will always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`. */
	id?: MolliePaymentToken | null;
	mode?: MollieMode | null;
	/** The description of the payment will be shown to your customer on their card or bank statement when possible. We truncate the description automatically according to the limits of the used payment method. The description is also visible in any exports you generate. We recommend you use a unique… */
	description?: string | null;
	/** The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00. You can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be retrieved using the Get method endpoint. If a tip was added for a… */
	amount?: MollieAmount | null;
	amountRefunded?: (MollieAmount & MollieJsonValue) | null;
	amountRemaining?: (MollieAmount & MollieJsonValue) | null;
	amountCaptured?: (MollieAmount & MollieJsonValue) | null;
	amountChargedBack?: (MollieAmount & MollieJsonValue) | null;
	/** The URL your customer will be redirected to after the payment process. It could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the right page referencing the order when your customer returns. The parameter is normally required, but can be… */
	redirectUrl?: string | null;
	/** The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not provided, the customer will be redirected to the `redirectUrl` instead — see above. Mollie will always give you status updates via webhooks, including for the canceled status. This… */
	cancelUrl?: string | null;
	/** The webhook URL where we will send payment status updates to. The webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment. The webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use webhook… */
	webhookUrl?: string | null;
	/** Optionally provide the order lines for the payment. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the payment. Required for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`. */
	lines?: Array<
		MolliePaymentLineItemResponse & {
			/** The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout to inform the shopper of the details for recurring products in the payments. */
			recurring?: MollieRecurringLineItem | null;
		}
	> | null;
	/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. Required for payment method `alma`, `in3`, `klarna`,… */
	billingAddress?:
		| (MolliePaymentAddress & {
				/** The name of the organization, in case the addressee is an organization. Required for payment method `billie`. */
				organizationName?: MollieJsonValue | null;
		  })
		| null;
	/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. */
	shippingAddress?: MolliePaymentAddress | null;
	/** Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale is highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser language will be used instead if supported by the payment method. You… */
	locale?: MollieLocaleResponse | null;
	/** This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This field is omitted if the country code was not detected. */
	countryCode?: string | null;
	method?: MollieJsonValue | null;
	/** **Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.** **⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information on the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**… */
	issuer?: string | null;
	/** For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT rates you have used for the order to ensure your customer's country matches the VAT country. Use this parameter to restrict the payment methods available to your customer to those… */
	restrictPaymentMethodsToCountry?: string | null;
	metadata?: MollieMetadata | null;
	captureMode?: MollieCaptureModeResponse | null;
	/** **Only relevant if you wish to manage authorization and capturing separately.** Some payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a later point either be 'captured' or canceled. By default, we charge the customer's card or bank… */
	captureDelay?: string | null;
	/** Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we can no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet). */
	captureBefore?: string | null;
	/** With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. If you use OAuth to create payments on a connected merchant's account, you can charge a fee using this `applicationFee` parameter. If the payment succeeds, the fee will be… */
	applicationFee?: {
		/** The fee that you wish to charge. Be careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge a €0.99 fee on a €1.00 payment. */
		amount?: MollieAmount | null;
		/** The description of the application fee. This will appear on settlement reports towards both you and the connected merchant. */
		description?: string | null;
	} | null;
	/** *This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.* With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. If you create payments on your own account that you want to split… */
	routing?: Array<MollieEntityPaymentRouteResponse> | null;
	/** **Only relevant for recurring payments.** Indicate which part of a recurring sequence this payment is for. Recurring payments can only take place if a mandate is available. A common way to establish such a mandate is through a `first` payment. With a `first` payment, the customer agrees to… */
	sequenceType?: MollieSequenceTypeResponse | null;
	/** If the payment was automatically created via a subscription, the ID of the [subscription](https://docs.mollie.com/reference/get-subscription) will be added to the response. */
	subscriptionId?: MollieSubscriptionToken | null;
	/** **Only relevant for recurring payments and stored cards.** When creating recurring or stored cards payments, the ID of a specific [mandate](https://docs.mollie.com/reference/get-mandate) can be supplied to indicate which of the customer's accounts should be debited. */
	mandateId?: MollieMandateToken | null;
	/** The ID of the [customer](https://docs.mollie.com/reference/get-customer) the payment is being created for. This is used primarily for recurring payments, but can also be used on regular payments to enable single-click payments. If `sequenceType` is set to `recurring`, this field is required. */
	customerId?: MollieCustomerToken | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. When using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and Organization tokens, the `profileId` is required. For more information, see [Authentication](https://docs.mollie.com/reference/authentication). */
	profileId?: MollieProfileToken | null;
	/** The identifier referring to the [settlement](https://docs.mollie.com/reference/get-settlement) this payment was settled with. */
	settlementId?: MollieSettlementToken | null;
	/** If the payment was created for an [order](https://docs.mollie.com/reference/get-order), the ID of that order will be part of the response. */
	orderId?: MollieOrderToken | null;
	status?: MolliePaymentStatus | null;
	statusReason?: MollieStatusReason | null;
	/** Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state. */
	isCancelable?: boolean | null;
	details?: MolliePaymentDetails | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is not authorized (yet). */
	authorizedAt?: string | null;
	/** The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not completed (yet). */
	paidAt?: string | null;
	/** The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not canceled (yet). */
	canceledAt?: string | null;
	/** The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no longer expire. */
	expiresAt?: string | null;
	/** The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not expire (yet). */
	expiredAt?: string | null;
	/** The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail (yet). */
	failedAt?: string | null;
	/** The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect as omitting the field. */
	dueDate?: string | null;
	/** Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, allowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. */
	storeCredentials?: boolean | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The URL your customer should visit to make the payment. This is where you should redirect the customer to. */
		checkout?: MollieUrl | null;
		/** The deeplink URL to the app of the payment method. Currently only available for `bancontact`. */
		mobileAppCheckout?: MollieUrl | null;
		/** For test mode payments in certain scenarios, a hosted interface is available to help you test different payment states. Firstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these payments are executed without any user interaction. Secondly, for paid… */
		changePaymentState?: MollieUrlNullable | null;
		/** Direct link to the payment in the Mollie Dashboard. */
		dashboard?: MollieUrl | null;
		/** The API resource URL of the [refunds](https://docs.mollie.com/reference/list-payment-refunds) that belong to this payment. */
		refunds?: MollieUrl | null;
		/** The API resource URL of the [chargebacks](https://docs.mollie.com/reference/list-payment-chargebacks) that belong to this payment. */
		chargebacks?: MollieUrl | null;
		/** The API resource URL of the [captures](https://docs.mollie.com/reference/list-payment-captures) that belong to this payment. */
		captures?: MollieUrl | null;
		/** The API resource URL of the [settlement](https://docs.mollie.com/reference/get-settlement) this payment has been settled with. Not present if not yet settled. */
		settlement?: MollieUrl | null;
		/** The API resource URL of the [customer](https://docs.mollie.com/reference/get-customer). */
		customer?: MollieUrl | null;
		/** The API resource URL of the [mandate](https://docs.mollie.com/reference/get-mandate). */
		mandate?: MollieUrl | null;
		/** The API resource URL of the [subscription](https://docs.mollie.com/reference/get-subscription). */
		subscription?: MollieUrl | null;
		/** The API resource URL of the [order](https://docs.mollie.com/reference/get-order) this payment was created for. Not present if not created for an order. */
		order?: MollieUrl | null;
		/** The API resource URL of the [terminal](https://docs.mollie.com/reference/get-terminal) this payment was created for. Only present for point-of-sale payments. */
		terminal?: MollieUrl | null;
		documentation?: MollieUrl | null;
		/** Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was successful). */
		status?: MollieUrl | null;
		/** Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy bank transfer. */
		payOnline?: MollieUrl | null;
	} | null;
};

export type MollieEntityPaymentRouteResponse = {
	/** Indicates the response contains a route object. Will always contain the string `route` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this route. Mollie will always refer to the route by this ID. Example: `rt_5B8cwPMGnU6qLbRvo7qEZo`. */
	id?: MollieRouteToken | null;
	mode?: MollieMode | null;
	/** The portion of the total payment amount being routed. Currently only `EUR` payments can be routed. */
	amount?: MollieAmount | null;
	/** The destination of this portion of the payment. */
	destination?: {
		type?: MollieRouteDestinationTypeResponse | null;
		/** Required for destination type `organization`. The ID of the connected organization the funds should be routed to. */
		organizationId?: MollieOrganizationToken | null;
	} | null;
	/** The date and time when the route was created. The date is given in ISO 8601 format. */
	createdAt?: string | null;
	/** Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The date must be given in `YYYY-MM-DD` format. If no date is given, the funds become available to the connected merchant as soon as the payment succeeds. */
	releaseDate?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [payment](https://docs.mollie.com/reference/get-payment) that belong to this route. */
		payment?: MollieUrl | null;
	} | null;
};

export type MollieEntityPayoutResponse = {
	/** Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time. Mollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`. */
	id?: string | null;
	/** The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`. */
	balanceId?: string | null;
	/** The amount to pay out. When omitted from the request, the full available balance minus any configured balance reserve is paid out. Merchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out the full available balance. The value in the response reflects… */
	amount?: MollieAmountNullable | null;
	/** The description that will appear on the bank statement for this payout. */
	description?: string | null;
	status?: MolliePayoutStatus | null;
	statusReason?: MolliePayoutStatusReason | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. This is the moment Mollie attempted to reserve the funds on the balance. */
	initiatedAt?: string | null;
	/** The date and time the payout was sent to the destination bank account, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet. */
	completedAt?: string | null;
	/** The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout was not canceled. */
	canceledAt?: string | null;
	mode?: MollieMode | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		/** The URL to the current resource. */
		self?: MollieUrl | null;
		/** The URL to the documentation of the current resource. */
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityPermission = {
	/** Indicates the response contains a permission object. Will always contain the string `permission` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this permission. Example: `payments.read`. */
	id?: MolliePermissionToken | null;
	/** A short description of what kind of access the permission enables. */
	description?: string | null;
	/** Whether this permission is granted to the app by the organization. */
	granted?: boolean | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityProfileResponse = {
	/** Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`. */
	id?: string | null;
	mode?: MollieMode | null;
	/** The profile's name, this will usually reflect the trade name or brand name of the profile's website or application. */
	name?: string | null;
	/** The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are allowed. */
	website?: string | null;
	/** The email address associated with the profile's trade name or brand. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
	email?: string | null;
	/** The phone number associated with the profile's trade name or brand. */
	phone?: string | null;
	/** The products or services offered by the profile's website or application. */
	description?: string | null;
	/** A list of countries where you expect that the majority of the profile's customers reside, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	countriesOfActivity?: Array<string> | null;
	/** The industry associated with the profile's trade name or brand. Please refer to the [business category list](https://docs.mollie.com/reference/common-data-types#business-category) for all possible options. */
	businessCategory?: string | null;
	status?: MollieProfileStatusResponse | null;
	/** Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved automatically, unless a switch to a live profile has been requested. The review object will therefore usually be `null` in test mode. */
	review?: {
		status?: MollieProfileReviewStatusResponse | null;
	} | null;
	createdAt?: MollieCreatedAt | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** Link to the profile in the Mollie dashboard. */
		dashboard?: MollieUrl | null;
		/** The API resource URL of the chargebacks that belong to this profile. */
		chargebacks?: MollieUrl | null;
		/** The API resource URL of the methods that are enabled for this profile. */
		methods?: MollieUrl | null;
		/** The API resource URL of the payments that belong to this profile. */
		payments?: MollieUrl | null;
		/** The API resource URL of the refunds that belong to this profile. */
		refunds?: MollieUrl | null;
		/** The hosted checkout preview URL. You need to be logged in to access this page. */
		checkoutPreviewUrl?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityRefundResponse = {
	/** Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie will always refer to the refund by this ID. Example: `re_4qqhO89gsT`. */
	id?: MollieRefundToken | null;
	mode?: MollieMode | null;
	/** The description of the refund that may be shown to your customer, depending on the payment method used. */
	description?: string | null;
	/** The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment amount. */
	amount?: MollieAmount | null;
	metadata?: MollieMetadata | null;
	/** The unique identifier of the payment this refund was created for. The full payment object can be retrieved via the payment URL in the `_links` object. */
	paymentId?: MolliePaymentToken | null;
	/** The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet). */
	settlementId?: MollieSettlementToken | null;
	status?: MollieRefundStatusResponse | null;
	createdAt?: MollieCreatedAt | null;
	externalReference?: {
		type?: MollieRefundExternalReferenceTypeResponse | null;
		/** Unique reference from the payment provider */
		id?: string | null;
	} | null;
	/** *This feature is only available to marketplace operators.* With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants, by providing the `routing` object during [payment creation](https://docs.mollie.com/reference/create-payment). When creating refunds for these *routed*… */
	reverseRouting?: boolean | null;
	/** *This feature is only available to marketplace operators.* When creating refunds for *routed* payments, by default the full amount is deducted from your balance. If you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount needs to be reversed… */
	routingReversals?: Array<{
		/** The amount that will be pulled back. */
		amount?: MollieAmount | null;
		/** Where the funds will be pulled back from. */
		source?: {
			type?: MollieRefundRoutingReversalsSourceTypeResponse | null;
			/** Required for source type `organization`. The ID of the connected organization the funds should be pulled back from. */
			organizationId?: MollieOrganizationToken | null;
		} | null;
	}> | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [payment](https://docs.mollie.com/reference/get-payment) that this refund belongs to. */
		payment?: MollieUrl | null;
		/** The API resource URL of the [settlement](https://docs.mollie.com/reference/get-settlement) this refund has been settled with. Not present if not yet settled. */
		settlement?: MollieUrlNullable | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityReport = {
	/** Indicates the response contains a report object. Will always contain the string `report` for this endpoint. */
	resource?: string | null;
	id?: (MollieReportToken & MollieJsonValue) | null;
	reportType?: MollieReportTypeResponse | null;
	/** The start date of the report period. Only present for date-range report types. */
	fromDate?: string | null;
	/** The end date of the report period. Only present for date-range report types. */
	untilDate?: string | null;
	status?: MollieReportStatus | null;
	statusReason?: MollieReportStatusReason | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the report finished generating, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only present when `status` is `completed`. */
	completedAt?: string | null;
	/** The date and time the report failed to generate, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only present when `status` is `failed`. */
	failedAt?: string | null;
	/** The date and time the `_links.download` link expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only present when `status` is `completed`. */
	downloadExpiresAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		download?: (MollieUrl & MollieJsonValue) | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityRoute = {
	/** Indicates the response contains a route object. Will always contain the string `route` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie will always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`. */
	id?: MollieConnectRouteToken | null;
	/** The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`. The full payment object can be retrieved via the payment URL in the `_links` object. */
	paymentId?: MolliePaymentToken | null;
	/** The amount of the route. That amount that will be routed to the specified destination. */
	amount?: MollieAmount | null;
	/** The description of the route. This description is shown in the reports. */
	description?: string | null;
	/** The destination of the route. */
	destination?: {
		type?: MollieRouteDestinationTypeResponse | null;
		/** Required for destination type `organization`. The ID of the connected organization the funds should be routed to. */
		organizationId?: MollieOrganizationToken | null;
	} | null;
	testmode?: MollieTestmodeCreate | null;
	createdAt?: MollieCreatedAt | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
		payment?: MollieUrl | null;
	} | null;
};

export type MollieEntitySalesInvoiceResponse = {
	/** Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`. */
	id?: MollieSalesInvoiceToken | null;
	mode?: MollieMode | null;
	testmode?: MollieTestmodeCreate | null;
	/** When issued, an invoice number will be set for the sales invoice. */
	invoiceNumber?: string | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
	profileId?: string | null;
	status?: string | null;
	eInvoiceStatus?: MollieSalesInvoiceEInvoiceStatus | null;
	vatScheme?: MollieSalesInvoiceVatSchemeResponse | null;
	vatMode?: MollieSalesInvoiceVatModeResponse | null;
	/** A free-form memo you can set on the invoice, and will be shown on the invoice PDF. */
	memo?: string | null;
	/** Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. */
	metadata?: Record<string, MollieJsonValue> | null;
	paymentTerm?: MollieSalesInvoicePaymentTermResponse | null;
	/** Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the provided details. Required for `paid` status. */
	paymentDetails?: MollieJsonValue | null;
	/** Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the recipient with the provided `subject` and `body`. Required for `issued` status. */
	emailDetails?: MollieSalesInvoiceEmailDetails | null;
	/** The identifier referring to the [customer](https://docs.mollie.com/reference/get-customer) you want to attempt an automated payment for. If provided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`. */
	customerId?: string | null;
	/** The identifier referring to the [mandate](https://docs.mollie.com/reference/get-mandate) you want to use for the automated payment. If provided, `customerId` becomes required as well. Only allowed for invoices with status `paid`. */
	mandateId?: string | null;
	/** An identifier tied to the recipient data. This should be a unique value based on data your system contains, so that both you and us know who we're referring to. It is a value you provide to us so that recipient management is not required to send a first invoice to a recipient. */
	recipientIdentifier?: string | null;
	recipient?: MollieSalesInvoiceRecipientResponse | null;
	/** Provide the line items for the invoice. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the invoice. */
	lines?: Array<MollieSalesInvoiceLineItemResponse> | null;
	/** The discount to be applied to the entire invoice, applied on top of any line item discounts. */
	discount?: MollieSalesInvoiceDiscountResponse | null;
	/** This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed after the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the recipient. E-invoicing is only available for merchants based in Belgium, Germany, and the… */
	isEInvoice?: boolean | null;
	amountDue?: (MollieAmount & MollieJsonValue) | null;
	subtotalAmount?: (MollieAmount & MollieJsonValue) | null;
	totalAmount?: (MollieAmount & MollieJsonValue) | null;
	totalVatAmount?: (MollieAmount & MollieJsonValue) | null;
	discountedSubtotalAmount?: (MollieAmount & MollieJsonValue) | null;
	createdAt?: MollieCreatedAt | null;
	/** If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	issuedAt?: string | null;
	/** If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	paidAt?: string | null;
	/** If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	dueAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The URL your customer should visit to make payment for the invoice. This is where you should redirect the customer to unless the `status` is set to `paid`. */
		invoicePayment?: MollieUrl | null;
		/** The URL the invoice is available at, if generated. */
		pdfLink?: MollieUrl | null;
		documentation?: MollieUrl | null;
		next?: MollieUrl | null;
		previous?: MollieUrl | null;
	} | null;
};

export type MollieEntitySession2 = Record<string, MollieJsonValue>;

export type MollieEntitySessionResponse = {
	/** The resource type of the object. */
	resource?: string | null;
	/** The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout Session creation time. Mollie will always refer to the Checkout Session by this ID. Example: `sess_5B8cwPMGnU6qLbRvo7qEZo`. */
	id?: MollieSessionToken | null;
	mode?: MollieMode | null;
	/** The client access token for the Checkout Session. Use the client access token to initialize Mollie Components. */
	clientAccessToken?: string | null;
	status?: MollieSessionStatus | null;
	amount?: MollieAmount | null;
	/** A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process. Any payment created for the Checkout Session will use the same description. */
	description?: string | null;
	/** List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the Checkout Session's amount. All lines must have the same currency as the Checkout Session. */
	lines?: Array<MollieSessionLineItemResponse> | null;
	/** The URL your customer will be redirected to after the payment process. It could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the right page referencing the order when your customer returns. */
	redirectUrl?: string | null;
	/** > 🚧 Private beta > > This property is currently in private beta, and the final specification may still change. Declare which customer details should be collected during checkout. Mollie can collect these details for you with the Express Component and returns them on the Checkout Session's and… */
	requiredCustomerDetails?: Array<MollieSessionRequiredCustomerDetailsResponse> | null;
	/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. */
	billingAddress?: MolliePaymentAddress | null;
	/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. */
	shippingAddress?: MolliePaymentAddress | null;
	/** > 🚧 Private beta > > This property is currently in private beta, and the final specification may still change. Shipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both. The `lines` of the Checkout Session must not contain a line with type `shipping_fee`.… */
	shipping?: {
		/** A fixed list of shipping options to show your customer during checkout. Use `callbackUrl` instead if your options depend on the customer's shipping address. */
		options?: Array<{
			/** The name of the shipping option, as shown to your customer. */
			description?: string | null;
			/** Your own identifier for the shipping option. */
			reference?: string | null;
			amount?: MollieAmount | null;
		}> | null;
		/** The URL Mollie calls to retrieve shipping options whenever your customer selects or changes their shipping address. Requires `https://` for live mode. In test mode, `http://` is also allowed. See the [shipping options… */
		callbackUrl?: string | null;
	} | null;
	/** The ID of the [customer](https://docs.mollie.com/reference/get-customer) the Checkout Session is being created for. This is used primarily for recurring payments, but can also be used on regular payments to enable single-click payments. If `sequenceType` is set to `first`, this field is required. */
	customerId?: MollieCustomerToken | null;
	/** **Only relevant for recurring payments.** Indicate if this Checkout Session is used for a one-off or a first of a recurring payment. With a `first` payment, the customer agrees to automatic recurring charges taking place on their account in the future. Defaults to `oneoff`, which is a regular… */
	sequenceType?: MollieSessionSequenceTypeResponse | null;
	/** Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. Any payment created for the Checkout Session will use the same metadata. */
	metadata?: Record<string, MollieJsonValue> | null;
	payment?: {
		/** The webhook URL where we will send payment status updates to. This URL will be automatically set as the webhook URL for all payments created for this Checkout Session. */
		webhookUrl?: string | null;
	} | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. When using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and Organization tokens, the `profileId` is required. For more information, see [Authentication](https://docs.mollie.com/reference/authentication). */
	profileId?: MollieProfileToken | null;
	testmode?: MollieTestmodeCreate | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Omitted if the Checkout Session has not expired. */
	expiredAt?: string | null;
	/** The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Omitted if the Checkout Session has not been completed. */
	completedAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieEntitySettlement = MollieEntitySettlementBase & {
	id?: MollieSettlementId | null;
	_links?: MollieSettlementLinks | null;
};

export type MollieEntitySettlementBase = {
	/** Indicates the response contains a settlement object. Will always contain the string `settlement` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this settlement. */
	id?: string | null;
	createdAt?: MollieCreatedAt | null;
	/** The settlement's bank reference, as found in your Mollie account and on your bank statement. */
	reference?: string | null;
	/** The date on which the settlement was settled, in ISO 8601 format. For an [open settlement](https://docs.mollie.com/reference/get-open-settlement) or for the [next settlement](https://docs.mollie.com/reference/get-next-settlement), no settlement date is available. */
	settledAt?: string | null;
	status?: MollieSettlementStatus | null;
	amount?: (MollieAmount & MollieJsonValue) | null;
	/** The balance token that the settlement was settled to. */
	balanceId?: MollieBalanceToken | null;
	/** The ID of the oldest invoice created for all the periods, if the invoice has been created yet. */
	invoiceId?: MollieInvoiceToken | null;
	/** For bookkeeping purposes, the settlement includes an overview of transactions included in the settlement. These transactions are grouped into 'period' objects — one for each calendar month. For example, if a settlement includes funds from 15 April until 4 May, it will include two period objects.… */
	periods?: Record<
		string,
		Record<
			string,
			{
				/** An array of cost objects, describing the fees withheld for each payment method during this period. */
				costs?: Array<{
					/** A description of the cost subtotal */
					description?: string | null;
					method?: MollieSettlementMethod | null;
					/** The number of fees */
					count?: number | null;
					/** The service rates, further divided into `fixed` and `percentage` costs. For pass-through fees, which are charged by an external party rather than at an agreed Mollie rate, both `fixed` and `percentage` are `null`. */
					rate?: {
						fixed?: MollieAmountNullable | null;
						percentage?: string | null;
					} | null;
					/** The net total cost, i.e. excluding VAT */
					amountNet?: MollieAmount | null;
					/** The applicable VAT */
					amountVat?: MollieAmountNullable | null;
					/** The gross total cost, i.e. including VAT */
					amountGross?: MollieAmount | null;
				}> | null;
				/** An array of revenue objects containing the total revenue for each payment method during this period. */
				revenue?: Array<{
					/** A description of the revenue subtotal */
					description?: string | null;
					method?: MollieSettlementMethod | null;
					/** The number of payments */
					count?: number | null;
					/** The net total of received funds, i.e. excluding VAT */
					amountNet?: MollieAmount | null;
					/** The applicable VAT */
					amountVat?: MollieAmountNullable | null;
					/** The gross total of received funds, i.e. including VAT */
					amountGross?: MollieAmount | null;
				}> | null;
				/** The ID of the invoice created for this period, if the invoice has been created already. */
				invoiceId?: MollieInvoiceToken | null;
				/** The invoice reference, if the invoice has been created already. */
				invoiceReference?: string | null;
			}
		>
	> | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: Record<string, MollieJsonValue> | null;
};

export type MollieEntitySubscription = {
	/** Indicates the response contains a subscription object. Will always contain the string `subscription` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`. */
	id?: MollieSubscriptionToken | null;
	mode?: MollieMode | null;
	status?: MollieSubscriptionStatusResponse | null;
	/** The amount for each individual payment that is charged with this subscription. For example, for a monthly subscription of €10, the subscription amount should be set to €10. */
	amount?: MollieAmount | null;
	/** Total number of payments for the subscription. Once this number of payments is reached, the subscription is considered completed. Test mode subscriptions will get canceled automatically after 10 payments. */
	times?: number | null;
	/** Number of payments left for the subscription. */
	timesRemaining?: number | null;
	/** Interval to wait between payments, for example `1 month` or `14 days`. The maximum interval is one year (`12 months`, `52 weeks`, or `365 days`). Possible values: `... days`, `... weeks`, `... months`. */
	interval?: string | null;
	/** The start date of the subscription in `YYYY-MM-DD` format. */
	startDate?: string | null;
	/** The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled, this parameter will not be returned. */
	nextPaymentDate?: string | null;
	/** The subscription's description will be used as the description of the resulting individual payments and so showing up on the bank statement of the consumer. **Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions. */
	description?: string | null;
	method?: MollieSubscriptionMethodResponse | null;
	/** With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. Setting an application fee on the subscription will ensure this fee is charged on each individual payment. Refer to the `applicationFee` parameter on the [Get payment… */
	applicationFee?: {
		amount?: MollieAmount | null;
		description?: string | null;
	} | null;
	/** Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. Any metadata added to the subscription will be automatically forwarded… */
	metadata?: MollieMetadata | null;
	/** We will call this URL for any payment status changes of payments resulting from this subscription. This webhook will receive **all** events for the subscription's payments. This may include payment failures as well. Be sure to verify the payment's subscription ID and its status. */
	webhookUrl?: string | null;
	/** The customer this subscription belongs to. */
	customerId?: MollieCustomerToken | null;
	/** The mandate used for this subscription, if any. */
	mandateId?: MollieMandateToken | null;
	createdAt?: MollieCreatedAt | null;
	/** The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the subscription is not canceled (yet). */
	canceledAt?: string | null;
	profileId?: MollieProfileToken | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [customer](https://docs.mollie.com/reference/get-customer) this subscription was created for. */
		customer?: MollieUrl | null;
		/** The API resource URL of the [mandate](https://docs.mollie.com/reference/get-mandate) this subscription was created for. */
		mandate?: MollieUrlNullable | null;
		/** The API resource URL of the [profile](https://docs.mollie.com/reference/get-profile) this subscription was created for. */
		profile?: MollieUrl | null;
		/** The API resource URL of the [payments](https://docs.mollie.com/reference/list-payments) created for this subscription. Omitted if no such payments exist (yet). */
		payments?: MollieUrlNullable | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityTaxScheme = {
	/** Indicates the response contains a tax scheme object. Will always contain the string `tax-scheme` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this tax scheme. Mollie assigns this identifier at tax scheme creation time. */
	id?: MollieTaxSchemeToken | null;
	/** The VAT configuration for the `transactionFees` group of billable variants. */
	transactionFees?: {
		/** An optional note explaining this group's VAT configuration, for example the reason for a tax exemption. */
		description?: string | null;
		/** The VAT rules applied to this group of billable variants. */
		vat?: {
			treatment?: MollieTaxSchemeVatTreatmentResponse | null;
			/** The VAT rate as a numeric string, with up to two decimal places. */
			rate?: string | null;
		} | null;
	} | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityTerminal = {
	/** Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`. */
	id?: MollieTerminalToken | null;
	mode?: MollieMode | null;
	/** A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the description is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it may be visible on the device itself depending on the device. */
	description?: string | null;
	status?: MollieTerminalStatus | null;
	brand?: MollieTerminalBrand | null;
	model?: MollieTerminalModel | null;
	/** The serial number of the terminal. The serial number is provided at terminal creation time. */
	serialNumber?: string | null;
	/** The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a specific currency, chosen during setup. */
	currency?: string | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
	profileId?: MollieProfileToken | null;
	createdAt?: MollieCreatedAt | null;
	/** The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updatedAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityTransferResponse = {
	/** Indicates the response contains a transfer object. Will always contain the string `business-account-transfer` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time. */
	id?: MollieBusinessAccountTransferToken | null;
	mode?: MollieMode | null;
	/** The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer. */
	debtorIban?: string | null;
	/** The debtor (sender) of the transfer, including their name and account details. */
	debtor?: MollieTransferParty | null;
	/** The creditor (recipient) of the transfer, including their name and account details. */
	creditor?: MollieTransferParty | null;
	/** The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00. Only `EUR` is supported for SEPA transfers. */
	amount?: MollieAmount | null;
	/** A short description of the transfer. This will appear on the bank statement of both the debtor and creditor. It must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`. Constraints: - Cannot be solely a… */
	description?: string | null;
	/** The identifier of the corresponding transaction in the business accounts transaction resource. */
	businessAccountTransactionId?: MollieBusinessAccountTransactionToken | null;
	transferScheme?: MollieTransferSchemeResponse | null;
	creditDebitIndicator?: MollieCreditDebitIndicator | null;
	status?: MollieTransferStatus | null;
	/** A chronological list of status transitions the transfer has gone through. */
	statusHistory?: Array<MollieStatusHistoryEntryResponse> | null;
	createdAt?: MollieCreatedAt | null;
	statusReason?: MollieStatusReason2 | null;
	metadata?: MollieMetadata | null;
	testmode?: MollieTestmodeCreate | null;
};

export type MollieEntityUnmatchedCreditTransfer = {
	/** Indicates the response contains an unmatched credit transfer object. Will always contain the string `unmatched-credit-transfer` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this unmatched credit transfer. */
	id?: MollieUnmatchedCreditTransferToken | null;
	profileId?: MollieProfileToken | null;
	amount?: MollieAmount | null;
	/** Details about the sender of the credit transfer. */
	source?: {
		/** The format of the source account. Currently always `iban`. */
		format?: string | null;
		/** The name of the account holder who sent the unmatched credit transfer. */
		accountHolderName?: string | null;
		/** The IBAN of the sender's bank account. */
		iban?: string | null;
		/** The BIC of the sender's bank. */
		bic?: string | null;
	} | null;
	/** Remittance information provided with the unmatched credit transfer. */
	remittanceInformation?: {
		/** Unstructured remittance information, such as a free-text payment description. */
		unstructured?: string | null;
		/** Structured references provided with the unmatched credit transfer. */
		references?: {
			/** The creditor reference. */
			creditorReference?: string | null;
			/** The end-to-end identifier. */
			endToEndId?: string | null;
		} | null;
	} | null;
	/** The status of the unmatched credit transfer. */
	status?: MollieUnmatchedCreditTransferStatus | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time at which the unmatched credit transfer expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	expiresAt?: string | null;
	/** The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`. */
	paymentIds?: Array<MolliePaymentToken> | null;
	/** Links to related resources. */
	_links?: {
		/** The URL to this unmatched credit transfer. */
		self?: {
			href?: string | null;
			type?: string | null;
		} | null;
		/** The URL to the documentation of this endpoint. */
		documentation?: {
			href?: string | null;
			type?: string | null;
		} | null;
	} | null;
};

export type MollieEntityUnmatchedCreditTransferAction = {
	/** The resource type of the object. */
	resource?: string | null;
	/** The identifier uniquely referring to this unmatched credit transfer action. */
	id?: MollieUnmatchedCreditTransferActionToken | null;
	/** The identifier of the unmatched credit transfer this action belongs to. */
	unmatchedCreditTransferId?: MollieUnmatchedCreditTransferToken | null;
	/** The action performed on the unmatched credit transfer. */
	action?: MollieUnmatchedCreditTransferActionType | null;
	/** The current status of the action. */
	status?: MollieUnmatchedCreditTransferActionStatus | null;
	createdAt?: MollieCreatedAt | null;
	/** Additional details about the action. */
	details?: {
		/** The IDs of the payments matched to the unmatched credit transfer. */
		paymentIds?: Array<MolliePaymentToken> | null;
	} | null;
	/** Links to related resources. */
	_links?: {
		/** The URL to this action. */
		self?: {
			href?: string | null;
			type?: string | null;
		} | null;
		/** The URL to the documentation of this endpoint. */
		documentation?: {
			href?: string | null;
			type?: string | null;
		} | null;
	} | null;
};

export type MollieEntityWebhook = {
	/** Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this subscription. */
	id?: string | null;
	/** The subscription's events destination. */
	url?: string | null;
	/** The identifier uniquely referring to the profile that created the subscription. */
	profileId?: string | null;
	/** The subscription's date time of creation. */
	createdAt?: string | null;
	/** The subscription's name. */
	name?: string | null;
	/** The events types that are subscribed. */
	eventTypes?: Array<MollieWebhookEventTypesResponse> | null;
	status?: MollieWebhookStatus | null;
	mode?: MollieMode | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieEntityWebhookEvent = {
	/** Indicates the response contains a webhook event object. Will always contain the string `event` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this event. */
	id?: string | null;
	type?: MollieWebhookEventTypesResponse | null;
	/** The entity token that triggered the event */
	entityId?: string | null;
	/** The event's date time of creation. */
	createdAt?: string | null;
	/** Full payload of the event. */
	_embedded?: {
		entity?:
			| (
					| MolliePaymentResponse
					| MollieRefundResponse
					| MollieEntityChargeback
					| MollieCaptureResponse
					| MolliePaymentLinkResponse
					| MollieEntityPayoutResponse
					| MollieSalesInvoiceResponse
					| MollieTransferResponse
					| MollieDraftTransferResponse
					| MollieBusinessAccountResponse
					| MollieEntityDispute
					| MollieEntityFile
			  )
			| null;
	} | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
		/** The API resource URL of the entity that this event belongs to. */
		entity?: MollieUrl | null;
	} | null;
};

/** The type of evidence attached to a dispute defense. */
export type MollieEvidenceTypeResponse = string;

/** The purpose of the file. */
export type MollieFilePurposeResponse = string;

/** The current status of the file. */
export type MollieFileStatus = string;

export type MollieFileToken = string;

export type MollieGiftcard = {
	/** Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this endpoint. */
	resource?: string | null;
	/** The unique identifier of the payment method issuer. */
	id?: string | null;
	/** The full name of the payment method issuer. */
	description?: string | null;
	status?: MollieMethodIssuerStatus | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

export type MollieId = MollieDisputeToken;

/** Status of the invoice. */
export type MollieInvoiceStatus = string;

/** An atomic delivery method used to send invoices generated with this template. */
export type MollieInvoiceTemplateDeliveryMethodResponse = string;

/** The locale used for invoices generated with this template. */
export type MollieInvoiceTemplateLocaleResponse = string;

export type MollieInvoiceTemplateToken = string;

export type MollieInvoiceToken = string;

export type MollieLineCategoriesResponse = string;

export type MollieListCaptureResponse = MollieListEntityCapture;

/** The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result as well. The maximum number of items per result set is controlled by the `limit` property provided in the request. The default limit is 50 items. */
export type MollieListCount = number;

export type MollieListCustomerResponse = MollieListEntityCustomer &
	Record<string, MollieJsonValue>;

export type MollieListEntityBalance = {
	/** Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this balance. */
	id?: MollieBalanceToken | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	/** The balance's ISO 4217 currency code. */
	currency?: MollieCurrencies | null;
	/** The description or name of the balance. Can be used to denote the purpose of the balance. */
	description?: string | null;
	status?: MollieBalanceStatus | null;
	transferFrequency?: MollieBalanceTransferFrequency | null;
	transferThreshold?: (MollieAmount & MollieJsonValue) | null;
	/** The transfer reference set to be included in all the transfers for this balance. */
	transferReference?: string | null;
	/** The destination where the available amount will be automatically transferred to according to the configured transfer frequency. */
	transferDestination?: {
		type?: MollieBalanceTransferDestinationType | null;
		/** The configured bank account number of the beneficiary the balance amount is to be transferred to. */
		bankAccount?: string | null;
		/** The full name of the beneficiary the balance amount is to be transferred to. */
		beneficiaryName?: string | null;
	} | null;
	availableAmount?: (MollieAmount & MollieJsonValue) | null;
	pendingAmount?: (MollieAmount & MollieJsonValue) | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityCapture = {
	/** Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`. */
	id?: MollieCaptureToken | null;
	mode?: MollieMode | null;
	/** The description of the capture. */
	description?: string | null;
	/** The amount captured. If no amount is provided, the full authorized amount is captured. */
	amount?: MollieAmountNullable | null;
	status?: MollieCaptureStatusResponse | null;
	metadata?: MollieMetadata | null;
	/** The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`. The full payment object can be retrieved via the payment URL in the `_links` object. */
	paymentId?: MolliePaymentToken | null;
	/** The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example: `shp_gNapNy9qQTUFZYnCrCF7J`. */
	shipmentId?: MollieShipmentToken | null;
	/** The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field is omitted if the capture is not settled (yet). */
	settlementId?: MollieSettlementToken | null;
	createdAt?: MollieCreatedAt | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [payment](https://docs.mollie.com/reference/get-payment) that this capture belongs to. */
		payment?: MollieUrl | null;
		/** The API resource URL of the [settlement](https://docs.mollie.com/reference/get-settlement) this capture has been settled with. Not present if not yet settled. */
		settlement?: MollieUrlNullable | null;
		/** The API resource URL of the [shipment](https://docs.mollie.com/reference/get-shipment) this capture is associated with. Not present if it isn't associated with a shipment. */
		shipment?: MollieUrlNullable | null;
	} | null;
};

export type MollieListEntityChargeback = {
	/** Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`. */
	id?: MollieChargebackToken | null;
	/** The amount charged back by the customer. */
	amount?: MollieAmount | null;
	/** Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments. */
	reason?: {
		/** Technical code provided by the bank. */
		code?: string | null;
		/** A more detailed human-friendly description. */
		description?: string | null;
	} | null;
	/** The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`. The full payment object can be retrieved via the payment URL in the `_links` object. */
	paymentId?: MolliePaymentToken | null;
	/** The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field is omitted if the refund is not settled (yet). */
	settlementId?: MollieSettlementToken | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the chargeback was reversed if applicable, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	reversedAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [payment](https://docs.mollie.com/reference/get-payment) that this chargeback belongs to. */
		payment?: MollieUrl | null;
		/** The API resource URL of the [settlement](https://docs.mollie.com/reference/get-settlement) this chargeback has been settled with. Not present if not yet settled. */
		settlement?: MollieUrlNullable | null;
	} | null;
};

export type MollieListEntityClient = {
	/** Indicates the response contains a client object. Will always contain the string `client` for this resource type. */
	resource?: string | null;
	/** The identifier uniquely referring to this client. Example: `org_12345678`. */
	id?: MollieOrganizationToken | null;
	/** The commission object. */
	commission?: {
		/** The commission count. */
		count?: number | null;
	} | null;
	/** The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	organizationCreatedAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the client's organization. */
		organization?: MollieUrl | null;
		/** The API resource URL of the client's onboarding status. */
		onboarding?: MollieUrl | null;
	} | null;
};

export type MollieListEntityCustomer = {
	/** Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`. */
	id?: MollieCustomerToken | null;
	mode?: MollieMode | null;
	/** The full name of the customer. */
	name?: string | null;
	/** The email address of the customer. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
	email?: string | null;
	/** Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if absolutely necessary. If not provided, the browser language will be used which is typically highly accurate. */
	locale?: MollieLocaleResponse | null;
	metadata?: MollieMetadata | null;
	createdAt?: MollieCreatedAt | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		dashboard?: MollieUrl | null;
		/** The API resource URL of the [payments](https://docs.mollie.com/reference/list-payments) linked to this customer. Omitted if no such payments exist (yet). */
		payments?: MollieUrlNullable | null;
		/** The API resource URL of the [mandates](https://docs.mollie.com/reference/list-mandates) linked to this customer. Omitted if no such mandates exist (yet). */
		mandates?: MollieUrlNullable | null;
		/** The API resource URL of the [subscriptions](https://docs.mollie.com/reference/list-subscriptions) linked to this customer. Omitted if no such subscriptions exist (yet). */
		subscriptions?: MollieUrlNullable | null;
	} | null;
};

export type MollieListEntityDispute = {
	/** Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint. */
	resource?: string | null;
	id?: MollieDisputeToken | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	/** The timestamp of the latest accepted update to the dispute. */
	updatedAt?: string | null;
	/** The deadline by which a response to the dispute is expected, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	responseDueBefore?: string | null;
	/** Details about the dispute reason. */
	reason?: {
		/** The reason code received from the payment method provider. */
		code?: string | null;
		/** A human-readable description of the dispute reason. */
		description?: string | null;
	} | null;
	status?: MollieDisputeStatus | null;
	amount?: MollieAmount | null;
	paymentId?: MolliePaymentToken | null;
	/** An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		payment?: MollieUrl | null;
		defenses?: MollieUrl | null;
	} | null;
};

export type MollieListEntityDisputeDefense = {
	/** Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense` for this endpoint. */
	resource?: string | null;
	id?: MollieDisputeDefenseToken | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	submitter?: MollieDefenseSubmitter | null;
	status?: MollieDefenseStatus | null;
	/** Additional information provided with the defense. */
	description?: string | null;
	/** Evidence files attached to the defense. A defense can contain up to 50 items. */
	evidence?: Array<{
		fileId?: (MollieFileToken & MollieJsonValue) | null;
		/** Description of the evidence. */
		description?: string | null;
		type?: MollieEvidenceTypeResponse | null;
	}> | null;
	/** An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityFile = {
	/** Indicates the response contains a file object. Will always contain the string `file` for this endpoint. */
	resource?: string | null;
	id?: MollieFileToken | null;
	mode?: MollieMode | null;
	createdAt?: MollieCreatedAt | null;
	/** The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	expiresAt?: string | null;
	/** The original filename. */
	filename?: string | null;
	/** File size in bytes. */
	sizeInBytes?: number | null;
	purpose?: MollieFilePurposeResponse | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. */
	profileId?: string | null;
	status?: MollieFileStatus | null;
	/** A more detailed explanation of the file's status. It will be `null` when the status is `pending` or `accepted`. */
	statusReason?: string | null;
	/** An object with several URL objects relevant to the file. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityInvoice = {
	/** Indicates that the response contains an invoice object. Will always contain the string `invoice` for this endpoint. */
	resource?: string | null;
	id?: MollieInvoiceToken | null;
	/** The reference number of the invoice. An example value would be: `2024.10000`. */
	reference?: string | null;
	/** The VAT number to which the invoice was issued to, if applicable. */
	vatNumber?: string | null;
	status?: MollieInvoiceStatus | null;
	netAmount?: (MollieAmount & MollieJsonValue) | null;
	vatAmount?: (MollieAmount & MollieJsonValue) | null;
	grossAmount?: (MollieAmount & MollieJsonValue) | null;
	/** The collection of products which make up the invoice. */
	lines?: Array<{
		/** The administrative period in `YYYY-MM` on which the line should be booked. */
		period?: string | null;
		/** Description of the product. */
		description?: string | null;
		/** Number of products invoiced. For example, the number of payments. */
		count?: number | null;
		/** VAT percentage rate that applies to this product. */
		vatPercentage?: number | null;
		/** Line item amount excluding VAT. */
		amount?: MollieAmount | null;
	}> | null;
	/** The invoice date in `YYYY-MM-DD` format. */
	issuedAt?: string | null;
	/** The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format. */
	paidAt?: string | null;
	/** The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format. */
	dueAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		/** URL to the current invoice resource. */
		self?: MollieUrl | null;
		/** URL to a downloadable PDF of the invoice. */
		pdf?: MollieUrl | null;
	} | null;
};

export type MollieListEntityInvoiceTemplate = {
	/** Indicates the response contains an invoice template object. Will always contain the string `invoice-template` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this invoice template. Mollie assigns this identifier at invoice template creation time. */
	id?: MollieInvoiceTemplateToken | null;
	/** A name to help identify this invoice template. */
	name?: string | null;
	locale?: MollieInvoiceTemplateLocaleResponse | null;
	/** A memo shown on the invoice for invoices generated with this template. */
	memo?: string | null;
	/** The delivery methods used to send invoices generated with this template. Both `email` and `e-invoice` can be requested together. */
	deliveryMethods?: Array<MollieInvoiceTemplateDeliveryMethodResponse> | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityMandate = {
	/** Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`. */
	id?: MollieMandateToken | null;
	mode?: MollieMode | null;
	method?: MollieMandateMethodResponse | null;
	/** The customer's name. */
	consumerName?: string | null;
	/** The customer's IBAN. Required for SEPA Direct Debit mandates. */
	consumerAccount?: string | null;
	/** The BIC of the customer's bank. */
	consumerBic?: string | null;
	/** The customer's email address. Required for PayPal mandates. */
	consumerEmail?: string | null;
	details?: {
		/** The customer's name. Available for SEPA Direct Debit and PayPal mandates. */
		consumerName?: string | null;
		/** The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates. */
		consumerAccount?: string | null;
		/** The BIC of the customer's bank. Available for SEPA Direct Debit mandates. */
		consumerBic?: string | null;
		/** The card holder's name. Available for card mandates. */
		cardHolder?: string | null;
		/** The last four digits of the card number. Available for card mandates. */
		cardNumber?: string | null;
		/** The card's expiry date in `YYYY-MM-DD` format. Available for card mandates. */
		cardExpiryDate?: string | null;
		cardLabel?: MollieMandateDetailsCardLabelResponse | null;
		/** Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify returning customers. */
		cardFingerprint?: string | null;
	} | null;
	/** The date when the mandate was signed in `YYYY-MM-DD` format. */
	signatureDate?: string | null;
	/** A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will decline Direct Debit payments if the mandate reference is not unique. */
	mandateReference?: string | null;
	/** The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates. Must provide either this field or `payPalVaultId`, but not both. */
	paypalBillingAgreementId?: string | null;
	/** The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates. Must provide either this field or `paypalBillingAgreementId`, but not both. */
	payPalVaultId?: string | null;
	/** An array defining the eligible use cases for the mandate. This field will always be present and can contain one or both of the following values: */
	scopes?: Array<MollieMandateScopesResponse> | null;
	status?: MollieMandateStatusResponse | null;
	/** The identifier referring to the [customer](https://docs.mollie.com/reference/get-customer) this mandate was linked to. */
	customerId?: MollieCustomerToken | null;
	createdAt?: MollieCreatedAt | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [customer](https://docs.mollie.com/reference/get-customer) that this mandate belongs to. */
		customer?: MollieUrl | null;
	} | null;
};

export type MollieListEntityMethod = {
	/** Indicates the response contains a payment method object. Will always contain the string `method` for this endpoint. */
	resource?: string | null;
	/** The unique identifier of the payment method. When used during [payment creation](https://docs.mollie.com/reference/create-payment), the payment method selection screen will be skipped. */
	id?: MollieMethodId | null;
	/** The full name of the payment method. If a `locale` parameter is provided, the name is translated to the given locale if possible. */
	description?: string | null;
	minimumAmount?: (MollieAmount & MollieJsonValue) | null;
	/** The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null` is returned instead. */
	maximumAmount?: MollieAmountNullable | null;
	/** URLs of images representing the payment method. */
	image?: {
		/** The URL pointing to an icon of 32 by 24 pixels. */
		size1x?: string | null;
		/** The URL pointing to an icon of 64 by 48 pixels. */
		size2x?: string | null;
		/** The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can scale to any desired size without compromising visual quality. */
		svg?: string | null;
	} | null;
	status?: MollieMethodStatus | null;
	/** **Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant for iDEAL, KBC/CBC, gift cards, and vouchers. */
	issuers?: Array<{
		resource?: string | null;
		id?: string | null;
		/** The full name of the issuer. */
		name?: string | null;
		/** URLs of images representing the issuer. required: - size1x - size2x - svg */
		image?: {
			/** The URL pointing to an icon of 32 by 24 pixels. */
			size1x?: string | null;
			/** The URL pointing to an icon of 64 by 48 pixels. */
			size2x?: string | null;
			/** The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can scale to any desired size without compromising visual quality. */
			svg?: string | null;
		} | null;
	}> | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityMethodAll = MollieListEntityMethod & {
	/** **Optional include.** Array of objects describing the pricing configuration applicable for this payment method on your account. */
	pricing?: Array<{
		/** A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a category of cards (`American Express`). If a `locale` is provided, the description may be translated. */
		description?: string | null;
		/** The fixed price charged per payment. */
		fixed?: MollieAmount | null;
		/** The variable price charged per payment, as a percentage string. */
		variable?: string | null;
		/** Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as returned in the [Payments API](https://docs.mollie.com/reference/get-payment). */
		feeRegion?: string | null;
	}> | null;
};

export type MollieListEntityPayment = {
	/** Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie will always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`. */
	id?: MolliePaymentToken | null;
	mode?: MollieMode | null;
	/** The description of the payment will be shown to your customer on their card or bank statement when possible. We truncate the description automatically according to the limits of the used payment method. The description is also visible in any exports you generate. We recommend you use a unique… */
	description?: string | null;
	/** The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00. You can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be retrieved using the Get method endpoint. If a tip was added for a… */
	amount?: MollieAmount | null;
	amountRefunded?: (MollieAmount & MollieJsonValue) | null;
	amountRemaining?: (MollieAmount & MollieJsonValue) | null;
	amountCaptured?: (MollieAmount & MollieJsonValue) | null;
	amountChargedBack?: (MollieAmount & MollieJsonValue) | null;
	/** The URL your customer will be redirected to after the payment process. It could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the right page referencing the order when your customer returns. The parameter is normally required, but can be… */
	redirectUrl?: string | null;
	/** The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not provided, the customer will be redirected to the `redirectUrl` instead — see above. Mollie will always give you status updates via webhooks, including for the canceled status. This… */
	cancelUrl?: string | null;
	/** The webhook URL where we will send payment status updates to. The webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment. The webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use webhook… */
	webhookUrl?: string | null;
	/** Optionally provide the order lines for the payment. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the payment. Required for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`. */
	lines?: Array<
		MolliePaymentLineItemResponse & {
			/** The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout to inform the shopper of the details for recurring products in the payments. */
			recurring?: MollieRecurringLineItem | null;
		}
	> | null;
	/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. Required for payment method `alma`, `in3`, `klarna`,… */
	billingAddress?:
		| (MolliePaymentAddress & {
				/** The name of the organization, in case the addressee is an organization. Required for payment method `billie`. */
				organizationName?: MollieJsonValue | null;
		  })
		| null;
	/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. */
	shippingAddress?: MolliePaymentAddress | null;
	/** Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale is highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser language will be used instead if supported by the payment method. You… */
	locale?: MollieLocaleResponse | null;
	/** This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This field is omitted if the country code was not detected. */
	countryCode?: string | null;
	method?: MollieJsonValue | null;
	/** **Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.** **⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information on the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**… */
	issuer?: string | null;
	/** For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT rates you have used for the order to ensure your customer's country matches the VAT country. Use this parameter to restrict the payment methods available to your customer to those… */
	restrictPaymentMethodsToCountry?: string | null;
	metadata?: MollieMetadata | null;
	captureMode?: MollieCaptureModeResponse | null;
	/** **Only relevant if you wish to manage authorization and capturing separately.** Some payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a later point either be 'captured' or canceled. By default, we charge the customer's card or bank… */
	captureDelay?: string | null;
	/** Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we can no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet). */
	captureBefore?: string | null;
	/** With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. If you use OAuth to create payments on a connected merchant's account, you can charge a fee using this `applicationFee` parameter. If the payment succeeds, the fee will be… */
	applicationFee?: {
		/** The fee that you wish to charge. Be careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge a €0.99 fee on a €1.00 payment. */
		amount?: MollieAmount | null;
		/** The description of the application fee. This will appear on settlement reports towards both you and the connected merchant. */
		description?: string | null;
	} | null;
	/** *This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.* With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. If you create payments on your own account that you want to split… */
	routing?: Array<MollieEntityPaymentRouteResponse> | null;
	/** **Only relevant for recurring payments.** Indicate which part of a recurring sequence this payment is for. Recurring payments can only take place if a mandate is available. A common way to establish such a mandate is through a `first` payment. With a `first` payment, the customer agrees to… */
	sequenceType?: MollieSequenceTypeResponse | null;
	/** If the payment was automatically created via a subscription, the ID of the [subscription](https://docs.mollie.com/reference/get-subscription) will be added to the response. */
	subscriptionId?: MollieSubscriptionToken | null;
	/** **Only relevant for recurring payments and stored cards.** When creating recurring or stored cards payments, the ID of a specific [mandate](https://docs.mollie.com/reference/get-mandate) can be supplied to indicate which of the customer's accounts should be debited. */
	mandateId?: MollieMandateToken | null;
	/** The ID of the [customer](https://docs.mollie.com/reference/get-customer) the payment is being created for. This is used primarily for recurring payments, but can also be used on regular payments to enable single-click payments. If `sequenceType` is set to `recurring`, this field is required. */
	customerId?: MollieCustomerToken | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. When using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and Organization tokens, the `profileId` is required. For more information, see [Authentication](https://docs.mollie.com/reference/authentication). */
	profileId?: MollieProfileToken | null;
	/** The identifier referring to the [settlement](https://docs.mollie.com/reference/get-settlement) this payment was settled with. */
	settlementId?: MollieSettlementToken | null;
	/** If the payment was created for an [order](https://docs.mollie.com/reference/get-order), the ID of that order will be part of the response. */
	orderId?: MollieOrderToken | null;
	status?: MolliePaymentStatus | null;
	statusReason?: MollieStatusReason | null;
	/** Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state. */
	isCancelable?: boolean | null;
	details?: MolliePaymentDetails | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is not authorized (yet). */
	authorizedAt?: string | null;
	/** The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not completed (yet). */
	paidAt?: string | null;
	/** The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not canceled (yet). */
	canceledAt?: string | null;
	/** The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no longer expire. */
	expiresAt?: string | null;
	/** The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not expire (yet). */
	expiredAt?: string | null;
	/** The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail (yet). */
	failedAt?: string | null;
	/** The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect as omitting the field. */
	dueDate?: string | null;
	/** Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, allowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. */
	storeCredentials?: boolean | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The URL your customer should visit to make the payment. This is where you should redirect the customer to. */
		checkout?: MollieUrl | null;
		/** The deeplink URL to the app of the payment method. Currently only available for `bancontact`. */
		mobileAppCheckout?: MollieUrl | null;
		/** For test mode payments in certain scenarios, a hosted interface is available to help you test different payment states. Firstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these payments are executed without any user interaction. Secondly, for paid… */
		changePaymentState?: MollieUrlNullable | null;
		/** Direct link to the payment in the Mollie Dashboard. */
		dashboard?: MollieUrl | null;
		/** The API resource URL of the [refunds](https://docs.mollie.com/reference/list-payment-refunds) that belong to this payment. */
		refunds?: MollieUrl | null;
		/** The API resource URL of the [chargebacks](https://docs.mollie.com/reference/list-payment-chargebacks) that belong to this payment. */
		chargebacks?: MollieUrl | null;
		/** The API resource URL of the [captures](https://docs.mollie.com/reference/list-payment-captures) that belong to this payment. */
		captures?: MollieUrl | null;
		/** The API resource URL of the [settlement](https://docs.mollie.com/reference/get-settlement) this payment has been settled with. Not present if not yet settled. */
		settlement?: MollieUrl | null;
		/** The API resource URL of the [customer](https://docs.mollie.com/reference/get-customer). */
		customer?: MollieUrl | null;
		/** The API resource URL of the [mandate](https://docs.mollie.com/reference/get-mandate). */
		mandate?: MollieUrl | null;
		/** The API resource URL of the [subscription](https://docs.mollie.com/reference/get-subscription). */
		subscription?: MollieUrl | null;
		/** The API resource URL of the [order](https://docs.mollie.com/reference/get-order) this payment was created for. Not present if not created for an order. */
		order?: MollieUrl | null;
		/** The API resource URL of the [terminal](https://docs.mollie.com/reference/get-terminal) this payment was created for. Only present for point-of-sale payments. */
		terminal?: MollieUrl | null;
		/** Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was successful). */
		status?: MollieUrl | null;
		/** Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy bank transfer. */
		payOnline?: MollieUrl | null;
	} | null;
};

export type MollieListEntityPayout = {
	/** Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time. Mollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`. */
	id?: string | null;
	/** The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`. */
	balanceId?: string | null;
	/** The amount to pay out. When omitted from the request, the full available balance minus any configured balance reserve is paid out. Merchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out the full available balance. The value in the response reflects… */
	amount?: MollieAmountNullable | null;
	/** The description that will appear on the bank statement for this payout. */
	description?: string | null;
	status?: MolliePayoutStatus | null;
	statusReason?: MolliePayoutStatusReason | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. This is the moment Mollie attempted to reserve the funds on the balance. */
	initiatedAt?: string | null;
	/** The date and time the payout was sent to the destination bank account, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet. */
	completedAt?: string | null;
	/** The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout was not canceled. */
	canceledAt?: string | null;
	mode?: MollieMode | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		/** The URL to the current resource. */
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityPermission = {
	/** Indicates the response contains a permission object. Will always contain the string `permission` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this permission. Example: `payments.read`. */
	id?: MolliePermissionToken | null;
	/** A short description of what kind of access the permission enables. */
	description?: string | null;
	/** Whether this permission is granted to the app by the organization. */
	granted?: boolean | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityProfile = {
	/** Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`. */
	id?: string | null;
	mode?: MollieMode | null;
	/** The profile's name, this will usually reflect the trade name or brand name of the profile's website or application. */
	name?: string | null;
	/** The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are allowed. */
	website?: string | null;
	/** The email address associated with the profile's trade name or brand. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
	email?: string | null;
	/** The phone number associated with the profile's trade name or brand. */
	phone?: string | null;
	/** The products or services offered by the profile's website or application. */
	description?: string | null;
	/** A list of countries where you expect that the majority of the profile's customers reside, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	countriesOfActivity?: Array<string> | null;
	/** The industry associated with the profile's trade name or brand. Please refer to the [business category list](https://docs.mollie.com/reference/common-data-types#business-category) for all possible options. */
	businessCategory?: string | null;
	status?: MollieProfileStatusResponse | null;
	/** Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved automatically, unless a switch to a live profile has been requested. The review object will therefore usually be `null` in test mode. */
	review?: {
		status?: MollieProfileReviewStatusResponse | null;
	} | null;
	createdAt?: MollieCreatedAt | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** Link to the profile in the Mollie dashboard. */
		dashboard?: MollieUrl | null;
		/** The API resource URL of the chargebacks that belong to this profile. */
		chargebacks?: MollieUrl | null;
		/** The API resource URL of the methods that are enabled for this profile. */
		methods?: MollieUrl | null;
		/** The API resource URL of the payments that belong to this profile. */
		payments?: MollieUrl | null;
		/** The API resource URL of the refunds that belong to this profile. */
		refunds?: MollieUrl | null;
		/** The hosted checkout preview URL. You need to be logged in to access this page. */
		checkoutPreviewUrl?: MollieUrl | null;
	} | null;
};

export type MollieListEntityRefund = {
	/** Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie will always refer to the refund by this ID. Example: `re_4qqhO89gsT`. */
	id?: MollieRefundToken | null;
	mode?: MollieMode | null;
	/** The description of the refund that may be shown to your customer, depending on the payment method used. */
	description?: string | null;
	/** The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment amount. */
	amount?: MollieAmount | null;
	metadata?: MollieMetadata | null;
	/** The unique identifier of the payment this refund was created for. The full payment object can be retrieved via the payment URL in the `_links` object. */
	paymentId?: MolliePaymentToken | null;
	/** The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet). */
	settlementId?: MollieSettlementToken | null;
	status?: MollieRefundStatusResponse | null;
	createdAt?: MollieCreatedAt | null;
	externalReference?: {
		type?: MollieRefundExternalReferenceTypeResponse | null;
		/** Unique reference from the payment provider */
		id?: string | null;
	} | null;
	/** *This feature is only available to marketplace operators.* With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants, by providing the `routing` object during [payment creation](https://docs.mollie.com/reference/create-payment). When creating refunds for these *routed*… */
	reverseRouting?: boolean | null;
	/** *This feature is only available to marketplace operators.* When creating refunds for *routed* payments, by default the full amount is deducted from your balance. If you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount needs to be reversed… */
	routingReversals?: Array<{
		/** The amount that will be pulled back. */
		amount?: MollieAmount | null;
		/** Where the funds will be pulled back from. */
		source?: {
			type?: MollieRefundRoutingReversalsSourceTypeResponse | null;
			/** Required for source type `organization`. The ID of the connected organization the funds should be pulled back from. */
			organizationId?: MollieOrganizationToken | null;
		} | null;
	}> | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [payment](https://docs.mollie.com/reference/get-payment) that this refund belongs to. */
		payment?: MollieUrl | null;
		/** The API resource URL of the [settlement](https://docs.mollie.com/reference/get-settlement) this refund has been settled with. Not present if not yet settled. */
		settlement?: MollieUrlNullable | null;
	} | null;
};

export type MollieListEntityRoute = {
	/** Indicates the response contains a route object. Will always contain the string `route` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie will always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`. */
	id?: MollieConnectRouteToken | null;
	/** The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`. The full payment object can be retrieved via the payment URL in the `_links` object. */
	paymentId?: MolliePaymentToken | null;
	/** The amount of the route. That amount that will be routed to the specified destination. */
	amount?: MollieAmount | null;
	/** The description of the route. This description is shown in the reports. */
	description?: string | null;
	/** The destination of the route. */
	destination?: {
		type?: MollieRouteDestinationTypeResponse | null;
		/** Required for destination type `organization`. The ID of the connected organization the funds should be routed to. */
		organizationId?: MollieOrganizationToken | null;
	} | null;
	testmode?: MollieTestmodeCreate | null;
	createdAt?: MollieCreatedAt | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		payment?: MollieUrl | null;
	} | null;
};

export type MollieListEntitySalesInvoice = {
	/** Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`. */
	id?: MollieSalesInvoiceToken | null;
	mode?: MollieMode | null;
	testmode?: MollieTestmodeCreate | null;
	/** When issued, an invoice number will be set for the sales invoice. */
	invoiceNumber?: string | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
	profileId?: string | null;
	status?: string | null;
	eInvoiceStatus?: MollieSalesInvoiceEInvoiceStatus | null;
	vatScheme?: MollieSalesInvoiceVatSchemeResponse | null;
	vatMode?: MollieSalesInvoiceVatModeResponse | null;
	/** A free-form memo you can set on the invoice, and will be shown on the invoice PDF. */
	memo?: string | null;
	/** Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. */
	metadata?: Record<string, MollieJsonValue> | null;
	paymentTerm?: MollieSalesInvoicePaymentTermResponse | null;
	/** Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the provided details. Required for `paid` status. */
	paymentDetails?: MollieJsonValue | null;
	/** Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the recipient with the provided `subject` and `body`. Required for `issued` status. */
	emailDetails?: MollieSalesInvoiceEmailDetails | null;
	/** The identifier referring to the [customer](https://docs.mollie.com/reference/get-customer) you want to attempt an automated payment for. If provided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`. */
	customerId?: string | null;
	/** The identifier referring to the [mandate](https://docs.mollie.com/reference/get-mandate) you want to use for the automated payment. If provided, `customerId` becomes required as well. Only allowed for invoices with status `paid`. */
	mandateId?: string | null;
	/** An identifier tied to the recipient data. This should be a unique value based on data your system contains, so that both you and us know who we're referring to. It is a value you provide to us so that recipient management is not required to send a first invoice to a recipient. */
	recipientIdentifier?: string | null;
	recipient?: MollieSalesInvoiceRecipientResponse | null;
	/** Provide the line items for the invoice. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the invoice. */
	lines?: Array<MollieSalesInvoiceLineItemResponse> | null;
	/** The discount to be applied to the entire invoice, applied on top of any line item discounts. */
	discount?: MollieSalesInvoiceDiscountResponse | null;
	/** This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed after the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the recipient. E-invoicing is only available for merchants based in Belgium, Germany, and the… */
	isEInvoice?: boolean | null;
	amountDue?: (MollieAmount & MollieJsonValue) | null;
	subtotalAmount?: (MollieAmount & MollieJsonValue) | null;
	totalAmount?: (MollieAmount & MollieJsonValue) | null;
	totalVatAmount?: (MollieAmount & MollieJsonValue) | null;
	discountedSubtotalAmount?: (MollieAmount & MollieJsonValue) | null;
	createdAt?: MollieCreatedAt | null;
	/** If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	issuedAt?: string | null;
	/** If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	paidAt?: string | null;
	/** If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	dueAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The URL your customer should visit to make payment for the invoice. This is where you should redirect the customer to unless the `status` is set to `paid`. */
		invoicePayment?: MollieUrl | null;
		/** The URL the invoice is available at, if generated. */
		pdfLink?: MollieUrl | null;
		next?: MollieUrl | null;
		previous?: MollieUrl | null;
	} | null;
};

export type MollieListEntitySubscription = {
	/** Indicates the response contains a subscription object. Will always contain the string `subscription` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`. */
	id?: MollieSubscriptionToken | null;
	mode?: MollieMode | null;
	status?: MollieSubscriptionStatusResponse | null;
	/** The amount for each individual payment that is charged with this subscription. For example, for a monthly subscription of €10, the subscription amount should be set to €10. */
	amount?: MollieAmount | null;
	/** Total number of payments for the subscription. Once this number of payments is reached, the subscription is considered completed. Test mode subscriptions will get canceled automatically after 10 payments. */
	times?: number | null;
	/** Number of payments left for the subscription. */
	timesRemaining?: number | null;
	/** Interval to wait between payments, for example `1 month` or `14 days`. The maximum interval is one year (`12 months`, `52 weeks`, or `365 days`). Possible values: `... days`, `... weeks`, `... months`. */
	interval?: string | null;
	/** The start date of the subscription in `YYYY-MM-DD` format. */
	startDate?: string | null;
	/** The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled, this parameter will not be returned. */
	nextPaymentDate?: string | null;
	/** The subscription's description will be used as the description of the resulting individual payments and so showing up on the bank statement of the consumer. **Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions. */
	description?: string | null;
	method?: MollieSubscriptionMethodResponse | null;
	/** With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. Setting an application fee on the subscription will ensure this fee is charged on each individual payment. Refer to the `applicationFee` parameter on the [Get payment… */
	applicationFee?: {
		amount?: MollieAmount | null;
		description?: string | null;
	} | null;
	/** Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. Any metadata added to the subscription will be automatically forwarded… */
	metadata?: MollieMetadata | null;
	/** We will call this URL for any payment status changes of payments resulting from this subscription. This webhook will receive **all** events for the subscription's payments. This may include payment failures as well. Be sure to verify the payment's subscription ID and its status. */
	webhookUrl?: string | null;
	/** The customer this subscription belongs to. */
	customerId?: MollieCustomerToken | null;
	/** The mandate used for this subscription, if any. */
	mandateId?: MollieMandateToken | null;
	createdAt?: MollieCreatedAt | null;
	/** The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the subscription is not canceled (yet). */
	canceledAt?: string | null;
	profileId?: MollieProfileToken | null;
	testmode?: MollieTestmodeCreate | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		/** The API resource URL of the [customer](https://docs.mollie.com/reference/get-customer) this subscription was created for. */
		customer?: MollieUrl | null;
		/** The API resource URL of the [mandate](https://docs.mollie.com/reference/get-mandate) this subscription was created for. */
		mandate?: MollieUrlNullable | null;
		/** The API resource URL of the [profile](https://docs.mollie.com/reference/get-profile) this subscription was created for. */
		profile?: MollieUrl | null;
		/** The API resource URL of the [payments](https://docs.mollie.com/reference/list-payments) created for this subscription. Omitted if no such payments exist (yet). */
		payments?: MollieUrlNullable | null;
	} | null;
};

export type MollieListEntityTaxScheme = {
	/** Indicates the response contains a tax scheme object. Will always contain the string `tax-scheme` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this tax scheme. Mollie assigns this identifier at tax scheme creation time. */
	id?: MollieTaxSchemeToken | null;
	/** The VAT configuration for the `transactionFees` group of billable variants. */
	transactionFees?: {
		/** An optional note explaining this group's VAT configuration, for example the reason for a tax exemption. */
		description?: string | null;
		/** The VAT rules applied to this group of billable variants. */
		vat?: {
			treatment?: MollieTaxSchemeVatTreatmentResponse | null;
			/** The VAT rate as a numeric string, with up to two decimal places. */
			rate?: string | null;
		} | null;
	} | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityTerminal = {
	/** Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`. */
	id?: MollieTerminalToken | null;
	mode?: MollieMode | null;
	/** A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the description is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it may be visible on the device itself depending on the device. */
	description?: string | null;
	status?: MollieTerminalStatus | null;
	brand?: MollieTerminalBrand | null;
	model?: MollieTerminalModel | null;
	/** The serial number of the terminal. The serial number is provided at terminal creation time. */
	serialNumber?: string | null;
	/** The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a specific currency, chosen during setup. */
	currency?: string | null;
	/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
	profileId?: MollieProfileToken | null;
	createdAt?: MollieCreatedAt | null;
	/** The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	updatedAt?: string | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

export type MollieListEntityUnmatchedCreditTransfer = {
	/** Indicates the response contains an unmatched credit transfer object. Will always contain the string `unmatched-credit-transfer` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this unmatched credit transfer. */
	id?: MollieUnmatchedCreditTransferToken | null;
	profileId?: MollieProfileToken | null;
	amount?: MollieAmount | null;
	/** Details about the sender of the credit transfer. */
	source?: {
		/** The format of the source account. Currently always `iban`. */
		format?: string | null;
		/** The name of the account holder who sent the unmatched credit transfer. */
		accountHolderName?: string | null;
		/** The IBAN of the sender's bank account. */
		iban?: string | null;
		/** The BIC of the sender's bank. */
		bic?: string | null;
	} | null;
	/** Remittance information provided with the unmatched credit transfer. */
	remittanceInformation?: {
		/** Unstructured remittance information, such as a free-text payment description. */
		unstructured?: string | null;
		/** Structured references provided with the unmatched credit transfer. */
		references?: {
			/** The creditor reference. */
			creditorReference?: string | null;
			/** The end-to-end identifier. */
			endToEndId?: string | null;
		} | null;
	} | null;
	/** The status of the unmatched credit transfer. */
	status?: MollieUnmatchedCreditTransferStatus | null;
	createdAt?: MollieCreatedAt | null;
	/** The date and time at which the unmatched credit transfer expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
	expiresAt?: string | null;
	/** The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`. */
	paymentIds?: Array<MolliePaymentToken> | null;
	/** Links to related resources. */
	_links?: {
		/** The URL to this unmatched credit transfer. */
		self?: {
			href?: string | null;
			type?: string | null;
		} | null;
	} | null;
};

export type MollieListEntityWebhook = {
	/** Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint. */
	resource?: string | null;
	/** The identifier uniquely referring to this subscription. */
	id?: string | null;
	/** The subscription's events destination. */
	url?: string | null;
	/** The identifier uniquely referring to the profile that created the subscription. */
	profileId?: string | null;
	/** The subscription's date time of creation. */
	createdAt?: string | null;
	/** The subscription's name. */
	name?: string | null;
	/** The events types that are subscribed. */
	eventTypes?: Array<MollieWebhookEventTypesResponse> | null;
	status?: MollieWebhookStatus | null;
	mode?: MollieMode | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
	} | null;
};

/** Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field. */
export type MollieListLinks = {
	/** The URL to the current set of items. */
	self?: MollieUrl | null;
	/** The previous set of items, if available. */
	previous?: MollieUrlNullable | null;
	/** The next set of items, if available. */
	next?: MollieUrlNullable | null;
	documentation?: MollieUrl | null;
};

export type MollieListMandateResponse = MollieListEntityMandate &
	Record<string, MollieJsonValue>;

export type MollieListPaymentResponse = MollieListEntityPayment & {
	/** The payment method used for this transaction. If a specific method was selected during payment initialization, this field reflects that choice. */
	method?: MollieMethodResponse | null;
};

export type MollieListProfileResponse = MollieListEntityProfile & {
	businessCategory?: MollieBusinessCategory | null;
};

export type MollieListRefundResponse = MollieListEntityRefund;

export type MollieListRouteGetResponse = MollieListEntityRoute &
	Record<string, MollieJsonValue>;

export type MollieListSalesInvoiceResponse = MollieListEntitySalesInvoice & {
	status?: MollieSalesInvoiceStatusResponse | null;
	/** Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the provided details. Required for `paid` status. */
	paymentDetails?: Array<MollieSalesInvoicePaymentDetailsResponse> | null;
};

export type MollieListSettlementCaptureResponse = MollieListCaptureResponse & {
	mode?: MollieSettlementMode | null;
	status?: MollieSettlementCaptureStatus | null;
	/** The amount settled to your account for this capture, converted to the currency your account is settled in. */
	settlementAmount?: MollieAmountNullable | null;
};

export type MollieListSettlementChargebackResponse =
	MollieListEntityChargeback & {
		mode?: MollieSettlementMode | null;
		/** The amount deducted from your account balance for this chargeback, converted to the currency your account is settled in. Always a **negative** amount. */
		settlementAmount?: MollieAmountNullable | null;
	};

export type MollieListSettlementPaymentResponse = MollieListPaymentResponse & {
	mode?: MollieSettlementMode | null;
	status?: MollieSettlementPaymentStatus | null;
	settlementAmount?: (MollieAmount & MollieJsonValue) | null;
};

export type MollieListSettlementRefundResponse = MollieListRefundResponse & {
	mode?: MollieSettlementMode | null;
	status?: MollieSettlementRefundStatus | null;
	/** The amount deducted from your account balance for this refund, converted to the currency your account is settled in. Always a **negative** amount. For refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero. */
	settlementAmount?: MollieAmountNullable | null;
};

export type MollieListSubscriptionResponse = MollieListEntitySubscription &
	Record<string, MollieJsonValue>;

/** Sets the language for customer-facing content and communications. */
export type MollieLocaleResponse = string | null;

/** The card's label. Available for card mandates, if the card label could be detected. */
export type MollieMandateDetailsCardLabelResponse = string | null;

/** Payment method of the mandate. SEPA Direct Debit and PayPal mandates can be created directly. */
export type MollieMandateMethodResponse = string;

export type MollieMandateResponse = MollieEntityMandateResponse &
	Record<string, MollieJsonValue>;

/** An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be present and can contain one or both of the following values: */
export type MollieMandateScopesResponse = string;

/** The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or when we did not received the IBAN yet from the first payment. */
export type MollieMandateStatusResponse = string;

export type MollieMandateToken = string;

/** Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. */
export type MollieMetadata =
	| (string | number | Record<string, MollieJsonValue> | Array<string>)
	| null;

/** Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment method and your customer will skip the selection screen and is sent directly to the chosen payment method. The parameter enables you to fully integrate the payment method selection… */
export type MollieMethodId = string | null;

/** The status of the issuer. If the status is `pending-issuer`, an additional action from your side may be required with the issuer. */
export type MollieMethodIssuerStatus = string;

export type MollieMethodResponse = string | null;

/** The payment method's activation status for this profile. */
export type MollieMethodStatus = string | null;

/** Whether this entity was created in live mode or in test mode. */
export type MollieMode = string;

export type MollieNextSettlementId = string;

/** Whether to create the entity in test mode or live mode. You can enable test mode by setting `testmode` to `true`. */
export type MollieOauthTestmodeCreate = boolean;

/** The current status of the organization's onboarding process. */
export type MollieOnboardingStatus = string;

export type MollieOpenSettlementId = string;

export type MollieOrderToken = string;

/** Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in The United Kingdom, and shifted VAT for merchants in the European Union. The field is not present for merchants residing in other countries. */
export type MollieOrganizationVatRegulation = string | null;

export type MollieOrganizationToken = string;

/** The status of the pairing code. */
export type MolliePairingCodeStatus = string;

export type MolliePaymentAddress = {
	/** The title of the person, for example *Mr.* or *Mrs.*. */
	title?: string | null;
	/** The given name (first name) of the person should be at least two characters and cannot contain only numbers. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	givenName?: string | null;
	/** The given family name (surname) of the person should be at least two characters and cannot contain only numbers. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	familyName?: string | null;
	/** The name of the organization, in case the addressee is an organization. */
	organizationName?: string | null;
	/** A street and street number. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	streetAndNumber?: string | null;
	/** Any additional addressing details, for example an apartment number. */
	streetAdditional?: string | null;
	/** A postal code. This field may be required if the provided country has a postal code system. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	postalCode?: string | null;
	/** A valid e-mail address. If you provide the email address for a `banktransfer` payment, we will automatically send the instructions email upon payment creation. The language of the email will follow the locale parameter of the payment. Required for payment methods `alma`, `billie`, `in3`,… */
	email?: string | null;
	/** If provided, it must be in the [E.164](https://en.wikipedia.org/wiki/E.164) format. For example: +31208202070. */
	phone?: string | null;
	/** A city name. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	city?: string | null;
	/** The top-level administrative subdivision of the country. For example: Noord-Holland. */
	region?: string | null;
	/** A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. Required for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`. */
	country?: string | null;
};

/** An object containing payment details collected during the payment process. For example, details may include the customer's card or bank details and a payment reference. For the full list of details, please refer to the [method-specific parameters](https://docs.mollie.com/reference/extra-payment-parameters) guide. */
export type MolliePaymentDetails = {
	/** The customer's name, if made available by the payment method. For card payments, refer to `details.cardHolder`. */
	consumerName?: string | null;
	/** The customer's account reference. For banking-based payment methods — such as iDEAL — this is normally either an IBAN or a domestic bank account number. For PayPal, the account reference is an email address. For card and Bancontact payments, refer to `details.cardNumber`. */
	consumerAccount?: string | null;
	/** The BIC of the customer's bank account, if applicable. */
	consumerBic?: string | null;
	/** For wallet payment methods — such as Apple Pay and PayPal — the shipping address is often already known by the wallet provider. In these cases the shipping address may be available as a payment detail. */
	shippingAddress?: Record<string, MollieJsonValue> | null;
	/** The customer's masked card number. */
	cardNumber?: string | null;
	/** The name of the bank that the customer will need to make the bank transfer payment towards. */
	bankName?: string | null;
	/** The bank account number the customer will need to make the bank transfer payment towards. */
	bankAccount?: string | null;
	/** The BIC of the bank the customer will need to make the bank transfer payment towards. */
	bankBic?: string | null;
	/** The Mollie-generated reference the customer needs to use when transfering the amount. Do not apply any formatting here; show it to the customer as-is. */
	transferReference?: string | null;
	/** Bizum payment reference of the transaction. */
	bizumReference?: string | null;
	/** A unique fingerprint for this specific card. Can be used to identify returning customers. */
	cardFingerprint?: string | null;
	/** The customer's name as shown on their card. */
	cardHolder?: string | null;
	cardAudience?: MolliePaymentDetailsCardAuditionResponse | null;
	cardLabel?: MolliePaymentDetailsCardLabelResponse | null;
	/** The ISO 3166-1 alpha-2 country code of the country the card was issued in. */
	cardCountryCode?: string | null;
	/** The expiry date (`MM/YY`) of the card as displayed on the card. */
	cardExpiryDate?: string | null;
	cardFunding?: MolliePaymentDetailsCardFundingResponse | null;
	/** The level of security applied during card processing. Possible values: `normal` `3dsecure` */
	cardSecurity?: MolliePaymentDetailsCardSecurityResponse | null;
	feeRegion?: MolliePaymentDetailsFeeRegionResponse | null;
	/** The first6 and last4 digits of the card number. */
	cardMaskedNumber?: string | null;
	/** The outcome of authentication attempted on transactions enforced by 3DS (ie valid only for `oneoff` and `first`). */
	card3dsEci?: string | null;
	/** The first6 digit of the card bank identification number. */
	cardBin?: string | null;
	/** The issuer of the Card. */
	cardIssuer?: string | null;
	/** A failure code to help understand why the payment failed. */
	failureReason?: MolliePaymentDetailsFailureReasonResponse | null;
	/** A human-friendly failure message that can be shown to the customer. The message is translated in accordance with the payment's locale setting. */
	failureMessage?: string | null;
	/** The wallet used when creating the payment. */
	wallet?: MolliePaymentDetailsWalletResponse | null;
	/** Multibanco payment reference of the transaction. */
	multibancoReference?: string | null;
	/** Multibanco entity reference of the transaction. */
	multibancoEntity?: string | null;
	/** PayPal's reference for the payment. */
	paypalReference?: string | null;
	/** ID of the customer's PayPal account. */
	paypalPayerId?: string | null;
	/** Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal payments, if the information is made available by PayPal. Classic values: `Eligible` `Ineligible` `Partially Eligible - INR Only` `Partially Eligible - Unauth Only` `PartiallyEligible`… */
	sellerProtection?: MolliePaymentDetailsSellerProtectionResponse | null;
	/** An amount object containing the fee PayPal will charge for this transaction. The field may be omitted if PayPal will not charge a fee for this transaction. */
	paypalFee?: MollieAmountNullable | null;
	/** The paysafecard customer reference either provided via the API or otherwise auto-generated by Mollie. */
	customerReference?: string | null;
	/** The ID of the terminal device where the payment took place on. */
	terminalId?: string | null;
	/** The first 6 digits & last 4 digits of the customer's masked card number. */
	maskedNumber?: string | null;
	/** The creditor identifier indicates who is authorized to execute the payment. In this case, it is a reference to Mollie. */
	creditorIdentifier?: string | null;
	/** Estimated date the payment is debited from the customer's bank account, in `YYYY-MM-DD` format. */
	dueDate?: string | null;
	/** Date the payment has been signed by the customer, in `YYYY-MM-DD` format. Only available if the payment has been signed. */
	signatureDate?: string | null;
	/** The official reason why this payment has failed. A detailed description of each reason is available on the website of the European Payments Council. */
	bankReasonCode?: string | null;
	/** A human-friendly description of the failure reason. */
	bankReason?: string | null;
	/** The end-to-end identifier you provided in the batch file. */
	endToEndIdentifier?: string | null;
	/** The mandate reference you provided in the batch file. */
	mandateReference?: string | null;
	/** The batch reference you provided in the batch file. */
	batchReference?: string | null;
	/** The file reference you provided in the batch file. */
	fileReference?: string | null;
	/** **Optional include.** If a QR code was requested during payment creation for a QR-compatible payment method, the QR code details will be available in this object. The QR code can be scanned by the customer to complete the payment on their mobile device. For example, Bancontact QR payments can be… */
	qrCode?: {
		/** The height of the QR code image in pixels. */
		height?: number | null;
		/** The width of the QR code image in pixels. */
		width?: number | null;
		/** The URL to the QR code image. */
		src?: string | null;
	} | null;
	/** For payments with gift cards: the masked gift card number of the first gift card applied to the payment. */
	voucherNumber?: string | null;
	/** An array of detail objects for each gift card that was used on this payment, if any. */
	giftcards?: Array<Record<string, MollieJsonValue>> | null;
	/** For payments with vouchers: the brand name of the first voucher applied. */
	issuer?: string | null;
	/** An array of detail objects for each voucher that was used on this payment, if any. */
	vouchers?: Array<Record<string, MollieJsonValue>> | null;
	/** An amount object for the amount that remained after all gift cards or vouchers were applied. */
	remainderAmount?: MollieAmount | null;
	/** The payment method used to pay the remainder amount, after all gift cards or vouchers were applied. */
	remainderMethod?: string | null;
	/** **Optional include.** The full payment method details of the remainder payment. */
	remainderDetails?: Record<string, MollieJsonValue> | null;
} | null;

/** The card's target audience, if known. */
export type MolliePaymentDetailsCardAuditionResponse = string | null;

/** The card type. */
export type MolliePaymentDetailsCardFundingResponse = string | null;

/** The card's label, if known. */
export type MolliePaymentDetailsCardLabelResponse = string | null;

/** The level of security applied during card processing. */
export type MolliePaymentDetailsCardSecurityResponse = string | null;

/** A failure code to help understand why the payment failed. */
export type MolliePaymentDetailsFailureReasonResponse = string | null;

/** The applicable card fee region. */
export type MolliePaymentDetailsFeeRegionResponse = string | null;

/** Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal payments, and if the information is made available by PayPal. */
export type MolliePaymentDetailsSellerProtectionResponse = string | null;

/** The wallet used when creating the payment. */
export type MolliePaymentDetailsWalletResponse = string | null;

export type MolliePaymentLineItemResponse = {
	type?: MolliePaymentLineTypeResponse | null;
	/** A description of the line item. For example *LEGO 4440 Forest Police Station*. */
	description?: string | null;
	/** The number of items. */
	quantity?: number | null;
	/** The unit for the quantity. For example *pcs*, *kg*, or *cm*. */
	quantityUnit?: string | null;
	/** The price of a single item including VAT. For example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each. For types `discount`, `store_credit`, and `gift_card`, the unit price must be negative. The unit price can be zero in case of free items. */
	unitPrice?: MollieAmount | null;
	/** Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount type. */
	discountAmount?: MollieAmount | null;
	/** The total amount of the line, including VAT and discounts. Should match the following formula: `(unitPrice × quantity) - discountAmount`. The sum of all `totalAmount` values of all order lines should be equal to the full payment amount. */
	totalAmount?: MollieAmount | null;
	/** The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and not as a float, to ensure the correct number of decimals are passed. */
	vatRate?: string | null;
	/** The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be calculated with the formula `totalAmount × (vatRate / (100 + vatRate))`. Any deviations from this will result in an error. For example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT… */
	vatAmount?: MollieAmount | null;
	/** The SKU, EAN, ISBN or UPC of the product sold. */
	sku?: string | null;
	/** An array with the voucher categories, in case of a line eligible for a voucher. See the [Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information. */
	categories?: Array<MollieLineCategoriesResponse> | null;
	/** A link pointing to an image of the product sold. */
	imageUrl?: string | null;
	/** A link pointing to the product page in your web shop of the product sold. */
	productUrl?: string | null;
};

/** The type of product purchased. For example, a physical or a digital product. The `tip` payment line type is not available when creating a payment. */
export type MolliePaymentLineTypeResponse = string;

export type MolliePaymentLinkMethodResponse = string;

/** An array of payment methods that are allowed to be used for this payment link. When this parameter is not provided or is an empty array, all enabled payment methods will be available. */
export type MolliePaymentLinkMethodsResponse =
	Array<MolliePaymentLinkMethodResponse> | null;

export type MolliePaymentLinkResponse = MollieEntityPaymentLink;

export type MolliePaymentLinkSequenceTypeResponse = string;

/** The payment method, if applicable */
export type MolliePaymentMethod = string | null;

export type MolliePaymentResponse = MollieEntityPaymentResponse & {
	/** The payment method used for this transaction. If a specific method was selected during payment initialization, this field reflects that choice. */
	method?: MollieMethodResponse | null;
};

/** The payment's status. Refer to the [documentation regarding statuses](https://docs.mollie.com/docs/handling-payment-status) for more info about which statuses occur at what point. */
export type MolliePaymentStatus = string;

export type MolliePaymentId = MolliePaymentToken;

export type MolliePaymentLinkToken = string;

export type MolliePaymentToken = string;

/** The status of the payout. */
export type MolliePayoutStatus = string;

/** The reason for the payout's current status. */
export type MolliePayoutStatusReason = {
	code?: MolliePayoutStatusReasonCode | null;
	/** A human-readable description of the status reason. */
	message?: string | null;
};

/** A machine-readable code describing the reason for the payout's current status. */
export type MolliePayoutStatusReasonCode = string;

export type MolliePermissionToken = string;

export type MollieProfileResponse = MollieEntityProfileResponse & {
	businessCategory?: MollieBusinessCategory | null;
};

/** The status of the requested changes. */
export type MollieProfileReviewStatusResponse = string;

/** The profile status determines whether the profile is able to receive live payments. * `unverified`: The profile has not been verified yet and can only be used to create test payments. * `verified`: The profile has been verified and can be used to create live payments and test payments. *… */
export type MollieProfileStatusResponse = string;

/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
export type MollieProfileToken = string;

/** Details about the dispute reason. */
export type MollieReason = {
	/** The reason code received from the payment method provider. */
	code?: string | null;
	/** A human-readable description of the dispute reason. */
	description?: string | null;
};

export type MollieRecurringLineItem = {
	/** A description of the recurring item. If not present, the main description of the item will be used. */
	description?: string | null;
	/** Cadence unit of the recurring item. For example: `12 months`, `52 weeks` or `365 days`. Possible values: `... days`, `... weeks`, `... months`. */
	interval?: string | null;
	/** Total amount and currency of the recurring item. */
	amount?: MollieAmount | null;
	/** Total number of charges for the subscription to complete. Leave empty for ongoing subscription. */
	times?: number | null;
	/** The start date of the subscription if it does not start right away (format `YYYY-MM-DD`) */
	startDate?: string | null;
};

/** Specifies the reference type */
export type MollieRefundExternalReferenceTypeResponse = string;

export type MollieRefundResponse = MollieEntityRefundResponse;

/** The type of source. Currently only the source type `organization` is supported. */
export type MollieRefundRoutingReversalsSourceTypeResponse = string;

export type MollieRefundStatusResponse = string;

export type MollieRefundToken = string;

/** The report's current status. */
export type MollieReportStatus = string;

/** Present when `status` is `failed`. Explains what went wrong. */
export type MollieReportStatusReason = {
	code?: MollieReportStatusReasonCode | null;
	/** A human-readable explanation of why the report failed. */
	message?: string | null;
};

/** A machine-readable code for the failure reason. */
export type MollieReportStatusReasonCode = string;

/** The type of report to generate. Determines which other fields the request needs, and which fields show up on the resulting report. */
export type MollieReportTypeResponse = string;

export type MollieReportToken = string;

/** The canonical outcome of the resolution. */
export type MollieResolutionOutcome = string;

/** The type of resolution applied to the dispute. */
export type MollieResolutionTypeResponse = string;

/** Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint. */
export type MollieResource = string;

/** The deadline by which a response to the dispute is expected, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
export type MollieResponseDueBefore = string;

export type MollieRouteCreateResponse = MollieEntityRoute &
	Record<string, MollieJsonValue>;

/** The type of destination. Currently only the destination type `organization` is supported. */
export type MollieRouteDestinationTypeResponse = string;

export type MollieRouteGetResponse = MollieEntityRoute &
	Record<string, MollieJsonValue>;

export type MollieRouteToken = string;

export type MollieSalesInvoiceDiscountResponse = {
	type?: MollieSalesInvoiceDiscountTypeResponse | null;
	/** A string containing an exact monetary amount in the given currency, or the percentage. */
	value?: string | null;
} | null;

/** The type of discount. */
export type MollieSalesInvoiceDiscountTypeResponse = string;

/** The e-invoice submission status for the invoice, if it was configured to be an e-invoice. */
export type MollieSalesInvoiceEInvoiceStatus = string;

export type MollieSalesInvoiceEmailDetails = {
	/** The subject of the email to be sent. */
	subject?: string | null;
	/** The body of the email to be sent. To add newline characters, you can use `\n`. */
	body?: string | null;
} | null;

export type MollieSalesInvoiceLineItemResponse = {
	/** A description of the line item. For example *LEGO 4440 Forest Police Station*. */
	description?: string | null;
	/** The number of items. */
	quantity?: number | null;
	/** The vat rate to be applied to this line item. */
	vatRate?: string | null;
	/** The price of a single item excluding VAT. For example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each. The unit price can be zero in case of free items. */
	unitPrice?: MollieAmount | null;
	/** The discount to be applied to the line item. */
	discount?: MollieSalesInvoiceDiscountResponse | null;
};

export type MollieSalesInvoicePaymentDetailsResponse = {
	source?: MollieSalesInvoicePaymentDetailsSourceResponse | null;
	/** A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and `payment`. */
	sourceReference?: string | null;
};

/** The way through which the invoice is to be set to paid. */
export type MollieSalesInvoicePaymentDetailsSourceResponse = string;

/** The payment term to be set on the invoice. */
export type MollieSalesInvoicePaymentTermResponse = string | null;

/** The locale for the recipient, to be used for translations in PDF generation and payment pages. */
export type MollieSalesInvoiceRecipientLocaleResponse = string;

export type MollieSalesInvoiceRecipientResponse = {
	type?: MollieSalesInvoiceRecipientTypeResponse | null;
	/** The title of the `consumer` type recipient, for example Mr. or Mrs.. */
	title?: string | null;
	/** The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain only numbers. */
	givenName?: string | null;
	/** The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain only numbers. */
	familyName?: string | null;
	/** The trading name of the `business` type recipient. */
	organizationName?: string | null;
	/** The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber` has to be provided. */
	organizationNumber?: string | null;
	/** The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber` has to be provided. */
	vatNumber?: string | null;
	/** The email address of the recipient. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
	email?: string | null;
	/** The phone number of the recipient. */
	phone?: string | null;
	/** A street and street number. */
	streetAndNumber?: string | null;
	/** Any additional addressing details, for example an apartment number. */
	streetAdditional?: string | null;
	/** A postal code. */
	postalCode?: string | null;
	/** The recipient's city. */
	city?: string | null;
	/** The recipient's region. */
	region?: string | null;
	/** A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
	country?: string | null;
	locale?: MollieSalesInvoiceRecipientLocaleResponse | null;
} | null;

/** The type of recipient, either `consumer` or `business`. This will determine what further fields are required on the `recipient` object. */
export type MollieSalesInvoiceRecipientTypeResponse = string;

export type MollieSalesInvoiceResponse = MollieEntitySalesInvoiceResponse & {
	status?: MollieSalesInvoiceStatusResponse | null;
	/** Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the provided details. Required for `paid` status. */
	paymentDetails?: Array<MollieSalesInvoicePaymentDetailsResponse> | null;
};

/** The current status of the invoice. */
export type MollieSalesInvoiceStatusResponse = string;

/** The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the price. `inclusive` means the prices you are providing to us already contain the VAT you want to apply. */
export type MollieSalesInvoiceVatModeResponse = string;

/** The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it. */
export type MollieSalesInvoiceVatSchemeResponse = string;

export type MollieSalesInvoiceToken = string;

export type MollieSequenceTypeResponse = string;

export type MollieSessionLineItemResponse = {
	type?: MolliePaymentLineTypeResponse | null;
	/** A description of the line item. For example *LEGO 4440 Forest Police Station*. */
	description?: string | null;
	/** The number of items. */
	quantity?: number | null;
	/** The unit for the quantity. For example *pcs*, *kg*, or *cm*. */
	quantityUnit?: string | null;
	/** The price of a single item including VAT. For example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each. For types `discount`, `store_credit`, and `gift_card`, the unit price must be negative. The unit price can be zero in case of free items. */
	unitPrice?: MollieAmount | null;
	/** Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount type. */
	discountAmount?: MollieAmount | null;
	/** The total amount of the line, including VAT and discounts. Should match the following formula: `(unitPrice × quantity) - discountAmount`. The sum of all `totalAmount` values of all order lines should be equal to the full payment amount. */
	totalAmount?: MollieAmount | null;
	/** The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and not as a float, to ensure the correct number of decimals are passed. */
	vatRate?: string | null;
	/** The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be calculated with the formula `totalAmount × (vatRate / (100 + vatRate))`. Any deviations from this will result in an error. For example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT… */
	vatAmount?: MollieAmount | null;
	/** The SKU, EAN, ISBN or UPC of the product sold. */
	sku?: string | null;
	/** A link pointing to an image of the product sold. */
	imageUrl?: string | null;
	/** A link pointing to the product page in your web shop of the product sold. */
	productUrl?: string | null;
};

/** Customer details that should be collected during checkout. */
export type MollieSessionRequiredCustomerDetailsResponse = string;

export type MollieSessionResponse = MollieEntitySessionResponse &
	Record<string, MollieJsonValue>;

export type MollieSessionSequenceTypeResponse = string;

/** The Checkout Session's status. */
export type MollieSessionStatus = string;

export type MollieSessionToken = string;

/** The capture's status. Settlement captures always have a status of `succeeded`. */
export type MollieSettlementCaptureStatus = string;

/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. This endpoint always points to your organization's current open or next settlement rather than one specific settlement, so it doesn't return links to that settlement's payments, captures, refunds,… */
export type MollieSettlementConvenienceLinks = {
	self?: MollieUrl | null;
	documentation?: MollieUrl | null;
};

/** The identifier uniquely referring to this settlement. */
export type MollieSettlementId = MollieSettlementToken;

/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
export type MollieSettlementLinks = {
	self?: MollieUrl | null;
	/** The API resource URL of the [payments](https://docs.mollie.com/reference/list-payments) included in this settlement. */
	payments?: MollieUrl | null;
	/** The API resource URL of the [captures](https://docs.mollie.com/reference/list-captures) included in this settlement. */
	captures?: MollieUrl | null;
	/** The API resource URL of the [refunds](https://docs.mollie.com/reference/list-refunds) deducted from this settlement. */
	refunds?: MollieUrl | null;
	/** The API resource URL of the [chargebacks](https://docs.mollie.com/reference/list-chargebacks) deducted from this settlement. */
	chargebacks?: MollieUrl | null;
	/** The API resource URL of the [invoice](https://docs.mollie.com/reference/list-invoices). */
	invoice?: MollieUrlNullable | null;
	documentation?: MollieUrl | null;
};

/** The method the cost or revenue subtotal applies to. This is usually a payment method, but can also represent a correction or transaction type that is not tied to a specific payment method. */
export type MollieSettlementMethod = string | null;

/** Whether this entity was created in live mode or in test mode. Settlements are always in live mode. */
export type MollieSettlementMode = string;

/** The payment's status. Settlement payments always have a status of `paid`. */
export type MollieSettlementPaymentStatus = string;

/** The refund's status. Settlement refunds are normally `refunded`, but can be `failed` if the refund could not be processed. */
export type MollieSettlementRefundStatus = string;

/** The status of the settlement. */
export type MollieSettlementStatus = string;

export type MollieSettlementToken = string;

export type MollieShipmentToken = string;

export type MollieStatus = MollieDisputeStatus;

/** Represents an entry in the transfer's status history, recording a past status transition. */
export type MollieStatusHistoryEntryResponse = {
	/** The status that the transfer transitioned to. */
	status?: MollieTransferStatus | null;
	createdAt?: MollieCreatedAt | null;
	statusReason?: MollieStatusReason2 | null;
};

/** This object offers details about the status of a payment. Currently it is only available for point-of-sale payments. You can find more information about the possible values of this object on [this page](https://docs.mollie.com/reference/status-reasons).** */
export type MollieStatusReason = {
	code?:
		| (string &
				(
					| MollieStatusReasonCardSchemeResponse
					| MollieStatusReasonMerchantResponse
					| MollieStatusReasonTerminalResponse
					| MollieStatusReasonVoucherResponse
				))
		| null;
	/** A description of the status reason, localized according to the payment `locale`. */
	message?: string | null;
} | null;

/** A human-readable reason explaining the current status of the transfer. Only populated when the transfer has reached a terminal status of `failed`, `rejected`, or `blocked`. This field is `null` for transfers that have not reached one of these statuses. */
export type MollieStatusReason2 = {
	code?: MollieStatusReasonCodeResponse | null;
	/** Provides further details about failure indicated. This field is only populated if the`code` field is set to `error`. */
	message?: string | null;
} | null;

export type MollieStatusReasonCardSchemeResponse = string;

/** A machine-readable code indicating the reason for the transfer's terminal status. */
export type MollieStatusReasonCodeResponse = string;

export type MollieStatusReasonMerchantResponse = string;

export type MollieStatusReasonTerminalResponse = string;

export type MollieStatusReasonVoucherResponse = string;

export type MollieSubGroup = {
	amount?: MollieAmount | null;
	subtotals?: Array<MollieSubTotals2> | null;
};

export type MollieSubTotals = {
	/** Number of transactions of this type */
	count?: number | null;
	/** Payment type of the transactions */
	method?: MolliePaymentMethod | null;
	/** In case of payments transactions with card, the card issuer will be available */
	cardIssuer?: MollieBalanceCardIssuer | null;
	/** In case of payments trnsactions with card, the card audience will be available. */
	cardAudience?: MollieBalanceCardAudience | null;
	/** In case of payments transactions with card, the card region will be available. */
	cardRegion?: MollieBalanceCardRegion | null;
	/** Present when the transaction represents a fee. */
	feeType?: MollieBalanceFeeType | null;
	/** Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation. */
	prepaymentPartType?: MollieBalancePrepaymentPartType | null;
	/** Represents the transaction type */
	transactionType?: MollieBalanceTransactionType | null;
};

export type MollieSubTotals2 = {
	'sub-totals'?: Array<MollieSubTotals> | null;
	/** Number of transactions of this type */
	count?: number | null;
	/** Payment type of the transactions */
	method?: MolliePaymentMethod | null;
	/** In case of payments transactions with card, the card issuer will be available */
	cardIssuer?: MollieBalanceCardIssuer | null;
	/** In case of payments trnsactions with card, the card audience will be available. */
	cardAudience?: MollieBalanceCardAudience | null;
	/** In case of payments transactions with card, the card region will be available. */
	cardRegion?: MollieBalanceCardRegion | null;
	/** Present when the transaction represents a fee. */
	feeType?: MollieBalanceFeeType | null;
	/** Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation. */
	prepaymentPartType?: MollieBalancePrepaymentPartType | null;
	/** Represents the transaction type */
	transactionType?: MollieBalanceTransactionType | null;
};

/** The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used. */
export type MollieSubscriptionMethodResponse = string | null;

export type MollieSubscriptionResponse = MollieEntitySubscription &
	Record<string, MollieJsonValue>;

/** The subscription's current status is directly related to the status of the underlying customer or mandate that is enabling the subscription. */
export type MollieSubscriptionStatusResponse = string;

export type MollieSubscriptionToken = string;

/** The VAT situation applied to this group of billable variants. Defaults to `standard` when omitted. */
export type MollieTaxSchemeVatTreatmentResponse = string;

export type MollieTaxSchemeToken = string;

/** The brand of the terminal. */
export type MollieTerminalBrand = string | null;

/** The model of the terminal. For example for a PAX A920, this field's value will be `A920`. */
export type MollieTerminalModel = string | null;

/** The status of the terminal. */
export type MollieTerminalStatus = string;

export type MollieTerminalPairingCodeToken = string;

export type MollieTerminalToken = string;

/** Whether to create the entity in test mode or live mode. Most API credentials are specifically created for either live mode or test mode, in which case this parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting `testmode`… */
export type MollieTestmodeCreate = boolean | null;

/** A party involved in the transfer, representing either the debtor (sender) or creditor (recipient). Contains the party's name and account details. */
export type MollieTransferParty = {
	/** The full name of the account holder. */
	fullName?: string | null;
	/** The bank account details of the party. */
	account?: {
		/** The IBAN (International Bank Account Number) of the account holder. */
		iban?: string | null;
	} | null;
};

export type MollieTransferResponse = MollieEntityTransferResponse;

/** The scheme, as requested by the client. */
export type MollieTransferSchemeResponse = {
	type?: MollieTransferSchemeTypeResponse | null;
};

/** The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer. */
export type MollieTransferSchemeTypeResponse = string;

/** The status of the transfer. */
export type MollieTransferStatus = string;

export type MollieTransferToken = string;

export type MollieUnmatchedCreditTransferActionResponse =
	MollieEntityUnmatchedCreditTransferAction & Record<string, MollieJsonValue>;

export type MollieUnmatchedCreditTransferActionStatus = string;

export type MollieUnmatchedCreditTransferActionType = string;

export type MollieUnmatchedCreditTransferStatus = string;

export type MollieUnmatchedCreditTransferActionToken = string;

export type MollieUnmatchedCreditTransferToken = string;

/** The timestamp of the latest accepted update to the dispute. */
export type MollieUpdatedAt = string;

/** In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field. */
export type MollieUrl = {
	/** The actual URL string. */
	href?: string | null;
	/** The content type of the page or endpoint the URL points to. */
	type?: string | null;
};

/** In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field. */
export type MollieUrlNullable = {
	/** The actual URL string. */
	href?: string | null;
	/** The content type of the page or endpoint the URL points to. */
	type?: string | null;
} | null;

/** The Verification of Payee response object. Contains the result of verifying the creditor's account holder name against the records held by the receiving bank. */
export type MollieVerificationOfPayeeResponse = {
	/** Indicates the response contains a payee verification object. Will always contain the string `business-account-payee-verification` for this endpoint. */
	resource?: string | null;
	mode?: MollieMode | null;
	/** The bank account details of the creditor that were verified. */
	creditorBankAccount?: MollieCreditorBankAccountResponse | null;
	verificationResult?: {
		outcome?: MollieVerificationResult | null;
		/** The corrected name if the verification result is `close_match`. */
		accountHolderName?: string | null;
	} | null;
	createdAt?: MollieCreatedAt | null;
};

/** The result of the Verification of Payee check. */
export type MollieVerificationResult = string;

export type MollieVoucher = {
	/** Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this endpoint. */
	resource?: string | null;
	/** The unique identifier of the payment method issuer. */
	id?: string | null;
	/** The full name of the payment method issuer. */
	name?: string | null;
	/** URLs of images representing the payment method issuer. */
	image?: {
		/** The URL pointing to an icon of 32 by 24 pixels. */
		size1x?: string | null;
		/** The URL pointing to an icon of 64 by 48 pixels. */
		size2x?: string | null;
		/** The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can scale to any desired size without compromising visual quality. */
		svg?: string | null;
	} | null;
	status?: MollieMethodIssuerStatus | null;
	/** Information regarding the *contractor*. Only relevant for `voucher` issuers. */
	contractor?: {
		id?: string | null;
		name?: string | null;
		contractId?: string | null;
	} | null;
	/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
	_links?: {
		self?: MollieUrl | null;
		documentation?: MollieUrl | null;
	} | null;
};

/** The list of events to enable for this webhook. You may specify `'*'` to add all events, except those that require explicit selection. */
export type MollieWebhookEventTypesResponse = string;

/** The subscription's current status. */
export type MollieWebhookStatus = string;

export type MollieOperationInputs = {
	'balanceTransfers.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00. */
		amount: MollieAmountInput;
		source: MollieEntityBalanceTransferPartyInput;
		destination: MollieEntityBalanceTransferPartyInput;
		/** The transfer description for initiating party. */
		description: string;
		category?: MollieBalanceTransferCategoryInput;
		/** A JSON object that you can attach to a balance transfer. This can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB. */
		metadata?: Record<string, MollieJsonValue>;
		testmode?: MollieOauthTestmodeCreateInput;
	};
	'balanceTransfers.get': {
		/** Provide the ID of the related balance transfer. */
		balanceTransferId: MollieConnectBalanceTransferTokenInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'balanceTransfers.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'balances.get': {
		/** Provide the ID of the related balance. */
		balanceId: MollieBalanceTokenInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'balances.getPrimary': Record<string, never>;
	'balances.getReport': {
		/** Provide the ID of the related balance. */
		balanceId: MollieBalanceTokenInput;
		/** The start date of the report, in `YYYY-MM-DD` format. The from date is 'inclusive', and in Central European Time. This means a report with for example `from=2024-01-01` will include transactions from 2024-01-01 0:00:00 CET and onwards. */
		from: string;
		/** The end date of the report, in `YYYY-MM-DD` format. The until date is 'exclusive', and in Central European Time. This means a report with for example `until=2024-02-01` will include transactions up until 2024-01-31 23:59:59 CET. */
		until: string;
		/** You can retrieve reports in two different formats. With the `status-balances` format, transactions are grouped by status (e.g. `pending`, `available`), then by transaction type, and then by other sub-groupings where available (e.g. payment method). With the `transaction-categories` format,… */
		grouping?: MollieBalanceReportGroupingInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'balances.list': {
		/** Optionally only return balances with the given currency. For example: `EUR`. */
		currency?: string | null;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'balances.listTransactions': {
		/** Provide the ID of the related balance. */
		balanceId: MollieBalanceTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'businessAccounts.verifyPayee': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The bank account details of the creditor (recipient) to verify. */
		creditorBankAccount: MollieCreditorBankAccountInput;
		testmode?: MollieTestmodeCreateInput;
	};
	'capabilities.list': Record<string, never>;
	'captures.create': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The description of the capture. */
		description?: string;
		/** The amount captured. If no amount is provided, the full authorized amount is captured. */
		amount?: MollieAmountNullableInput;
		metadata?: MollieMetadataInput;
		testmode?: MollieTestmodeCreateInput;
	};
	'captures.get': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Provide the ID of the related capture. */
		captureId: MollieCaptureTokenInput;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'captures.list': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieCaptureTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'chargebacks.get': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Provide the ID of the related chargeback. */
		chargebackId: MollieChargebackTokenInput;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'chargebacks.list': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieChargebackTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'chargebacks.listAll': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieChargebackTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve chargebacks for. Most API credentials are linked to a single profile. In these cases the `profileId` is already implied. To retrieve all chargebacks across the organization, use an organization-level API credential and… */
		profileId?: MollieProfileTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'checkoutSessions.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		amount: MollieAmountInput;
		/** A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process. Any payment created for the Checkout Session will use the same description. */
		description: string;
		/** List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the Checkout Session's amount. All lines must have the same currency as the Checkout Session. */
		lines: Array<MollieSessionLineItemInput>;
		/** The URL your customer will be redirected to after the payment process. It could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the right page referencing the order when your customer returns. */
		redirectUrl: string;
		/** > 🚧 Private beta > > This property is currently in private beta, and the final specification may still change. Declare which customer details should be collected during checkout. Mollie can collect these details for you with the Express Component and returns them on the Checkout Session's and… */
		requiredCustomerDetails?: Array<MollieSessionRequiredCustomerDetailsInput>;
		/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. */
		billingAddress?: MolliePaymentAddressInput;
		/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. */
		shippingAddress?: MolliePaymentAddressInput;
		/** > 🚧 Private beta > > This property is currently in private beta, and the final specification may still change. Shipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both. The `lines` of the Checkout Session must not contain a line with type `shipping_fee`.… */
		shipping?: {
			/** A fixed list of shipping options to show your customer during checkout. Use `callbackUrl` instead if your options depend on the customer's shipping address. */
			options?: Array<{
				/** The name of the shipping option, as shown to your customer. */
				description: string;
				/** Your own identifier for the shipping option. */
				reference: string;
				amount: MollieAmountInput;
			}>;
			/** The URL Mollie calls to retrieve shipping options whenever your customer selects or changes their shipping address. Requires `https://` for live mode. In test mode, `http://` is also allowed. See the [shipping options… */
			callbackUrl?: string;
		};
		/** The ID of the [customer](https://docs.mollie.com/reference/get-customer) the Checkout Session is being created for. This is used primarily for recurring payments, but can also be used on regular payments to enable single-click payments. If `sequenceType` is set to `first`, this field is required. */
		customerId?: MollieCustomerTokenInput;
		/** **Only relevant for recurring payments.** Indicate if this Checkout Session is used for a one-off or a first of a recurring payment. With a `first` payment, the customer agrees to automatic recurring charges taking place on their account in the future. Defaults to `oneoff`, which is a regular… */
		sequenceType?: MollieSessionSequenceTypeInput;
		/** Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. Any payment created for the Checkout Session will use the same metadata. */
		metadata?: Record<string, MollieJsonValue>;
		payment?: {
			/** The webhook URL where we will send payment status updates to. This URL will be automatically set as the webhook URL for all payments created for this Checkout Session. */
			webhookUrl?: string;
		};
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. When using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and Organization tokens, the `profileId` is required. For more information, see [Authentication](https://docs.mollie.com/reference/authentication). */
		profileId?: MollieProfileTokenInput;
		testmode?: MollieTestmodeCreateInput;
	};
	'checkoutSessions.get': {
		/** Provide the ID of the related Checkout Session. */
		sessionId: MollieSessionTokenInput;
	};
	'clientLinks.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** Personal data of your customer. */
		owner: {
			/** The email address of your customer. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
			email: string;
			/** The given name (first name) of your customer. */
			givenName: string;
			/** The family name (surname) of your customer. */
			familyName: string;
			/** Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred language of the logged in merchant will be used and this parameter is ignored. When this parameter is omitted, the browser language will be used instead. */
			locale?: MollieLocaleResponseInput;
		};
		/** Name of the organization. */
		name: string;
		/** Address of the organization. */
		address: {
			/** The street name and house number of the organization. */
			streetAndNumber?: string | null;
			/** The postal code of the organization. Required if a street address is provided and if the country has a postal code system. */
			postalCode?: string | null;
			/** The city of the organization. Required if a street address is provided. */
			city?: string | null;
			/** The country of the address in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
			country: string;
		};
		/** The registration number of the organization at their local chamber of commerce. */
		registrationNumber?: string | null;
		/** The VAT number of the organization, if based in the European Union. VAT numbers are verified against the international registry *VIES*. */
		vatNumber?: string | null;
		/** The legal entity type of the organization, based on its country of origin. Please refer to the [legal entity list](https://docs.mollie.com/reference/common-data-types#legal-entity) for all possible options. */
		legalEntity?: string;
		/** The registration office that the organization was registered at. Please refer to the [registration office list](https://docs.mollie.com/reference/common-data-types#registration-office) for all possible options. */
		registrationOffice?: string;
		/** The incorporation date of the organization (format `YYYY-MM-DD`) */
		incorporationDate?: string | null;
	};
	'clients.get': {
		/** Provide the ID of the related organization. */
		organizationId: MollieOrganizationTokenInput;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
	};
	'clients.getBillingConfiguration': {
		/** Provide the ID of the related organization. */
		organizationId: MollieOrganizationTokenInput;
		/** This endpoint allows embedding related API items by appending the following values via the `_embed` query string parameter. Multiple values can be requested together. * `tax-scheme`: Include the tax scheme attached to this client, if any. * `invoice-template`: Include the invoice template… */
		_embed?: Array<MollieBillingConfigurationEmbedInput>;
	};
	'clients.list': {
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
	};
	'clients.updateBillingConfiguration': {
		/** Provide the ID of the related organization. */
		organizationId: MollieOrganizationTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The identifier of the tax scheme to attach to this client's billing configuration. Pass `null` to detach the client's current tax scheme. */
		taxSchemeId?: string | null;
		/** The identifier of the invoice template to attach to this client's billing configuration. Pass `null` to detach the client's current invoice template. */
		invoiceTemplateId?: string | null;
	};
	'customers.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The full name of the customer. */
		name?: string | null;
		/** The email address of the customer. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
		email?: string | null;
		/** Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if absolutely necessary. If not provided, the browser language will be used which is typically highly accurate. */
		locale?: MollieLocaleResponseInput;
		metadata?: MollieMetadataInput;
		testmode?: MollieTestmodeCreateInput;
	};
	'customers.createPayment': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		mode?: MollieModeInput;
		/** The description of the payment will be shown to your customer on their card or bank statement when possible. We truncate the description automatically according to the limits of the used payment method. The description is also visible in any exports you generate. We recommend you use a unique… */
		description: string;
		/** The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00. You can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be retrieved using the Get method endpoint. If a tip was added for a… */
		amount: MollieAmountInput;
		/** The URL your customer will be redirected to after the payment process. It could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the right page referencing the order when your customer returns. The parameter is normally required, but can be… */
		redirectUrl?: string | null;
		/** The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not provided, the customer will be redirected to the `redirectUrl` instead — see above. Mollie will always give you status updates via webhooks, including for the canceled status. This… */
		cancelUrl?: string | null;
		/** The webhook URL where we will send payment status updates to. The webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment. The webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use webhook… */
		webhookUrl?: string | null;
		/** Optionally provide the order lines for the payment. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the payment. Required for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`. */
		lines?: Array<
			MolliePaymentLineItemInput & {
				/** The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout to inform the shopper of the details for recurring products in the payments. */
				recurring?: MollieRecurringLineItemInput;
			}
		> | null;
		/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. Required for payment method `alma`, `in3`, `klarna`,… */
		billingAddress?: MolliePaymentAddressInput & {
			/** The name of the organization, in case the addressee is an organization. Required for payment method `billie`. */
			organizationName?: MollieJsonValue;
		};
		/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. */
		shippingAddress?: MolliePaymentAddressInput;
		/** Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale is highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser language will be used instead if supported by the payment method. You… */
		locale?: MollieLocaleInput;
		/** Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment method and your customer will skip the selection screen and is sent directly to the chosen payment method. The parameter enables you to fully integrate the payment method selection… */
		method?: MollieMethodInput | Array<MollieMethodInput>;
		/** **Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.** **⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information on the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**… */
		issuer?: string | null;
		/** For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT rates you have used for the order to ensure your customer's country matches the VAT country. Use this parameter to restrict the payment methods available to your customer to those… */
		restrictPaymentMethodsToCountry?: string | null;
		metadata?: MollieMetadataInput;
		captureMode?: MollieCaptureModeInput;
		/** **Only relevant if you wish to manage authorization and capturing separately.** Some payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a later point either be 'captured' or canceled. By default, we charge the customer's card or bank… */
		captureDelay?: string | null;
		/** With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. If you use OAuth to create payments on a connected merchant's account, you can charge a fee using this `applicationFee` parameter. If the payment succeeds, the fee will be… */
		applicationFee?: {
			/** The fee that you wish to charge. Be careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge a €0.99 fee on a €1.00 payment. */
			amount: MollieAmountInput;
			/** The description of the application fee. This will appear on settlement reports towards both you and the connected merchant. */
			description: string;
		} | null;
		/** *This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.* With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. If you create payments on your own account that you want to split… */
		routing?: Array<MollieEntityPaymentRouteInput> | null;
		/** **Only relevant for recurring payments.** Indicate which part of a recurring sequence this payment is for. Recurring payments can only take place if a mandate is available. A common way to establish such a mandate is through a `first` payment. With a `first` payment, the customer agrees to… */
		sequenceType?: MollieSequenceTypeInput;
		/** **Only relevant for recurring payments and stored cards.** When creating recurring or stored cards payments, the ID of a specific [mandate](https://docs.mollie.com/reference/get-mandate) can be supplied to indicate which of the customer's accounts should be debited. */
		mandateId?: MollieMandateTokenInput | null;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. When using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and Organization tokens, the `profileId` is required. For more information, see [Authentication](https://docs.mollie.com/reference/authentication). */
		profileId?: MollieProfileTokenInput;
		statusReason?: MollieStatusReasonInput;
		details?: MolliePaymentDetailsInput;
		createdAt?: MollieCreatedAtInput;
		/** The date the bank transfer payment should expire, in `YYYY-MM-DD` format. The minimum date is tomorrow, and the maximum date is 100 days after tomorrow. Sending `null` has the same effect as omitting the field. After you created the payment, you can still update the `dueDate` via [Update… */
		dueDate?: string | null;
		/** Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, allowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. */
		storeCredentials?: boolean;
		testmode?: MollieTestmodeCreateInput;
		/** The [Apple Pay Payment](https://developer.apple.com/documentation/apple_pay_on_the_web/applepaypayment) token object (encoded as JSON) that is part of the result of authorizing a payment request. The token contains the payment information needed to authorize the payment. The object should be… */
		applePayPaymentToken?: string;
		/** Billie is a business-to-business (B2B) payment method. It requires extra information to identify the organization that is completing the payment. It is recommended to include these parameters up front for a seamless flow. Otherwise, Billie will ask the customer to complete the missing fields… */
		company?: {
			/** The organization's registration number. */
			registrationNumber?: string;
			/** The organization's VAT number. */
			vatNumber?: string;
			/** The organization's entity type. */
			entityType?: string;
		};
		/** When creating credit card payments using Mollie Components, you need to provide the card token you received from the card component in this field. The token represents the customer's card information needed to complete the payment. **Note:** field only valid for `oneoff` and `first` payments.… */
		cardToken?: string;
		/** The Google Pay payment token object (encoded as JSON) returned by the Google Pay SDK after the customer authorizes the payment. The token contains the payment information needed to complete the payment. The object should be passed encoded in a JSON string. */
		googlePayPaymentToken?: string;
		/** Number of the voucher. */
		voucherNumber?: string;
		/** The PIN on the gift card. You can supply this to prefill the PIN, if the card has any. */
		voucherPin?: string;
		/** The customer's date of birth. If not provided via the API, iDeal in3 will ask the customer to provide it during the payment process. */
		consumerDateOfBirth?: string;
		/** For some industries, additional purchase information can be sent to Klarna to increase the authorization rate. You can submit your extra data in this field if you have agreed upon this with Klarna. This field should be an object containing any of the allowed keys and sub-objects described at the… */
		extraMerchantData?: Record<string, MollieJsonValue>;
		/** The unique ID you have used for the PayPal fraud library. You should include this if you use PayPal for an on-demand payment. */
		sessionId?: string;
		/** Indicate if you are about to deliver digital goods, such as for example a software license. Setting this parameter can have consequences for your PayPal Seller Protection. Refer to [PayPal's documentation](https://www.paypal.com/us/webapps/mpp/ua/seller-protection) for more information. */
		digitalGoods?: boolean;
		/** Used by paysafecard for customer identification across payments. When you generate a customer reference yourself, make sure not to put personal identifiable information or IP addresses in the customer reference directly. If not provided, Mollie will use a hashed version of the customer's IP address. */
		customerReference?: string;
		/** The ID of the terminal device where you want to initiate the payment on. See also the [Terminals API](https://docs.mollie.com/reference/terminals-api). */
		terminalId?: string;
	};
	'customers.delete': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodeInput;
	};
	'customers.get': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'customers.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieCustomerTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'customers.listPayments': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MolliePaymentTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve the resources for. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter… */
		profileId?: MollieProfileTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'customers.update': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		mode?: MollieModeInput;
		/** The full name of the customer. */
		name?: string | null;
		/** The email address of the customer. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
		email?: string | null;
		/** Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if absolutely necessary. If not provided, the browser language will be used which is typically highly accurate. */
		locale?: MollieLocaleResponseInput;
		metadata?: MollieMetadataInput;
		createdAt?: MollieCreatedAtInput;
		testmode?: MollieTestmodePatchInput;
	};
	'disputes.createDefense': {
		/** Provide the ID of the related dispute. */
		disputeId: MollieDisputeTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
		/** A client-generated key that prevents duplicate submissions. The same key for an organization returns the cached response for 24 hours. Use a key no longer than 64 characters. */
		idempotencyKey?: string | null;
		/** Additional information about the defense. */
		description?: string | null;
		evidence: Array<{
			/** The ID of an uploaded evidence file. */
			fileId: string;
			/** A short description of the evidence. */
			description?: string | null;
			type: MollieEvidenceTypeInput;
		}>;
	};
	'disputes.createResolution': {
		/** Provide the ID of the related dispute. */
		disputeId: MollieDisputeTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
		/** A client-generated key that prevents duplicate resolutions. The same key for an organization returns the cached response for 24 hours. Use a key no longer than 64 characters. */
		idempotencyKey?: string | null;
		type: MollieResolutionTypeInput;
	};
	'disputes.get': {
		/** Provide the ID of the related dispute. */
		disputeId: MollieDisputeTokenInput;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. Separate values with a comma. */
		embed?:
			| MollieDisputeEmbedInput
			| `${NonNullable<MollieDisputeEmbedInput>},${string}`;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'disputes.getDefense': {
		/** Provide the ID of the related dispute. */
		disputeId: MollieDisputeTokenInput;
		/** Provide the ID of the related defense. */
		defenseId: MollieDisputeDefenseTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'disputes.list': {
		/** The last dispute ID from the previous page. */
		from?: string | null;
		/** The maximum number of disputes to return. Defaults to 10. */
		limit?: number | null;
		/** Filter disputes by status. */
		status?: MollieDisputeStatusInput;
		/** Filter disputes by payment ID. */
		paymentId?: MolliePaymentTokenInput;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered starting from the ones with the nearest response deadline. */
		'sort[responseDueBefore]'?: MollieDisputeSortResponseDueBeforeInput;
		/** Sort disputes by their latest update, oldest first. Use this for update-time synchronization. */
		'sort[updatedAt]'?: MollieDisputeSortUpdatedAtInput;
		/** Include disputes updated at or after this timestamp. Use the `updatedUntil` value from the first page as the upper watermark for the scan. */
		updatedSince?: string | null;
		/** An opaque continuation cursor for update-time synchronization. Follow the next link unchanged. */
		cursor?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'disputes.listDefenses': {
		/** Provide the ID of the related dispute. */
		disputeId: MollieDisputeTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
		/** The last defense ID from the previous page. */
		from?: string | null;
		/** The maximum number of defenses to return. Defaults to 10. */
		limit?: number | null;
	};
	'disputes.listForPayment': {
		/** The ID of the payment to list disputes for. */
		paymentId: MolliePaymentTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
		/** The last dispute ID from the previous page. */
		from?: string | null;
		/** The maximum number of disputes to return. Defaults to 10. */
		limit?: number | null;
	};
	'draftTransfers.cancel': {
		/** Provide the ID of the related draft transfer. */
		draftTransferId: MollieDraftTransferTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodeInput;
	};
	'draftTransfers.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The IBAN of the debtor's (sender) Mollie Business Account. */
		debtorIban: string;
		/** The creditor (recipient) of the draft transfer, including their name and account details. */
		creditor: MollieDraftTransferPartyInput;
		/** The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00. Only `EUR` is supported. */
		amount: MollieAmountInput;
		/** A short description of the draft transfer. Once approved, this will appear on the bank statement of both the debtor and creditor. */
		description: string | null;
		/** The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format. */
		scheduledExecutionDate?: string | null;
		testmode?: MollieTestmodeCreateInput;
	};
	'draftTransfers.get': {
		/** Provide the ID of the related draft transfer. */
		draftTransferId: MollieDraftTransferTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'draftTransfers.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Filter the list by draft transfer status. Omit to return draft transfers in any status. */
		status?: MollieDraftTransferStatusInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'files.get': {
		/** Provide the ID of the related file. */
		fileId: MollieFileTokenInput;
	};
	'files.list': {
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** Filter files by purpose. */
		purpose?: MollieFilePurposeInput;
	};
	'files.upload': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers for the multipart/form-data protocol. */
		file: FileInput;
		purpose: MollieFilePurposeInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity will belong to. */
		profileId?: string;
	};
	'invoiceTemplates.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** A name to help identify this invoice template. */
		name: string;
		locale: MollieInvoiceTemplateLocaleInput;
		/** A memo shown on the invoice for invoices generated with this template. */
		memo?: string | null;
		/** The delivery methods used to send invoices generated with this template. Both `email` and `e-invoice` can be requested together. */
		deliveryMethods: Array<MollieInvoiceTemplateDeliveryMethodInput>;
	};
	'invoiceTemplates.delete': {
		/** Provide the ID of the related invoice template. */
		invoiceTemplateId: MollieInvoiceTemplateTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'invoiceTemplates.get': {
		/** Provide the ID of the related invoice template. */
		invoiceTemplateId: MollieInvoiceTemplateTokenInput;
	};
	'invoiceTemplates.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
	};
	'invoiceTemplates.update': {
		/** Provide the ID of the related invoice template. */
		invoiceTemplateId: MollieInvoiceTemplateTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** A name to help identify this invoice template. */
		name?: string;
		locale?: MollieInvoiceTemplateLocaleInput;
		/** A memo shown on the invoice for invoices generated with this template. */
		memo?: string;
		/** The delivery methods used to send invoices generated with this template. Both `email` and `e-invoice` can be requested together. Omit this field to leave the current delivery methods unchanged; an empty array is treated the same as omitting it. */
		deliveryMethods?: Array<MollieInvoiceTemplateDeliveryMethodInput>;
	};
	'invoices.get': {
		/** Provide the ID of the related invoice. */
		invoiceId: MollieInvoiceTokenInput;
	};
	'invoices.list': {
		/** Filter for an invoice with a specific invoice reference, for example `2024.10000`. */
		reference?: string | null;
		/** Filter for invoices of a specific year, for example `2024`. */
		year?: string | null;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
	};
	'mandates.create': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`. */
		id?: MollieMandateTokenInput;
		method: MollieMandateMethodInput;
		/** The customer's name. */
		consumerName: string;
		/** The customer's IBAN. Required for SEPA Direct Debit mandates. */
		consumerAccount?: string | null;
		/** The BIC of the customer's bank. */
		consumerBic?: string | null;
		/** The customer's email address. Required for PayPal mandates. */
		consumerEmail?: string | null;
		/** The date when the mandate was signed in `YYYY-MM-DD` format. */
		signatureDate?: string | null;
		/** A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will decline Direct Debit payments if the mandate reference is not unique. */
		mandateReference?: string | null;
		/** The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates. Must provide either this field or `payPalVaultId`, but not both. */
		paypalBillingAgreementId?: string | null;
		/** The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates. Must provide either this field or `paypalBillingAgreementId`, but not both. */
		payPalVaultId?: string | null;
		testmode?: MollieTestmodeCreateInput;
	};
	'mandates.get': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide the ID of the related mandate. */
		mandateId: MollieMandateTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'mandates.list': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieMandateTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** Returns only mandates that include the specified scopes. */
		scopes?: Array<MollieMandateScopesInput>;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'mandates.revoke': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide the ID of the related mandate. */
		mandateId: MollieMandateTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodeInput;
	};
	'methods.disable': {
		/** Provide the ID of the related profile. */
		profileId: MollieProfileTokenInput;
		/** Provide the ID of the related payment method. */
		methodId: MollieMethodIdInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'methods.disableIssuer': {
		/** Provide the ID of the related profile. */
		profileId: MollieProfileTokenInput;
		/** Provide the ID of the related payment method. */
		methodId: MollieMethodIdWithIssuerInput;
		/** Provide the ID of the related issuer. */
		issuerId: string;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'methods.enable': {
		/** Provide the ID of the related profile. */
		profileId: MollieProfileTokenInput;
		/** Provide the ID of the related payment method. */
		methodId: MollieMethodIdInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'methods.enableIssuer': {
		/** Provide the ID of the related profile. */
		profileId: MollieProfileTokenInput;
		/** Provide the ID of the related payment method. */
		methodId: MollieMethodIdWithIssuerInput;
		/** Provide the ID of the related issuer. */
		issuerId: string;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** When enabling a voucher issuer, an inbetween party may be involved which you have a contract with. Provide the contract ID for the first time you enable an issuer via this contractor. You can update the contract ID as long as it is not approved yet, by repeating the API call with a different… */
		contractId?: string | null;
	};
	'methods.get': {
		/** Provide the ID of the related payment method. */
		methodId: MollieMethodIdInput;
		/** Response language */
		locale?: MollieLocaleInput;
		/** If provided, the `minimumAmount` and `maximumAmount` will be converted to the given currency. An error is returned if the currency is not supported by the payment method. */
		currency?: string;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve the resources for. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter… */
		profileId?: MollieProfileTokenInput;
		/** This endpoint allows you to include additional information via the `include` query string parameter. */
		include?: string | null;
		/** Set this parameter to `first` to only return the methods that can be used for the first payment of a recurring sequence. Set it to `recurring` to only return methods that can be used for recurring payments or subscriptions. */
		sequenceType?: MollieSequenceTypeInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'methods.list': {
		/** Set this parameter to `first` to only return the enabled methods that can be used for the first payment of a recurring sequence. Set it to `recurring` to only return enabled methods that can be used for recurring payments or subscriptions. */
		sequenceType?: MollieSequenceTypeInput;
		/** Response language */
		locale?: MollieLocaleInput;
		/** If supplied, only payment methods that support the amount and currency are returned. Example: `/v2/methods?amount[value]=100.00&amount[currency]=USD` */
		amount?: MollieAmountInput;
		/** **⚠️ We no longer recommend using the Orders API. Please refer to the [Payments API](https://docs.mollie.com/reference/payments-api) instead.** Indicate if you will use the result for the [Create order](https://docs.mollie.com/reference/create-order) or the [Create payment](https://docs.mollie.com/reference/create-payment) endpoint. When passing the value `orders`, the result will include… */
		resource?: MollieMethodResourceParameterInput;
		/** The country taken from your customer's billing address in ISO 3166-1 alpha-2 format. This parameter can be used to check whether your customer is eligible for certain payment methods, for example for Klarna. Example: `/v2/methods?resource=orders&billingCountry=DE` */
		billingCountry?: string;
		/** A comma-separated list of the wallets you support in your checkout. Wallets often require wallet specific code to check if they are available on the shoppers device, hence the need to indicate your support. */
		includeWallets?:
			| MollieMethodIncludeWalletsParameterInput
			| `${MollieMethodIncludeWalletsParameterInput},${string}`;
		/** A comma-separated list of the line categories you support in your checkout. Example: `/v2/methods?orderLineCategories=eco,meal` */
		orderLineCategories?:
			| MollieLineCategoriesInput
			| `${MollieLineCategoriesInput},${string}`;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve the resources for. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter… */
		profileId?: MollieProfileTokenInput;
		/** This endpoint allows you to include additional information via the `include` query string parameter. */
		include?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'methods.listAll': {
		/** Response language */
		locale?: MollieLocaleInput;
		/** If supplied, only payment methods that support the amount and currency are returned. Example: `/v2/methods/all?amount[value]=100.00&amount[currency]=USD` */
		amount?: MollieAmountInput;
		/** This endpoint allows you to include additional information via the `include` query string parameter. */
		include?: string | null;
		/** Set this parameter to `first` to only return the methods that can be used for the first payment of a recurring sequence. Set it to `recurring` to only return methods that can be used for recurring payments or subscriptions. */
		sequenceType?: MollieSequenceTypeInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve the resources for. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter… */
		profileId?: MollieProfileTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'onboarding.getStatus': Record<string, never>;
	'onboarding.submit': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		organization?: {
			/** The name of the organization. */
			name?: string;
			/** The address of the organization. */
			address?: MollieAddressInput;
			/** The registration number of the organization at their local chamber of commerce. */
			registrationNumber?: string;
			/** The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT numbers are verified against the international registry *VIES*. The field can be omitted for merchants residing in other countries. */
			vatNumber?: string | null;
			vatRegulation?: MollieOnboardingVatRegulationInput;
		};
		profile?: {
			/** The profile's name, this will usually reflect the trade name or brand name of the profile's website or application. */
			name?: string;
			/** The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are allowed. */
			url?: string;
			/** The email address associated with the profile's trade name or brand. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
			email?: string;
			/** The phone number associated with the profile's trade name or brand. */
			phone?: string;
			/** The products or services offered by the profile's website or application. */
			description?: string | null;
			/** The industry associated with the profile's trade name or brand. Please refer to the [business category list](https://docs.mollie.com/reference/common-data-types) for all possible options. */
			businessCategory?: string;
		};
	};
	'organizations.get': {
		/** Provide the ID of the related organization. */
		organizationId: MollieOrganizationTokenInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'organizations.getCurrent': Record<string, never>;
	'organizations.getPartnerStatus': Record<string, never>;
	'paymentLinks.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		mode?: MollieModeInput;
		/** A short description of the payment link. The description is visible in the Dashboard and will be shown on the customer's bank or card statement when possible. */
		description: string;
		/** The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an amount. */
		amount?: MollieAmountNullableInput;
		/** The minimum amount of the payment link. This property is only allowed when there is no amount provided. The customer will be prompted to enter a value greater than or equal to the minimum amount. */
		minimumAmount?: MollieAmountNullableInput;
		/** The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided, the customer will be shown a generic message after completing the payment. */
		redirectUrl?: string | null;
		/** The webhook URL where we will send payment status updates to. The webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments resulting from the payment link. The webhookUrl must be reachable from Mollie's point of view, so you cannot use… */
		webhookUrl?: string | null;
		/** Optionally provide the order lines for the payment. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the payment. Required for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`. */
		lines?: Array<MolliePaymentLineItemInput> | null;
		/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. Required for payment method `in3`, `klarna`, `billie` and… */
		billingAddress?: MolliePaymentAddressInput;
		/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. */
		shippingAddress?: MolliePaymentAddressInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
		profileId?: string | null;
		/** Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple payments using the same link. If no value is specified, the field defaults to `false`, allowing only a single payment per link. */
		reusable?: boolean | null;
		createdAt?: MollieCreatedAtInput;
		/** The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front, the payment link will not expire automatically. */
		expiresAt?: string | null;
		allowedMethods?: MolliePaymentLinkMethodsInput;
		/** With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie merchants. If you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this `applicationFee` parameter. If a payment on the payment link… */
		applicationFee?: {
			/** The fee that you wish to charge. Be careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge a €0.99 fee on a €1.00 payment. */
			amount: MollieAmountInput;
			/** The description of the application fee. This will appear on settlement reports towards both you and the connected merchant. */
			description: string;
		};
		/** If set to `first`, a payment mandate is established right after a payment is made by the customer. Defaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment. The mandate ID can be retrieved by making a call to the [Payment Link Payments… */
		sequenceType?: MolliePaymentLinkSequenceTypeInput;
		/** **Only relevant when `sequenceType` is set to `first`** The ID of the [customer](https://docs.mollie.com/reference/get-customer) the payment link is being created for. If a value is not provided, the customer will be required to input relevant information which will be used to establish a mandate after the payment is made. */
		customerId?: string | null;
		testmode?: MollieTestmodeCreateInput;
	};
	'paymentLinks.delete': {
		/** Provide the ID of the related payment link. */
		paymentLinkId: MolliePaymentLinkTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodeInput;
	};
	'paymentLinks.get': {
		/** Provide the ID of the related payment link. */
		paymentLinkId: MolliePaymentLinkTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'paymentLinks.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MolliePaymentLinkTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'paymentLinks.listPayments': {
		/** Provide the ID of the related payment link. */
		paymentLinkId: MolliePaymentLinkTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MolliePaymentTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'paymentLinks.update': {
		/** Provide the ID of the related payment link. */
		paymentLinkId: MolliePaymentLinkTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** A short description of the payment link. The description is visible in the Dashboard and will be shown on the customer's bank or card statement when possible. Updating the description does not affect any previously existing payments created for this payment link. */
		description?: string;
		/** The minimum amount of the payment link. This property is only allowed when there is no amount provided. The customer will be prompted to enter a value greater than or equal to the minimum amount. */
		minimumAmount?: MollieAmountInput;
		/** Whether the payment link is archived. Customers will not be able to complete payments on archived payment links. */
		archived?: boolean;
		allowedMethods?: MolliePaymentLinkMethodsInput;
		/** Optionally provide the order lines for the payment. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the payment. Required for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`. */
		lines?: Array<MolliePaymentLineItemInput> | null;
		/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. Required for payment method `in3`, `klarna`, `billie` and… */
		billingAddress?: MolliePaymentAddressInput;
		/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. */
		shippingAddress?: MolliePaymentAddressInput;
		testmode?: MollieTestmodePatchInput;
	};
	'payments.cancel': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodeCreateInput;
	};
	'payments.create': {
		/** This endpoint allows you to include additional information via the `include` query string parameter. */
		include?: string | null;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The description of the payment will be shown to your customer on their card or bank statement when possible. We truncate the description automatically according to the limits of the used payment method. The description is also visible in any exports you generate. We recommend you use a unique… */
		description: string;
		/** The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00. You can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be retrieved using the Get method endpoint. If a tip was added for a… */
		amount: MollieAmountInput;
		/** The URL your customer will be redirected to after the payment process. It could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the right page referencing the order when your customer returns. The parameter is normally required, but can be… */
		redirectUrl?: string | null;
		/** The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not provided, the customer will be redirected to the `redirectUrl` instead — see above. Mollie will always give you status updates via webhooks, including for the canceled status. This… */
		cancelUrl?: string | null;
		/** The webhook URL where we will send payment status updates to. The webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment. The webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use webhook… */
		webhookUrl?: string | null;
		/** Optionally provide the order lines for the payment. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the payment. Required for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`. */
		lines?: Array<
			MolliePaymentLineItemInput & {
				/** The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout to inform the shopper of the details for recurring products in the payments. */
				recurring?: MollieRecurringLineItemInput;
			}
		> | null;
		/** The customer's billing address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. Required for payment method `alma`, `in3`, `klarna`,… */
		billingAddress?: MolliePaymentAddressInput & {
			/** The name of the organization, in case the addressee is an organization. Required for payment method `billie`. */
			organizationName?: MollieJsonValue;
		};
		/** The customer's shipping address details. We advise to provide these details to improve fraud protection and conversion. Should include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and `country`. */
		shippingAddress?: MolliePaymentAddressInput;
		/** Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale is highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser language will be used instead if supported by the payment method. You… */
		locale?: MollieLocaleInput;
		/** Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment method and your customer will skip the selection screen and is sent directly to the chosen payment method. The parameter enables you to fully integrate the payment method selection… */
		method?: MollieMethodInput | Array<MollieMethodInput>;
		/** **Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.** **⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information on the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**… */
		issuer?: string | null;
		/** For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT rates you have used for the order to ensure your customer's country matches the VAT country. Use this parameter to restrict the payment methods available to your customer to those… */
		restrictPaymentMethodsToCountry?: string | null;
		metadata?: MollieMetadataInput;
		captureMode?: MollieCaptureModeInput;
		/** **Only relevant if you wish to manage authorization and capturing separately.** Some payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a later point either be 'captured' or canceled. By default, we charge the customer's card or bank… */
		captureDelay?: string | null;
		/** With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. If you use OAuth to create payments on a connected merchant's account, you can charge a fee using this `applicationFee` parameter. If the payment succeeds, the fee will be… */
		applicationFee?: {
			/** The fee that you wish to charge. Be careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge a €0.99 fee on a €1.00 payment. */
			amount: MollieAmountInput;
			/** The description of the application fee. This will appear on settlement reports towards both you and the connected merchant. */
			description: string;
		} | null;
		/** *This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.* With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. If you create payments on your own account that you want to split… */
		routing?: Array<MollieEntityPaymentRouteInput> | null;
		/** **Only relevant for recurring payments.** Indicate which part of a recurring sequence this payment is for. Recurring payments can only take place if a mandate is available. A common way to establish such a mandate is through a `first` payment. With a `first` payment, the customer agrees to… */
		sequenceType?: MollieSequenceTypeInput;
		/** **Only relevant for recurring payments and stored cards.** When creating recurring or stored cards payments, the ID of a specific [mandate](https://docs.mollie.com/reference/get-mandate) can be supplied to indicate which of the customer's accounts should be debited. */
		mandateId?: MollieMandateTokenInput | null;
		/** The ID of the [customer](https://docs.mollie.com/reference/get-customer) the payment is being created for. This is used primarily for recurring payments, but can also be used on regular payments to enable single-click payments. If `sequenceType` is set to `recurring`, this field is required. */
		customerId?: MollieCustomerTokenInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. When using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and Organization tokens, the `profileId` is required. For more information, see [Authentication](https://docs.mollie.com/reference/authentication). */
		profileId?: MollieProfileTokenInput;
		/** The date the bank transfer payment should expire, in `YYYY-MM-DD` format. The minimum date is tomorrow, and the maximum date is 100 days after tomorrow. Sending `null` has the same effect as omitting the field. After you created the payment, you can still update the `dueDate` via [Update… */
		dueDate?: string | null;
		/** Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, allowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. */
		storeCredentials?: boolean;
		testmode?: MollieTestmodeCreateInput;
		/** The [Apple Pay Payment](https://developer.apple.com/documentation/apple_pay_on_the_web/applepaypayment) token object (encoded as JSON) that is part of the result of authorizing a payment request. The token contains the payment information needed to authorize the payment. The object should be… */
		applePayPaymentToken?: string;
		/** Billie is a business-to-business (B2B) payment method. It requires extra information to identify the organization that is completing the payment. It is recommended to include these parameters up front for a seamless flow. Otherwise, Billie will ask the customer to complete the missing fields… */
		company?: {
			/** The organization's registration number. */
			registrationNumber?: string;
			/** The organization's VAT number. */
			vatNumber?: string;
			/** The organization's entity type. */
			entityType?: string;
		};
		/** When creating credit card payments using Mollie Components, you need to provide the card token you received from the card component in this field. The token represents the customer's card information needed to complete the payment. **Note:** field only valid for `oneoff` and `first` payments.… */
		cardToken?: string;
		/** The Google Pay payment token object (encoded as JSON) returned by the Google Pay SDK after the customer authorizes the payment. The token contains the payment information needed to complete the payment. The object should be passed encoded in a JSON string. */
		googlePayPaymentToken?: string;
		/** Number of the voucher. */
		voucherNumber?: string;
		/** The PIN on the gift card. You can supply this to prefill the PIN, if the card has any. */
		voucherPin?: string;
		/** The customer's date of birth. If not provided via the API, iDeal in3 will ask the customer to provide it during the payment process. */
		consumerDateOfBirth?: string;
		/** For some industries, additional purchase information can be sent to Klarna to increase the authorization rate. You can submit your extra data in this field if you have agreed upon this with Klarna. This field should be an object containing any of the allowed keys and sub-objects described at the… */
		extraMerchantData?: Record<string, MollieJsonValue>;
		/** The unique ID you have used for the PayPal fraud library. You should include this if you use PayPal for an on-demand payment. */
		sessionId?: string;
		/** Indicate if you are about to deliver digital goods, such as for example a software license. Setting this parameter can have consequences for your PayPal Seller Protection. Refer to [PayPal's documentation](https://www.paypal.com/us/webapps/mpp/ua/seller-protection) for more information. */
		digitalGoods?: boolean;
		/** Used by paysafecard for customer identification across payments. When you generate a customer reference yourself, make sure not to put personal identifiable information or IP addresses in the customer reference directly. If not provided, Mollie will use a hashed version of the customer's IP address. */
		customerReference?: string;
		/** The ID of the terminal device where you want to initiate the payment on. See also the [Terminals API](https://docs.mollie.com/reference/terminals-api). */
		terminalId?: string;
	};
	'payments.get': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** This endpoint allows you to include additional information via the `include` query string parameter. */
		include?: string | null;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'payments.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MolliePaymentTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve the resources for. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter… */
		profileId?: MollieProfileTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'payments.releaseAuthorization': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		profileId?: MollieProfileIdInput;
		testmode?: MollieTestmodeCreateInput;
	};
	'payments.update': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		description?: MollieDescriptionInput;
		redirectUrl?: MollieRedirectUrlInput;
		cancelUrl?: MollieCancelUrlInput;
		webhookUrl?: MollieWebhookUrlInput;
		metadata?: MollieMetadataInput;
		method?: MollieMethodRequestInput;
		locale?: MollieLocale2Input;
		dueDate?: MollieDueDateInput;
		restrictPaymentMethodsToCountry?: MollieRestrictPaymentMethodsToCountryInput;
		testmode?: MollieTestmodePatchInput;
		issuer?: MollieIssuerInput;
		billingAddress?: MollieBillingAddressInput;
		shippingAddress?: MollieShippingAddressInput;
		billingEmail?: string;
	};
	'payouts.cancel': {
		/** Provide the ID of the payout. */
		payoutId: string;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'payouts.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`. */
		balanceId: string;
		/** The amount to pay out. When omitted from the request, the full available balance minus any configured balance reserve is paid out. Merchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out the full available balance. The value in the response reflects… */
		amount?: MollieAmountNullableInput;
		/** The description that will appear on the bank statement for this payout. */
		description?: string | null;
		testmode?: MollieTestmodeCreateInput;
	};
	'payouts.get': {
		/** Provide the ID of the payout. */
		payoutId: string;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'payouts.list': {
		/** Return only payouts for the balance with the given ID. The value must be a valid balance token in the format `bal_*`. */
		balanceId?: string | null;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'permissions.get': {
		/** Provide the ID of the related permission. */
		permissionId: MolliePermissionTokenInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'permissions.list': Record<string, never>;
	'profiles.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The profile's name, this will usually reflect the trade name or brand name of the profile's website or application. */
		name: string;
		/** The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are allowed. */
		website: string;
		/** The email address associated with the profile's trade name or brand. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
		email: string;
		/** The phone number associated with the profile's trade name or brand. */
		phone: string;
		/** The products or services offered by the profile's website or application. */
		description?: string;
		/** A list of countries where you expect that the majority of the profile's customers reside, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
		countriesOfActivity?: Array<string>;
		/** The industry associated with the profile's trade name or brand. Please refer to the [business category list](https://docs.mollie.com/reference/common-data-types#business-category) for all possible options. */
		businessCategory?: string | null;
	};
	'profiles.delete': {
		/** Provide the ID of the related profile. */
		profileId: MollieProfileTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'profiles.get': {
		/** Provide the ID of the related profile. */
		profileId: MollieProfileTokenInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'profiles.getCurrent': Record<string, never>;
	'profiles.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
	};
	'profiles.update': {
		/** Provide the ID of the related profile. */
		profileId: MollieProfileTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The profile's name, this will usually reflect the trade name or brand name of the profile's website or application. */
		name?: string | null;
		/** The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are allowed. */
		website?: string | null;
		/** The email address associated with the profile's trade name or brand. If the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492). */
		email?: string | null;
		/** The phone number associated with the profile's trade name or brand. */
		phone?: string | null;
		/** The products or services offered by the profile's website or application. */
		description?: string | null;
		/** A list of countries where you expect that the majority of the profile's customers reside, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
		countriesOfActivity?: Array<string> | null;
		/** The industry associated with the profile's trade name or brand. Please refer to the [business category list](https://docs.mollie.com/reference/common-data-types) for all possible options. */
		businessCategory?: string | null;
		/** Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review the profile before it can start accepting payments. */
		mode?: MollieModeInput;
	};
	'refunds.cancel': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Provide the ID of the related refund. */
		refundId: MollieRefundTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'refunds.create': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The description of the refund that may be shown to your customer, depending on the payment method used. */
		description?: string | null;
		/** The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment amount. */
		amount: MollieAmountInput;
		metadata?: MollieMetadataInput;
		/** *This feature is only available to marketplace operators.* With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants, by providing the `routing` object during [payment creation](https://docs.mollie.com/reference/create-payment). When creating refunds for these *routed*… */
		reverseRouting?: boolean | null;
		/** *This feature is only available to marketplace operators.* When creating refunds for *routed* payments, by default the full amount is deducted from your balance. If you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount needs to be reversed… */
		routingReversals?: Array<{
			/** The amount that will be pulled back. */
			amount?: MollieAmountInput;
			/** Where the funds will be pulled back from. */
			source?: {
				type?: MollieRefundRoutingReversalsSourceTypeInput;
				/** Required for source type `organization`. The ID of the connected organization the funds should be pulled back from. */
				organizationId?: MollieOrganizationTokenInput;
			};
		}> | null;
		testmode?: MollieTestmodeCreateInput;
	};
	'refunds.get': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Provide the ID of the related refund. */
		refundId: MollieRefundTokenInput;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'refunds.list': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieRefundTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'refunds.listAll': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieRefundTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve the resources for. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter… */
		profileId?: MollieProfileTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'reports.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		reportType: MollieReportTypeInput;
		/** The start date of the report period, in `YYYY-MM-DD` format. Must be strictly before `untilDate`; a report can't cover a single day. Data is available from 2026-01-01 onwards. */
		fromDate: string;
		/** The end date of the report period, in `YYYY-MM-DD` format. Must be strictly after `fromDate`. */
		untilDate: string;
	};
	'reports.get': {
		/** Provide the ID of the related report. */
		reportId: MollieReportTokenInput;
	};
	'routes.create': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The amount to be routed. */
		amount: MollieAmountInput;
		/** The destination of the route. */
		destination: {
			type: MollieRouteDestinationTypeInput;
			/** Required for destination type `organization`. The ID of the connected organization the funds should be routed to. */
			organizationId: MollieOrganizationTokenInput;
		};
		/** Description shown in reports. */
		description?: string;
	};
	'routes.get': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Provide the ID of the route. */
		routeId: MollieConnectRouteTokenInput;
	};
	'routes.list': {
		/** Provide the ID of the related payment. */
		paymentId: MolliePaymentTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'salesInvoices.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodeCreateInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
		profileId?: string | null;
		status: MollieSalesInvoiceStatusInput;
		vatScheme?: MollieSalesInvoiceVatSchemeInput;
		vatMode?: MollieSalesInvoiceVatModeInput;
		/** A free-form memo you can set on the invoice, and will be shown on the invoice PDF. */
		memo?: string | null;
		/** Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. */
		metadata?: Record<string, MollieJsonValue> | null;
		paymentTerm?: MollieSalesInvoicePaymentTermInput;
		/** Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the provided details. Required for `paid` status. */
		paymentDetails?: MollieSalesInvoicePaymentDetailsInput;
		/** Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the recipient with the provided `subject` and `body`. Required for `issued` status. */
		emailDetails?: MollieSalesInvoiceEmailDetailsInput;
		/** The identifier referring to the [customer](https://docs.mollie.com/reference/get-customer) you want to attempt an automated payment for. If provided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`. */
		customerId?: string;
		/** The identifier referring to the [mandate](https://docs.mollie.com/reference/get-mandate) you want to use for the automated payment. If provided, `customerId` becomes required as well. Only allowed for invoices with status `paid`. */
		mandateId?: string;
		/** An identifier tied to the recipient data. This should be a unique value based on data your system contains, so that both you and us know who we're referring to. It is a value you provide to us so that recipient management is not required to send a first invoice to a recipient. */
		recipientIdentifier: string;
		recipient: MollieSalesInvoiceRecipientInput;
		/** Provide the line items for the invoice. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the invoice. */
		lines: Array<MollieSalesInvoiceLineItemInput> | null;
		/** The discount to be applied to the entire invoice, applied on top of any line item discounts. */
		discount?: MollieSalesInvoiceDiscountInput;
		/** This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed after the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the recipient. E-invoicing is only available for merchants based in Belgium, Germany, and the… */
		isEInvoice?: boolean;
	};
	'salesInvoices.delete': {
		/** Provide the ID of the related sales invoice. */
		salesInvoiceId: MollieSalesInvoiceTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodeInput;
	};
	'salesInvoices.get': {
		/** Provide the ID of the related sales invoice. */
		salesInvoiceId: MollieSalesInvoiceTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'salesInvoices.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'salesInvoices.update': {
		/** Provide the ID of the related sales invoice. */
		salesInvoiceId: MollieSalesInvoiceTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodePatchInput;
		/** The status for the invoice to end up in. Dependent parameters: `paymentDetails` for `paid`, `emailDetails` for `issued` and `paid`. To cancel a `paid` invoice, first set the status to `payment-reversed`, then set it to `cancelled`. */
		status?: MollieSalesInvoiceStatusUpdateInput;
		/** A free-form memo you can set on the invoice, and will be shown on the invoice PDF. */
		memo?: string | null;
		paymentTerm?: MollieSalesInvoicePaymentTermInput;
		/** Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the provided details. Required for `paid` status. */
		paymentDetails?: MollieSalesInvoicePaymentDetailsInput;
		/** Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the recipient with the provided `subject` and `body`. Required for `issued` status. */
		emailDetails?: MollieSalesInvoiceEmailDetailsInput;
		/** An identifier tied to the recipient data. This should be a unique value based on data your system contains, so that both you and us know who we're referring to. It is a value you provide to us so that recipient management is not required to send a first invoice to a recipient. */
		recipientIdentifier?: string;
		/** The recipient object should contain all the information relevant to create an invoice for an intended recipient. This data will be stored, updated, and re-used as appropriate, based on the `recipientIdentifier`. */
		recipient?: MollieSalesInvoiceRecipientInput;
		/** Provide the line items for the invoice. Each line contains details such as a description of the item ordered and its price. All lines must have the same currency as the invoice. */
		lines?: Array<MollieSalesInvoiceLineItemInput> | null;
		/** The discount to be applied to the entire invoice, possibly on top of the line item discounts. */
		discount?: MollieSalesInvoiceDiscountInput;
		/** This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed after the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the recipient. E-invoicing is only available for merchants based in Belgium, Germany, and the… */
		isEInvoice?: boolean;
	};
	'settlements.get': {
		/** Provide the ID of the related settlement. */
		settlementId: MollieSettlementTokenInput;
	};
	'settlements.getNext': Record<string, never>;
	'settlements.getOpen': Record<string, never>;
	'settlements.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Provide the token of the balance to filter the settlements by. This is the balance token that the settlement was settled to. */
		balanceId?: MollieBalanceTokenInput;
		/** Provide the year to query the settlements. Must be used combined with `month` parameter */
		year?: string | null;
		/** Provide the month to query the settlements. Must be used combined with `year` parameter */
		month?: string | null;
		/** Provides the currencies to retrieve the settlements. It accepts multiple currencies in a comma-separated format. */
		currencies?: MollieCurrenciesInput | `${MollieCurrenciesInput},${string}`;
	};
	'settlements.listCaptures': {
		/** Provide the ID of the related settlement. */
		settlementId: MollieSettlementTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieCaptureTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
	};
	'settlements.listChargebacks': {
		/** Provide the ID of the related settlement. */
		settlementId: MollieSettlementTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieChargebackTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'settlements.listPayments': {
		/** Provide the ID of the related settlement. */
		settlementId: MollieSettlementTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MolliePaymentTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve the resources for. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter… */
		profileId?: MollieProfileTokenInput;
	};
	'settlements.listRefunds': {
		/** Provide the ID of the related settlement. */
		settlementId: MollieSettlementTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieRefundTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** This endpoint allows embedding related API items by appending the following values via the `embed` query string parameter. */
		embed?: string | null;
	};
	'subscriptions.cancel': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide the ID of the related subscription. */
		subscriptionId: MollieSubscriptionTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieTestmodeInput;
	};
	'subscriptions.create': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The amount for each individual payment that is charged with this subscription. For example, for a monthly subscription of €10, the subscription amount should be set to €10. */
		amount?: MollieAmountInput;
		/** Total number of payments for the subscription. Once this number of payments is reached, the subscription is considered completed. Test mode subscriptions will get canceled automatically after 10 payments. */
		times?: number | null;
		/** Interval to wait between payments, for example `1 month` or `14 days`. The maximum interval is one year (`12 months`, `52 weeks`, or `365 days`). Possible values: `... days`, `... weeks`, `... months`. */
		interval?: string;
		/** The start date of the subscription in `YYYY-MM-DD` format. */
		startDate?: string;
		/** The subscription's description will be used as the description of the resulting individual payments and so showing up on the bank statement of the consumer. **Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions. */
		description?: string;
		method?: MollieSubscriptionMethodInput;
		/** With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie merchants. Setting an application fee on the subscription will ensure this fee is charged on each individual payment. Refer to the `applicationFee` parameter on the [Get payment… */
		applicationFee?: {
			amount: MollieAmountInput;
			description: string;
		};
		/** Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. Any metadata added to the subscription will be automatically forwarded… */
		metadata?: MollieMetadataInput;
		/** We will call this URL for any payment status changes of payments resulting from this subscription. This webhook will receive **all** events for the subscription's payments. This may include payment failures as well. Be sure to verify the payment's subscription ID and its status. */
		webhookUrl?: string | null;
		/** The mandate used for this subscription, if any. */
		mandateId?: MollieMandateTokenInput;
		profileId?: MollieProfileTokenInput;
		testmode?: MollieTestmodeCreateInput;
	};
	'subscriptions.get': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide the ID of the related subscription. */
		subscriptionId: MollieSubscriptionTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'subscriptions.list': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieSubscriptionTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'subscriptions.listAll': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve subscriptions for. Most API credentials are linked to a single profile. In these cases the `profileId` is already implied. To retrieve all subscriptions across the organization, use an organization-level API credential… */
		profileId?: string | null;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'subscriptions.listPayments': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide the ID of the related subscription. */
		subscriptionId: MollieSubscriptionTokenInput;
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MolliePaymentTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve the resources for. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter… */
		profileId?: MollieProfileTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'subscriptions.update': {
		/** Provide the ID of the related customer. */
		customerId: MollieCustomerTokenInput;
		/** Provide the ID of the related subscription. */
		subscriptionId: MollieSubscriptionTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** Update the amount for future payments of this subscription. */
		amount?: MollieAmountInput;
		/** The subscription's description will be used as the description of the resulting individual payments and so showing up on the bank statement of the consumer. **Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions. */
		description?: string;
		/** Interval to wait between payments, for example `1 month` or `14 days`. The maximum interval is one year (`12 months`, `52 weeks`, or `365 days`). Possible values: `... days`, `... weeks`, `... months`. */
		interval?: string;
		/** The start date of the subscription in `YYYY-MM-DD` format. */
		startDate?: string;
		/** Total number of payments for the subscription. Once this number of payments is reached, the subscription is considered completed. Test mode subscriptions will get canceled automatically after 10 payments. */
		times?: number;
		/** Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB. Any metadata added to the subscription will be automatically forwarded… */
		metadata?: MollieMetadataInput;
		/** We will call this URL for any payment status changes of payments resulting from this subscription. This webhook will receive **all** events for the subscription's payments. This may include payment failures as well. Be sure to verify the payment's subscription ID and its status. */
		webhookUrl?: string;
		/** The mandate used for this subscription, if any. */
		mandateId?: MollieMandateTokenInput;
		testmode?: MollieTestmodePatchInput;
	};
	'taxSchemes.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The VAT configuration for billable transaction fees. */
		transactionFees: {
			/** An optional note explaining this group's VAT configuration, for example the reason for a tax exemption. */
			description?: string | null;
			/** The VAT rules applied to this group of billable variants. */
			vat: {
				treatment?: MollieTaxSchemeVatTreatmentInput;
				/** The VAT rate as a numeric string, with up to two decimal places. */
				rate: string;
			};
		};
	};
	'taxSchemes.delete': {
		/** Provide the ID of the related tax scheme. */
		taxSchemeId: MollieTaxSchemeTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'taxSchemes.get': {
		/** Provide the ID of the related tax scheme. */
		taxSchemeId: MollieTaxSchemeTokenInput;
	};
	'taxSchemes.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
	};
	'taxSchemes.update': {
		/** Provide the ID of the related tax scheme. */
		taxSchemeId: MollieTaxSchemeTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The VAT configuration for billable transaction fees. */
		transactionFees: {
			/** An optional note explaining this group's VAT configuration, for example the reason for a tax exemption. */
			description?: string | null;
			/** The VAT rules applied to this group of billable variants. */
			vat: {
				treatment?: MollieTaxSchemeVatTreatmentInput;
				/** The VAT rate as a numeric string, with up to two decimal places. */
				rate: string;
			};
		};
	};
	'terminals.get': {
		/** Provide the ID of the related terminal. */
		terminalId: MollieTerminalTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'terminals.getPairingCode': {
		/** Provide the ID of the terminal pairing code. */
		pairingCodeId: MollieTerminalPairingCodeTokenInput;
		/** This endpoint allows you to include additional information via the `include` query string parameter. */
		include?: string | null;
	};
	'terminals.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: MollieTerminalTokenInput;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'terminals.listPairingCodes': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) you wish to retrieve pairing codes for. */
		profileId?: string;
	};
	'terminals.requestPairingCode': {
		/** This endpoint allows you to include additional information via the `include` query string parameter. */
		include?: string | null;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The ID of the profile to pair the terminal with. */
		profileId: string;
	};
	'terminals.revokePairingCode': {
		/** Provide the ID of the terminal pairing code. */
		pairingCodeId: MollieTerminalPairingCodeTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'transfers.get': {
		/** Provide the ID of the related transfer. */
		businessAccountsTransferId: MollieBusinessAccountTransferTokenInput;
		/** Most API credentials are specifically created for either live mode or test mode. In those cases the `testmode` query parameter must not be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting the `testmode` query parameter to `true`. Test… */
		testmode?: boolean;
	};
	'unmatchedCreditTransfers.get': {
		/** Provide the ID of the related unmatched credit transfer. */
		unmatchedCreditTransferId: MollieUnmatchedCreditTransferTokenInput;
	};
	'unmatchedCreditTransfers.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
	};
	'unmatchedCreditTransfers.match': {
		/** Provide the ID of the related unmatched credit transfer. */
		unmatchedCreditTransferId: MollieUnmatchedCreditTransferTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The IDs of the payments to match against the unmatched credit transfer. */
		paymentIds: Array<MolliePaymentTokenInput>;
	};
	'unmatchedCreditTransfers.return': {
		/** Provide the ID of the related unmatched credit transfer. */
		unmatchedCreditTransferId: MollieUnmatchedCreditTransferTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
	};
	'wallets.requestApplePaySession': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** The validationUrl you got from the [ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent). A list of all [valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server) for merchant… */
		validationUrl: string;
		/** The domain of your web shop, that is visible in the browser's location bar. For example `pay.myshop.com`. */
		domain: string;
		/** The identifier referring to the [profile](https://docs.mollie.com/reference/get-profile) this entity belongs to. Most API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation request. For organization-level credentials such as OAuth access tokens however, the `profileId`… */
		profileId?: MollieProfileTokenInput;
	};
	'webhookEvents.get': {
		/** Provide the ID of the related webhook event. */
		webhookEventId: MollieWebhookEventTokenInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'webhooks.create': {
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** A name that identifies the webhook. */
		name: string;
		/** The URL Mollie will send the events to. This URL must be publicly accessible. */
		url: string;
		eventTypes:
			| Array<MollieWebhookEventTypesInput>
			| MollieWebhookEventTypesInput;
		testmode?: MollieOauthTestmodeCreateInput;
	};
	'webhooks.delete': {
		/** Provide the ID of the related webhook. */
		webhookId: MollieWebhookTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieOauthTestmodeInput;
	};
	'webhooks.get': {
		/** Provide the ID of the related webhook. */
		webhookId: MollieWebhookTokenInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'webhooks.list': {
		/** Provide an ID to start the result set from the item with the given ID and onwards. This allows you to paginate the result set. */
		from?: string | null;
		/** The maximum number of items to return. Defaults to 50 items. */
		limit?: number | null;
		/** Used for setting the direction of the result set. Defaults to descending order, meaning the results are ordered from newest to oldest. */
		sort?: MollieSortingInput;
		/** Used to filter out only the webhooks that are subscribed to certain types of events. */
		eventTypes?: MollieWebhookEventTypesInput;
		/** You can enable test mode by setting the `testmode` query parameter to `true`. Test entities cannot be retrieved when the endpoint is set to live mode, and vice versa. */
		testmode?: boolean;
	};
	'webhooks.test': {
		/** Provide the ID of the related webhook. */
		webhookId: MollieWebhookTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		testmode?: MollieOauthTestmodeInput;
	};
	'webhooks.update': {
		/** Provide the ID of the related webhook. */
		webhookId: MollieWebhookTokenInput;
		/** A unique key to ensure idempotent requests. This key should be a UUID v4 string. */
		idempotencyKey?: string;
		/** A name that identifies the webhook. */
		name?: string;
		/** The URL Mollie will send the events to. This URL must be publicly accessible. */
		url?: string;
		eventTypes?:
			| Array<MollieWebhookEventTypesInput>
			| MollieWebhookEventTypesInput;
		testmode?: MollieTestmodePatchInput;
	};
};

export type MollieOperationOutputs = {
	'balanceTransfers.create': MollieEntityBalanceTransferResponse;
	'balanceTransfers.get': MollieEntityBalanceTransferResponse;
	'balanceTransfers.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** A list of Connect balance transfers. */
			connect_balance_transfers?: Array<MollieEntityBalanceTransferResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'balances.get': MollieEntityBalance;
	'balances.getPrimary': MollieEntityBalance;
	'balances.getReport': MollieEntityBalanceReport;
	'balances.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of balance objects. For a complete reference of the balance object, refer to the [Get balance endpoint](https://docs.mollie.com/reference/get-balance) documentation. */
			balances?: Array<MollieListEntityBalance> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'balances.listTransactions': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of balance transaction objects. */
			balance_transactions?: Array<MollieEntityBalanceTransaction> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'businessAccounts.verifyPayee': MollieVerificationOfPayeeResponse;
	'capabilities.list': {
		/** The number of items in this result set. */
		count?: number | null;
		_embedded?: {
			capabilities?: Array<MollieEntityCapability> | null;
		} | null;
		_links?: {
			documentation?: MollieUrl | null;
		} | null;
	};
	'captures.create': MollieCaptureResponse;
	'captures.get': MollieCaptureResponse;
	'captures.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of capture objects. */
			captures?: Array<MollieListCaptureResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'chargebacks.get': MollieEntityChargeback;
	'chargebacks.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** A list of chargeback objects. */
			chargebacks?: Array<MollieListEntityChargeback> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'chargebacks.listAll': {
		count?: MollieListCount | null;
		_embedded?: {
			/** A list of chargeback objects. */
			chargebacks?: Array<MollieListEntityChargeback> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'checkoutSessions.create': MollieSessionResponse;
	'checkoutSessions.get': MollieSessionResponse;
	'clientLinks.create': MollieClientLinkResponse;
	'clients.get': MollieEntityClient & {
		_embedded?: {
			organization?: MollieEntityOrganization | null;
			onboarding?: MollieEntityOnboardingStatus | null;
			capabilities?: Array<MollieEntityCapability> | null;
		} | null;
	};
	'clients.getBillingConfiguration': MollieEntityBillingConfiguration;
	'clients.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of client objects. For a complete reference of the client object, refer to the [Get client endpoint](https://docs.mollie.com/reference/get-client) documentation. */
			clients?: Array<
				MollieListEntityClient & {
					_embedded?: {
						organization?: MollieEntityOrganization | null;
						onboarding?: MollieEntityOnboardingStatus | null;
						capabilities?: Array<MollieEntityCapability> | null;
					} | null;
				}
			> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'clients.updateBillingConfiguration': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'customers.create': MollieCustomerResponse;
	'customers.createPayment': MolliePaymentResponse;
	'customers.delete': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': MollieCustomerResponse;
	'customers.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of customer objects. */
			customers?: Array<MollieListCustomerResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'customers.listPayments': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of payment objects. */
			payments?: Array<MollieListPaymentResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'customers.update': MollieCustomerResponse;
	'disputes.createDefense': MollieEntityDisputeDefense;
	'disputes.createResolution': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'disputes.get': MollieEntityDisputeEmbedded;
	'disputes.getDefense': MollieEntityDisputeDefense;
	'disputes.list': {
		count?: MollieListCount | null;
		/** The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list requests. */
		updatedUntil?: string | null;
		_embedded?: {
			/** An array of dispute objects. */
			disputes?: Array<MollieListEntityDispute> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'disputes.listDefenses': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of dispute defense objects. */
			disputeDefenses?: Array<MollieListEntityDisputeDefense> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'disputes.listForPayment': {
		count?: MollieListCount | null;
		_embedded?: {
			disputes?: Array<MollieEntityDisputeEmbedded> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'draftTransfers.cancel': MollieDraftTransferResponse;
	'draftTransfers.create': MollieDraftTransferResponse;
	'draftTransfers.get': MollieDraftTransferResponse;
	'draftTransfers.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of draft transfer objects. */
			draft_transfers?: Array<MollieDraftTransferResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'files.get': MollieEntityFile;
	'files.list': {
		_embedded?: {
			files?: Array<MollieListEntityFile> | null;
		} | null;
		count?: MollieListCount | null;
		_links?: MollieListLinks | null;
	};
	'files.upload': MollieEntityFile;
	'invoiceTemplates.create': MollieEntityInvoiceTemplate;
	'invoiceTemplates.delete': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'invoiceTemplates.get': MollieEntityInvoiceTemplate;
	'invoiceTemplates.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** A list of invoice template objects. */
			invoiceTemplates?: Array<MollieListEntityInvoiceTemplate> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'invoiceTemplates.update': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.get': MollieEntityInvoice;
	'invoices.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of invoice objects. For a complete reference of the invoice object, refer to the [Get invoice endpoint](https://docs.mollie.com/reference/get-invoice) documentation. */
			invoices?: Array<MollieListEntityInvoice> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'mandates.create': MollieMandateResponse;
	'mandates.get': MollieMandateResponse;
	'mandates.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of mandate objects. */
			mandates?: Array<MollieListMandateResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'mandates.revoke': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'methods.disable': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'methods.disableIssuer': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'methods.enable': MollieEntityMethodGet;
	'methods.enableIssuer': MollieGiftcard | MollieVoucher;
	'methods.get': MollieEntityMethodGet;
	'methods.list': {
		/** The number of payment method objects in this result set. Results are **not** paginated. */
		count?: number | null;
		_embedded?: {
			/** An array of payment method objects. For a complete reference of the payment method object, refer to the [Get payment method endpoint](https://docs.mollie.com/reference/get-method) documentation. */
			methods?: Array<MollieListEntityMethod> | null;
		} | null;
		_links?: {
			self?: MollieUrl | null;
			documentation?: MollieUrl | null;
		} | null;
	};
	'methods.listAll': {
		/** The number of payment method objects in this result set. Results are **not** paginated. */
		count?: number | null;
		_embedded?: {
			/** An array of payment method objects. For a complete reference of the payment method object, refer to the [Get payment method endpoint](https://docs.mollie.com/reference/get-method) documentation. */
			methods?: Array<MollieListEntityMethodAll> | null;
		} | null;
		_links?: {
			self?: MollieUrl | null;
			documentation?: MollieUrl | null;
		} | null;
	};
	'onboarding.getStatus': MollieEntityOnboardingStatus;
	'onboarding.submit': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.get': MollieEntityOrganization;
	'organizations.getCurrent': MollieEntityOrganization;
	'organizations.getPartnerStatus': {
		/** Indicates the response contains a partner status object. Will always contain the string `partner` for this endpoint. */
		resource?: string | null;
		/** Indicates the type of partner. Will be `null` if the currently authenticated organization is not enrolled as a partner. */
		partnerType?: string | null;
		/** Whether the current organization is receiving commissions. */
		isCommissionPartner?: boolean | null;
		/** Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if they were in the past. */
		userAgentTokens?: Array<{
			/** The unique User-Agent token. */
			token?: string | null;
			/** The date from which the token is active, in ISO 8601 format. */
			startsAt?: string | null;
			/** The date until when the token will be active, in ISO 8601 format. Will be `null` if the token does not have an end date (yet). */
			endsAt?: string | null;
		}> | null;
		/** The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed (yet). */
		partnerContractSignedAt?: string | null;
		/** Whether an update to the partner contract is available and requiring the organization's agreement. */
		partnerContractUpdateAvailable?: boolean | null;
		/** The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no expiration date (yet). */
		partnerContractExpiresAt?: string | null;
		/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
		_links?: {
			self?: MollieUrl | null;
			/** The URL that can be used to have new organizations sign up and be automatically linked to this partner. Will be omitted if the partner is not of type `signuplink`. */
			signuplink?: MollieUrl | null;
			documentation?: MollieUrl | null;
		} | null;
	};
	'paymentLinks.create': MolliePaymentLinkResponse;
	'paymentLinks.delete': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'paymentLinks.get': MolliePaymentLinkResponse;
	'paymentLinks.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of payment link objects. */
			payment_links?: Array<MolliePaymentLinkResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'paymentLinks.listPayments': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of payment objects. */
			payments?: Array<MollieListPaymentResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'paymentLinks.update': MolliePaymentLinkResponse;
	'payments.cancel': MolliePaymentResponse;
	'payments.create': MolliePaymentResponse;
	'payments.get': MolliePaymentResponse;
	'payments.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of payment objects. */
			payments?: Array<MollieListPaymentResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'payments.releaseAuthorization': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'payments.update': MolliePaymentResponse;
	'payouts.cancel': MollieEntityPayoutResponse;
	'payouts.create': MollieEntityPayoutResponse;
	'payouts.get': MollieEntityPayoutResponse;
	'payouts.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of payout objects. For a complete reference of the payout object, refer to the [Get payout endpoint](https://docs.mollie.com/reference/get-payout) documentation. */
			payouts?: Array<MollieListEntityPayout> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'permissions.get': MollieEntityPermission;
	'permissions.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of permission objects. */
			permissions?: Array<MollieListEntityPermission> | null;
		} | null;
		/** An object with several relevant URLs. Every URL object will contain an `href` and a `type` field. */
		_links?: {
			/** The URL to the current set of items. */
			self?: MollieUrl | null;
			documentation?: MollieUrl | null;
		} | null;
	};
	'profiles.create': MollieProfileResponse;
	'profiles.delete': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'profiles.get': MollieProfileResponse;
	'profiles.getCurrent': MollieProfileResponse;
	'profiles.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of profile objects. */
			profiles?: Array<MollieListProfileResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'profiles.update': MollieProfileResponse;
	'refunds.cancel': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'refunds.create': MollieRefundResponse;
	'refunds.get': MollieRefundResponse;
	'refunds.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of refund objects. */
			refunds?: Array<MollieListRefundResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'refunds.listAll': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of refund objects. */
			refunds?: Array<MollieListRefundResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'reports.create': MollieEntityReport;
	'reports.get': MollieEntityReport;
	'routes.create': MollieRouteCreateResponse;
	'routes.get': MollieRouteGetResponse;
	'routes.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of route objects. */
			routes?: Array<MollieListRouteGetResponse> | null;
		} | null;
		/** Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field. */
		_links?: {
			/** The URL to the current set of items. */
			self?: MollieUrl | null;
			documentation?: MollieUrl | null;
		} | null;
	};
	'salesInvoices.create': MollieSalesInvoiceResponse;
	'salesInvoices.delete': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'salesInvoices.get': MollieSalesInvoiceResponse;
	'salesInvoices.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of sales invoice objects. For a complete reference of the sales invoice object, refer to the [Get sales invoice endpoint](https://docs.mollie.com/reference/get-sales-invoice) documentation. */
			invoices?: Array<MollieListSalesInvoiceResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'salesInvoices.update': MollieSalesInvoiceResponse;
	'settlements.get': MollieEntitySettlement;
	'settlements.getNext': MollieEntitySettlementBase & {
		id?: MollieNextSettlementId | null;
		_links?: MollieSettlementConvenienceLinks | null;
	};
	'settlements.getOpen': MollieEntitySettlementBase & {
		id?: MollieOpenSettlementId | null;
		_links?: MollieSettlementConvenienceLinks | null;
	};
	'settlements.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of settlement objects. For a complete reference of the settlement object, refer to the [Get settlement endpoint](https://docs.mollie.com/reference/get-settlement) documentation. */
			settlements?: Array<MollieEntitySettlement> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'settlements.listCaptures': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of capture objects. */
			captures?: Array<MollieListSettlementCaptureResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'settlements.listChargebacks': {
		count?: MollieListCount | null;
		_embedded?: {
			/** A list of chargeback objects. */
			chargebacks?: Array<MollieListSettlementChargebackResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'settlements.listPayments': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of payment objects. */
			payments?: Array<MollieListSettlementPaymentResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'settlements.listRefunds': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of refund objects. */
			refunds?: Array<MollieListSettlementRefundResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'subscriptions.cancel': MollieSubscriptionResponse;
	'subscriptions.create': MollieSubscriptionResponse;
	'subscriptions.get': MollieSubscriptionResponse;
	'subscriptions.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of subscription objects. */
			subscriptions?: Array<MollieListSubscriptionResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'subscriptions.listAll': {
		count?: MollieListCount | null;
		_embedded?: {
			/** A list of subscription objects. */
			subscriptions?: Array<MollieListSubscriptionResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'subscriptions.listPayments': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of payment objects. */
			payments?: Array<MollieListPaymentResponse> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'subscriptions.update': MollieSubscriptionResponse;
	'taxSchemes.create': MollieEntityTaxScheme;
	'taxSchemes.delete': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'taxSchemes.get': MollieEntityTaxScheme;
	'taxSchemes.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** A list of tax scheme objects. */
			taxSchemes?: Array<MollieListEntityTaxScheme> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'taxSchemes.update': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'terminals.get': MollieEntityTerminal;
	'terminals.getPairingCode': MollieEntityPairingCode;
	'terminals.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of terminal objects. */
			terminals?: Array<MollieListEntityTerminal> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'terminals.listPairingCodes': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of terminal pairing code objects. For a complete reference of the terminal pairing code object, refer to the [Get terminal pairing code endpoint](https://docs.mollie.com/reference/terminals-get-pairing-code) documentation. */
			'terminal-pairing-codes'?: Array<Record<string, MollieJsonValue>> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'terminals.requestPairingCode': MollieEntityPairingCode;
	'terminals.revokePairingCode': MollieEntityPairingCode;
	'transfers.get': MollieTransferResponse;
	'unmatchedCreditTransfers.get': MollieEntityUnmatchedCreditTransfer;
	'unmatchedCreditTransfers.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** An array of unmatched credit transfer objects. */
			'unmatched-credit-transfers'?: Array<MollieListEntityUnmatchedCreditTransfer> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'unmatchedCreditTransfers.match': MollieUnmatchedCreditTransferActionResponse;
	'unmatchedCreditTransfers.return': MollieUnmatchedCreditTransferActionResponse;
	'wallets.requestApplePaySession': MollieEntitySession2;
	'webhookEvents.get': MollieEntityWebhookEvent;
	'webhooks.create': MollieCreateWebhook;
	'webhooks.delete': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': MollieEntityWebhook;
	'webhooks.list': {
		count?: MollieListCount | null;
		_embedded?: {
			/** A list of webhooks. */
			webhooks?: Array<MollieListEntityWebhook> | null;
		} | null;
		_links?: MollieListLinks | null;
	};
	'webhooks.test': {
		/** Mollie accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.update': MollieEntityWebhook;
};
