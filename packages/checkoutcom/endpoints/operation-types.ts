// Generated from Checkout.com's OpenAPI spec (https://api-reference.checkout.com/v1/swagger.json, version v1.0.0,
// fetched 2026-12-10); checkoutcom-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request body fields in one object. Outputs
// make every declared field optional and nullable; zod keeps fields the spec does not
// list. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type CheckoutComJsonValue =
	| null
	| boolean
	| number
	| string
	| CheckoutComJsonValue[]
	| { [key: string]: CheckoutComJsonValue | undefined };

export const CHECKOUT_COM_OPERATION_IDS = [
	'subEntities.listMembers',
	'subEntities.reinviteMember',
	'subEntities.getPaymentInstrument',
	'subEntities.updatePaymentInstrument',
	'subEntities.getReserveRule',
	'subEntities.updateReserveRule',
	'subEntities.getBusinessDetails',
	'subEntities.updateBusinessDetails',
	'subEntities.listPaymentInstruments',
	'subEntities.addPaymentInstrument',
	'subEntities.getPayoutSchedule',
	'subEntities.updatePayoutSchedule',
	'subEntities.getRepresentatives',
	'subEntities.updateRepresentatives',
	'subEntities.listRequirements',
	'subEntities.getRequirement',
	'subEntities.resolveRequirement',
	'subEntities.listReserveRules',
	'subEntities.addReserveRule',
	'bacs.sendPreNotification',
	'balances.get',
	'complianceRequests.get',
	'complianceRequests.respond',
	'customers.create',
	'customers.get',
	'customers.update',
	'customers.delete',
	'disputes.list',
	'disputes.get',
	'disputes.accept',
	'disputes.provideEvidence',
	'disputes.getSubmittedArbitrationEvidence',
	'disputes.getSubmittedEvidence',
	'disputes.getSchemeFiles',
	'balances.getTopUpInstructions',
	'subEntities.createFileUpload',
	'subEntities.getFile',
	'files.get',
	'financialActions.list',
	'workflows.list',
	'workflows.create',
	'workflows.get',
	'workflows.update',
	'workflows.delete',
	'workflows.addAction',
	'workflows.updateAction',
	'workflows.removeAction',
	'workflows.addCondition',
	'workflows.updateCondition',
	'workflows.removeCondition',
	'workflows.listEventTypes',
	'workflowEvents.get',
	'workflowEvents.listActionInvocations',
	'workflowEvents.reflowEvent',
	'workflowEvents.reflowEventForWorkflow',
	'workflowEvents.reflow',
	'workflowEvents.listForSubject',
	'workflowEvents.reflowSubject',
	'workflowEvents.reflowSubjectForWorkflow',
	'forward.send',
	'forward.get',
	'hostedPayments.create',
	'hostedPayments.get',
	'instruments.create',
	'instruments.get',
	'instruments.update',
	'instruments.delete',
	'cardMetadata.get',
	'paymentContexts.create',
	'paymentContexts.get',
	'paymentLinks.create',
	'paymentLinks.get',
	'paymentMethods.list',
	'paymentSessions.create',
	'paymentSessions.submit',
	'paymentSessions.createWithPayment',
	'payments.list',
	'payments.request',
	'payments.get',
	'payments.listActions',
	'payments.incrementAuthorization',
	'payments.cancelScheduledRetry',
	'payments.capture',
	'payments.refund',
	'payments.reverse',
	'payments.void',
	'payments.search',
	'paymentSetups.create',
	'paymentSetups.get',
	'paymentSetups.update',
	'paymentSetups.confirm',
	'reports.list',
	'reports.get',
	'reports.getFile',
	'secrets.list',
	'secrets.create',
	'secrets.update',
	'secrets.delete',
	'tokens.getMetadata',
	'transfers.create',
	'transfers.get',
] as const;

/**
 * An empty 2xx answer (Y105: a day with no data), or the documented 204 with its reason.
 */
export type CheckoutComNoData = {
	noData: true;
	status?: number;
	reason?: string;
};

/** A documented answer, or no data; the answer's fields read as undefined on the no-data side. */
export type CheckoutComOrNoData<T> = T extends readonly unknown[]
	? T | CheckoutComNoData
	:
			| T
			| (CheckoutComNoData & {
					[K in Exclude<keyof T, keyof CheckoutComNoData>]?: undefined;
			  });

/**
 * A write Checkout.com accepted (2xx) whose answer isn't the documented shape: no
 * body, a body on a route documented without one, or a body the output schema
 * refused (`schemaMismatch` says how). The write still happened (Y90).
 */
export type CheckoutComLandedWrite =
	| { success: true; status: number; body?: CheckoutComJsonValue }
	| { status: number; body: CheckoutComJsonValue; schemaMismatch: string };

export type CheckoutComOperationId =
	(typeof CHECKOUT_COM_OPERATION_IDS)[number];

/** A card payout destination. */
export type CheckoutCom01CardPayoutRequestDestinationTypeCardInput = {
	/** The payout destination type. */
	type: 'card';
	/** The card number. You can encrypt this field by using the `Cko-Encryption-Key-Id` and `Cko-Encrypted-Properties` [headers](https://api-reference.checkout.com/tag/payments/POST/payments.headers.Cko-Encryption-Key-Id). */
	number: string;
	/** The card's expiration month. */
	expiry_month: number;
	/** The card's expiration year. */
	expiry_year: number;
	/** The payout destination account holder. */
	account_holder: Record<string, CheckoutComJsonValue>;
};

export type CheckoutCom01CardPayoutRequestSenderAccountHolderIndividualInput = {
	/** The type of entity performing the payout. */
	type: string;
	/** The sender's first name. The combination of `first_name`, `middle_name`, and `last_name` should exceed 3 letters in length. This must be a valid legal name. The following formats for the `first_name` value will return a [field validation… */
	first_name: string;
	/** The sender's middle name. The combination of `first_name`, `middle_name`, and `last_name` should exceed 3 letters in length. */
	middle_name?: string;
	/** The sender's last name. The combination of `first_name`, `middle_name`, and `last_name` must exceed 3 letters in length. This must be a valid legal name. The following formats for the `last_name` value will return a [field validation… */
	last_name: string;
	/** The sender's residential address. If you're contracted with Checkout.com's United States legal entity, you must also provide the `zip` field for all card payouts you perform, regardless of the payout's destination country. */
	address: {
		/** The first line of the address. */
		address_line1: string;
		/** The second line of the address. */
		address_line2?: string;
		/** The address city. */
		city: string;
		/** The address state. This field is required if `sender.address.country` is `US` or `CA`. Provide the value as a two-letter ISO 3166-2 code. */
		state?: string;
		/** The address ZIP or postal code. This field is required if you're contracted with Checkout.com's United States legal entity, or if `sender.address.country` is `US` or `CA`. You must provide United States ZIPs in the format `00000`, or `00000-0000`. */
		zip?: string;
		/** The address country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country: string;
	};
	/** The unique identifier for the sender. For example, a customer number. Only alphanumeric characters are supported. */
	reference: string;
	/** The type of identifier used as the `sender.reference`. */
	reference_type: 'other';
	/** The source of the funds used to fund the card payout. */
	source_of_funds:
		| 'credit'
		| 'debit'
		| 'prepaid'
		| 'deposit_account'
		| 'mobile_money_account'
		| 'cash';
	/** The sender's identification. This field is required if the card's `issuer_country` is one of: `AR` (Argentina); `BR` (Brazil); `CO` (Colombia); `PE` (Peru). To view a card's `issuer_country`, [retrieve the card's… */
	identification?: {
		/** The type of identification for the sender. */
		type:
			| 'passport'
			| 'driving_license'
			| 'national_id'
			| 'company_registration'
			| 'tax_id';
		/** The sender's identification number. */
		number: string;
		/** If applicable, the country that issued the sender's identification, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		issuing_country?: string;
		/** If applicable, the expiration date of the sender's identification, in the format `YYYY-MM-DD`. */
		date_of_expiry?: string;
	};
	/** The sender's date of birth, in the format `YYYY-MM-DD`. This field is required for cross-border money transfers. */
	date_of_birth?: string;
	/** The sender's country of birth, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
	country_of_birth?: string;
	/** The sender's nationality, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
	nationality?: CheckoutComJsonValue;
};

export type CheckoutCom01PaymentInterfacesIndividualSenderInput = {
	/** The type of sender */
	type: 'individual';
	/** The sender's reference for the payout */
	reference?: string;
	/** The sender's first name */
	first_name: string;
	/** The sender's last name */
	last_name: string;
	/** This field is deprecated. Use `date_of_birth` instead. The sender's date of birth, in the format `yyyy-mm-dd`. */
	dob?: string;
	/** The sender's date of birth, in the format `yyyy-mm-dd`. */
	date_of_birth?: string;
	/** The sender's address */
	address?: CheckoutComAddressInput;
	identification?: {
		/** The type of identification used to identify the sender */
		type?: 'passport' | 'driving_licence' | 'national_id';
		/** The identification number */
		number?: string;
		/** The two-letter ISO country code of the country that issued the identification */
		issuing_country?: string;
	};
};

/** Store a previously tokenized instrument */
export type CheckoutCom01PaymentRequestIndividualSenderInput = {
	/** The sender type. If set to `instrument`, the sender information (name and address) will be retrieved from the payment instrument. */
	type: 'individual' | 'corporate' | 'instrument';
	/** The unique reference for the sender of the payment. */
	reference?: string;
	/** The sender's first name */
	first_name: string;
	/** The sender's last name */
	last_name: string;
	/** The sender's date of birth (yyyy-mm-dd) */
	date_of_birth?: string;
	/** The sender's address */
	address: CheckoutComAddressInput;
	identification?: {
		/** The type of identification used to identify the sender */
		type?: 'passport' | 'driving_licence' | 'national_id';
		/** The identification number */
		number?: string;
		/** The two-letter ISO country code of the country that issued the identification */
		issuing_country?: string;
	};
};

/** Store a previously tokenized instrument */
export type CheckoutCom01PayoutRequestIndividualAccountHolderInput = {
	/** The type of the legal account holder. */
	type: 'individual' | 'corporate' | 'government';
	/** The legal first name of the account holder. */
	first_name: string;
	/** The legal last name of the account holder. */
	last_name: string;
	/** The legal account holder's tax number or reference. */
	tax_id?: string;
	/** The account holder's date of birth in a `YYYY-MM-DD` format. Strongly recommended where available. */
	date_of_birth?: string;
	/** The two-letter ISO country code of the account holder's country of birth. */
	country_of_birth?: string;
	/** The account holder's residential status. */
	residential_status?: 'resident' | 'non_resident';
	/** The current billing address associated with the destination account. Required for payouts to individuals. Strongly recommended when available. For SEPA payouts, if you provide a billing address, you must include `city` as well as `country`. SEPA payouts with an address that does not include a… */
	billing_address: CheckoutComAddressInput;
	/** The phone number of the account holder. */
	phone?: CheckoutComPhoneNumberInput;
	/** The account holder's government document identification. For example, the social security number (SSN). */
	identification?: {
		/** The document type */
		type?: string;
		/** The country where the document was issued */
		issuing_country?: string;
		/** The document number */
		number?: string;
	};
};

/** Store a previously tokenized instrument */
export type CheckoutCom01PayoutRequestIndividualSenderInput = {
	/** The sender type. Given it is set to `instrument`, then the sender parameters are retrieved from the destination. */
	type: 'instrument' | 'individual' | 'corporate';
	/** A unique reference to the underlying client's customer. A global KYC requirement. */
	reference: string;
	/** The legal first name of the ultimate sender. */
	first_name: string;
	/** The legal last name of the ultimate sender. */
	last_name: string;
	/** The sender's date of birth in a `YYYY-MM-DD` format. Strongly recommended where available. */
	dob?: string;
	/** The sender's address. */
	address: CheckoutComAddressInput;
	identification?: {
		/** The type of identification used to identify the sender. */
		type?: 'passport' | 'driving_licence' | 'national_id';
		/** The identification number. */
		number?: string;
		/** The two-letter ISO country code that issued the identification. */
		issuing_country?: string;
	};
};

/** A network token payout destination. */
export type CheckoutCom02CardPayoutRequestDestinationTypeNetworkTokenInput = {
	/** The destination type. */
	type: 'network_token';
	/** The network token's Primary Account Number (PAN). */
	token: string;
	/** The network token's expiration month. */
	expiry_month: number;
	/** The network token's expiration year. */
	expiry_year: number;
	/** The network token type. */
	token_type: 'vts' | 'mdes' | 'applepay' | 'googlepay';
	/** The network token's Base64-encoded cryptographic identifier (TAVV). The cryptogram is used by card schemes to validate the token verification result. */
	cryptogram?: string;
	/** The network token's Electronic Commerce Indicator (ECI) security level. */
	eci?: string;
	/** The payout destination account holder. */
	account_holder: Record<string, CheckoutComJsonValue>;
};

export type CheckoutCom02CardPayoutRequestSenderAccountHolderCorporateInput = {
	/** The type of entity performing the payout. */
	type: string;
	/** The corporate sender's company name. This must be a valid legal name. The following formats for the `company_name` value will return a [field validation error](https://www.checkout.com/docs/developer-resources/codes/error-codes#Field_validation_errors): a single character; all non-alphabetic… */
	company_name: string;
	/** The sender's registered corporate address. If you're contracted with Checkout.com's United States legal entity, you must also provide the `zip` field for all card payouts you perform, regardless of the payout's destination country. */
	address: {
		/** The first line of the address. */
		address_line1: string;
		/** The second line of the address. */
		address_line2?: string;
		/** The address city. */
		city: string;
		/** The address state. This field is required if `sender.address.country` is `US` or `CA`. Provide the value as a two-letter ISO 3166-2 code. */
		state?: string;
		/** The address ZIP or postal code. This field is required if you're contracted with Checkout.com's United States legal entity, or if `sender.address.country` is `US` or `CA`. You must provide United States ZIPs in the format `00000`, or `00000-0000`. */
		zip?: string;
		/** The address country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country: string;
	};
	/** The unique identifier for the sender. For example, a customer number. Only alphanumeric characters are supported. */
	reference: string;
	/** The type of identifier used as the `reference`. */
	reference_type: 'other';
	/** The source of the funds used to fund the card payout. */
	source_of_funds:
		| 'credit'
		| 'debit'
		| 'prepaid'
		| 'deposit_account'
		| 'mobile_money_account'
		| 'cash';
	/** The sender's identification. This field is required if the card's `issuer_country` is one of: `AR` (Argentina); `BR` (Brazil); `CO` (Colombia); `PE` (Peru). To view a card's `issuer_country`, [retrieve the card's… */
	identification?: {
		/** The type of identification for the sender. */
		type:
			| 'passport'
			| 'driving_license'
			| 'national_id'
			| 'company_registration'
			| 'tax_id';
		/** The sender's identification number. */
		number: string;
		/** If applicable, the country that issued the sender's identification, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		issuing_country?: string;
		/** If applicable, the expiration date of the sender's identification, in the format `YYYY-MM-DD`. */
		date_of_expiry?: string;
	};
};

/** Store a previously tokenized instrument. */
export type CheckoutCom02PaymentInterfacesCorporateSenderInput = {
	/** The type of sender */
	type: 'corporate';
	/** The sender's reference for the payout */
	reference?: string;
	/** The corporate sender's company name. */
	company_name: string;
	/** The sender's registered corporate address. */
	address?: CheckoutComAddressInput;
};

/** Store a previously tokenized instrument */
export type CheckoutCom02PaymentRequestCorporateSenderInput = {
	/** The sender type. If set to `instrument`, the sender information (name and address) will be retrieved from the payment instrument. */
	type: 'individual' | 'corporate' | 'instrument';
	/** The unique reference for the sender of the payment. */
	reference?: string;
	/** The sender's company name */
	company_name: string;
	/** The sender's address */
	address: CheckoutComAddressInput;
};

/** Store a previously tokenized instrument */
export type CheckoutCom02PayoutRequestCorporateAccountHolderInput = {
	/** The type of the legal account holder. */
	type: 'individual' | 'corporate' | 'government';
	/** The full legal name of a registered company that holds the account. */
	company_name: string;
	/** The legal account holder's tax number or reference. */
	tax_id?: string;
	/** The current billing address associated with the destination account. Strongly recommended when available. For SEPA payouts, if you provide a billing address, you must include `city` as well as `country`. SEPA payouts with an address that does not include a city may be rejected. */
	billing_address?: CheckoutComAddressInput;
};

/** Store a previously tokenized instrument */
export type CheckoutCom02PayoutRequestCorporateSenderInput = {
	/** The sender type. Given it is set to `instrument`, then the sender parameters are retrieved from the destination. */
	type: 'instrument' | 'individual' | 'corporate';
	/** A unique reference to the underlying client's customer. A global KYC requirement. */
	reference: string;
	/** The sender's company name */
	company_name: string;
	/** The sender's address */
	address: CheckoutComAddressInput;
};

/** A payment instrument payout destination. */
export type CheckoutCom03CardPayoutRequestDestinationTypeIdInput = {
	/** The payout destination type. */
	type: 'id';
	/** The payment source ID. This will be an ID with the prefix `src_`. */
	id: string;
	/** The payout destination account holder. */
	account_holder: Record<string, CheckoutComJsonValue>;
};

export type CheckoutCom03CardPayoutRequestSenderAccountHolderGovernmentInput = {
	/** The type of entity performing the payout. */
	type: string;
	/** The sender's company name. This must be a valid legal name. The following formats for the `company_name` value will return a [field validation error](https://www.checkout.com/docs/developer-resources/codes/error-codes#Field_validation_errors): a single character; all non-alphabetic characters. */
	company_name: string;
	/** The sender's registered corporate address. If you're contracted with Checkout.com's United States legal entity, you must also provide the `zip` field for all card payouts you perform, regardless of the payout's destination country. */
	address: {
		/** The first line of the address. */
		address_line1: string;
		/** The second line of the address. */
		address_line2?: string;
		/** The address city. */
		city: string;
		/** The address state. This field is required if `sender.address.country` is `US` or `CA`. Provide the value as a two-letter ISO 3166-2 code. */
		state?: string;
		/** The address ZIP or postal code. This field is required if you're contracted with Checkout.com's United States legal entity, or if `sender.address.country` is `US` or `CA`. You must provide United States ZIPs in the format `00000`, or `00000-0000`. */
		zip?: string;
		/** The address country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country: string;
	};
	/** The unique identifier for the sender. For example, a customer number. Only alphanumeric characters are supported. */
	reference: string;
	/** The type of identifier used as the `reference`. */
	reference_type: 'other';
	/** The source of the funds used to fund the card payout. */
	source_of_funds:
		| 'credit'
		| 'debit'
		| 'prepaid'
		| 'deposit_account'
		| 'mobile_money_account'
		| 'cash';
	/** The sender's identification. This field is required if the card's `issuer_country` is one of: `AR` (Argentina); `BR` (Brazil); `CO` (Colombia); `PE` (Peru). To view a card's `issuer_country`, [retrieve the card's… */
	identification?: {
		/** The type of identification for the sender. */
		type:
			| 'passport'
			| 'driving_license'
			| 'national_id'
			| 'company_registration'
			| 'tax_id';
		/** The sender's identification number. */
		number: string;
		/** If applicable, the country that issued the sender's identification, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		issuing_country?: string;
		/** If applicable, the expiration date of the sender's identification, in the format `YYYY-MM-DD`. */
		date_of_expiry?: string;
	};
};

/** Store a previously tokenized instrument */
export type CheckoutCom03PaymentInterfacesInstrumentSenderInput = {
	/** The type of sender */
	type: 'instrument';
	/** The sender's reference for the payout */
	reference?: string;
};

/** Store a previously tokenized instrument */
export type CheckoutCom03PaymentRequestInstrumentSenderInput = {
	/** The sender type. If set to `instrument`, the sender information (name and address) will be retrieved from the payment instrument. */
	type: 'individual' | 'corporate' | 'instrument';
	/** The unique reference for the sender of the payment. */
	reference?: string;
};

/** Store a previously tokenized instrument */
export type CheckoutCom03PayoutRequestGovernmentAccountHolderInput = {
	/** The type of the legal account holder. */
	type: 'individual' | 'corporate' | 'government';
	/** The full legal name of a registered company that holds the account. */
	company_name: string;
	/** The legal account holder's tax number or reference. */
	tax_id?: string;
	/** The current billing address associated with the destination account. Strongly recommended when available. For SEPA payouts, if you provide a billing address, you must include `city` as well as `country`. SEPA payouts with an address that does not include a city may be rejected. */
	billing_address?: CheckoutComAddressInput;
};

/** Store a previously tokenized instrument */
export type CheckoutCom03PayoutRequestInstrumentSenderInput = {
	/** The sender type. Given it is set to `instrument`, then the sender parameters are retrieved from the destination. */
	type: 'instrument' | 'individual' | 'corporate';
	/** A unique reference to the underlying client's customer. A global KYC requirement. */
	reference: string;
};

/** A token payout destination. */
export type CheckoutCom04CardPayoutRequestDestinationTypeTokenInput = {
	/** The payout destination type. */
	type: 'token';
	/** The Checkout.com card token ID. This will be an ID with the prefix `tok_`. */
	token: string;
	/** The payout destination account holder. */
	account_holder: Record<string, CheckoutComJsonValue>;
};

/** Required information to process a 3DS authentication with the payment request */
export type CheckoutCom3dsRequestInput =
	| CheckoutCom3dsRequestNonEnabledInput
	| CheckoutCom3dsRequestEnabledInput;

/** 3DS authentication enabled */
export type CheckoutCom3dsRequestEnabledInput = {
	/** Whether to process this payment as a 3D Secure payment. Payments where `merchant_initiated` is `true` will be processed as 3DS Requestor Initiated. */
	enabled: 'true' | 'false';
	/** Indicates the preference for whether or not a 3DS challenge should be performed. The customer’s bank has the final say on whether or not the customer receives the challenge. */
	challenge_indicator?:
		| 'no_preference'
		| 'no_challenge_requested'
		| 'challenge_requested'
		| 'challenge_requested_mandate';
	/** Applies only when `3ds.enabled` is set to `true`. Set to `true` to attempt the payment without 3DS when the issuer, card, or network doesn’t support 3DS. */
	attempt_n3d?: boolean;
	/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide */
	exemption?:
		| 'low_value'
		| 'trusted_listing'
		| 'trusted_listing_prompt'
		| 'transaction_risk_assessment'
		| 'data_share';
	/** The information about how the 3DS Requestor authenticated the cardholder before or during the transaction */
	merchant_authentication_info?: CheckoutComMerchantAuthenticationInfoInput;
	/** Additional information about the cardholder's account */
	account_info?: CheckoutComAccountInfoInput;
};

/** 3DS authentication not enabled */
export type CheckoutCom3dsRequestNonEnabledInput = {
	/** Whether to process this payment as a 3D Secure payment. Payments where `merchant_initiated` is `true` will be processed as 3DS Requestor Initiated. */
	enabled: 'true' | 'false';
	/** Indicates the preference for whether or not a 3DS challenge should be performed. The customer’s bank has the final say on whether or not the customer receives the challenge. */
	challenge_indicator?:
		| 'no_preference'
		| 'no_challenge_requested'
		| 'challenge_requested'
		| 'challenge_requested_mandate';
	/** Indicates whether to process this payment as 3D Secure if the authorization was soft declined due to 3DS authentication required. For processing channels created before October 12, 2022, the value will default to `false`. */
	allow_upgrade?: boolean;
	/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide */
	exemption?:
		| 'low_value'
		| 'trusted_listing'
		| 'trusted_listing_prompt'
		| 'transaction_risk_assessment'
		| '3ds_outage'
		| 'sca_delegation'
		| 'out_of_sca_scope'
		| 'low_risk_program'
		| 'recurring_operation'
		| 'data_share'
		| 'other';
};

/** Required information to process a payment that has been 3DS authenticated using our Standalone authentication */
export type CheckoutCom3dsRequestStandaloneInput = {
	/** Whether to process this payment as a 3D Secure payment */
	enabled: true;
	/** The unique identifier for your 3D Secure session. */
	authentication_id: string;
};

/** Required information to process a payment that has been 3DS authenticated using a Third Party provider */
export type CheckoutCom3dsRequestThirdPartyInput = {
	/** Whether to process this payment as a 3D Secure payment */
	enabled: true;
	/** The Electronic Commerce Indicator security level associated with the 3D Secure enrollment result. Required if using a third-party merchant plug-in (MPI) */
	eci: string;
	/** A Base64 encoded cryptographic identifier (CAVV) used by the card schemes to validate the cardholder authentication result (3D Secure). Required if using an external MPI */
	cryptogram: string;
	/** The 3D Secure transaction identifier. Required if using an external MPI with 3D Secure 2.X.X and a Mastercard card, or with 3D Secure 1.X.X for any supported card scheme */
	xid: string;
	/** Indicates the version of 3D Secure that was used for authentication. Defaults to 1.0.0 if not provided */
	version: string;
	/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide */
	exemption?:
		| 'low_value'
		| 'secure_corporate_payment'
		| 'trusted_listing'
		| 'transaction_risk_assessment'
		| '3ds_outage'
		| 'sca_delegation'
		| 'out_of_sca_scope'
		| 'other'
		| 'low_risk_program'
		| 'recurring_operation';
	/** The transaction status returned from the card Issuer’s Access Control Server (ACS) or Scheme Directory Server (DS). For 3DS Secure 1, this is the PaRes Status. for 3D Secure 2, this is the transaction status of ARes(frictionless flow) or RReq (Challenge flow) */
	status?: string;
	/** Authentication date and time. Format ISO-8601 */
	authentication_date?: string | null;
	/** Authentication amount */
	authentication_amount?: number | null;
	/** Indicates whether the 3D Secure 2 authentication was challenged or frictionless. */
	flow_type?: 'challenged' | 'frictionless' | 'frictionless_delegated';
	/** Indicates the preference for whether or not a 3DS challenge should be performed. The customer’s bank has the final say on whether or not the customer receives the challenge. */
	challenge_indicator?:
		| 'no_preference'
		| 'no_challenge_requested'
		| 'challenge_requested'
		| 'challenge_requested_mandate';
	/** A code indicating the reason for the transaction status */
	status_reason_code?: string;
	/** Indicates a cancel reason for a challenge in the case of authentication. Can be any number from 00 to 99, with 00 being specific ONLY to Cartes Bancaires. */
	challenge_cancel_reason?: string;
	/** Risk score calculated by Directory Server (DS). Cartes Bancaires 3D Secure 2 only. */
	score?: string;
	/** The algorithm used by the Issuer Access Control Server (ACS) to calculate the Authentication cryptogram. This is the AVALGO data returned in Cartes Bancaires Authentication. */
	cryptogram_algorithm?: string;
	/** The details of a previous authentication */
	initial_authentication?: CheckoutComInitialAuthenticationInput;
};

/** Contains information about the accommodation booked by the customer. */
export type CheckoutComAccommodationDataInput = Array<{
	/** For lodging, contains the lodging name that appears on the storefront/customer receipts. For cruise, contains the ship name booked for the cruise. */
	name?: string;
	/** A unique identifier for the booking. */
	booking_reference?: string;
	/** For lodging, contains the actual or scheduled date the guest checked-in. For cruise, contains the cruise departure date also known as sail date. */
	check_in_date?: string;
	/** For lodging, contains the actual or scheduled date the guest checked-out. For cruise, contains the cruise return date also known as sail end date. */
	check_out_date?: string;
	/** The address details of the accommodation. */
	address?: {
		/** The first line of the address. */
		address_line1?: string;
		/** The postal code for the address. */
		zip?: string;
	};
	/** The state or province of the address country (ISO 3166-2 code of up to two alphanumeric characters). */
	state?: string;
	/** The ISO country code of the address. */
	country?: string;
	/** The address city. */
	city?: string;
	/** The total number of rooms booked for the accommodation. */
	number_of_rooms?: number;
	/** Contains information about the guests staying at the accommodation. */
	guests?: Array<{
		/** The first name of the guest. */
		first_name?: string;
		/** The last name of the guest. */
		last_name?: string;
		/** The date of birth of the guest. */
		date_of_birth?: string;
	}>;
	/** Contains information about the rooms booked by the customer. */
	room?: Array<{
		/** For lodging, contains the nightly rate for one room. For cruise, contains the total cost of the cruise. */
		rate?: string;
		/** For lodging, contains the number of nights charged at the rate provided in the rate field. For cruise, contains the length of the cruise in days. */
		number_of_nights_at_room_rate?: string;
	}>;
	/** The property's phone information. */
	property_phone?: Array<{
		/** The property's phone country code. */
		country_code?: string;
		/** The property's phone number. */
		number?: string;
	}>;
	/** The customer service phone information. */
	customer_service_phone?: Array<{
		/** The customer service phone country code. */
		country_code?: string;
		/** The customer service phone number. */
		number?: string;
	}>;
}>;

/** The bank account holder details. Having accurate and complete data improves payout performance (increases success rate and the prevents delays). */
export type CheckoutComAccountHolderInput =
	| CheckoutCom01PayoutRequestIndividualAccountHolderInput
	| CheckoutCom03PayoutRequestGovernmentAccountHolderInput
	| CheckoutCom02PayoutRequestCorporateAccountHolderInput;

/** The account holder details */
export type CheckoutComAccountHolderAchInput = {
	/** The type of account holder */
	type: 'individual' | 'corporate' | 'government';
	/** The first name of the account holder */
	first_name: string;
	/** The last name of the account holder */
	last_name: string;
	/** The legal name of a registered company that holds the account */
	company_name?: string;
	/** The account holder's billing address. */
	billing_address?: CheckoutComAddressInput;
	/** The account holder's date of birth. */
	date_of_birth?: string;
	/** The account holder's government document identification. For example, the social security number (SSN). */
	identification?: {
		/** The document type */
		type?: string;
		/** The country where the document was issued */
		issuing_country?: string;
		/** The document number */
		number?: string;
	};
};

/** The account holder details */
export type CheckoutComAccountHolderEpsInput = {
	/** The first name of the account holder */
	first_name: string;
	/** The last name of the account holder */
	last_name: string;
};

/** Bank account holder's proof of identification */
export type CheckoutComAccountHolderIdentificationInput = {
	/** The type of identification used to identify the account holder */
	type?:
		| 'passport'
		| 'driving_licence'
		| 'national_id'
		| 'company_registration'
		| 'tax_id';
	/** The identification number */
	number?: string;
	/** The two-letter ISO country code of the country that issued the identification */
	issuing_country?: string;
};

/** Additional information about the cardholder's account */
export type CheckoutComAccountInfoInput = {
	/** The number of purchases with this cardholder's account during the last six months */
	purchase_count?: number;
	/** The length of time that the payment account was enrolled in the cardholder's account */
	account_age?:
		| 'no_account'
		| 'created_during_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** The number of _Add Card_ attempts in the last 24 hours */
	add_card_attempts?: number;
	/** Indicates when the shipping address for this transaction was first used */
	shipping_address_age?:
		| 'this_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** Indicates if the cardholder name on the account is identical to the shipping name used for this transaction */
	account_name_matches_shipping_name?: boolean;
	/** Indicates whether suspicious activity on the cardholder account has been observed */
	suspicious_account_activity?: boolean;
	/** The number of transactions (successful and abandoned) for the cardholder account across all payment accounts in the previous 24 hours */
	transactions_today?: number;
	/** Information about how the cardholder was authenticated before or during the transaction */
	authentication_method?:
		| 'no_authentication'
		| 'own_credentials'
		| 'federated_id'
		| 'issuer_credentials'
		| 'third_party_authentication'
		| 'fido';
	/** The length of time the cardholder has held the account with the 3DS Requestor */
	cardholder_account_age_indicator?:
		| 'no_account,'
		| 'this_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** The UTC date and time the cardholder’s account with the 3DS Requestor was last changed, in ISO 8601 format. Changes that affect this value include: updating the billing or shipping address; adding a new payment account; adding a new user. */
	account_change?: string;
	/** The amount of time since the cardholder’s account information with the 3DS Requestor was last changed. Changes that affect this value include: updating the billing or shipping address; adding a new payment account; adding a new user. */
	account_change_indicator?:
		| 'this_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** The UTC date and time the cardholder opened the account with the 3DS Requestor, in ISO 8601 format. */
	account_date?: string;
	/** The UTC date and time the cardholder’s account with the 3DS Requestor was last reset or had a password change, in ISO 8601 format. */
	account_password_change?: string;
	/** The amount of time since the cardholder’s account with the 3DS Requestor was last reset or had a password change. */
	account_password_change_indicator?:
		| 'no_change'
		| 'this_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** The number of transactions associated with the cardholder's account with the 3DS Requestor in the previous year. This value includes both successful and abandoned transactions, across all payment accounts. Set this value to `999` if the number of transactions is `1000` or greater. */
	transactions_per_year?: number;
	/** The UTC date and time the payment account was enrolled in the cardholder’s account with the 3DS Requestor, in ISO 8601 format. */
	payment_account_age?: string;
	/** The UTC date and time the shipping address used for the transaction was first used with the 3DS Requestor, in ISO 8601 format. */
	shipping_address_usage?: string;
	/** The type of account, in the case of a card product with multiple accounts. */
	account_type?: 'not_applicable' | 'credit' | 'debit';
	/** Additional information about the account optionally provided by the 3DS Requestor */
	account_id?: string;
};

/** The ACH payment method's details and configuration. */
export type CheckoutComAchInput = CheckoutComPaymentSetupPaymentMethodInput & {
	/** The type of Direct Debit account. */
	account_type?: 'savings' | 'current' | 'cash';
	/** The account holder details. */
	account_holder?: {
		/** The type of account holder. */
		type?: 'individual' | 'corporate' | 'government';
		/** The first name of the account holder. */
		first_name?: string;
		/** The last name of the account holder. */
		last_name?: string;
		/** The legal name of a registered company that holds the account. */
		company_name?: string;
		/** The account holder's date of birth. */
		date_of_birth?: string;
		/** The account holder's government document identification, for example a Social Security Number (SSN). */
		identification?: {
			/** The document type. */
			type?: string;
			/** The country where the document was issued. */
			issuing_country?: string;
			/** The document number. */
			number?: string;
		};
	};
	/** The account number of the Direct Debit account. */
	account_number?: string;
	/** The bank code of the Direct Debit account. */
	bank_code?: string;
	/** The two-letter ISO country code of the bank account. */
	country?: string;
};

export type CheckoutComAddressInput = {
	/** The first line of the address. */
	address_line1?: string;
	/** The second line of the address. For SEPA payments, this value has a maximum length of 10 characters. */
	address_line2?: string;
	/** The address city. */
	city?: string;
	/** The state or province of the address country ISO 3166-2 code (for example: CA for California in the United States). */
	state?: string;
	/** The address zip or postal code. */
	zip?: string;
	/** The two-letter ISO country code of the address. */
	country?: string;
};

/** Information about the payment aggregator. */
export type CheckoutComAggregatorInput = {
	/** The sub-merchant ID. */
	sub_merchant_id?: string;
	/** The Visa identifier for the payment aggregator. */
	aggregator_id_visa?: string;
	/** The Mastercard identifier for the payment aggregator. */
	aggregator_id_mc?: string;
};

/** Contains information about the airline ticket and flights booked by the customer. */
export type CheckoutComAirlineDataInput = Array<{
	/** Contains information about the airline ticket. */
	ticket?: {
		/** The ticket's unique identifier. */
		number?: string;
		/** Date the airline ticket was issued. */
		issue_date?: string;
		/** Carrier code of the ticket issuer. */
		issuing_carrier_code?: string;
		/** C = Car rental reservation, A = Airline flight reservation, B = Both car rental and airline flight reservations included, N = Unknown. */
		travel_package_indicator?: string;
		/** The name of the travel agency. */
		travel_agency_name?: string;
		/** The unique identifier from IATA or ARC for the travel agency that issues the ticket. */
		travel_agency_code?: string;
	};
	/** Contains information about the passenger(s) on the flight. */
	passenger?: Array<{
		/** The passenger's first name. */
		first_name?: string;
		/** The passenger's last name. */
		last_name?: string;
		/** The passenger's date of birth. */
		date_of_birth?: string;
		/** Contains information about the passenger's address. */
		address?: {
			/** The two-letter ISO country code of the passenger's country residence. */
			country?: string;
		};
	}>;
	/** Contains information about the flight leg(s) booked by the customer. */
	flight_leg_details?: Array<{
		/** The flight identifier. */
		flight_number?: string;
		/** The IATA 2-letter accounting code (PAX) that identifies the carrier. This field is required if the airline data includes leg details. */
		carrier_code?: string;
		/** A one-letter travel class identifier. The following are common: F = First class, J = Business class, Y = Economy class, W = Premium economy. */
		class_of_travelling?: string;
		/** The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details. */
		departure_airport?: string;
		/** The date of the scheduled take off. */
		departure_date?: string;
		/** The time of the scheduled take off. */
		departure_time?: string;
		/** The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details. */
		arrival_airport?: string;
		/** A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not. */
		stop_over_code?: string;
		/** The fare basis code, alphanumeric. */
		fare_basis_code?: string;
	}>;
}>;

/** The Alipay CN payment method's details and configuration. */
export type CheckoutComAlipayCnInput =
	CheckoutComPaymentSetupPaymentMethodInput &
		Record<string, CheckoutComJsonValue>;

/** The Alipay HK payment method's details and configuration. */
export type CheckoutComAlipayHKInput =
	CheckoutComPaymentSetupPaymentMethodInput &
		Record<string, CheckoutComJsonValue>;

/** The Alma payment method's details and configuration. */
export type CheckoutComAlmaInput = CheckoutComPaymentSetupPaymentMethodInput &
	Record<string, CheckoutComJsonValue>;

/** The amount in the minor currency. */
export type CheckoutComAmountInput = number;

/** The sub-entities that the payment is being processed on behalf of */
export type CheckoutComAmountAllocationsInput = Array<{
	/** The id of the sub-entity. */
	id: string;
	/** The split amount - this will be credited to your sub-entity's currency account. The sum of all split amounts must be equal to the payment amount. The amount must be provided in the minor currency unit. */
	amount: number;
	/** A reference you can later use to identify this split, such as an order number. */
	reference?: string;
	/** Commission you'd like to collect from this split - this will be credited to your currency account. The commission cannot exceed the split amount. Commission = (`amount` * `commission.percentage`) + `commission.amount` */
	commission?: {
		/** Optional fixed amount of commission to collect. The amount must be provided in the minor currency unit. */
		amount?: number;
		/** Optional percentage of commission to collect. Supports up to 8 decimal places. */
		percentage?: number;
	};
}>;

/** The Apple Pay payment method's details and configuration. */
export type CheckoutComApplePayInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		token_data?: {
			/** The version of the payment token. The token uses `EC_v1` for ECC-encrypted data, and `RSA_v1` for RSA-encrypted data. */
			version?: string;
			/** The encrypted payment data, Base64-encoded. */
			data?: string;
			/** The signature of the payment and header data. The signature includes the signing certificate, its intermediate CA certificate, and information about the signing algorithm. */
			signature?: string;
			/** Additional version-dependent information used to decrypt and verify the payment. */
			header?: {
				ephemeral_public_key?: string;
				public_key_hash?: string;
				transaction_id?: string;
			};
		};
		/** The Checkout.com Apple Pay token. */
		token?: {
			/** The token identifier, prefixed by `tok_`. */
			id: string;
			/** The date and time the token expires, in ISO 8601 format. */
			expires_on?: string;
		};
		/** The network token to process the payment with. Cannot be combined with `token` or `token_data`. */
		network_token?: CheckoutComPaymentSetupNetworkTokenInput;
		/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. If set to `false`, a payment instrument will not be included in the payment response. */
		store_for_future_use?: boolean;
		/** The customer's phone number. */
		phone?: CheckoutComPaymentSetupPhoneInput;
		account_holder?: CheckoutComPaymentSetupAccountHolderInput;
		/** The preferred card scheme to process the payment. */
		preferred_scheme?: 'visa' | 'mastercard' | 'cartes_bancaires';
	};

export type CheckoutComAttemptInput = {
	/** The card scheme to use for the payment attempt. */
	scheme?:
		| 'accel'
		| 'amex'
		| 'cartes_bancaires'
		| 'diners'
		| 'discover'
		| 'jcb'
		| 'mada'
		| 'maestro'
		| 'mastercard'
		| 'nyce'
		| 'omannet'
		| 'pulse'
		| 'shazam'
		| 'star'
		| 'upi'
		| 'visa';
};

/** The Bacs payment method's details and configuration. */
export type CheckoutComBacsInput = CheckoutComPaymentSetupPaymentMethodInput &
	CheckoutComPaymentMethodInitializationInput & {
		/** The account holder details. */
		account_holder?: {
			/** The type of account holder. */
			type?: 'individual' | 'corporate';
			/** The first name of the account holder. */
			first_name?: string;
			/** The last name of the account holder. */
			last_name?: string;
			/** The legal name of a registered company that holds the account. */
			company_name?: string;
			/** The email address of the account holder. */
			email?: string;
		};
		/** The account number of the Bacs Direct Debit account. */
		account_number?: string;
		/** The sort code of the Bacs Direct Debit account. */
		bank_code?: string;
		/** The account's country, as an ISO 3166-1 alpha-2 code. */
		country?: string;
		/** The account holder's account currency. */
		currency?: string;
		/** Indicates whether the Bacs instrument is created when account validation returns a partial match. When `true`, the instrument is created on a partial match; when `false`, instrument creation fails on a partial match. */
		allow_partial_match?: boolean;
	};

/** The Bancontact payment method's details and configuration. */
export type CheckoutComBancontactInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		/** The account holder's name. */
		account_holder_name?: string;
	};

/** Details of the bank */
export type CheckoutComBankDetailsInput = {
	/** The bank's name */
	name?: string;
	/** The bank branch's name */
	branch?: string;
	/** The bank's contact address */
	address?: CheckoutComAddressInput;
};

export type CheckoutComBankPayoutRequestInput = {
	source: CheckoutComBankPayoutRequestSourceInput;
	destination: CheckoutComPaymentRequestDestinationInput;
	/** The amount to pay out. Value must be provided in the minor currency unit. For example, cents for USD. */
	amount: number;
	/** The three-letter ISO code of the destination currency The currency should match that of the destination account. */
	currency: string;
	/** A reference you can use to identify the payment. For example, an order number. */
	reference?: string;
	billing_descriptor: CheckoutComPayoutBillingDescriptorInput;
	sender?: CheckoutComPayoutSenderInput;
	instruction?: CheckoutComPaymentInstructionInput;
	/** The processing channel identifier */
	processing_channel_id: string;
	segment?: CheckoutComSegmentInput;
	partners?: CheckoutComPartnersInput;
};

/** A currency account source. */
export type CheckoutComBankPayoutRequestCurrencyAccountSourceInput = {
	/** The payout source type. */
	type: string;
	/** The currency account's identifier. Its holding currency must match the payout's `currency`. */
	id: string;
};

/** A currency account source. */
export type CheckoutComBankPayoutRequestEntitySourceInput = {
	/** The payout source type. */
	type: string;
	/** The entity or sub-entity's identifier, only applies to Platform Clients. */
	id: string;
};

/** The source from which the payout is funded. */
export type CheckoutComBankPayoutRequestSourceInput =
	| CheckoutComBankPayoutRequestCurrencyAccountSourceInput
	| CheckoutComBankPayoutRequestEntitySourceInput;

/** An optional description that is displayed on the customer's statement identifying a purchase. */
export type CheckoutComBillingDescriptorInput = {
	/** A dynamic description of the payment. Applies to card payments only. */
	name: string;
	/** The city from which the payment originated. Applies to card payments only. */
	city: string;
	/** The reference that should be shown on the statement. Required for payouts to bank accounts. */
	reference?: string;
	local_descriptors?: Array<CheckoutComLocalBillingDescriptorInput> | null;
};

/** The Blik payment method's details and configuration. */
export type CheckoutComBlikInput = CheckoutComPaymentSetupPaymentMethodInput & {
	/** The 6-digit BLIK code generated by the customer's banking app. */
	partner_code?: string;
};

/** The mutable business details of a SaaS seller sub-entity that is a registered company. You can only change the fields below through this endpoint. `business_type`, `business_registration_number`, `date_of_incorporation`, `is_registered_company`, and `regulatory_license_expiration` cannot be… */
export type CheckoutComBusinessDetailsCompanyInput = {
	/** The legal name of the sub-entity. */
	legal_name: string;
	/** The trading name of the sub-entity, also known as the 'Doing Business As' name. */
	trading_name: string;
	/** The collection of additional trading names for the sub-entity. */
	additional_trading_names?: Array<string>;
	/** The registered address of the company. */
	registered_address: {
		/** The first line of the address. */
		address_line1: string;
		/** The second line of the address. */
		address_line2?: string | null;
		/** The address city. */
		city: string;
		/** The address state. Required for addresses in the US and France, and optional elsewhere. For US addresses, provide the two-letter ISO 3166-2 code. For French addresses, provide the department the address is in. */
		state?: string;
		/** The address ZIP code or postal code. Required, but can be `null` for countries that do not use postal codes. */
		zip: string | null;
		/** The two-letter ISO 3166-1 alpha-2 country code. Returned by the `GET` request, and required when you submit an address, but you cannot change the sub-entity's country. For more information, see Country codes. */
		country: string;
	};
	/** The primary location of the company where business is performed. */
	principal_address: {
		/** The first line of the address. */
		address_line1: string;
		/** The second line of the address. */
		address_line2?: string | null;
		/** The address city. */
		city: string;
		/** The address state. Required for addresses in the US and France, and optional elsewhere. For US addresses, provide the two-letter ISO 3166-2 code. For French addresses, provide the department the address is in. */
		state?: string;
		/** The address ZIP code or postal code. Required, but can be `null` for countries that do not use postal codes. */
		zip: string | null;
		/** The two-letter ISO 3166-1 alpha-2 country code. Returned by the `GET` request, and required when you submit an address, but you cannot change the sub-entity's country. For more information, see Country codes. */
		country: string;
	};
	/** Supporting documents for the change you submit. Each document is required only when you change the fields it supports, and is not requested otherwise. A document already on file satisfies the requirement, so you do not need to upload a new one. Documents are not returned for `active` business… */
	documents?: {
		/** A document certified by a power of attorney within the last three months. Required when you change `legal_name`, `trading_name`, or `additional_trading_names`. If you change any of those fields without providing this document, the request fails with a `422` error that names the missing document. */
		company_verification?: {
			/** The type of document used for company verification. */
			type: 'incorporation_document';
			/** The ID of the front side of the document. */
			front: string;
		};
		/** Proof of the principal place of business. Required when you change `principal_address`. The registered office and the principal place of business are different, so this document does not cover a change to `registered_address`. */
		proof_of_principal_address?: {
			/** The type of document used for principal address verification. */
			type: 'proof_of_address';
			/** The ID of the front side of the document. */
			front: string;
		};
		/** Proof of the registered address of the company. Required when you change `registered_address`. If you change both addresses, provide this document and `proof_of_principal_address`. */
		proof_of_registered_address?: {
			/** The type of document used for registered address verification. */
			type: 'proof_of_address';
			/** The ID of the front side of the document. */
			front: string;
		};
	};
};

/** The mutable business details of a SaaS seller sub-entity that is a sole trader. You can only change the fields below through this endpoint. A sole trader has no legal name and no registered address, so `legal_name` and `registered_address` are not part of this resource. `business_type`,… */
export type CheckoutComBusinessDetailsSoleTraderInput = {
	/** The trading name of the sub-entity, also known as the 'Doing Business As' name. */
	trading_name: string;
	/** The collection of additional trading names for the sub-entity. */
	additional_trading_names?: Array<string>;
	/** The primary location where the sole trader performs business. */
	principal_address: {
		/** The first line of the address. */
		address_line1: string;
		/** The second line of the address. */
		address_line2?: string | null;
		/** The address city. */
		city: string;
		/** The address state. Required for addresses in the US and France, and optional elsewhere. For US addresses, provide the two-letter ISO 3166-2 code. For French addresses, provide the department the address is in. */
		state?: string;
		/** The address ZIP code or postal code. Required, but can be `null` for countries that do not use postal codes. */
		zip: string | null;
		/** The two-letter ISO 3166-1 alpha-2 country code. Returned by the `GET` request, and required when you submit an address, but you cannot change the sub-entity's country. For more information, see Country codes. */
		country: string;
	};
	/** Supporting documents for the change you submit. Each document is required only when you change the fields it supports, and is not requested otherwise. A document already on file satisfies the requirement, so you do not need to upload a new one. Documents are not returned for `active` business… */
	documents?: {
		/** A document certified by a power of attorney within the last three months. Required when you change `trading_name` or `additional_trading_names`. If you change either of those fields without providing this document, the request fails with a `422` error that names the missing document. */
		company_verification?: {
			/** The type of document used for company verification. */
			type: 'incorporation_document';
			/** The ID of the front side of the document. */
			front: string;
		};
		/** Proof of the principal place of business. Required when you change `principal_address`. If you change this field without providing this document, the request fails with a `422` error that names the missing document. */
		proof_of_principal_address?: {
			/** The type of document used for principal address verification. */
			type: 'proof_of_address';
			/** The ID of the front side of the document. */
			front: string;
		};
	};
};

/** Use the processing object to influence or override the data sent during card processing */
export type CheckoutComCaptureRequestProcessingSettingsInput = {
	/** The number provided by the cardholder. Purchase order or invoice number may be used. */
	order_id?: string;
	/** One time password sent to customer by SMS. */
	otp_value?: string;
	/** The total amount of sales tax on the total purchase amount. */
	tax_amount?: number;
	/** Surcharge amount applied to the partial capture transaction in minor units by the merchant */
	surcharge_amount?: number;
	/** The discount amount applied to the transaction by the merchant. */
	discount_amount?: number;
	/** The total charges for any import/export duty included in the transaction. */
	duty_amount?: number;
	/** The total freight or shipping and handling charges for the transaction. */
	shipping_amount?: number;
	/** The tax amount of the freight or shipping and handling charges for the transaction. */
	shipping_tax_amount?: number;
	/** The country where the goods are purchased or the seller is based. ISO 3166 alpha-2 purchase country code. */
	purchase_country?: string;
	/** The amount of the transaction that originates from a foreign retailer, in the [minor currency unit](https://www.checkout.com/docs/payments/accept-payments/format-the-amount-value). */
	foreign_retailer_amount?: number;
};

/** The Card payment method's details and configuration. */
export type CheckoutComCardInput = CheckoutComPaymentSetupPaymentMethodInput & {
	token?: {
		/** The Checkout.com card token identifier. */
		id?: string;
	};
	details?: {
		/** The card number (without separators). */
		number?: string;
		/** The expiry month of the card. */
		expiry_month?: number;
		/** The expiry year of the card. */
		expiry_year?: number;
		/** The cardholder's name. */
		name?: string;
		/** The card verification value/code. 3 digits, except for American Express (4 digits). */
		cvv?: string;
		/** Indicates whether this card is being submitted from your own stored card-on-file system, rather than being entered by the customer at the time of payment. Set to `true` when you provide card details that you already have on file for the customer. */
		stored?: boolean;
		/** Indicates whether to use the Real-Time Account Updater to update the card information. */
		allow_update?: boolean;
	};
	/** The network token to process the payment with. Cannot be combined with `token` or `details`. */
	network_token?: CheckoutComPaymentSetupNetworkTokenInput;
	/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. If set to `false`, a payment instrument will not be included in the payment response. */
	store_for_future_use?: boolean;
	/** The customer's phone number. */
	phone?: CheckoutComPaymentSetupPhoneInput;
	account_holder?: CheckoutComPaymentSetupAccountHolderInput;
	/** The preferred card scheme to process the payment. */
	preferred_scheme?: 'visa' | 'mastercard' | 'cartes_bancaires';
};

/** The source object */
export type CheckoutComCardMetadataRequestSourceInput =
	| CheckoutComCardMetadataRequestSourceCardInput
	| CheckoutComCardMetadataRequestSourceBinInput
	| CheckoutComCardMetadataRequestSourceTokenInput
	| CheckoutComCardMetadataRequestSourceInstrumentInput;

/** An existing payment source */
export type CheckoutComCardMetadataRequestSourceBinInput = {
	/** The source type */
	type: string;
	/** The issuer's Bank Identification Number (BIN) */
	bin: string;
};

/** An existing payment source */
export type CheckoutComCardMetadataRequestSourceCardInput = {
	/** The source type */
	type: string;
	/** The Primary Account Number (PAN) */
	number: string;
};

/** An existing payment source */
export type CheckoutComCardMetadataRequestSourceInstrumentInput = {
	/** The source type */
	type: string;
	/** The unique ID for the payment instrument that was created using the card's details */
	id: string;
};

/** An existing payment source */
export type CheckoutComCardMetadataRequestSourceTokenInput = {
	/** The source type */
	type: string;
	/** The Checkout.com unique token that was generated when the card's details were tokenized */
	token: string;
};

/** The order's line items. */
export type CheckoutComCardPayoutItemsInput = Array<{
	/** The item type. For example, `physical` or `digital`. This field is used to provide item level metadata where applicable. */
	type?: 'digital' | 'physical';
	/** The digital item type. If `type` is set to `digital`, this field is required. */
	sub_type?: 'blockchain' | 'cbdc' | 'cryptocurrency' | 'nft' | 'stablecoin';
}>;

export type CheckoutComCardPayoutRequestInput = {
	/** The source of the payout. */
	source: {
		/** The payout source type. */
		type: 'currency_account';
		/** The ID of the currency account that will fund the payout. */
		id: string;
	};
	destination: CheckoutComCardPayoutRequestDestinationInput;
	/** The amount to pay out, in minor units. Use the [specific format](https://www.checkout.com/docs/payments/accept-payments/calculating-the-amount) for the `currency` you specify for the payout. */
	amount?: number;
	/** The [three-letter ISO 4217 code](https://www.checkout.com/docs/developer-resources/codes/currency-codes) for the currency you want to pay out to the recipient. */
	currency: string;
	/** Additional details about the payout instruction. */
	instruction: {
		/** The [funds transfer type](https://www.checkout.com/docs/payments/request-payouts/card-payouts#Fund_Transfer_Types) code for the type of payout you're performing. You can only use codes that have been assigned to you by the card schemes and Checkout.com, based on your business case and… */
		funds_transfer_type: string;
		/** The purpose of the payout. This field is required if the card's `issuer_country` is one of: `AR` (Argentina); `BD` (Bangladesh); `CL` (Chile); `CO` (Colombia); `EG` (Egypt); `IN` (India); `MX` (Mexico); `SA` (Saudi Arabia). To view a card's `issuer_country`, [retrieve the card's… */
		purpose?:
			| 'family_support'
			| 'expatriation'
			| 'travel_and_tourism'
			| 'education'
			| 'medical_treatment'
			| 'emergency_need'
			| 'leisure'
			| 'savings'
			| 'gifts'
			| 'donations'
			| 'financial_services'
			| 'it_services'
			| 'investment'
			| 'insurance'
			| 'loan_payment'
			| 'pension'
			| 'royalties'
			| 'other'
			| 'income';
	};
	items?: CheckoutComCardPayoutItemsInput;
	/** The unique identifier for the processing channel. */
	processing_channel_id: string;
	sender?: CheckoutComCardPayoutRequestSenderInput;
	/** A custom reference to identify the payout. For example, an order number. */
	reference?: string;
	/** The identifier of an existing payment from the recurring series, if the payout is a recurring payment that uses stored card details. If the card payout is linked to a previous Account Funding Transaction (AFT), you must include this field in your request with one of the following values: If the… */
	previous_payment_id?: string;
	/** Stores additional information about the transaction with custom fields. You can also provide up to five user-defined fields (`udf1` to `udf5`), for your reporting purposes. `udf1` is also used for some of our risk rules. You can only supply primitive data types with one level of depth. Fields of… */
	metadata?: Record<string, CheckoutComJsonValue>;
	segment?: CheckoutComSegmentInput;
	partners?: CheckoutComPartnersInput;
	/** Returns information related to the processing of the payment. */
	processing?: {
		/** The unique identifier for Visa-registered ramp providers. Must only contain alphanumeric characters. If you're a Visa-registered ramp provider operating with affiliates, this field is required. */
		affiliate_id?: string;
		/** The affiliate URL. If you're a Visa-registered ramp provider operating with affiliates, this field is required. */
		affiliate_url?: string;
		/** The speed at which the payout is processed. Only applicable for unreferenced refunds. */
		processing_speed?: 'fast';
		/** The two-letter ISO country code of the purchase country. If you're a Visa-registered ramp provider operating with affiliates, this field is required. */
		purchase_country?: string;
	};
};

/** The destination of the payout. You can encrypt this field by using the `Cko-Encryption-Key-Id` and `Cko-Encrypted-Properties` [headers](https://api-reference.checkout.com/tag/payments/POST/payments.headers.Cko-Encryption-Key-Id). */
export type CheckoutComCardPayoutRequestDestinationInput =
	| (CheckoutCom01CardPayoutRequestDestinationTypeCardInput & {
			type?: 'card';
	  })
	| (CheckoutCom02CardPayoutRequestDestinationTypeNetworkTokenInput & {
			type?: 'network_token';
	  })
	| (CheckoutCom03CardPayoutRequestDestinationTypeIdInput & {
			type?: 'id';
	  })
	| (CheckoutCom04CardPayoutRequestDestinationTypeTokenInput & {
			type?: 'token';
	  });

/** The sender of the payout. This field is required for [money transfer](https://www.checkout.com/docs/payments/request-payouts/card-payouts#Fund_Transfer_Types) card payouts. */
export type CheckoutComCardPayoutRequestSenderInput =
	| (CheckoutCom01CardPayoutRequestSenderAccountHolderIndividualInput & {
			type?: 'individual';
	  })
	| (CheckoutCom02CardPayoutRequestSenderAccountHolderCorporateInput & {
			type?: 'corporate';
	  })
	| (CheckoutCom03CardPayoutRequestSenderAccountHolderGovernmentInput & {
			type?: 'government';
	  });

/** The Card Present payment method's details and configuration. */
export type CheckoutComCardPresentInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		/** The Track 2 data read from the card or device. */
		track2?: string;
		/** The EMV data read from the card or device. */
		emv?: string;
		/** The mode used to capture the card details at the point of sale. */
		entry_mode?: 'chip' | 'contactless_chip' | 'manual' | 'magnetic_stripe';
		/** The fallback mode used to capture the card details at the point of sale. */
		entry_mode_fallback?:
			| 'tap_to_pin'
			| 'contactless_to_chip'
			| 'chip_to_magnetic_stripe';
		/** The encrypted PIN block details. */
		pin?: {
			/** The Key Serial Number (KSN) used by the Hardware Security Module (HSM) to decrypt the PIN block. */
			key_serial_number: string;
			/** The encrypted PIN block. */
			block: string;
			/** The format of the encrypted PIN block. */
			block_format: string;
		};
		/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. */
		store_for_future_use?: boolean;
		/** The cardholder's name. */
		name?: string;
	};

/** The Cash App payment method's details and configuration. */
export type CheckoutComCashAppInput =
	CheckoutComPaymentSetupPaymentMethodInput &
		CheckoutComPaymentMethodInitializationInput & {
			/** Indicates whether the customer consents to share their Cash App customer profile with Checkout.com. */
			customer_profile_sharing?: boolean;
		};

export type CheckoutComCompellingEvidenceInput = {
	/** Value can be either "Merchandise" or "Services". */
	merchandise_or_service: string;
	/** Description of the merchandise or service that this transaction was for. */
	merchandise_or_service_desc: string;
	/** The date and time the merchandise or service was provided, in UTC format. */
	merchandise_or_service_provided_date: string;
	/** Status of the order. Only valid if merchandise_or_services is equal to "Merchandise”. `not_shipped`; `back_ordered`; `in_transit`; `partial_shipped`; `shipped`; `cancelled`; `shipping_exception`; `picked_up_by_customer`; `delivered`; `other`. */
	shipping_delivery_status?: string;
	/** Tracking of the order. Only valid if merchandise_or_services is equal to "Merchandise”. Required if the shipping_delivery_status is any of the following: `in_transit`; `partial_shipped`; `shipped`; `shipping_exception`; `delivered`; `other`. */
	tracking_information?: string;
	/** User ID is synonymous to Customer Account/log in ID. */
	user_id?: string;
	/** IpAddress used in the transaction. Should be either IPV4 or IPV6. */
	ip_address?: string;
	/** Device used in the transaction. */
	device_id?: string;
	/** The shipping address provided for this transaction. */
	shipping_address?: {
		/** It describes the main address. */
		address: string;
		/** Any additional information about the address. */
		address2?: string;
		/** The name of the city. */
		city: string;
		/** The state for the address. Required if the country is "US" or "CA" (Canada). */
		state_region?: string;
		/** The postal code of the address. */
		postal_code: string;
		/** The three digit ISO code of the country. */
		country: string;
	};
	/** List of historical transactions. At least two transactions. */
	historical_transactions: Array<{
		/** The Acquirer reference number (ARN) of the capture transaction. */
		historical_arn: string;
		/** Description of the merchandise or service that this transaction was for. */
		merchandise_or_service_desc: string;
	}>;
};

/** Describes a single response field provided for a compliance request. */
export type CheckoutComComplianceRequestRespondedFieldInput = {
	/** The field name being responded to. */
	name: string | null;
	/** The value provided for the field. */
	value: CheckoutComJsonValue | null;
	/** Indicates whether the value is unavailable for this field. */
	not_available: boolean;
};

/** Groups the responded fields by party (sender/recipient). */
export type CheckoutComComplianceRequestRespondedFieldsInput = {
	/** The fields provided for the sender. */
	sender?: Array<CheckoutComComplianceRequestRespondedFieldInput> | null;
	/** The fields provided for the recipient. */
	recipient?: Array<CheckoutComComplianceRequestRespondedFieldInput> | null;
};

/** The customer's details. Required if `source.type` is `tamara` */
export type CheckoutComCustomerRequestInput = {
	/** The identifier of an existing customer */
	id?: string;
	/** The customer's email address. If `source.type` is set to `sequra`, this field is required. If `source.type` is set to `tamara`, this field is required and has a maximum length of 50 characters. */
	email?: string;
	/** The customer's name. Required if `source.type` is: `alipay_cn`; `alipay_hk`; `alipay_plus`; `dana`; `gcash`; `kakaopay`; `sequra`; `tamara`; `tng`; `truemoney`. */
	name?: string;
	/** Contains the customer's value-added tax (VAT) registration number. */
	tax_number?: string;
	/** The customer's phone number. Required if `source.type` is `tamara` */
	phone?: CheckoutComPhoneNumberInput;
	summary?: CheckoutComCustomerSummaryInput;
};

/** Summary of the customer's transaction history. Used for risk assessment when `source.type` is `Tamara` */
export type CheckoutComCustomerSummaryInput = {
	/** The date the customer registered. */
	registration_date?: string;
	/** The date of the customer's first transaction. */
	first_transaction_date?: string;
	/** The date of the customer's last payment. */
	last_payment_date?: string;
	/** The total number of orders made by the customer. */
	total_order_count?: number;
	/** The amount of the customer's last payment. */
	last_payment_amount?: number;
	/** Specifies whether the customer is a premium customer. */
	is_premium_customer?: boolean;
	/** Specifies whether the customer is a returning customer. */
	is_returning_customer?: boolean;
	/** The customer's lifetime value. This is the total monetary amount that the customer has ordered, in their local currency, excluding the following: canceled orders; rejected payments; refunded payments. Tamara payments. The lifetime value is an indicator of how valuable the relationship with the… */
	lifetime_value?: number;
};

/** The Dana payment method's details and configuration. */
export type CheckoutComDanaInput = CheckoutComPaymentSetupPaymentMethodInput &
	Record<string, CheckoutComJsonValue>;

/** Details of the device from which the payment originated. */
export type CheckoutComDeviceDetailsInput = {
	/** The contents of the HTTP User-Agent request header. This field is required to process the device with the risk engine. */
	user_agent?: string;
	network?: CheckoutComNetworkInput;
	provider?: CheckoutComDeviceProviderInput;
	/** The UTC date and time the payment was performed as reported by the device. Format – ISO 8601 code This field is required to process the device with the risk engine. */
	timestamp?: string;
	/** The time difference between UTC time and the local time reported by the browser, in minutes. This field is required to process the device with the risk engine. */
	timezone?: string;
	/** Specifies if the device is running in a virtual machine. */
	virtual_machine?: boolean;
	/** Specifies if the browser is in incognito mode. */
	incognito?: boolean;
	/** Specifies if the device is jailbroken. */
	jailbroken?: boolean;
	/** Specifies if the device is rooted. */
	rooted?: boolean;
	/** Specifies if the browser has the ability to execute Java, as reported by the browser's `navigator.javaEnabled` property. */
	java_enabled?: boolean;
	/** Specifies if the browser has the ability to execute Javascript, as reported by the browser's `navigator.javascriptEnabled` property. Only required for 3D Secure authentications processed with 3DS 2.2. If the payment is processed with an older 3DS version, this field is ignored. */
	javascript_enabled?: boolean;
	/** The browser language, as reported by the browser's `navigator.language` property. Format – IETF BCP47 language tag */
	language?: string;
	/** The bit depth of the color palette for displaying images in bits per pixel, as reported by the browser's `screen.colorDepth` property. */
	color_depth?: string;
	/** The total height of the device screen in pixels, as reported by the browser's `screen.height` property. */
	screen_height?: string;
	/** The total width of the device screen in pixels, as reported by the browser's `screen.width` property. */
	screen_width?: string;
	/** The raw `Sec-CH-UA` header value. This field improves Google Single-Page Application (SPA) support, as it provides more accurate information about the customer's browser. */
	user_agent_client_hint?: string;
	/** Indicates whether the Payments API is enabled for all parent frames. */
	iframe_payment_allowed?: boolean;
	/** The exact content of the HTTP `Accept` headers as sent to the 3DS Requestor from the cardholder’s browser. */
	accept_header?: string;
};

/** Details of the device ID provider. */
export type CheckoutComDeviceProviderInput = {
	/** The unique identifier for the device. */
	id?: string;
	/** The name of the provider that generated the device identifier. */
	name?: string;
};

/** Configuration of Downtime retries. */
export type CheckoutComDowntimeRetryRequestInput = {
	/** Indicates if Checkout.com retries the payment when it's declined due to issuer or acquirer downtime. */
	enabled: boolean;
};

/** Configuration of Dunning retries. */
export type CheckoutComDunningRetryRequestInput = {
	/** Indicates if Checkout.com retries the payment when it's declined with a supported decline code. */
	enabled: boolean;
	/** The maximum number of authorization retry attempts, excluding the initial authorization. */
	max_attempts?: number;
	/** The maximum number of days between the initial request and the final retry attempt. */
	end_after_days?: number;
};

/** The request headers to include in the forward request. */
export type CheckoutComForwardBodyHeadersRequestInput = {
	/** The encrypted headers to include in the forward request, as a JSON object with string values encrypted with JSON Web Encryption (JWE). */
	encrypted?: string;
	/** The raw headers to include in the forward request. You can use the `{{metadata.KEY}}` placeholder in header values to insert a value from the `metadata` stored with the token or payment instrument. Metadata values inserted into headers may be stored unmasked in the forward request log returned… */
	raw: Record<string, string>;
};

/** The details of the request to forward. */
export type CheckoutComForwardDestinationRequestInput = {
	/** The URL to forward the request to. */
	url: string;
	/** The HTTP method to use for the forward request. */
	method:
		| 'GET'
		| 'HEAD'
		| 'POST'
		| 'PUT'
		| 'DELETE'
		| 'OPTIONS'
		| 'TRACE'
		| 'PATCH';
	/** The HTTP headers to include in the forward request. */
	headers: CheckoutComForwardBodyHeadersRequestInput;
	/** The HTTP message body to include in the forward request. If you provide `source.id` or `source.token`, you can specify placeholder values in the body. The request will be enriched with the respective payment details from the token or payment instrument you specified. For example,… */
	body: string;
	signature?: CheckoutComForwardRequestSignatureInput;
	/** The variables used in the forward request body. You can provide placeholder values in `destination_request.variables.value`. The request will be enriched with the payment credentials from the token or payment instrument you specified. For example, `{{card_number}}`. To reference variables, use… */
	variables?: Array<{
		/** The variable name. */
		name?: string;
		/** The variable value. */
		value?: string;
	}>;
	/** The query parameters used in the forward request. These values are added to the destination URL as query parameters. */
	query?: Array<{
		/** The query parameter name. */
		name?: string;
		/** The query parameter value. */
		value?: string;
	}>;
};

/** The payment instrument to enrich the forward request with. */
export type CheckoutComForwardRequestIdSourceInput = {
	/** The payment source type. */
	type: string;
	/** The unique identifier of the payment instrument. */
	id: string;
	/** The unique token for the card's security code. Checkout.com does not store a card's Card Verification Value (CVV) with its associated payment instrument. To pass a CVV with your forward request, use the Frames SDK for Android or iOS to collect and tokenize the CVV and pass the value in this… */
	cvv_token?: string;
	/** The unique token for the first 2 digits of the card's Personal Identification Number (PIN). Checkout.com does not store a card's PIN with its associated payment instrument. In specific regions, card holders must enter the first two digits of their 4-digit card PIN to confirm card ownership. To… */
	pin_token?: string;
};

/** Specifies if and how a network token should be used in the forward request. */
export type CheckoutComForwardRequestNetworkTokenInput = {
	/** Specifies whether to use a network token. */
	enabled?: boolean;
	/** Specifies whether to generate a cryptogram. For example, for customer-initiated transactions (CITs). If you set `network_token.enabled` to `true`, you must provide this field. */
	request_cryptogram?: boolean;
};

/** Optional configuration to add a signature to the forwarded HTTP request. */
export type CheckoutComForwardRequestSignatureInput =
	| CheckoutComForwardRequestSignatureDLocalInput
	| CheckoutComForwardRequestSignatureMastercardInput
	| CheckoutComForwardRequestSignatureVisaInput;

export type CheckoutComForwardRequestSignatureDLocalInput = {
	/** The identifier of the supported signature generation method or a specific third-party service. */
	type: string;
	/** The parameters required to generate an HMAC signature for the dLocal API. See their [documentation](https://docs.dlocal.com/reference/payins-security) for details. This method requires you to provide the `X-Login` header value in the destination request headers. When used, the Forward API… */
	dlocal_parameters: {
		/** The secret key used to generate the request signature. This is part of the dLocal API credentials. */
		secret_key: string;
	};
};

export type CheckoutComForwardRequestSignatureMastercardInput = {
	/** The identifier of the supported signature generation method or a specific third-party service. */
	type: string;
	/** The parameters required to generate an OAuth 1.0a authentication and request signature header for the Mastercard APIs. For more information, see [Mastercard documentation](https://developer.mastercard.com/platform/documentation/authentication/using-oauth-1a-to-access-mastercard-apis/). When… */
	mastercard_parameters: {
		/** An identifier of the client application. Part of the Mastercard APIs credentials. */
		consumer_key: string;
		/** A 2048-bit private RSA key used to generate request signatures and confirming ownership of the consumer key. Part of the Mastercard APIs credentials. */
		signing_key: string;
	};
};

export type CheckoutComForwardRequestSignatureVisaInput = {
	/** The identifier of the supported signature generation method or a specific third-party service. */
	type: string;
	/** The parameters required to generate an HMAC-based request signature for the Visa APIs. For more information, see [Visa documentation](https://developer.visa.com/pages/working-with-visa-apis/x-pay-token). This method requires you to provide the `apikey` query parameter value in the destination… */
	visa_parameters: {
		/** The secret key used to generate the request signature; part of the Visa API credentials. */
		shared_secret: string;
		/** Some Visa APIs require a prefix to be removed from the resource path used to calculate the signature. By default, only the leading slash is removed. For more information, see [Visa documentation](https://developer.visa.com/pages/working-with-visa-apis/x-pay-token). */
		remove_resource_path_prefix?: string;
	};
};

/** The payment source to enrich the forward request with. You can provide placeholder values in `destination_request.body`. The request will be enriched with the respective payment credentials from the token or payment instrument you specified. For example, `{{card_number}}`. */
export type CheckoutComForwardRequestSourceInput =
	| CheckoutComForwardRequestIdSourceInput
	| CheckoutComForwardRequestTokenSourceInput;

/** The token to enrich the forward request with. */
export type CheckoutComForwardRequestTokenSourceInput = {
	/** The payment source type. */
	type: string;
	/** The unique Checkout.com token. */
	token: string;
	/** Specifies whether to store the tokenized credentials as a payment instrument and return its identifier in the response. */
	store_for_future_use?: boolean;
};

/** The GCash payment method's details and configuration. */
export type CheckoutComGCashInput = CheckoutComPaymentSetupPaymentMethodInput &
	Record<string, CheckoutComJsonValue>;

/** The Google Pay payment method's details and configuration. */
export type CheckoutComGooglePayInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		token_data?: {
			/** The encryption and signing scheme used to create this message. If not set, the default is `ECv0`. */
			protocol_version?: string;
			/** The signature that verifies the message came from Google, created using `ECDSA`. */
			signature?: string;
			/** A serialized JSON string containing the `encryptedMessage`, `ephemeralPublicKey`, and `tag`. To simplify the signature verification process, this value is serialized. */
			signed_message?: string;
			/** The public key provided to the Google API in the `tokenizationSpecification.parameters.gatewayMerchantId` field. */
			tokenization_key?: string;
		};
		/** The Checkout.com Google Pay token. */
		token?: {
			/** The token identifier, prefixed by `tok_`. */
			id: string;
			/** The date and time the token expires, in ISO 8601 format. */
			expires_on?: string;
		};
		/** The network token to process the payment with. Cannot be combined with `token` or `token_data`. */
		network_token?: CheckoutComPaymentSetupNetworkTokenInput;
		/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. If set to `false`, a payment instrument will not be included in the payment response. */
		store_for_future_use?: boolean;
		/** The customer's phone number. */
		phone?: CheckoutComPaymentSetupPhoneInput;
		account_holder?: CheckoutComPaymentSetupAccountHolderInput;
		/** The preferred card scheme to process the payment. */
		preferred_scheme?: 'visa' | 'mastercard';
	};

/** The unique identifier for a Hosted Payments Page. */
export type CheckoutComHostedPaymentIdInput = string;

export type CheckoutComIPAddressInput = string;

/** The iDEAL payment method's details and configuration. */
export type CheckoutComIdealInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		/** Deprecated. Use the root `description` instead. A description of the products or services being paid for. Do not include HTML tags or special characters, as these are rejected by iDEAL. */
		description?: string;
	};

/** The details of a previous transaction */
export type CheckoutComInitialAuthenticationInput = {
	/** The Access Control Server (ACS) transaction ID for a previously authenticated transaction */
	acs_transaction_id?: string;
	authentication_method?:
		| 'frictionless_authentication'
		| 'challenge_occurred'
		| 'avs_verified'
		| 'other_issuer_methods';
	/** The timestamp of the previous authentication, in ISO 8601 format. */
	authentication_timestamp?: string;
	/** The data that documents and supports a specific authentication process */
	authentication_data?: string;
	/** The ID for a previous session, which is used for retrieve the initial transaction's properties */
	initial_session_id?: string;
};

/** A set of key-value pairs that you can attach to a card token or payment instrument to store your own references, such as a customer document number or partner reference. You can include a maximum of 20 key-value pairs. Each key must be between 1 and 100 characters long, and each value can be up… */
export type CheckoutComInstrumentMetadataInput = Record<string, string>;

/** The order's line items. */
export type CheckoutComItemsInput = Array<{
	/** The item type. For example, `physical` or `digital`. This field is used to provide item level metadata where applicable. If `source.type` is `sequra`, this field is required. */
	type?: 'digital' | 'discount' | 'physical';
	/** The digital item type. If `type` is set to `digital`, this field is required. */
	sub_type?: 'blockchain' | 'cbdc' | 'cryptocurrency' | 'nft' | 'stablecoin';
	/** The descriptive name of the line item. If `source.type` is `sequra`, this field is required. */
	name?: string;
	/** The number of line items. If `source.type` is `sequra`, this field is required. */
	quantity?: number;
	/** The unit price of the item the minor currency unit. Required if `source.type` is `sequra` */
	unit_price?: number;
	/** The item reference or product SKU (stock-keeping unit). For Visa and Mastercard's interchange reduction programs, this value has a maximum length of 12 characters. If `source.type` is `sequra`, this field is required. */
	reference?: string;
	/** A code identifying a Commodity for value-added tax (VAT) purposes. */
	commodity_code?: string;
	/** Unit of Measure code used for an item in transaction. */
	unit_of_measure?: string;
	/** The total cost of the line item, in minor currency units. Calculate this using the following formula: `total_amount` = (`quantity` * `unit_price`) - `discount_amount`. If `source.type` is `sequra`, this field is required. */
	total_amount?: number;
	/** The tax rate of the item line in minor units. The percentage value is represented with two implicit decimals. For example, 2000=20%. */
	tax_rate?: number;
	/** Contains the total amount of sales tax or value-added tax (VAT) on the total purchase amount. Tax should be included in the total purchase. */
	tax_amount?: number;
	/** Indicates whether the products or services are tax-exempt. Set to `true` if: You are processing a card payment. The `tax_amount` field is `0` due to a tax-exempt product or service. */
	tax_exempt?: boolean;
	/** The discount applied to each invoice line item. */
	discount_amount?: number;
	/** Unified product No. defined by WeChat Pay */
	wxpay_goods_id?: string;
	/** Link to the line item's product page */
	url?: string;
	/** Link to the line item's product page */
	image_url?: string;
	/** Maximum date for the service to be rendered or ended. If `source.type` is `sequra` and `item.type` is `digital`, this field is required. */
	service_ends_on?: string;
	/** The country where the purchase was made. Format – ISO alpha-2 country code */
	purchase_country?: string;
	/** The foreign retailer amount the merchant applied to the transaction, in the [minor currency unit](https://www.checkout.com/docs/payments/accept-payments/format-the-amount-value). */
	foreign_retailer_amount?: number;
}>;

/** The KakaoPay payment method's details and configuration. */
export type CheckoutComKakaoPayInput =
	CheckoutComPaymentSetupPaymentMethodInput &
		Record<string, CheckoutComJsonValue>;

/** The Klarna payment method's details and configuration. */
export type CheckoutComKlarnaInput = CheckoutComPaymentSetupPaymentMethodInput &
	CheckoutComPaymentMethodInitializationInput & {
		/** Specifies whether to return the customer's bank account details after the Klarna payment is confirmed. This enables you to run your own risk checks before you capture the payment. If you set this to `true`, you must set `settings.capture` to `false`. */
		await_risk_check?: boolean;
	};

/** An optional description that is displayed on the customer's statement identifying a purchase, in the specified local character set. This does not override the value supplied in `BillingDescriptor`. */
export type CheckoutComLocalBillingDescriptorInput = {
	/** A dynamic description of the card payment. Other payment methods will not display this description. The character set specified will determine the maximum length of the field. For `katakana`, the maximum length is 23 characters, equivalent to 23 katakana characters. For `kanji`, the maximum… */
	name: string;
	character_set: CheckoutComLocalCharacterSetsInput & CheckoutComJsonValue;
};

export type CheckoutComLocalCharacterSetsInput = 'kanji' | 'katakana';

/** The information about how the 3DS Requestor authenticated the cardholder before or during the transaction */
export type CheckoutComMerchantAuthenticationInfoInput = {
	/** The mechanism used by the cardholder to authenticate with the 3DS Requestor */
	three_ds_req_auth_method?:
		| 'no_threeds_requestor_authentication_occurred'
		| 'three3ds_requestor_own_credentials'
		| 'federated_id'
		| 'issuer_credentials'
		| 'third_party_authentication'
		| 'fido_authenticator'
		| 'fido_authenticator_fido_assurance_data_signed'
		| 'src_assurance_data';
	/** The UTC date and time the cardholder authenticated with the 3DS Requestor, in ISO 8601 format. */
	three_ds_req_auth_timestamp?: string;
	/** The data that documents and supports a specific authentication process */
	three_ds_req_auth_data?: string;
};

/** The Multibanco payment method's details and configuration. */
export type CheckoutComMultibancoInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		/** The account holder's name. */
		account_holder_name?: string;
	};

/** Details of the device network. Either ipv4 or ipv6 is required field. */
export type CheckoutComNetworkInput = {
	/** The device's IPV4 address. Not required if you provide the `ipv6` field. */
	ipv4?: string;
	/** The device's IPV6 address. Not required if you provide the `ipv4` field. */
	ipv6?: string;
	/** Specifies if the Tor network was used in the browser session. */
	tor?: boolean;
	/** Specifies if a virtual private network (VPN) was used in the browser session. */
	vpn?: boolean;
	/** Specifies if a proxy was used in the browser session. */
	proxy?: boolean;
};

/** A set of key-value pairs that you can attach to a payment instrument to store your own references, such as a customer document number or partner reference. You can include a maximum of 20 key-value pairs. Each key must be between 1 and 100 characters long, and each value can be up to 100… */
export type CheckoutComNullableInstrumentMetadataInput = Record<
	string,
	string
> | null;

/** A line item from the customer's order. */
export type CheckoutComOrderItemInput = {
	/** The descriptive name of the line item. */
	name?: string;
	/** The quantity of the line item. */
	quantity?: number;
	/** The unit price of the line item, in minor currency units. */
	unit_price?: number;
	/** The total cost of the line item, in minor currency units. Include any tax and discounts applied, using the formula: `value = (quantity x unit_price) - discount_amount`. */
	total_amount?: number;
	/** The line item reference or product stock keeping unit (SKU). */
	reference?: string;
	/** The discount applied to each invoice line item. */
	discount_amount?: number;
	/** Link to the line item's product page. */
	url?: string;
	/** Link to the item image to show in the order confirmation. */
	image_url?: string;
	/** The item type. For example, physical or digital. */
	type?: string;
	/** The category of the line item. For example, electronics or groceries. */
	category?: string;
};

/** The P24 (Przelewy24) payment method's details and configuration. */
export type CheckoutComP24Input = CheckoutComPaymentSetupPaymentMethodInput & {
	/** The account holder's details. */
	account_holder?: {
		/** The account holder's name. */
		name?: string;
		/** The account holder's email address. */
		email?: string;
	};
};

/** Required information to allow partial authorization */
export type CheckoutComPartialAuthorizationInput = {
	/** Specifies whether to allow partial authorizations. */
	enabled: boolean;
};

/** The platforms, plugins, or integrators to credit with the payment, in order of attribution. If there is no partner involved in the transaction, do not include this field in the request. Alternatively, you can provide an empty array. */
export type CheckoutComPartnersInput = Array<{
	/** The partner's unique 18-character identifier. */
	id: string;
	/** The partner platform's name. */
	platform_name?: string;
	/** The partner platform's version number. This refers to your underlying commerce platform. */
	platform_version?: string;
	/** The partner platform plugin's version number. This refers to the Checkout.com plugin for your underlying commerce platform. */
	plugin_version?: string;
}>;

/** The Pay by Bank (Open Banking) payment method's details and configuration. */
export type CheckoutComPayByBankInput =
	CheckoutComPaymentSetupPaymentMethodInput &
		CheckoutComPaymentMethodInitializationInput & {
			/** The identifier of the bank the customer has selected for the payment. */
			bank_id?: string;
			/** Filters the list of banks returned by the `select_bank` action to the specified search term. The search matches strictly against the bank's display name; searching for a bank identifier such as `ob-natwest` does not return any results. Searches are returned within the payment method to show… */
			search_query?: string;
		};

/** The PayPal payment method's details and configuration. */
export type CheckoutComPayPalInput = CheckoutComPaymentSetupPaymentMethodInput &
	CheckoutComPaymentMethodInitializationInput & {
		/** The user action for the PayPal widget. `pay_now` - After the customer clicks the PayPal button, the customer is redirected to a page to enter payment details and immediately directed to finalize the payment. `continue` - After the customer clicks the PayPal button, the customer is redirected to… */
		user_action?: 'pay_now' | 'continue';
		/** The brand name to display in the PayPal checkout experience. */
		brand_name?: string;
		/** Where to obtain the shipping information. `no_shipping` - Redacts the shipping address from the PayPal pages. `get_from_file` - Obtains the shipping address from the customer's PayPal account. `set_provided_address` - Uses the shipping address provided by the merchant. */
		shipping_preference?:
			| 'no_shipping'
			| 'get_from_file'
			| 'set_provided_address';
		/** The plan details for a recurring payment with PayPal. */
		billing_type?: string;
	};

export type CheckoutComPaymentAuthenticationRequestInput = {
	/** An ordered list of preferred authentication experiences to attempt for the payment request. */
	preferred_experiences?: Array<'google_spa' | '3ds'>;
};

/** An existing payment instrument. */
export type CheckoutComPaymentBankAccountDestinationInput = {
	/** The payout destination type. */
	type: string;
	/** The two-letter ISO country code of where the account is based. Note that not all countries are available, see our docs for details. */
	country: string;
	/** Internationally agreed standard for identifying bank accounts. Lengths vary per `destination_country`. See the glossary for details. */
	iban?: string;
	/** Number (which can contain letters) that identifies the local account. */
	account_number?: string;
	/** Code that identifies the bank. Also referred as Routing Number in the United States. */
	bank_code?: string;
	/** Code that identifies the bank branch. */
	branch_code?: string;
	/** The combination of bank code and/or branch code and account number. */
	bban?: string;
	/** 8 or 11 character code which identifies the bank or bank branch. */
	swift_bic?: string;
	/** The type of the bank account. Note: that some beneficiary banks do not accept payouts to savings accounts. */
	account_type: 'savings' | 'current' | 'cash';
	account_holder?: CheckoutComAccountHolderInput;
};

/** The customer details. Required if `source.type` is `StcPay` or `Tabby`. */
export type CheckoutComPaymentContextDetailsCustomerInput = {
	/** The customer's phone number. Required if `source.type` is `StcPay` or `Tabby`. */
	phone?: {
		/** The international country calling code. Required if `source.type` is `StcPay`. */
		country_code?: string;
		/** The phone number. Required if `source.type` is `StcPay` or `Tabby`. */
		number?: string;
		/** Indicates if the phone number has been verified. */
		phone_verified?: boolean;
	};
	/** The customer's email address. Required if `source.type` is `Tabby`. */
	email?: string;
	/** The customer's full name. Required if `source.type` is `Tabby`. */
	name?: string;
	/** Indicates if the email address has been verified. */
	email_verified?: boolean;
	/** Summary of the customer's transaction history. Used for risk assessment when `source.type` is `Tabby` */
	summary?: {
		/** The date the customer registered. */
		registration_date?: string;
		/** The date of the customer's first transaction. */
		first_transaction_date?: string;
		/** The date of the customer's last payment. */
		last_payment_date?: string;
		/** The total number of orders made by the customer. */
		total_order_count?: number;
		/** The amount of the customer's last payment. */
		last_payment_amount?: number;
	};
};

/** Payment Context's unique identifier. */
export type CheckoutComPaymentContextIdInput = string;

/** The order's line items. Required for Klarna payments. */
export type CheckoutComPaymentContextItemsInput = Array<{
	/** The item type. For example, `physical`, `digital`. */
	type?: string;
	/** The descriptive name of the line item. */
	name?: string;
	/** The number of line items. */
	quantity?: number;
	/** The unit price of the item in minor currency unit. */
	unit_price?: number;
	/** The item reference or product SKU (stock-keeping unit). */
	reference?: string;
	/** The total cost of the line item (including any tax and discount amount) in minor currency unit. Value = (quantity x unit_price) - discount_amount. */
	total_amount?: number;
	/** The tax rate of the item line in minor units. The percentage value is represented with two implicit decimals. For example, 2000=20%. */
	tax_rate?: number;
	/** The total amount of sales tax or value-added tax (VAT) on the total purchase amount. Tax should be included in the total purchase. */
	tax_amount?: number;
	/** The discount applied to each invoice line item. */
	discount_amount?: number;
	/** Link to the line item's product page. */
	url?: string;
	/** Link to the line item's product page. */
	image_url?: string;
}>;

/** Klarna Source */
export type CheckoutComPaymentContextKlarnaSourceInput = {
	/** The source type of the payment context request. */
	type: string;
	account_holder: {
		billing_address: {
			/** The billing country or purchase country of the customer. The two-letter ISO country code of the address */
			country: string;
		};
	};
};

/** PayPal Source */
export type CheckoutComPaymentContextPayPalSourceInput = {
	/** The source type of the payment context request. */
	type: string;
};

export type CheckoutComPaymentContextPaymentRequestInput = {
	/** Payment Context's unique identifier. */
	payment_context_id: CheckoutComPaymentContextIdInput;
	/** The payment amount. The amount must be provided in the minor currency unit. */
	amount?: number;
	/** A reference you can later use to identify this payment, such as an order number. Can only be alphanumeric and must be unique for Benefit. For Amex, the string limit is 30 characters. */
	reference?: string;
	/** A description of the payment. */
	description?: string;
	/** The processing channel to be used for the payment context. Required if this was not set in the request for the OAuth token. */
	processing_channel_id?: string;
	/** Use the processing object to influence or override the data during the payment processing. */
	processing?: {
		/** The identification number of the invoice. */
		invoice_id?: string;
		/** The total freight or shipping and handling charges for the transaction. */
		shipping_amount?: number;
		/** The discount amount. */
		discount_amount?: number;
		/** The total tax amount for the transaction, in [minor currency units](https://www.checkout.com/docs/payments/accept-payments/calculating-the-amount). */
		tax_amount?: number;
		/** One time password sent to customer by SMS. Required if `source.type` is `StcPay`. */
		otp_value?: string;
		airline_data?: CheckoutComAirlineDataInput;
		accommodation_data?: CheckoutComAccommodationDataInput;
	};
	shipping?: CheckoutComShippingInput;
	segment?: CheckoutComSegmentInput;
};

/** Use the processing object to influence or override the data sent during card processing. */
export type CheckoutComPaymentContextProcessingInput = {
	/** The plan details for a recurring payment with PayPal. This is required when `payment_type: "recurring"`. */
	plan?: {
		/** Type of payment plan. */
		type:
			| 'MERCHANT_INITIATED_BILLING'
			| 'MERCHANT_INITIATED_BILLING_SINGLE_AGREEMENT'
			| 'CHANNEL_INITIATED_BILLING'
			| 'CHANNEL_INITIATED_BILLING_SINGLE_AGREEMENT'
			| 'RECURRING_PAYMENTS'
			| 'PRE_APPROVED_PAYMENTS';
		skip_shipping_address: boolean;
		immutable_shipping_address: boolean;
	};
	/** The discount amount the merchant applied to the transaction. */
	discount_amount?: number;
	/** The total freight or shipping and handling charges for the transaction. */
	shipping_amount?: number;
	/** The total tax amount for the transaction, in [minor currency units](https://www.checkout.com/docs/payments/accept-payments/calculating-the-amount). */
	tax_amount?: number;
	/** Invoice ID number. */
	invoice_id?: string;
	/** The label that overrides the business name in the PayPal account on the PayPal pages. */
	brand_name?: string;
	/** The language and region of the customer in ISO 639-2 language code; value consists of language-country. */
	locale?: string;
	/** Shipping preference. */
	shipping_preference?:
		| 'no_shipping'
		| 'set_provided_address'
		| 'get_from_file';
	/** Property required by PayPal to have an appropriate payment flow. */
	user_action?: 'pay_now' | 'continue';
	/** An array of key-and-value pairs with merchant-specific data for the transaction. */
	partner_customer_risk_data?: {
		/** The key for the pair. */
		key?: string;
		/** The value for the pair. */
		value?: string;
	};
	/** Promo codes - An array that can be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. */
	custom_payment_method_ids?: Array<string>;
	airline_data?: CheckoutComAirlineDataInput;
	accommodation_data?: CheckoutComAccommodationDataInput;
};

/** The source of the payment. */
export type CheckoutComPaymentContextSourceInput =
	| CheckoutComPaymentContextKlarnaSourceInput
	| CheckoutComPaymentContextPayPalSourceInput
	| CheckoutComPaymentContextStcPaySourceInput
	| CheckoutComPaymentContextTabbySourceInput;

/** StcPay Source */
export type CheckoutComPaymentContextStcPaySourceInput = {
	/** The source type of the payment context request. */
	type: string;
};

/** PayPal Source */
export type CheckoutComPaymentContextTabbySourceInput = {
	/** The source type of the payment context request. */
	type: string;
};

/** Details about the instruction for payouts to bank accounts. */
export type CheckoutComPaymentInstructionInput = {
	/** An option to restrict the payment scheme type, when not available payouts will fail. */
	scheme?: 'local' | 'instant';
	remittance?: {
		/** A merchant-provided reference for the remittance payment. This value is used for payment reconciliation and is reviewed by our banking partner. */
		reference?: string;
	};
};

/** Summary of the customer's transaction history. Used for risk assessment when `source.type` is `Tamara` */
export type CheckoutComPaymentInterfacesCustomerSummaryInput = {
	/** The date the customer registered. */
	registration_date?: string;
	/** The date of the customer's first transaction. */
	first_transaction_date?: string;
	/** The date of the customer's last payment. */
	last_payment_date?: string;
	/** The total number of orders made by the customer. */
	total_order_count?: number;
	/** The amount of the customer's last payment. */
	last_payment_amount?: number;
	/** Specifies whether the customer is a premium customer. */
	is_premium_customer?: boolean;
	/** Specifies whether the customer is a returning customer. */
	is_returning_customer?: boolean;
	/** The customer's lifetime value. This is the total monetary amount that the customer has ordered, in their local currency, excluding the following: canceled orders; rejected payments; refunded payments. Tamara payments. The lifetime value is an indicator of how valuable the relationship with the… */
	lifetime_value?: number;
};

/** Specifies the preferred type of Primary Account Number (PAN) for the payment: DPAN: Uses the Checkout.com Network Token. FPAN: Uses the full card number. Note: This only works when `source.type` is any of: `cards`; `instruments`; `tokens`. */
export type CheckoutComPaymentInterfacesPanPreferenceInput = 'fpan' | 'dpan';

export type CheckoutComPaymentInterfacesPaymentMethodEnumInput =
	| 'alipay_cn'
	| 'alipay_hk'
	| 'alma'
	| 'applepay'
	| 'bancontact'
	| 'benefit'
	| 'bizum'
	| 'blik'
	| 'card'
	| 'dana'
	| 'eps'
	| 'gcash'
	| 'googlepay'
	| 'ideal'
	| 'kakaopay'
	| 'klarna'
	| 'knet'
	| 'mbway'
	| 'mobilepay'
	| 'multibanco'
	| 'octopus'
	| 'p24'
	| 'paynow'
	| 'paypal'
	| 'plaid'
	| 'qpay'
	| 'sepa'
	| 'stcpay'
	| 'stored_card'
	| 'swish'
	| 'tabby'
	| 'tamara'
	| 'tng'
	| 'truemoney'
	| 'twint'
	| 'vipps'
	| 'wechatpay';

export type CheckoutComPaymentInterfacesPaymentMethodsInput =
	Array<CheckoutComPaymentInterfacesPaymentMethodEnumInput>;

/** A phone number */
export type CheckoutComPaymentInterfacesPhoneNumberInput = {
	/** The international country calling code. */
	country_code?: string;
	/** The phone number. */
	number?: string;
};

/** Use the processing object to influence or override the data sent during card processing */
export type CheckoutComPaymentInterfacesProcessingInput = {
	/** Indicates whether the payment is an [Account Funding Transaction](https://www.checkout.com/docs/payments/manage-payments/account-funding-transactions) */
	aft?: boolean;
	/** The discount amount applied to the transaction by the merchant. */
	discount_amount?: number;
	/** The total freight or shipping and handling charges for the transaction. */
	shipping_amount?: number;
	/** The customer's value-added tax registration number. */
	tax_amount?: number;
	/** Invoice ID number. */
	invoice_id?: string;
	/** The label that overrides the business name in the PayPal account on the PayPal pages. */
	brand_name?: string;
	/** The language and region of the customer in ISO 639-2 language code; value consists of language-country. */
	locale?: string;
	/** An array of key-and-value pairs with merchant-specific data for the transaction. */
	partner_customer_risk_data?: {
		/** The key for the pair. */
		key?: string;
		/** The value for the pair. */
		value?: string;
	};
	/** Promo codes - An array that can be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. */
	custom_payment_method_ids?: Array<string>;
	airline_data?: CheckoutComPaymentInterfacesProcessingAirlineDataInput;
	accommodation_data?: CheckoutComPaymentInterfacesProcessingAccommodationDataInput;
	/** The number provided by the cardholder. Purchase order or invoice number may be used. */
	order_id?: string;
	/** Surcharge amount applied to the transaction in minor units by the merchant. */
	surcharge_amount?: number;
	/** The total charges for any import/export duty included in the transaction. */
	duty_amount?: number;
	/** The tax amount of the freight or shipping and handling charges for the transaction. */
	shipping_tax_amount?: number;
	/** The unique identifier for Visa-registered ramp providers. Must only contain alphanumeric characters. If you're a Visa-registered ramp provider operating with affiliates, this field is required. */
	affiliate_id?: string;
	/** The affiliate URL. If you're a Visa-registered ramp provider operating with affiliates, this field is required. */
	affiliate_url?: string;
	/** The purchase country of the customer. ISO 3166 alpha-2 purchase country. */
	purchase_country?: string;
	/** Indicates the reason for a merchant-initiated payment request. */
	merchant_initiated_reason?:
		| 'Delayed_charge'
		| 'Resubmission'
		| 'No_show'
		| 'Reauthorization';
	/** Unique number of the campaign this payment will be running in. Only required for Afterpay campaign invoices. */
	campaign_id?: number;
	/** The payment for a merchant's order may be split, and the original order price indicates the transaction amount of the entire order. */
	original_order_amount?: number;
	/** Merchant receipt ID. */
	receipt_id?: string;
	/** A URL which you can use to notify the customer that the order has been created. */
	merchant_callback_url?: string;
	/** Beta The line of business that the payment is associated with. */
	line_of_business?: string;
	pan_preference?: CheckoutComPaymentInterfacesPanPreferenceInput;
	provision_network_token?: CheckoutComPaymentInterfacesProvisionNetworkTokenInput;
	/** Transaction identifier used to track a payment request */
	reconciliation_id?: string;
	aggregator?: CheckoutComPaymentInterfacesProcessingAggregatorInput;
};

/** Contains information about the accommodation booked by the customer. */
export type CheckoutComPaymentInterfacesProcessingAccommodationDataInput =
	Array<{
		/** For lodging, contains the lodging name that appears on the storefront/customer receipts. For cruise, contains the ship name booked for the cruise. */
		name?: string;
		/** A unique identifier for the booking. */
		booking_reference?: string;
		/** For lodging, contains the actual or scheduled date the guest checked-in. For cruise, contains the cruise departure date also known as sail date. */
		check_in_date?: string;
		/** For lodging, contains the actual or scheduled date the guest checked-out. For cruise, contains the cruise return date also known as sail end date. */
		check_out_date?: string;
		/** The address details of the accommodation. */
		address?: {
			/** The first line of the address. */
			address_line1?: string;
			/** The postal code for the address. */
			zip?: string;
		};
		/** The state or province of the address country (ISO 3166-2 code of up to two alphanumeric characters). */
		state?: string;
		/** The ISO country code of the address. */
		country?: string;
		/** The address city. */
		city?: string;
		/** The total number of rooms booked for the accommodation. */
		number_of_rooms?: number;
		/** Contains information about the guests staying at the accommodation. */
		guests?: Array<{
			/** The first name of the guest. */
			first_name?: string;
			/** The last name of the guest. */
			last_name?: string;
			/** The date of birth of the guest. */
			date_of_birth?: string;
		}>;
		/** Contains information about the rooms booked by the customer. */
		room?: Array<{
			/** For lodging, contains the nightly rate for one room. For cruise, contains the total cost of the cruise. */
			rate?: string;
			/** For lodging, contains the number of nights charged at the rate provided in the rate field. For cruise, contains the length of the cruise in days. */
			number_of_nights_at_room_rate?: string;
		}>;
	}>;

/** Contains information about the payment aggregator. */
export type CheckoutComPaymentInterfacesProcessingAggregatorInput = {
	/** ID that you assigned to the sub-entity. */
	sub_merchant_id?: string;
	/** Visa identifier of the payment aggregator. */
	aggregator_id_visa?: string;
	/** Mastercard identifier of the payment aggregator. */
	aggregator_id_mc?: string;
};

/** Contains information about the airline ticket and flights booked by the customer. */
export type CheckoutComPaymentInterfacesProcessingAirlineDataInput = Array<{
	/** Contains information about the airline ticket. */
	ticket?: {
		/** The ticket's unique identifier. */
		number?: string;
		/** Date the airline ticket was issued. */
		issue_date?: string;
		/** Carrier code of the ticket issuer. */
		issuing_carrier_code?: string;
		/** C = Car rental reservation, A = Airline flight reservation, B = Both car rental and airline flight reservations included, N = Unknown. */
		travel_package_indicator?: string;
		/** The name of the travel agency. */
		travel_agency_name?: string;
		/** The unique identifier from IATA or ARC for the travel agency that issues the ticket. */
		travel_agency_code?: string;
	};
	/** Contains information about the passenger(s) on the flight. PayPal requires a single object. */
	passenger?:
		| Array<CheckoutComPaymentInterfacesProcessingAirlinePassengerDataInput>
		| CheckoutComPaymentInterfacesProcessingAirlinePassengerDataInput;
	/** Contains information about the flight leg(s) booked by the customer. */
	flight_leg_details?: Array<{
		/** The flight identifier. */
		flight_number?: string;
		/** The IATA 2-letter accounting code (PAX) that identifies the carrier. This field is required if the airline data includes leg details. */
		carrier_code?: string;
		/** A one-letter travel class identifier. The following are common: F = First class, J = Business class, Y = Economy class, W = Premium economy. */
		class_of_travelling?: string;
		/** The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details. */
		departure_airport?: string;
		/** The date of the scheduled take off. */
		departure_date?: string;
		/** The time of the scheduled take off. */
		departure_time?: string;
		/** The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details. */
		arrival_airport?: string;
		/** A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not. */
		stop_over_code?: string;
		/** The fare basis code, alphanumeric. */
		fare_basis_code?: string;
	}>;
}>;

/** Contains information about a passenger on the flight. */
export type CheckoutComPaymentInterfacesProcessingAirlinePassengerDataInput = {
	/** The passenger's first name. */
	first_name?: string;
	/** The passenger's last name. */
	last_name?: string;
	/** The passenger's date of birth. */
	date_of_birth?: string;
	/** Contains information about the passenger's address. */
	address?: {
		/** The two-letter ISO country code of the passenger's country residence. */
		country?: string;
	};
};

/** Use the processing object to influence or override the data sent during card processing */
export type CheckoutComPaymentInterfacesProcessingBaseInput = {
	pan_preference?: CheckoutComPaymentInterfacesPanPreferenceInput;
	provision_network_token?: CheckoutComPaymentInterfacesProvisionNetworkTokenInput;
};

/** Contains details about the products in the order. */
export type CheckoutComPaymentInterfacesProductsInput = Array<{
	/** The item reference or product stock keeping unit (SKU). */
	reference?: string;
	/** Link to the line item's product page. */
	url?: string;
	/** The descriptive name of the line item. */
	name: string;
	/** The number of line items. */
	quantity: number;
	/** The price per item in minor units, including tax but excluding discounts. The exact format depends on the currency. See Calculating the amount. */
	price: number;
}>;

/** Indicates whether to provision a network token for the payment. */
export type CheckoutComPaymentInterfacesProvisionNetworkTokenInput = boolean;

/** Information about the recipient of the payment's funds. Applies to Account Funding Transactions, and VISA or Mastercard domestic UK transactions processed by financial institutions. */
export type CheckoutComPaymentInterfacesRecipientInput = {
	/** The recipient's date of birth, in the format `YYYY-MM-DD`. */
	dob?: string;
	/** An identifier related to the primary recipient's account. For example, an IBAN, an internal account number, a phone number, or the first six and last four digits of the PAN. */
	account_number?: string;
	/** The recipient's address. */
	address?: CheckoutComAddressInput;
	/** The recipient's first name. */
	first_name?: string;
	/** The recipient's last name. */
	last_name?: string;
};

/** A reference you can use to identify the payment. For example, an order number. For Amex payments, this must be at most 30 characters. For Benefit payments, the reference must be a unique alphanumeric value. For iDEAL payments, the reference is required and must be an alphanumeric value with a… */
export type CheckoutComPaymentInterfacesReferenceInput = string;

/** The sender type. If set to `instrument`, the sender information (name and address) will be retrieved from the payment instrument. */
export type CheckoutComPaymentInterfacesSenderInput =
	| (CheckoutCom01PaymentInterfacesIndividualSenderInput & {
			type?: 'individual';
	  })
	| (CheckoutCom02PaymentInterfacesCorporateSenderInput & {
			type?: 'corporate';
	  })
	| (CheckoutCom03PaymentInterfacesInstrumentSenderInput & {
			type?: 'instrument';
	  });

/** Specifies whether you intend to store the cardholder's payment details. If you set this field to `enabled`, you must: have obtained consent from the cardholder to store their payment details; provide a customer ID or email address in the request. If the request's `payment_type` is set to one of… */
export type CheckoutComPaymentInterfacesStorePaymentDetailsInput =
	| 'disabled'
	| 'enabled';

/** The unique identifier for a Payment Link. */
export type CheckoutComPaymentLinkIdInput = string;

/** The list of error codes or indicators that highlight missing or invalid information. */
export type CheckoutComPaymentMethodFlagsInput = Array<string>;

export type CheckoutComPaymentMethodInitializationInput = {
	/** The initialization state of the payment method. When you create a Payment Setup, this defaults to `disabled`. */
	initialization?: 'disabled' | 'enabled';
};

/** The payment method status. */
export type CheckoutComPaymentMethodStatusInput =
	| 'unavailable'
	| 'action_required'
	| 'ready'
	| 'initialization_required'
	| 'invalid'
	| 'pending';

/** The details of a recurring subscription or installment `payment_plan`. */
export type CheckoutComPaymentPlanInput = {
	/** Indicates the minimum number of days between payments */
	days_between_payments?: number;
	/** Indicates the agreed total number of payments */
	total_number_of_payments?: number;
	/** The number of the current installment payment */
	current_payment_number?: number;
	/** The date after which no further payments will be performed in the format YYYYMMDD */
	expiry?: string;
	/** The name of the payment plan. Required when `source.type` is `blik`. For Blik merchant-initiated requests using an external `partner_agreement_id`, this value is used as the Blik Alias Label. */
	name?: string;
	/** The date on which the first payment will be taken, in `YYYYMMDD` format. Required when `source.type` is `blik` and the recurring agreement is created without an initial payment (`amount` set to `0`). */
	start_date?: string;
	/** The amount to charge for each payment in the plan, in the [minor currency unit](https://www.checkout.com/docs/resources/calculating-the-amount). Required when `source.type` is `blik`, `payment_plan.amount_variability` is `Fixed`, and the recurring agreement is created without an initial payment… */
	amount?: number;
};

/** Information about the recipient of the payment's funds. Relevant for [Account Funding Transactions](https://www.checkout.com/docs/payments/manage-payments/account-funding-transactions) and VISA or Mastercard [domestic UK transactions processed by financial… */
export type CheckoutComPaymentRecipientInput = {
	/** The recipient's date of birth (yyyy-mm-dd) */
	dob?: string;
	/** Any identifier like part of the PAN (first six digits and last four digits), an IBAN, an internal account number, or a phone number related to the primary recipient's account */
	account_number?: string;
	/** The recipient's address */
	address?: CheckoutComAddressInput;
	/** Replaced by `address.zip` The first part of the UK postcode (e.g., SW1A 1AA would be SW1A). */
	zip?: string;
	/** The recipient's first name */
	first_name?: string;
	/** The recipient's last name */
	last_name?: string;
};

export type CheckoutComPaymentRequestInput = {
	source?: CheckoutComPaymentRequestSourceInput;
	fallback_source?: CheckoutComPaymentRequestFallbackSourceInput;
	/** The payment amount. To perform a card verification, do not provide the amount or provide a value of `0`. The amount must be provided in the minor currency unit. */
	amount?: number;
	/** The three-letter ISO currency code */
	currency: string;
	/** The type of payment. This field is required for card payments in which the cardholder is not present. For example, mail orders, telephone orders, or merchant-initiated transactions (MITs) in a [recurring… */
	payment_type?:
		| 'Regular'
		| 'Recurring'
		| 'MOTO'
		| 'Installment'
		| 'PayLater'
		| 'Unscheduled';
	/** The details of a recurring subscription or installment */
	payment_plan?:
		| CheckoutComPlanRecurringInput
		| CheckoutComPlanInstallmentInput;
	/** Whether the payment is a merchant-initiated transaction (MIT). Must be set to `true` for all MITs. If you set this field to `true`, the value for `payment_type` must not be set to `Regular`. */
	merchant_initiated?: boolean;
	/** A reference you can use to identify the payment. For example, an order number. For Amex payments, the reference has a 30-character limit. For Benefit payments, the reference must be a unique alphanumeric value. For Blik payments, the reference has a 35-character limit. For Discover payments, the… */
	reference?: string;
	/** A description of the payment. */
	description?: string;
	/** The authorization type */
	authorization_type?: 'Final' | 'Estimated';
	partial_authorization?: CheckoutComPartialAuthorizationInput;
	/** Whether to capture the payment (if applicable) */
	capture?: boolean;
	/** A timestamp (ISO 8601 code) that determines when the payment should be captured. Providing this field will automatically set `capture` to true */
	capture_on?: CheckoutComTimestampInput;
	/** The date and time when the Multibanco payment expires in UTC. Format – ISO 8601 Example– `2025-01-31T10:20:30.456` */
	expire_on?: CheckoutComTimestampInput;
	customer?: CheckoutComCustomerRequestInput;
	billing_descriptor?: CheckoutComBillingDescriptorInput;
	shipping?: CheckoutComShippingInput;
	/** Information required for 3D Secure authentication payments. */
	'3ds'?:
		| CheckoutCom3dsRequestInput
		| CheckoutCom3dsRequestStandaloneInput
		| CheckoutCom3dsRequestThirdPartyInput;
	/** Provides information required to authenticate payments. */
	authentication?: CheckoutComPaymentAuthenticationRequestInput;
	/** The processing channel to be used for the payment */
	processing_channel_id?: string;
	/** An identifier that links the payment to an existing series of payments. You must only pass this field if the transaction is a merchant-initiated transaction (MIT) in a recurring payment series. To link the payment, pass one of the following as its value: a payment identifier (for example,… */
	previous_payment_id?: string;
	risk?: CheckoutComRiskRequestInput;
	/** For redirect payment methods, this overrides the default success redirect URL configured on your account */
	success_url?: string;
	/** For redirect payment methods, this overrides the default failure redirect URL configured on your account */
	failure_url?: string;
	/** Use the `risk.device.network.ipv4` or `risk.device.network.ipv6` field instead. The IP address used to make the payment. Used by Checkout.com's risk engine to check the customer's IP address – only accepts IPv4 and IPv6 addresses. Required if `source.type` is `sequra` */
	payment_ip?: CheckoutComIPAddressInput;
	sender?: CheckoutComPaymentRequestSenderInput;
	recipient?: CheckoutComPaymentRecipientInput;
	amount_allocations?: CheckoutComAmountAllocationsInput;
	processing?: CheckoutComPaymentRequestProcessingInput;
	items?: CheckoutComItemsInput;
	retry?: CheckoutComRetryRequestInput;
	subscription?: CheckoutComSubscriptionInput;
	/** Stores additional information about a transaction with custom fields and up to five user-defined fields, which you can use for reporting purposes. The object supports `string`, `number`, and `boolean` fields, but not arrays or objects. You can provide up to 20 metadata fields per API call, but… */
	metadata?: Record<string, CheckoutComJsonValue>;
	segment?: CheckoutComSegmentInput;
	partners?: CheckoutComPartnersInput;
	/** Details about the payment instruction. */
	instruction?: {
		purpose?: CheckoutComPurposeInput;
	};
	/** Controls processor attempts at the payment level. */
	routing?: {
		/** Specifies the processing rules for the payment. Each object in the array should be a unique expression of rules that determine the routing attempts to process the payment with. For example: ``` "attempts": [ { "scheme": "mastercard" }, { "scheme": "visa" } ] ``` */
		attempts?: Array<CheckoutComAttemptInput>;
	};
};

/** An ach payment source */
export type CheckoutComPaymentRequestAchSourceInput = {
	/** The type of Direct Debit account */
	account_type: 'savings' | 'checking' | 'cash';
	/** The source country */
	country: string;
	/** The account number of the Direct Debit account */
	account_number: string;
	/** The bank code of the Direct Debit account */
	bank_code: string;
	account_holder: CheckoutComAccountHolderAchInput & {
		/** Whether to perform an Account Name Inquiry (ANI) check, which verifies the account holder's name against the name registered to the bank account */
		account_name_inquiry?: boolean;
		/** Whether the payment proceeds when the Account Name Inquiry check returns a partial match. When `true`, the payment proceeds on a partial match; when `false`, the payment is declined on a partial match. */
		allow_partial_match?: boolean;
	};
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'ach';
};

/** Alipay CN Source */
export type CheckoutComPaymentRequestAlipayCnSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'alipay_cn';
};

/** Alipay HK Source */
export type CheckoutComPaymentRequestAlipayHkSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'alipay_hk';
};

/** Alipay Plus Source */
export type CheckoutComPaymentRequestAlipayPlusSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'alipay_plus';
};

/** Alma payment source */
export type CheckoutComPaymentRequestAlmaSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'alma';
	/** The billing address of the cardholder */
	billing_address?: CheckoutComAddressInput &
		Record<string, CheckoutComJsonValue>;
};

/** Bacs Direct Debit Source */
export type CheckoutComPaymentRequestBacsSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'bacs';
	/** The Bacs Direct Debit instrument ID. */
	id: string;
};

/** Bancontact Source */
export type CheckoutComPaymentRequestBancontactSourceInput = {
	/** The 2-letter ISO country code of the country in which the payment instrument is issued/operated. */
	payment_country: 'BE';
	/** The account holder. */
	account_holder_name: string;
	/** Payment billing descriptor. */
	billing_descriptor?: string;
	/** The 2-letter ISO language code that should be preferred when presenting payment pages to the consumer. */
	language?: 'fr' | 'nl' | 'de' | 'en';
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'bancontact';
};

/** Bizum Source */
export type CheckoutComPaymentRequestBizumSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'bizum';
};

/** Blik source. Use this to process Blik payments in Poland. When `source.type` is `blik`: `currency` must be `PLN`. `amount` must not exceed `5000000` (in the [minor currency unit](https://www.checkout.com/docs/resources/calculating-the-amount)). `reference` is limited to 35 characters. For… */
export type CheckoutComPaymentRequestBlikSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'blik';
	/** The Blik PAYID identifying an external partner agreement created with another PSP. Only used when processing merchant-initiated recurring payments (`merchant_initiated: true`) without a stored Checkout.com source. */
	partner_agreement_id?: string;
};

/** A card payment source */
export type CheckoutComPaymentRequestCardSourceInput = {
	/** The card number (without separators). You can encrypt this field by using the `Cko-Encryption-Key-Id` and `Cko-Encrypted-Properties` [headers](https://api-reference.checkout.com/tag/payments/POST/payments.headers.Cko-Encryption-Key-Id). */
	number: string;
	/** The expiry month of the card */
	expiry_month: number;
	/** 4-digit expiry year of the card */
	expiry_year: number;
	/** The name of the cardholder */
	name?: string;
	/** The card verification value/code. 3 digits, except for American Express (4 digits) */
	cvv?: string;
	/** Indicates whether this card is being submitted from your own stored card-on-file system, rather than being entered by the customer at the time of payment. Set to `true` when you provide card details that you already have on file for the customer. */
	stored?: boolean;
	/** This must be set to true if you intend to reuse the payment credentials in subsequent payments. Setting the field as false will mean that a payment instrument will not be included in the payment response. */
	store_for_future_use?: boolean;
	/** The billing address of the cardholder */
	billing_address?: CheckoutComAddressInput;
	/** The phone number of the cardholder */
	phone?: CheckoutComPhoneNumberInput;
	/** Information about the account holder of the card */
	account_holder?: {
		type: string;
	};
	/** Specifies whether to use the Real-Time Account Updater to update the card information. */
	allow_update?: boolean;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'card';
};

/** A customer source */
export type CheckoutComPaymentRequestCustomerSourceInput = {
	/** The customer's identifier. */
	id: string;
	/** The cardholder's billing address. */
	billing_address?: CheckoutComAddressInput;
	/** The cardholder's phone number. */
	phone?: CheckoutComPhoneNumberInput;
	/** Information about the account holder of the customer's default payment instrument */
	account_holder?: Record<string, CheckoutComJsonValue>;
	/** Specifies whether to use the Real-Time Account Updater to update the card information. */
	allow_update?: boolean;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'customer';
};

/** Dana Source */
export type CheckoutComPaymentRequestDanaSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'dana';
};

/** The destination of the payout. You can encrypt this field by using the `Cko-Encryption-Key-Id` and `Cko-Encrypted-Properties` [headers](https://api-reference.checkout.com/tag/payments/POST/payments.headers.Cko-Encryption-Key-Id). */
export type CheckoutComPaymentRequestDestinationInput =
	| CheckoutComPaymentRequestIdDestinationInput
	| CheckoutComPaymentBankAccountDestinationInput;

/** EPS Source */
export type CheckoutComPaymentRequestEpsSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'eps';
	/** Purpose of the payment as appearing on customer's bank statement. */
	purpose: string;
	account_holder?: CheckoutComAccountHolderEpsInput;
};

/** A card payment source. Only applicable if you set `source.type` to `network_token` in the request. */
export type CheckoutComPaymentRequestFallbackSourceInput = {
	/** The card number (without separators) */
	number: string;
	/** The expiry month of the card */
	expiry_month: number;
	/** 4-digit expiry year of the card */
	expiry_year: number;
	/** The name of the cardholder */
	name?: string;
	/** The card verification value/code. 3 digits, except for American Express (4 digits) */
	cvv?: string;
	/** Indicates whether this card is being submitted from your own stored card-on-file system, rather than being entered by the customer at the time of payment. Set to `true` when you provide card details that you already have on file for the customer. */
	stored?: boolean;
	/** This must be set to true if you intend to reuse the payment credentials in subsequent payments. Setting the field as false will mean that a payment instrument will not be included in the payment response. */
	store_for_future_use?: boolean;
	/** The billing address of the cardholder */
	billing_address?: CheckoutComAddressInput;
	/** The phone number of the cardholder */
	phone?: CheckoutComPhoneNumberInput;
	/** Information about the account holder of the card */
	account_holder?: Record<string, CheckoutComJsonValue>;
	/** Specifies whether to use the Real-Time Account Updater to update the card information. */
	allow_update?: boolean;
	/** The payment source type. */
	type: 'card';
};

/** Fawry Source */
export type CheckoutComPaymentRequestFawrySourceInput = {
	/** The payment description. */
	description: string;
	/** The customer's id within merchant's system. */
	customer_profile_id?: string;
	/** The customer's email address. */
	customer_email: string;
	/** The customer's mobile phone number. */
	customer_mobile: string;
	/** The date on which the payment expires. */
	expires_on?: string;
	/** List of Products */
	products: Array<{
		/** The id of the product. */
		product_id: string;
		/** The quantity of the product. */
		quantity: number;
		/** The price of the item. Expressed using Checkout.com's standard rules for calculating payment values. */
		price: number;
		/** The description of the product. */
		description: string;
	}>;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'fawry';
};

/** GCash Source */
export type CheckoutComPaymentRequestGcashSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'gcash';
};

/** An existing payment instrument. */
export type CheckoutComPaymentRequestIdDestinationInput = {
	/** The payout destination type. */
	type: string;
	/** The existing payment instrument's identifier. It is advisable that payment instruments are reused, see the documentation for more information. */
	id: string;
};

/** An existing payment source. Payment Method required for ACH payment */
export type CheckoutComPaymentRequestIdSourceInput = {
	/** The payment source identifier (e.g., a card source identifier) */
	id: string;
	/** The card verification value (CVV) or code, if the source is a card. The expected format varies: for American Express cards, this should be a 4-digit code; for other cards, this should be a 3-digit code; for Checkout.com CVV tokens, this should be an ID value with the prefix `tok_`. */
	cvv?: string;
	/** The payment method. Payment Method required for ACH payment */
	payment_method?: string;
	/** The cardholder's billing address. */
	billing_address?: CheckoutComAddressInput;
	/** The cardholder's phone number. */
	phone?: CheckoutComPhoneNumberInput;
	/** Information about the account holder of the payment instrument */
	account_holder?: Record<string, CheckoutComJsonValue>;
	/** Specifies whether to use the Real-Time Account Updater to update the card information. */
	allow_update?: boolean;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'id';
};

/** iDEAL Source */
export type CheckoutComPaymentRequestIdealSourceInput = {
	/** Description of the product(s) or services being paid for. This field must not contain characters that can lead to problems (for example those occurring in HTML editing codes). To prevent any possible errors most iDEAL systems will reject any description that contains HTML-tags and such other code. */
	description: string;
	/** This field enables the issuer's site to select the consumer's preferred language. For example, the language selected on the merchant's site – if the issuer's site supports it. Code list in accordance with ISO 639-1. (Dutch = 'nl', English = 'en'). If a non-supported or non-existing language is… */
	language?: string;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'ideal';
};

/** Kakaopay Source */
export type CheckoutComPaymentRequestKakaopaySourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'kakaopay';
};

/** KNet Source */
export type CheckoutComPaymentRequestKnetSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'knet';
	/** Required for KNet Gateway payments. This field enables the issuer's site to select the consumer's preferred language. For example, the language selected on the merchant's site – if the issuer's site supports it. Code list in accordance with ISO 639-1. (Arabic = 'ar', English = 'en'). Note that… */
	language?: 'ar' | 'en';
	/** User-defined field that can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed */
	user_defined_field1?: string;
	/** User-defined field that can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed */
	user_defined_field2?: string;
	/** User-defined field that can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed. Note that this field must be omitted when the `card_token` field is not… */
	user_defined_field3?: string;
	/** User-defined field that can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed. */
	user_defined_field4?: string;
	/** User-defined field that can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed. Note that this field must be omitted when the `ptlf` field is not empty.… */
	user_defined_field5?: string;
	/** This token allows re-use of card details for multiple payments. This 8-digit token should be generated by a merchant. When a subsequent payment is initialized with the same card token, a customer is presented with two options. The customer can choose to pay with KFast (doesn't need to enter card… */
	card_token?: string;
	/** This is an ID for merchant PTLF functionality tracking. Only alphanumeric characters are allowed. Note that `user_defined_field5` must be omitted when the `ptlf` field is not empty. This restriction exists because a PTLF value is passed to KNet Gateway as `user_defined_field5`. */
	ptlf?: string;
	/** The token type. This field is always `applepay` for KNet Apple Pay payments. */
	token_type?: 'applepay';
	/** The Apple Pay payment token. Required for Apple Pay payments. */
	token_data?: CheckoutComTokenDataInput;
	/** The payment data received in the Apple Pay payload. Required for Apple Pay payments. */
	payment_method_details?: {
		/** The payment type display name. */
		display_name?: string;
		/** The payment method type. */
		type?: string;
		/** The card network. */
		network?: string;
	};
};

/** MBWay payment request source */
export type CheckoutComPaymentRequestMBWaySourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'mbway';
};

/** MobilePay Request Source */
export type CheckoutComPaymentRequestMobilePaySourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'mobilepay';
};

/** Multibanco Source */
export type CheckoutComPaymentRequestMultibancoSourceInput = {
	/** The 2-letter ISO country code of the country in which the payment instrument is issued/operated. */
	payment_country: 'PT';
	/** The account holder. */
	account_holder_name: string;
	/** Payment billing descriptor. */
	billing_descriptor?: string;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'multibanco';
};

/** A network token payment source */
export type CheckoutComPaymentRequestNetworkTokenSourceInput = {
	/** The network token PAN */
	token: string;
	/** The expiry month of the token */
	expiry_month: number;
	/** The expiry year of the token */
	expiry_year: number;
	/** The type of token */
	token_type: 'vts' | 'mdes' | 'applepay' | 'googlepay' | 'samsungpay';
	/** The Base64 encoded cryptographic identifier (TAVV) used by card schemes to validate the token verification result. Optional if `previous_payment_id` is specified and `3ds.enabled` is false */
	cryptogram: string;
	/** The Electronic Commerce Indicator (ECI) security level associated with the token. Optional if `previous_payment_id` is specified and `3ds.enabled` is false */
	eci: string;
	/** Indicates whether this card is being submitted from your own stored card-on-file system, rather than being entered by the customer at the time of payment. Set to `true` when you provide card details that you already have on file for the customer. */
	stored?: boolean;
	/** This must be set to true if you intend to reuse the payment credentials in subsequent payments. Setting the field as false will mean that a payment instrument will not be included in the payment response. */
	store_for_future_use?: boolean;
	/** The customer's name */
	name?: string;
	/** The card verification value/code. 3 digits, except for American Express (4 digits) */
	cvv?: string;
	/** The customer's billing address */
	billing_address?: CheckoutComAddressInput;
	/** The customer's phone number */
	phone?: CheckoutComPhoneNumberInput;
	/** Information about the account holder of the card */
	account_holder?: Record<string, CheckoutComJsonValue>;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'network_token';
};

/** Octopus Pay Source */
export type CheckoutComPaymentRequestOctopusPaySourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'octopus';
};

/** P24 Source */
export type CheckoutComPaymentRequestP24SourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'p24';
	/** The 2-letter ISO country code of the country in which the payment instrument is issued/operated. */
	payment_country: 'PL';
	/** The account holder. */
	account_holder_name: string;
	/** RFC-compliant email address of the account holder. */
	account_holder_email: string;
	/** Payment billing descriptor. */
	billing_descriptor?: string;
};

/** PayNow Request Source */
export type CheckoutComPaymentRequestPayNowSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'paynow';
};

/** A Plaid source. */
export type CheckoutComPaymentRequestPlaidSourceInput = {
	/** The `processor_token` returned from Plaid’s `/processor/token/create` endpoint. In the sandbox environment, this token will have the format `processor-sandbox-xxx`. */
	token: string;
	/** The account holder details. */
	account_holder: CheckoutComAccountHolderInput;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'plaid';
};

/** Use the processing object to influence or override the data sent during card processing */
export type CheckoutComPaymentRequestProcessingInput = {
	/** The number provided by the cardholder. Purchase order or invoice number may be used. */
	order_id?: string;
	/** The total amount of sales tax on the total purchase amount. */
	tax_amount?: number;
	/** Surcharge amount applied to the transaction in minor units by the merchant. */
	surcharge_amount?: number;
	/** The discount amount applied to the transaction by the merchant. */
	discount_amount?: number;
	/** The total charges for any import/export duty included in the transaction. */
	duty_amount?: number;
	/** The total freight or shipping and handling charges for the transaction. */
	shipping_amount?: number;
	/** The tax amount of the freight or shipping and handling charges for the transaction. */
	shipping_tax_amount?: number;
	/** Indicates if the payment is an [Account Funding Transaction](https://www.checkout.com/docs/payments/manage-payments/account-funding-transactions) */
	aft?: boolean;
	/** The preferred scheme for co-badged and PINless debit card payment processing. If performing 3DS via a third party, set this value to the scheme that processed 3DS. */
	preferred_scheme?:
		| 'mastercard'
		| 'visa'
		| 'cartes_bancaires'
		| 'accel'
		| 'discover'
		| 'eftpos'
		| 'maestro'
		| 'nyce'
		| 'pulse'
		| 'star';
	/** Indicates the reason for a merchant-initiated payment request. */
	merchant_initiated_reason?:
		| 'Delayed_charge'
		| 'Resubmission'
		| 'No_show'
		| 'Reauthorization';
	/** Unique number of the campaign this payment will be running in. Only required for Afterpay campaign invoices. */
	campaign_id?: number;
	/** Product type of the payment. Used when `source.type` is `wechatpay` - required. Enum: `QR Code` `In-App` `Official Account` `Mini Program` `tamara` - optional. You can omit this if you've chosen the default pay installment option or want the payment provider to show all the available Tamara… */
	product_type?: string;
	/** Value obtained from WeChat Web Authorization API before initiating Official Account or Mini Program payments. Required if `source.type` is `wechatpay` and `processing.product_type` is `Official Account` or `Mini Program`. */
	open_id?: string;
	/** The payment for a merchant's order may be split, and the original order price indicates the transaction amount of the entire order. */
	original_order_amount?: number;
	/** Merchant receipt ID. */
	receipt_id?: string;
	/** The client-side terminal type, if it is a website that is opened via a PC browser or a mobile browser or mobile application. */
	terminal_type?: 'APP' | 'WAP' | 'WEB';
	/** This field is required when `terminalType` is not `WEB`. */
	os_type?: 'ANDROID' | 'IOS';
	/** Invoice ID number. */
	invoice_id?: string;
	/** The language and region of the customer in ISO 639-2 language code; value consists of language-country. */
	locale?: string;
	airline_data?: CheckoutComAirlineDataInput;
	accommodation_data?: CheckoutComAccommodationDataInput;
	/** A URL which you can use to notify the customer that the order has been created. */
	merchant_callback_url?: string;
	/** Beta The line of business that the payment is associated with. */
	line_of_business?: string;
	/** Specifies the preferred type of Primary Account Number (PAN) for the payment. Note: This only works for source.type cards, instruments and tokens. DPAN: Indicates a preference for using the Checkout.com Network Token. FPAN: Indicates a preference for using the full card number. */
	pan_preference?: 'fpan' | 'dpan';
	/** Specifies which ACH service to use for the payment, if you set `source.type` to `ach`. */
	service_type?: 'same_day' | 'standard';
	/** The customer's 6-digit Blik code. Required when `source.type` is `blik` and `merchant_initiated` is `false` (For example, for `Regular` payments and the initial payment of a `Recurring` agreement). */
	partner_code?: string;
	/** Indicates whether to provision a network token for the payment. */
	provision_network_token?: boolean;
	/** Specifies whether to process the payment as a credit or debit transaction, if a combo card is used. This field is required for domestic payments in Brazil performed using a Brazilian card. */
	card_type?: 'credit' | 'debit';
	/** The unique identifier for Visa-registered ramp providers. Must only contain alphanumeric characters. If you're a Visa-registered ramp provider operating with affiliates, this field is required. */
	affiliate_id?: string;
	/** The affiliate URL. If you're a Visa-registered ramp provider operating with affiliates, this field is required. */
	affiliate_url?: string;
	/** The two-letter ISO country code of the purchase country. If you're a Visa-registered ramp provider operating with affiliates, this field is required. */
	purchase_country?: string;
	/** The foreign retailer amount the merchant applied to the transaction, in the [minor currency unit](https://www.checkout.com/docs/payments/accept-payments/format-the-amount-value). */
	foreign_retailer_amount?: number;
	/** The transaction identifier to track a payment request. */
	reconciliation_id?: string;
	aggregator?: CheckoutComAggregatorInput;
	/** The scheme transaction link identifier. */
	scheme_transaction_link_id?: string;
};

/** QPay Source */
export type CheckoutComPaymentRequestQPaySourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'qpay';
	/** A numeric value greater than zero that represents the quantity of a purchased item. The value is used for display purposes only and does not affect the total amount of the payment. The minimum allowed value is 1. */
	quantity?: number;
	/** Alphanumeric string containing a description of the payment order. Note: The maximum allowed length of this property is 255 characters after UTF-8 URL encoding. */
	description: string;
	/** Alphabetic value representing the language of the interface displayed to customer at merchant site, and used as language for the payment description parameter. PG will use this value to display the interface supporting selected language to the customer during the payment process. Supported… */
	language?: string;
	/** Alphanumeric value representing the national ID of the customer performing the transaction. The maximum allowed length of this property is 32. */
	national_id?: string;
};

/** SEPA DD Source */
export type CheckoutComPaymentRequestSEPAV4SourceInput = {
	/** The account's country, as an ISO 3166-1 alpha-2 code. */
	country: string;
	/** The account holder's IBAN. */
	account_number: string;
	/** The account holder's account currency. */
	currency: string;
	/** The ID of the mandate. */
	mandate_id?: string;
	/** The type of mandate. */
	mandate_type?: 'Core' | 'B2B';
	/** The date the mandate was signed, in the format yyyy-MM-dd */
	date_of_signature?: string;
	/** The account holder's personal information. */
	account_holder: {
		/** The account holder's first name. */
		first_name?: string;
		/** The account holder's last name. */
		last_name?: string;
		/** The account holder's company name. */
		company_name?: string;
		/** The type of account holder */
		type?: 'Individual' | 'Corporate';
		/** The account holder's billing address. */
		billing_address: {
			/** The account holder's street name. */
			address_line1: string;
			/** The account holder's street number. */
			address_line2: string;
			/** The account holder's city. */
			city: string;
			/** The account holder's zip code. */
			zip: string;
			/** The account holder's country, as an ISO 3166-1 alpha-2 code. */
			country: string;
		};
	};
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'sepa';
};

/** Information about the sender of the payment's funds */
export type CheckoutComPaymentRequestSenderInput =
	| CheckoutCom01PaymentRequestIndividualSenderInput
	| CheckoutCom02PaymentRequestCorporateSenderInput
	| CheckoutCom03PaymentRequestInstrumentSenderInput;

/** A seQura payment source */
export type CheckoutComPaymentRequestSequraSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'sequra';
	/** The billing address of the cardholder */
	billing_address: CheckoutComAddressInput;
};

/** The source of the payment. You can encrypt this field by using the `Cko-Encryption-Key-Id` and `Cko-Encrypted-Properties` [headers](https://api-reference.checkout.com/tag/payments/POST/payments.headers.Cko-Encryption-Key-Id). */
export type CheckoutComPaymentRequestSourceInput =
	| CheckoutComPaymentRequestCardSourceInput
	| CheckoutComPaymentRequestWeChatPaySourceInput
	| CheckoutComPaymentRequestVippsSourceInput
	| CheckoutComPaymentRequestTwintSourceInput
	| CheckoutComPaymentRequestTamaraSourceInput
	| CheckoutComPaymentRequestStcPaySourceInput
	| CheckoutComPaymentRequestSEPAV4SourceInput
	| CheckoutComPaymentRequestBacsSourceInput
	| CheckoutComPaymentRequestSequraSourceInput
	| CheckoutComPaymentRequestQPaySourceInput
	| CheckoutComPaymentRequestP24SourceInput
	| CheckoutComPaymentRequestPlaidSourceInput
	| CheckoutComPaymentRequestPayNowSourceInput
	| CheckoutComPaymentRequestOctopusPaySourceInput
	| CheckoutComPaymentRequestMultibancoSourceInput
	| CheckoutComPaymentRequestMobilePaySourceInput
	| CheckoutComPaymentRequestMBWaySourceInput
	| CheckoutComPaymentRequestKnetSourceInput
	| CheckoutComPaymentRequestIdealSourceInput
	| CheckoutComPaymentRequestFawrySourceInput
	| CheckoutComPaymentRequestEpsSourceInput
	| CheckoutComPaymentRequestBizumSourceInput
	| CheckoutComPaymentRequestBlikSourceInput
	| CheckoutComPaymentRequestBancontactSourceInput
	| CheckoutComPaymentRequestAlmaSourceInput
	| CheckoutComPaymentRequestAlipayCnSourceInput
	| CheckoutComPaymentRequestAlipayHkSourceInput
	| CheckoutComPaymentRequestAlipayPlusSourceInput
	| CheckoutComPaymentRequestDanaSourceInput
	| CheckoutComPaymentRequestGcashSourceInput
	| CheckoutComPaymentRequestKakaopaySourceInput
	| CheckoutComPaymentRequestTngSourceInput
	| CheckoutComPaymentRequestTruemoneySourceInput
	| CheckoutComPaymentRequestAchSourceInput
	| CheckoutComPaymentRequestTokenSourceInput
	| CheckoutComPaymentRequestNetworkTokenSourceInput
	| CheckoutComPaymentRequestIdSourceInput
	| CheckoutComPaymentRequestCustomerSourceInput;

/** Ordered list of payment request source types used for discriminators */
export type CheckoutComPaymentRequestSourceTypeInput = string;

/** STC Pay request source */
export type CheckoutComPaymentRequestStcPaySourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'stcpay';
};

/** A Tamara payment source */
export type CheckoutComPaymentRequestTamaraSourceInput = {
	/** The billing address of the cardholder */
	billing_address: CheckoutComAddressInput;
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'tamara';
};

/** TNG Source */
export type CheckoutComPaymentRequestTngSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'tng';
};

/** A token payment source */
export type CheckoutComPaymentRequestTokenSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'token';
	/** The Checkout.com token (e.g., a card token) */
	token?: string;
	/** The customer's billing address. This will override the billing address specified during tokenization */
	billing_address?: CheckoutComAddressInput;
	/** The customer's phone number. This will override the phone number specified during tokenization */
	phone?: CheckoutComPhoneNumberInput;
	/** This must be set to true if you intend to reuse the payment credentials in subsequent payments. Setting the field as false will mean that a payment instrument will not be included in the payment response. */
	store_for_future_use?: boolean;
	/** Information about the account holder of the card */
	account_holder?: Record<string, CheckoutComJsonValue>;
};

/** TrueMoney Source */
export type CheckoutComPaymentRequestTruemoneySourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'truemoney';
};

/** Twint Request Source */
export type CheckoutComPaymentRequestTwintSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'twint';
};

/** Vipps Request Source */
export type CheckoutComPaymentRequestVippsSourceInput = {
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'vipps';
};

export type CheckoutComPaymentRequestWeChatPaySourceInput = {
	billing_address?: {
		/** The first line of the address */
		address_line1?: string;
		/** The second line of the address */
		address_line2?: string;
		/** The address city */
		city?: string;
		/** The address state */
		state?: string;
		/** The address zip/postal code */
		zip?: number;
		/** The two-letter ISO country code of the address */
		country?: string;
	};
	/** The payment source type. */
	type: CheckoutComPaymentRequestSourceTypeInput & 'wechatpay';
};

/** The billing details. */
export type CheckoutComPaymentSessionBillingInput = {
	/** The billing address. */
	address: CheckoutComAddressInput;
	/** The phone number associated with the billing address */
	phone?: CheckoutComPaymentInterfacesPhoneNumberInput;
};

/** Specifies whether to capture the payment, if applicable. */
export type CheckoutComPaymentSessionCaptureFlagInput = boolean;

/** A timestamp specifying when to capture the payment, as an ISO 8601 code. If a value is provided, `capture` is automatically set to `true`. */
export type CheckoutComPaymentSessionCaptureOnInput = string;

/** The three-letter ISO currency code. */
export type CheckoutComPaymentSessionCurrencyInput = string;

/** The customer's details. Required if `source.type` is `tamara`. */
export type CheckoutComPaymentSessionCustomerInput = {
	/** The customer's email address. Required if `source.type` is `tamara`. */
	email?: string;
	/** The customer's name. Required if `source.type` is `tamara`. */
	name?: string;
	/** The unique identifier for an existing customer. */
	id?: string;
	/** The customer's phone number. Required if `source.type` is `tamara`. */
	phone?: CheckoutComPaymentInterfacesPhoneNumberInput;
	/** The customer's value-added tax (VAT) registration number. */
	tax_number?: string;
	summary?: CheckoutComPaymentInterfacesCustomerSummaryInput;
};

/** The Payment Sessions unique identifier */
export type CheckoutComPaymentSessionIdInput = string;

/** Allows you to store additional information about a transaction with custom fields and up to five user-defined fields, which can be used for reporting purposes. You can supply fields of type `string`, `number`, and `boolean` within the `metadata` object. Arrays and objects are not supported. You… */
export type CheckoutComPaymentSessionMetadataInput = Record<
	string,
	CheckoutComJsonValue
>;

/** The information to process a recurring payment request. To be used when the payment_type is Recurring. */
export type CheckoutComPaymentSessionPaymentPlanRecurringInput = {
	/** Specifies whether the amount is fixed or variable for each recurrence. */
	amount_variability?: 'Fixed' | 'Variable';
	/** Indicates the minimum number of days between payments. */
	days_between_payments?: number;
	/** Indicates the agreed total number of payments. */
	total_number_of_payments?: number;
	/** The number of the current installment payment. */
	current_payment_number?: number;
	/** The date after which no further payments will be performed, in the format YYYYMMDD. */
	expiry?: string;
	/** The name of the payment plan. Required when `source.type` is `blik`. For Blik merchant-initiated requests using an external `partner_agreement_id`, this value is used as the Blik Alias Label. */
	name?: string;
	/** The date on which the first payment will be taken, in `YYYYMMDD` format. Required when `source.type` is `blik` and the recurring agreement is created without an initial payment (`amount` set to `0`). */
	start_date?: string;
	/** The amount to charge for each payment in the plan, in the [minor currency unit](https://www.checkout.com/docs/resources/calculating-the-amount). Required when `source.type` is `blik`, `payment_plan.amount_variability` is `Fixed`, and the recurring agreement is created without an initial payment… */
	amount?: number;
};

/** Must be specified for card-not-present (CNP) payments. For example, a recurring mail order / telephone order (MOTO) payment. */
export type CheckoutComPaymentSessionPaymentTypeInput =
	| 'Regular'
	| 'Recurring'
	| 'MOTO'
	| 'Installment'
	| 'Unscheduled';

/** The processing channel to use for the payment. */
export type CheckoutComPaymentSessionProcessingChannelIdInput = string;

/** The shipping details */
export type CheckoutComPaymentSessionShippingInput = {
	/** The shipping address */
	address?: CheckoutComAddressInput;
	/** The phone number associated with the shipping address. */
	phone?: CheckoutComPaymentInterfacesPhoneNumberInput;
};

export type CheckoutComPaymentSessions3DSInput =
	| CheckoutComPaymentSessions3DSIntegratedInput
	| CheckoutComPaymentSessions3DSThirdPartyInput;

/** Additional information about the cardholder's account */
export type CheckoutComPaymentSessions3DSAccountInfoInput = {
	/** The number of purchases with this cardholder's account during the last six months */
	purchase_count?: number;
	/** The length of time that the payment account was enrolled in the cardholder's account */
	account_age?:
		| 'no_account'
		| 'created_during_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** The number of _Add Card_ attempts in the last 24 hours */
	add_card_attempts?: number;
	/** Indicates when the shipping address for this transaction was first used */
	shipping_address_age?:
		| 'this_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** Indicates if the cardholder name on the account is identical to the shipping name used for this transaction */
	account_name_matches_shipping_name?: boolean;
	/** Indicates whether suspicious activity on the cardholder account has been observed */
	suspicious_account_activity?: boolean;
	/** The number of transactions (successful and abandoned) for the cardholder account across all payment accounts in the previous 24 hours */
	transactions_today?: number;
	/** Information about how the cardholder was authenticated before or during the transaction */
	authentication_method?:
		| 'no_authentication'
		| 'own_credentials'
		| 'federated_id'
		| 'issuer_credentials'
		| 'third_party_authentication'
		| 'fido';
	/** The length of time the cardholder has held the account with the 3DS Requestor */
	cardholder_account_age_indicator?:
		| 'no_account'
		| 'this_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** The UTC date and time the cardholder’s account with the 3DS Requestor was last changed, in ISO 8601 format. Changes that affect this value include: updating the billing or shipping address; adding a new payment account; adding a new user. */
	account_change?: string;
	/** The amount of time since the cardholder’s account information with the 3DS Requestor was last changed. Changes that affect this value include: updating the billing or shipping address; adding a new payment account; adding a new user. */
	account_change_indicator?:
		| 'this_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** The UTC date and time the cardholder opened the account with the 3DS Requestor, in ISO 8601 format. */
	account_date?: string;
	/** The UTC date and time the cardholder’s account with the 3DS Requestor was last reset or had a password change, in ISO 8601 format. */
	account_password_change?: string;
	/** The amount of time since the cardholder’s account with the 3DS Requestor was last reset or had a password change. */
	account_password_change_indicator?:
		| 'no_change'
		| 'this_transaction'
		| 'less_than_thirty_days'
		| 'thirty_to_sixty_days'
		| 'more_than_sixty_days';
	/** The number of transactions associated with the cardholder's account with the 3DS Requestor in the previous year. This value includes both successful and abandoned transactions, across all payment accounts. Set this value to `999` if the number of transactions is `1000` or greater. */
	transactions_per_year?: number;
	/** The UTC date and time the payment account was enrolled in the cardholder’s account with the 3DS Requestor, in ISO 8601 format. */
	payment_account_age?: string;
	/** The UTC date and time the shipping address used for the transaction was first used with the 3DS Requestor, in ISO 8601 format. */
	shipping_address_usage?: string;
	/** The type of account, in the case of a card product with multiple accounts. */
	account_type?: 'not_applicable' | 'credit' | 'debit';
	/** Additional information about the account optionally provided by the 3DS Requestor */
	account_id?: string;
};

export type CheckoutComPaymentSessions3DSIntegratedInput =
	| CheckoutComPaymentSessions3DSIntegratedNonEnabledInput
	| CheckoutComPaymentSessions3DSIntegratedEnabledInput;

/** 3DS authentication enabled */
export type CheckoutComPaymentSessions3DSIntegratedEnabledInput = {
	/** Whether to process this payment as a 3D Secure payment. Payments where `merchant_initiated` is `true` will be processed as 3DS Requestor Initiated. */
	enabled: 'true';
	/** Indicates the preference for whether or not a 3DS challenge should be performed. The customer’s bank has the final say on whether or not the customer receives the challenge. */
	challenge_indicator?:
		| 'no_preference'
		| 'no_challenge_requested'
		| 'challenge_requested'
		| 'challenge_requested_mandate';
	/** Applies only when `3ds.enabled` is set to `true`. Set to `true` to attempt the payment without 3DS when the issuer, card, or network doesn’t support 3DS. */
	attempt_n3d?: boolean;
	/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide */
	exemption?:
		| 'low_value'
		| 'trusted_listing'
		| 'trusted_listing_prompt'
		| 'transaction_risk_assessment'
		| 'data_share';
	/** Additional information about the cardholder's account */
	account_info?: CheckoutComPaymentSessions3DSAccountInfoInput;
};

/** 3DS authentication not enabled */
export type CheckoutComPaymentSessions3DSIntegratedNonEnabledInput = {
	/** Whether to process this payment as a 3D Secure payment. Payments where `merchant_initiated` is `true` will be processed as 3DS Requestor Initiated. */
	enabled: 'false';
	/** Indicates the preference for whether or not a 3DS challenge should be performed. The customer’s bank has the final say on whether or not the customer receives the challenge. */
	challenge_indicator?:
		| 'no_preference'
		| 'no_challenge_requested'
		| 'challenge_requested'
		| 'challenge_requested_mandate';
	/** Indicates whether to process this payment as 3D Secure if the authorization was soft declined due to 3DS authentication required. For processing channels created before October 12, 2022, the value will default to `false`. */
	allow_upgrade?: boolean;
	/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide */
	exemption?:
		| 'low_value'
		| 'trusted_listing'
		| 'trusted_listing_prompt'
		| 'transaction_risk_assessment'
		| '3ds_outage'
		| 'sca_delegation'
		| 'out_of_sca_scope'
		| 'low_risk_program'
		| 'recurring_operation'
		| 'data_share'
		| 'other';
};

/** Required information to process a payment that has been 3DS authenticated using a Third Party provider */
export type CheckoutComPaymentSessions3DSThirdPartyInput = {
	/** Whether to process this payment as a 3D Secure payment */
	enabled: true;
	/** The Electronic Commerce Indicator security level associated with the 3D Secure enrollment result. Required if using a third-party merchant plug-in (MPI) */
	eci: string;
	/** A Base64 encoded cryptographic identifier (CAVV) used by the card schemes to validate the cardholder authentication result (3D Secure). Required if using an external MPI */
	cryptogram: string;
	/** The 3D Secure transaction identifier. Required if using an external MPI with 3D Secure 2.X.X and a Mastercard card, or with 3D Secure 1.X.X for any supported card scheme */
	xid: string;
	/** Indicates the version of 3D Secure that was used for authentication. Defaults to 1.0.0 if not provided */
	version: string;
	/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide */
	exemption?:
		| 'low_value'
		| 'secure_corporate_payment'
		| 'trusted_listing'
		| 'transaction_risk_assessment'
		| '3ds_outage'
		| 'sca_delegation'
		| 'out_of_sca_scope'
		| 'other'
		| 'low_risk_program'
		| 'recurring_operation';
};

/** The payment amount. Provide a value of `0` to perform a card verification. The amount must be provided in the minor currency unit. */
export type CheckoutComPaymentSessionsAmountInput = number;

/** A description of the purchase, which is displayed on the customer's statement. */
export type CheckoutComPaymentSessionsBillingDescriptorInput = {
	/** A description for the payment, which will be displayed on the customer's card statement. Only applicable for card payments. */
	name: string;
	/** The city from which the payment originated. Only applicable for card payments. */
	city: string;
	/** The reference to display on the customer's bank statement. Required for payouts to bank accounts. */
	reference?: string;
};

/** Overrides the default failure redirect URL configured on your account, for payment methods that require a redirect. */
export type CheckoutComPaymentSessionsFailureUrlInput = string;

/** The line items in the order. */
export type CheckoutComPaymentSessionsItemsInput = Array<{
	/** The item reference or product stock keeping unit (SKU). */
	reference?: string;
	/** A code identifying a commodity for value-added tax (VAT) purposes. */
	commodity_code?: string;
	/** The unit in which the item is measured, as a Unit of Measure (UoM) code. */
	unit_of_measure?: string;
	/** The total cost of the line item, in minor currency units. The value should include any tax and discounts applied using the formula: `value = (quantity x unit_price) - discount_amount`. */
	total_amount?: number;
	/** The total amount of sales tax or value-added tax (VAT) on the total purchase amount. Tax should be included in the total purchase amount. */
	tax_amount?: number;
	/** The discount applied to each invoice line item. */
	discount_amount?: number;
	/** Link to the line item's product page. */
	url?: string;
	/** Link to the line item's product image. */
	image_url?: string;
	/** The descriptive name of the line item. */
	name: string;
	/** The number of line items. */
	quantity: number;
	/** The unit price of the item, in minor currency units. */
	unit_price: number;
}>;

/** Configurations for payment method-specific settings. */
export type CheckoutComPaymentSessionsPaymentMethodConfigurationBaseInput = {
	/** Configuration options specific to Apple Pay payments. */
	applepay?: {
		store_payment_details?: CheckoutComPaymentSessionsStorePaymentDetailsInput;
	};
	/** Configuration options specific to card payments. */
	card?: {
		store_payment_details?: CheckoutComPaymentSessionsStorePaymentDetailsCardInput;
	};
	/** Configuration options specific to Google Pay payments. */
	googlepay?: {
		store_payment_details?: CheckoutComPaymentSessionsStorePaymentDetailsInput;
	};
};

/** A unique token representing the additional customer data captured by Flow, as received from the handleSubmit callback. Do not log or store this value. */
export type CheckoutComPaymentSessionsSessionDataInput = string;

/** Specifies whether you intend to store the cardholder's payment details. If you set this field to `enabled`, you must: have obtained consent from the cardholder to store their payment details; provide a customer ID or email address in the request. If the request's `payment_type` is set to one of… */
export type CheckoutComPaymentSessionsStorePaymentDetailsInput =
	| 'disabled'
	| 'enabled';

/** Specifies whether you intend to store the cardholder's payment details. If you set this field to `enabled` or `collect_consent`, you must: Have obtained consent from the cardholder to store their payment details. Provide `customer.id` or `customer.email` in the request. You do not need to… */
export type CheckoutComPaymentSessionsStorePaymentDetailsCardInput =
	| 'disabled'
	| 'enabled'
	| 'collect_consent';

/** Overrides the default success redirect URL configured on your account, for payment methods that require a redirect. */
export type CheckoutComPaymentSessionsSuccessUrlInput = string;

export type CheckoutComPaymentSetupAccommodationInput = {
	/** For lodging, contains the lodging name that appears on the storefront/customer receipts. For cruise, contains the ship name booked for the cruise. */
	name?: string;
	/** A unique identifier for the booking. */
	booking_reference?: string;
	/** For lodging bookings, the customer's check-in date. For cruise bookings, the cruise departure date. Also referred to as the sail date. */
	check_in_date?: string;
	/** For lodging bookings, the customer's check-out date. For cruise bookings, the cruise return date. */
	check_out_date?: string;
	/** The accommodation's address. */
	address?: {
		/** The first line of the address. */
		address_line1?: string;
		/** The address city. */
		city?: string;
		/** The address state or county. */
		state?: string;
		/** The address country, in ISO 3166-1 alpha-2 format. */
		country?: string;
		/** The zip code or postal code. */
		zip?: string;
	};
	/** The total number of rooms booked for the accommodation. */
	number_of_rooms?: number;
	/** The list of guests staying at the accommodation. */
	guests?: Array<{
		/** The guest's first name. */
		first_name?: string;
		/** The guest's last name. */
		last_name?: string;
		/** The guest's date of birth. */
		date_of_birth?: string;
	}>;
	/** The list of rooms booked by the customer. */
	room?: Array<{
		/** The rate or cost of the room per day. */
		rate?: number;
		/** The number of nights the room is booked for. */
		number_of_nights?: number;
		/** The room class or type booked. For example, `deluxe`. */
		type?: string;
	}>;
	/** The total number of guests on the booking. */
	total_number_of_guests?: number;
	/** Specifies whether the booking is refundable. */
	refundable?: boolean;
	/** The recipient the booking confirmation is delivered to. */
	delivery_recipient?: string;
	/** Details about the host of the accommodation. */
	host?: {
		/** The date the host registered. */
		registration_date?: string;
		/** The total number of reservations the host has received. */
		total_reservation_count?: number;
	};
};

/** Account funding transaction details for the payment. */
export type CheckoutComPaymentSetupAccountFundingTransactionInput = {
	/** Whether to process this payment as an account funding transaction. */
	enabled?: boolean;
	/** Specifies the purpose of the account funding transaction. */
	purpose?:
		| 'donations'
		| 'education'
		| 'emergency_need'
		| 'expatriation'
		| 'family_support'
		| 'financial_services'
		| 'gifts'
		| 'income'
		| 'insurance'
		| 'investment'
		| 'it_services'
		| 'leisure'
		| 'loan_payment'
		| 'medical_treatment'
		| 'other'
		| 'pension'
		| 'royalties'
		| 'savings'
		| 'travel_and_tourism';
	/** Account funding transaction sender details. */
	sender?: {
		/** Date of birth of the sender (yyyy-mm-dd). */
		date_of_birth?: string;
		/** The unique reference for the sender of the payment. */
		reference?: string;
		/** Sender identification details. */
		identification?: {
			/** The type of identification used to identify the sender. */
			type?: 'passport' | 'driving_licence' | 'national_id';
			/** The identification number. */
			number?: string;
			/** The two-letter ISO country code of the country that issued the identification */
			issuing_country?: string;
		};
	};
	/** Account funding transaction recipient details. */
	recipient?: {
		/** Date of birth of the recipient (yyyy-mm-dd). */
		date_of_birth?: string;
		/** Any identifier like part of the PAN (first six digits and last four digits), an IBAN, an internal account number, or a phone number related to the primary recipient's account */
		account_number?: string;
		/** The recipient's first name. */
		first_name?: string;
		/** The recipient's last name. */
		last_name?: string;
		address?: CheckoutComPaymentSetupAddressInput;
	};
};

/** Account holder details for the payment. */
export type CheckoutComPaymentSetupAccountHolderInput = {
	/** The card account holder type. */
	type?: 'individual' | 'government' | 'corporate';
	/** The card account holder's first name. */
	first_name?: string;
	/** The card account holder's last name. */
	last_name?: string;
	/** The card account holder's middle name. */
	middle_name?: string;
	/** The card account holder's company name. */
	company_name?: string;
	/** Indicates whether the ANI (account name inquiry) check is performed with the card scheme (Visa or Mastercard). */
	account_name_inquiry?: boolean;
};

/** A physical address. */
export type CheckoutComPaymentSetupAddressInput = {
	/** The first line of the address. */
	address_line1?: string;
	/** The second line of the address. */
	address_line2?: string;
	/** The address city. */
	city?: string;
	/** The address state or county. */
	state?: string;
	/** The postal or zip code. */
	zip?: string;
	/** The address country, in ISO 3166-1 alpha-2 format. */
	country?: string;
};

/** Details about the airline ticket and flights the customer booked. */
export type CheckoutComPaymentSetupAirlineInput = {
	/** Details about the airline ticket. */
	ticket?: {
		/** The ticket's unique identifier. */
		number?: string;
		/** The date the airline ticket was issued. */
		issue_date?: string;
		/** The carrier code of the ticket issuer. */
		issuing_carrier_code?: string;
		/** The travel package indicator, as one of the following codes: `A` - Airline flight reservation; `B` - Car rental and airline reservation; `C` - Car rental reservation; `N` - Unknown. */
		travel_package_indicator?: string;
		/** The name of the travel agency. */
		travel_agency_name?: string;
		/** The IATA or ARC unique identifier for the travel agency that issues the ticket. */
		travel_agency_code?: string;
	};
	/** The list of passengers on the flight. */
	passengers?: Array<{
		/** The passenger's first name. */
		first_name?: string;
		/** The passenger's last name. */
		last_name?: string;
		/** The passenger's date of birth. */
		date_of_birth?: string;
		/** Details about the passenger's address. */
		address?: {
			/** The two-letter ISO country code of the passenger's country of residence. */
			country?: string;
		};
	}>;
	/** The list of flight legs booked by the customer. */
	flight_leg_details?: Array<CheckoutComPaymentSetupFlightLegDetailsInput>;
	/** The total number of passengers on the booking. */
	total_number_of_passengers?: number;
	/** The type of travel. For example, `domestic` or `international`. */
	travel_type?: string;
	/** The type of trip. For example, `one_way` or `round_trip`. */
	trip_type?: string;
	/** Specifies whether the booking is refundable. */
	refundable?: boolean;
	/** The recipient the ticket is delivered to. */
	delivery_recipient?: string;
	/** Any additional add-ons purchased with the booking. For example, `extra_baggage`. */
	ancillaries?: string;
	/** Details about the travel insurance purchased with the booking. */
	insurance?: {
		/** The type of insurance. */
		type?: string;
		/** The name of the insurance company. */
		company?: string;
		/** The price of the insurance. */
		price?: {
			/** The insurance amount, in the minor currency unit. */
			amount?: number;
			/** The currency of the insurance amount, as a three-letter ISO currency code. */
			currency?: string;
		};
	};
};

/** An amount allocation representing a sub-entity on whose behalf the payment is being processed. */
export type CheckoutComPaymentSetupAmountAllocationInput = {
	/** The id of the sub-entity. */
	id: string;
	/** The split amount - this will be credited to your sub-entity's currency account. The sum of all split amounts must be equal to the payment amount. The amount must be provided in the minor currency unit. */
	amount: number;
	/** A reference you can later use to identify this split, such as an order number. */
	reference?: string;
	/** Commission you'd like to collect from this split - this will be credited to your currency account. The commission cannot exceed the split amount. Commission = (`amount` * `commission.percentage`) + `commission.amount` */
	commission?: {
		/** Optional fixed amount of commission to collect. The amount must be provided in the minor currency unit. */
		amount?: number;
		/** Optional percentage of commission to collect. Supports up to 8 decimal places. */
		percentage?: number;
	};
};

/** The billing details for the payment. */
export type CheckoutComPaymentSetupBillingInput = {
	address?: CheckoutComPaymentSetupAddressInput;
};

/** The billing descriptor for payment. */
export type CheckoutComPaymentSetupBillingDescriptorInput = {
	/** A dynamic description of the payment. */
	name?: string;
	/** The city from which the payment was made. */
	city?: string;
	/** The reference shown on the statement. */
	reference?: string;
};

export type CheckoutComPaymentSetupFlightLegDetailsInput = {
	/** The flight identifier. */
	flight_number?: string;
	/** The IATA 2-letter accounting code (PAX) that identifies the carrier. Required if the airline data includes leg details. */
	carrier_code?: string;
	/** A one-letter identifier for the travel class. For example: `F` - First class; `J` - Business class; `W` - Premium economy class; `Y` - Economy class. */
	class_of_travelling?: string;
	/** The IATA three-letter airport code for the departure airport. Required if the airline data includes leg details. */
	departure_airport?: string;
	/** The date of the scheduled take-off. */
	departure_date?: string;
	/** The time of the scheduled take-off. */
	departure_time?: string;
	/** The IATA three-letter airport code for the destination airport. Required if the airline data includes leg details. */
	arrival_airport?: string;
	/** A one-letter code that indicates whether the passenger is entitled to make a stopover. Specify `O` or a blank space if the passenger is entitled. Specify `X` if the passenger is not entitled. */
	stop_over_code?: string;
	/** The alphanumeric fare basis code. */
	fare_basis_code?: string;
};

/** The instrument payment method's details and configuration. */
export type CheckoutComPaymentSetupInstrumentInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		/** The unique identifier of the selected instrument. */
		id?: string;
	};

/** Details of the account the customer holds with the merchant. */
export type CheckoutComPaymentSetupMerchantAccountInput = {
	/** The merchant's unique identifier for the customer's account. */
	id?: string;
	/** The date the customer registered their account with the merchant. */
	registration_date?: string;
	/** The date the customer's account with the merchant was last modified. */
	last_modified?: string;
	/** Specifies if the customer is a returning customer. */
	returning_customer?: boolean;
	/** The date of the customer's first transaction. */
	first_transaction_date?: string;
	/** The date of the customer's most recent transaction. */
	last_transaction_date?: string;
	/** The total number of orders made by the customer. */
	total_order_count?: number;
	/** The payment amount of the customer's most recent transaction. */
	last_payment_amount?: number;
	/** The date the customer last logged in to their account with the merchant. */
	last_login_date?: string;
	/** The date the customer last changed their account credentials. */
	last_credential_change_date?: string;
	/** The method the customer last used to authenticate with the merchant. */
	last_authentication_method?: string;
};

/** The third-party network token details. Only supported when the payment method is set as `payment_methods.auto_confirm`. */
export type CheckoutComPaymentSetupNetworkTokenInput = {
	/** The network token PAN. */
	number: string;
	/** The expiry month of the token. */
	expiry_month: number;
	/** The expiry year of the token. */
	expiry_year: number;
	/** The Base64-encoded cryptographic identifier (TAVV) used by card schemes to validate the token verification result. */
	cryptogram?: string;
	/** The Electronic Commerce Indicator (ECI) security level associated with the token. */
	eci?: string;
	/** The type of network token. Required for the `card` payment method, where it must be `vts` or `mdes`. */
	type?: string;
};

export type CheckoutComPaymentSetupPaymentMethodInput = {
	status?: CheckoutComPaymentMethodStatusInput;
	flags?: CheckoutComPaymentMethodFlagsInput;
};

/** The instalment or payment plan selected for a Buy Now, Pay Later payment method. The allowed plan values are specific to each payment method. */
export type CheckoutComPaymentSetupPaymentPlanInput = {
	/** The selected payment plan. The allowed values depend on the payment method. */
	type?: string;
	/** The name of the payment plan. */
	name?: string;
	/** Specifies whether the amount is fixed or variable for each occurrence. */
	amount_variability?: 'fixed' | 'variable';
};

/** The customer's phone number. */
export type CheckoutComPaymentSetupPhoneInput = {
	/** The phone number's international country calling code. */
	country_code?: string;
	/** The phone number. */
	number?: string;
	/** Specifies whether the customer's phone number is verified. */
	verified?: boolean;
};

/** The amount and currency to present to the customer, when the settlement currency differs from the customer-facing currency. */
export type CheckoutComPaymentSetupPresentmentDetailsInput = {
	/** The presentment amount, in the minor currency unit. */
	amount?: number;
	/** The presentment currency, as a three-letter ISO currency code. */
	currency?: string;
};

/** The customer's shipping details. */
export type CheckoutComPaymentSetupShippingInput = {
	/** The customer's first name. */
	first_name?: string;
	/** The customer's last name. */
	last_name?: string;
	/** The customer's email address. */
	email?: string;
	phone?: CheckoutComPaymentSetupPhoneInput;
	address?: CheckoutComPaymentSetupAddressInput;
	/** The shipping method the customer selected. For more information on which values you can specify, refer to the payment method's external API reference. */
	method?: string;
	/** The number of days between the order date and the expected delivery date. */
	delay?: number;
	/** The date the goods will be shipped. */
	expected_shipment_date?: string;
};

/** Details about a sub-merchant in the order. */
export type CheckoutComPaymentSetupSubMerchantInput = {
	/** The unique identifier for the sub-merchant. */
	id?: string;
	/** The product category for the sub-merchant. */
	product_category?: string;
	/** The number of orders the sub-merchant has processed. */
	number_of_sales?: number;
	/** The date the sub-merchant was registered. */
	registration_date?: string;
	/** The name of the sub-merchant. */
	name?: string;
	/** The tier of the sub-merchant on the marketplace. */
	tier?: string;
	/** The average seller rating. */
	rating?: number;
	/** The total monetary volume the sub-merchant has processed, in the local currency. */
	gross_merchandise_volume?: number;
	/** The sub-merchant's website. */
	website?: string;
	/** The sub-merchant's phone number. */
	phone?: CheckoutComPaymentSetupPhoneInput;
	/** The sub-merchant's company registration number. */
	company_registration_number?: string;
};

/** Terminal details. */
export type CheckoutComPaymentSetupTerminalInput = {
	/** Terminal identifier. */
	id?: string;
	/** The local date and time on the terminal, in ISO 8601 format. */
	local_date_time?: string;
};

/** Beneficiary banks typically construct the billing descriptor using the billing descriptor reference and sender information. For direct sellers, the sender is typically your entity’s legal company name. If the ultimate sender is provided, then it is the values of the Sender object. */
export type CheckoutComPayoutBillingDescriptorInput = {
	/** The reference shown on the beneficiary's bank statement. Format – The length varies per beneficiary bank. In general, we recommend fewer than 11 characters. Note – References are not supported in the US. */
	reference: string;
};

/** The ultimate sender of the payout – that is, your customer. Not supported for Platform or Direct Seller Checkout.com clients. */
export type CheckoutComPayoutSenderInput =
	| CheckoutCom03PayoutRequestInstrumentSenderInput
	| CheckoutCom01PayoutRequestIndividualSenderInput
	| CheckoutCom02PayoutRequestCorporateSenderInput;

/** A phone number */
export type CheckoutComPhoneNumberInput = {
	/** The international country calling code. Required if `source.type` is `tamara`. */
	country_code?: string;
	/** The phone number. Required if `source.type` is `tamara`. */
	number?: string;
};

/** The information to process a installment payment request. To be used when the `payment_type` is `installment`. */
export type CheckoutComPlanInstallmentInput = {
	/** If the installment plan has financing. */
	financing?: boolean;
} & CheckoutComPaymentPlanInput;

/** The information to process a recurring payment request. To be used when the `payment_type` is `recurring`. */
export type CheckoutComPlanRecurringInput = {
	/** Specifies whether the amount is fixed or variable for each recurrence. */
	amount_variability?: 'Fixed' | 'Variable';
} & CheckoutComPaymentPlanInput;

export type CheckoutComPlatformsInstrumentDetailsAchInput = {
	/** The alphanumeric value that identifies the account. */
	account_number: string;
	/** The 9-digit American Bankers Association (ABA) routing number that identifies the financial institution. */
	routing_number: string;
	/** The type of bank account. For a checking account, use `current`. The value `checking` is not accepted. */
	account_type: 'savings' | 'current';
};

/** Card Token Request */
export type CheckoutComPlatformsInstrumentDetailsCardTokenInput =
	CheckoutComPlatformsPaymentInstrumentInput & {
		/** Details of the payment instrument being created */
		instrument_details: {
			/** The token that identifies the card */
			token?: string;
		};
	};

export type CheckoutComPlatformsInstrumentDetailsFasterPaymentsInput = {
	/** The alphanumeric value that identifies the account */
	account_number: string;
	/** The code that identifies the bank */
	bank_code: string;
};

export type CheckoutComPlatformsInstrumentDetailsSepaInput = {
	/** The account's International Bank Account Number (IBAN) */
	iban: string;
	/** An 8 or 11 character code that identifies the bank or bank branch */
	swift_bic: string;
};

export type CheckoutComPlatformsPaymentInstrumentInput = {
	/** A reference that you can use to identify the payment instrument */
	label: string;
	/** The instrument type */
	type: 'bank_account' | 'card_token';
	/** The account's currency, as a 3-letter ISO currency code */
	currency: string;
};

export type CheckoutComPlatformsPaymentInstrumentBankAccountInput =
	CheckoutComPlatformsPaymentInstrumentInput & {
		/** The account's country, as a two-letter ISO country code */
		country: string;
		/** The bank account holder's name. For company entities, this defaults to the entity's legal name. */
		account_holder?: string;
		/** For ad-hoc payouts, the payment instrument is explicitly specified in the payout request. For scheduled payouts, the first payment instrument created for a given currency will be used for that currency's payout schedule. To change the payment instrument associated with a payout schedule, update… */
		default?: boolean;
		/** A legal document used to verify the bank account */
		document: {
			/** The document type. `voided_check` is only accepted for US bank accounts (`country` is `US`); for other countries it is rejected. */
			type?: 'bank_statement' | 'bank_letter' | 'voided_check';
			/** The file ID of the uploaded document. The document must have been uploaded for the purpose of `"bank_verification"`. */
			file_id?: string;
		};
		/** Details of the payment instrument being created. */
		instrument_details:
			| CheckoutComPlatformsInstrumentDetailsFasterPaymentsInput
			| CheckoutComPlatformsInstrumentDetailsSepaInput
			| CheckoutComPlatformsInstrumentDetailsAchInput;
	};

export type CheckoutComPlatformsPaymentInstrumentCreateInput =
	| (CheckoutComPlatformsInstrumentDetailsCardTokenInput & {
			type?: 'card_token';
	  })
	| (CheckoutComPlatformsPaymentInstrumentBankAccountInput & {
			type?: 'bank_account';
	  });

/** The status of your sub-entity's payment instrument. The status indicates the instrument's stage of verification, and whether it can be used for payouts. */
export type CheckoutComPlatformsPaymentInstrumentStatusInput =
	| 'pending'
	| 'verified'
	| 'unverified';

/** Provision network token details */
export type CheckoutComProvisionNetworkTokenInput = {
	/** Indicates whether a network token should be provisioned or not. If you do not pass the provision field, the default value will be set as false. */
	provision?: boolean;
};

/** The purpose of the payment. This field might be required for AFT transactions depending on the card's `issuer_country`. To view a card's `issuer_country`, [retrieve the card's metadata](https://api-reference.checkout.com/#operation/requestCardMetadata!c=200&path=issuer_country&t=response). See… */
export type CheckoutComPurposeInput =
	| 'donations'
	| 'education'
	| 'emergency_need'
	| 'expatriation'
	| 'family_support'
	| 'financial_services'
	| 'gifts'
	| 'income'
	| 'insurance'
	| 'investment'
	| 'it_services'
	| 'leisure'
	| 'loan_payment'
	| 'medical_treatment'
	| 'other'
	| 'pension'
	| 'royalties'
	| 'savings'
	| 'travel_and_tourism';

/** The QPay payment method's details and configuration. */
export type CheckoutComQpayInput = CheckoutComPaymentSetupPaymentMethodInput & {
	/** The Qatari national ID. Must start with 2 or 3, followed by 10 digits. */
	national_id?: string;
};

/** The destination of the refund. This field is required for giropay and EPS refunds. */
export type CheckoutComRefundBankAccountDestinationInput = {
	/** The type of account to which the refund will be sent. */
	account_type?: 'savings' | 'current' | 'cash';
	/** The account number. */
	account_number?: string;
	/** The code that identifies the bank. */
	bank_code?: string;
	/** The code that identifies the bank branch. */
	branch_code?: string;
	/** The account's International Bank Account Number (IBAN). */
	iban?: string;
	/** The account's Basic Bank Account Number (BBAN). The BBAN is a combination of the account number and the bank or branch code, or both. */
	bban?: string;
	/** An 8 or 11-digit code that identifies the bank or bank branch. */
	swift_bic?: string;
	/** The two-letter ISO country code of the country where the account is based. */
	country?: string;
	account_holder?: CheckoutComRefundDestinationAccountHolderInput;
	bank?: CheckoutComBankDetailsInput;
};

/** The account holder details. */
export type CheckoutComRefundDestinationAccountHolderInput = {
	/** The account holder type. */
	type?: 'individual' | 'corporate' | 'government';
	/** The account holder's first name. */
	first_name: string;
	/** The account holder's last name. */
	last_name: string;
	/** The corporate account holder's company name. */
	company_name?: string;
	/** The account holder's tax number or reference. */
	tax_id?: string;
	/** The account holder's date of birth, in the format `YYYY-MM-DD`. */
	date_of_birth?: string;
	/** The two-letter ISO country code of the account holder's country of birth. */
	country_of_birth?: string;
	/** The account holder's residential status. */
	residential_status?: 'resident' | 'non_resident';
	/** The account holder's billing address. */
	billing_address?: CheckoutComAddressInput;
	/** The account holder's phone number. */
	phone?: CheckoutComPhoneNumberInput;
	identification?: CheckoutComAccountHolderIdentificationInput;
	/** The account holder's email address. */
	email?: string;
};

/** Configuration of asynchronous retries. For more information about asynchronous retries and supported response codes, see [Configure scheduled retries](https://www.checkout.com/docs/payments/manage-payments/configure-scheduled-retries). */
export type CheckoutComRetryRequestInput = {
	/** Indicates whether asynchronous retries are enabled for the payment. */
	enabled: boolean;
	/** Configuration of asynchronous Dunning retries. */
	dunning?: CheckoutComDunningRetryRequestInput;
	/** Configuration of asynchronous Downtime retries. */
	downtime?: CheckoutComDowntimeRetryRequestInput;
};

/** Configures the risk assessment performed during the processing of the payment */
export type CheckoutComRiskRequestInput = {
	/** Whether a risk assessment should be performed */
	enabled?: boolean;
	/** Device session ID collected from our standalone Risk.js package. If you integrate using our [Frames](https://www.checkout.com/docs/integrate/frames) solution, this ID is not required. */
	device_session_id?: string;
	device?: CheckoutComDeviceDetailsInput;
};

export type CheckoutComRollingReserveRuleInput = {
	/** The percentage of captured funds that will be reserved as a collateral balance. */
	percentage: number;
	/** The length of time the collateral balance will be reserved for. */
	holding_duration: {
		weeks: number;
	};
};

/** The Samsung Pay payment method's details and configuration. */
export type CheckoutComSamsungPayInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		/** The Checkout.com Samsung Pay token. */
		token?: {
			/** The token identifier, prefixed by `tok_`. */
			id: string;
			/** The date and time the token expires, in ISO 8601 format. */
			expires_on?: string;
		};
		/** The network token to process the payment with. Cannot be combined with `token`. */
		network_token?: CheckoutComPaymentSetupNetworkTokenInput;
		/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. If you set the value to `false`, the payment response does not return a payment instrument. */
		store_for_future_use?: boolean;
		account_holder?: CheckoutComPaymentSetupAccountHolderInput;
	};

/** The dimension details about business segment for payment request. At least one dimension required. */
export type CheckoutComSegmentInput = {
	/** The brand of business segment. */
	brand?: string;
	/** The category of business segment. */
	business_category?: string;
	/** The market of business segment. */
	market?: string;
};

/** The SEPA payment method's details and configuration. */
export type CheckoutComSepaInput = CheckoutComPaymentSetupPaymentMethodInput & {
	/** The account holder details. */
	account_holder?: {
		/** The type of account holder. */
		type?: 'individual' | 'corporate';
		/** The first name of the account holder. */
		first_name?: string;
		/** The last name of the account holder. */
		last_name?: string;
		/** The legal name of a registered company that holds the account. */
		company_name?: string;
	};
	/** The account holder's IBAN. */
	account_number?: string;
	/** The account's country, as an ISO 3166-1 alpha-2 code. */
	country?: string;
	/** The account holder's account currency. */
	currency?: string;
	/** The mandate details. */
	mandate?: {
		/** The ID of the mandate. */
		id?: string;
		/** The type of mandate. */
		type?: 'core' | 'b2b';
		/** The date the mandate was signed. */
		date_of_signature?: string;
	};
};

/** The Sequra payment method's details and configuration. */
export type CheckoutComSequraInput = CheckoutComPaymentSetupPaymentMethodInput &
	Record<string, CheckoutComJsonValue>;

/** The shipping details. */
export type CheckoutComShippingInput = {
	/** The first name of the person receiving the goods or the service. */
	first_name?: string;
	/** The last name of the person receiving the goods or the service. */
	last_name?: string;
	/** The email address associated with the shipping order. */
	email?: string;
	/** The shipping address. */
	address?: CheckoutComAddressInput;
	/** The phone number associated with the shipping address. */
	phone?: CheckoutComPhoneNumberInput;
	/** The postal code or zip code of the location being shipped from. */
	from_address_zip?: string;
	/** Indicates the merchandise delivery timeframe. The following values will be supported by Checkout.com, otherwise your specific value will be passed through to the provider. */
	timeframe?: 'ElectronicDelivery' | 'SameDay' | 'Overnight' | 'TwoDayOrMore';
	/** Indicates the shipping method chosen for the transaction. The following values will be supported by Checkout.com, otherwise your specific value will be passed through to the provider. */
	method?: 'Digital' | 'PickUp' | 'BillingAddress' | 'OtherAddress';
	/** The number of days by which the shipping is delayed. */
	delay?: number;
};

/** The Stablecoin payment method's details and configuration. */
export type CheckoutComStablecoinInput =
	CheckoutComPaymentSetupPaymentMethodInput &
		Record<string, CheckoutComJsonValue>;

/** The stc pay payment method's details and configuration. */
export type CheckoutComStcPayInput = CheckoutComPaymentSetupPaymentMethodInput &
	CheckoutComPaymentMethodInitializationInput & {
		/** The one-time password (OTP) for stc pay. */
		otp?: string;
	};

/** The account holder details */
export type CheckoutComStoreAccountHolderTokenRequestInput = {
	/** The first name of the account holder */
	first_name?: string;
	/** The last name of the account holder */
	last_name?: string;
	/** The billing address of the account holder */
	billing_address?: CheckoutComAddressInput;
	/** The phone number of the account holder */
	phone?: CheckoutComPhoneNumberInput;
};

/** Store bank account details */
export type CheckoutComStoreAchInstrumentRequestInput = {
	/** The type of instrument. `ach` payment instruments. */
	type?: CheckoutComStoreInstrumentRequestTypeInput & 'ach';
	/** The details of the bank account */
	instrument_data: {
		/** The type of Direct Debit account */
		account_type: 'savings' | 'checking';
		/** The account number of the Direct Debit account */
		account_number: string;
		/** The bank code of the Direct Debit account */
		bank_code: string;
		/** The currency of the account */
		currency: string;
		/** The country of the account */
		country: string;
	};
	/** The account holder details */
	account_holder: {
		/** First name. Required for individual account holder type */
		first_name: string;
		/** Last name. Required for individual account holder type */
		last_name: string;
		/** Company name. Required for corporate account holder type */
		company_name: string;
		/** Account holder type */
		type: 'individual' | 'corporate';
	};
	customer?: CheckoutComStoreCustomerInstrumentRequestInput;
};

/** Store Bacs Direct Debit account details */
export type CheckoutComStoreBacsInstrumentRequestInput = {
	/** The type of instrument. `bacs` payment instruments. */
	type: CheckoutComStoreInstrumentRequestTypeInput & 'bacs';
	/** The account configuration for the instrument. */
	account: {
		/** The ID of the processing channel to associate with the instrument. */
		processing_channel_id: string;
	};
	/** The details of the Bacs Direct Debit account. */
	instrument_data: {
		/** The account number of the Bacs Direct Debit account. */
		account_number: string;
		/** The sort code of the Bacs Direct Debit account. */
		bank_code: string;
		/** The country of the account, as an ISO 3166-1 alpha-2 code. */
		country: string;
		/** The currency of the account. */
		currency: string;
		/** The type of payment. `Recurring` or `Regular`. */
		payment_type: 'Recurring' | 'Regular';
		/** Indicates whether the Bacs instrument is created when account validation returns a partial match. When `true`, the instrument is created on a partial match; when `false`, instrument creation fails on a partial match. */
		allow_partial_match?: boolean;
	};
	/** The account holder details */
	account_holder: {
		/** The first name of the account holder */
		first_name: string;
		/** The last name of the account holder */
		last_name: string;
		/** The billing address of the account holder */
		billing_address: {
			/** The first line of the address. */
			address_line1?: string;
			/** The street number. If no number, pass "w/n". */
			address_line2?: string;
			/** The address city. */
			city?: string;
			/** The address zip/postal code. */
			zip?: string;
			/** The two-letter ISO country code of the address. */
			country: string;
		};
	};
	customer?: CheckoutComStoreCustomerInstrumentRequestInput;
};

/** Store bank account details */
export type CheckoutComStoreBankAccountInstrumentRequestInput = {
	/** The type of instrument. `bank_account` payment instruments only support payouts. */
	type?: CheckoutComStoreInstrumentRequestTypeInput & 'bank_account';
	/** The type of account */
	account_type?: 'savings' | 'current' | 'cash';
	/** Number (which can contain letters) that identifies the account */
	account_number?: string;
	/** Code that identifies the bank */
	bank_code?: string;
	/** Code that identifies the bank branch */
	branch_code?: string;
	/** Internationally agreed standard for identifying bank account */
	iban?: string;
	/** The combination of bank code and/or branch code and account number */
	bban?: string;
	/** 8 or 11 character code which identifies the bank or bank branch */
	swift_bic?: string;
	/** The three-letter ISO currency code of the account's currency */
	currency: string;
	/** The two-letter ISO country code of where the account is based */
	country: string;
	/** The ID of the primary processing channel this instrument is intended to be used for */
	processing_channel_id?: string;
	account_holder?: CheckoutComAccountHolderInput;
	bank?: CheckoutComBankDetailsInput;
	customer?: CheckoutComStoreCustomerInstrumentRequestInput;
	/** Your own key-value pairs to store with the payment instrument. If the request matches a payment instrument you've already stored (for example, the same card for the same customer), the response returns the existing instrument's metadata, and the metadata in this request is not stored. To change… */
	metadata?: CheckoutComInstrumentMetadataInput;
};

/** Details of the token to store. */
export type CheckoutComStoreCardInstrumentRequestInput = {
	/** The type of instrument. */
	type?: CheckoutComStoreInstrumentRequestTypeInput & 'card';
	/** The card number. */
	number: string;
	/** The card's expiration month. */
	expiry_month: number;
	/** The card's expiration year. */
	expiry_year: number;
	/** The cardholder's name. */
	name?: string;
	account_holder?: CheckoutComStoreAccountHolderTokenRequestInput;
	customer?: CheckoutComStoreCustomerInstrumentRequestInput;
	/** The client entity, used for billing purposes. If you do not provide an `entity_id`, you must provide a `processing_channel_id` instead. */
	entity_id?: string;
	/** The processing channel, used for billing purposes. If you do not provide a `processing_channel_id`, you must provide an `entity_id` instead. */
	processing_channel_id?: string;
	network_token?: CheckoutComProvisionNetworkTokenInput;
	/** Your own key-value pairs to store with the payment instrument. If the request matches a payment instrument you've already stored (for example, the same card for the same customer), the response returns the existing instrument's metadata, and the metadata in this request is not stored. To change… */
	metadata?: CheckoutComInstrumentMetadataInput;
};

/** The customer's details */
export type CheckoutComStoreCustomerInstrumentRequestInput = {
	/** The identifier of an existing customer */
	id?: string;
	/** An optional email address to associate with the customer */
	email?: string;
	/** The customer's name. This will only set the name for *new* customers. */
	name?: string;
	/** The customer's phone number. This will only set the phone number for *new* customers. */
	phone?: CheckoutComPhoneNumberInput;
	/** If true, this instrument will become the default for the customer. If a *new* customer is created as a result of this request, the instrument will automatically be the default. */
	default?: boolean;
};

/** The type of instrument to be stored */
export type CheckoutComStoreInstrumentRequestInput =
	| CheckoutComStoreBankAccountInstrumentRequestInput
	| CheckoutComStoreCardInstrumentRequestInput
	| CheckoutComStoreTokenInstrumentRequestInput
	| CheckoutComStoreSepaInstrumentRequestInput
	| CheckoutComStoreAchInstrumentRequestInput
	| CheckoutComStoreBacsInstrumentRequestInput;

/** Ordered list of store instrument request types used for discriminators */
export type CheckoutComStoreInstrumentRequestTypeInput =
	| 'bacs'
	| 'bank_account'
	| 'card'
	| 'token'
	| 'sepa'
	| 'ach';

/** Store bank account details */
export type CheckoutComStoreSepaInstrumentRequestInput = {
	/** The type of instrument. `sepa` payment instruments. */
	type?: CheckoutComStoreInstrumentRequestTypeInput & 'sepa';
	/** The details of the mandate */
	instrument_data: {
		/** The type of mandate. */
		type?: 'Core' | 'B2B';
		/** The International Bank Account Number (IBAN) of the account. */
		account_number: string;
		/** The country of the account. */
		country: string;
		/** The currency of the account. */
		currency: string;
		/** The type of payment. `recurring` or `regular`. */
		payment_type: 'recurring' | 'regular';
		/** The mandate ID. If a mandate ID is not provided, a new, random mandate ID will be generated. */
		mandate_id?: string;
		/** The date on which the mandate was signed, in the format 'yyyy-MM-dd'. Required if `mandate_id` is provided. Ignored and set as the current date if `mandate_id` is not provided. */
		date_of_signature?: string;
	};
	/** The account holder details */
	account_holder: {
		/** The first name of the account holder */
		first_name: string;
		/** The last name of the account holder */
		last_name: string;
		/** The billing address of the account holder */
		billing_address: {
			/** The first line of the address. */
			address_line1: string;
			/** The street number. If no number, pass "w/n". */
			address_line2: string;
			/** The address city. */
			city: string;
			/** The address zip/postal code. */
			zip: string;
			/** The two-letter ISO country code of the address. */
			country: string;
		};
		/** The legal name of a registered company that holds the account. */
		company_name?: string;
		/** The type of account holder. */
		type?: 'individual' | 'corporate';
	};
	customer?: CheckoutComStoreCustomerInstrumentRequestInput;
};

/** Store token details */
export type CheckoutComStoreTokenInstrumentRequestInput = {
	/** The type of instrument */
	type: CheckoutComStoreInstrumentRequestTypeInput & 'token';
	/** The Checkout.com token */
	token: string;
	account_holder?: CheckoutComStoreAccountHolderTokenRequestInput;
	customer?: CheckoutComStoreCustomerInstrumentRequestInput;
	/** Your own key-value pairs to store with the payment instrument. If you provide `metadata` with at least one key-value pair, it replaces any metadata attached to the token. If you do not provide `metadata`, or you provide an empty object (`{}`), the token's metadata is used. The two objects are… */
	metadata?: CheckoutComInstrumentMetadataInput;
};

/** The details of the subscription. */
export type CheckoutComSubscriptionInput = {
	/** The ID or reference linking a series of recurring payments together. */
	id?: string;
};

/** The Swish payment method's details and configuration. */
export type CheckoutComSwishInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		/** The account holder's details. */
		account_holder?: {
			/** The account holder's first name. */
			first_name?: string;
			/** The account holder's last name. */
			last_name?: string;
		};
	};

/** The Tabby payment method's details and configuration. */
export type CheckoutComTabbyInput = CheckoutComPaymentSetupPaymentMethodInput &
	CheckoutComPaymentMethodInitializationInput & {
		/** The available payment types for Tabby (For example, `installments`). */
		payment_types?: Array<string>;
	};

/** The Tamara payment method's details and configuration. */
export type CheckoutComTamaraInput = CheckoutComPaymentSetupPaymentMethodInput &
	CheckoutComPaymentMethodInitializationInput & {
		/** Risk signals about the customer, forwarded to Tamara with the payment. */
		risk_assessment?: {
			/** Specifies whether the customer is a premium customer. */
			premium_customer?: boolean;
			/** The customer's risk score. */
			risk_score?: number;
			/** The number of orders the customer has made in the last 24 hours. */
			order_count_last24h?: number;
			/** The number of devices linked to the customer. */
			linked_device_count?: number;
		};
	};

/** ISO 8601 timestamp */
export type CheckoutComTimestampInput = string;

/** The TNG payment method's details and configuration. */
export type CheckoutComTngInput = CheckoutComPaymentSetupPaymentMethodInput &
	Record<string, CheckoutComJsonValue>;

/** The Apple Pay payment token */
export type CheckoutComTokenDataInput = {
	/** Version information about the payment token. The token uses `EC_v1` for ECC-encrypted data, and `RSA_v1` for RSA-encrypted data */
	version?: string;
	/** Encrypted payment data. Base64 encoded as a string */
	data?: string;
	/** Signature of the payment and header data. The signature includes the signing certificate, its intermediate CA certificate, and information about the signing algorithm */
	signature?: string;
	/** Additional version-dependent information used to decrypt and verify the payment */
	header?: Record<string, CheckoutComJsonValue>;
};

export type CheckoutComTrackingInfoInput = {
	/** Name of the shipping company for the return shipment (as specific as possible). */
	return_shipping_company?: string;
	/** Tracking number for the return shipment. */
	return_tracking_number?: string;
	/** URL where the customer can track the return shipment. */
	return_tracking_uri?: string;
	/** Name of the shipping company (as specific as possible) */
	shipping_company?: string;
	/** Tracking number for the shipment. */
	tracking_number?: string;
	/** URI where the customer can track their shipment. */
	tracking_uri?: string;
};

/** The object representing the destination of the funds involved in the transfer. */
export type CheckoutComTransferDestinationInput = {
	/** The identifier representing the destination of the funds. Currently this should be an entity ID. */
	id?: string;
};

/** The object representing the source of the funds involved in the transfer. */
export type CheckoutComTransferSourceInput = {
	/** The identifier representing the source of the funds. Currently this should be an entity ID. */
	id?: string;
	/** The amount to be transferred, in the minor unit of the currency (which is represented by the `id` and, optionally, the `currency` property) */
	amount?: number;
	/** The currency that the transfer should be made in. This should be a currency supported by both the source and destination of the transfer. */
	currency?: string;
};

/** The type of transfer */
export type CheckoutComTransferTypeInput =
	| 'commission'
	| 'promotion'
	| 'refund';

/** The TrueMoney payment method's details and configuration. */
export type CheckoutComTrueMoneyInput =
	CheckoutComPaymentSetupPaymentMethodInput &
		Record<string, CheckoutComJsonValue>;

export type CheckoutComUnreferencedRefundRequestInput = {
	/** The source of the unreferenced refund. */
	source: {
		/** The unreferenced refund source type. */
		type: 'currency_account';
		/** The ID of the currency account that will fund the unreferenced refund. */
		id: string;
	};
	destination: CheckoutComUnreferencedRefundRequestDestinationInput;
	/** Additional details about the unreferenced refund instruction. */
	instruction?: {
		/** Required if `processing.processing_speed` is `fast`. Value of this field should be based on the destination card scheme: For Visa, use `MI`. For Mastercard, use `C60`. */
		funds_transfer_type?: string;
		/** The purpose of the unreferenced refund. This field is required if the card's `issuer_country` is one of: `AR` (Argentina); `BD` (Bangladesh); `CL` (Chile); `CO` (Colombia); `EG` (Egypt); `IN` (India); `MX` (Mexico). To view a card's `issuer_country`, [retrieve the card's… */
		purpose?:
			| 'family_support'
			| 'expatriation'
			| 'travel_and_tourism'
			| 'education'
			| 'medical_treatment'
			| 'emergency_need'
			| 'leisure'
			| 'savings'
			| 'gifts'
			| 'donations'
			| 'financial_services'
			| 'it_services'
			| 'investment'
			| 'insurance'
			| 'loan_payment'
			| 'pension'
			| 'royalties'
			| 'other'
			| 'income';
	};
	/** The amount in minor currency */
	amount: CheckoutComAmountInput & CheckoutComJsonValue;
	/** The three-letter ISO currency code of the payment. */
	currency: string;
	/** The type of the payment */
	payment_type: 'UnreferencedRefund';
	/** The processing channel identifier */
	processing_channel_id: string;
	/** An internal reference you can later use to identify this payment */
	reference?: string;
	/** A set of key-value pairs that you can attach to the refund request. It can be useful for storing additional information in a structured format. Note: This object only allows one level of depth, so cannot accept non-primitive data types such as objects or arrays. */
	metadata?: Record<string, CheckoutComJsonValue>;
	/** The previous related payment identifier. This could be the ID of the payment that you want to refund. */
	previous_payment_id?: string;
	segment?: CheckoutComSegmentInput;
	partners?: CheckoutComPartnersInput;
	/** Returns information related to the processing of the payment. */
	processing?: {
		/** The speed at which the unreferenced refund is processed. Only applicable for unreferenced refunds. */
		processing_speed?: 'fast';
	};
};

/** The unreferenced refund destination account holder. */
export type CheckoutComUnreferencedRefundRequestAccountHolderInput =
	| CheckoutComUnreferencedRefundRequestIndividualAccountHolderInput
	| CheckoutComUnreferencedRefundRequestCorporateAccountHolderInput
	| CheckoutComUnreferencedRefundRequestGovernmentAccountHolderInput;

/** The unreferenced refund destination account holder's details. */
export type CheckoutComUnreferencedRefundRequestCorporateAccountHolderInput = {
	/** The type of account receiving the unreferenced refund. */
	type: string;
	/** The corporate account holder's company name. This must be a valid legal name. The following formats for the `company_name` value will return a [field validation error](https://www.checkout.com/docs/developer-resources/codes/error-codes#Field_validation_errors): a single character; all… */
	company_name: string;
	/** The account holder's billing address. If your company is incorporated in the United States, this field is required for all unreferenced refunds you perform. */
	billing_address?: {
		/** The first line of the address. */
		address_line1?: string;
		/** The second line of the address. */
		address_line2?: string;
		/** The address city. */
		city?: string;
		/** The address state. */
		state?: string;
		/** The address ZIP or postal code. You must provide US ZIPs in the format `00000`, or `00000-0000`. */
		zip?: string;
		/** The address country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country?: string;
	};
	/** The account holder's phone number. */
	phone?: {
		/** The international dialing code for the account holder's address `country`, as an [ITU-T E.164 code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country_code: string;
		/** The digits of the phone number, not including the `country_code`. */
		number: string;
	};
	/** The account holder's identification. Providing identification details for the unreferenced refund recipient increases the likelihood of a successful unreferenced refund. */
	identification?: {
		/** The type of identification for the account holder. */
		type:
			| 'passport'
			| 'driving_license'
			| 'national_id'
			| 'company_registration'
			| 'tax_id';
		/** The account holder's identification number. */
		number: string;
		/** If applicable, the country that issued the account holder's identification, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). Providing `issuing_country` increases the likelihood of a successful identity verification. */
		issuing_country?: string;
		/** If applicable, the expiration date of the account holder's identification, in the format `YYYY-MM-DD`. Providing `date_of_expiry` increases the likelihood of a successful identity verification. */
		date_of_expiry?: string;
	};
	/** The account holder's email address. */
	email?: string;
};

/** The destination of the unreferenced refund. */
export type CheckoutComUnreferencedRefundRequestDestinationInput =
	| CheckoutComUnreferencedRefundRequestDestinationTypeTokenInput
	| CheckoutComUnreferencedRefundRequestDestinationTypeIdInput
	| CheckoutComUnreferencedRefundRequestDestinationTypeCardInput
	| CheckoutComUnreferencedRefundRequestDestinationTypeNetworkTokenInput;

/** The destination of the unreferenced refund. */
export type CheckoutComUnreferencedRefundRequestDestinationTypeCardInput = {
	/** The unreferenced refund destination type. */
	type: string;
	/** The card number. */
	number: string;
	/** The card's expiration month. */
	expiry_month: number;
	/** The card's expiration year. */
	expiry_year: number;
	account_holder: CheckoutComUnreferencedRefundRequestNameRequiredAccountHolderInput;
};

/** The destination of the unreferenced refund. */
export type CheckoutComUnreferencedRefundRequestDestinationTypeIdInput = {
	/** The unreferenced refund destination type. */
	type: string;
	/** The payment source ID. This will be an ID with the prefix `src_`. */
	id: string;
	account_holder?: CheckoutComUnreferencedRefundRequestAccountHolderInput;
};

/** The destination of the unreferenced refund. */
export type CheckoutComUnreferencedRefundRequestDestinationTypeNetworkTokenInput =
	{
		/** The unreferenced refund destination type. */
		type: string;
		/** The network token's Primary Account Number (PAN). */
		token: string;
		/** The network token's expiration month. */
		expiry_month: number;
		/** The network token's expiration year. */
		expiry_year: number;
		/** The network token type. */
		token_type: 'vts' | 'mdes' | 'applepay' | 'googlepay';
		/** The network token's Base64-encoded cryptographic identifier (TAVV). The cryptogram is used by card schemes to validate the token verification result. */
		cryptogram?: string;
		/** The network token's Electronic Commerce Indicator (ECI) security level. */
		eci?: string;
		account_holder: CheckoutComUnreferencedRefundRequestNameRequiredAccountHolderInput;
	};

/** The destination of the unreferenced refund. */
export type CheckoutComUnreferencedRefundRequestDestinationTypeTokenInput = {
	/** The unreferenced refund destination type. */
	type: string;
	/** The Checkout.com card token ID. This will be an ID with the prefix `tok_`. */
	token: string;
	account_holder?: CheckoutComUnreferencedRefundRequestAccountHolderInput;
};

/** The unreferenced refund destination account holder's details. */
export type CheckoutComUnreferencedRefundRequestGovernmentAccountHolderInput = {
	/** The type of account receiving the unreferenced refund. */
	type: string;
	/** The account holder's company name. This must be a valid legal name. The following formats for the `company_name` value will return a [field validation error](https://www.checkout.com/docs/developer-resources/codes/error-codes#Field_validation_errors): a single character; all non-alphabetic… */
	company_name: string;
	/** The account holder's billing address. If your company is incorporated in the United States, this field is required for all unreferenced refunds you perform. */
	billing_address?: {
		/** The first line of the address. */
		address_line1?: string;
		/** The second line of the address. */
		address_line2?: string;
		/** The address city. */
		city?: string;
		/** The address state. */
		state?: string;
		/** The address ZIP or postal code. You must provide United States ZIPs in the format `00000`, or `00000-0000`. */
		zip?: string;
		/** The address country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country?: string;
	};
	/** The account holder's phone number. */
	phone?: {
		/** The international dialing code for the account holder's address `country`, as an [ITU-T E.164 code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country_code: string;
		/** The digits for the phone number, not including the `country_code`. */
		number: string;
	};
	/** The account holder's identification. Providing identification details for the unreferenced refund recipient increases the likelihood of a successful unreferenced refund. */
	identification?: {
		/** The type of identification for the account holder. */
		type:
			| 'passport'
			| 'driving_license'
			| 'national_id'
			| 'company_registration'
			| 'tax_id';
		/** The account holder's identification number. */
		number: string;
		/** If applicable, the country that issued the account holder's identification, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). Providing `issuing_country` increases the likelihood of a successful identity verification. */
		issuing_country?: string;
		/** If applicable, the expiration date of the account holder's identification, in the format `YYYY-MM-DD`. Providing `date_of_expiry` increases the likelihood of a successful identity verification. */
		date_of_expiry?: string;
	};
	/** The account holder's email address. */
	email?: string;
};

/** The unreferenced refund destination account holder's details. */
export type CheckoutComUnreferencedRefundRequestIndividualAccountHolderInput = {
	/** The type of account receiving the unreferenced refund. */
	type?: string;
	/** The account holder's first name. This must be a valid legal name. The following formats for the `first_name` value will return a [field validation error](https://www.checkout.com/docs/developer-resources/codes/error-codes#Field_validation_errors): a single character; all numeric characters; all… */
	first_name?: string;
	/** The account holder's middle name. */
	middle_name?: string;
	/** The account holder's last name. This must be a valid legal name. The following formats for the `last_name` value will return a [field validation error](https://www.checkout.com/docs/developer-resources/codes/error-codes#Field_validation_errors): a single character; all numeric characters; all… */
	last_name?: string;
	/** The account holder's billing address. If your company is incorporated in the United States, this field is required for all unreferenced refunds you perform. */
	billing_address?: {
		/** The first line of the address. */
		address_line1?: string;
		/** The second line of the address. */
		address_line2?: string;
		/** The address city. */
		city?: string;
		/** The address state. */
		state?: string;
		/** The address ZIP or postal code. You must provide United States ZIPs in the format `00000`, or `00000-0000`. */
		zip?: string;
		/** The address country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country?: string;
	};
	/** The account holder's phone number. */
	phone?: {
		/** The international dialing code for the account holder's address `country`, as an [ITU-T E.164 code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country_code: string;
		/** The digits for the phone number, not including the `country_code`. */
		number: string;
	};
	/** The account holder's identification. Providing identification details for the unreferenced refund recipient increases the likelihood of a successful payout. */
	identification?: {
		/** The type of identification for the account holder. */
		type:
			| 'passport'
			| 'driving_license'
			| 'national_id'
			| 'company_registration'
			| 'tax_id';
		/** The account holder's identification number. */
		number: string;
		/** If applicable, the country that issued the account holder's identification, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). Providing `issuing_country` increases the likelihood of a successful identity verification. */
		issuing_country?: string;
		/** If applicable, the expiration date of the account holder's identification, in the format `YYYY-MM-DD`. Providing `date_of_expiry` increases the likelihood of a successful identity verification. */
		date_of_expiry?: string;
	};
	/** The account holder's email address. */
	email?: string;
	/** The account holder's date of birth, in the format `YYYY-MM-DD`. */
	date_of_birth?: string;
	/** The account holder's country of birth, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
	country_of_birth?: string;
};

/** The unreferenced refund destination account holder's details. */
export type CheckoutComUnreferencedRefundRequestIndividualCardTypeAccountHolderInput =
	{
		/** The type of account receiving the unreferenced refund. */
		type: string;
		/** The account holder's first name. This must be a valid legal name. The following formats for the `first_name` value will return a [field validation error](https://www.checkout.com/docs/developer-resources/codes/error-codes#Field_validation_errors): a single character; all non-alphabetic characters. */
		first_name: string;
		/** The account holder's middle name. */
		middle_name?: string;
		/** The account holder's last name. This must be a valid legal name. The following formats for the `last_name` value will return a [field validation error](https://www.checkout.com/docs/developer-resources/codes/error-codes#Field_validation_errors): a single character; all non-alphabetic characters. */
		last_name: string;
		/** The account holder's billing address. If your company is incorporated in the United States, this field is required for all unreferenced refunds you perform. */
		billing_address?: {
			/** The first line of the address. */
			address_line1?: string;
			/** The second line of the address. */
			address_line2?: string;
			/** The address city. */
			city?: string;
			/** The address state. */
			state?: string;
			/** The address ZIP or postal code. You must provide United States ZIPs in the format `00000`, or `00000-0000`. */
			zip?: string;
			/** The address country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
			country?: string;
		};
		/** The account holder's phone number. */
		phone?: {
			/** The international dialing code for the account holder's address `country`, as an [ITU-T E.164 code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
			country_code: string;
			/** The digits for the phone number, not including the `country_code`. */
			number: string;
		};
		/** The account holder's identification. Providing identification details for the unreferenced refund recipient increases the likelihood of a successful unreferenced refund. */
		identification?: {
			/** The type of identification for the account holder. */
			type:
				| 'passport'
				| 'driving_license'
				| 'national_id'
				| 'company_registration'
				| 'tax_id';
			/** The account holder's identification number. */
			number: string;
			/** If applicable, the country that issued the account holder's identification, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). Providing `issuing_country` increases the likelihood of a successful identity verification. */
			issuing_country?: string;
			/** If applicable, the expiration date of the account holder's identification, in the format `YYYY-MM-DD`. Providing `date_of_expiry` increases the likelihood of a successful identity verification. */
			date_of_expiry?: string;
		};
		/** The account holder's email address. */
		email?: string;
		/** The account holder's date of birth, in the format `YYYY-MM-DD`. */
		date_of_birth?: string;
		/** The account holder's country of birth, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country_of_birth?: string;
	};

/** The unreferenced refund destination account holder. */
export type CheckoutComUnreferencedRefundRequestNameRequiredAccountHolderInput =
	| CheckoutComUnreferencedRefundRequestIndividualCardTypeAccountHolderInput
	| CheckoutComUnreferencedRefundRequestCorporateAccountHolderInput
	| CheckoutComUnreferencedRefundRequestGovernmentAccountHolderInput;

/** Update bank account details */
export type CheckoutComUpdateAchInstrumentRequestInput = {
	/** The type of instrument. `ach` payment instruments. */
	type?: string;
	/** The details of the bank account */
	instrument_data?: {
		/** The type of Direct Debit account */
		account_type?: 'savings' | 'checking';
		/** The account number of the Direct Debit account */
		account_number?: string;
		/** The bank code of the Direct Debit account */
		bank_code?: string;
		/** The currency of the account */
		currency?: string;
		/** The country of the account */
		country?: string;
	};
	/** The account holder details */
	account_holder?: {
		/** First name. Required for individual account holder type */
		first_name: string;
		/** Last name. Required for individual account holder type */
		last_name: string;
		/** Company name. Required for corporate account holder type */
		company_name: string;
		/** Account holder type */
		type: 'individual' | 'corporate';
	};
};

/** Update Bacs Direct Debit account details */
export type CheckoutComUpdateBacsInstrumentRequestInput = {
	/** The type of instrument. `bacs` payment instruments. */
	type?: string;
	/** The details of the Bacs Direct Debit account. */
	instrument_data?: {
		/** The account number of the Bacs Direct Debit account. */
		account_number?: string;
		/** The sort code of the Bacs Direct Debit account. */
		bank_code?: string;
		/** The country of the account, as an ISO 3166-1 alpha-2 code. */
		country?: string;
		/** The currency of the account. */
		currency?: string;
		/** The type of payment. `Recurring` or `Regular`. */
		payment_type?: 'Recurring' | 'Regular';
		/** Whether vault accepted a partial match when looking up the Bacs instrument for the supplied account details. */
		allow_partial_match?: boolean;
	};
	/** The account holder details */
	account_holder?: {
		/** The first name of the account holder */
		first_name?: string;
		/** The last name of the account holder */
		last_name?: string;
		/** The legal name of a registered company that holds the account. */
		company_name?: string;
		/** The billing address of the account holder */
		billing_address?: {
			/** The first line of the address. */
			address_line1?: string;
			/** The street number. If no number, pass "w/n". */
			address_line2?: string;
			/** The address city. */
			city?: string;
			/** The address zip/postal code. */
			zip?: string;
			/** The two-letter ISO country code of the address. */
			country?: string;
		};
		/** The type of account holder. */
		type?: 'individual' | 'corporate';
	};
};

/** Update bank account details */
export type CheckoutComUpdateBankInstrumentRequestInput = {
	/** The type of instrument. `bank_account` payment instruments. */
	type?: string;
	/** The type of account */
	account_type?: 'savings' | 'current' | 'cash';
	/** Number (which can contain letters) that identifies the account */
	account_number?: string;
	/** Code that identifies the bank */
	bank_code?: string;
	/** Code that identifies the bank branch */
	branch_code?: string;
	/** Internationally agreed standard for identifying bank account */
	iban?: string;
	/** The combination of bank code and/or branch code and account number */
	bban?: string;
	/** 8 or 11 character code which identifies the bank or bank branch */
	swift_bic?: string;
	/** The three-letter ISO currency code of the account's currency */
	currency?: string;
	/** The two-letter ISO country code of where the account is based */
	country?: string;
	/** The ID of the primary processing channel this instrument is intended to be used for */
	processing_channel_id?: string;
	account_holder?: CheckoutComAccountHolderInput;
	bank?: CheckoutComBankDetailsInput;
	customer?: CheckoutComUpdateCustomerRequestInput;
	/** Replaces the metadata stored with the payment instrument. The object you provide replaces the existing metadata in full. Individual keys are not merged, so to change a single key, provide the full object with that key updated. To remove all metadata, provide an empty object (`{}`). If you do not… */
	metadata?: CheckoutComNullableInstrumentMetadataInput;
};

/** The account holder details */
export type CheckoutComUpdateCardAccountHolderInput = {
	/** The first name of the account holder */
	first_name?: string;
	/** The last name of the account holder */
	last_name?: string;
	/** The billing address of the account holder */
	billing_address?: CheckoutComAddressInput;
	/** The phone number of the account holder */
	phone?: CheckoutComPhoneNumberInput;
};

/** Update bank account details */
export type CheckoutComUpdateCardInstrumentRequestInput = {
	/** The type of instrument. `card` payment instruments. */
	type?: string;
	/** The expiry month of the card */
	expiry_month?: number;
	/** The expiry year of the card */
	expiry_year?: number;
	/** Name of the cardholder */
	name?: string;
	account_holder?: CheckoutComUpdateCardAccountHolderInput;
	customer?: CheckoutComUpdateCustomerRequestInput;
	/** Replaces the metadata stored with the payment instrument. The object you provide replaces the existing metadata in full. Individual keys are not merged, so to change a single key, provide the full object with that key updated. To remove all metadata, provide an empty object (`{}`). If you do not… */
	metadata?: CheckoutComNullableInstrumentMetadataInput;
};

/** The customer's details */
export type CheckoutComUpdateCustomerRequestInput = {
	/** The identifier of an existing customer */
	id?: string;
	/** If true, sets this instrument as the default for the customer */
	default?: boolean;
};

/** The type of instrument to be updated */
export type CheckoutComUpdateInstrumentRequestInput =
	| CheckoutComUpdateCardInstrumentRequestInput
	| CheckoutComUpdateBankInstrumentRequestInput
	| CheckoutComUpdateSepaInstrumentRequestInput
	| CheckoutComUpdateAchInstrumentRequestInput
	| CheckoutComUpdateBacsInstrumentRequestInput;

export type CheckoutComUpdateScheduleRequestInput = {
	/** The three-letter ISO currency code of the account's currency. */
	ISO?: {
		/** Indicates the status of the payout schedule. */
		enabled?: boolean;
		/** Minimum available balance on the account to do a payout. If the balance is less than the threshold, then the payout instruction will not send. */
		threshold?: number;
		/** The ID of the platforms payment instrument used for payouts on this schedule. */
		payment_instrument_id?: string;
		/** Information about how often the schedule takes place. */
		recurrence?: {
			frequency: string;
		};
	};
};

export type CheckoutComUpdateScheduleRequestIsvInput = {
	/** The three-letter ISO currency code of the account's currency. */
	ISO?: {
		/** Indicates whether the payout schedule is enabled. */
		enabled: boolean;
		/** The minimum balance, in the minor units of the schedule's currency, required for a payout to take place. If the sub-entity's available balance is below the `threshold`, Checkout.com does not send the payout instruction. Defaults to `0` if you do not set it. */
		threshold?: number;
		/** The amount, in the minor units of the schedule's currency, to retain in the sub-entity's available balance. Checkout.com pays out only the funds above the `balance_minimum`, and generates no payout otherwise. Defaults to `0` if you do not set it. */
		balance_minimum?: number | null;
		/** Indicates whether to carry forward any balance below the configured minimum to the next payout. Defaults to `false` if you do not set it. */
		carry_forward_enabled?: boolean | null;
		/** The ID of the platforms payment instrument used as the payout destination. Optional for SaaS sellers. If included, it must reference a verified payment instrument, otherwise the request fails. */
		payment_instrument_id?: string;
		/** Information about how often the schedule takes place. */
		recurrence: {
			frequency: string;
		};
	};
};

/** Update bank account details */
export type CheckoutComUpdateSepaInstrumentRequestInput = {
	/** The type of instrument. `sepa` payment instruments. */
	type?: string;
	/** The details of the mandate */
	instrument_data?: {
		/** The type of mandate. */
		type?: 'Core' | 'B2B';
		/** The International Bank Account Number (IBAN) of the account. */
		account_number: string;
		/** The country of the account. */
		country: string;
		/** The currency of the account. */
		currency: string;
		/** The type of payment. `recurring` or `regular`. */
		payment_type: 'recurring' | 'regular';
		/** The mandate ID. If a mandate ID is not provided, a new, random mandate ID will be generated. */
		mandate_id?: string;
		/** The date on which the mandate was signed, in the format 'yyyy-MM-dd'. Required if `mandate_id` is provided. Ignored and set as the current date if `mandate_id` is not provided. */
		date_of_signature?: string;
	};
	/** The account holder details */
	account_holder?: {
		/** The first name of the account holder */
		first_name: string;
		/** The last name of the account holder */
		last_name: string;
		/** The billing address of the account holder */
		billing_address: {
			/** The first line of the address. */
			address_line1: string;
			/** The street number. If no number, pass "w/n". */
			address_line2: string;
			/** The address city. */
			city: string;
			/** The address zip/postal code. */
			zip: string;
			/** The two-letter ISO country code of the address. */
			country: string;
		};
		/** The legal name of a registered company that holds the account. */
		company_name?: string;
		/** The type of account holder. */
		type?: 'individual' | 'corporate';
	};
};

/** The WeChatPay payment method's details and configuration. */
export type CheckoutComWeChatPayInput =
	CheckoutComPaymentSetupPaymentMethodInput & {
		/** The WeChat Pay product type that determines how the customer completes the payment. This can be one of: `qr_code`; `in_app`; `official_account`; `mini_program`. */
		product_type?: string;
		/** The customer's WeChat identifier. Required when `product_type` is `official_account` or `mini_program`. */
		open_id?: string;
	};

/** The workflow action */
export type CheckoutComAddUpdateWorkflowActionRequestInput =
	CheckoutComWebhookActionInput & {
		type?: 'webhook';
	};

/** The workflow condition */
export type CheckoutComAddUpdateWorkflowConditionRequestInput =
	| (CheckoutComEventConditionInput & {
			type?: 'event';
	  })
	| (CheckoutComEntityConditionInput & {
			type?: 'entity';
	  })
	| (CheckoutComProcessingChannelConditionInput & {
			type?: 'processing_channel';
	  });

/** The condition that filters, based on the NAS entity. It does not apply to MBC accounts. */
export type CheckoutComEntityConditionInput = {
	/** The type of the workflow condition */
	type: string;
	entities: CheckoutComSourceEntityHashmapInput;
};

/** Condition that enables a source */
export type CheckoutComEventConditionInput = {
	/** The type of the workflow condition */
	type: string;
	events: CheckoutComSourceEventsHashmapInput;
};

/** The action that sends a webhook */
export type CheckoutComPatchWebhookActionInput = {
	/** The workflow action identifier needed to update an existing action ID. Do not include this property if you want to add a new action. */
	workflow_action_id?: string;
	/** The type of workflow action */
	type: string;
	/** Your webhook endpoint URL */
	url: string;
	/** The optional [HTTP headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers) added to the request */
	headers?: Record<string, string>;
	/** Used to produce a signature of the webhook contents that will be included in the `Cko-Signature` header. On receipt of a webhook, you can compute this value to validate its authenticity. */
	signature?: {
		/** The signing method, defaults to `HMACSHA256` */
		method?: string;
		/** The key used the sign the webhook */
		key: string;
	};
};

/** The workflow action */
export type CheckoutComPatchWorkflowActionInput =
	CheckoutComPatchWebhookActionInput;

/** Condition that filters based on the NAS processing channel. It's not applicable for MBC accounts */
export type CheckoutComProcessingChannelConditionInput = {
	/** The type of the workflow condition */
	type: string;
	processing_channels: CheckoutComSourceProcessingChannelHashmapInput;
};

export type CheckoutComReflowEventsByEventAndWorkflowIdsInput = {
	/** A list of IDs for the events you want reflowed. */
	events: Array<string>;
	/** A list of IDs for the workflows whose actions you want to retrigger. */
	workflows?: Array<string>;
};

export type CheckoutComReflowEventsBySubjectAndWorkflowIdsInput = {
	/** A list of subject IDs (for example, payment IDs and disputes IDs). The events associated with these subjects will be reflowed. */
	subjects: Array<string>;
	/** A list of IDs for the workflows whose actions you want to retrigger. */
	workflows?: Array<string>;
};

/** ent_axclravnqf5u5ejkweijnp5zc4 */
export type CheckoutComSourceEntityHashmapInput = Array<string>;

export type CheckoutComSourceEventsHashmapInput = Record<string, Array<string>>;

/** pc_axclravnqf5u5ejkweijnp5zc4 */
export type CheckoutComSourceProcessingChannelHashmapInput = Array<string>;

/** Action that sends a webhook */
export type CheckoutComWebhookActionInput = {
	/** The type of workflow action */
	type: string;
	/** Your webhook endpoint URL */
	url: string;
	/** Optional [HTTP headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers) added to the request */
	headers?: Record<string, string>;
	/** Used to produce a signature of the webhook contents that will be included in the `Cko-Signature` header. This value can be computed by you on receipt of a webhook to validate its authenticity. */
	signature?: {
		/** The signing method used to sign the webhook. If no value is specified, the value defaults to `HMAC SHA256`. */
		method?: string;
		/** The key used to sign the webhook */
		key: string;
	};
};

/** The workflow action */
export type CheckoutComWorkflowActionInput = CheckoutComWebhookActionInput;

/** The workflow condition */
export type CheckoutComWorkflowConditionInput =
	| CheckoutComEventConditionInput
	| CheckoutComEntityConditionInput
	| CheckoutComProcessingChannelConditionInput;

/** Store a previously tokenized instrument */
export type CheckoutCom01PaymentResponseIndividualSender = {
	/** The type of sender */
	type?: string | null;
	/** The sender's reference for the payout */
	reference?: string | null;
	/** The sender's first name */
	first_name?: string | null;
	/** The sender's last name */
	last_name?: string | null;
	/** The sender's address */
	address?: CheckoutComAddress | null;
};

/** Store a previously tokenized instrument */
export type CheckoutCom01PayoutRequestIndividualAccountHolder = {
	/** The type of the legal account holder. */
	type?: string | null;
	/** The legal first name of the account holder. */
	first_name?: string | null;
	/** The legal last name of the account holder. */
	last_name?: string | null;
	/** The legal account holder's tax number or reference. */
	tax_id?: string | null;
	/** The account holder's date of birth in a `YYYY-MM-DD` format. Strongly recommended where available. */
	date_of_birth?: string | null;
	/** The two-letter ISO country code of the account holder's country of birth. */
	country_of_birth?: string | null;
	/** The account holder's residential status. */
	residential_status?: string | null;
	/** The current billing address associated with the destination account. Required for payouts to individuals. Strongly recommended when available. For SEPA payouts, if you provide a billing address, you must include `city` as well as `country`. SEPA payouts with an address that does not include a… */
	billing_address?: CheckoutComAddress | null;
	/** The phone number of the account holder. */
	phone?: CheckoutComPhoneNumber | null;
	/** The account holder's government document identification. For example, the social security number (SSN). */
	identification?: {
		/** The document type */
		type?: string | null;
		/** The country where the document was issued */
		issuing_country?: string | null;
		/** The document number */
		number?: string | null;
	} | null;
};

/** Store a previously tokenized instrument */
export type CheckoutCom02PaymentResponseCorporateSender = {
	/** The type of sender */
	type?: string | null;
	/** The sender's reference for the payout */
	reference?: string | null;
	/** The sender's company name */
	company_name?: string | null;
	/** The sender's address */
	address?: CheckoutComAddress | null;
};

/** Store a previously tokenized instrument */
export type CheckoutCom02PayoutRequestCorporateAccountHolder = {
	/** The type of the legal account holder. */
	type?: string | null;
	/** The full legal name of a registered company that holds the account. */
	company_name?: string | null;
	/** The legal account holder's tax number or reference. */
	tax_id?: string | null;
	/** The current billing address associated with the destination account. Strongly recommended when available. For SEPA payouts, if you provide a billing address, you must include `city` as well as `country`. SEPA payouts with an address that does not include a city may be rejected. */
	billing_address?: CheckoutComAddress | null;
};

/** Store a previously tokenized instrument */
export type CheckoutCom03PaymentResponseInstrumentSender = {
	/** The type of sender */
	type?: string | null;
	/** The sender's reference for the payout */
	reference?: string | null;
};

/** Store a previously tokenized instrument */
export type CheckoutCom03PayoutRequestGovernmentAccountHolder = {
	/** The type of the legal account holder. */
	type?: string | null;
	/** The full legal name of a registered company that holds the account. */
	company_name?: string | null;
	/** The legal account holder's tax number or reference. */
	tax_id?: string | null;
	/** The current billing address associated with the destination account. Strongly recommended when available. For SEPA payouts, if you provide a billing address, you must include `city` as well as `country`. SEPA payouts with an address that does not include a city may be rejected. */
	billing_address?: CheckoutComAddress | null;
};

export type CheckoutCom3dsData = {
	/** Indicates whether this was a 3D Secure payment downgraded to non-3D Secure (when `attempt_n3d` is specified) */
	downgraded?: boolean | null;
	/** Indicates the 3D Secure enrollment status of the issuer `Y` - Issuer enrolled; `N` - Customer not enrolled; `U` - Unknown. */
	enrolled?: string | null;
	/** Verification to ensure the integrity of the response */
	signature_valid?: string | null;
	authentication_response?: CheckoutComResponseCode | null;
	/** The response from the Directory Server (DS) or Access Control Server (ACS), which provides information on why you received the given `authentication_response` value. This field is only returned as a result of a 3DS2 authentication, and only if the returned `authentication_response` value was not… */
	authentication_status_reason?: string | null;
	/** Base64 encoded cryptographic identifier (CAVV) used by the card schemes to validate the integrity of the 3D secure payment data */
	cryptogram?: string | null;
	/** Unique identifier for the transaction assigned by the MPI */
	xid?: string | null;
	/** The Electronic Commerce Indicator (ECI) security level returned in the payment's authentication response. */
	eci?: string | null;
	/** Indicates the version of 3D Secure that was used for authentication */
	version?: string | null;
	/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide */
	exemption?: string | null;
	/** Specifies the applied exemption during 3DS authentication */
	exemption_applied?: string | null;
	/** Indicates whether this session involved a challenge. This will only be set after communication with the scheme is finished. */
	challenged?: boolean | null;
	/** Indicates the reason why the payment was upgraded to 3D Secure. */
	upgrade_reason?: string | null;
	/** The details of the trusted listing status of the merchant */
	trusted_listing?: CheckoutComTrustedListing | null;
};

export type CheckoutCom3dsEnrollmentData = {
	/** Indicates whether this was a 3D Secure payment downgraded to non-3D-Secure (when `attempt_n3d` is specified) */
	downgraded?: boolean | null;
	/** Indicates the 3D Secure enrollment status of the issuer `Y` - Issuer enrolled; `N` - Customer not enrolled; `U` - Unknown. */
	enrolled?: string | null;
	/** Indicates the reason why the payment was upgraded to 3D Secure. */
	upgrade_reason?: string | null;
};

/** Contains information about the accommodation booked by the customer. */
export type CheckoutComAccommodationData = Array<{
	/** For lodging, contains the lodging name that appears on the storefront/customer receipts. For cruise, contains the ship name booked for the cruise. */
	name?: string | null;
	/** A unique identifier for the booking. */
	booking_reference?: string | null;
	/** For lodging, contains the actual or scheduled date the guest checked-in. For cruise, contains the cruise departure date also known as sail date. */
	check_in_date?: string | null;
	/** For lodging, contains the actual or scheduled date the guest checked-out. For cruise, contains the cruise return date also known as sail end date. */
	check_out_date?: string | null;
	/** The address details of the accommodation. */
	address?: {
		/** The first line of the address. */
		address_line1?: string | null;
		/** The postal code for the address. */
		zip?: string | null;
	} | null;
	/** The state or province of the address country (ISO 3166-2 code of up to two alphanumeric characters). */
	state?: string | null;
	/** The ISO country code of the address. */
	country?: string | null;
	/** The address city. */
	city?: string | null;
	/** The total number of rooms booked for the accommodation. */
	number_of_rooms?: number | null;
	/** Contains information about the guests staying at the accommodation. */
	guests?: Array<{
		/** The first name of the guest. */
		first_name?: string | null;
		/** The last name of the guest. */
		last_name?: string | null;
		/** The date of birth of the guest. */
		date_of_birth?: string | null;
	}> | null;
	/** Contains information about the rooms booked by the customer. */
	room?: Array<{
		/** For lodging, contains the nightly rate for one room. For cruise, contains the total cost of the cruise. */
		rate?: string | null;
		/** For lodging, contains the number of nights charged at the rate provided in the rate field. For cruise, contains the length of the cruise in days. */
		number_of_nights_at_room_rate?: string | null;
	}> | null;
	/** The property's phone information. */
	property_phone?: Array<{
		/** The property's phone country code. */
		country_code?: string | null;
		/** The property's phone number. */
		number?: string | null;
	}> | null;
	/** The customer service phone information. */
	customer_service_phone?: Array<{
		/** The customer service phone country code. */
		country_code?: string | null;
		/** The customer service phone number. */
		number?: string | null;
	}> | null;
}>;

/** Account Funding Transaction */
export type CheckoutComAccountFundingTransaction = {
	/** Describes whether the card is eligible for Account Funding Transactions */
	aft_indicator?: {
		pull_funds?: CheckoutComPullFunds | null;
	} | null;
};

/** The bank account holder details. Having accurate and complete data improves payout performance (increases success rate and the prevents delays). */
export type CheckoutComAccountHolder =
	| CheckoutCom01PayoutRequestIndividualAccountHolder
	| CheckoutCom03PayoutRequestGovernmentAccountHolder
	| CheckoutCom02PayoutRequestCorporateAccountHolder;

/** The account holder details */
export type CheckoutComAccountHolderEps = {
	/** The first name of the account holder */
	first_name?: string | null;
	/** The last name of the account holder */
	last_name?: string | null;
};

/** The account holder details */
export type CheckoutComAccountHolderResponse = {
	/** The account holder's first name. */
	first_name?: string | null;
	/** The account holder's last name. */
	last_name?: string | null;
	/** The account holder's billing address. */
	billing_address?: CheckoutComAddress | null;
	/** The account holder's phone number. */
	phone?: CheckoutComPhoneNumber | null;
};

/** The client and entity details. */
export type CheckoutComAccountResponse = {
	/** The client ID. */
	client_id?: string | null;
	/** The entity ID. */
	entity_id?: string | null;
};

/** The ACH payment method's details and configuration. */
export type CheckoutComAch = CheckoutComPaymentSetupPaymentMethod & {
	/** The type of Direct Debit account. */
	account_type?: string | null;
	/** The account holder details. */
	account_holder?: {
		/** The type of account holder. */
		type?: string | null;
		/** The first name of the account holder. */
		first_name?: string | null;
		/** The last name of the account holder. */
		last_name?: string | null;
		/** The legal name of a registered company that holds the account. */
		company_name?: string | null;
		/** The account holder's date of birth. */
		date_of_birth?: string | null;
		/** The account holder's government document identification, for example a Social Security Number (SSN). */
		identification?: {
			/** The document type. */
			type?: string | null;
			/** The country where the document was issued. */
			issuing_country?: string | null;
			/** The document number. */
			number?: string | null;
		} | null;
	} | null;
	/** The account number of the Direct Debit account. */
	account_number?: string | null;
	/** The bank code of the Direct Debit account. */
	bank_code?: string | null;
	/** The two-letter ISO country code of the bank account. */
	country?: string | null;
};

/** The action identifier */
export type CheckoutComActionId = string;

export type CheckoutComAddress = {
	/** The first line of the address. */
	address_line1?: string | null;
	/** The second line of the address. For SEPA payments, this value has a maximum length of 10 characters. */
	address_line2?: string | null;
	/** The address city. */
	city?: string | null;
	/** The state or province of the address country ISO 3166-2 code (for example: CA for California in the United States). */
	state?: string | null;
	/** The address zip or postal code. */
	zip?: string | null;
	/** The two-letter ISO country code of the address. */
	country?: string | null;
};

/** Information about the payment aggregator. */
export type CheckoutComAggregator = {
	/** The sub-merchant ID. */
	sub_merchant_id?: string | null;
	/** The Visa identifier for the payment aggregator. */
	aggregator_id_visa?: string | null;
	/** The Mastercard identifier for the payment aggregator. */
	aggregator_id_mc?: string | null;
};

/** Contains information about the airline ticket and flights booked by the customer. */
export type CheckoutComAirlineData = Array<{
	/** Contains information about the airline ticket. */
	ticket?: {
		/** The ticket's unique identifier. */
		number?: string | null;
		/** Date the airline ticket was issued. */
		issue_date?: string | null;
		/** Carrier code of the ticket issuer. */
		issuing_carrier_code?: string | null;
		/** C = Car rental reservation, A = Airline flight reservation, B = Both car rental and airline flight reservations included, N = Unknown. */
		travel_package_indicator?: string | null;
		/** The name of the travel agency. */
		travel_agency_name?: string | null;
		/** The unique identifier from IATA or ARC for the travel agency that issues the ticket. */
		travel_agency_code?: string | null;
	} | null;
	/** Contains information about the passenger(s) on the flight. */
	passenger?: Array<{
		/** The passenger's first name. */
		first_name?: string | null;
		/** The passenger's last name. */
		last_name?: string | null;
		/** The passenger's date of birth. */
		date_of_birth?: string | null;
		/** Contains information about the passenger's address. */
		address?: {
			/** The two-letter ISO country code of the passenger's country residence. */
			country?: string | null;
		} | null;
	}> | null;
	/** Contains information about the flight leg(s) booked by the customer. */
	flight_leg_details?: Array<{
		/** The flight identifier. */
		flight_number?: string | null;
		/** The IATA 2-letter accounting code (PAX) that identifies the carrier. This field is required if the airline data includes leg details. */
		carrier_code?: string | null;
		/** A one-letter travel class identifier. The following are common: F = First class, J = Business class, Y = Economy class, W = Premium economy. */
		class_of_travelling?: string | null;
		/** The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details. */
		departure_airport?: string | null;
		/** The date of the scheduled take off. */
		departure_date?: string | null;
		/** The time of the scheduled take off. */
		departure_time?: string | null;
		/** The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details. */
		arrival_airport?: string | null;
		/** A one-letter code that indicates whether the passenger is entitled to make a stopover. Can be a space, O if the passenger is entitled to make a stopover, or X if they are not. */
		stop_over_code?: string | null;
		/** The fare basis code, alphanumeric. */
		fare_basis_code?: string | null;
	}> | null;
}>;

/** The Alipay CN payment method's details and configuration. */
export type CheckoutComAlipayCn = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The Alipay HK payment method's details and configuration. */
export type CheckoutComAlipayHK = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The Alma payment method's details and configuration. */
export type CheckoutComAlma = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The sub-entities that the payment is being processed on behalf of */
export type CheckoutComAmountAllocations = Array<{
	/** The id of the sub-entity. */
	id?: string | null;
	/** The split amount - this will be credited to your sub-entity's currency account. The sum of all split amounts must be equal to the payment amount. The amount must be provided in the minor currency unit. */
	amount?: number | null;
	/** A reference you can later use to identify this split, such as an order number. */
	reference?: string | null;
	/** Commission you'd like to collect from this split - this will be credited to your currency account. The commission cannot exceed the split amount. Commission = (`amount` * `commission.percentage`) + `commission.amount` */
	commission?: {
		/** Optional fixed amount of commission to collect. The amount must be provided in the minor currency unit. */
		amount?: number | null;
		/** Optional percentage of commission to collect. Supports up to 8 decimal places. */
		percentage?: number | null;
	} | null;
}>;

/** The Apple Pay payment method's details and configuration. */
export type CheckoutComApplePay = CheckoutComPaymentSetupPaymentMethod & {
	token_data?: {
		/** The version of the payment token. The token uses `EC_v1` for ECC-encrypted data, and `RSA_v1` for RSA-encrypted data. */
		version?: string | null;
		/** The encrypted payment data, Base64-encoded. */
		data?: string | null;
		/** The signature of the payment and header data. The signature includes the signing certificate, its intermediate CA certificate, and information about the signing algorithm. */
		signature?: string | null;
		/** Additional version-dependent information used to decrypt and verify the payment. */
		header?: {
			ephemeral_public_key?: string | null;
			public_key_hash?: string | null;
			transaction_id?: string | null;
		} | null;
	} | null;
	/** The Checkout.com Apple Pay token. */
	token?: {
		/** The token identifier, prefixed by `tok_`. */
		id?: string | null;
		/** The date and time the token expires, in ISO 8601 format. */
		expires_on?: string | null;
	} | null;
	/** The network token to process the payment with. Cannot be combined with `token` or `token_data`. */
	network_token?: CheckoutComPaymentSetupNetworkToken | null;
	/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. If set to `false`, a payment instrument will not be included in the payment response. */
	store_for_future_use?: boolean | null;
	/** The customer's phone number. */
	phone?: CheckoutComPaymentSetupPhone | null;
	account_holder?: CheckoutComPaymentSetupAccountHolder | null;
	/** The list of supported card scheme names. */
	schemes?: Array<string> | null;
	/** The preferred card scheme to process the payment. */
	preferred_scheme?: string | null;
};

/** Authorization Response */
export type CheckoutComAuthorizationResponse = {
	/** The unique identifier for the action performed against this payment */
	action_id?: CheckoutComActionId | null;
	/** The payment amount */
	amount?: number | null;
	/** The three-letter ISO currency code of the payment */
	currency?: string | null;
	/** Whether or not the authorization was successful */
	approved?: boolean | null;
	/** The status of the payment */
	status?: string | null;
	/** The acquirer authorization code if the payment was authorized */
	auth_code?: string | null;
	/** The Gateway response code */
	response_code?: string | null;
	/** The Gateway response summary */
	response_summary?: string | null;
	/** The timestamp (ISO 8601 code) for when the authorization's validity period ends */
	expires_on?: string | null;
	/** The payment balances */
	balances?: CheckoutComPaymentResponseBalances | null;
	/** The date/time the payment was processed */
	processed_on?: CheckoutComServerTimestamp | null;
	/** Your reference for the payment */
	reference?: string | null;
	/** Returns information related to the processing of the payment */
	processing?: {
		/** A unique identifier for the authorization that is submitted to the card scheme during processing */
		retrieval_reference_number?: string | null;
		/** A unique identifier for the transaction generated by the acquirer */
		acquirer_transaction_id?: string | null;
		/** A code that represents the next recommended action for the payment */
		recommendation_code?: string | null;
		/** Surcharge amount applied to the transaction in minor units by the merchant */
		surcharge_amount?: number | null;
		/** The scheme transaction link identifier. */
		scheme_transaction_link_id?: string | null;
	} | null;
	/** The final Electronic Commerce Indicator (ECI) security level used to authorize the payment. Applicable for 3D Secure and network token payments */
	eci?: string | null;
	/** The scheme transaction identifier */
	scheme_id?: string | null;
	/** The links related to the payment */
	_links?: {
		/** The URI of the payment */
		self?: CheckoutComLink | null;
		/** A link to the payment's associated actions */
		actions?: CheckoutComLink | null;
		/** A link to increment the authorization, where applicable */
		authorize?: CheckoutComLink | null;
		/** A link to void the payment, where applicable */
		void?: CheckoutComLink | null;
		/** A link to capture the payment, where applicable */
		capture?: CheckoutComLink | null;
		/** A link to refund the payment, where applicable */
		refund?: CheckoutComLink | null;
	} | null;
};

/** Contains information about the available payment type returned by the partner for this purchase. */
export type CheckoutComAvailablePaymentTypes = Array<{
	/** The available payment type returned by the partner for this purchase. */
	payment_type?: string | null;
	payment_plan?: CheckoutComPaymentPlan | null;
}>;

/** The Bacs payment method's details and configuration. */
export type CheckoutComBacs = CheckoutComPaymentSetupPaymentMethod &
	CheckoutComPaymentMethodInitialization & {
		/** The ID of the Bacs instrument used for the payment. */
		instrument_id?: string | null;
		/** The account holder details. */
		account_holder?: {
			/** The type of account holder. */
			type?: string | null;
			/** The first name of the account holder. */
			first_name?: string | null;
			/** The last name of the account holder. */
			last_name?: string | null;
			/** The legal name of a registered company that holds the account. */
			company_name?: string | null;
			/** The email address of the account holder. */
			email?: string | null;
		} | null;
		/** The account number of the Bacs Direct Debit account. */
		account_number?: string | null;
		/** The sort code of the Bacs Direct Debit account. */
		bank_code?: string | null;
		/** The account's country, as an ISO 3166-1 alpha-2 code. */
		country?: string | null;
		/** The account holder's account currency. */
		currency?: string | null;
		/** Indicates whether the Bacs instrument is created when account validation returns a partial match. When `true`, the instrument is created on a partial match; when `false`, instrument creation fails on a partial match. */
		allow_partial_match?: boolean | null;
	};

/** Bacs Direct Debit pre-notification response */
export type CheckoutComBacsNotificationResponse = {
	/** The unique identifier of the notification event. */
	event_id?: string | null;
};

/** The respective balance values. */
export type CheckoutComBalance = {
	/** The total incoming funds that will be added to the Available balance once cleared. */
	pending?: number | null;
	/** The funds that are available for processing. */
	available?: number | null;
	/** The funds reserved from the Available balance for outgoing transactions that are yet to clear. */
	payable?: number | null;
	/** The funds held by Checkout.com to cover potential liabilities and risk events associated with your payment processing. */
	collateral?: number | null;
	/** The funds held for processing Payouts and Issuing payments when the Available balance is insufficient. */
	operational?: number | null;
	/** A breakdown of the funds held in the `collateral` balance. */
	collateral_breakdown?: {
		/** The portion of the `collateral` balance held as a fixed reserve. */
		fixed_reserve?: number | null;
		/** The portion of the `collateral` balance held as a rolling reserve. */
		rolling_reserve?: number | null;
	} | null;
};

/** A list of balances for each currency account returned from the request. */
export type CheckoutComBalancesResponse = {
	/** The list of requested balances. */
	data?: Array<CheckoutComCurrencyAccountBalance> | null;
};

/** The Bancontact payment method's details and configuration. */
export type CheckoutComBancontact = CheckoutComPaymentSetupPaymentMethod & {
	/** The account holder's name. */
	account_holder_name?: string | null;
};

/** Details of the bank */
export type CheckoutComBankDetails = {
	/** The bank's name */
	name?: string | null;
	/** The bank branch's name */
	branch?: string | null;
	/** The bank's contact address */
	address?: CheckoutComAddress | null;
};

export type CheckoutComBankPayout = {
	/** The unique identifier of the payout. */
	id?: string | null;
	/** The UTC date and time the payment was requested, in ISO 8601 format. */
	requested_on?: string | null;
	/** The destination of the payout. */
	destination?: {
		/** The payout destination type. */
		type?: string | null;
		/** The unique identifier of the payment instrument. */
		id?: string | null;
		/** The code that identifies the bank. */
		bank_code?: string | null;
		/** The code that identifies the bank branch. */
		branch_code?: string | null;
		/** The International Bank Account Number (IBAN) of the account. */
		iban?: string | null;
		/** The country where the account is based, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		country?: string | null;
		/** The account holder's details. */
		account_holder?: {
			/** The account holder's first name. */
			first_name?: string | null;
			/** The account holder's last name. */
			last_name?: string | null;
		} | null;
	} | null;
	/** The original payout amount. */
	amount?: number | null;
	/** The currency of the payout, as a [three-letter ISO currency code](https://www.checkout.com/docs/developer-resources/codes/currency-codes). */
	currency?: string | null;
	/** The reference for the payout. */
	reference?: string | null;
	/** The billing descriptor details. */
	billing_descriptor?: {
		/** The reference displayed on the payout recipient's bank statement. */
		reference?: string | null;
	} | null;
	/** The status of the payout. */
	status?: string | null;
	/** The unique identifier of the processing channel that was used for the payout. */
	processing_channel_id?: string | null;
	/** The payout sender's details. */
	sender?: {
		/** The sender's first name. */
		first_name?: string | null;
		/** The sender's last name. */
		last_name?: string | null;
	} | null;
	actions?: Array<{
		/** The unique identifier of the payment action. */
		id?: string | null;
		/** The type of action. */
		type?: string | null;
		/** The date and time the action was processed. */
		processed_on?: string | null;
		/** The response code. */
		response_code?: string | null;
		/** The response summary. */
		response_summary?: string | null;
		/** The reference for the payout. */
		reference?: string | null;
	}> | null;
};

export type CheckoutComBankPayoutResponse = {
	data?: Array<CheckoutComBankPayout> | null;
	_links?: CheckoutComLinks | null;
};

/** The Benefit payment method's details and configuration. */
export type CheckoutComBenefit = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** An optional description that is displayed on the customer's statement identifying a purchase. */
export type CheckoutComBillingDescriptor = {
	/** A dynamic description of the payment. Applies to card payments only. */
	name?: string | null;
	/** The city from which the payment originated. Applies to card payments only. */
	city?: string | null;
	/** The reference that should be shown on the statement. Required for payouts to bank accounts. */
	reference?: string | null;
	local_descriptors?: Array<CheckoutComLocalBillingDescriptor> | null;
};

/** The Bizum payment method's details and configuration. */
export type CheckoutComBizum = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The Blik payment method's details and configuration. */
export type CheckoutComBlik = CheckoutComPaymentSetupPaymentMethod & {
	/** The 6-digit BLIK code generated by the customer's banking app. */
	partner_code?: string | null;
};

/** The mutable business details of a SaaS seller sub-entity that is a registered company. You can only change the fields below through this endpoint. `business_type`, `business_registration_number`, `date_of_incorporation`, `is_registered_company`, and `regulatory_license_expiration` cannot be… */
export type CheckoutComBusinessDetailsCompany = {
	/** The status of the business details. This describes the data in this response, not the sub-entity's own status. A suspended sub-entity can still have `active` business details. `active` means the values are live. `pending` means a change has been submitted and is still under review, so the values… */
	status?: string | null;
	/** The legal name of the sub-entity. */
	legal_name?: string | null;
	/** The trading name of the sub-entity, also known as the 'Doing Business As' name. */
	trading_name?: string | null;
	/** The collection of additional trading names for the sub-entity. */
	additional_trading_names?: Array<string> | null;
	/** The registered address of the company. */
	registered_address?: {
		/** The first line of the address. */
		address_line1?: string | null;
		/** The second line of the address. */
		address_line2?: string | null;
		/** The address city. */
		city?: string | null;
		/** The address state. Required for addresses in the US and France, and optional elsewhere. For US addresses, provide the two-letter ISO 3166-2 code. For French addresses, provide the department the address is in. */
		state?: string | null;
		/** The address ZIP code or postal code. Required, but can be `null` for countries that do not use postal codes. */
		zip?: string | null;
		/** The two-letter ISO 3166-1 alpha-2 country code. Returned by the `GET` request, and required when you submit an address, but you cannot change the sub-entity's country. For more information, see Country codes. */
		country?: string | null;
	} | null;
	/** The primary location of the company where business is performed. */
	principal_address?: {
		/** The first line of the address. */
		address_line1?: string | null;
		/** The second line of the address. */
		address_line2?: string | null;
		/** The address city. */
		city?: string | null;
		/** The address state. Required for addresses in the US and France, and optional elsewhere. For US addresses, provide the two-letter ISO 3166-2 code. For French addresses, provide the department the address is in. */
		state?: string | null;
		/** The address ZIP code or postal code. Required, but can be `null` for countries that do not use postal codes. */
		zip?: string | null;
		/** The two-letter ISO 3166-1 alpha-2 country code. Returned by the `GET` request, and required when you submit an address, but you cannot change the sub-entity's country. For more information, see Country codes. */
		country?: string | null;
	} | null;
	/** Supporting documents for the change you submit. Each document is required only when you change the fields it supports, and is not requested otherwise. A document already on file satisfies the requirement, so you do not need to upload a new one. Documents are not returned for `active` business… */
	documents?: {
		/** A document certified by a power of attorney within the last three months. Required when you change `legal_name`, `trading_name`, or `additional_trading_names`. If you change any of those fields without providing this document, the request fails with a `422` error that names the missing document. */
		company_verification?: {
			/** The type of document used for company verification. */
			type?: string | null;
			/** The ID of the front side of the document. */
			front?: string | null;
		} | null;
		/** Proof of the principal place of business. Required when you change `principal_address`. The registered office and the principal place of business are different, so this document does not cover a change to `registered_address`. */
		proof_of_principal_address?: {
			/** The type of document used for principal address verification. */
			type?: string | null;
			/** The ID of the front side of the document. */
			front?: string | null;
		} | null;
		/** Proof of the registered address of the company. Required when you change `registered_address`. If you change both addresses, provide this document and `proof_of_principal_address`. */
		proof_of_registered_address?: {
			/** The type of document used for registered address verification. */
			type?: string | null;
			/** The ID of the front side of the document. */
			front?: string | null;
		} | null;
	} | null;
};

/** The mutable business details of a SaaS seller sub-entity that is a sole trader. You can only change the fields below through this endpoint. A sole trader has no legal name and no registered address, so `legal_name` and `registered_address` are not part of this resource. `business_type`,… */
export type CheckoutComBusinessDetailsSoleTrader = {
	/** The status of the business details. This describes the data in this response, not the sub-entity's own status. A suspended sub-entity can still have `active` business details. `active` means the values are live. `pending` means a change has been submitted and is still under review, so the values… */
	status?: string | null;
	/** The trading name of the sub-entity, also known as the 'Doing Business As' name. */
	trading_name?: string | null;
	/** The collection of additional trading names for the sub-entity. */
	additional_trading_names?: Array<string> | null;
	/** The primary location where the sole trader performs business. */
	principal_address?: {
		/** The first line of the address. */
		address_line1?: string | null;
		/** The second line of the address. */
		address_line2?: string | null;
		/** The address city. */
		city?: string | null;
		/** The address state. Required for addresses in the US and France, and optional elsewhere. For US addresses, provide the two-letter ISO 3166-2 code. For French addresses, provide the department the address is in. */
		state?: string | null;
		/** The address ZIP code or postal code. Required, but can be `null` for countries that do not use postal codes. */
		zip?: string | null;
		/** The two-letter ISO 3166-1 alpha-2 country code. Returned by the `GET` request, and required when you submit an address, but you cannot change the sub-entity's country. For more information, see Country codes. */
		country?: string | null;
	} | null;
	/** Supporting documents for the change you submit. Each document is required only when you change the fields it supports, and is not requested otherwise. A document already on file satisfies the requirement, so you do not need to upload a new one. Documents are not returned for `active` business… */
	documents?: {
		/** A document certified by a power of attorney within the last three months. Required when you change `trading_name` or `additional_trading_names`. If you change either of those fields without providing this document, the request fails with a `422` error that names the missing document. */
		company_verification?: {
			/** The type of document used for company verification. */
			type?: string | null;
			/** The ID of the front side of the document. */
			front?: string | null;
		} | null;
		/** Proof of the principal place of business. Required when you change `principal_address`. If you change this field without providing this document, the request fails with a `422` error that names the missing document. */
		proof_of_principal_address?: {
			/** The type of document used for principal address verification. */
			type?: string | null;
			/** The ID of the front side of the document. */
			front?: string | null;
		} | null;
	} | null;
};

/** Cancellation response */
export type CheckoutComCancellationAcceptedResponse = {
	/** The unique identifier for the cancellation action. */
	action_id?: CheckoutComActionId | null;
	/** Your reference for the cancellation request. */
	reference?: string | null;
	/** The links related to the cancellation. */
	_links?: {
		/** The URI of the payment to be canceled. Use this to check the status of the payment. */
		payment?: CheckoutComLink | null;
	} | null;
};

/** The Card payment method's details and configuration. */
export type CheckoutComCard = CheckoutComPaymentSetupPaymentMethod & {
	token?: {
		/** The Checkout.com card token identifier. */
		id?: string | null;
	} | null;
	details?: {
		/** The card number (without separators). */
		number?: string | null;
		/** The last four digits of the card number. */
		last4?: string | null;
		/** The card issuer's Bank Identification Number (BIN). */
		bin?: string | null;
		/** The card scheme. */
		scheme?: string | null;
		/** The expiry month of the card. */
		expiry_month?: number | null;
		/** The expiry year of the card. */
		expiry_year?: number | null;
		/** The cardholder's name. */
		name?: string | null;
		/** The card verification value/code. 3 digits, except for American Express (4 digits). */
		cvv?: string | null;
		/** Indicates whether this card is being submitted from your own stored card-on-file system, rather than being entered by the customer at the time of payment. Set to `true` when you provide card details that you already have on file for the customer. */
		stored?: boolean | null;
		/** The time by which the card details must be confirmed. */
		expires_on?: string | null;
		/** Indicates whether to use the Real-Time Account Updater to update the card information. */
		allow_update?: boolean | null;
	} | null;
	/** The network token to process the payment with. Cannot be combined with `token` or `details`. */
	network_token?: CheckoutComPaymentSetupNetworkToken | null;
	/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. If set to `false`, a payment instrument will not be included in the payment response. */
	store_for_future_use?: boolean | null;
	/** The customer's phone number. */
	phone?: CheckoutComPaymentSetupPhone | null;
	account_holder?: CheckoutComPaymentSetupAccountHolder | null;
	/** The list of supported card scheme names. */
	schemes?: Array<string> | null;
	/** The preferred card scheme to process the payment. */
	preferred_scheme?: string | null;
};

/** Card Metadata */
export type CheckoutComCardMetadataResponse = {
	/** The issuer's Bank Identification Number (BIN). Supports 6, 8, or 11 digit BINs. */
	bin?: string | null;
	/** The global card scheme. For example, `"american_express"`, `"cartes_bancaires"`, `"diners_club_international"`, `"discover"`, `"eftpos"`, `"jaywan"`, `"jcb"`, `"mastercard"`, or `"visa"`. */
	scheme?: string | null;
	/** Replaced by `local_schemes`. The local card scheme, if the card is co-branded. */
	scheme_local?: string | null;
	/** The local card scheme or schemes, if the card is co-branded. */
	local_schemes?: Array<string> | null;
	/** The card type */
	card_type?: string | null;
	/** The card category */
	card_category?: string | null;
	/** The card billing currency, as a three-letter ISO-4217 currency code. */
	currency?: string | null;
	/** The card issuer */
	issuer?: string | null;
	/** The card issuer's country, as an ISO-2 code */
	issuer_country?: string | null;
	/** The card issuer's country */
	issuer_country_name?: string | null;
	/** Indicates whether the card is a combo credit and debit card. Applicable to Visa and Mastercard. */
	is_combo_card?: boolean | null;
	/** The card issuer or scheme's product identifier */
	product_id?: string | null;
	/** The card issuer or scheme's product type */
	product_type?: string | null;
	/** The card issuer or scheme's sub-product identifier */
	subproduct_id?: string | null;
	/** Specifies whether the card is assigned to an interchange regulated BIN range */
	regulated_indicator?: boolean | null;
	/** The type of the interchange regulated card BIN range */
	regulated_type?: string | null;
	/** Indicates whether the prepaid bank identification number (BIN) is reloadable. */
	is_reloadable_prepaid?: boolean | null;
	/** The description of the prepaid BIN, specifying if it's an anonymous prepaid card. */
	anonymous_prepaid_description?: string | null;
	/** A card payouts block exists in the response if the format in the request is "card_payouts". */
	card_payouts?: {
		/** Describes whether the card is eligible for domestic non-money transfer transactions */
		domestic_non_money_transfer?: string | null;
		/** Describes whether the card is eligible for cross-border non-money transfer transactions */
		cross_border_non_money_transfer?: string | null;
		/** Describes whether the card is eligible for domestic gambling transactions */
		domestic_gambling?: string | null;
		/** Describes whether the card is eligible for cross-border gambling transactions */
		cross_border_gambling?: string | null;
		/** Describes whether the card is eligible for domestic money transfer transactions */
		domestic_money_transfer?: string | null;
		/** Describes whether the card is eligible for cross-border money transfer transactions */
		cross_border_money_transfer?: string | null;
	} | null;
	/** Provides additional information about the scheme or local scheme's capabilities. It is sent if the card is issued in the US and can be used in a PINless debit network. `scheme_metadata` is returned when you provide: The full card number or; 11 digit bin. */
	scheme_metadata?: {
		accel?: Array<CheckoutComPinlessDebitSchemeMetadata> | null;
		pulse?: Array<CheckoutComPinlessDebitSchemeMetadata> | null;
		nyce?: Array<CheckoutComPinlessDebitSchemeMetadata> | null;
		shazam?: Array<CheckoutComPinlessDebitSchemeMetadata> | null;
		star?: Array<CheckoutComPinlessDebitSchemeMetadata> | null;
	} | null;
	account_funding_transaction?: CheckoutComAccountFundingTransaction | null;
};

export type CheckoutComCardPayout = {
	/** The unique identifier of the payout. */
	id?: string | null;
	/** The UTC date and time the payment was requested, in ISO 8601 format. */
	requested_on?: string | null;
	/** The destination of the payout. */
	destination?: {
		/** The payout destination type. */
		type?: string | null;
		/** The unique identifier of the payment source. */
		id?: string | null;
		/** The card expiration year. */
		expiry_year?: string | null;
		/** The card expiration month. */
		expiry_month?: string | null;
		/** The account holder's details. */
		account_holder?: {
			/** The account holder's first name. This field is only returned if `destination.account_holder.type` is `individual`. */
			first_name?: string | null;
			/** The account holder's last name. This field is only returned if `destination.account_holder.type` is `individual`. */
			last_name?: string | null;
		} | null;
		/** The card scheme. */
		scheme?: string | null;
		/** The last four digits of the card number. */
		last4?: string | null;
		/** The issuer name. */
		issuer?: string | null;
		/** The issuer country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		issuer_country?: string | null;
	} | null;
	/** The original payout amount. */
	amount?: number | null;
	/** The currency of the payout, as a [three-letter ISO currency code](https://www.checkout.com/docs/developer-resources/codes/currency-codes). */
	currency?: string | null;
	/** The reference for the payout. */
	reference?: string | null;
	/** The billing descriptor details. */
	billing_descriptor?: {
		/** The reference displayed on the payout recipient's bank statement. */
		reference?: string | null;
	} | null;
	/** The status of the payout. */
	status?: string | null;
	/** The unique identifier of the processing channel that was used for the payout. */
	processing_channel_id?: string | null;
	/** The payout sender's details. */
	sender?: {
		/** The sender type. This field is only returned for payout requests for some [funds transfer types](https://www.checkout.com/docs/payments/request-payouts/card-payouts#Fund_Transfer_Types). */
		type?: string | null;
		/** The sender's first name. This field is only returned if `sender.type` is `individual`. */
		first_name?: string | null;
		/** The sender's last name. This field is only returned if `sender.type` is `individual`. */
		last_name?: string | null;
	} | null;
	/** A set of key-value pairs attached to the payout, used to store additional information. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	actions?: Array<{
		/** The unique identifier of the payment action. */
		id?: string | null;
		/** The type of action. */
		type?: string | null;
		/** The date and time the action was processed. */
		processed_on?: string | null;
		processing?: {
			/** A unique identifier for the payout that is submitted to the card scheme during processing. */
			acquirer_reference_number?: string | null;
		} | null;
		/** The response code. */
		response_code?: string | null;
		/** The response summary. */
		response_summary?: string | null;
		/** The reference for the payout. */
		reference?: string | null;
		/** The outcome of sanction screening. */
		sanction_screening?: string | null;
	}> | null;
};

/** The payout actions. */
export type CheckoutComCardPayoutActionsResponse =
	Array<CheckoutComPaymentAction>;

/** Payout accepted response */
export type CheckoutComCardPayoutDetails = {
	/** The unique identifier for the payout. */
	id?: string | null;
	/** The UTC date and time the payout was requested. */
	requested_on?: string | null;
	/** If the scheme has finished processing the payout request, the UTC date and time the payout was approved or declined. */
	processed_on?: string | null;
	/** The source of the payout. */
	source?: {
		/** The source used to fund the payout. */
		type?: string | null;
		/** The identifier for the currency account used to fund the payout. */
		id?: string | null;
		/** The amount to be paid out from the currency account. */
		amount?: number | null;
		/** The currency associated with the currency account, as a [three-letter ISO 4217 code](https://www.checkout.com/docs/developer-resources/codes/currency-codes). */
		currency?: string | null;
	} | null;
	/** The payout destination. */
	destination?: {
		/** The first six or eight digits of the card number. */
		bin?: string | null;
		/** The payout destination type. */
		type?: string | null;
		/** If `type` = `token`. The Checkout.com token (eg a card, wallet or token) */
		token?: string | null;
		/** The payment source identifier. For example, a card source ID. */
		id?: string | null;
		/** The card expiration year. */
		expiry_year?: number | null;
		/** The card expiration month. */
		expiry_month?: number | null;
		/** The account holder's details. */
		account_holder?: {
			/** The account holder type. */
			type?: string | null;
			/** Present if `destination.account_holder.type` is `individual`. */
			first_name?: string | null;
			/** Present if `destination.account_holder.type` is `individual`. */
			last_name?: string | null;
			/** Present if `destination.account_holder.type` is `corporate` or `government`. */
			company_name?: string | null;
		} | null;
		/** The card scheme. */
		scheme?: string | null;
		/** The last four digits of the card number. */
		last4?: string | null;
		/** The card's unique fingerprint. */
		fingerprint?: string | null;
		/** The card type. */
		card_type?: string | null;
		/** The card category. */
		card_category?: string | null;
		/** The issuer name. */
		issuer?: string | null;
		/** The issuer country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		issuer_country?: string | null;
		/** The issuer or card scheme product identifier. */
		product_id?: string | null;
		/** The issuer or card scheme product type. */
		product_type?: string | null;
	} | null;
	/** The amount to be paid out to the recipient. This will be equal to `destination.amount`. */
	amount?: number | null;
	/** The destination currency, as a [three-letter ISO 4217 code](https://www.checkout.com/docs/developer-resources/codes/currency-codes). */
	currency?: string | null;
	/** An internal reference to identify the payout. */
	reference?: string | null;
	/** Details about the billing descriptor. */
	billing_descriptor?: {
		/** The dynamic billing descriptor displayed on the payout recipient's bank account statement. Only alphanumeric characters are supported. */
		reference?: string | null;
	} | null;
	/** The status of the payout. */
	status?: string | null;
	/** Details about the payout sender. */
	sender?: {
		/** This field is only returned for payout requests for some [funds transfer types](https://www.checkout.com/docs/payments/request-payouts/card-payouts#Fund_Transfer_Types). */
		type?: string | null;
		/** Present if `sender.type` is `individual`. */
		first_name?: string | null;
		/** Present if `sender.type` is `individual`. */
		last_name?: string | null;
		/** Present if `sender.type` is `corporate` or `government`. */
		company_name?: string | null;
	} | null;
	/** The scheme transaction identifier. */
	scheme_id?: string | null;
	/** Details about the instruction for the payout. */
	instruction?: {
		/** Scheme categorisation of the client (FD, MT, AA etc.) */
		funds_transfer_type?: string | null;
	} | null;
	/** A set of key-value pairs to attach to the payment. You can use this to store additional information in a structured format. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The links related to the payment. */
	links?: {
		/** The payout URI. */
		self?: {
			/** The link URL. */
			href?: string | null;
		} | null;
	} | null;
};

export type CheckoutComCardPayoutResponse = {
	data?: Array<CheckoutComCardPayout> | null;
	_links?: CheckoutComLinks | null;
};

/** The Card Present payment method's details and configuration. */
export type CheckoutComCardPresent = CheckoutComPaymentSetupPaymentMethod & {
	/** The Track 2 data read from the card or device. */
	track2?: string | null;
	/** The EMV data read from the card or device. */
	emv?: string | null;
	/** The mode used to capture the card details at the point of sale. */
	entry_mode?: string | null;
	/** The fallback mode used to capture the card details at the point of sale. */
	entry_mode_fallback?: string | null;
	/** The encrypted PIN block details. */
	pin?: {
		/** The Key Serial Number (KSN) used by the Hardware Security Module (HSM) to decrypt the PIN block. */
		key_serial_number?: string | null;
		/** The encrypted PIN block. */
		block?: string | null;
		/** The format of the encrypted PIN block. */
		block_format?: string | null;
	} | null;
	/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. */
	store_for_future_use?: boolean | null;
	/** The cardholder's name. */
	name?: string | null;
};

/** The Cash App payment method's details and configuration. */
export type CheckoutComCashApp = CheckoutComPaymentSetupPaymentMethod &
	CheckoutComPaymentMethodInitialization & {
		/** Indicates whether the customer consents to share their Cash App customer profile with Checkout.com. */
		customer_profile_sharing?: boolean | null;
		/** The customer's Cash App profile that they consented to share. Included in the response when `customer_profile_sharing` is enabled. Cash App releases this profile only once. It's present in the first successful response when you get the Payment Setup after the customer authorizes the payment.… */
		customer_profile?: {
			/** Cash App's identifier for the customer. This is not a Checkout.com customer identifier. */
			customer_id?: string | null;
			/** The customer's `$Cashtag`. */
			cashtag?: string | null;
			/** Cash App's reference for the customer profile. */
			reference_id?: string | null;
			/** The customer's full name. */
			full_name?: string | null;
			/** The customer's given name. */
			given_name?: string | null;
			/** The customer's middle name. */
			middle_name?: string | null;
			/** The customer's family name. */
			family_name?: string | null;
			/** The suffix of the customer's name. */
			suffix?: string | null;
			/** The customer's date of birth. */
			birth_date?: string | null;
			/** The customer's address. */
			address?: {
				/** The first line of the address. */
				address_line_1?: string | null;
				/** The second line of the address. */
				address_line_2?: string | null;
				/** The third line of the address. */
				address_line_3?: string | null;
				/** The address locality, such as the city or town. */
				locality?: string | null;
				/** The address sublocality, such as the district or neighborhood. */
				sublocality?: string | null;
				/** The address's top-level administrative district, such as the state or province. */
				administrative_district_level_1?: string | null;
				/** The postal or zip code. */
				postal_code?: string | null;
				/** The address country, in ISO 3166-1 alpha-2 format. */
				country?: string | null;
			} | null;
			/** The customer's phone number. */
			phone_number?: string | null;
			/** The customer's email address. */
			email_address?: string | null;
			/** The date and time the customer's Cash App account was created. */
			customer_since?: string | null;
		} | null;
		/** A reference for the Cash App Pay transaction, returned by the provider. */
		reference?: string | null;
		/** The next available action for the payment method. */
		action?: {
			/** The type of action. */
			type?: string | null;
			/** The URL to redirect the customer to so they can authorize the payment with Cash App. */
			redirect_url?: string | null;
			/** The URL of a PNG image of the QR code the customer scans with Cash App to authorize the payment. Returned when `type` is `qr_code`. */
			qr_image_url?: string | null;
			/** The URL of an SVG image of the QR code the customer scans with Cash App to authorize the payment. Returned when `type` is `qr_code`. */
			qr_svg_url?: string | null;
			/** The date and time when the QR code expires. Retrieve the Payment Setup after this time to get a new QR code. Returned when `type` is `qr_code`. */
			refreshes_on?: string | null;
		} | null;
	};

/** Represents a compliance request. */
export type CheckoutComComplianceRequestDetails = {
	/** The compliance request's payment ID. */
	payment_id?: string | null;
	/** The compliance request's client ID. */
	client_id?: string | null;
	/** The compliance request's entity ID. */
	entity_id?: string | null;
	/** The compliance request's segment ID. */
	segment_id?: string | null;
	/** The payment's transaction amount. */
	amount?: string | null;
	/** The payment's transaction currency, as a three-letter ISO currency code. */
	currency?: string | null;
	/** The payment's recipient's name. */
	recipient_name?: string | null;
	/** The date and time when the compliance request was initiated. */
	requested_on?: string | null;
	/** The compliance request's status. */
	status?: string | null;
	fields?: CheckoutComRequestedFields | null;
	/** The payment's transaction reference. */
	transaction_reference?: string | null;
	/** The payment sender's reference. */
	sender_reference?: string | null;
	/** The date and time when the compliance request was last updated. */
	last_updated?: string | null;
	/** The payment sender's name. */
	sender_name?: string | null;
	/** The payment type. */
	payment_type?: string | null;
};

export type CheckoutComCreateAndSubmitPaymentSessionsProcessedResponse =
	| CheckoutComCreateAndSubmitPaymentSessionsProcessedResponseStatusApproved
	| CheckoutComCreateAndSubmitPaymentSessionsProcessedResponseStatusDeclined;

/** Response for an approved payment session payment. */
export type CheckoutComCreateAndSubmitPaymentSessionsProcessedResponseStatusApproved =
	{
		id?: CheckoutComPaymentId | null;
		/** The payment was approved. */
		status?: string | null;
		/** The payment method name. */
		type?: CheckoutComPaymentInterfacesPaymentMethod | null;
		payment_session_id?: CheckoutComPaymentSessionId | null;
		payment_session_secret?: CheckoutComPaymentSessionSecret | null;
	};

/** Response for a declined payment session payment. */
export type CheckoutComCreateAndSubmitPaymentSessionsProcessedResponseStatusDeclined =
	{
		id?: CheckoutComPaymentId | null;
		/** The payment was declined. */
		status?: string | null;
		/** The payment method name. */
		type?: CheckoutComPaymentInterfacesPaymentMethod | null;
		/** The reason for the payment decline. */
		decline_reason?: string | null;
	};

export type CheckoutComCreatePaymentSessionsResponse = {
	id?: CheckoutComPaymentSessionId | null;
	/** A unique token representing the payment session, which you must provide when you initialize [Flow](https://www.checkout.com/docs/payments/accept-payments/accept-a-payment-on-your-website/get-started-with-flow#Step_2:_Initialize_and_mount_Flow_). Do not log or store this value. */
	payment_session_token?: string | null;
	payment_session_secret?: CheckoutComPaymentSessionSecret | null;
	/** The links related to the Payment Session. */
	_links?: {
		/** The URI of the Payment Session. */
		self?: {
			/** The link URL */
			href?: string | null;
		} | null;
	} | null;
};

export type CheckoutComCreateTransferResponse = {
	/** The `id` representing the initiated transfer. */
	id?: string | null;
	status?: CheckoutComTransferStatus | null;
	_links?: {
		self?: CheckoutComTransferLink | null;
	} | null;
};

/** The currency account details and balance. */
export type CheckoutComCurrencyAccountBalance = {
	/** The unique identifier of the currency account (sub-account). Returned only when the request is made with `withCurrencyAccountId=true`. */
	currency_account_id?: string | null;
	/** A descriptor for the currency account. */
	descriptor?: string | null;
	/** The holding currency of the currency account (the three character ISO 4217 code). */
	holding_currency?: string | null;
	/** The UTC datetime reflecting when the balance values were fetched. If the request includes a `balancesAt` query parameter, this matches that value; otherwise, it is the time the request was processed. */
	balances_as_of?: string | null;
	balances?: CheckoutComBalance | null;
};

/** Stored customer details */
export type CheckoutComCustomerResponse = {
	/** The customer's unique identifier. This can be passed as a source when making a payment. */
	id?: string | null;
	/** The customer's email address. */
	email?: string | null;
	/** The customer's name. */
	name?: string | null;
	/** The customer's phone number. */
	phone?: CheckoutComPhoneNumber | null;
	summary?: CheckoutComCustomerSummary | null;
};

/** Summary of the customer's transaction history. Used for risk assessment when `source.type` is `Tamara` */
export type CheckoutComCustomerSummary = {
	/** The date the customer registered. */
	registration_date?: string | null;
	/** The date of the customer's first transaction. */
	first_transaction_date?: string | null;
	/** The date of the customer's last payment. */
	last_payment_date?: string | null;
	/** The total number of orders made by the customer. */
	total_order_count?: number | null;
	/** The amount of the customer's last payment. */
	last_payment_amount?: number | null;
	/** Specifies whether the customer is a premium customer. */
	is_premium_customer?: boolean | null;
	/** Specifies whether the customer is a returning customer. */
	is_returning_customer?: boolean | null;
	/** The customer's lifetime value. This is the total monetary amount that the customer has ordered, in their local currency, excluding the following: canceled orders; rejected payments; refunded payments. Tamara payments. The lifetime value is an indicator of how valuable the relationship with the… */
	lifetime_value?: number | null;
};

/** The Dana payment method's details and configuration. */
export type CheckoutComDana = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

export type CheckoutComDispute = {
	/** The dispute identifier. This is the same as the payment action ID. */
	id?: string | null;
	/** The client entity linked to this dispute. */
	entity_id?: string | null;
	/** The sub-entity linked to this dispute. */
	sub_entity_id?: string | null;
	/** An optional reference to identify the dispute. */
	reference?: string | null;
	/** The reason for the dispute. [Find out more](https://www.checkout.com/docs/risk-management/disputes/responding-to-disputes/dispute-reasons-and-recommended-evidence) */
	category?: string | null;
	/** The amount that is being disputed, in the processing currency. This amount can be positive or negative depending on the type of transaction the dispute is received against. */
	amount?: number | null;
	/** The processing currency. */
	currency?: string | null;
	/** The reason code provided by the card scheme. */
	reason_code?: string | null;
	/** The current status of the dispute. */
	status?: string | null;
	/** If the dispute is automatically resolved, `resolved_reason` will contain the reason why it was resolved. */
	resolved_reason?: string | null;
	/** This list and the dispute categories will change over time. Your evidence logic should be informed by this field, not hard coded. */
	relevant_evidence?: Array<Array<string>> | null;
	/** The deadline by which you must respond to the dispute. This is equal to the `received_on` date + `n` calendar days, where `n` is the number of days set by the scheme or acquirer. */
	evidence_required_by?: string | null;
	/** The date and time at which the dispute was issued. */
	received_on?: string | null;
	/** The date and time at which the dispute was last updated. */
	last_update?: string | null;
	/** Indicates whether the dispute is eligible for compelling evidence. */
	is_ce_candidate?: boolean | null;
	/** Provides details for the payment linked to the dispute. */
	payment?: CheckoutComPaymentData | null;
	/** List of evidence files provided for the dispute. */
	evidence_list?: Array<{
		/** The file's unique identifier. */
		file?: string | null;
		/** A description for the evidence file. */
		text?: string | null;
		/** The type of evidence the file is intended to support. */
		type?: string | null;
		dispute_id?: string | null;
	}> | null;
	/** The bundled evidence file sent to the scheme. */
	evidence_bundle?: Array<{
		/** The unique identifier of the dispute associated with the bundle. */
		dispute_id?: string | null;
		/** The name of the bundled evidence file. */
		filename?: string | null;
		/** The file size of the bundled evidence file, in KB. */
		file_size?: number | null;
		/** Specifies whether the bundled file exceeded the maximum file size limit. */
		is_file_oversized?: boolean | null;
		/** The date and time the file was created, in UTC format. */
		created_at?: string | null;
		/** The date and time the file was last modified, in UTC format. */
		modified_at?: string | null;
	}> | null;
	/** The unique identifier of the business segment that the payment belongs to. */
	segment_id?: string | null;
	_links?: {
		/** The dispute retrieval endpoint. */
		self?: {
			href?: CheckoutComJsonValue | null;
		} | null;
		/** The dispute evidence retrieval endpoint. */
		evidence?: {
			href?: CheckoutComJsonValue | null;
		} | null;
	} | null;
};

export type CheckoutComDisputePaged = {
	/** The numbers of items to return. */
	limit?: number | null;
	/** The number of results to skip. */
	skip?: number | null;
	/** The date and time from which to filter disputes, based on the dispute's `last_update` field. */
	from?: string | null;
	/** The date and time until which to filter disputes, based on the dispute's `last_update` field. */
	to?: string | null;
	/** The unique identifier of the dispute. */
	id?: string | null;
	/** One or more comma-separated client entities. This works like a logical *OR* operator. */
	entity_ids?: string | null;
	/** One or more comma-separated sub-entities. This works like a logical *OR* operator. */
	sub_entity_ids?: string | null;
	/** One or more comma-separated processing channels. This works like a logical *OR* operator. */
	processing_channel_ids?: string | null;
	/** One or more comma-separated segments. This works like a logical *OR* operator. */
	segment_ids?: string | null;
	/** One or more comma-separated statuses. This works like a logical *OR* operator. */
	statuses?: string | null;
	/** The unique identifier of the payment. */
	payment_id?: string | null;
	/** An optional reference (such as an order ID) that you can use later to identify the payment. Previously known as `TrackId`. */
	payment_reference?: string | null;
	/** The acquirer reference number (ARN) that you can use to query the issuing bank. */
	payment_arn?: string | null;
	/** The merchant category code (MCC) of the payment (ISO 18245). */
	payment_mcc?: string | null;
	/** If `true`, only returns disputes of the specific channel that the secret key is associated with. Otherwise, returns all disputes for that business. */
	this_channel_only?: boolean | null;
	/** The total number of disputes retrieved (without taking into consideration skip and limit parameters). */
	total_count?: number | null;
	/** The list of disputes. */
	data?: Array<CheckoutComDisputeSummary> | null;
};

export type CheckoutComDisputeSummary = {
	/** The dispute identifier. This is the same as the action ID in the reconciliation API or the charge ID in the Hub. */
	id?: string | null;
	/** The client entity linked to this dispute */
	entity_id?: string | null;
	/** The sub-entity linked to this dispute */
	sub_entity_id?: string | null;
	/** The processing channel linked to the dispute. */
	processing_channel?: string | null;
	segment_id?: string | null;
	/** The reason for the dispute. [Find out more](https://www.checkout.com/docs/risk-management/disputes/responding-to-disputes/dispute-reasons-and-recommended-evidence) */
	category?: string | null;
	/** The current status of the dispute */
	status?: string | null;
	/** The amount that is being disputed, in the processing currency */
	amount?: number | null;
	/** The currency the payment was made in */
	currency?: string | null;
	/** The reason code provided by the card scheme */
	reason_code?: string | null;
	/** The unique payment identifier */
	payment_id?: string | null;
	/** The unique identifier of the payment action */
	payment_action_id?: string | null;
	/** An optional reference (such as an order ID) a merchant can use to later identify the charge. Previously known as TrackId */
	payment_reference?: string | null;
	/** The acquirer reference number that can be used to query the issuing bank */
	payment_arn?: string | null;
	/** The merchant category code (MCC) of the payment (ISO 18245) */
	payment_mcc?: string | null;
	/** The payment method/card scheme */
	payment_method?: string | null;
	/** The deadline by which to respond to the dispute. This corresponds to `received_on` + `n`, where `n` is a number of calendar days set by the scheme/acquirer */
	evidence_required_by?: string | null;
	/** The date and time at which the dispute was issued */
	received_on?: string | null;
	/** The date and time at which the dispute was last updated */
	last_update?: string | null;
	/** If the dispute is automatically resolved, `resolved_reason` will contain the reason it was resolved */
	resolved_reason?: string | null;
	/** Specifies whether the dispute is eligible for Visa Compelling Evidence. */
	is_ce_candidate?: boolean | null;
	_links?: {
		/** The dispute retrieval endpoint */
		self?: {
			href?: CheckoutComJsonValue | null;
		} | null;
	} | null;
};

export type CheckoutComEntityLinks = {
	_links?: Record<string, CheckoutComLink> | null;
};

/** Detailed information about a single requirement. */
export type CheckoutComEntityRequirementDetails =
	CheckoutComEntityRequirementListItem & {
		/** A user-facing explanation of what is needed to resolve the requirement. */
		message?: string | null;
		/** JSON Schema that the value supplied to `PUT /accounts/entities/{id}/requirements/{requirementId}` must conform to. The shape varies by requirement type (for example: an identity document upload, a free-text response, or a structured object). Validate the value client-side against this schema… */
		_schema?: Record<string, CheckoutComJsonValue> | null;
	};

/** A pending requirement that the sub-entity must resolve to remain compliant or unlock capabilities. */
export type CheckoutComEntityRequirementListItem = {
	/** The unique identifier of the requirement. */
	id?: string | null;
	/** The ID of the resource (sub-entity or representative) the requirement applies to. */
	resource?: string | null;
	/** The type of resource the requirement applies to derived from the resource's URN. Common values include `company`, `individual`, and `representative`. Defaults to `entity` if the URN cannot be parsed. */
	resource_type?: string | null;
	/** The reason the requirement was raised. */
	reason?: string | null;
	/** Priority level of this requirement. "high" by default, "critical" if deadline is within 7 days. */
	priority?: string | null;
	/** The date and time, in ISO 8601 UTC format, by which the requirement must be resolved. */
	deadline?: string | null;
	/** The schema-registry URN identifying the field this requirement applies to. Format: `urn:object:{resource_type}#{resource_id}#field:{field_name}`. */
	urn?: string | null;
	/** Dot-notation path of the field on the resource that needs to be supplied or updated. May be `null` for ad-hoc requirements (such as additional documents or free-text responses) that do not map to a specific field on the entity. */
	field_path?: string | null;
	/** The schema-registry URN of the field, from the public mapping definition. May be `null` if no mapping exists. */
	field_urn?: string | null;
	/** Optional metadata from the property mapping definition. Shape varies by requirement. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** Links to related resources. */
	_links?: Record<string, CheckoutComLink> | null;
};

/** The list of pending requirements for a sub-entity. */
export type CheckoutComEntityRequirementListResponse = {
	/** The list of pending requirements for the sub-entity. Empty when no requirements are outstanding. */
	data?: Array<CheckoutComEntityRequirementListItem> | null;
};

/** Acknowledges that a requirement response has been accepted for processing. */
export type CheckoutComEntityRequirementUpdateResponse = {
	/** The unique identifier of the requirement. */
	id?: string | null;
	/** Processing status of the submitted response. While the response is processing, the requirement is no longer retrievable via the GET endpoints; if validation fails downstream the requirement may reappear. */
	status?: string | null;
	/** The date and time, in ISO 8601 UTC format, the response was accepted. */
	submitted_at?: string | null;
	_links?: Record<string, CheckoutComLink> | null;
};

/** The EPS payment method's details and configuration. */
export type CheckoutComEps = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The purpose of the file. The value `submitted_evidence` represents the finalized evidence which was uploaded to the scheme portals. */
export type CheckoutComFilePurpose = string;

/** Details of a file from the response. */
export type CheckoutComFileResponse = {
	/** The file ID. */
	id?: string | null;
	/** The file name. */
	filename?: string | null;
	/** The file format. */
	format?: string | null;
	/** The link to retrieve the file from. */
	_links?: {
		/** The self object. */
		self?: CheckoutComLink | null;
	} | null;
};

/** File was retrieved successfully */
export type CheckoutComFileResult = {
	/** The file identifier */
	id?: string | null;
	/** The filename, including its extension */
	filename?: string | null;
	purpose?: CheckoutComFilePurpose | null;
	/** The size of the file upload object (in bytes) */
	size?: number | null;
	/** The date and time file was uploaded (in UTC) */
	uploaded_on?: string | null;
	_links?: {
		/** The file information retrieval URL */
		self?: {
			href?: CheckoutComJsonValue | null;
		} | null;
		/** The temporary file download URL. This expires after 60 minutes */
		download?: {
			href?: CheckoutComJsonValue | null;
		} | null;
	} | null;
};

/** Financial actions response details. */
export type CheckoutComFinancialAction = {
	/** The unique ID of the payment to which a financial action is associated. */
	payment_id?: string | null;
	/** The unique ID of a given financial action impacting your balances. */
	action_id?: string | null;
	/** The type of action processed. For example, authorization, capture, refund, chargeback, pay to card. */
	action_type?: string | null;
	/** The unique ID of the entity for which the payment was processed. */
	entity_id?: string | null;
	/** The unique ID of the sub-entity for which the payment was processed. */
	sub_entity_id?: string | null;
	/** The unique ID of the currency account to which the financial action amount was charged. */
	currency_account_id?: string | null;
	/** The payment method associated with the financial action. */
	payment_method?: string | null;
	/** The unique ID for processing channel configurations. */
	processing_channel_id?: string | null;
	/** An optional merchant ID used to segment your payments traffic with card schemes. */
	mid?: string | null;
	/** The payment request response code. */
	response_code?: string | null;
	/** A description of the payment request response code. */
	response_description?: string | null;
	/** The region where this payment occurred. */
	region?: string | null;
	/** The card type used to make the payment */
	card_type?: string | null;
	/** The card category used to make the payment. For example, consumer or commercial. */
	card_category?: string | null;
	/** Two-digit ISO country code of the country where the payment is processed. */
	issuer_country?: string | null;
	/** Four-digit code for retail financial services expressed in ISO 18245 format, classifying the types of goods or services you provide. */
	merchant_category_code?: string | null;
	/** The unique ID of the foreign exchange trade executed in fulfillment of a financial action. */
	fx_trade_id?: string | null;
	/** The unique number assigned to a transaction when it moves through the payment flow between the merchant bank and the cardholder's bank. */
	acquirer_reference_number?: string | null;
	/** A flag to mark if a transaction debited funds from an account to fund a non-merchant account. For example, to load a prepaid card or top up a wallet. */
	account_funding_transaction?: boolean | null;
	/** A flag to mark if the transaction honors the scheme exchange rate applicable at the time of authorization for both authorization and settlement movements. */
	scheme_fx_adjustment_eligible?: boolean | null;
	/** An ISO 8601 timestamp of when the action was processed and impacted your balances, in UTC. */
	processed_on?: string | null;
	/** An ISO 8601 timestamp of when a gateway request was made for an action, in UTC. */
	requested_on?: string | null;
	/** The breakdown of amounts within this financial action. */
	breakdown?: Array<CheckoutComFinancialActionBreakdown> | null;
	/** Identifier for the financial institution that issued the card. */
	bin?: string | null;
	/** The bank that issued the card used to make the payment. */
	issuing_bank?: string | null;
	/** Specifies the type of card payment where the cardholder is not present e.g. recurring or mail order. This could be Regular, Recurring, MOTO, Installment, or Unscheduled. */
	payment_type?: string | null;
};

export type CheckoutComFinancialActionBreakdown = {
	/** A description of the type of fee or amount. For example, authorization fee. */
	breakdown_type?: string | null;
	/** The foreign exchange rate applied to a processed financial action. */
	fx_rate_applied?: number | null;
	/** Three-digit ISO currency code of the currency a financial action is held and paid out in. */
	holding_currency?: string | null;
	/** The associated amount of the financial action in the holding currency. */
	holding_currency_amount?: number | null;
	/** Three-digit ISO currency code of a financial action when processed. */
	processing_currency?: string | null;
	/** The associated amount of the financial action in the processing currency. */
	processing_currency_amount?: number | null;
	/** The currency of the transaction. */
	transaction_currency?: string | null;
	/** The transaction amount, expressed in the transaction currency. */
	transaction_currency_amount?: number | null;
	/** The foreign exchange rate between the processing currency and the transaction currency. */
	processing_to_transaction_currency_fx_rate?: number | null;
	/** The foreign exchange rate between the transaction currency and the holding currency. This rate is inferred from both the FX Rate and Processing to Transaction Currency FX Rate columns to account for foreign exchange rates from multiple rate ticks. */
	transaction_to_holding_currency_fx_rate?: number | null;
	/** The additional level of granularity for predicted scheme fees applied. */
	fee_detail?: string | null;
	/** The percentage amount reserved from the payment. */
	reserve_rate?: string | null;
	/** The date that the reserve is scheduled to be released for a Rolling Reserve Deducted, or the date that the reserve is released for a Rolling Reserve Released financial action. */
	reserve_release_date?: string | null;
	/** The date the reserve was deducted from the payment. */
	reserve_deducted_date?: string | null;
	/** The foreign exchange rate between the holding currency and the tax currency at the point the financial action was processed. */
	tax_fx_rate?: number | null;
	/** The processing currency of the transactions covered by the scheme FX adjustment. */
	scheme_fx_adjustment_processing_currency?: string | null;
	/** The rate applied to calculate the scheme FX adjustment over eligible transactions. */
	scheme_fx_adjustment_rate_applied?: number | null;
	/** The currency of the country your entity resides in for tax purposes, if applicable. */
	entity_country_tax_currency?: string | null;
	/** The amount of tax applied, expressed in the tax currency. */
	tax_currency_amount?: number | null;
};

/** The list of financial actions in the response. */
export type CheckoutComFinancialActionListResponse = {
	/** The total number of financial actions on the current page. */
	count?: number | null;
	/** The maximum number of results included per page. */
	limit?: number | null;
	data?: Array<CheckoutComFinancialAction> | null;
	/** The `links` object. */
	_links?: {
		/** The `self` object. */
		self?: CheckoutComFinancialActionsSelfLink | null;
		/** The `next` object. */
		next?: CheckoutComFinancialActionsNextLink | null;
	} | null;
};

export type CheckoutComFinancialActionsLink = {
	href?: string | null;
};

export type CheckoutComFinancialActionsNextLink =
	CheckoutComFinancialActionsLink;

export type CheckoutComFinancialActionsSelfLink =
	CheckoutComFinancialActionsLink;

/** The response returned by the third-party endpoint the forward request was sent to. */
export type CheckoutComForwardBodyResponse = {
	/** The HTTP status code of the destination response. */
	status?: number | null;
	/** The destination response's HTTP headers. */
	headers?: Record<string, Array<string>> | null;
	/** The destination response's HTTP message body. */
	body?: string | null;
};

/** The response to the forward request. */
export type CheckoutComForwardResponse = {
	/** The unique identifier for the forward request. */
	request_id?: string | null;
	/** The HTTP response received from the destination, if the forward request completed successfully. Sensitive PCI data will be removed from the response. */
	destination_response?: CheckoutComForwardBodyResponse | null;
	/** The metadata of the forwarded card credentials. */
	source?: {
		/** The identifier of the payment instrument with the forwarded card credentials. When `source.type` is `"token"`, only returned if the `source.store_for_future_use` is true. */
		id?: string | null;
		/** The card issuer's Bank Identification Number (BIN) */
		bin?: string | null;
		/** The last four digits of the card number */
		last4?: string | null;
		/** Uniquely identifies this particular card. You can use this to compare cards across customers. */
		fingerprint?: string | null;
	} | null;
};

/** The GCash payment method's details and configuration. */
export type CheckoutComGCash = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The details of the request to forward. */
export type CheckoutComGetForwardRequestDestinationRequest = {
	/** The URL of the forward request. */
	url?: string | null;
	/** The HTTP method of the forward request. */
	method?: string | null;
	/** The HTTP headers of the forward request. Encrypted and sensitive header values are redacted. */
	headers?: Record<string, string> | null;
	/** The HTTP message body of the forward request. This is the original value used to initiate the request, with placeholder value text included. For example, `{{card_number}}` is not replaced with an actual card number. */
	body?: string | null;
};

/** The response returned by the third-party endpoint the forward request was sent to. */
export type CheckoutComGetForwardRequestDestinationResponse = {
	/** The HTTP status code returned with the destination response. */
	status?: number | null;
	/** The destination response's HTTP headers. */
	headers?: Record<string, Array<string>> | null;
	/** The destination response's HTTP message body. */
	body?: string | null;
};

/** The response to the forward request. */
export type CheckoutComGetForwardRequestResponse = {
	/** The unique identifier for the forward request. */
	request_id?: string | null;
	/** The unique reference for the forward request. */
	reference?: string | null;
	/** The client entity linked to the forward request. */
	entity_id?: string | null;
	/** The parameters of the HTTP request forwarded to the destination. */
	destination_request?: CheckoutComGetForwardRequestDestinationRequest | null;
	/** The HTTP response received from the destination. Sensitive PCI data is not included in the response. */
	destination_response?: CheckoutComGetForwardRequestDestinationResponse | null;
	/** The date and time the forward request was created, in UTC. */
	created_on?: string | null;
};

export type CheckoutComGetHostedPaymentsResponse =
	| CheckoutComGetHostedPaymentsResponseStatusPaymentPending
	| CheckoutComGetHostedPaymentsResponseStatusPaymentReceived
	| CheckoutComGetHostedPaymentsResponseStatusExpired;

/** The links related to the Hosted Payments Page. */
export type CheckoutComGetHostedPaymentsResponseLinks = {
	/** The URI of the Hosted Payments Page details. */
	self?: CheckoutComLink | null;
	/** The link to visit the Hosted Payments Page. */
	redirect?: CheckoutComLink | null;
	/** The URI of the in progress or completed payment for this Hosted Payments Page. */
	payment?: CheckoutComLink | null;
	/** The URI of the actions associated with the in progress or completed payment for this Hosted Payments Page. */
	payment_actions?: CheckoutComLink | null;
};

/** An expired Hosted Payments Page. */
export type CheckoutComGetHostedPaymentsResponseStatusExpired = {
	id?: CheckoutComHostedPaymentId | null;
	/** The status of the Hosted Payments Page: `Payment Pending`: The Hosted Payments Page can accept a payment from the customer. A payment may have been attempted by the customer but not completed successfully. `Payment Received`: A payment has been received successfully using this Hosted Payments… */
	status?: string | null;
	/** Unique identifier for an in progress or completed payment for this Payment Link. */
	payment_id?: string | null;
	/** The original payment amount. */
	amount?: number | null;
	/** The three-letter ISO currency code of the payment. */
	currency?: string | null;
	/** Your reference for the payment. */
	reference?: string | null;
	/** A description of the payment. */
	description?: string | null;
	/** The customer's details. */
	customer?: {
		/** The email address for the customer. */
		email?: string | null;
		/** The customer's name. */
		name?: string | null;
	} | null;
	/** The billing details. */
	billing?: {
		/** The billing address. */
		address?: CheckoutComAddress | null;
		/** The customer's phone number. */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	products?: CheckoutComPaymentInterfacesProducts | null;
	/** Any additional information stored at the point of creation. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The provided URL your customer will be redirected to upon a successful payment. */
	success_url?: string | null;
	/** The provided URL your customer will be redirected to if the payment is cancelled. */
	cancel_url?: string | null;
	/** The provided URL your customer will be redirected to upon a failed payment. */
	failure_url?: string | null;
	amount_allocations?: CheckoutComAmountAllocations | null;
	/** The links related to the Hosted Payments Page. */
	_links?: CheckoutComGetHostedPaymentsResponseLinks | null;
};

/** A Hosted Payments Page that can accept a payment from a customer. */
export type CheckoutComGetHostedPaymentsResponseStatusPaymentPending = {
	id?: CheckoutComHostedPaymentId | null;
	/** The status of the Hosted Payments Page: `Payment Pending`: The Hosted Payments Page can accept a payment from the customer. A payment may have been attempted by the customer but not completed successfully. `Payment Received`: A payment has been received successfully using this Hosted Payments… */
	status?: string | null;
	/** Unique identifier for an in progress or completed payment for this Payment Link. */
	payment_id?: string | null;
	/** The original payment amount. */
	amount?: number | null;
	/** The three-letter ISO currency code of the payment. */
	currency?: string | null;
	/** Your reference for the payment. */
	reference?: string | null;
	/** A description of the payment. */
	description?: string | null;
	/** The customer's details. */
	customer?: {
		/** The email address for the customer. */
		email?: string | null;
		/** The customer's name. */
		name?: string | null;
	} | null;
	/** The billing details. */
	billing?: {
		/** The billing address. */
		address?: CheckoutComAddress | null;
		/** The customer's phone number. */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	products?: CheckoutComPaymentInterfacesProducts | null;
	/** Any additional information stored at the point of creation. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The provided URL your customer will be redirected to upon a successful payment. */
	success_url?: string | null;
	/** The provided URL your customer will be redirected to if the payment is cancelled. */
	cancel_url?: string | null;
	/** The provided URL your customer will be redirected to upon a failed payment. */
	failure_url?: string | null;
	amount_allocations?: CheckoutComAmountAllocations | null;
	/** The links related to the Hosted Payments Page. */
	_links?: CheckoutComGetHostedPaymentsResponseLinks | null;
};

/** A Hosted Payments Page that has received a payment */
export type CheckoutComGetHostedPaymentsResponseStatusPaymentReceived = {
	id?: CheckoutComHostedPaymentId | null;
	/** The status of the Hosted Payments Page: `Payment Pending`: The Hosted Payments Page can accept a payment from the customer. A payment may have been attempted by the customer but not completed successfully. `Payment Received`: A payment has been received successfully using this Hosted Payments… */
	status?: string | null;
	/** Unique identifier for an in progress or completed payment for this Payment Link. */
	payment_id?: string | null;
	/** The original payment amount. */
	amount?: number | null;
	/** The three-letter ISO currency code of the payment. */
	currency?: string | null;
	/** Your reference for the payment. */
	reference?: string | null;
	/** A description of the payment. */
	description?: string | null;
	/** The customer's details. */
	customer?: {
		/** The email address for the customer. */
		email?: string | null;
		/** The customer's name. */
		name?: string | null;
	} | null;
	/** The billing details. */
	billing?: {
		/** The billing address. */
		address?: CheckoutComAddress | null;
		/** The customer's phone number. */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	products?: CheckoutComPaymentInterfacesProducts | null;
	/** Any additional information stored at the point of creation. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The provided URL your customer will be redirected to upon a successful payment. */
	success_url?: string | null;
	/** The provided URL your customer will be redirected to if the payment is cancelled. */
	cancel_url?: string | null;
	/** The provided URL your customer will be redirected to upon a failed payment. */
	failure_url?: string | null;
	amount_allocations?: CheckoutComAmountAllocations | null;
	/** The links related to the Hosted Payments Page. */
	_links?: CheckoutComGetHostedPaymentsResponseLinks | null;
};

export type CheckoutComGetPaymentLinkResponse =
	| CheckoutComPaymentLinkResponseStatusActive
	| CheckoutComPaymentLinkResponseStatusPaymentReceived
	| CheckoutComPaymentLinkResponseStatusExpired;

export type CheckoutComGetScheduleResponse = {
	/** The three-letter ISO currency code of the account's currency. */
	GBP?: {
		/** Information about how often the schedule takes place. */
		recurrence?: {
			/** Indicates the status of the payout schedule. */
			enabled?: boolean | null;
			/** Minimum available balance on the account to do a payout. If the balance is less than the threshold, then the payout instruction will not send. */
			threshold?: number | null;
			/** The ID of the platforms payment instrument used for payouts on this schedule. */
			payment_instrument_id?: string | null;
			/** Details about the payout schedule. Required if `enabled` is set to `true`. */
			schedule?: {
				/** Used to indicate how often funds should be paid out to a sub-entity. */
				frequency?: string | null;
			} | null;
		} | null;
		_links?: Record<string, CheckoutComLink> | null;
	} | null;
};

export type CheckoutComGetScheduleResponseIsv = {
	/** The three-letter ISO currency code of the account's currency. */
	GBP?: {
		/** Information about how often the payout takes place. */
		recurrence?: {
			/** Indicates whether the payout schedule is enabled. */
			enabled?: boolean | null;
			/** The minimum balance, in the minor units of the schedule's currency, required for a payout to take place. If the sub-entity's available balance is below the `threshold`, Checkout.com does not send the payout instruction. Defaults to `0` if you do not set it. */
			threshold?: number | null;
			/** The amount, in the minor units of the schedule's currency, to retain in the sub-entity's available balance. Checkout.com pays out only the funds above the `balance_minimum`, and generates no payout if there are none. Defaults to `0` if you do not set it. */
			balance_minimum?: number | null;
			/** Indicates whether to carry forward any balance below the configured minimum to the next payout. Always returned for SaaS sellers, and defaults to `false` if you do not set it. */
			carry_forward_enabled?: boolean | null;
			/** The ID of the platforms payment instrument used for payouts on this schedule. */
			payment_instrument_id?: string | null;
			/** Details about the payout schedule. Required if `enabled` is set to `true`. */
			schedule?: {
				/** Used to indicate how often funds should be paid out to a sub-entity. */
				frequency?: string | null;
			} | null;
		} | null;
		_links?: Record<string, CheckoutComLink> | null;
	} | null;
};

/** The Google Pay payment method's details and configuration. */
export type CheckoutComGooglePay = CheckoutComPaymentSetupPaymentMethod & {
	token_data?: {
		/** The encryption and signing scheme used to create this message. If not set, the default is `ECv0`. */
		protocol_version?: string | null;
		/** The signature that verifies the message came from Google, created using `ECDSA`. */
		signature?: string | null;
		/** A serialized JSON string containing the `encryptedMessage`, `ephemeralPublicKey`, and `tag`. To simplify the signature verification process, this value is serialized. */
		signed_message?: string | null;
		/** The public key provided to the Google API in the `tokenizationSpecification.parameters.gatewayMerchantId` field. */
		tokenization_key?: string | null;
	} | null;
	/** The Checkout.com Google Pay token. */
	token?: {
		/** The token identifier, prefixed by `tok_`. */
		id?: string | null;
		/** The date and time the token expires, in ISO 8601 format. */
		expires_on?: string | null;
	} | null;
	/** The network token to process the payment with. Cannot be combined with `token` or `token_data`. */
	network_token?: CheckoutComPaymentSetupNetworkToken | null;
	/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. If set to `false`, a payment instrument will not be included in the payment response. */
	store_for_future_use?: boolean | null;
	/** The customer's phone number. */
	phone?: CheckoutComPaymentSetupPhone | null;
	account_holder?: CheckoutComPaymentSetupAccountHolder | null;
	/** The list of supported card scheme names. */
	schemes?: Array<string> | null;
	/** The preferred card scheme to process the payment. */
	preferred_scheme?: string | null;
};

/** The unique identifier for a Hosted Payments Page. */
export type CheckoutComHostedPaymentId = string;

export type CheckoutComHostedPaymentsResponse = {
	id?: CheckoutComHostedPaymentId | null;
	/** A reference you can later use to identify this payment, such as an order number. */
	reference?: string | null;
	/** Related to the `allow_payment_methods` object in the request. Included in the response if an alternative payment method is passed through, but no card schemes are configured against the account. */
	warnings?: Array<{
		/** The reason for the warning */
		code?: string | null;
		/** The description of the warning code */
		description?: string | null;
		/** Payment method for which the warning applies */
		value?: string | null;
	}> | null;
	/** The links related to the hosted payment. */
	_links?: {
		self?: CheckoutComLink | null;
		redirect?: CheckoutComLink | null;
	} | null;
};

export type CheckoutComIPAddress = string;

/** The iDEAL payment method's details and configuration. */
export type CheckoutComIdeal = CheckoutComPaymentSetupPaymentMethod & {
	/** Deprecated. Use the root `description` instead. A description of the products or services being paid for. Do not include HTML tags or special characters, as these are rejected by iDEAL. */
	description?: string | null;
};

/** The response received when you attempt a repeated payment action. For example, if you attempt to refund a payment that is already refunded. */
export type CheckoutComIdempotentActionResponse = {
	/** The unique identifier for the previously completed payment action. */
	action_id?: CheckoutComActionId | null;
	/** Links related to the payment. */
	_links?: {
		/** The URI of the refunded payment. Use this to check the status of the payment. */
		payment?: CheckoutComLink | null;
	} | null;
};

/** A set of key-value pairs that you can attach to a card token or payment instrument to store your own references, such as a customer document number or partner reference. You can include a maximum of 20 key-value pairs. Each key must be between 1 and 100 characters long, and each value can be up… */
export type CheckoutComInstrumentMetadata = Record<string, string>;

/** The order's line items. */
export type CheckoutComItems = Array<{
	/** The item type. For example, `physical` or `digital`. This field is used to provide item level metadata where applicable. If `source.type` is `sequra`, this field is required. */
	type?: string | null;
	/** The digital item type. If `type` is set to `digital`, this field is required. */
	sub_type?: string | null;
	/** The descriptive name of the line item. If `source.type` is `sequra`, this field is required. */
	name?: string | null;
	/** The number of line items. If `source.type` is `sequra`, this field is required. */
	quantity?: number | null;
	/** The unit price of the item the minor currency unit. Required if `source.type` is `sequra` */
	unit_price?: number | null;
	/** The item reference or product SKU (stock-keeping unit). For Visa and Mastercard's interchange reduction programs, this value has a maximum length of 12 characters. If `source.type` is `sequra`, this field is required. */
	reference?: string | null;
	/** A code identifying a Commodity for value-added tax (VAT) purposes. */
	commodity_code?: string | null;
	/** Unit of Measure code used for an item in transaction. */
	unit_of_measure?: string | null;
	/** The total cost of the line item, in minor currency units. Calculate this using the following formula: `total_amount` = (`quantity` * `unit_price`) - `discount_amount`. If `source.type` is `sequra`, this field is required. */
	total_amount?: number | null;
	/** The tax rate of the item line in minor units. The percentage value is represented with two implicit decimals. For example, 2000=20%. */
	tax_rate?: number | null;
	/** Contains the total amount of sales tax or value-added tax (VAT) on the total purchase amount. Tax should be included in the total purchase. */
	tax_amount?: number | null;
	/** Indicates whether the products or services are tax-exempt. Set to `true` if: You are processing a card payment. The `tax_amount` field is `0` due to a tax-exempt product or service. */
	tax_exempt?: boolean | null;
	/** The discount applied to each invoice line item. */
	discount_amount?: number | null;
	/** Unified product No. defined by WeChat Pay */
	wxpay_goods_id?: string | null;
	/** Link to the line item's product page */
	url?: string | null;
	/** Link to the line item's product page */
	image_url?: string | null;
	/** Maximum date for the service to be rendered or ended. If `source.type` is `sequra` and `item.type` is `digital`, this field is required. */
	service_ends_on?: string | null;
	/** The country where the purchase was made. Format – ISO alpha-2 country code */
	purchase_country?: string | null;
	/** The foreign retailer amount the merchant applied to the transaction, in the [minor currency unit](https://www.checkout.com/docs/payments/accept-payments/format-the-amount-value). */
	foreign_retailer_amount?: number | null;
}>;

/** The KakaoPay payment method's details and configuration. */
export type CheckoutComKakaoPay = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The Klarna payment method's details and configuration. */
export type CheckoutComKlarna = CheckoutComPaymentSetupPaymentMethod &
	CheckoutComPaymentMethodInitialization & {
		/** Specifies whether to return the customer's bank account details after the Klarna payment is confirmed. This enables you to run your own risk checks before you capture the payment. If you set this to `true`, you must set `settings.capture` to `false`. */
		await_risk_check?: boolean | null;
		/** The next available action for the payment method. */
		action?: {
			/** The type of action. */
			type?: string | null;
			/** The client token for the Klarna SDK. */
			client_token?: string | null;
			/** The session ID. */
			session_id?: string | null;
		} | null;
		account_holder?: CheckoutComKlarnaAccountHolder | null;
		/** The IBAN of the account used to complete Klarna verification. */
		iban?: string | null;
	};

/** The account holder details returned by Klarna after the shopper completes verification. */
export type CheckoutComKlarnaAccountHolder = {
	/** The full name of the account holder. */
	name?: string | null;
};

/** The KNET payment method's details and configuration. */
export type CheckoutComKnet = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

export type CheckoutComLink = {
	/** The link URL */
	href?: string | null;
};

/** Links related to the search. */
export type CheckoutComLinks = {
	/** A link to the next page of results, if the search returned more results than the value specified in `limit`. Pagination links expire after 24 hours. If you attempt to access the link after this time, you receive a `404 Not Found` response code. */
	next?: CheckoutComLink | null;
};

/** An optional description that is displayed on the customer's statement identifying a purchase, in the specified local character set. This does not override the value supplied in `BillingDescriptor`. */
export type CheckoutComLocalBillingDescriptor = {
	/** A dynamic description of the card payment. Other payment methods will not display this description. The character set specified will determine the maximum length of the field. For `katakana`, the maximum length is 23 characters, equivalent to 23 katakana characters. For `kanji`, the maximum… */
	name?: string | null;
	character_set?: (CheckoutComLocalCharacterSets & CheckoutComJsonValue) | null;
};

export type CheckoutComLocalCharacterSets = string;

/** The MBWay payment method's details and configuration. */
export type CheckoutComMBWay = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The MobilePay payment method's details and configuration. */
export type CheckoutComMobilePay = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The Multibanco payment method's details and configuration. */
export type CheckoutComMultibanco = CheckoutComPaymentSetupPaymentMethod & {
	/** The account holder's name. */
	account_holder_name?: string | null;
};

/** Network token details */
export type CheckoutComNetworkToken = {
	/** The network token's unique identifier. */
	id?: string | null;
	/** The token status */
	state?: string | null;
};

/** The Octopus payment method's details and configuration. */
export type CheckoutComOctopus = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** A line item from the customer's order. */
export type CheckoutComOrderItem = {
	/** The descriptive name of the line item. */
	name?: string | null;
	/** The quantity of the line item. */
	quantity?: number | null;
	/** The unit price of the line item, in minor currency units. */
	unit_price?: number | null;
	/** The total cost of the line item, in minor currency units. Include any tax and discounts applied, using the formula: `value = (quantity x unit_price) - discount_amount`. */
	total_amount?: number | null;
	/** The line item reference or product stock keeping unit (SKU). */
	reference?: string | null;
	/** The discount applied to each invoice line item. */
	discount_amount?: number | null;
	/** Link to the line item's product page. */
	url?: string | null;
	/** Link to the item image to show in the order confirmation. */
	image_url?: string | null;
	/** The item type. For example, physical or digital. */
	type?: string | null;
	/** The category of the line item. For example, electronics or groceries. */
	category?: string | null;
};

/** The P24 (Przelewy24) payment method's details and configuration. */
export type CheckoutComP24 = CheckoutComPaymentSetupPaymentMethod & {
	/** The account holder's details. */
	account_holder?: {
		/** The account holder's name. */
		name?: string | null;
		/** The account holder's email address. */
		email?: string | null;
	} | null;
};

/** Processing object */
export type CheckoutComPartnerMetadata = {
	/** Order id */
	order_id?: string | null;
	/** Customer id */
	customer_id?: string | null;
	/** The unique identifier for the session created. */
	session_id?: string | null;
	/** The client token to pass to the client when initializing the JavaScript SDK. */
	client_token?: string | null;
};

/** The Pay by Bank (Open Banking) payment method's details and configuration. */
export type CheckoutComPayByBank = CheckoutComPaymentSetupPaymentMethod &
	CheckoutComPaymentMethodInitialization & {
		/** The identifier of the bank the customer has selected for the payment. */
		bank_id?: string | null;
		/** Filters the list of banks returned by the `select_bank` action to the specified search term. The search matches strictly against the bank's display name; searching for a bank identifier such as `ob-natwest` does not return any results. Searches are returned within the payment method to show… */
		search_query?: string | null;
		/** The next available action for the payment method. */
		action?: {
			/** The type of action. */
			type?: string | null;
			/** The list of banks available for the customer to select. */
			banks?: Array<{
				/** The unique identifier of the bank. */
				bank_id?: string | null;
				/** The display name of the bank. */
				display_name?: string | null;
				/** The URL of the bank's logo. */
				logo_url?: string | null;
				/** Whether the bank is currently available for selection. */
				available?: boolean | null;
			}> | null;
		} | null;
	};

/** The PayNow payment method's details and configuration. */
export type CheckoutComPayNow = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The PayPal payment method's details and configuration. */
export type CheckoutComPayPal = CheckoutComPaymentSetupPaymentMethod &
	CheckoutComPaymentMethodInitialization & {
		/** The user action for the PayPal widget. `pay_now` - After the customer clicks the PayPal button, the customer is redirected to a page to enter payment details and immediately directed to finalize the payment. `continue` - After the customer clicks the PayPal button, the customer is redirected to… */
		user_action?: string | null;
		/** The brand name to display in the PayPal checkout experience. */
		brand_name?: string | null;
		/** Where to obtain the shipping information. `no_shipping` - Redacts the shipping address from the PayPal pages. `get_from_file` - Obtains the shipping address from the customer's PayPal account. `set_provided_address` - Uses the shipping address provided by the merchant. */
		shipping_preference?: string | null;
		/** The plan details for a recurring payment with PayPal. */
		billing_type?: string | null;
		/** The next available action for the payment method. */
		action?: {
			/** The type of action. */
			type?: string | null;
			/** The PayPal order ID to use with the PayPal SDK. */
			order_id?: string | null;
		} | null;
	};

export type CheckoutComPayin = {
	/** The unique identifier of the payment. */
	id?: string | null;
	/** The UTC date and time the payment was requested, in ISO 8601 format. */
	requested_on?: string | null;
	/** The source of the payment. */
	source?: {
		/** The payment source type. For payment request sources that result in a card token, this will be `card`. For example, a token or source ID. */
		type?: string | null;
		/** The card expiration month. */
		expiry_month?: string | null;
		/** The card expiration year. */
		expiry_year?: string | null;
		/** The cardholder's name. */
		name?: string | null;
		/** The card scheme. */
		scheme?: string | null;
		/** The local co-branded card scheme. */
		local_schemes?: Array<string> | null;
		/** The last four digits of the card number. */
		last4?: string | null;
		/** The card's unique fingerprint. You can use the card fingerprint to compare cards across customers. */
		fingerprint?: string | null;
		/** The card issuer's Bank Identification Number (BIN). */
		bin?: string | null;
		/** The card type. */
		card_type?: string | null;
		/** The card wallet type. */
		card_wallet_type?: string | null;
		/** The card issuer. */
		issuer?: string | null;
		/** The issuer country, as a [two-letter ISO country code](https://www.checkout.com/docs/developer-resources/codes/country-codes). */
		issuer_country?: string | null;
		/** The result of the Address Verification System (AVS) check. */
		avs_check?: string | null;
	} | null;
	/** The original payment amount. */
	amount?: number | null;
	/** The full amount from the original authorization, if a partial authorization was requested. */
	amount_requested?: number | null;
	/** The currency of the payment, as a [three-letter ISO currency code](https://www.checkout.com/docs/developer-resources/codes/currency-codes). */
	currency?: string | null;
	/** The type of payment. This field is returned for card payments where the cardholder was not present. For example, recurring payments or mail order / telephone order (MOTO) payments. */
	payment_type?: string | null;
	/** The unique identifier of the processing channel that was used for the payment. */
	processing_channel_id?: string | null;
	/** The reference for the payment. */
	reference?: string | null;
	/** The status of the payment. */
	status?: string | null;
	/** The payment's balances. */
	balances?: {
		/** The total amount that was authorized. */
		total_authorized?: number | null;
		/** The total amount that was captured. */
		total_captured?: number | null;
		/** The total amount that was refunded. */
		total_refunded?: number | null;
	} | null;
	/** Details relating to payments processed with 3D Secure (3DS). */
	'3ds'?: {
		/** The Electronic Commerce Indicator (ECI). */
		eci?: string | null;
		/** The version of 3DS that was used for authentication. */
		version?: string | null;
	} | null;
	/** The payment's risk assessment results. */
	risk?: {
		/** Specifies whether the payment was flagged by a risk check. */
		flagged?: boolean | null;
		/** The risk score calculated by our Fraud Detection engine. This field is only returned if sufficient data was provided to Fraud Detection. */
		score?: string | null;
	} | null;
	/** The customer linked to the payment. */
	customer?: {
		/** The customer's email address. */
		email?: string | null;
		/** The customer's name. */
		name?: string | null;
	} | null;
	/** An optional description displayed on the customer's statement identifying a purchase. Applies to card payments only. */
	billing_descriptor?: {
		/** The reference displayed on the customer's bank statement. */
		name?: string | null;
		/** The city from which the payment originated. */
		city?: string | null;
	} | null;
	/** A set of key-value pairs attached to the payout, used to store additional information. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	actions?: Array<{
		/** The unique identifier of the payment action, including authentication and disputes. */
		id?: string | null;
		/** The type of action. */
		type?: string | null;
		/** The action outcome. */
		status?: string | null;
		/** The date and time the action was processed. */
		processed_on?: string | null;
		/** The action amount in minor currency units. */
		amount?: number | null;
		/** The issuer authorization code for cards. */
		auth_code?: string | null;
		/** The response code. */
		response_code?: string | null;
		/** The response summary. */
		response_summary?: string | null;
		/** Your reference for the action. */
		reference?: string | null;
		processing?: {
			/** A unique identifier for the capture that is submitted to the card scheme during processing. */
			acquirer_reference_number?: string | null;
		} | null;
		/** The risk score calculated by our Fraud Detection engine. This field is only returned if sufficient data was provided to Fraud Detection. */
		fraud_score?: string | null;
		/** The reason for the response status. This is only available as a result of a 3DS2 authentication. */
		response_status_reason?: string | null;
		/** The authentication type used. */
		authentication_experience?: string | null;
		/** The reason code provided by the card scheme. This only applies to disputes. */
		reason_code?: string | null;
	}> | null;
};

export type CheckoutComPayinResponse = {
	data?: Array<CheckoutComPayin> | null;
	_links?: CheckoutComLinks | null;
};

export type CheckoutComPaymentAction = {
	/** The unique identifier of the payment action */
	id?: CheckoutComActionId | null;
	/** The type of action */
	type?: string | null;
	/** The date/time the action was processed */
	processed_on?: CheckoutComServerTimestamp | null;
	/** The action amount */
	amount?: number | null;
	/** Whether the action was successful */
	approved?: boolean | null;
	/** The issuer authorization code for cards. Only applicable for payins. */
	auth_code?: string | null;
	/** The Gateway response code */
	response_code?: string | null;
	/** The Gateway response summary */
	response_summary?: string | null;
	/** The authorization type. Only applicable for payins. */
	authorization_type?: string | null;
	/** Your reference for the action. Only applicable for payins. */
	reference?: string | null;
	/** The sub-entities that the payment is being processed on behalf of. Only applicable for payins. */
	amount_allocations?: CheckoutComAmountAllocations | null;
	/** Returns information related to the processing of the payment. Only applicable for payins. */
	processing?: {
		/** A unique identifier for the authorization that is submitted to the card scheme during processing */
		retrieval_reference_number?: string | null;
		/** A unique identifier for the capture that is submitted to the card scheme during processing */
		acquirer_reference_number?: string | null;
		/** A unique identifier for the transaction generated by the acquirer */
		acquirer_transaction_id?: string | null;
		/** The Checkout.com action ID of the capture you wanted to refund. Required only for PayPal and Riverty. */
		capture_action_id?: string | null;
	} | null;
	/** The order's line item or product that is being purchased. Only applicable for payins. */
	items?: CheckoutComItems | null;
	/** A set of key-value pairs that you can attach to an action. Only applicable for payins. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
};

export type CheckoutComPaymentActionSummary = {
	/** The unique identifier of the payment action */
	id?: CheckoutComActionId | null;
	/** The type of action */
	type?: string | null;
	/** The Gateway response code */
	response_code?: string | null;
	/** The Gateway response summary */
	response_summary?: string | null;
};

/** The payment actions */
export type CheckoutComPaymentActionsResponse = Array<CheckoutComPaymentAction>;

export type CheckoutComPaymentAuthenticationData = {
	/** The authentication experience that was used to authenticate the payment. */
	experience?: string | null;
};

/** Customer details */
export type CheckoutComPaymentContextCustomer = {
	/** The customer's email address. */
	email?: string | null;
	/** The customer's name. */
	name?: string | null;
};

/** Get Payment Context Details response. */
export type CheckoutComPaymentContextDetails = {
	/** The unique identifier of the payment context. */
	id?: string | null;
	/** The status of the payment context. */
	status?: string | null;
	payment_request?: CheckoutComPaymentContextDetailsRequest | null;
	partner_metadata?: CheckoutComPartnerMetadata | null;
};

export type CheckoutComPaymentContextDetailsRequest = {
	source?: CheckoutComPaymentContextSource | null;
	/** The payment context payment amount. The amount must be provided in the minor currency unit. */
	amount?: number | null;
	/** The three-letter ISO currency code. */
	currency?: string | null;
	/** Set this value to `Recurring` if the payment is going to be paid in multiple installments. */
	payment_type?: string | null;
	/** Specifies whether to capture the later payment (if applicable). */
	capture?: boolean | null;
	customer?: CheckoutComPaymentContextCustomer | null;
	shipping?: CheckoutComShipping | null;
	/** Use the processing object to influence or override the data during the payment processing. */
	processing?: CheckoutComPaymentContextProcessing | null;
	/** The processing channel to be used for the payment. */
	processing_channel_id?: string | null;
	/** A reference you can later use to identify this payment context, such as an order number. Can only be alphanumeric and must be unique for Benefit. For American Express, the string limit is 30 characters. */
	reference?: string | null;
	/** A description of the payment context. */
	description?: string | null;
	/** For redirect payment methods, this overrides the default success redirect URL configured on your account. */
	success_url?: string | null;
	/** For redirect payment methods, this overrides the default failure redirect URL configured on your account. */
	failure_url?: string | null;
	items?: CheckoutComPaymentContextItems | null;
	/** A set of key-value pairs store additional information about a transaction. You can send custom fields and up to five user-defined fields, which can be used for reporting purposes. You can supply fields of type `string`; `number`; `boolean`. Arrays and objects are not supported. You can provide… */
	metadata?: Record<string, CheckoutComJsonValue> | null;
};

/** Payment Context's unique identifier. */
export type CheckoutComPaymentContextId = string;

/** The order's line items. Required for Klarna payments. */
export type CheckoutComPaymentContextItems = Array<{
	/** The item type. For example, `physical`, `digital`. */
	type?: string | null;
	/** The descriptive name of the line item. */
	name?: string | null;
	/** The number of line items. */
	quantity?: number | null;
	/** The unit price of the item in minor currency unit. */
	unit_price?: number | null;
	/** The item reference or product SKU (stock-keeping unit). */
	reference?: string | null;
	/** The total cost of the line item (including any tax and discount amount) in minor currency unit. Value = (quantity x unit_price) - discount_amount. */
	total_amount?: number | null;
	/** The tax rate of the item line in minor units. The percentage value is represented with two implicit decimals. For example, 2000=20%. */
	tax_rate?: number | null;
	/** The total amount of sales tax or value-added tax (VAT) on the total purchase amount. Tax should be included in the total purchase. */
	tax_amount?: number | null;
	/** The discount applied to each invoice line item. */
	discount_amount?: number | null;
	/** Link to the line item's product page. */
	url?: string | null;
	/** Link to the line item's product page. */
	image_url?: string | null;
}>;

/** Klarna Source */
export type CheckoutComPaymentContextKlarnaSource = {
	/** The source type of the payment context request. */
	type?: string | null;
	account_holder?: {
		billing_address?: {
			/** The billing country or purchase country of the customer. The two-letter ISO country code of the address */
			country?: string | null;
		} | null;
	} | null;
};

/** PayPal Source */
export type CheckoutComPaymentContextPayPalSource = {
	/** The source type of the payment context request. */
	type?: string | null;
};

/** Use the processing object to influence or override the data sent during card processing. */
export type CheckoutComPaymentContextProcessing = {
	/** The plan details for a recurring payment with PayPal. This is required when `payment_type: "recurring"`. */
	plan?: {
		/** Type of payment plan. */
		type?: string | null;
		skip_shipping_address?: boolean | null;
		immutable_shipping_address?: boolean | null;
	} | null;
	/** The discount amount the merchant applied to the transaction. */
	discount_amount?: number | null;
	/** The total freight or shipping and handling charges for the transaction. */
	shipping_amount?: number | null;
	/** The total tax amount for the transaction, in [minor currency units](https://www.checkout.com/docs/payments/accept-payments/calculating-the-amount). */
	tax_amount?: number | null;
	/** Invoice ID number. */
	invoice_id?: string | null;
	/** The label that overrides the business name in the PayPal account on the PayPal pages. */
	brand_name?: string | null;
	/** The language and region of the customer in ISO 639-2 language code; value consists of language-country. */
	locale?: string | null;
	/** Shipping preference. */
	shipping_preference?: string | null;
	/** Property required by PayPal to have an appropriate payment flow. */
	user_action?: string | null;
	/** An array of key-and-value pairs with merchant-specific data for the transaction. */
	partner_customer_risk_data?: {
		/** The key for the pair. */
		key?: string | null;
		/** The value for the pair. */
		value?: string | null;
	} | null;
	/** Promo codes - An array that can be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. */
	custom_payment_method_ids?: Array<string> | null;
	airline_data?: CheckoutComAirlineData | null;
	accommodation_data?: CheckoutComAccommodationData | null;
};

export type CheckoutComPaymentContextResponse = {
	id?: CheckoutComPaymentContextId | null;
	/** The payment amount. */
	amount?: number | null;
	/** The date and time when the payment context was processed in UTC. */
	processed_on?: CheckoutComServerTimestamp | null;
	/** The status of the payment context. */
	status?: string | null;
	/** The gateway response code. */
	response_code?: string | null;
	/** The gateway response summary. */
	response_summary?: string | null;
	available_payment_types?: CheckoutComAvailablePaymentTypes | null;
	unavailable_payment_types?: CheckoutComUnavailablePaymentTypes | null;
	partner_metadata?: CheckoutComPartnerMetadata | null;
	/** The links related to the payment. */
	_links?: {
		/** The URI of the Payment Context. */
		self?: CheckoutComLink | null;
	} | null;
};

/** The source of the payment. */
export type CheckoutComPaymentContextSource =
	| CheckoutComPaymentContextKlarnaSource
	| CheckoutComPaymentContextPayPalSource
	| CheckoutComPaymentContextStcPaySource
	| CheckoutComPaymentContextTabbySource;

/** StcPay Source */
export type CheckoutComPaymentContextStcPaySource = {
	/** The source type of the payment context request. */
	type?: string | null;
};

/** PayPal Source */
export type CheckoutComPaymentContextTabbySource = {
	/** The source type of the payment context request. */
	type?: string | null;
};

export type CheckoutComPaymentData = {
	/** The payment's unique identifier */
	id?: string | null;
	/** The unique identifier of the payment action */
	action_id?: string | null;
	/** The processing channel used for the payment. */
	processing_channel_id?: string | null;
	/** The amount that is being disputed, in the processing currency */
	amount?: number | null;
	/** The payment currency */
	currency?: string | null;
	/** An optional reference to identify the payment. */
	reference?: string | null;
	/** The payment method used */
	method?: string | null;
	/** The acquirer reference number (ARN) */
	acquirer_reference_number?: string | null;
	/** The merchant category code (MCC) for the payment. */
	mcc?: string | null;
	/** Specifies if the payment was authenticated with 3DS. */
	'3ds'?: {
		/** The 3D Secure version used for authentication. */
		version?: string | null;
		/** The issuer's 3D Secure (3DS) enrollment status: `Y`: issuer enrolled; `N`: customer not enrolled; `U`: enrollment status unknown. */
		enrolled?: string | null;
	} | null;
	/** The final Electronic Commerce Indicator (ECI) security level used to authorize the payment. The ECI indicator is applicable to 3D Secure (3DS) and network token payments. */
	eci?: string | null;
	/** Specifies whether there is a refund against the payment. */
	has_refund?: boolean | null;
	/** The date and time at which the payment was requested */
	processed_on?: string | null;
};

/** A source-based APM Declined payment source response */
export type CheckoutComPaymentDeclinedSourceResponse = {
	/** The payment instrument identifier */
	id?: string | null;
	/** The type of payment source */
	type?: string | null;
};

/** Payment response */
export type CheckoutComPaymentDetails = {
	/** Payment unique identifier */
	id?: CheckoutComPaymentId | null;
	/** The date/time the payment was requested */
	requested_on?: CheckoutComServerTimestamp | null;
	source?: CheckoutComPaymentDetailsResponseSource | null;
	/** The destination of the payment */
	destination?: CheckoutComPaymentResponseDestination | null;
	/** The original payment amount */
	amount?: number | null;
	/** The full amount from the original authorization, if a partial authorization was requested. */
	amount_requested?: number | null;
	/** The three-letter ISO currency code of the payment */
	currency?: string | null;
	/** This must be specified for card payments where the cardholder is not present (For example, recurring or mail order / telephone order) */
	payment_type?: string | null;
	/** The details of a recurring subscription or installment */
	payment_plan?: (CheckoutComPlanRecurring | CheckoutComPlanInstallment) | null;
	/** Your reference for the payment */
	reference?: string | null;
	/** A description of the payment */
	description?: string | null;
	/** Whether the payment was successful */
	approved?: boolean | null;
	/** The timestamp (ISO 8601 code) for when the authorization's validity period expires */
	expires_on?: string | null;
	/** The status of the payment */
	status?: string | null;
	/** The payment balances */
	balances?: CheckoutComPaymentResponseBalances | null;
	/** Provides information relating to the processing of 3D Secure payments */
	'3ds'?: CheckoutCom3dsData | null;
	/** Provides information relating to the authentication of the payment. */
	authentication?: CheckoutComPaymentAuthenticationData | null;
	/** Returns the payments risk assessment results */
	risk?: {
		/** Whether the payment was flagged by a risk check */
		flagged?: boolean | null;
		/** The risk score calculated by our Fraud Detection engine. Absent if not enough data provided. */
		score?: number | null;
	} | null;
	/** The customer to which this payment is linked */
	customer?: {
		/** The unique identifier of the customer. This can be passed as a source when making a payment */
		id?: string | null;
		/** The customer's email address */
		email?: string | null;
		/** The customer's name */
		name?: string | null;
		summary?: CheckoutComCustomerSummary | null;
	} | null;
	billing_descriptor?: CheckoutComBillingDescriptor | null;
	/** The payment shipping details */
	shipping?: {
		/** The shipping address */
		address?: CheckoutComAddress | null;
		/** The phone number associated with the shipping address */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	/** The IP address used to make the payment. Used by Checkout.com's risk engine to check the customer's IP address – only accepts IPv4 and IPv6 addresses. */
	payment_ip?: CheckoutComIPAddress | null;
	/** Information about the sender of the payment's funds */
	sender?: CheckoutComPaymentDetailsResponseSender | null;
	amount_allocations?: CheckoutComAmountAllocations | null;
	recipient?: CheckoutComPaymentRecipient | null;
	processing?: CheckoutComProcessingData | null;
	items?: CheckoutComItems | null;
	/** A set of key-value pairs that you can attach to a payment. It can be useful for storing additional information in a structured format */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The final Electronic Commerce Indicator (ECI) security level used to authorize the payment. Applicable for 3D Secure and network token payments */
	eci?: string | null;
	/** The scheme transaction identifier */
	scheme_id?: string | null;
	/** A summary of the payment's actions, returned when a session ID is used to get the payment details */
	actions?: Array<CheckoutComPaymentActionSummary> | null;
	retry?: CheckoutComRetryGetResponse | null;
	/** The flag indicating if Checkout Network Token was available for the payment */
	cko_network_token_available?: boolean | null;
	/** Details about the payment instruction. */
	instruction?: {
		/** The purpose of the payment. */
		purpose?: string | null;
	} | null;
	/** The links related to the payment */
	_links?: {
		/** The URI of the payment */
		self?: CheckoutComLink | null;
		/** A link to the payment's associated actions */
		actions?: CheckoutComLink | null;
		/** A link to increment the authorization, where applicable */
		authorize?: CheckoutComLink | null;
		/** A link to void the payment, where applicable */
		void?: CheckoutComLink | null;
		/** A link to capture the payment, where applicable */
		capture?: CheckoutComLink | null;
		/** A link to refund the payment, where applicable */
		refund?: CheckoutComLink | null;
	} | null;
};

/** Information about the sender of the payment's funds */
export type CheckoutComPaymentDetailsResponseSender =
	| CheckoutCom01PaymentResponseIndividualSender
	| CheckoutCom02PaymentResponseCorporateSender
	| CheckoutCom03PaymentResponseInstrumentSender;

/** The source of the payment */
export type CheckoutComPaymentDetailsResponseSource =
	| CheckoutComPaymentGetResponseCardSource
	| CheckoutComPaymentGetResponseAchSource
	| CheckoutComPaymentGetResponseAlmaSource
	| CheckoutComPaymentGetResponseBancontactSource
	| CheckoutComPaymentGetResponseBlikSource
	| CheckoutComPaymentGetResponseCurrencyAccountSource
	| CheckoutComPaymentGetResponseEPSSource
	| CheckoutComPaymentGetResponseIdealSource
	| CheckoutComPaymentGetResponseKlarnaSource
	| CheckoutComPaymentGetResponseKnetSource
	| CheckoutComPaymentGetResponseMultibancoSource
	| CheckoutComPaymentGetResponseP24Source
	| CheckoutComPaymentGetResponsePayPalSource
	| CheckoutComPaymentGetResponseQPaySource
	| CheckoutComPaymentGetResponseSEPAV4Source
	| CheckoutComPaymentGetResponseBacsSource
	| CheckoutComPaymentGetResponseSwishSource
	| CheckoutComPaymentGetResponseSequraSource
	| CheckoutComPaymentGetResponseTamaraSource
	| CheckoutComPaymentGetResponseTwintSource;

/** Ordered list of payment details response source types */
export type CheckoutComPaymentDetailsResponseSourceType = string;

/** ACH Direct Debit Source */
export type CheckoutComPaymentGetResponseAchSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The instrument ID */
	id?: string | null;
	account_holder?: CheckoutComPaymentResponseAchAccountHolder | null;
};

/** Alma Source */
export type CheckoutComPaymentGetResponseAlmaSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
};

/** Bacs Direct Debit Source */
export type CheckoutComPaymentGetResponseBacsSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The instrument ID */
	id?: string | null;
};

/** Bancontact Source */
export type CheckoutComPaymentGetResponseBancontactSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The IBAN of the Consumer Bank account used for payment (if applicable). */
	iban?: string | null;
	/** The Bank Code of the Consumer Bank account used for payment (if applicable). Example: BIC, Sort Code. */
	bic?: string | null;
};

/** Blik Source */
export type CheckoutComPaymentGetResponseBlikSource = {
	/** The payment source type. */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The Checkout.com source identifier for the partner agreement created during a Blik recurring payment. Use this value as `source.id` (with `source.type: id`) to process subsequent merchant-initiated payments against the same agreement. */
	id?: string | null;
};

/** A card payment source */
export type CheckoutComPaymentGetResponseCardSource = {
	/** The payment source type. */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The payment source identifier that can be used for subsequent payments. For new sources, this will only be returned if the payment was approved */
	id?: string | null;
	/** The payment source owner's billing address */
	billing_address?: CheckoutComAddress | null;
	/** The payment source owner's phone number */
	phone?: CheckoutComPhoneNumber | null;
	/** The expiry month */
	expiry_month?: number | null;
	/** The expiry year */
	expiry_year?: number | null;
	/** The cardholder's name */
	name?: string | null;
	/** The card scheme */
	scheme?: string | null;
	/** Replaced by `local_schemes` The local co-branded card scheme. */
	scheme_local?: string | null;
	/** The local co-branded card schemes. */
	local_schemes?: Array<string> | null;
	/** The last four digits of the card number */
	last4?: string | null;
	/** Uniquely identifies this particular card number. You can use this to compare cards across customers. */
	fingerprint?: string | null;
	/** The card issuer's Bank Identification Number (BIN) */
	bin?: string | null;
	/** The card type */
	card_type?: string | null;
	/** The card category */
	card_category?: string | null;
	/** The card wallet type */
	card_wallet_type?: string | null;
	/** The name of the card issuer */
	issuer?: string | null;
	/** The card issuer's country (two-letter ISO code) */
	issuer_country?: string | null;
	/** The issuer/card scheme product identifier */
	product_id?: string | null;
	/** The issuer/card scheme product type */
	product_type?: string | null;
	/** The Address Verification System check result */
	avs_check?: string | null;
	/** The card verification value (CVV) check result */
	cvv_check?: string | null;
	/** A unique reference to the underlying card for network tokens (e.g., Apple Pay, Google Pay) */
	payment_account_reference?: string | null;
	/** The JWE encrypted full card number that has been updated by real-time account updater. */
	encrypted_card_number?: string | null;
	/** Specifies what card information was updated by the Real-Time Account Updater. */
	account_update_status?: string | null;
	/** Provides the failure code if the Real-Time Account Updater fails to update the card information. */
	account_update_failure_code?: string | null;
	/** Information about the account holder of the card */
	account_holder?: Record<string, CheckoutComJsonValue> | null;
};

/** Currency Account Source */
export type CheckoutComPaymentGetResponseCurrencyAccountSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The ID of the currency account */
	id?: string | null;
	/** If specified, indicates the amount in the source currency to be paid out. If omitted, the root amount in the destination currency will be used. The amount must be provided in the minor currency unit. */
	amount?: number | null;
};

/** EPS Source */
export type CheckoutComPaymentGetResponseEPSSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** Purpose of the payment as appearing on customer's bank statement. */
	purpose?: string | null;
	/** Bank Identifier Code (BIC). It can be exactly 8 characters or 11 characters long. */
	bic?: string | null;
	/** International Bank Account Number (IBAN) without whitespaces. */
	iban?: string | null;
	/** Account holder information. */
	account_holder_name?: string | null;
	account_holder?: CheckoutComAccountHolderEps | null;
};

/** Ideal Source */
export type CheckoutComPaymentGetResponseIdealSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The account holder information */
	account_holder?: string | null;
	/** The account holder's name */
	account_holder_name?: string | null;
	/** Bank Identifier Code (BIC). It can be exactly 8 characters or 11 characters long */
	bic?: string | null;
	/** Description of the product(s) or services being paid for */
	description?: string | null;
	/** The IBAN of the Consumer Bank account used for payment (if applicable). */
	iban?: string | null;
};

/** Klarna Source */
export type CheckoutComPaymentGetResponseKlarnaSource = {
	/** The payment source type. */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The account holder's details. */
	account_holder?: {
		/** The account holder's first name. */
		first_name?: string | null;
		/** The account holder's last name. */
		last_name?: string | null;
		/** The account holder's billing address. */
		billing_address?: {
			/** The first line of the billing address. */
			address_line1?: string | null;
			/** The second line of the billing address. */
			address_line2?: string | null;
			/** The billing address city. */
			city?: string | null;
			/** The billing address ZIP or postal code. */
			zip?: string | null;
			/** The two-letter ISO country code of the billing address. */
			country?: string | null;
		} | null;
		/** The account holder's email address. */
		email?: string | null;
		/** The account holder's date of birth. */
		date_of_birth?: string | null;
		/** The account holder's full name. */
		account_holder_name?: string | null;
		/** The account's international bank account number (IBAN). The IBAN is a standardized international format for identifying bank accounts across countries. */
		iban?: string | null;
		/** The account holder's account number. */
		account_number?: string | null;
		/** A unique code that identifies the bank the account is held with. */
		bank_code?: string | null;
		/** The name of the bank the account is held with. */
		bank_name?: string | null;
		/** The account's bank identifier code (BIC). A BIC is a standardized international code used by banks to identify themselves in financial transactions. Also referred to as a SWIFT code. */
		bic?: string | null;
		/** The account holder's gender. */
		gender?: string | null;
		/** The account holder's phone number. */
		phone?: {
			/** The international country calling code. */
			country_code?: string | null;
			/** The phone number. */
			number?: string | null;
		} | null;
	} | null;
};

/** KNet Source */
export type CheckoutComPaymentGetResponseKnetSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** Required for KNet Gateway payments. This field enables the issuer's site to select the consumer's preferred language. For example, the language selected on the merchant's site – if the issuer's site supports it. Code list in accordance with ISO 639-1. (Arabic = 'ar', English = 'en'). Note that… */
	language?: string | null;
	/** User-defined field that can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed. */
	user_defined_field1?: string | null;
	/** User-defined field can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed. */
	user_defined_field2?: string | null;
	/** User-defined field can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed. Note that this field must be omitted when the `card_token` field is not… */
	user_defined_field3?: string | null;
	/** User-defined field can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed. */
	user_defined_field4?: string | null;
	/** User-defined field can be used to pass and store any additional transaction data required to be archived with the transaction and available as a searching criterion. Only alphanumeric characters and spaces are allowed. Note that this field must be omitted when the `ptlf` field is not empty. This… */
	user_defined_field5?: string | null;
	/** This token allows re-usage of card details for multiple payments. This 8-digit token should be generated by a merchant. When a subsequent payment is initialized with the same card token, a customer is presented with two options. The customer can choose to pay with KFast (doesn't need to enter… */
	card_token?: string | null;
	/** This is an ID for merchant PTLF functionality tracking. Only alphanumeric characters are allowed. Note that `user_defined_field5` must be omitted when the `ptlf` field is not empty. This restriction exists because a PTLF value is passed to KNet Gateway as `user_defined_field5`. */
	ptlf?: string | null;
	/** The payment identifier assigned by KNet Gateway. */
	knet_payment_id?: string | null;
	/** The state of the payment, returned by KNet Gateway after the customer is redirected from the payment page. */
	knet_result?: string | null;
	/** The state of the payment, returned by KNet Gateway in the response from the payment inquiry. This field is populated in rare cases when the redirection from the payment page did not occur properly. */
	inquiry_result?: string | null;
	/** The result transaction reference, given by some banks/institutions. */
	bank_reference?: string | null;
	/** The transaction identifier assigned by KNet Gateway. */
	knet_transaction_id?: string | null;
	/** The resulting authorization code from the issuing bank. */
	auth_code?: string | null;
	/** The auth response code / reason code relating to the issuing bank authorization code. */
	auth_response_code?: string | null;
	/** The transaction date in the authorization system format, with the value defined by the issuing bank, so may not match the actual transaction date. The format is `MMDD`. */
	post_date?: string | null;
	/** The Address Verification Response returned from the address verification service. */
	avr?: string | null;
	/** The KNET error code for transaction processing. */
	error?: string | null;
	/** The KNET text detail for the error, including an error code. */
	error_text?: string | null;
};

/** Multibanco Source */
export type CheckoutComPaymentGetResponseMultibancoSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** Multibanco payment reference */
	payment_reference?: string | null;
	/** The identifier of a supplier charging for its service or product */
	service_supplier_id?: string | null;
};

/** P24 Source */
export type CheckoutComPaymentGetResponseP24Source = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** P24-generated payment descriptor, which contains the requested billing descriptor or the merchant's default descriptor (subject to truncation). */
	p24_descriptor?: string | null;
};

/** PayPal Source */
export type CheckoutComPaymentGetResponsePayPalSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The account holder details */
	account_holder?: {
		/** The account holder email address. */
		email?: string | null;
		/** The full name of the account holder */
		full_name?: string | null;
	} | null;
};

/** QPay Source */
export type CheckoutComPaymentGetResponseQPaySource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** Alphanumeric string containing a description of the payment order. */
	description?: string | null;
	/** The status code returned from the QPay gateway on payment, if available. */
	qpay_status?: string | null;
	/** A message giving further detail on the payment status, for failure/cancelled/success status payments. */
	status_message?: string | null;
	/** An identifier from the QPay gateway for a successful payment. */
	confirmation_id?: string | null;
	/** QPay Payment Unique Number */
	pun?: string | null;
};

/** SEPA DD Source */
export type CheckoutComPaymentGetResponseSEPAV4Source = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
	/** The instrument ID */
	id?: string | null;
};

/** Sequra Source */
export type CheckoutComPaymentGetResponseSequraSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
};

/** Swish Source */
export type CheckoutComPaymentGetResponseSwishSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
};

/** Tamara Source */
export type CheckoutComPaymentGetResponseTamaraSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
};

/** Twint Source */
export type CheckoutComPaymentGetResponseTwintSource = {
	/** The payment source type */
	type?: (CheckoutComPaymentDetailsResponseSourceType & string) | null;
};

/** The payment identifier. */
export type CheckoutComPaymentId = string;

export type CheckoutComPaymentInterfacesPaymentMethod =
	CheckoutComPaymentInterfacesPaymentMethodEnum;

export type CheckoutComPaymentInterfacesPaymentMethodEnum = string;

/** Contains details about the products in the order. */
export type CheckoutComPaymentInterfacesProducts = Array<{
	/** The item reference or product stock keeping unit (SKU). */
	reference?: string | null;
	/** Link to the line item's product page. */
	url?: string | null;
	/** The descriptive name of the line item. */
	name?: string | null;
	/** The number of line items. */
	quantity?: number | null;
	/** The price per item in minor units, including tax but excluding discounts. The exact format depends on the currency. See Calculating the amount. */
	price?: number | null;
}>;

/** The unique identifier for a Payment Link. */
export type CheckoutComPaymentLinkId = string;

/** The links related to the Payment Link. */
export type CheckoutComPaymentLinkResponseLinks = {
	/** The URI of the Payment Link details. */
	self?: CheckoutComLink | null;
	/** The link to visit the Payment Link page. */
	redirect?: CheckoutComLink | null;
	/** The URI of the in progress or completed payment for this Payment Link. */
	payment?: CheckoutComLink | null;
	/** The URI of the actions associated with the in progress or completed payment for this Payment Link. */
	payment_actions?: CheckoutComLink | null;
};

/** A Payment Link that is active and can accept a payment from a customer. */
export type CheckoutComPaymentLinkResponseStatusActive = {
	id?: CheckoutComPaymentLinkId | null;
	/** The status of the Payment Link: `Active`: The Payment Link can accept a payment from the customer. A payment may have been attempted by the customer but not completed successfully. `Payment Received`: A payment has been received successfully using this Payment Link. `Expired`: The Payment Link… */
	status?: string | null;
	/** Unique identifier for an in progress or completed payment for this Payment Link. */
	payment_id?: string | null;
	/** The original payment amount. */
	amount?: number | null;
	/** The three-letter ISO currency code of the payment. */
	currency?: string | null;
	/** Your reference for the payment. */
	reference?: string | null;
	/** A description of the payment. */
	description?: string | null;
	/** The date and time when the Payment Link was created. */
	created_on?: string | null;
	/** The date and time when the Payment Link expires. */
	expires_on?: string | null;
	/** The processing channel to be used for the payment */
	processing_channel_id?: string | null;
	amount_allocations?: CheckoutComAmountAllocations | null;
	/** The customer's details. */
	customer?: {
		/** The email address for the customer. */
		email?: string | null;
		/** The customer's name. */
		name?: string | null;
	} | null;
	/** The address any products are being sent to. */
	shipping?: {
		/** The customer's address to ship to. */
		address?: CheckoutComAddress | null;
	} | null;
	/** The billing details. */
	billing?: {
		/** The billing address. */
		address?: CheckoutComAddress | null;
		/** The customer's phone number. */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	products?: CheckoutComPaymentInterfacesProducts | null;
	/** Any additional information stored at the point of creation. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The language that the Payment Link page is displayed in. */
	locale?: string | null;
	/** If provided, the success page will include a button that redirects your customer to the provided URL. */
	return_url?: string | null;
	/** The links related to the Payment Link. */
	_links?: CheckoutComPaymentLinkResponseLinks | null;
};

/** An expired Payment Link */
export type CheckoutComPaymentLinkResponseStatusExpired = {
	id?: CheckoutComPaymentLinkId | null;
	/** The status of the Payment Link: `Active`: The Payment Link can accept a payment from the customer. A payment may have been attempted by the customer but not completed successfully. `Payment Received`: A payment has been received successfully using this Payment Link. `Expired`: The Payment Link… */
	status?: string | null;
	/** Unique identifier for an in progress or completed payment for this Payment Link. */
	payment_id?: string | null;
	/** The original payment amount. */
	amount?: number | null;
	/** The three-letter ISO currency code of the payment. */
	currency?: string | null;
	/** Your reference for the payment. */
	reference?: string | null;
	/** A description of the payment. */
	description?: string | null;
	/** The date and time when the Payment Link was created. */
	created_on?: string | null;
	/** The date and time when the Payment Link expires. */
	expires_on?: string | null;
	/** The processing channel to be used for the payment */
	processing_channel_id?: string | null;
	amount_allocations?: CheckoutComAmountAllocations | null;
	/** The customer's details. */
	customer?: {
		/** The email address for the customer. */
		email?: string | null;
		/** The customer's name. */
		name?: string | null;
	} | null;
	/** The address any products are being sent to. */
	shipping?: {
		/** The customer's address to ship to. */
		address?: CheckoutComAddress | null;
	} | null;
	/** The billing details. */
	billing?: {
		/** The billing address. */
		address?: CheckoutComAddress | null;
		/** The customer's phone number. */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	products?: CheckoutComPaymentInterfacesProducts | null;
	/** Any additional information stored at the point of creation. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The language that the Payment Link page is displayed in. */
	locale?: string | null;
	/** If provided, the success page will include a button that redirects your customer to the provided URL. */
	return_url?: string | null;
	/** The links related to the Payment Link. */
	_links?: CheckoutComPaymentLinkResponseLinks | null;
};

/** A Payment Link that has received a payment */
export type CheckoutComPaymentLinkResponseStatusPaymentReceived = {
	id?: CheckoutComPaymentLinkId | null;
	/** The status of the Payment Link: `Active`: The Payment Link can accept a payment from the customer. A payment may have been attempted by the customer but not completed successfully. `Payment Received`: A payment has been received successfully using this Payment Link. `Expired`: The Payment Link… */
	status?: string | null;
	/** Unique identifier for an in progress or completed payment for this Payment Link. */
	payment_id?: string | null;
	/** The original payment amount. */
	amount?: number | null;
	/** The three-letter ISO currency code of the payment. */
	currency?: string | null;
	/** Your reference for the payment. */
	reference?: string | null;
	/** A description of the payment. */
	description?: string | null;
	/** The date and time when the Payment Link was created. */
	created_on?: string | null;
	/** The date and time when the Payment Link expires. */
	expires_on?: string | null;
	/** The processing channel to be used for the payment */
	processing_channel_id?: string | null;
	amount_allocations?: CheckoutComAmountAllocations | null;
	/** The customer's details. */
	customer?: {
		/** The email address for the customer. */
		email?: string | null;
		/** The customer's name. */
		name?: string | null;
	} | null;
	/** The address any products are being sent to. */
	shipping?: {
		/** The customer's address to ship to. */
		address?: CheckoutComAddress | null;
	} | null;
	/** The billing details. */
	billing?: {
		/** The billing address. */
		address?: CheckoutComAddress | null;
		/** The customer's phone number. */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	products?: CheckoutComPaymentInterfacesProducts | null;
	/** Any additional information stored at the point of creation. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The language that the Payment Link page is displayed in. */
	locale?: string | null;
	/** If provided, the success page will include a button that redirects your customer to the provided URL. */
	return_url?: string | null;
	/** The links related to the Payment Link. */
	_links?: CheckoutComPaymentLinkResponseLinks | null;
};

export type CheckoutComPaymentLinksResponse = {
	id?: CheckoutComPaymentLinkId | null;
	/** The date and time when the Payment Link expires. */
	expires_on?: string | null;
	/** A reference you can later use to identify this payment, such as an order number. */
	reference?: string | null;
	/** Related to the `allow_payment_methods` object in the request. Included in the response if an alternative payment method is passed through, but no card schemes are configured against the account. */
	warnings?: Array<{
		/** The reason for the warning */
		code?: string | null;
		/** The description of the warning code */
		description?: string | null;
		/** Payment method for which the warning applies */
		value?: string | null;
	}> | null;
	/** The links related to the Payment Link session. */
	_links?: {
		self?: CheckoutComLink | null;
		redirect?: CheckoutComLink | null;
	} | null;
};

export type CheckoutComPaymentMethod = {
	/** The payment method type. */
	type?: string | null;
	/** The unique identifier for the merchant, provided by the partner. */
	partner_merchant_id?: string | null;
};

/** The list of error codes or indicators that highlight missing or invalid information. */
export type CheckoutComPaymentMethodFlags = Array<string>;

export type CheckoutComPaymentMethodInitialization = {
	/** The initialization state of the payment method. When you create a Payment Setup, this defaults to `disabled`. */
	initialization?: string | null;
};

/** The payment method status. */
export type CheckoutComPaymentMethodStatus = string;

export type CheckoutComPaymentMethodsResponse = {
	/** The payment methods enabled for the processing channel. */
	methods?: Array<CheckoutComPaymentMethod> | null;
};

export type CheckoutComPaymentPaged = {
	/** The numbers of results to retrieve */
	limit?: number | null;
	/** The number of results to skip */
	skip?: number | null;
	/** The total number of results matching the payment reference. This number is unaffected by the values of the `skip` and `limit` parameters */
	total_count?: number | null;
	/** The list of payments */
	data?: Array<CheckoutComPaymentDetails> | null;
};

/** The details of a recurring subscription or installment `payment_plan`. */
export type CheckoutComPaymentPlan = {
	/** Indicates the minimum number of days between payments */
	days_between_payments?: number | null;
	/** Indicates the agreed total number of payments */
	total_number_of_payments?: number | null;
	/** The number of the current installment payment */
	current_payment_number?: number | null;
	/** The date after which no further payments will be performed in the format YYYYMMDD */
	expiry?: string | null;
	/** The name of the payment plan. Required when `source.type` is `blik`. For Blik merchant-initiated requests using an external `partner_agreement_id`, this value is used as the Blik Alias Label. */
	name?: string | null;
	/** The date on which the first payment will be taken, in `YYYYMMDD` format. Required when `source.type` is `blik` and the recurring agreement is created without an initial payment (`amount` set to `0`). */
	start_date?: string | null;
	/** The amount to charge for each payment in the plan, in the [minor currency unit](https://www.checkout.com/docs/resources/calculating-the-amount). Required when `source.type` is `blik`, `payment_plan.amount_variability` is `Fixed`, and the recurring agreement is created without an initial payment… */
	amount?: number | null;
};

/** Information about the recipient of the payment's funds. Relevant for [Account Funding Transactions](https://www.checkout.com/docs/payments/manage-payments/account-funding-transactions) and VISA or Mastercard [domestic UK transactions processed by financial… */
export type CheckoutComPaymentRecipient = {
	/** The recipient's date of birth (yyyy-mm-dd) */
	dob?: string | null;
	/** Any identifier like part of the PAN (first six digits and last four digits), an IBAN, an internal account number, or a phone number related to the primary recipient's account */
	account_number?: string | null;
	/** The recipient's address */
	address?: CheckoutComAddress | null;
	/** Replaced by `address.zip` The first part of the UK postcode (e.g., SW1A 1AA would be SW1A). */
	zip?: string | null;
	/** The recipient's first name */
	first_name?: string | null;
	/** The recipient's last name */
	last_name?: string | null;
};

/** Payment Response */
export type CheckoutComPaymentResponse = {
	/** The payment's unique identifier */
	id?: CheckoutComPaymentId | null;
	/** The unique identifier for the action performed against this payment */
	action_id?: CheckoutComActionId | null;
	/** The payment amount. */
	amount?: number | null;
	/** The full amount from the original authorization, if a partial authorization was requested and approved. */
	amount_requested?: number | null;
	/** The three-letter ISO currency code of the payment */
	currency?: string | null;
	/** Whether or not the authorization or capture was successful */
	approved?: boolean | null;
	/** The status of the payment */
	status?: string | null;
	/** The acquirer authorization code if the payment was authorized */
	auth_code?: string | null;
	/** The Gateway response code */
	response_code?: string | null;
	/** The Gateway response summary */
	response_summary?: string | null;
	/** The timestamp (ISO 8601 code) for when the authorization's validity period expires */
	expires_on?: string | null;
	/** Provides 3D Secure enrollment status if the payment was downgraded to non-3D Secure */
	'3ds'?: CheckoutCom3dsEnrollmentData | null;
	/** Returns the payment's risk assessment results */
	risk?: {
		/** Whether or not the payment was flagged by a risk check */
		flagged?: boolean | null;
		/** The risk score calculated by our Fraud Detection engine. Absent if not enough data provided. */
		score?: number | null;
	} | null;
	/** The source of the payment */
	source?: CheckoutComPaymentResponseSource | null;
	/** The customer associated with the payment, if provided in the request */
	customer?: CheckoutComCustomerResponse | null;
	/** The payment balances */
	balances?: CheckoutComPaymentResponseBalances | null;
	/** The date/time the payment was processed */
	processed_on?: CheckoutComServerTimestamp | null;
	/** Your reference for the payment */
	reference?: string | null;
	subscription?: CheckoutComSubscription | null;
	/** Returns information related to the processing of the payment */
	processing?: {
		/** A unique identifier for the authorization that is submitted to the card scheme during processing */
		retrieval_reference_number?: string | null;
		/** A unique identifier for the transaction generated by the acquirer */
		acquirer_transaction_id?: string | null;
		/** A code representing the follow-up action to take with the payment, as recommended by Checkout.com */
		recommendation_code?: string | null;
		/** The scheme the transaction was processed with */
		scheme?: string | null;
		/** The Merchant Advice Code (MAC) provided by Mastercard, which contains additional information about the transaction. For example, the MAC can inform you if the transaction was performed using a consumer non-reloadable prepaid card or a consumer single-use virtual card. For declined transactions,… */
		partner_merchant_advice_code?: string | null;
		/** The original authorization response code sent by the scheme. This is also referred to as the raw response code. This differs from the `recommendation_code` value, which is provided by Checkout.com and is standardized across all schemes. */
		partner_response_code?: string | null;
		/** Unique order identification of an Afterpay payment */
		partner_order_id?: string | null;
		/** Unique identification of a payment provided by partner */
		partner_payment_id?: string | null;
		/** Status of a payment provided by partner */
		partner_status?: string | null;
		/** Unique transaction identification provided by partner */
		partner_transaction_id?: string | null;
		/** Error codes provided by partner */
		partner_error_codes?: Array<string> | null;
		/** Error description provided by partner */
		partner_error_message?: string | null;
		/** Authorization code provided by partner */
		partner_authorization_code?: string | null;
		/** Authorization response code provided by partner */
		partner_authorization_response_code?: string | null;
		/** Surcharge amount applied to the transaction in minor units */
		surcharge_amount?: number | null;
		/** The type of Primary Account Number (PAN) used for the payment. DPAN indicates network token was used, FPAN indicates the full card was used */
		pan_type_processed?: string | null;
		/** Indicates whether the `fallback_source` field was used for the payment. */
		fallback_source_used?: boolean | null;
		/** The flag indicating if Checkout Network Token was available for the payment */
		cko_network_token_available?: boolean | null;
		/** The country where the purchase was made. Format – ISO alpha-2 country code */
		purchase_country?: string | null;
		/** The foreign retailer amount the merchant applied to the transaction, in the [minor currency unit](https://www.checkout.com/docs/payments/accept-payments/format-the-amount-value). */
		foreign_retailer_amount?: number | null;
		/** The merchant identifier that was configured with the scheme and used for the payment. */
		scheme_merchant_id?: string | null;
		/** The transaction identifier to track a payment request. */
		reconciliation_id?: string | null;
		aggregator?: CheckoutComAggregator | null;
		/** The scheme transaction link identifier. */
		scheme_transaction_link_id?: string | null;
	} | null;
	/** The final Electronic Commerce Indicator (ECI) security level used to authorize the payment. Applicable for 3D Secure and network token payments */
	eci?: string | null;
	/** The scheme transaction identifier */
	scheme_id?: string | null;
	/** Beta */
	retry?: CheckoutComRetryPostResponse | null;
	/** The links related to the payment */
	_links?: {
		/** The URI of the payment */
		self?: CheckoutComLink | null;
		/** A link to the payment's associated actions */
		actions?: CheckoutComLink | null;
		/** A link to increment the authorization, where applicable */
		authorize?: CheckoutComLink | null;
		/** A link to void the payment, where applicable */
		void?: CheckoutComLink | null;
		/** A link to capture the payment, where applicable */
		capture?: CheckoutComLink | null;
		/** A link to refund the payment, where applicable */
		refund?: CheckoutComLink | null;
		/** A link to cancel the upcoming scheduled retry, where applicable. */
		cancel?: CheckoutComLink | null;
	} | null;
};

/** The account holder details, including the Account Name Inquiry outcome */
export type CheckoutComPaymentResponseAchAccountHolder = {
	/** The outcome of the Account Name Inquiry (ANI) check */
	account_name_inquiry?: string | null;
	/** Details of the Account Name Inquiry check */
	account_name_inquiry_details?: {
		/** The description of the Account Name Inquiry outcome */
		description?: string | null;
	} | null;
};

/** The balances of the payment */
export type CheckoutComPaymentResponseBalances = {
	/** The total amount that has been authorized */
	total_authorized?: number | null;
	/** The total amount that has been voided */
	total_voided?: number | null;
	/** The total amount that is still available for voiding */
	available_to_void?: number | null;
	/** The total amount that has been captured */
	total_captured?: number | null;
	/** The total amount that is still available for capture */
	available_to_capture?: number | null;
	/** The total amount that has been refunded */
	total_refunded?: number | null;
	/** The total amount that is still available for refund */
	available_to_refund?: number | null;
};

/** A bank account payment destination */
export type CheckoutComPaymentResponseBankAccountDestination = {
	/** The payment destination type. */
	type?: string | null;
	/** The payment instrument identifier */
	id?: string | null;
};

/** A card payment source */
export type CheckoutComPaymentResponseCardSource = {
	/** The payment source type. */
	type?: string | null;
	/** The payment source identifier that can be used for subsequent payments. For new sources, this will only be returned if the payment was approved */
	id?: string | null;
	/** The payment source owner's billing address */
	billing_address?: CheckoutComAddress | null;
	/** The payment source owner's phone number */
	phone?: CheckoutComPhoneNumber | null;
	/** The expiry month */
	expiry_month?: number | null;
	/** The expiry year */
	expiry_year?: number | null;
	/** The cardholder's name */
	name?: string | null;
	/** The card scheme */
	scheme?: string | null;
	/** Replaced by `local_schemes` The local co-branded card scheme. */
	scheme_local?: string | null;
	/** The local co-branded card schemes. */
	local_schemes?: Array<string> | null;
	/** The last four digits of the card number */
	last4?: string | null;
	/** Uniquely identifies this particular card number. You can use this to compare cards across customers. */
	fingerprint?: string | null;
	/** The card issuer's Bank Identification Number (BIN) */
	bin?: string | null;
	/** The card type */
	card_type?: string | null;
	/** The card category */
	card_category?: string | null;
	/** The card wallet type */
	card_wallet_type?: string | null;
	/** The name of the card issuer */
	issuer?: string | null;
	/** The card issuer's country (two-letter ISO code) */
	issuer_country?: string | null;
	/** The issuer/card scheme product identifier */
	product_id?: string | null;
	/** The issuer/card scheme product type */
	product_type?: string | null;
	/** The Address Verification System check result */
	avs_check?: string | null;
	/** The card verification value (CVV) check result */
	cvv_check?: string | null;
	/** A unique reference to the underlying card for network tokens (e.g., Apple Pay, Google Pay) */
	payment_account_reference?: string | null;
	/** The JWE encrypted full card number that has been updated by real-time account updater. */
	encrypted_card_number?: string | null;
	/** Specifies what card information was updated by the Real-Time Account Updater. */
	account_update_status?: string | null;
	/** Provides the failure code if the Real-Time Account Updater fails to update the card information. */
	account_update_failure_code?: string | null;
	/** Information about the account holder of the card */
	account_holder?: Record<string, CheckoutComJsonValue> | null;
	/** The card's eligibility for money transfer, non-money transfer and gambling transactions. Only returned if the card's eligibility is available. */
	card_eligibility?: {
		/** Describes whether the card is eligible for domestic non-money transfer transactions */
		domestic_non_money_transfer?: string | null;
		/** Describes whether the card is eligible for cross-border non-money transfer transactions */
		cross_border_non_money_transfer?: string | null;
		/** Describes whether the card is eligible for domestic gambling transactions */
		domestic_gambling?: string | null;
		/** Describes whether the card is eligible for cross-border gambling transactions */
		cross_border_gambling?: string | null;
		/** Describes whether the card is eligible for domestic money transfer transactions */
		domestic_money_transfer?: string | null;
		/** Describes whether the card is eligible for cross-border money transfer transactions */
		cross_border_money_transfer?: string | null;
	} | null;
};

/** Payment destination */
export type CheckoutComPaymentResponseDestination =
	CheckoutComPaymentResponseBankAccountDestination;

/** Payment source in /payments successfully created response */
export type CheckoutComPaymentResponseSource =
	| CheckoutComPaymentResponseCardSource
	| CheckoutComPaymentDeclinedSourceResponse;

/** The Payment Sessions unique identifier */
export type CheckoutComPaymentSessionId = string;

/** The secret used by Flow to authenticate payment session requests. Do not log or store this value. */
export type CheckoutComPaymentSessionSecret = string;

export type CheckoutComPaymentSetup = {
	id?: string | null;
	/** The processing channel to use for the payment. */
	processing_channel_id?: string | null;
	/** The payment amount, in the minor currency unit. */
	amount?: number | null;
	/** The currency of the payment, as a three-letter ISO currency code. */
	currency?: string | null;
	presentment_details?: CheckoutComPaymentSetupPresentmentDetails | null;
	/** The type of payment. You must provide this field for card payments in which the cardholder is not present. For example, if the transaction is a recurring payment, or a mail order/telephone order (MOTO) payment. */
	payment_type?: string | null;
	/** A reference you can use to identify the payment. For example, an order number. */
	reference?: string | null;
	/** A description of the payment. Most payment methods accept up to 100 characters, but check the payment method's documentation for its limits and whether it's required. */
	description?: string | null;
	/** The payment methods that are enabled on your account and available for use. */
	payment_methods?: {
		/** The payment method that automatically confirms the payment when it is ready. */
		auto_confirm?: string | null;
		instrument?: CheckoutComPaymentSetupInstrument | null;
		klarna?: CheckoutComKlarna | null;
		stcpay?: CheckoutComStcPay | null;
		tabby?: CheckoutComTabby | null;
		bizum?: CheckoutComBizum | null;
		paynow?: CheckoutComPayNow | null;
		qpay?: CheckoutComQpay | null;
		eps?: CheckoutComEps | null;
		ideal?: CheckoutComIdeal | null;
		knet?: CheckoutComKnet | null;
		bancontact?: CheckoutComBancontact | null;
		benefit?: CheckoutComBenefit | null;
		blik?: CheckoutComBlik | null;
		vipps?: CheckoutComVipps | null;
		twint?: CheckoutComTwint | null;
		alipay_cn?: CheckoutComAlipayCn | null;
		alipay_hk?: CheckoutComAlipayHK | null;
		gcash?: CheckoutComGCash | null;
		tng?: CheckoutComTng | null;
		dana?: CheckoutComDana | null;
		mobilepay?: CheckoutComMobilePay | null;
		tamara?: CheckoutComTamara | null;
		mbway?: CheckoutComMBWay | null;
		multibanco?: CheckoutComMultibanco | null;
		wechatpay?: CheckoutComWeChatPay | null;
		kakaopay?: CheckoutComKakaoPay | null;
		truemoney?: CheckoutComTrueMoney | null;
		octopus?: CheckoutComOctopus | null;
		p24?: CheckoutComP24 | null;
		alma?: CheckoutComAlma | null;
		swish?: CheckoutComSwish | null;
		sequra?: CheckoutComSequra | null;
		ach?: CheckoutComAch | null;
		sepa?: CheckoutComSepa | null;
		bacs?: CheckoutComBacs | null;
		paybybank?: CheckoutComPayByBank | null;
		paypal?: CheckoutComPayPal | null;
		cashapp?: CheckoutComCashApp | null;
		googlepay?: CheckoutComGooglePay | null;
		applepay?: CheckoutComApplePay | null;
		samsungpay?: CheckoutComSamsungPay | null;
		card?: CheckoutComCard | null;
		card_present?: CheckoutComCardPresent | null;
		stablecoin?: CheckoutComStablecoin | null;
	} | null;
	/** An ordered list of available payment method names. The order indicates the recommended presentation priority, with the first item being the highest priority. */
	available_payment_methods?: Array<string> | null;
	/** Settings for the Payment Setup. */
	settings?: {
		/** The URL to redirect the customer to, if the payment is successful. For payment methods with a redirect, this value overrides the default success redirect URL configured on your account. */
		success_url?: string | null;
		/** The URL to redirect the customer to, if the payment is unsuccessful. For payment methods with a redirect, this value overrides the default failure redirect URL configured on your account. */
		failure_url?: string | null;
		/** Indicates whether to capture the payment immediately. */
		capture?: boolean | null;
		/** The list of payment methods excluded from the Payment Setup. */
		excluded_payment_methods?: Array<string> | null;
	} | null;
	/** Risk assessment settings for the Payment Setup. */
	risk?: {
		/** Indicates whether a risk assessment should be performed. */
		enabled?: boolean | null;
	} | null;
	/** The customer's details. */
	customer?: {
		/** The two-letter ISO country code of the customer for this payment. */
		country?: string | null;
		/** The customer's preferred language, as a lowercase ISO 639-1 code. Payment methods that support it use it to localize their payment pages. Check the payment method's documentation for the values it supports, its default, and whether it's required. */
		language?: string | null;
		/** The unique identifier of the customer. */
		id?: string | null;
		/** Details of the customer's email. */
		email?: {
			/** The customer's email address. */
			address?: string | null;
			/** Specifies whether the customer's email address is verified. */
			verified?: boolean | null;
		} | null;
		/** The customer's full name. */
		name?: string | null;
		/** The customer's tax identification number. */
		tax_number?: string | null;
		phone?: CheckoutComPaymentSetupPhone | null;
		/** Details of the customer's device. */
		device?: {
			/** The locale of the device. */
			locale?: string | null;
			/** A unique identifier for the customer's device. */
			fingerprint?: string | null;
			/** The customer's device IPv4 address, used by some payment methods for risk and eligibility checks. */
			ipv4?: string | null;
			/** The customer's device IPv6 address, used by some payment methods for risk and eligibility checks. */
			ipv6?: string | null;
			/** The type of client the customer uses to initiate the payment. */
			client?: string | null;
			/** The operating system of the customer's device. */
			os?: string | null;
		} | null;
		merchant_account?: CheckoutComPaymentSetupMerchantAccount | null;
	} | null;
	/** The customer's order details. */
	order?: {
		/** A list of items in the order. */
		items?: Array<CheckoutComOrderItem> | null;
		shipping?: CheckoutComPaymentSetupShipping | null;
		/** The details of the sub-merchants. */
		sub_merchants?: Array<CheckoutComPaymentSetupSubMerchant> | null;
		/** The unique identifier for the invoice. */
		invoice_id?: string | null;
		/** The total shipping amount for the order. */
		shipping_amount?: number | null;
		/** The discount amount the merchant applied to the transaction. */
		discount_amount?: number | null;
		/** The total tax amount for the order. */
		tax_amount?: number | null;
		/** The total tipping amount for the order. */
		tipping_amount?: number | null;
		/** The total surcharge amount for the order. */
		surcharge_amount?: number | null;
		/** The sub-entities that the payment is being processed on behalf of. */
		amount_allocations?: Array<CheckoutComPaymentSetupAmountAllocation> | null;
	} | null;
	billing?: CheckoutComPaymentSetupBilling | null;
	payment_plan?: CheckoutComPaymentSetupPaymentPlan | null;
	/** Industry-specific information. */
	industry?: {
		airline?: Array<CheckoutComPaymentSetupAirline> | null;
		accommodation?: Array<CheckoutComPaymentSetupAccommodation> | null;
	} | null;
	account_funding_transaction?: CheckoutComPaymentSetupAccountFundingTransaction | null;
	terminal?: CheckoutComPaymentSetupTerminal | null;
	billing_descriptor?: CheckoutComPaymentSetupBillingDescriptor | null;
	/** A set of key/value pairs you can attach to a payment. It can be useful for storing additional information about the payment. */
	metadata?: Record<string, string | number | boolean> | null;
	/** The latest payment for this setup. Returned after a successful confirmation, including auto-confirm during setup creation. */
	latest_payment?: CheckoutComPaymentResponse | null;
};

export type CheckoutComPaymentSetupAccommodation = {
	/** For lodging, contains the lodging name that appears on the storefront/customer receipts. For cruise, contains the ship name booked for the cruise. */
	name?: string | null;
	/** A unique identifier for the booking. */
	booking_reference?: string | null;
	/** For lodging bookings, the customer's check-in date. For cruise bookings, the cruise departure date. Also referred to as the sail date. */
	check_in_date?: string | null;
	/** For lodging bookings, the customer's check-out date. For cruise bookings, the cruise return date. */
	check_out_date?: string | null;
	/** The accommodation's address. */
	address?: {
		/** The first line of the address. */
		address_line1?: string | null;
		/** The address city. */
		city?: string | null;
		/** The address state or county. */
		state?: string | null;
		/** The address country, in ISO 3166-1 alpha-2 format. */
		country?: string | null;
		/** The zip code or postal code. */
		zip?: string | null;
	} | null;
	/** The total number of rooms booked for the accommodation. */
	number_of_rooms?: number | null;
	/** The list of guests staying at the accommodation. */
	guests?: Array<{
		/** The guest's first name. */
		first_name?: string | null;
		/** The guest's last name. */
		last_name?: string | null;
		/** The guest's date of birth. */
		date_of_birth?: string | null;
	}> | null;
	/** The list of rooms booked by the customer. */
	room?: Array<{
		/** The rate or cost of the room per day. */
		rate?: number | null;
		/** The number of nights the room is booked for. */
		number_of_nights?: number | null;
		/** The room class or type booked. For example, `deluxe`. */
		type?: string | null;
	}> | null;
	/** The total number of guests on the booking. */
	total_number_of_guests?: number | null;
	/** Specifies whether the booking is refundable. */
	refundable?: boolean | null;
	/** The recipient the booking confirmation is delivered to. */
	delivery_recipient?: string | null;
	/** Details about the host of the accommodation. */
	host?: {
		/** The date the host registered. */
		registration_date?: string | null;
		/** The total number of reservations the host has received. */
		total_reservation_count?: number | null;
	} | null;
};

/** Account funding transaction details for the payment. */
export type CheckoutComPaymentSetupAccountFundingTransaction = {
	/** Whether to process this payment as an account funding transaction. */
	enabled?: boolean | null;
	/** Specifies the purpose of the account funding transaction. */
	purpose?: string | null;
	/** Account funding transaction sender details. */
	sender?: {
		/** Date of birth of the sender (yyyy-mm-dd). */
		date_of_birth?: string | null;
		/** The unique reference for the sender of the payment. */
		reference?: string | null;
		/** Sender identification details. */
		identification?: {
			/** The type of identification used to identify the sender. */
			type?: string | null;
			/** The identification number. */
			number?: string | null;
			/** The two-letter ISO country code of the country that issued the identification */
			issuing_country?: string | null;
		} | null;
	} | null;
	/** Account funding transaction recipient details. */
	recipient?: {
		/** Date of birth of the recipient (yyyy-mm-dd). */
		date_of_birth?: string | null;
		/** Any identifier like part of the PAN (first six digits and last four digits), an IBAN, an internal account number, or a phone number related to the primary recipient's account */
		account_number?: string | null;
		/** The recipient's first name. */
		first_name?: string | null;
		/** The recipient's last name. */
		last_name?: string | null;
		address?: CheckoutComPaymentSetupAddress | null;
	} | null;
};

/** Account holder details for the payment. */
export type CheckoutComPaymentSetupAccountHolder = {
	/** The card account holder type. */
	type?: string | null;
	/** The card account holder's first name. */
	first_name?: string | null;
	/** The card account holder's last name. */
	last_name?: string | null;
	/** The card account holder's middle name. */
	middle_name?: string | null;
	/** The card account holder's company name. */
	company_name?: string | null;
	/** Indicates whether the ANI (account name inquiry) check is performed with the card scheme (Visa or Mastercard). */
	account_name_inquiry?: boolean | null;
};

/** A physical address. */
export type CheckoutComPaymentSetupAddress = {
	/** The first line of the address. */
	address_line1?: string | null;
	/** The second line of the address. */
	address_line2?: string | null;
	/** The address city. */
	city?: string | null;
	/** The address state or county. */
	state?: string | null;
	/** The postal or zip code. */
	zip?: string | null;
	/** The address country, in ISO 3166-1 alpha-2 format. */
	country?: string | null;
};

/** Details about the airline ticket and flights the customer booked. */
export type CheckoutComPaymentSetupAirline = {
	/** Details about the airline ticket. */
	ticket?: {
		/** The ticket's unique identifier. */
		number?: string | null;
		/** The date the airline ticket was issued. */
		issue_date?: string | null;
		/** The carrier code of the ticket issuer. */
		issuing_carrier_code?: string | null;
		/** The travel package indicator, as one of the following codes: `A` - Airline flight reservation; `B` - Car rental and airline reservation; `C` - Car rental reservation; `N` - Unknown. */
		travel_package_indicator?: string | null;
		/** The name of the travel agency. */
		travel_agency_name?: string | null;
		/** The IATA or ARC unique identifier for the travel agency that issues the ticket. */
		travel_agency_code?: string | null;
	} | null;
	/** The list of passengers on the flight. */
	passengers?: Array<{
		/** The passenger's first name. */
		first_name?: string | null;
		/** The passenger's last name. */
		last_name?: string | null;
		/** The passenger's date of birth. */
		date_of_birth?: string | null;
		/** Details about the passenger's address. */
		address?: {
			/** The two-letter ISO country code of the passenger's country of residence. */
			country?: string | null;
		} | null;
	}> | null;
	/** The list of flight legs booked by the customer. */
	flight_leg_details?: Array<CheckoutComPaymentSetupFlightLegDetails> | null;
	/** The total number of passengers on the booking. */
	total_number_of_passengers?: number | null;
	/** The type of travel. For example, `domestic` or `international`. */
	travel_type?: string | null;
	/** The type of trip. For example, `one_way` or `round_trip`. */
	trip_type?: string | null;
	/** Specifies whether the booking is refundable. */
	refundable?: boolean | null;
	/** The recipient the ticket is delivered to. */
	delivery_recipient?: string | null;
	/** Any additional add-ons purchased with the booking. For example, `extra_baggage`. */
	ancillaries?: string | null;
	/** Details about the travel insurance purchased with the booking. */
	insurance?: {
		/** The type of insurance. */
		type?: string | null;
		/** The name of the insurance company. */
		company?: string | null;
		/** The price of the insurance. */
		price?: {
			/** The insurance amount, in the minor currency unit. */
			amount?: number | null;
			/** The currency of the insurance amount, as a three-letter ISO currency code. */
			currency?: string | null;
		} | null;
	} | null;
};

/** An amount allocation representing a sub-entity on whose behalf the payment is being processed. */
export type CheckoutComPaymentSetupAmountAllocation = {
	/** The id of the sub-entity. */
	id?: string | null;
	/** The split amount - this will be credited to your sub-entity's currency account. The sum of all split amounts must be equal to the payment amount. The amount must be provided in the minor currency unit. */
	amount?: number | null;
	/** A reference you can later use to identify this split, such as an order number. */
	reference?: string | null;
	/** Commission you'd like to collect from this split - this will be credited to your currency account. The commission cannot exceed the split amount. Commission = (`amount` * `commission.percentage`) + `commission.amount` */
	commission?: {
		/** Optional fixed amount of commission to collect. The amount must be provided in the minor currency unit. */
		amount?: number | null;
		/** Optional percentage of commission to collect. Supports up to 8 decimal places. */
		percentage?: number | null;
	} | null;
};

/** The billing details for the payment. */
export type CheckoutComPaymentSetupBilling = {
	address?: CheckoutComPaymentSetupAddress | null;
};

/** The billing descriptor for payment. */
export type CheckoutComPaymentSetupBillingDescriptor = {
	/** A dynamic description of the payment. */
	name?: string | null;
	/** The city from which the payment was made. */
	city?: string | null;
	/** The reference shown on the statement. */
	reference?: string | null;
};

export type CheckoutComPaymentSetupFlightLegDetails = {
	/** The flight identifier. */
	flight_number?: string | null;
	/** The IATA 2-letter accounting code (PAX) that identifies the carrier. Required if the airline data includes leg details. */
	carrier_code?: string | null;
	/** A one-letter identifier for the travel class. For example: `F` - First class; `J` - Business class; `W` - Premium economy class; `Y` - Economy class. */
	class_of_travelling?: string | null;
	/** The IATA three-letter airport code for the departure airport. Required if the airline data includes leg details. */
	departure_airport?: string | null;
	/** The date of the scheduled take-off. */
	departure_date?: string | null;
	/** The time of the scheduled take-off. */
	departure_time?: string | null;
	/** The IATA three-letter airport code for the destination airport. Required if the airline data includes leg details. */
	arrival_airport?: string | null;
	/** A one-letter code that indicates whether the passenger is entitled to make a stopover. Specify `O` or a blank space if the passenger is entitled. Specify `X` if the passenger is not entitled. */
	stop_over_code?: string | null;
	/** The alphanumeric fare basis code. */
	fare_basis_code?: string | null;
};

/** The instrument payment method's details and configuration. */
export type CheckoutComPaymentSetupInstrument =
	CheckoutComPaymentSetupPaymentMethod & {
		/** The unique identifier of the selected instrument. */
		id?: string | null;
		/** The type of the instrument. */
		type?: string | null;
		/** The next available action for the payment method. */
		action?: {
			/** The type of action. */
			type?: string | null;
		} | null;
	};

/** Details of the account the customer holds with the merchant. */
export type CheckoutComPaymentSetupMerchantAccount = {
	/** The merchant's unique identifier for the customer's account. */
	id?: string | null;
	/** The date the customer registered their account with the merchant. */
	registration_date?: string | null;
	/** The date the customer's account with the merchant was last modified. */
	last_modified?: string | null;
	/** Specifies if the customer is a returning customer. */
	returning_customer?: boolean | null;
	/** The date of the customer's first transaction. */
	first_transaction_date?: string | null;
	/** The date of the customer's most recent transaction. */
	last_transaction_date?: string | null;
	/** The total number of orders made by the customer. */
	total_order_count?: number | null;
	/** The payment amount of the customer's most recent transaction. */
	last_payment_amount?: number | null;
	/** The date the customer last logged in to their account with the merchant. */
	last_login_date?: string | null;
	/** The date the customer last changed their account credentials. */
	last_credential_change_date?: string | null;
	/** The method the customer last used to authenticate with the merchant. */
	last_authentication_method?: string | null;
};

/** The third-party network token details. Only supported when the payment method is set as `payment_methods.auto_confirm`. */
export type CheckoutComPaymentSetupNetworkToken = {
	/** The network token PAN. */
	number?: string | null;
	/** The expiry month of the token. */
	expiry_month?: number | null;
	/** The expiry year of the token. */
	expiry_year?: number | null;
	/** The Base64-encoded cryptographic identifier (TAVV) used by card schemes to validate the token verification result. */
	cryptogram?: string | null;
	/** The Electronic Commerce Indicator (ECI) security level associated with the token. */
	eci?: string | null;
	/** The type of network token. Required for the `card` payment method, where it must be `vts` or `mdes`. */
	type?: string | null;
};

export type CheckoutComPaymentSetupPaymentMethod = {
	status?: CheckoutComPaymentMethodStatus | null;
	flags?: CheckoutComPaymentMethodFlags | null;
};

/** The instalment or payment plan selected for a Buy Now, Pay Later payment method. The allowed plan values are specific to each payment method. */
export type CheckoutComPaymentSetupPaymentPlan = {
	/** The selected payment plan. The allowed values depend on the payment method. */
	type?: string | null;
	/** The name of the payment plan. */
	name?: string | null;
	/** Specifies whether the amount is fixed or variable for each occurrence. */
	amount_variability?: string | null;
};

/** The customer's phone number. */
export type CheckoutComPaymentSetupPhone = {
	/** The phone number's international country calling code. */
	country_code?: string | null;
	/** The phone number. */
	number?: string | null;
	/** Specifies whether the customer's phone number is verified. */
	verified?: boolean | null;
};

/** The amount and currency to present to the customer, when the settlement currency differs from the customer-facing currency. */
export type CheckoutComPaymentSetupPresentmentDetails = {
	/** The presentment amount, in the minor currency unit. */
	amount?: number | null;
	/** The presentment currency, as a three-letter ISO currency code. */
	currency?: string | null;
};

/** The customer's shipping details. */
export type CheckoutComPaymentSetupShipping = {
	/** The customer's first name. */
	first_name?: string | null;
	/** The customer's last name. */
	last_name?: string | null;
	/** The customer's email address. */
	email?: string | null;
	phone?: CheckoutComPaymentSetupPhone | null;
	address?: CheckoutComPaymentSetupAddress | null;
	/** The shipping method the customer selected. For more information on which values you can specify, refer to the payment method's external API reference. */
	method?: string | null;
	/** The number of days between the order date and the expected delivery date. */
	delay?: number | null;
	/** The date the goods will be shipped. */
	expected_shipment_date?: string | null;
};

/** Details about a sub-merchant in the order. */
export type CheckoutComPaymentSetupSubMerchant = {
	/** The unique identifier for the sub-merchant. */
	id?: string | null;
	/** The product category for the sub-merchant. */
	product_category?: string | null;
	/** The number of orders the sub-merchant has processed. */
	number_of_sales?: number | null;
	/** The date the sub-merchant was registered. */
	registration_date?: string | null;
	/** The name of the sub-merchant. */
	name?: string | null;
	/** The tier of the sub-merchant on the marketplace. */
	tier?: string | null;
	/** The average seller rating. */
	rating?: number | null;
	/** The total monetary volume the sub-merchant has processed, in the local currency. */
	gross_merchandise_volume?: number | null;
	/** The sub-merchant's website. */
	website?: string | null;
	/** The sub-merchant's phone number. */
	phone?: CheckoutComPaymentSetupPhone | null;
	/** The sub-merchant's company registration number. */
	company_registration_number?: string | null;
};

/** Terminal details. */
export type CheckoutComPaymentSetupTerminal = {
	/** Terminal identifier. */
	id?: string | null;
	/** The local date and time on the terminal, in ISO 8601 format. */
	local_date_time?: string | null;
};

/** Payment response */
export type CheckoutComPayoutDetails = {
	/** Payment unique identifier */
	id?: CheckoutComPaymentId | null;
	/** The date/time the payment was requested */
	requested_on?: CheckoutComServerTimestamp | null;
	/** The source of the payout */
	source?: {
		/** The payment source identifier, which can be used for subsequent payments */
		id?: string | null;
		/** The payment source type. This is always `currency_account` for payouts. */
		type?: string | null;
		/** The three-letter ISO currency code of the payout source */
		currency?: string | null;
		/** The amount paid out, in minor units, from the source currency account. */
		amount?: number | null;
	} | null;
	/** The destination of the payout */
	destination?: {
		/** The payout destination type */
		type?: string | null;
		/** The payment instrument identifier */
		id?: string | null;
	} | null;
	/** The original payout amount */
	amount?: number | null;
	/** The three-letter ISO currency code of the payment */
	currency?: string | null;
	/** Your reference for the payout */
	reference?: string | null;
	/** Details about the billing descriptor */
	billing_descriptor?: {
		/** The reference that is displayed on the account holder's statement */
		reference?: string | null;
	} | null;
	/** The status of the payout */
	status?: string | null;
	/** Whether the authorization was successful */
	approved?: boolean | null;
	/** Information about the sender of the payment's funds */
	sender?: CheckoutComPaymentDetailsResponseSender | null;
	/** Details about the instruction for payouts to bank accounts The fields will depend on which ones were included in the request. */
	instruction?: {
		/** The date (in ISO 8601 format) on which the recipient's account will be credited */
		value_date?: string | null;
		/** An optional description of the payout purpose, like `Insurance_claim` or `Remittance` */
		purpose?: string | null;
		/** Who should be charged the payout fee */
		charge_bearer?: string | null;
		/** Determines whether the payout details can be modified to attempt to prevent a payout from being returned */
		repair?: boolean | null;
		/** The preferred payment scheme or network the bank transfer will be sent through */
		scheme?: string | null;
		/** The FX quote identifier */
		quote_id?: string | null;
	} | null;
	/** Links related to the payouts */
	_links?: {
		/** The direct link to the payout */
		self?: {
			/** The link URL */
			href?: string | null;
		} | null;
		/** The link to the list of actions related to the payout */
		actions?: {
			/** The link URL */
			href?: string | null;
		} | null;
	} | null;
};

/** A phone number */
export type CheckoutComPhoneNumber = {
	/** The international country calling code. Required if `source.type` is `tamara`. */
	country_code?: string | null;
	/** The phone number. Required if `source.type` is `tamara`. */
	number?: string | null;
};

export type CheckoutComPinlessDebitSchemeMetadata = {
	/** The PINless debit network identifier */
	network_id?: string | null;
	/** The PINless debit network name */
	network_description?: string | null;
	/** Describes whether the card is eligible for bill payment transactions */
	bill_pay_indicator?: boolean | null;
	/** Describes whether the card is eligible for e-commerce transactions */
	ecommerce_indicator?: boolean | null;
	/** The type of interchange fee used for transactions */
	interchange_fee_indicator?: string | null;
	/** Describes whether the card is eligible for money transfer transactions */
	money_transfer_indicator?: boolean | null;
	/** True indicates that the card PAN is a DPAN, false indicates that it is a FPAN */
	token_indicator?: boolean | null;
};

/** The information to process a installment payment request. To be used when the `payment_type` is `installment`. */
export type CheckoutComPlanInstallment = {
	/** If the installment plan has financing. */
	financing?: boolean | null;
} & CheckoutComPaymentPlan;

/** The information to process a recurring payment request. To be used when the `payment_type` is `recurring`. */
export type CheckoutComPlanRecurring = {
	/** Specifies whether the amount is fixed or variable for each recurrence. */
	amount_variability?: string | null;
} & CheckoutComPaymentPlan;

export type CheckoutComPlatformsFileRetrieveResponse = {
	/** The ID of the file. */
	id?: string | null;
	/** The current status of the file. A file is `created` when you request the upload link, and its `size` is `0` until you upload the file. After the upload, the status becomes `pending`, or `invalid` if the file fails validation. A `pending` file then becomes `verified` or `failed_verification`. */
	status?: string | null;
	/** If `status` is `invalid`, returns the reasons why the file was invalid. If `status` is any other value, returns `null`. */
	status_reasons?: Array<string> | null;
	/** The size of the file, in bytes. */
	size?: number | null;
	/** The MIME type of the file. */
	mime_type?: string | null;
	/** The date and time the file was uploaded, in ISO 8601 UTC format. */
	uploaded_on?: string | null;
	/** The purpose of the file, as provided in the initial request. */
	purpose?: string | null;
	_links?: Record<string, CheckoutComLink> | null;
};

/** Upload link created successfully. */
export type CheckoutComPlatformsFileUploadResponse = {
	/** The file identifier. */
	id?: string | null;
	/** The maximum file size allowed, in bytes. */
	maximum_size_in_bytes?: number | null;
	/** The MIME file types allowed for the document purpose, provided on the initial file upload request. */
	document_types_for_purpose?: Array<string> | null;
	_links?: {
		/** Send a data-binary type request to this URL with your file attached. Set the `Content-Type` header to the file's MIME type, which must be one of the `document_types_for_purpose`. Otherwise, the file's status becomes `invalid` with the status reason `invalid_mime_type`. For example: ``` curl… */
		upload?: {
			href?: string | null;
		} | null;
		/** The file information retrieval URL. */
		self?: {
			href?: string | null;
		} | null;
	} | null;
};

export type CheckoutComPlatformsHostedOnboardGetMembers = {
	/** The list of members of the sub-entity. */
	data?: Array<{
		/** The unique ID used to identify a sub-entity member. */
		user_id?: string | null;
	}> | null;
	links?: CheckoutComEntityLinks | null;
};

export type CheckoutComPlatformsHostedOnboardReinviteResponse = Record<
	string,
	CheckoutComJsonValue
>;

export type CheckoutComPlatformsPaymentInstrument = {
	/** A reference that you can use to identify the payment instrument */
	label?: string | null;
	/** The instrument type */
	type?: string | null;
	/** The account's currency, as a 3-letter ISO currency code */
	currency?: string | null;
};

export type CheckoutComPlatformsPaymentInstrumentQuery = {
	data?: Array<CheckoutComPlatformsPaymentInstrumentRead> | null;
	_links?: Record<string, CheckoutComLink> | null;
};

export type CheckoutComPlatformsPaymentInstrumentRead = {
	/** The ID of the sub-entity's payment instrument. */
	id?: string | null;
	status?: CheckoutComPlatformsPaymentInstrumentStatus | null;
	/** The payment instrument's ID. Only available once the instrument status is `verified`. */
	instrument_id?: string | null;
} & CheckoutComPlatformsPaymentInstrument & {
		_links?: Record<string, CheckoutComLink> | null;
	};

/** The status of your sub-entity's payment instrument. The status indicates the instrument's stage of verification, and whether it can be used for payouts. */
export type CheckoutComPlatformsPaymentInstrumentStatus = string;

/** Returns information related to the processing of the payment */
export type CheckoutComProcessingData = {
	/** The preferred scheme for co-badged and PINless debit card payment processing. If performing 3DS via a third party, set this value to the scheme that processed 3DS. */
	preferred_scheme?: string | null;
	/** The customer's application identifier. */
	app_id?: string | null;
	airline_data?: CheckoutComAirlineData | null;
	accommodation_data?: CheckoutComAccommodationData | null;
	/** The customer's ID on the partner platform. */
	partner_customer_id?: string | null;
	/** The partner-originated unique payment identifier */
	partner_payment_id?: string | null;
	/** The 6-digit partner code returned by the payment provider. Returned when `source.type` is `blik`. */
	partner_code?: string | null;
	/** A high-level failure category returned by the payment provider when a payment is declined or fails. Not all payment methods return this field. */
	failure_code?: string | null;
	/** The raw response code returned by the payment provider when a payment is declined or fails. Not all payment methods return this field. */
	partner_response_code?: string | null;
	/** Total tax amount of the order. */
	tax_amount?: number | null;
	/** The language and region of the customer. ISO 639-2 language code, its value consists of language-country */
	locale?: string | null;
	/** A unique identifier for the authorization provided by partner */
	retrieval_reference_number?: string | null;
	/** The Klarna order ID associated with the payment. */
	partner_order_id?: string | null;
	/** Status of a payment provided by partner */
	partner_status?: string | null;
	/** Unique transaction identification provided by partner */
	partner_transaction_id?: string | null;
	/** The list of error codes that led the payment to fail or be declined, as given by the payment provider */
	partner_error_codes?: Array<string> | null;
	/** The Merchant Advice Code (MAC) provided by Mastercard, which contains additional information about the transaction. For example, the MAC can inform you if the transaction was performed using a consumer non-reloadable prepaid card or a consumer single-use virtual card. For declined transactions,… */
	partner_merchant_advice_code?: string | null;
	/** Error description provided by partner */
	partner_error_message?: string | null;
	/** Authorization code provided by partner */
	partner_authorization_code?: string | null;
	/** Authorization response code provided by partner */
	partner_authorization_response_code?: string | null;
	/** Partner fraud status. If the status is Pending, and the Merchant captures before it changes to Accepted the risk of the transaction is solely of the merchant. */
	partner_fraud_status?: string | null;
	/** The type of Primary Account Number (PAN) used for the payment. DPAN indicates network token was used, FPAN indicates the full card was used */
	pan_type_processed?: string | null;
	/** Indicates whether the `fallback_source` field was used for the payment. */
	fallback_source_used?: boolean | null;
	/** An array defining which of the configured payment options within a payment category (for example, `pay_later` or `pay_over_time`) should be displayed for this purchase. */
	custom_payment_method_ids?: Array<string> | null;
	/** Indicates whether the payment is an [Account Funding Transaction](https://www.checkout.com/docs/payments/manage-payments/account-funding-transactions) */
	aft?: boolean | null;
	/** Four-digit code for retail financial services expressed in ISO 18245 format, classifying the types of goods or services you provide. */
	merchant_category_code?: string | null;
	/** The merchant identifier that was configured with the scheme and used for the payment. */
	scheme_merchant_id?: string | null;
	/** The scheme on which the payment was authorized. This may differ from the card's scheme used for the payment if the card is co-badged and the payment was authorized on a different network. */
	scheme?: string | null;
	/** The scheme transaction link identifier. */
	scheme_transaction_link_id?: string | null;
};

/** Describes whether the card is eligible to take funds from different accounts to fund other non-merchant accounts */
export type CheckoutComPullFunds = {
	/** Describes whether the card is eligible for Account Funding Transactions between accounts in different countries */
	cross_border?: boolean | null;
	/** Describes whether the card is eligible for Account Funding Transactions between accounts in the same country */
	domestic?: boolean | null;
};

/** The QPay payment method's details and configuration. */
export type CheckoutComQpay = CheckoutComPaymentSetupPaymentMethod & {
	/** The Qatari national ID. Must start with 2 or 3, followed by 10 digits. */
	national_id?: string | null;
};

/** The list of reports in the response. */
export type CheckoutComReportListResponse = {
	/** The total number of reports on the current page. */
	count?: number | null;
	/** The maximum number of results included per page. */
	limit?: number | null;
	/** The list of reports from the current page. */
	data?: Array<CheckoutComReportResponse> | null;
	/** The links object. */
	_links?: {
		/** The self object. */
		self?: CheckoutComLink | null;
		/** The next object. */
		next?: CheckoutComLink | null;
	} | null;
};

/** Report response details. */
export type CheckoutComReportResponse = {
	/** The report ID. */
	id?: string | null;
	/** The date and time the report was created. */
	created_on?: string | null;
	/** The date the report was last modified. */
	last_modified_on?: string | null;
	/** The report type. */
	type?: string | null;
	/** The report description. */
	description?: string | null;
	account?: CheckoutComAccountResponse | null;
	/** The list of tags for filtering. */
	tags?: Array<string> | null;
	/** The reporting period's start date and time. */
	from?: string | null;
	/** The reporting period's end date and time. */
	to?: string | null;
	/** The list of files included in the report. */
	files?: Array<CheckoutComFileResponse> | null;
	/** The links object. */
	_links?: {
		/** The self object. */
		self?: CheckoutComLink | null;
	} | null;
};

/** Describes a single requested field within a compliance request. */
export type CheckoutComRequestedField = {
	/** The requested field name. */
	name?: string | null;
	/** The requested field type. For example, "string" or "date". */
	type?: string | null;
	/** The current value for the requested field, if available. */
	value?: string | null;
};

/** Groups the requested fields by party (sender/recipient). */
export type CheckoutComRequestedFields = {
	/** The list of requested sender details. */
	sender?: Array<CheckoutComRequestedField> | null;
	/** The list of requested recipient details. */
	recipient?: Array<CheckoutComRequestedField> | null;
};

export type CheckoutComReserveRuleCreateRequest =
	CheckoutComReserveRuleUpdateRequest & {
		/** The date and time the reserve rule will come into effect. This must be at least 15 minutes in the future. */
		valid_from?: string | null;
	};

export type CheckoutComReserveRuleId = string;

export type CheckoutComReserveRuleQueryResponse = {
	data?: Array<CheckoutComReserveRuleReadResponse> | null;
	_links?: Record<string, CheckoutComLink> | null;
};

export type CheckoutComReserveRuleReadResponse =
	CheckoutComReserveRuleCreateRequest & {
		id?: CheckoutComReserveRuleId | null;
	} & {
		_links?: Record<string, CheckoutComLink> | null;
	};

export type CheckoutComReserveRuleUpdateRequest = {
	type?: string | null;
	rolling?: CheckoutComRollingReserveRule | null;
};

export type CheckoutComReserveRuleWriteResponse = {
	id?: CheckoutComReserveRuleId | null;
} & {
	_links?: {
		self?: CheckoutComLink | null;
	} | null;
};

/** Only available as a result of a 3DS2 authentication. The response from the DS or ACS which indicates whether a transaction qualifies as an authenticated transaction or account verification. Only available if communication with the scheme was successful and the Session is in a final state. • Y =… */
export type CheckoutComResponseCode = string;

/** ach instrument response */
export type CheckoutComRetrieveAchInstrumentResponse = {
	/** The underlying instrument type */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers. */
	fingerprint?: string | null;
	/** The date and time the instrument was created. */
	created_on?: string | null;
	/** The date and time the instrument was last modified. */
	modified_on?: string | null;
	/** The Vault ID currently attached to the instrument. */
	vault_id?: string | null;
	/** The details of the bank account */
	instrument_data?: {
		/** The type of Direct Debit account */
		account_type?: string | null;
		/** The account number of the Direct Debit account */
		account_number?: string | null;
		/** The bank code of the Direct Debit account */
		bank_code?: string | null;
		/** The currency of the account */
		currency?: string | null;
		/** The country of the account */
		country?: string | null;
	} | null;
	/** The account holder details */
	account_holder?: {
		/** First name. Required for individual account holder type */
		first_name?: string | null;
		/** Last name. Required for individual account holder type */
		last_name?: string | null;
		/** Company name. Required for corporate account holder type */
		company_name?: string | null;
		/** Account holder type */
		type?: string | null;
	} | null;
	customer?: CheckoutComRetrieveInstrumentCustomerResponse | null;
};

/** Bacs Direct Debit instrument response */
export type CheckoutComRetrieveBacsInstrumentResponse = {
	/** The underlying instrument type */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers. */
	fingerprint?: string | null;
	/** The date and time the instrument was created. */
	created_on?: string | null;
	/** The Vault ID currently attached to the instrument. */
	vault_id?: string | null;
	/** The date and time the instrument was last modified. */
	modified_on?: string | null;
	/** The account configuration for the instrument. */
	account?: {
		/** The ID of the client associated with the instrument. */
		client_id?: string | null;
		/** The ID of the processing channel associated with the instrument. */
		processing_channel_id?: string | null;
	} | null;
	/** The list of validations performed on the instrument. */
	validations?: Array<Record<string, CheckoutComJsonValue>> | null;
	/** The details of the Bacs Direct Debit account. */
	instrument_data?: {
		/** The account number of the Bacs Direct Debit account. */
		account_number?: string | null;
		/** The sort code of the Bacs Direct Debit account. */
		bank_code?: string | null;
		/** The country of the account, as an ISO 3166-1 alpha-2 code. */
		country?: string | null;
		/** The currency of the account. */
		currency?: string | null;
		/** The type of payment. */
		payment_type?: string | null;
		/** Whether vault accepted a partial match when looking up the Bacs instrument for the supplied account details. */
		allow_partial_match?: boolean | null;
		/** The validation status of the account. */
		status?: string | null;
		/** The result of matching the account holder name against the account owner. */
		match_status?: string | null;
		/** A human-readable description of the validation result. */
		description?: string | null;
		/** The identifier of the Bacs Direct Debit mandate. */
		mandate_id?: string | null;
	} | null;
	/** The account holder's details. */
	account_holder?: {
		/** The first name of the account holder. */
		first_name?: string | null;
		/** The last name of the account holder. */
		last_name?: string | null;
		/** The legal name of a registered company that holds the account. */
		company_name?: string | null;
		/** The billing address of the account holder. */
		billing_address?: {
			/** The first line of the address. */
			address_line1?: string | null;
			/** The second line of the address. */
			address_line2?: string | null;
			/** The address city. */
			city?: string | null;
			/** The address ZIP or postal code. */
			zip?: string | null;
			/** The address country. */
			country?: string | null;
		} | null;
		/** The type of account holder. */
		type?: string | null;
	} | null;
	customer?: CheckoutComRetrieveInstrumentCustomerResponse | null;
};

/** Bank account details */
export type CheckoutComRetrieveBankAccountInstrumentResponse = {
	/** The type of instrument */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
	/** The type of account */
	account_type?: string | null;
	/** Number (which can contain letters) that identifies the account */
	account_number?: string | null;
	/** Code that identifies the bank */
	bank_code?: string | null;
	/** Code that identifies the bank branch */
	branch_code?: string | null;
	/** Internationally agreed standard for identifying bank account */
	iban?: string | null;
	/** The combination of bank code and/or branch code and account number */
	bban?: string | null;
	/** 8 or 11 character code which identifies the bank or bank branch */
	swift_bic?: string | null;
	/** The three-letter ISO currency code of the account's currency */
	currency?: string | null;
	/** The two-letter ISO country code of where the account is based */
	country?: string | null;
	account_holder?: CheckoutComAccountHolder | null;
	bank?: CheckoutComBankDetails | null;
	customer?: CheckoutComRetrieveInstrumentCustomerResponse | null;
	/** The metadata stored with the payment instrument. Only returned if the instrument has metadata. This is separate from the `customer.metadata` object. */
	metadata?: CheckoutComInstrumentMetadata | null;
};

/** card instrument response */
export type CheckoutComRetrieveCardInstrumentResponse = {
	/** The underlying instrument type */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** The JWE-encrypted full card number. This is only present if your level of PCI compliance is SAQ-D. */
	encrypted_card_number?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
	/** The expiry month */
	expiry_month?: number | null;
	/** The expiry year */
	expiry_year?: number | null;
	/** The name of the cardholder */
	name?: string | null;
	/** The card scheme */
	scheme?: string | null;
	/** The local co-branded card scheme */
	scheme_local?: string | null;
	/** The last four digits of the card number */
	last4?: string | null;
	/** The card issuer's bank identification number (BIN) */
	bin?: string | null;
	/** The card type */
	card_type?: string | null;
	/** The card category */
	card_category?: string | null;
	/** The name of the card issuer */
	issuer?: string | null;
	/** The card issuer's country (two-letter ISO code) */
	issuer_country?: string | null;
	/** The issuer/card scheme product identifier */
	product_id?: string | null;
	/** The issuer/card scheme product type */
	product_type?: string | null;
	customer?: CheckoutComRetrieveInstrumentCustomerResponse | null;
	/** The account holder details */
	account_holder?: {
		/** The first name of the account holder */
		first_name?: string | null;
		/** The last name of the account holder */
		last_name?: string | null;
		/** The billing address of the account holder */
		billing_address?: CheckoutComAddress | null;
		/** The phone number of the account holder */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	network_token?: CheckoutComNetworkToken | null;
	/** The type of digital wallet used for the card. */
	card_wallet_type?: string | null;
	/** The format of the digital wallet token the card was stored from. Only returned for wallet cards that have a token format. */
	token_format?: string | null;
	/** Indicates whether the instrument is regulated debit. */
	regulated_indicator?: boolean | null;
	/** The metadata stored with the payment instrument. Only returned if the instrument has metadata. This is separate from the `customer.metadata` object. */
	metadata?: CheckoutComInstrumentMetadata | null;
};

/** card instrument response */
export type CheckoutComRetrieveCustomerAchInstrumentResponse = {
	/** The instrument type */
	type?: string | null;
	/** The unique identifier of the payment source or destination. You can use the `id` in future payments. */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers. */
	fingerprint?: string | null;
	/** The date and time the instrument was created. */
	created_on?: string | null;
	/** The date and time the instrument was last modified. */
	modified_on?: string | null;
	/** The Vault ID currently attached to the instrument. */
	vault_id?: string | null;
	/** The details of the bank account */
	instrument_data?: {
		/** The type of Direct Debit account */
		account_type?: string | null;
		/** The account number of the Direct Debit account */
		account_number?: string | null;
		/** The bank code of the Direct Debit account */
		bank_code?: string | null;
		/** The currency of the account */
		currency?: string | null;
		/** The country of the account */
		country?: string | null;
	} | null;
	/** The account holder details */
	account_holder?: {
		/** First name. Required for individual account holder type */
		first_name?: string | null;
		/** Last name. Required for individual account holder type */
		last_name?: string | null;
		/** Company name. Required for corporate account holder type */
		company_name?: string | null;
		/** Account holder type */
		type?: string | null;
	} | null;
	customer?: CheckoutComRetrieveInstrumentCustomerResponse | null;
};

/** Bank account details */
export type CheckoutComRetrieveCustomerBankAccountInstrumentResponse = {
	/** The instrument type */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
	/** The type of account */
	account_type?: string | null;
	/** Number (which can contain letters) that identifies the account */
	account_number?: string | null;
	/** Code that identifies the bank */
	bank_code?: string | null;
	/** Code that identifies the bank branch */
	branch_code?: string | null;
	/** Internationally agreed standard for identifying bank account */
	iban?: string | null;
	/** The combination of bank code and/or branch code and account number */
	bban?: string | null;
	/** 8 or 11 character code which identifies the bank or bank branch */
	swift_bic?: string | null;
	/** The three-letter ISO currency code of the account's currency */
	currency?: string | null;
	/** The two-letter ISO country code of where the account is based */
	country?: string | null;
	account_holder?: CheckoutComAccountHolder | null;
	bank?: CheckoutComBankDetails | null;
	/** The metadata stored with the payment instrument. Only returned if the instrument has metadata. */
	metadata?: CheckoutComInstrumentMetadata | null;
};

/** card instrument response */
export type CheckoutComRetrieveCustomerCardInstrumentResponse = {
	/** The instrument type */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
	/** The expiry month */
	expiry_month?: number | null;
	/** The expiry year */
	expiry_year?: number | null;
	/** The card scheme */
	scheme?: string | null;
	/** The last four digits of the card number */
	last4?: string | null;
	/** The card issuer's bank identification number (BIN) */
	bin?: string | null;
	/** The card type */
	card_type?: string | null;
	/** The card category */
	card_category?: string | null;
	/** The name of the card issuer */
	issuer?: string | null;
	/** The card issuer's country (two-letter ISO code) */
	issuer_country?: string | null;
	/** The issuer/card scheme product identifier */
	product_id?: string | null;
	/** The issuer/card scheme product type */
	product_type?: string | null;
	/** The account holder details */
	account_holder?: {
		/** The first name of the account holder */
		first_name?: string | null;
		/** The last name of the account holder */
		last_name?: string | null;
		/** The billing address of the account holder */
		billing_address?: CheckoutComAddress | null;
		/** The phone number of the account holder */
		phone?: CheckoutComPhoneNumber | null;
	} | null;
	/** The type of digital wallet used for the card. */
	card_wallet_type?: string | null;
	/** The format of the digital wallet token the card was stored from. Only returned for wallet cards that have a token format. */
	token_format?: string | null;
	/** The metadata stored with the payment instrument. Only returned if the instrument has metadata. */
	metadata?: CheckoutComInstrumentMetadata | null;
};

export type CheckoutComRetrieveCustomerInstrumentResponse =
	| CheckoutComRetrieveCustomerBankAccountInstrumentResponse
	| CheckoutComRetrieveCustomerCardInstrumentResponse
	| CheckoutComRetrieveCustomerAchInstrumentResponse
	| CheckoutComRetrieveCustomerSepaInstrumentResponse;

/** Customer retrieved successfully */
export type CheckoutComRetrieveCustomerResponse = {
	/** The customer's unique identifier */
	id?: string | null;
	/** The customer's email address */
	email?: string | null;
	/** The ID for this customer's default instrument */
	default?: string | null;
	/** The customer's name */
	name?: string | null;
	/** The customer's phone number */
	phone?: CheckoutComPhoneNumber | null;
	/** A set of key-value pairs that is attached to a customer */
	metadata?: Record<string, CheckoutComJsonValue> | null;
	/** The details of the instruments linked to this customer */
	instruments?: Array<CheckoutComRetrieveCustomerInstrumentResponse> | null;
};

/** card instrument response */
export type CheckoutComRetrieveCustomerSepaInstrumentResponse = {
	/** The instrument type */
	type?: string | null;
	/** The unique identifier of the payment source or destination. You can use the `id` in future payments. */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers. */
	fingerprint?: string | null;
	/** The date and time the instrument was created. */
	created_on?: string | null;
	/** The date and time the instrument was last modified. */
	modified_on?: string | null;
	/** The Vault ID currently attached to the instrument. */
	vault_id?: string | null;
	/** The details of the SEPA mandate. */
	instrument_data?: {
		/** The International Bank Account Number (IBAN) of the account. */
		account_number?: string | null;
		/** The country of the account. */
		country?: string | null;
		/** The currency of the account. */
		currency?: string | null;
		/** The type of payment. */
		payment_type?: string | null;
		/** The mandate ID. If this value was not provided when the instrument was created, it may take up to five seconds for the generated mandate ID to be available. */
		mandate_id?: string | null;
		/** The date the mandate was signed. If `mandate_id` was not provided when the instrument was created, it may take up to five seconds for the generated date of signature to be available. */
		date_of_signature?: string | null;
	} | null;
	/** The account holder's details. */
	account_holder?: {
		/** The first name of the account holder. */
		first_name?: string | null;
		/** The last name of the account holder. */
		last_name?: string | null;
		/** The billing address of the account holder. */
		billing_address?: {
			/** The first line of the address. */
			address_line1?: string | null;
			/** The second line of the address. */
			address_line2?: string | null;
			/** The address city. */
			city?: string | null;
			/** The address ZIP or postal code. */
			zip?: string | null;
			/** The address country. */
			country?: string | null;
		} | null;
	} | null;
	customer?: CheckoutComRetrieveInstrumentCustomerResponse | null;
};

/** Stored customer details */
export type CheckoutComRetrieveInstrumentCustomerResponse = {
	/** The customer's unique identifier. This can be passed as a source when making a payment. */
	id?: string | null;
	/** The customer's email address */
	email?: string | null;
	/** The customer's name */
	name?: string | null;
	/** This will be true if this instrument is set as the default for the customer */
	default?: boolean | null;
	/** The metadata stored with the customer. This is separate from the payment instrument's `metadata` object. */
	metadata?: Record<string, CheckoutComJsonValue> | null;
};

/** The response for type of instrument stored */
export type CheckoutComRetrieveInstrumentResponse =
	| CheckoutComRetrieveBankAccountInstrumentResponse
	| CheckoutComRetrieveCardInstrumentResponse
	| CheckoutComRetrieveSepaInstrumentResponse
	| CheckoutComRetrieveAchInstrumentResponse
	| CheckoutComRetrieveBacsInstrumentResponse;

/** SEPA instrument response */
export type CheckoutComRetrieveSepaInstrumentResponse = {
	/** The underlying instrument type */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers. */
	fingerprint?: string | null;
	/** The date and time the instrument was created. */
	created_on?: string | null;
	/** The date and time the instrument was last modified. */
	modified_on?: string | null;
	/** The Vault ID currently attached to the instrument. */
	vault_id?: string | null;
	/** The details of the SEPA mandate. */
	instrument_data?: {
		/** The type of mandate. */
		type?: string | null;
		/** The International Bank Account Number (IBAN) of the account. */
		account_number?: string | null;
		/** The country of the account. */
		country?: string | null;
		/** The currency of the account. */
		currency?: string | null;
		/** The type of payment. */
		payment_type?: string | null;
		/** The mandate ID. If this value was not provided when the instrument was created, it may take up to five seconds for the generated mandate ID to be available. */
		mandate_id?: string | null;
		/** The date the mandate was signed. If `mandate_id` was not provided when the instrument was created, it may take up to five seconds for the generated date of signature to be available. */
		date_of_signature?: string | null;
	} | null;
	/** The account holder's details. */
	account_holder?: {
		/** The first name of the account holder. */
		first_name?: string | null;
		/** The last name of the account holder. */
		last_name?: string | null;
		/** The billing address of the account holder. */
		billing_address?: {
			/** The first line of the address. */
			address_line1?: string | null;
			/** The second line of the address. */
			address_line2?: string | null;
			/** The address city. */
			city?: string | null;
			/** The address ZIP or postal code. */
			zip?: string | null;
			/** The address country. */
			country?: string | null;
		} | null;
		/** The legal name of a registered company that holds the account. */
		company_name?: string | null;
		/** The type of account holder. */
		type?: string | null;
	} | null;
	customer?: CheckoutComRetrieveInstrumentCustomerResponse | null;
};

/** Configuration relating to asynchronous retries */
export type CheckoutComRetryGetResponse = {
	/** Indicates whether asynchronous retries are enabled for the payment. */
	enabled?: boolean | null;
	/** The number of retries attempted so far. */
	attempts_made?: number | null;
	/** The maximum number of authorization retry attempts, excluding the initial authorization. */
	max_attempts?: number | null;
	/** A timestamp that details the date on which the retry schedule expires, in ISO 8601 format. */
	ends_on?: CheckoutComTimestamp | null;
	/** A timestamp that details the date on which the next authorization attempt will take place, in ISO 8601 format. */
	next_attempt_on?: CheckoutComTimestamp | null;
};

/** Configuration relating to asynchronous retries */
export type CheckoutComRetryPostResponse = {
	/** Indicates whether asynchronous retries are enabled for the payment. */
	enabled?: boolean | null;
	/** The maximum number of authorization retry attempts, excluding the initial authorization. */
	max_attempts?: number | null;
	/** A timestamp that details the date on which the retry schedule expires, in ISO 8601 format. */
	ends_on?: CheckoutComTimestamp | null;
	/** A timestamp of the date on which the next authorization attempt will take place, in ISO 8601 format. */
	next_attempt_on?: CheckoutComTimestamp | null;
};

export type CheckoutComRollingReserveRule = {
	/** The percentage of captured funds that will be reserved as a collateral balance. */
	percentage?: number | null;
	/** The length of time the collateral balance will be reserved for. */
	holding_duration?: {
		weeks?: number | null;
	} | null;
};

/** The Samsung Pay payment method's details and configuration. */
export type CheckoutComSamsungPay = CheckoutComPaymentSetupPaymentMethod & {
	/** The Checkout.com Samsung Pay token. */
	token?: {
		/** The token identifier, prefixed by `tok_`. */
		id?: string | null;
		/** The date and time the token expires, in ISO 8601 format. */
		expires_on?: string | null;
	} | null;
	/** The network token to process the payment with. Cannot be combined with `token`. */
	network_token?: CheckoutComPaymentSetupNetworkToken | null;
	/** Set to `true` if you intend to reuse the payment credentials in subsequent payments. If you set the value to `false`, the payment response does not return a payment instrument. */
	store_for_future_use?: boolean | null;
	account_holder?: CheckoutComPaymentSetupAccountHolder | null;
	/** The list of supported card schemes. */
	schemes?: Array<string> | null;
};

export type CheckoutComSchemeFileResponse = {
	/** The dispute identifier */
	id?: string | null;
	/** The scheme files of a dispute */
	files?: Array<{
		/** The dispute status of the scheme file */
		dispute_status?: string | null;
		/** The scheme file identifier */
		file?: string | null;
	}> | null;
	_links?: {
		/** The dispute scheme files retrieval endpoint */
		self?: CheckoutComLink | null;
	} | null;
};

/** Secret response metadata. The secret value is never returned in responses. */
export type CheckoutComSecretResponse = {
	/** Secret name (1-64 characters, alphanumeric and underscore) */
	name?: string | null;
	/** Timestamp when the secret was created. */
	created_at?: string | null;
	/** Timestamp when the secret was last updated. */
	updated_at?: string | null;
	/** Version number. */
	version?: number | null;
	/** Entity ID if the secret is scoped to a specific entity. */
	entity_id?: string | null;
};

/** The SEPA payment method's details and configuration. */
export type CheckoutComSepa = CheckoutComPaymentSetupPaymentMethod & {
	/** The account holder details. */
	account_holder?: {
		/** The type of account holder. */
		type?: string | null;
		/** The first name of the account holder. */
		first_name?: string | null;
		/** The last name of the account holder. */
		last_name?: string | null;
		/** The legal name of a registered company that holds the account. */
		company_name?: string | null;
	} | null;
	/** The account holder's IBAN. */
	account_number?: string | null;
	/** The account's country, as an ISO 3166-1 alpha-2 code. */
	country?: string | null;
	/** The account holder's account currency. */
	currency?: string | null;
	/** The mandate details. */
	mandate?: {
		/** The ID of the mandate. */
		id?: string | null;
		/** The type of mandate. */
		type?: string | null;
		/** The date the mandate was signed. */
		date_of_signature?: string | null;
	} | null;
};

/** The Sequra payment method's details and configuration. */
export type CheckoutComSequra = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** Read-only UTC timestamp, automatically assigned by us */
export type CheckoutComServerTimestamp = string;

/** The shipping details. */
export type CheckoutComShipping = {
	/** The first name of the person receiving the goods or the service. */
	first_name?: string | null;
	/** The last name of the person receiving the goods or the service. */
	last_name?: string | null;
	/** The email address associated with the shipping order. */
	email?: string | null;
	/** The shipping address. */
	address?: CheckoutComAddress | null;
	/** The phone number associated with the shipping address. */
	phone?: CheckoutComPhoneNumber | null;
	/** The postal code or zip code of the location being shipped from. */
	from_address_zip?: string | null;
	/** Indicates the merchandise delivery timeframe. The following values will be supported by Checkout.com, otherwise your specific value will be passed through to the provider. */
	timeframe?: string | null;
	/** Indicates the shipping method chosen for the transaction. The following values will be supported by Checkout.com, otherwise your specific value will be passed through to the provider. */
	method?: string | null;
	/** The number of days by which the shipping is delayed. */
	delay?: number | null;
};

/** The Stablecoin payment method's details and configuration. */
export type CheckoutComStablecoin = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The stc pay payment method's details and configuration. */
export type CheckoutComStcPay = CheckoutComPaymentSetupPaymentMethod &
	CheckoutComPaymentMethodInitialization & {
		/** The one-time password (OTP) for stc pay. */
		otp?: string | null;
		/** The next available action for the payment method. */
		action?: {
			/** The type of action. */
			type?: string | null;
		} | null;
	};

/** Store bank account instrument response */
export type CheckoutComStoreAchInstrumentResponse = {
	/** The type of instrument */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
};

/** Store Bacs Direct Debit account instrument response */
export type CheckoutComStoreBacsInstrumentResponse = {
	/** The type of instrument */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
};

/** Store bank account instrument response */
export type CheckoutComStoreBankAccountInstrumentResponse = {
	/** The type of instrument */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
	customer?: CheckoutComCustomerResponse | null;
	bank?: CheckoutComBankDetails | null;
	/** 8 or 11 character code which identifies the bank or bank branch */
	swift_bic?: string | null;
	/** Number (which can contain letters) that identifies the account */
	account_number?: string | null;
	/** Code that identifies the bank */
	bank_code?: string | null;
	/** Internationally agreed standard for identifying bank account */
	iban?: string | null;
	/** The metadata stored with the payment instrument. Only returned if the instrument has metadata. */
	metadata?: CheckoutComInstrumentMetadata | null;
};

/** Customer created successfully */
export type CheckoutComStoreCustomerResponse = {
	/** The customer's unique identifier */
	id?: string | null;
};

/** The response for type of instrument stored */
export type CheckoutComStoreInstrumentResponse =
	| CheckoutComStoreBankAccountInstrumentResponse
	| CheckoutComStoreTokenInstrumentResponse
	| CheckoutComStoreSepaInstrumentResponse
	| CheckoutComStoreAchInstrumentResponse
	| CheckoutComStoreBacsInstrumentResponse;

/** Store bank account instrument response */
export type CheckoutComStoreSepaInstrumentResponse = {
	/** The type of instrument */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
};

/** card instrument response */
export type CheckoutComStoreTokenInstrumentResponse = {
	/** The type of instrument */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
	/** The expiry month */
	expiry_month?: number | null;
	/** The expiry year */
	expiry_year?: number | null;
	/** The card scheme */
	scheme?: string | null;
	/** The local co-branded card scheme */
	scheme_local?: string | null;
	/** The last four digits of the card number */
	last4?: string | null;
	/** The card issuer's bank identification number (BIN) */
	bin?: string | null;
	/** The card type */
	card_type?: string | null;
	/** The card category */
	card_category?: string | null;
	/** The name of the card issuer */
	issuer?: string | null;
	/** The card issuer's country (two-letter ISO code) */
	issuer_country?: string | null;
	/** The issuer/card scheme product identifier */
	product_id?: string | null;
	/** The issuer/card scheme product type */
	product_type?: string | null;
	account_holder?: CheckoutComAccountHolderResponse | null;
	customer?: CheckoutComCustomerResponse | null;
	network_token?: CheckoutComNetworkToken | null;
	/** The metadata stored with the payment instrument. Only returned if the instrument has metadata. */
	metadata?: CheckoutComInstrumentMetadata | null;
};

/** The representatives of a sub-entity. Only individuals are supported. */
export type CheckoutComSubEntityRepresentatives = {
	/** The status of the representatives. This describes the data in this response, not the sub-entity's own status. `active` means the list is live. `pending` means a change has been submitted and is still under review, so the list shown is the one you submitted, not the one currently in effect.… */
	status?: string | null;
	/** The complete list of the sub-entity's representatives. When you submit a change, any current representative you leave out of this list is removed. */
	representatives?: Array<{
		/** The representative's unique identifier. Include the `id` to keep or update an existing representative. Leave it out to add a new representative, and an `id` is assigned when you submit the change. */
		id?: string | null;
		/** The individual's roles within the company. */
		roles?: Array<string> | null;
		/** The representative's percentage ownership of the company. Provide for representatives with the `ubo` role. */
		ownership_percentage?: number | null;
		/** The representative's position within the company. Provide for representatives with the `control_person` role. */
		company_position?: string | null;
		/** The representative's personal details. */
		individual?: {
			/** The representative's first name. */
			first_name?: string | null;
			/** The representative's middle name. Provide if it appears in official documents. */
			middle_name?: string | null;
			/** The representative's last name. */
			last_name?: string | null;
			/** The representative's email address. */
			email_address?: string | null;
			/** The representative's date of birth according to the Gregorian calendar. Cannot be changed for an existing representative. Include it unchanged when you keep or update the representative. To correct it, remove the representative and add them again without an `id`. */
			date_of_birth?: {
				/** The calendar day of the month they were born. */
				day?: number | null;
				/** The month of the year they were born. */
				month?: number | null;
				/** The year they were born. */
				year?: number | null;
			} | null;
			/** The representative's residential address. */
			address?: {
				/** The first line of the address. */
				address_line1?: string | null;
				/** The second line of the address. */
				address_line2?: string | null;
				/** The address city. */
				city?: string | null;
				/** The address state. For US addresses, provide the two-letter ISO 3166-2 code. */
				state?: string | null;
				/** The address ZIP code or postal code. */
				zip?: string | null;
				/** The two-letter ISO 3166-1 alpha-2 country code. For more information, see Country codes. */
				country?: string | null;
			} | null;
			/** The representative's place of birth. */
			place_of_birth?: {
				/** The two-letter ISO 3166-1 alpha-2 country code. Cannot be changed for an existing representative. Include it unchanged when you keep or update the representative. To correct it, remove the representative and add them again without an `id`. */
				country?: string | null;
			} | null;
			/** The representative's citizenships or legal statuses. If the representative is a US citizen, `national_id_type` must be `ssn` or `itin`. If they are not a US citizen, provide `documents.identity_verification`. */
			citizenships?: Array<{
				/** The type of citizenship or legal status. For example, `citizenship` or `residency`. */
				type?: string | null;
				/** The two-letter ISO 3166-1 alpha-2 country code. */
				country?: string | null;
			}> | null;
			/** The type of national identification number provided. Must be `ssn` or `itin` for US citizens. */
			national_id_type?: string | null;
			/** When `national_id_type` is `ssn` or `itin`, provide the SSN or ITIN. Otherwise, provide the identifier from the chosen document type. */
			national_id_number?: string | null;
			/** The representative's phone number. */
			phone?: {
				/** The two-letter ISO 3166-1 alpha-2 country code where the phone number is registered. */
				country_code?: string | null;
				/** The phone number, without the country calling code. */
				number?: string | null;
			} | null;
		} | null;
		/** The representative's verification documents. */
		documents?: {
			/** The document used to confirm the representative's identity. Provide if the representative isn't a US citizen. */
			identity_verification?: {
				/** The type of document used for identity verification. */
				type?: string | null;
				/** The ID of the front side of the document. */
				front?: string | null;
				/** The ID of the back side of the document. */
				back?: string | null;
			} | null;
			/** A power of attorney for a representative with the `authorised_signatory` role. Optional. */
			certified_authorised_signatory?: {
				/** The type of document. */
				type?: string | null;
				/** The ID of the front side of the document. */
				front?: string | null;
			} | null;
		} | null;
	}> | null;
};

export type CheckoutComSubmitPaymentSessionsProcessedResponse =
	| CheckoutComSubmitPaymentSessionsProcessedResponseStatusApproved
	| CheckoutComSubmitPaymentSessionsProcessedResponseStatusDeclined;

/** Response for an approved payment session payment. */
export type CheckoutComSubmitPaymentSessionsProcessedResponseStatusApproved = {
	id?: CheckoutComPaymentId | null;
	/** The payment was approved. */
	status?: string | null;
	/** The payment method name. */
	type?: CheckoutComPaymentInterfacesPaymentMethod | null;
};

/** Response for a declined payment session payment. */
export type CheckoutComSubmitPaymentSessionsProcessedResponseStatusDeclined = {
	id?: CheckoutComPaymentId | null;
	/** The payment was declined. */
	status?: string | null;
	/** The payment method name. */
	type?: CheckoutComPaymentInterfacesPaymentMethod | null;
	/** The reason for the payment decline. */
	decline_reason?: string | null;
};

export type CheckoutComSubmittedEvidenceResponse = {
	/** The unique identifier for the PDF file containing all of the submitted evidence. */
	file_id?: string | null;
	_links?: {
		/** The endpoint you can use to retrieve the unique identifier of the PDF file containing all of the submitted dispute evidence. */
		self?: {
			href?: string | null;
		} | null;
	} | null;
};

/** The details of the subscription. */
export type CheckoutComSubscription = {
	/** The ID or reference linking a series of recurring payments together. */
	id?: string | null;
};

/** The Swish payment method's details and configuration. */
export type CheckoutComSwish = CheckoutComPaymentSetupPaymentMethod & {
	/** The account holder's details. */
	account_holder?: {
		/** The account holder's first name. */
		first_name?: string | null;
		/** The account holder's last name. */
		last_name?: string | null;
	} | null;
};

/** The Tabby payment method's details and configuration. */
export type CheckoutComTabby = CheckoutComPaymentSetupPaymentMethod &
	CheckoutComPaymentMethodInitialization & {
		/** The available payment types for Tabby (For example, `installments`). */
		payment_types?: Array<string> | null;
	};

/** The Tamara payment method's details and configuration. */
export type CheckoutComTamara = CheckoutComPaymentSetupPaymentMethod &
	CheckoutComPaymentMethodInitialization & {
		/** Risk signals about the customer, forwarded to Tamara with the payment. */
		risk_assessment?: {
			/** Specifies whether the customer is a premium customer. */
			premium_customer?: boolean | null;
			/** The customer's risk score. */
			risk_score?: number | null;
			/** The number of orders the customer has made in the last 24 hours. */
			order_count_last24h?: number | null;
			/** The number of devices linked to the customer. */
			linked_device_count?: number | null;
		} | null;
	};

/** ISO 8601 timestamp */
export type CheckoutComTimestamp = string;

/** The TNG payment method's details and configuration. */
export type CheckoutComTng = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

export type CheckoutComTokenMetadataResponse = {
	/** The token ID */
	token?: string | null;
	/** The token type. */
	type?: string | null;
	/** The date/time the token will expire. */
	expires_on?: CheckoutComServerTimestamp | null;
	/** The card expiry month. */
	expiry_month?: number | null;
	/** The card expiry year. */
	expiry_year?: number | null;
	/** The card scheme. */
	scheme?: string | null;
	/** The last four digits of the card number. */
	last4?: string | null;
	/** The card issuer BIN. */
	bin?: string | null;
	/** The card type. */
	card_type?: string | null;
	/** The card category. */
	card_category?: string | null;
	/** The name of the card issuer. */
	issuer?: string | null;
	/** The card issuer's country (two-letter ISO code). */
	issuer_country?: string | null;
	/** The issuer or card scheme's product identifier. */
	product_id?: string | null;
	/** The issuer or card scheme's product type. */
	product_type?: string | null;
	/** Partial billing address — city and country only. */
	billing_address?: {
		/** The address city */
		city?: string | null;
		/** The billing address country's (two-letter ISO code). */
		country?: string | null;
	} | null;
	/** The `metadata` key-value pairs you attached when you created the card token. Only returned if the token has metadata. */
	metadata?: CheckoutComInstrumentMetadata | null;
};

/** The bank details for each available funding rail. Both `domestic` and `international` are optional, and their availability depends on the sub-account's holding currency, jurisdiction, and banking partner. Do not assume that both rails are always available. */
export type CheckoutComTopUpBankDetails = {
	domestic?: CheckoutComTopUpFundingDetails | null;
	international?: CheckoutComTopUpFundingDetails | null;
};

/** The bank details for a single funding rail. `beneficiary_account_name` and `bank_name` are the only fields always returned. The remaining fields vary by rail and the receiving bank's jurisdiction, and are omitted when they do not apply. */
export type CheckoutComTopUpFundingDetails = {
	/** The name of the account that receives the funds. */
	beneficiary_account_name?: string | null;
	/** The address of the beneficiary, if the rail requires it. */
	beneficiary_address?: string | null;
	/** The name of the bank that receives the funds. */
	bank_name?: string | null;
	/** The address of the receiving bank, if the rail requires it. */
	bank_address?: string | null;
	/** The account number of the receiving account. */
	account_number?: string | null;
	/** The sort code of the receiving bank. Returned for United Kingdom domestic transfers. */
	sort_code?: string | null;
	/** The routing number of the receiving bank. Returned for United States domestic transfers. */
	routing_number?: string | null;
	/** The International Bank Account Number of the receiving account. */
	iban?: string | null;
	/** The SWIFT or BIC code of the receiving bank. Returned for international transfers. */
	swift_code?: string | null;
};

/** The bank details and payment reference used to top up a sub-account. */
export type CheckoutComTopUpInstructionsResponse = {
	/** The unique identifier of the sub-account that the instructions apply to. */
	currency_account_id?: string | null;
	/** The currency that funds must be sent in, as a three-letter ISO 4217 currency code. This is the sub-account's holding currency, returned as `holding_currency` by the Retrieve entity balances endpoint. */
	currency?: string | null;
	/** The reference that must be quoted on the payment. It is how an incoming payment is attributed to the sub-account. A payment sent without this reference may not be credited. */
	payment_reference?: string | null;
	bank_details?: CheckoutComTopUpBankDetails | null;
};

export type CheckoutComTransfer = {
	/** The transfer identifier */
	id?: string | null;
	/** A unique reference used to identify this transfer */
	reference?: string | null;
	status?: CheckoutComTransferStatus | null;
	transfer_type?: CheckoutComTransferType | null;
	/** The date the transfer was requested on */
	requested_on?: string | null;
	/** An optional set of reason codes describing why the transfer is in its current state */
	reason_codes?: Array<string> | null;
	/** The source of the funds involved in the transfer */
	source?: {
		/** The ID of the entity that sent the transfer */
		entity_id?: string | null;
		/** The amount transferred, in the minor unit of the currency represented by the `currency` property */
		amount?: number | null;
		/** The ISO currency code of the funds being transferred */
		currency?: string | null;
	} | null;
	/** The destination of the funds involved in the transfer */
	destination?: {
		/** The ID of the entity that received the transfer */
		entity_id?: string | null;
	} | null;
	_links?: {
		self?: CheckoutComTransferLink | null;
	} | null;
};

export type CheckoutComTransferLink = {
	/** The link URL. */
	href?: string | null;
};

/** The current state of the initiated transfer. */
export type CheckoutComTransferStatus = string;

/** The type of transfer */
export type CheckoutComTransferType = string;

/** The TrueMoney payment method's details and configuration. */
export type CheckoutComTrueMoney = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The details of the trusted listing status of the merchant */
export type CheckoutComTrustedListing = {
	/** Enables the communication of trusted beneficiary status between the Access Control Server (ACS), the Directory Server (DS), and the 3D Secure (3DS) Requestor. • Y = 3DS Requestor is allowlisted by cardholder • N = 3DS Requestor is not allowlisted by cardholder • E = Not eligible as determined by… */
	status?: string | null;
	/** The system setting trusted beneficiary status • 01 = 3DS Server • 02 = DS • 03 = ACS • 80-99 = DS-specific values */
	source?: string | null;
};

/** The Twint payment method's details and configuration. */
export type CheckoutComTwint = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** Contains information about the unavailable payment type returned by the partner for this purchase. */
export type CheckoutComUnavailablePaymentTypes = Array<{
	/** The unavailable payment type returned by the partner for this purchase. */
	payment_type?: string | null;
	/** The reason why the payment type is unavailable. */
	rejection_reason?: string | null;
	payment_plan?: CheckoutComPaymentPlan | null;
	description?: string | null;
}>;

/** Update bank account instrument response */
export type CheckoutComUpdateAchInstrumentResponse = {
	/** The underlying instrument type. For instruments created from Checkout.com tokens, this will reflect the type of instrument that was tokenized. */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
};

/** Update Bacs Direct Debit account instrument response */
export type CheckoutComUpdateBacsInstrumentResponse = {
	/** The underlying instrument type. For instruments created from Checkout.com tokens, this will reflect the type of instrument that was tokenized. */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
};

/** The response for type of instrument stored */
export type CheckoutComUpdateBankInstrumentResponse =
	CheckoutComUpdateBankInstrumentResponseBase & {
		type?: string | null;
	};

/** The response for type of instrument stored */
export type CheckoutComUpdateBankInstrumentResponseBase = {
	/** The type of instrument */
	type?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
};

/** The response for type of instrument stored */
export type CheckoutComUpdateCardInstrumentResponse =
	CheckoutComUpdateCardInstrumentResponseBase & {
		type?: string | null;
	};

/** The response for type of instrument stored */
export type CheckoutComUpdateCardInstrumentResponseBase = {
	/** The type of instrument */
	type?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
};

/** The response for type of instrument stored */
export type CheckoutComUpdateInstrumentResponse =
	| CheckoutComUpdateCardInstrumentResponse
	| CheckoutComUpdateBankInstrumentResponse
	| CheckoutComUpdateSepaInstrumentResponse
	| CheckoutComUpdateAchInstrumentResponse
	| CheckoutComUpdateBacsInstrumentResponse;

/** Update bank account instrument response */
export type CheckoutComUpdateSepaInstrumentResponse = {
	/** The underlying instrument type. For instruments created from Checkout.com tokens, this will reflect the type of instrument that was tokenized. */
	type?: string | null;
	/** The unique identifier of the payment source or destination that can be used later for payments */
	id?: string | null;
	/** A token that can uniquely identify this instrument across all customers */
	fingerprint?: string | null;
};

/** The Vipps payment method's details and configuration. */
export type CheckoutComVipps = CheckoutComPaymentSetupPaymentMethod &
	Record<string, CheckoutComJsonValue>;

/** The WeChatPay payment method's details and configuration. */
export type CheckoutComWeChatPay = CheckoutComPaymentSetupPaymentMethod & {
	/** The WeChat Pay product type that determines how the customer completes the payment. This can be one of: `qr_code`; `in_app`; `official_account`; `mini_program`. */
	product_type?: string | null;
	/** The customer's WeChat identifier. Required when `product_type` is `official_account` or `mini_program`. */
	open_id?: string | null;
};

export type CheckoutComAddWorkflowActionResponse = {
	/** The workflow action identifier */
	id?: string | null;
	_links?: CheckoutComWorkflowActionLinks | null;
};

export type CheckoutComAddWorkflowConditionResponse = {
	/** The workflow condition identifier */
	id?: string | null;
	_links?: CheckoutComWorkflowConditionLinks | null;
};

export type CheckoutComAddWorkflowResponse = {
	/** The workflow identifier */
	id?: string | null;
	_links?: CheckoutComWorkflowLinks | null;
};

/** The event data */
export type CheckoutComEventData = Record<string, CheckoutComJsonValue>;

/** Links related to the event */
export type CheckoutComEventLinks = {
	/** The URI of the event */
	self?: CheckoutComLink | null;
};

export type CheckoutComGetAllWorkflowsResponse = {
	data?: Array<{
		/** The unique identifier of the workflow */
		id?: string | null;
		/** The name of your workflow */
		name?: string | null;
		/** Indicates whether the workflow is currently active */
		active?: boolean | null;
		_links?: CheckoutComWorkflowLinks | null;
	}> | null;
};

/** Condition that filters based on the entity */
export type CheckoutComGetEntityCondition = {
	/** The workflow condition identifier */
	id?: string | null;
	/** The type of the workflow condition */
	type?: string | null;
	entities?: CheckoutComSourceEntityHashmap | null;
	_links?: CheckoutComWorkflowConditionLinks | null;
};

/** Condition that enables a source */
export type CheckoutComGetEventCondition = {
	/** The workflow condition identifier */
	id?: string | null;
	/** The type of the workflow condition */
	type?: string | null;
	events?: CheckoutComSourceEventsHashmap | null;
	_links?: CheckoutComWorkflowConditionLinks | null;
};

export type CheckoutComGetEventResponse = {
	/** The unique event identifier */
	id?: string | null;
	/** The source of the event */
	source?: string | null;
	/** The event type */
	type?: string | null;
	/** The date/time the event occurred */
	timestamp?: string | null;
	/** The version of the event */
	version?: string | null;
	data?: CheckoutComEventData | null;
	/** The list of the actions that trigger this event. */
	action_invocations?: Array<{
		/** The workflow identifier */
		workflow_id?: string | null;
		/** The workflow action identifier */
		workflow_action_id?: string | null;
		/** The status of the workflow action. */
		status?: string | null;
		/** Links related to the workflow action */
		_links?: {
			/** Workflow action results for this event */
			self?: CheckoutComLink | null;
		} | null;
	}> | null;
	_links?: CheckoutComEventLinks | null;
};

export type CheckoutComGetEventTypesResponse = Array<{
	/** The unique identifier of the event source */
	id?: string | null;
	/** The display name of the event source */
	display_name?: string | null;
	/** A description of the event source */
	description?: string | null;
	/** The events raised by the source */
	events?: Array<{
		/** The event type identifier */
		id?: string | null;
		/** The display name of the event */
		display_name?: string | null;
		/** A description of the event */
		description?: string | null;
	}> | null;
}>;

export type CheckoutComGetInvocationsResponse = {
	/** The workflow identifier */
	workflow_id?: string | null;
	/** The unique event identifier. */
	event_id?: string | null;
	/** The worklow action identifier. */
	workflow_action_id?: string | null;
	/** The workflow action type. */
	action_type?: string | null;
	/** The status of the workflow action. It aggregates the past invocations outcome. */
	status?: string | null;
	/** The list of the actions that trigger this event. */
	action_invocations?: Array<{
		/** The invocation identifier. */
		invocation_id?: string | null;
		/** The date/time the action was invoked for the event. */
		timestamp?: string | null;
		/** Whether the invocation has been retried. */
		retry?: boolean | null;
		/** Whether the invocation completed successfully. */
		succeeded?: boolean | null;
		/** Indicates whether this is the final attempt. */
		final?: boolean | null;
		/** The result details returned from the action. */
		result_details?: Record<string, CheckoutComJsonValue> | null;
	}> | null;
	/** Links related to the workflow action */
	_links?: {
		/** Workflow action results for this event */
		self?: CheckoutComLink | null;
	} | null;
};

/** Condition that filters based on the processing channel */
export type CheckoutComGetProcessingChannelCondition = {
	/** The workflow condition identifier */
	id?: string | null;
	/** The type of the workflow condition */
	type?: string | null;
	processing_channels?: CheckoutComSourceProcessingChannelHashmap | null;
	_links?: CheckoutComWorkflowConditionLinks | null;
};

/** Action that sends a webhook */
export type CheckoutComGetWebhookAction = {
	/** The workflow action identifier */
	id?: string | null;
	/** The type of workflow action */
	type?: string | null;
	/** Your webhook endpoint URL */
	url?: string | null;
	/** Optional [HTTP headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers) added to the request */
	headers?: Record<string, string> | null;
	/** Used to produce a signature of the webhook contents that will be included in the `Cko-Signature` header. This value can be computed by you on receipt of a webhook to validate its authenticity. */
	signature?: {
		/** The signing method, defaults to HMAC SHA256 */
		method?: string | null;
		/** The key used the sign the webhook */
		key?: string | null;
	} | null;
	_links?: CheckoutComWorkflowActionLinks | null;
};

/** The workflow action */
export type CheckoutComGetWorkflowAction = CheckoutComGetWebhookAction;

/** The get workflow condition */
export type CheckoutComGetWorkflowCondition =
	| CheckoutComGetEventCondition
	| CheckoutComGetEntityCondition
	| CheckoutComGetProcessingChannelCondition;

export type CheckoutComGetWorkflowResponse = {
	/** The workflow identifier */
	id?: string | null;
	/** A name you can use to describe your workflow */
	name?: string | null;
	/** Indicates whether the workflow is currently active */
	active?: boolean | null;
	/** One or more workflow conditions */
	conditions?: Array<CheckoutComGetWorkflowCondition> | null;
	/** One or more workflow actions */
	actions?: Array<CheckoutComGetWorkflowAction> | null;
	_links?: CheckoutComWorkflowLinks | null;
};

/** The condition that filters, based on the NAS entity. It does not apply to MBC accounts. */
export type CheckoutComPatchEntityCondition = {
	/** The workflow condition identifier */
	id?: string | null;
	/** The type of the workflow condition */
	type?: string | null;
	entities?: CheckoutComSourceEntityHashmap | null;
};

/** The condition that enables a source */
export type CheckoutComPatchEventCondition = {
	/** The workflow condition identifier */
	id?: string | null;
	/** The type of the workflow condition */
	type?: string | null;
	events?: CheckoutComSourceEventsHashmap | null;
};

/** The condition that filters, based on the NAS processing channel. It does not apply to MBC accounts. */
export type CheckoutComPatchProcessingChannelCondition = {
	/** The workflow condition identifier */
	id?: string | null;
	/** The type of the workflow condition */
	type?: string | null;
	processing_channels?: CheckoutComSourceProcessingChannelHashmap | null;
};

/** The action that sends a webhook */
export type CheckoutComPatchResponseWebhookAction = {
	/** The workflow action identifier */
	id?: string | null;
	/** The type of workflow action */
	type?: string | null;
	/** Your webhook endpoint URL */
	url?: string | null;
	/** The optional [HTTP headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers) added to the request */
	headers?: Record<string, string> | null;
	/** Used to produce a signature of the webhook contents that will be included in the `Cko-Signature` header. On receipt of a webhook, you can compute this value to validate its authenticity. */
	signature?: {
		/** The signing method, defaults to `HMACSHA256` */
		method?: string | null;
		/** The key used the sign the webhook */
		key?: string | null;
	} | null;
};

/** The workflow patch action */
export type CheckoutComPatchResponseWorkflowAction =
	CheckoutComPatchResponseWebhookAction;

/** The workflow condition */
export type CheckoutComPatchWorkflowCondition =
	| CheckoutComPatchEventCondition
	| CheckoutComPatchEntityCondition
	| CheckoutComPatchProcessingChannelCondition;

export type CheckoutComPatchWorkflowResponse = {
	/** The workflow identifier */
	id?: string | null;
	/** A name you can use to describe your workflow */
	name?: string | null;
	/** Indicates whether the workflow is currently active */
	active?: boolean | null;
	/** One or more workflow conditions */
	conditions?: Array<CheckoutComPatchWorkflowCondition> | null;
	/** One or more workflow actions */
	actions?: Array<CheckoutComPatchResponseWorkflowAction> | null;
	_links?: CheckoutComWorkflowLinks | null;
};

/** ent_axclravnqf5u5ejkweijnp5zc4 */
export type CheckoutComSourceEntityHashmap = Array<string>;

export type CheckoutComSourceEventsHashmap = Record<string, Array<string>>;

/** pc_axclravnqf5u5ejkweijnp5zc4 */
export type CheckoutComSourceProcessingChannelHashmap = Array<string>;

export type CheckoutComSubjectEventsResponse = {
	data?: Array<{
		/** The unique event identifier */
		id?: string | null;
		/** The event type */
		type?: string | null;
		/** The date/time the event occurred */
		timestamp?: string | null;
		_links?: CheckoutComEventLinks | null;
	}> | null;
};

/** Links related to the workflow action */
export type CheckoutComWorkflowActionLinks = {
	/** The URI of the workflow action */
	self?: CheckoutComLink | null;
};

/** Links related to the workflow condition */
export type CheckoutComWorkflowConditionLinks = {
	/** The URI of the workflow condition */
	self?: CheckoutComLink | null;
};

/** Links related to the workflow */
export type CheckoutComWorkflowLinks = {
	/** The URI of the workflow */
	self?: CheckoutComLink | null;
};

export type CheckoutComOperationInputs = {
	'subEntities.listMembers': {
		/** The ID of the sub-entity */
		entityId: string;
	};
	'subEntities.reinviteMember': {
		/** The ID of the sub-entity */
		entityId: string;
		/** The ID of the invited user. */
		userId: string;
	};
	'subEntities.getPaymentInstrument': {
		/** The sub-entity's ID. */
		entityId: string;
		/** The payment instrument's ID. */
		id: string;
	};
	'subEntities.updatePaymentInstrument': {
		/** The sub-entity's ID. */
		entityId: string;
		/** The payment instrument's ID. */
		id: string;
		/** A reference that you can use to identify the payment instrument. */
		label?: string;
		/** For ad-hoc payouts, the payment instrument is explicitly specified in the payout request. For scheduled payouts, the first payment instrument created for a given currency will be used for that currency's payout schedule. To change the payment instrument associated with a payout schedule, update… */
		default?: boolean;
		headers?: {
			/** The payment instrument ETag value */
			'if-match': string;
		};
	};
	'subEntities.getReserveRule': {
		/** The sub-entity's ID. */
		entityId: string;
		/** The reserve rule ID. */
		id: string;
	};
	'subEntities.updateReserveRule': {
		/** The sub-entity's ID. */
		entityId: string;
		/** The reserve rule ID. */
		id: string;
		/** Identifies a specific version of a reserve rule to update. */
		if_match: string;
		type: 'rolling';
		rolling: CheckoutComRollingReserveRuleInput;
	};
	'subEntities.getBusinessDetails': {
		/** The sub-entity's ID. */
		id: string;
		/** The version of the sub-entity's business details to return. `status` selects which values are returned, but does not filter them. Use `active` to retrieve the values currently in effect. This shows you the values a pending change would replace once approved. Use `pending` to retrieve the values… */
		status?: 'active' | 'pending';
	};
	'subEntities.updateBusinessDetails': {
		/** The sub-entity's ID. */
		id: string;
		details:
			| CheckoutComBusinessDetailsCompanyInput
			| CheckoutComBusinessDetailsSoleTraderInput;
	};
	'subEntities.listPaymentInstruments': {
		/** The sub-entity's ID. */
		id: string;
		status?: CheckoutComPlatformsPaymentInstrumentStatusInput;
	};
	'subEntities.addPaymentInstrument': {
		/** The sub-entity's ID. */
		id: string;
		instrument: CheckoutComPlatformsPaymentInstrumentCreateInput;
	};
	'subEntities.getPayoutSchedule': {
		/** The ID of the sub-entity */
		id: string;
	};
	'subEntities.updatePayoutSchedule': {
		/** The ID of the sub-entity */
		id: string;
		schedule:
			| CheckoutComUpdateScheduleRequestInput
			| CheckoutComUpdateScheduleRequestIsvInput;
	};
	'subEntities.getRepresentatives': {
		/** The sub-entity's ID. */
		id: string;
		/** The version of the sub-entity's representatives to return. Selects which version the endpoint returns, rather than filtering the list. Use `active` to retrieve the representatives currently in effect. This shows you the list a pending change would replace once approved. Use `pending` to retrieve… */
		status?: 'active' | 'pending';
	};
	'subEntities.updateRepresentatives': {
		/** The sub-entity's ID. */
		id: string;
		/** The complete list of the sub-entity's representatives. When you submit a change, any current representative you leave out of this list is removed. */
		representatives: Array<{
			/** The representative's unique identifier. Include the `id` to keep or update an existing representative. Leave it out to add a new representative, and an `id` is assigned when you submit the change. */
			id?: string;
			/** The individual's roles within the company. */
			roles: Array<'ubo' | 'authorised_signatory' | 'control_person'>;
			/** The representative's percentage ownership of the company. Provide for representatives with the `ubo` role. */
			ownership_percentage?: number;
			/** The representative's position within the company. Provide for representatives with the `control_person` role. */
			company_position?:
				| 'ceo'
				| 'cfo'
				| 'coo'
				| 'managing_member'
				| 'general_partner'
				| 'president'
				| 'vice_president'
				| 'treasurer'
				| 'other_senior_management'
				| 'other_executive_officer'
				| 'other_non_executive_non_senior';
			/** The representative's personal details. */
			individual: {
				/** The representative's first name. */
				first_name: string;
				/** The representative's middle name. Provide if it appears in official documents. */
				middle_name?: string;
				/** The representative's last name. */
				last_name: string;
				/** The representative's email address. */
				email_address: string;
				/** The representative's date of birth according to the Gregorian calendar. Cannot be changed for an existing representative. Include it unchanged when you keep or update the representative. To correct it, remove the representative and add them again without an `id`. */
				date_of_birth: {
					/** The calendar day of the month they were born. */
					day: number;
					/** The month of the year they were born. */
					month: number;
					/** The year they were born. */
					year: number;
				};
				/** The representative's residential address. */
				address: {
					/** The first line of the address. */
					address_line1: string;
					/** The second line of the address. */
					address_line2?: string;
					/** The address city. */
					city: string;
					/** The address state. For US addresses, provide the two-letter ISO 3166-2 code. */
					state?: string;
					/** The address ZIP code or postal code. */
					zip: string;
					/** The two-letter ISO 3166-1 alpha-2 country code. For more information, see Country codes. */
					country: string;
				};
				/** The representative's place of birth. */
				place_of_birth: {
					/** The two-letter ISO 3166-1 alpha-2 country code. Cannot be changed for an existing representative. Include it unchanged when you keep or update the representative. To correct it, remove the representative and add them again without an `id`. */
					country: string;
				};
				/** The representative's citizenships or legal statuses. If the representative is a US citizen, `national_id_type` must be `ssn` or `itin`. If they are not a US citizen, provide `documents.identity_verification`. */
				citizenships: Array<{
					/** The type of citizenship or legal status. For example, `citizenship` or `residency`. */
					type?: string;
					/** The two-letter ISO 3166-1 alpha-2 country code. */
					country: string;
				}>;
				/** The type of national identification number provided. Must be `ssn` or `itin` for US citizens. */
				national_id_type:
					| 'ssn'
					| 'itin'
					| 'passport'
					| 'driving_license'
					| 'national_id_card'
					| 'residence_permit'
					| 'other';
				/** When `national_id_type` is `ssn` or `itin`, provide the SSN or ITIN. Otherwise, provide the identifier from the chosen document type. */
				national_id_number: string;
				/** The representative's phone number. */
				phone: {
					/** The two-letter ISO 3166-1 alpha-2 country code where the phone number is registered. */
					country_code: string;
					/** The phone number, without the country calling code. */
					number: string;
				};
			};
			/** The representative's verification documents. */
			documents?: {
				/** The document used to confirm the representative's identity. Provide if the representative isn't a US citizen. */
				identity_verification?: {
					/** The type of document used for identity verification. */
					type:
						| 'passport'
						| 'national_identity_card'
						| 'driving_license'
						| 'citizen_card'
						| 'residence_permit'
						| 'electoral_id';
					/** The ID of the front side of the document. */
					front: string;
					/** The ID of the back side of the document. */
					back?: string;
				};
				/** A power of attorney for a representative with the `authorised_signatory` role. Optional. */
				certified_authorised_signatory?: {
					/** The type of document. */
					type: 'power_of_attorney';
					/** The ID of the front side of the document. */
					front: string;
				};
			};
		}>;
	};
	'subEntities.listRequirements': {
		/** The sub-entity's ID. */
		id: string;
	};
	'subEntities.getRequirement': {
		/** The sub-entity's ID. */
		id: string;
		/** The requirement's ID, as returned by `GET /accounts/entities/{id}/requirements`. */
		requirementId: string;
	};
	'subEntities.resolveRequirement': {
		/** The sub-entity's ID. */
		id: string;
		/** The requirement's ID, as returned by `GET /accounts/entities/{id}/requirements`. */
		requirementId: string;
		/** The response to the requirement. The expected shape depends on the requirement and is defined by the JSON Schema returned in the requirement details response. Common shapes include a file reference (for document uploads), a primitive value, or a structured object. */
		value:
			| Record<string, CheckoutComJsonValue>
			| Array<CheckoutComJsonValue>
			| string
			| number
			| boolean;
	};
	'subEntities.listReserveRules': {
		/** The sub-entity's ID. */
		id: string;
	};
	'subEntities.addReserveRule': {
		/** The sub-entity's ID. */
		id: string;
		type: 'rolling';
		rolling: CheckoutComRollingReserveRuleInput;
		/** The date and time the reserve rule will come into effect. This must be at least 15 minutes in the future. */
		valid_from: string;
	};
	'bacs.sendPreNotification': {
		/** The ID of the Bacs Direct Debit instrument to notify against. */
		source_id: string;
		/** The type of pre-notification being sent to the payer. */
		notification_type: 'advance_notice';
		/** The date the funds will be collected from the payer's account, in the format yyyy-MM-dd. */
		collection_date: string;
		/** The amount to be collected, in the currency's minor unit. */
		amount: number;
		/** The three-letter ISO 4217 currency code of the collection. */
		currency: string;
		/** A reference you can use to identify the collection. */
		reference?: string;
		/** The email address of the payer that the pre-notification is sent to. */
		customer_email: string;
		/** The billing descriptor that appears on the payer's bank statement. */
		billing_descriptor: string;
		/** The support email address included in the pre-notification. */
		support_email: string;
		/** The support phone number included in the pre-notification, in E.164 format. */
		support_phone?: string;
	};
	'balances.get': {
		/** The ID of the entity. */
		id: string;
		/** The query to apply to limit the currency accounts. */
		query?: string;
		/** Specifies if the response should include the sub-account ID that corresponds to each set of balances. */
		withCurrencyAccountId?: boolean;
		/** A UTC datetime to retrieve historical balances at a specific point in time, in the format `yyyy-MM-ddTHH:mm:ssZ` (e.g. `2026-05-06T13:59:59.9999999+00:00`). Must be in the past. If omitted, the response returns live balances. */
		balancesAt?: string;
	};
	'complianceRequests.get': {
		/** The compliance request's payment ID. */
		payment_id: string;
	};
	'complianceRequests.respond': {
		/** The compliance request's payment ID. */
		payment_id: string;
		fields: CheckoutComComplianceRequestRespondedFieldsInput;
		/** Optional free-text comment provided with the response. */
		comments?: string | null;
	};
	'customers.create': {
		/** The customer's email address */
		email: string;
		/** The customer's name */
		name?: string;
		/** The customer's phone number */
		phone?: CheckoutComPhoneNumberInput;
		/** Allows you to store additional information about a customer. You can include a maximum of 20 key-value pairs. Each key and value can be up to 100 characters long. */
		metadata?: Record<string, CheckoutComJsonValue>;
		/** The ID of the instrument you want to set as this customer's default instrument */
		default?: string;
	};
	'customers.get': {
		/** The customer's ID or email */
		identifier:
			| CheckoutComJsonValue
			| {
					email?: string;
			  };
	};
	'customers.update': {
		/** The customer's ID */
		identifier: string;
		/** The email address of the customer */
		email?: string;
		/** The name of the customer */
		name?: string;
		/** The customer's phone number */
		phone?: CheckoutComPhoneNumberInput;
		/** Allows you to store additional information about a customer. You can include a maximum of 20 key-value pairs. Each key and value can be up to 100 characters long. Providing metadata in this request will replace any existing stored for this customer. */
		metadata?: Record<string, CheckoutComJsonValue>;
		/** The ID of this customer's default instrument */
		default?: string;
	};
	'customers.delete': {
		/** The customer's ID */
		identifier: string;
	};
	'disputes.list': {
		/** The numbers of results to return */
		limit?: number;
		/** The number of results to skip */
		skip?: number;
		/** The date and time from which to filter disputes, based on the dispute's `last_update` field */
		from?: string;
		/** The date and time until which to filter disputes, based on the dispute's `last_update` field */
		to?: string;
		/** The unique identifier of the dispute */
		id?: string;
		/** One or more comma-separated client entities. This works like a logical *OR* operator */
		entity_ids?: string;
		/** One or more comma-separated sub-entities. This works like a logical *OR* operator */
		sub_entity_ids?: string;
		/** One or more comma-separated processing channels. This works like a logical *OR* operator. */
		processing_channel_ids?: string;
		/** One or more comma-separated segments. This works like a logical *OR* operator. */
		segment_ids?: string;
		/** One or more comma-separated statuses. This works like a logical *OR* operator */
		statuses?: string;
		/** The unique identifier of the payment */
		payment_id?: string;
		/** An optional reference (such as an order ID) that you can use later to identify the payment. Previously known as `TrackId` */
		payment_reference?: string;
		/** The acquirer reference number (ARN) that you can use to query the issuing bank */
		payment_arn?: string;
		/** The merchant category code (MCC) of the payment (ISO 18245) */
		payment_mcc?: string;
		/** If `true`, only returns disputes of the specific channel that the secret key is associated with. Otherwise, returns all disputes for that business */
		this_channel_only?: boolean;
	};
	'disputes.get': {
		/** The dispute identifier */
		dispute_id: string;
	};
	'disputes.accept': {
		/** The dispute identifier */
		dispute_id: string;
	};
	'disputes.provideEvidence': {
		/** The dispute identifier. */
		dispute_id: string;
		/** A file containing proof of delivery of goods or services. */
		proof_of_delivery_or_service_file?: string;
		/** A brief description of the file provided in `proof_of_delivery_or_service_file`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		proof_of_delivery_or_service_text?: string;
		/** A file showing the delivery date of the provided service or merchandise. */
		proof_of_delivery_or_service_date_file?: string;
		/** A brief description of the file provided in `proof_of_delivery_or_service_date_file`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		proof_of_delivery_or_service_date_text?: string;
		/** A file containing an invoice or receipt. */
		invoice_or_receipt_file?: string;
		/** A brief description of the file provided in `invoice_or_receipt_file`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		invoice_or_receipt_text?: string;
		/** A file containing invoice showing two distinct transactions. */
		invoice_showing_distinct_transactions_file?: string;
		/** A brief description of the file provided in `invoice_showing_distinct_transactions_file`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		invoice_showing_distinct_transactions_text?: string;
		/** A file containing customer communication. */
		customer_communication_file?: string;
		/** A brief description of the file provided in `customer_communication_file`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		customer_communication_text?: string;
		/** A file containing refund/cancellation policy */
		refund_or_cancellation_policy_file?: string;
		/** A brief description of the file provided in `refund_or_cancellation_policy_file`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		refund_or_cancellation_policy_text?: string;
		/** A file containing the recurring transaction agreement */
		recurring_transaction_agreement_file?: string;
		/** A brief description of the file provided in `recurring_transaction_agreement_file`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		recurring_transaction_agreement_text?: string;
		/** A file containing additional supporting documents. */
		additional_evidence_file?: string;
		/** A brief description of the file provided in `additional_evidence_file`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		additional_evidence_text?: string;
		/** The evidence to submit directly to the scheme when you escalate the dispute to arbitration. Evidence you provide with this field is submitted directly to the scheme. */
		arbitration_no_review_files?: Array<string>;
		/** A brief description of the file provided in `arbitration_no_review_files`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		arbitration_no_review_text?: string;
		/** The evidence to submit to the Checkout.com Dispute Resolution team for review. You'll be advised on the likelihood of success if you choose to escalate the dispute to arbitration. */
		arbitration_review_required_files?: Array<string>;
		/** A brief description of the file provided in `arbitration_review_required_files`. Alternatively, you can provide a link to an externally-hosted file containing the description. */
		arbitration_review_required_text?: string;
		/** Used to resolve friendly fraud with merchant historical transactions. */
		compelling_evidence?: CheckoutComCompellingEvidenceInput;
		_links?: {
			/** The evidence retrieval endpoint. */
			self?: {
				href?: CheckoutComJsonValue;
			};
			/** The dispute retrieval endpoint. */
			parent?: {
				href?: CheckoutComJsonValue;
			};
		};
	};
	'disputes.getSubmittedArbitrationEvidence': {
		/** The dispute identifier. */
		dispute_id: string;
	};
	'disputes.getSubmittedEvidence': {
		/** The dispute identifier. */
		dispute_id: string;
	};
	'disputes.getSchemeFiles': {
		/** The dispute identifier */
		dispute_id: string;
	};
	'balances.getTopUpInstructions': {
		/** The ID of the entity that owns the sub-account, or of an entity above it in your hierarchy. A platform can use its own entity ID to reach the sub-accounts of any entity beneath it. */
		entityId: string;
		/** The ID of the sub-account to retrieve top-up instructions for. */
		currencyAccountId: string;
	};
	'subEntities.createFileUpload': {
		/** The ID of the sub-entity */
		entityId: string;
		/** The purpose of the file upload. */
		purpose:
			| 'additional_document'
			| 'articles_of_association'
			| 'bank_verification'
			| 'certified_authorised_signatory'
			| 'company_ownership'
			| 'company_verification'
			| 'financial_verification'
			| 'identity_verification'
			| 'proof_of_legality'
			| 'proof_of_principal_address'
			| 'shareholder_structure'
			| 'tax_verification'
			| 'proof_of_residential_address'
			| 'proof_of_registration';
	};
	'subEntities.getFile': {
		/** The ID of the sub-entity */
		entityId: string;
		/** The ID of the file. The value is always prefixed with `file_`. */
		fileId: string;
	};
	'files.get': {
		/** The file identifier. It is always prefixed by `file_`. */
		file_id: string;
	};
	'financialActions.list': {
		/** The ID of the payment you want to retrieve financial actions for. Required if `action_id` is not used. */
		payment_id?: string;
		/** The ID of the action you want to retrieve financial actions for. Required if `payment_id` is not used. */
		action_id?: string;
		/** The number of results to retrieve per page. For example, if the total result count is 50, and you use `limit=10`, you will need to iterate over 5 pages containing 10 results each to retrieve all of the reports that match your query. */
		limit?: number;
		/** A token used for pagination when a response contains results across multiple pages. */
		pagination_token?: string;
	};
	'workflows.list': Record<string, never>;
	'workflows.create': {
		/** A name you can use to describe your workflow */
		name?: string;
		/** Indicates whether the workflow is currently active */
		active?: boolean;
		/** Only one condition of the same type is permitted */
		conditions?: Array<CheckoutComWorkflowConditionInput>;
		/** One or more workflow actions */
		actions?: Array<CheckoutComWorkflowActionInput>;
	};
	'workflows.get': {
		/** The workflow identifier */
		workflowId: string;
	};
	'workflows.update': {
		/** The workflow identifier */
		workflowId: string;
		/** A name to describe the workflow */
		name?: string;
		/** Indicates whether the workflow is currently active */
		active?: boolean;
		/** One or more workflow conditions */
		conditions?: Array<CheckoutComWorkflowConditionInput>;
		/** One or more workflow actions */
		actions?: Array<CheckoutComPatchWorkflowActionInput>;
	};
	'workflows.delete': {
		/** The workflow identifier */
		workflowId: string;
	};
	'workflows.addAction': {
		/** The workflow identifier */
		workflowId: string;
		action: CheckoutComAddUpdateWorkflowActionRequestInput;
	};
	'workflows.updateAction': {
		/** The workflow identifier */
		workflowId: string;
		/** The workflow action identifier */
		workflowActionId: string;
		action: CheckoutComAddUpdateWorkflowActionRequestInput;
	};
	'workflows.removeAction': {
		/** The workflow identifier */
		workflowId: string;
		/** The workflow action identifier */
		workflowActionId: string;
	};
	'workflows.addCondition': {
		/** The workflow identifier */
		workflowId: string;
		condition: CheckoutComAddUpdateWorkflowConditionRequestInput;
	};
	'workflows.updateCondition': {
		/** The workflow identifier */
		workflowId: string;
		/** The workflow condition identifier */
		workflowConditionId: string;
		condition: CheckoutComAddUpdateWorkflowConditionRequestInput;
	};
	'workflows.removeCondition': {
		/** The workflow identifier */
		workflowId: string;
		/** The workflow condition identifier */
		workflowConditionId: string;
	};
	'workflows.listEventTypes': Record<string, never>;
	'workflowEvents.get': {
		/** The event identifier */
		eventId: string;
	};
	'workflowEvents.listActionInvocations': {
		/** The event identifier */
		eventId: string;
		/** The workflow action identifier */
		workflowActionId: string;
	};
	'workflowEvents.reflowEvent': {
		/** The unique identifier for the event to be reflowed. */
		eventId: string;
	};
	'workflowEvents.reflowEventForWorkflow': {
		/** The unique identifier for the event to be reflowed. */
		eventId: string;
		/** The identifier of the workflow whose actions you want to trigger. */
		workflowId: string;
	};
	'workflowEvents.reflow': {
		reflow:
			| CheckoutComReflowEventsByEventAndWorkflowIdsInput
			| CheckoutComReflowEventsBySubjectAndWorkflowIdsInput;
	};
	'workflowEvents.listForSubject': {
		/** The event identifier */
		subjectId: string;
	};
	'workflowEvents.reflowSubject': {
		/** The subject identifier (for example, a payment ID or a dispute ID). The events associated with these subjects will be reflowed. */
		subjectId: string;
	};
	'workflowEvents.reflowSubjectForWorkflow': {
		/** The subject identifier (for example, a payment ID or a dispute ID). The events associated with these subjects will be reflowed. */
		subjectId: string;
		/** The identifier of the workflow whose actions you want to trigger. */
		workflowId: string;
	};
	'forward.send': {
		/** A value you choose to identify the payment attempt. Required on every use of a reusable token, which is a token created with `max_usage_attempts` set to `2` or more. This also applies to reusable CVV and PIN tokens sent in `cvv_token` or `pin_token` when you forward a stored payment instrument.… */
		session_id?: string;
		source: CheckoutComForwardRequestSourceInput;
		/** The unique reference for the forward request. */
		reference?: string;
		/** The processing channel ID to associate the billing for the forward request with. */
		processing_channel_id?: string;
		network_token?: CheckoutComForwardRequestNetworkTokenInput;
		/** The parameters of the forward request. */
		destination_request: CheckoutComForwardDestinationRequestInput;
	};
	'forward.get': {
		/** The unique identifier of the forward request. */
		id: string;
	};
	'hostedPayments.create': {
		/** The payment amount. The exact format depends on the currency */
		amount?: number;
		/** The three-letter ISO currency code of the payment */
		currency: string;
		/** This must be specified for card payments where the cardholder is not present (i.e., recurring or mail order / telephone order) */
		payment_type?: 'Regular' | 'Recurring';
		/** The authorization type. */
		authorization_type?: 'Final' | 'Estimated';
		payment_plan?: CheckoutComPaymentSessionPaymentPlanRecurringInput;
		/** The Customers IP address. Only IPv4 and IPv6 addresses are accepted. */
		payment_ip?: CheckoutComIPAddressInput;
		/** An optional description that is displayed on the customer's statement identifying a purchase */
		billing_descriptor?: {
			/** A dynamic description of the change */
			name: string;
			/** The city from which the charge originated */
			city: string;
			/** The reference shown on the statement. Required for payouts to bank accounts. */
			reference?: string;
		};
		reference?: CheckoutComPaymentInterfacesReferenceInput;
		/** A description of the payment */
		description?: string;
		/** The merchant name to display to customers on the checkout page. */
		display_name?: string;
		/** The processing channel to be used for the payment */
		processing_channel_id?: string;
		amount_allocations?: CheckoutComAmountAllocationsInput;
		/** The customer's details */
		customer?: {
			/** The customer's email address. */
			email?: string;
			/** The customer's name. This will only set the name for new customers. */
			name?: string;
			/** The customer's phone number. */
			phone?: CheckoutComPaymentInterfacesPhoneNumberInput;
			summary?: CheckoutComPaymentInterfacesCustomerSummaryInput;
		};
		/** The address any products are being sent to. */
		shipping?: {
			/** The customer's address to ship to. */
			address: CheckoutComAddressInput;
			/** The customer's phone number */
			phone?: CheckoutComPhoneNumberInput;
		};
		/** The billing details */
		billing: {
			/** The billing address */
			address: CheckoutComAddressInput;
			/** The customer's phone number. This will override the phone number specified during tokenization */
			phone?: CheckoutComPhoneNumberInput;
		};
		recipient?: CheckoutComPaymentInterfacesRecipientInput;
		processing?: CheckoutComPaymentInterfacesProcessingInput;
		/** Specifies which payment method options to present to the customer. The values in this field override any equivalent values in `disabled_payment_methods`. Some payment methods have additional field requirements. See the documentation for more information. */
		allow_payment_methods?: CheckoutComPaymentInterfacesPaymentMethodEnumInput;
		/** Specifies which payment method options to not present to the customer. If you specify the same payment method in this field and in `allow_payment_methods`, the `disabled_payment_methods` value will be overridden. Any payment method options not explicitly specified in this field will be presented… */
		disabled_payment_methods?: CheckoutComPaymentInterfacesPaymentMethodsInput;
		products?: CheckoutComPaymentInterfacesProductsInput;
		/** Configures the risk assessment performed during payment processing. */
		risk?: {
			/** Specifies whether to perform a risk assessment. */
			enabled: boolean;
		};
		/** Configures the parameters for customer retries. A customer retry is a payment attempt performed by the customer on the checkout page. This differs from [authorization request retries](https://api-reference.checkout.com/#operation/requestAPaymentOrPayout!path=0/retry&t=request) performed in the… */
		customer_retry?: {
			/** The maximum number of customer retry attempts, excluding the initial payment attempt. */
			max_attempts?: number;
		};
		/** The sender of the payment. */
		sender?: CheckoutComPaymentInterfacesSenderInput;
		/** For redirect payment methods, this overrides the default success redirect URL configured on your account */
		success_url: string;
		/** The URL to which the customer should be directed if they cancel the payment */
		cancel_url: string;
		/** For redirect payment methods, this overrides the default failure redirect URL configured on your account */
		failure_url: string;
		/** Allows you to store additional information about the transaction. This object only allows one level of depth, so cannot accept non-primitive data types such as objects or arrays. */
		metadata?: Record<string, CheckoutComJsonValue>;
		/** Creates a translated version of the page in the specified language */
		locale?:
			| 'ar'
			| 'da-DK'
			| 'de-DE'
			| 'el'
			| 'en-GB'
			| 'es-ES'
			| 'fi-FI'
			| 'fil-PH'
			| 'fr-FR'
			| 'hi-IN'
			| 'id-ID'
			| 'it-IT'
			| 'ja-JP'
			| 'ms-MY'
			| 'nb-NO'
			| 'nl-NL'
			| 'pt-PT'
			| 'sv-SE'
			| 'th-TH'
			| 'vi-VN'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW';
		/** Information required for 3D Secure payments */
		'3ds'?: {
			/** Whether to process this payment as a 3D Secure payment */
			enabled?: boolean;
			/** Applies only when `3ds.enabled` is set to `true`. Set to `true` to attempt the payment without 3DS when the issuer, card, or network doesn’t support 3DS. */
			attempt_n3d?: boolean;
			/** Indicates the preference for whether or not a 3DS challenge should be performed. The customer’s bank has the final say on whether or not the customer receives the challenge. */
			challenge_indicator?:
				| 'no_preference'
				| 'no_challenge_requested'
				| 'challenge_requested'
				| 'challenge_requested_mandate';
			/** Whether to process this payment as 3D Secure if the authorization was soft declined because 3DS authentication is required. */
			allow_upgrade?: boolean;
			/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide. */
			exemption?:
				| 'low_value'
				| 'secure_corporate_payment'
				| 'trusted_listing'
				| 'transaction_risk_assessment'
				| '3ds_outage'
				| 'sca_delegation'
				| 'out_of_sca_scope'
				| 'other'
				| 'low_risk_program'
				| 'recurring_operation';
		};
		/** Whether to capture the payment (if applicable). */
		capture?: boolean;
		/** A timestamp (ISO 8601 code) that determines when the payment should be captured. Providing this field will automatically set `capture` to true. */
		capture_on?: CheckoutComTimestampInput;
		/** Details about the payment instruction. */
		instruction?: {
			purpose?: CheckoutComPurposeInput;
		};
		/** Configuration options for specific payment methods. */
		payment_method_configuration?: {
			/** Configuration options specific to Apple Pay payments. */
			applepay?: {
				/** The account holder's details. */
				account_holder?: {
					type: string;
				};
				store_payment_details?: CheckoutComPaymentInterfacesStorePaymentDetailsInput;
			};
			/** Configuration options specific to card payments. */
			card?: {
				/** Specifies whether you intend to store the cardholder's payment details. If you set this field to `enabled` or `collect_consent`, you must: Have obtained consent from the cardholder to store their payment details. Provide `customer.id` or `customer.email` in the request. You do not need to… */
				store_payment_details?: 'disabled' | 'enabled' | 'collect_consent';
				/** The account holder's details. */
				account_holder?: {
					type: string;
				};
			};
			/** Configuration options specific to Google Pay payments. */
			googlepay?: {
				/** The account holder's details. */
				account_holder?: {
					type: string;
				};
				store_payment_details?: CheckoutComPaymentInterfacesStorePaymentDetailsInput;
			};
			/** Configuration options specific to stored card payments. */
			stored_card?: {
				/** The unique identifier for an existing [customer](https://api-reference.checkout.com/#tag/Customers). Enables the stored card payment method if the associated customer has one or more payment instruments stored. This value takes precedence over… */
				customer_id?: string;
				/** The unique identifiers for card Instruments. Enables stored card payment method if any one of them exists. The first valid payment instrument in the list will be presented to the customer as the default option. Alternatively, you can explicitly specify a default payment instrument by providing… */
				instrument_ids?: Array<string>;
				/** The unique identifier for the payment instrument to present to the customer as the default option. */
				default_instrument_id?: string;
			};
		};
	};
	'hostedPayments.get': {
		id: CheckoutComHostedPaymentIdInput;
	};
	'instruments.create': {
		instrument: CheckoutComStoreInstrumentRequestInput;
	};
	'instruments.get': {
		/** The instrument ID */
		id: string;
	};
	'instruments.update': {
		/** The instrument ID */
		id: string;
		changes: CheckoutComUpdateInstrumentRequestInput;
	};
	'instruments.delete': {
		/** The ID of the payment instrument to be deleted */
		id: string;
	};
	'cardMetadata.get': {
		source?: CheckoutComCardMetadataRequestSourceInput;
		/** The format to provide the output in. A `basic` response will only include standard metadata, while a `card_payouts` formatted response will also include fields specific to card payouts. */
		format?: 'basic' | 'card_payouts';
		/** A reference you can later use to identify this Payment Context. For example, an order number. */
		reference?: string;
	};
	'paymentContexts.create': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		source: CheckoutComPaymentContextSourceInput;
		/** The Payment Context Payment amount. The amount must be provided in the minor currency unit. */
		amount: number;
		/** The three-letter ISO currency code. */
		currency: string;
		/** "Recurring" must be specified if the payment is paid in multiple installments. */
		payment_type?: 'Regular' | 'Recurring';
		/** Whether to capture the later payment (if applicable). */
		capture?: boolean;
		customer?: CheckoutComPaymentContextDetailsCustomerInput;
		shipping?: CheckoutComShippingInput;
		/** Use the processing object to influence or override the data during the payment processing. */
		processing?: CheckoutComPaymentContextProcessingInput;
		/** The processing channel to be used for the payment. */
		processing_channel_id?: string;
		/** A reference you can later use to identify this Payment Context, such as an order number. Can only be alphanumeric and must be unique for Benefit. For Amex, the string limit is 30 characters. */
		reference?: string;
		/** A description of the Payment Context. */
		description?: string;
		/** For redirect payment methods, this overrides the default success redirect URL configured on your account. */
		success_url?: string;
		/** For redirect payment methods, this overrides the default failure redirect URL configured on your account. */
		failure_url?: string;
		items?: CheckoutComPaymentContextItemsInput;
		/** A set of key-value pairs store additional information about a transaction. You can send custom fields and up to five user-defined fields, which can be used for reporting purposes. You can supply fields of type `string`; `number`; `boolean`. Arrays and objects are not supported. You can provide… */
		metadata?: Record<string, CheckoutComJsonValue>;
	};
	'paymentContexts.get': {
		id: CheckoutComPaymentContextIdInput;
	};
	'paymentLinks.create': {
		/** The payment amount. The exact format depends on the currency. */
		amount: number;
		/** The three-letter ISO currency code of the payment. The `currency` and `billing.address.country` fields determine which payment methods are shown on the payment page. */
		currency: string;
		/** This must be specified for card payments where the cardholder is not present (i.e., recurring or mail order / telephone order) */
		payment_type?: 'Regular' | 'Recurring';
		/** The authorization type. */
		authorization_type?: 'Final' | 'Estimated';
		payment_plan?: CheckoutComPaymentSessionPaymentPlanRecurringInput;
		/** The Customers IP address. Only IPv4 and IPv6 addresses are accepted. */
		payment_ip?: CheckoutComIPAddressInput;
		/** An optional description that is displayed on the customer's statement identifying a purchase */
		billing_descriptor?: {
			/** A dynamic description of the change */
			name: string;
			/** The city from which the charge originated */
			city: string;
			/** The reference shown on the statement. Required for payouts to bank accounts. */
			reference?: string;
		};
		reference?: CheckoutComPaymentInterfacesReferenceInput;
		/** A description of the payment. */
		description?: string;
		/** The merchant name to display to customers on the checkout page. */
		display_name?: string;
		/** The processing channel to use for the payment. This field is required if you have more than one processing channel associated with your API key. */
		processing_channel_id?: string;
		amount_allocations?: CheckoutComAmountAllocationsInput;
		/** The time for which the link remains valid, in seconds. */
		expires_in?: number;
		/** The customer's details */
		customer?: {
			/** The customer's email address. */
			email?: string;
			/** The customer's name. This will only set the name for new customers. */
			name?: string;
			/** The customer's phone number. */
			phone?: CheckoutComPaymentInterfacesPhoneNumberInput;
			summary?: CheckoutComPaymentInterfacesCustomerSummaryInput;
		};
		/** The address any products are being sent to. */
		shipping?: {
			/** The customer's address to ship to. */
			address: CheckoutComAddressInput;
			/** The customer's phone number */
			phone?: CheckoutComPhoneNumberInput;
		};
		/** The billing details. */
		billing: {
			/** The billing address. */
			address: CheckoutComAddressInput;
			/** The customer's phone number */
			phone?: CheckoutComPhoneNumberInput;
		};
		recipient?: CheckoutComPaymentInterfacesRecipientInput;
		processing?: CheckoutComPaymentInterfacesProcessingInput;
		/** Specifies which payment method options to present to the customer. The values in this field override any equivalent values in `disabled_payment_methods`. Some payment methods have additional field requirements. See the documentation for more information. */
		allow_payment_methods?: CheckoutComPaymentInterfacesPaymentMethodsInput;
		/** Specifies which payment method options to not present to the customer. If you specify the same payment method in this field and in `allow_payment_methods`, the `disabled_payment_methods` value will be overridden. Any payment method options not explicitly specified in this field will be presented… */
		disabled_payment_methods?: CheckoutComPaymentInterfacesPaymentMethodsInput;
		products?: CheckoutComPaymentInterfacesProductsInput;
		/** Allows you to store additional information about the transaction. This object only allows one level of depth, so cannot accept non-primitive data types such as objects or arrays. */
		metadata?: Record<string, CheckoutComJsonValue>;
		/** Information required for 3D Secure payments. */
		'3ds'?: {
			/** Whether to process this payment as a 3D Secure payment. */
			enabled?: boolean;
			/** Applies only when `3ds.enabled` is set to `true`. Set to `true` to attempt the payment without 3DS when the issuer, card, or network doesn’t support 3DS. */
			attempt_n3d?: boolean;
			/** Indicates the preference for whether or not a 3DS challenge should be performed. The customer’s bank has the final say on whether or not the customer receives the challenge. */
			challenge_indicator?:
				| 'no_preference'
				| 'no_challenge_requested'
				| 'challenge_requested'
				| 'challenge_requested_mandate';
			/** Whether to process this payment as 3D Secure if the authorization was soft declined because 3DS authentication is required. */
			allow_upgrade?: boolean;
			/** Specifies an exemption reason so that the payment is not processed using 3D Secure authentication. Learn more about exemptions in our SCA compliance guide. */
			exemption?:
				| 'low_value'
				| 'secure_corporate_payment'
				| 'trusted_listing'
				| 'transaction_risk_assessment'
				| '3ds_outage'
				| 'sca_delegation'
				| 'out_of_sca_scope'
				| 'other'
				| 'low_risk_program'
				| 'recurring_operation';
		};
		/** Configures the risk assessment performed during payment processing. */
		risk?: {
			/** Specifies whether to perform a risk assessment. */
			enabled: boolean;
		};
		/** Configures the parameters for customer retries. A customer retry is a payment attempt performed by the customer on the checkout page. This differs from [authorization request retries](https://api-reference.checkout.com/#operation/requestAPaymentOrPayout!path=0/retry&t=request) performed in the… */
		customer_retry?: {
			/** The maximum number of customer retry attempts, excluding the initial payment attempt. */
			max_attempts?: number;
		};
		/** The sender of the payment. */
		sender?: CheckoutComPaymentInterfacesSenderInput;
		/** If provided, the success page will include a button that redirects your customer to the provided URL. */
		return_url?: string;
		/** Creates a translated version of the page in the specified language */
		locale?:
			| 'ar'
			| 'da-DK'
			| 'de-DE'
			| 'el'
			| 'en-GB'
			| 'es-ES'
			| 'fi-FI'
			| 'fil-PH'
			| 'fr-FR'
			| 'hi-IN'
			| 'id-ID'
			| 'it-IT'
			| 'ja-JP'
			| 'ms-MY'
			| 'nb-NO'
			| 'nl-NL'
			| 'pt-PT'
			| 'sv-SE'
			| 'th-TH'
			| 'vi-VN'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW';
		/** Whether to capture the payment (if applicable). */
		capture?: boolean;
		/** A timestamp (ISO 8601 code) that determines when the payment should be captured. Providing this field will automatically set `capture` to true. */
		capture_on?: CheckoutComTimestampInput;
		/** Details about the payment instruction. */
		instruction?: {
			purpose?: CheckoutComPurposeInput;
		};
		/** Configuration options for specific payment methods. */
		payment_method_configuration?: {
			/** Configuration options specific to Apple Pay payments. */
			applepay?: {
				/** The account holder's details. */
				account_holder?: {
					type: string;
				};
				store_payment_details?: CheckoutComPaymentInterfacesStorePaymentDetailsInput;
			};
			/** Configuration options specific to card payments. */
			card?: {
				/** Specifies whether you intend to store the cardholder's payment details. If you set this field to `enabled` or `collect_consent`, you must: Have obtained consent from the cardholder to store their payment details. Provide `customer.id` or `customer.email` in the request. You do not need to… */
				store_payment_details?: 'disabled' | 'enabled' | 'collect_consent';
				/** The account holder's details. */
				account_holder?: Record<string, CheckoutComJsonValue>;
			};
			/** Configuration options specific to Google Pay payments. */
			googlepay?: {
				/** The account holder's details. */
				account_holder?: Record<string, CheckoutComJsonValue>;
				store_payment_details?: CheckoutComPaymentInterfacesStorePaymentDetailsInput;
			};
		};
	};
	'paymentLinks.get': {
		id: CheckoutComPaymentLinkIdInput;
	};
	'paymentMethods.list': {
		/** The processing channel to be used for payment methods retrieval. */
		processing_channel_id: string;
	};
	'paymentSessions.create': {
		amount: CheckoutComPaymentSessionsAmountInput;
		currency: CheckoutComPaymentSessionCurrencyInput;
		payment_type?: CheckoutComPaymentSessionPaymentTypeInput;
		/** The authorization type. */
		authorization_type?: 'Final' | 'Estimated';
		billing: CheckoutComPaymentSessionBillingInput;
		billing_descriptor?: CheckoutComPaymentSessionsBillingDescriptorInput;
		reference?: CheckoutComPaymentInterfacesReferenceInput;
		/** A description for the payment. */
		description?: string;
		customer?: CheckoutComPaymentSessionCustomerInput;
		shipping?: CheckoutComPaymentSessionShippingInput;
		recipient?: CheckoutComPaymentInterfacesRecipientInput;
		processing?: CheckoutComPaymentInterfacesProcessingInput;
		/** Details about the payment instruction. */
		instruction?: {
			purpose?: CheckoutComPurposeInput;
		};
		processing_channel_id?: CheckoutComPaymentSessionProcessingChannelIdInput;
		items?: CheckoutComPaymentSessionsItemsInput;
		/** The sub-entities that the payment is being processed on behalf of. */
		amount_allocations?: Array<{
			/** The sub-entity's ID. */
			id: string;
			/** The split amount, in minor currency units. The sum of all split amounts must be equal to the payment amount. The split amount will be credited to your sub-entity's currency account. */
			amount: number;
			/** A reference you can use to identify the split. For example, an order number. */
			reference?: string;
			/** The commission you'd like to collect from the split, calculated using the formula: `commission = (amount * commission.percentage) + commission.amount`. The commission cannot exceed the split amount. Commission will be credited to your currency account. */
			commission?: {
				/** An optional commission to collect, as a fixed amount in minor currency units. */
				amount?: number;
				/** An optional commission to collect, as a percentage value with up to eight decimal places. */
				percentage?: number;
			};
		}>;
		/** Configures the risk assessment performed during payment processing. */
		risk?: {
			/** Specifies whether to perform a risk assessment. */
			enabled: boolean;
		};
		/** The merchant's display name. */
		display_name?: string;
		success_url: CheckoutComPaymentSessionsSuccessUrlInput;
		failure_url: CheckoutComPaymentSessionsFailureUrlInput;
		metadata?: CheckoutComPaymentSessionMetadataInput;
		/** Creates a translated version of the page in the specified language. */
		locale?:
			| 'ar'
			| 'da-DK'
			| 'de-DE'
			| 'el'
			| 'en-GB'
			| 'es-ES'
			| 'fi-FI'
			| 'fil-PH'
			| 'fr-FR'
			| 'hi-IN'
			| 'id-ID'
			| 'it-IT'
			| 'ja-JP'
			| 'ko-KR'
			| 'ms-MY'
			| 'nb-NO'
			| 'nl-NL'
			| 'pt-PT'
			| 'sv-SE'
			| 'th-TH'
			| 'vi-VN'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW';
		'3ds'?: CheckoutComPaymentSessions3DSInput;
		/** The sender of the payment. */
		sender?: CheckoutComPaymentInterfacesSenderInput;
		capture?: CheckoutComPaymentSessionCaptureFlagInput;
		capture_on?: CheckoutComPaymentSessionCaptureOnInput;
		payment_plan?: CheckoutComPaymentSessionPaymentPlanRecurringInput;
		/** A timestamp specifying when the `PaymentSession` should expire, as an ISO 8601 code. If no value is provided, expiry is set to 24 hours after the `PaymentSession` is created. You cannot set the session expiry to more than 60 days after the `PaymentSession` is created. */
		expires_on?: string;
		/** Specifies which payment method options to present to the customer. The values in this field override any equivalent values in `disabled_payment_methods`. */
		enabled_payment_methods?: CheckoutComPaymentInterfacesPaymentMethodsInput;
		/** Specifies which payment method options to not present to the customer. If you specify the same payment method in this field and in `enabled_payment_methods`, the `disabled_payment_methods` value will be overridden. Any payment method options not explicitly specified in this field will be… */
		disabled_payment_methods?: CheckoutComPaymentInterfacesPaymentMethodsInput;
		payment_method_configuration?: CheckoutComPaymentSessionsPaymentMethodConfigurationBaseInput & {
			applepay?: {
				/** The account holder's details. */
				account_holder?: Record<string, CheckoutComJsonValue>;
				/** The [type](https://developer.apple.com/documentation/applepayontheweb/applepaylineitemtype) of the Apple Pay payment [total line item](https://developer.apple.com/documentation/applepayontheweb/applepaypaymentrequest/total). */
				total_type?: 'pending' | 'final';
			};
			card?: {
				/** The account holder's details. */
				account_holder?: Record<string, CheckoutComJsonValue>;
			};
			googlepay?: {
				/** The account holder's details. */
				account_holder?: Record<string, CheckoutComJsonValue>;
				/** The status of the Google Pay payment [total price](https://developers.google.com/pay/api/web/reference/request-objects#TransactionInfo). */
				total_price_status?: 'estimated' | 'final';
			};
			/** Configuration options specific to stored card payments. */
			stored_card?: {
				/** The unique identifier for an existing [customer](https://api-reference.checkout.com/#tag/Customers). Enables the stored card payment method if the customer has one or more payment instruments stored. This value takes precedence over `payment_method_configuration.stored_card.instrument_ids` when… */
				customer_id?: string;
				/** The unique identifiers for card instruments. Enables stored card payment method if any exists. The first valid payment instrument in the list is shown to the customer as the default option. Alternatively, you can specify a default payment instrument by providing its ID in the… */
				instrument_ids?: Array<string>;
				/** The unique identifier for the payment instrument to present to the customer as the default option. */
				default_instrument_id?: string;
			};
		};
		/** Configuration for asynchronous retries. */
		customer_retry?: {
			/** The maximum number of authorization retry attempts, excluding the initial authorization. */
			max_attempts: number;
		};
		/** The Customers IP address. Only IPv4 and IPv6 addresses are accepted. */
		ip_address?: CheckoutComIPAddressInput;
	};
	'paymentSessions.submit': {
		/** The Payment Sessions unique identifier */
		id: CheckoutComPaymentSessionIdInput;
		session_data: CheckoutComPaymentSessionsSessionDataInput;
		amount?: CheckoutComPaymentSessionsAmountInput;
		currency?: CheckoutComPaymentSessionCurrencyInput;
		billing?: CheckoutComPaymentSessionBillingInput;
		success_url?: CheckoutComPaymentSessionsSuccessUrlInput;
		failure_url?: CheckoutComPaymentSessionsFailureUrlInput;
		payment_type?: CheckoutComPaymentSessionPaymentTypeInput;
		billing_descriptor?: CheckoutComPaymentSessionsBillingDescriptorInput;
		reference?: CheckoutComPaymentInterfacesReferenceInput;
		/** The customer's details. */
		customer?: CheckoutComPaymentSessionCustomerInput;
		shipping?: CheckoutComPaymentSessionShippingInput;
		items?: CheckoutComPaymentSessionsItemsInput;
		/** The sub-entities that the payment is being processed on behalf of. */
		amount_allocations?: Array<{
			/** The sub-entity's ID. */
			id: string;
			/** The split amount, in minor currency units. The sum of all split amounts must be equal to the payment amount. The split amount will be credited to your sub-entity's currency account. */
			amount: number;
			/** A reference you can use to identify the split. For example, an order number. */
			reference?: string;
			/** The commission you'd like to collect from the split, calculated using the formula: `commission = (amount * commission.percentage) + commission.amount`. The commission cannot exceed the split amount. Commission will be credited to your currency account. */
			commission?: {
				/** An optional commission to collect, as a fixed amount in minor currency units. */
				amount?: number;
				/** An optional commission to collect, as a percentage value with up to eight decimal places. */
				percentage?: number;
			};
		}>;
		'3ds'?: CheckoutComPaymentSessions3DSInput;
		/** The Customer's IP address. Only IPv4 and IPv6 addresses are accepted. */
		ip_address?: CheckoutComIPAddressInput;
		payment_method_configuration?: CheckoutComPaymentSessionsPaymentMethodConfigurationBaseInput;
		recipient?: CheckoutComPaymentInterfacesRecipientInput;
		/** Details about the payment instruction. */
		instruction?: {
			purpose?: CheckoutComPurposeInput;
		};
		processing_channel_id?: CheckoutComPaymentSessionProcessingChannelIdInput;
		metadata?: CheckoutComPaymentSessionMetadataInput;
		/** The sender of the payment. */
		sender?: CheckoutComPaymentInterfacesSenderInput;
		capture?: CheckoutComPaymentSessionCaptureFlagInput;
		capture_on?: CheckoutComPaymentSessionCaptureOnInput;
		/** Use the processing object to influence or override the data sent during card processing */
		processing?: CheckoutComPaymentInterfacesProcessingBaseInput;
	};
	'paymentSessions.createWithPayment': {
		session_data: CheckoutComPaymentSessionsSessionDataInput;
		amount: CheckoutComPaymentSessionsAmountInput;
		currency: CheckoutComPaymentSessionCurrencyInput;
		payment_type?: CheckoutComPaymentSessionPaymentTypeInput;
		/** The authorization type. */
		authorization_type?: 'Final' | 'Estimated';
		billing: CheckoutComPaymentSessionBillingInput;
		billing_descriptor?: CheckoutComPaymentSessionsBillingDescriptorInput;
		reference?: CheckoutComPaymentInterfacesReferenceInput;
		/** A description for the payment. */
		description?: string;
		customer?: CheckoutComPaymentSessionCustomerInput;
		shipping?: CheckoutComPaymentSessionShippingInput;
		recipient?: CheckoutComPaymentInterfacesRecipientInput;
		processing?: CheckoutComPaymentInterfacesProcessingInput;
		/** Details about the payment instruction. */
		instruction?: {
			purpose?: CheckoutComPurposeInput;
		};
		processing_channel_id?: CheckoutComPaymentSessionProcessingChannelIdInput;
		items?: CheckoutComPaymentSessionsItemsInput;
		/** The sub-entities that the payment is being processed on behalf of. */
		amount_allocations?: Array<{
			/** The sub-entity's ID. */
			id: string;
			/** The split amount, in minor currency units. The sum of all split amounts must be equal to the payment amount. The split amount will be credited to your sub-entity's currency account. */
			amount: number;
			/** A reference you can use to identify the split. For example, an order number. */
			reference?: string;
			/** The commission you'd like to collect from the split, calculated using the formula: `commission = (amount * commission.percentage) + commission.amount`. The commission cannot exceed the split amount. Commission will be credited to your currency account. */
			commission?: {
				/** An optional commission to collect, as a fixed amount in minor currency units. */
				amount?: number;
				/** An optional commission to collect, as a percentage value with up to eight decimal places. */
				percentage?: number;
			};
		}>;
		/** Configures the risk assessment performed during payment processing. */
		risk?: {
			/** Specifies whether to perform a risk assessment. */
			enabled: boolean;
		};
		/** The merchant's display name. */
		display_name?: string;
		success_url: CheckoutComPaymentSessionsSuccessUrlInput;
		failure_url: CheckoutComPaymentSessionsFailureUrlInput;
		metadata?: CheckoutComPaymentSessionMetadataInput;
		/** Creates a translated version of the page in the specified language. */
		locale?:
			| 'ar'
			| 'da-DK'
			| 'de-DE'
			| 'el'
			| 'en-GB'
			| 'es-ES'
			| 'fi-FI'
			| 'fil-PH'
			| 'fr-FR'
			| 'hi-IN'
			| 'id-ID'
			| 'it-IT'
			| 'ja-JP'
			| 'ko-KR'
			| 'ms-MY'
			| 'nb-NO'
			| 'nl-NL'
			| 'pt-PT'
			| 'sv-SE'
			| 'th-TH'
			| 'vi-VN'
			| 'zh-CN'
			| 'zh-HK'
			| 'zh-TW';
		'3ds'?: CheckoutComPaymentSessions3DSInput;
		/** The sender of the payment. */
		sender?: CheckoutComPaymentInterfacesSenderInput;
		capture?: CheckoutComPaymentSessionCaptureFlagInput;
		capture_on?: CheckoutComPaymentSessionCaptureOnInput;
		payment_plan?: CheckoutComPaymentSessionPaymentPlanRecurringInput;
	};
	'payments.list': {
		/** The numbers of results to retrieve */
		limit?: number;
		/** The number of results to skip */
		skip?: number;
		/** A reference, such as an order ID, that can be used to identify the payment */
		reference: string;
	};
	'payments.request': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		request:
			| CheckoutComPaymentRequestInput
			| CheckoutComPaymentContextPaymentRequestInput
			| CheckoutComCardPayoutRequestInput
			| CheckoutComBankPayoutRequestInput
			| CheckoutComUnreferencedRefundRequestInput;
	};
	'payments.get': {
		/** The payment or payment session identifier */
		id: string;
	};
	'payments.listActions': {
		/** The payment identifier */
		id: string;
	};
	'payments.incrementAuthorization': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		/** The payment identifier */
		id: string;
		/** The amount to increase the authorization by. Omit the amount or provide a value of `0` to extend the authorization validity period */
		amount?: number;
		/** A reference you can later use to identify this authorization request */
		reference?: string;
		/** A set of key-value pairs to attach to the authorization request. You can use this to store additional information in a structured format. The `metadata` object only supports primitive data types. Objects and arrays are not supported. */
		metadata?: Record<string, CheckoutComJsonValue>;
	};
	'payments.cancelScheduledRetry': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		/** The unique payment identifier. */
		id: string;
		/** A reference you can later use to identify this cancellation request. You can use this value to identify the cancellation request later. */
		reference?: string;
	};
	'payments.capture': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		/** The payment identifier */
		id: string;
		/** The amount to capture. If not specified, the full payment amount will be captured. */
		amount?: number;
		/** The type of capture. If set to `Final`, the remaining available-to-capture balance will be voided. */
		capture_type?: 'NonFinal' | 'Final';
		/** A reference you can later use to identify this capture request. For Amex, the string limit is 30 characters. */
		reference?: string;
		customer?: CheckoutComCustomerRequestInput;
		/** A description of the payment. */
		description?: string;
		billing_descriptor?: CheckoutComBillingDescriptorInput;
		/** The shipping details. */
		shipping?: {
			/** The shipping address. */
			address?: CheckoutComAddressInput;
			/** The phone number associated with the shipping address. */
			phone?: CheckoutComPhoneNumberInput;
			/** The postal code or zip code of the location being shipped from. */
			from_address_zip?: string;
			/** The tracking information for the payment capture. */
			tracking_info?: Array<CheckoutComTrackingInfoInput>;
		};
		items?: CheckoutComItemsInput;
		amount_allocations?: CheckoutComAmountAllocationsInput;
		processing?: CheckoutComCaptureRequestProcessingSettingsInput;
		/** A set of key-value pairs to attach to the authorization request. You can use this to store additional information in a structured format. The `metadata` object only supports primitive data types. Objects and arrays are not supported. */
		metadata?: Record<string, CheckoutComJsonValue>;
	};
	'payments.refund': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		/** The payment identifier */
		id: string;
		/** The amount to refund. If not specified, the full payment amount will be refunded. */
		amount?: number;
		/** A reference you can later use to identify this refund request. For Amex, the string limit is 30 characters. For TWINT, the string limit is 50 characters. */
		reference?: string;
		amount_allocations?: CheckoutComAmountAllocationsInput;
		/** The Checkout.com action ID of the capture you want to refund. Only for PayPal and Riverty. */
		capture_action_id?: string;
		items?: CheckoutComItemsInput;
		destination?: CheckoutComRefundBankAccountDestinationInput;
		/** A set of key-value pairs to attach to the authorization request. You can use this to store additional information in a structured format. The `metadata` object only supports primitive data types. Objects and arrays are not supported. */
		metadata?: Record<string, CheckoutComJsonValue>;
	};
	'payments.reverse': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		/** The unique identifier for the payment. */
		id: string;
		/** An internal reference to identify the payment reversal. For American Express payment reversals, there is a 30-character limit. */
		reference?: string;
		/** Stores additional information about the transaction with custom fields. You can only supply primitive data types with one level of depth. Fields of type `object` or `array` are not supported. */
		metadata?: Record<string, CheckoutComJsonValue>;
	};
	'payments.void': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		/** The payment identifier */
		id: string;
		/** The amount to void. If not specified, the full payment amount will be voided. */
		amount?: number;
		/** A reference you can later use to identify this void request. For Amex, the string limit is 30 characters. */
		reference?: string;
		/** A set of key-value pairs to attach to the authorization request. You can use this to store additional information in a structured format. The `metadata` object only supports primitive data types. Objects and arrays are not supported. */
		metadata?: Record<string, CheckoutComJsonValue>;
	};
	'payments.search': {
		/** The query string. For more information on how to build out your query, see the Search and filter payments documentation. */
		query?: string;
		/** The number of results to return per page. */
		limit?: number;
		/** The UTC date and time for the query start in ISO 8601 format. Required if `to` is provided. */
		from?: string;
		/** The UTC date and time for the query end in ISO 8601 format. Required if `from` is provided. */
		to?: string;
	};
	'paymentSetups.create': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		/** The processing channel to use for the payment. */
		processing_channel_id: string;
		/** The payment amount, in the minor currency unit. */
		amount: number;
		/** The currency of the payment, as a three-letter ISO currency code. */
		currency: string;
		presentment_details?: CheckoutComPaymentSetupPresentmentDetailsInput;
		/** The type of payment. You must provide this field for card payments in which the cardholder is not present. For example, if the transaction is a recurring payment, or a mail order/telephone order (MOTO) payment. */
		payment_type?:
			| 'regular'
			| 'recurring'
			| 'moto'
			| 'installment'
			| 'pay_later'
			| 'unscheduled';
		/** A reference you can use to identify the payment. For example, an order number. */
		reference?: string;
		/** A description of the payment. Most payment methods accept up to 100 characters, but check the payment method's documentation for its limits and whether it's required. */
		description?: string;
		/** The payment methods that are enabled on your account and available for use. */
		payment_methods?: {
			/** The payment method that automatically confirms the payment when it is ready. */
			auto_confirm?: string;
			instrument?: CheckoutComPaymentSetupInstrumentInput;
			klarna?: CheckoutComKlarnaInput;
			stcpay?: CheckoutComStcPayInput;
			tabby?: CheckoutComTabbyInput;
			qpay?: CheckoutComQpayInput;
			ideal?: CheckoutComIdealInput;
			bancontact?: CheckoutComBancontactInput;
			blik?: CheckoutComBlikInput;
			alipay_cn?: CheckoutComAlipayCnInput;
			alipay_hk?: CheckoutComAlipayHKInput;
			gcash?: CheckoutComGCashInput;
			tng?: CheckoutComTngInput;
			dana?: CheckoutComDanaInput;
			tamara?: CheckoutComTamaraInput;
			multibanco?: CheckoutComMultibancoInput;
			wechatpay?: CheckoutComWeChatPayInput;
			kakaopay?: CheckoutComKakaoPayInput;
			truemoney?: CheckoutComTrueMoneyInput;
			p24?: CheckoutComP24Input;
			alma?: CheckoutComAlmaInput;
			swish?: CheckoutComSwishInput;
			sequra?: CheckoutComSequraInput;
			ach?: CheckoutComAchInput;
			sepa?: CheckoutComSepaInput;
			bacs?: CheckoutComBacsInput;
			paybybank?: CheckoutComPayByBankInput;
			paypal?: CheckoutComPayPalInput;
			cashapp?: CheckoutComCashAppInput;
			googlepay?: CheckoutComGooglePayInput;
			applepay?: CheckoutComApplePayInput;
			samsungpay?: CheckoutComSamsungPayInput;
			card?: CheckoutComCardInput;
			card_present?: CheckoutComCardPresentInput;
			stablecoin?: CheckoutComStablecoinInput;
		};
		/** Settings for the Payment Setup. */
		settings?: {
			/** The URL to redirect the customer to, if the payment is successful. For payment methods with a redirect, this value overrides the default success redirect URL configured on your account. */
			success_url?: string;
			/** The URL to redirect the customer to, if the payment is unsuccessful. For payment methods with a redirect, this value overrides the default failure redirect URL configured on your account. */
			failure_url?: string;
			/** Indicates whether to capture the payment immediately. */
			capture?: boolean;
			/** The list of payment methods excluded from the Payment Setup. */
			excluded_payment_methods?: Array<string>;
		};
		/** Risk assessment settings for the Payment Setup. */
		risk?: {
			/** Indicates whether a risk assessment should be performed. */
			enabled?: boolean;
		};
		/** The customer's details. */
		customer?: {
			/** The two-letter ISO country code of the customer for this payment. */
			country?: string;
			/** The customer's preferred language, as a lowercase ISO 639-1 code. Payment methods that support it use it to localize their payment pages. Check the payment method's documentation for the values it supports, its default, and whether it's required. */
			language?: string;
			/** The unique identifier of the customer. */
			id?: string;
			/** Details of the customer's email. */
			email?: {
				/** The customer's email address. */
				address?: string;
				/** Specifies whether the customer's email address is verified. */
				verified?: boolean;
			};
			/** The customer's full name. */
			name?: string;
			/** The customer's tax identification number. */
			tax_number?: string;
			phone?: CheckoutComPaymentSetupPhoneInput;
			/** Details of the customer's device. */
			device?: {
				/** The locale of the device. */
				locale?: string;
				/** A unique identifier for the customer's device. */
				fingerprint?: string;
				/** The customer's device IPv4 address, used by some payment methods for risk and eligibility checks. */
				ipv4?: string;
				/** The customer's device IPv6 address, used by some payment methods for risk and eligibility checks. */
				ipv6?: string;
				/** The type of client the customer uses to initiate the payment. */
				client?: 'web' | 'mobile_web' | 'app';
				/** The operating system of the customer's device. */
				os?: 'android' | 'ios';
			};
			merchant_account?: CheckoutComPaymentSetupMerchantAccountInput;
		};
		/** The customer's order details. */
		order?: {
			/** A list of items in the order. */
			items?: Array<CheckoutComOrderItemInput>;
			shipping?: CheckoutComPaymentSetupShippingInput;
			/** The details of the sub-merchants. */
			sub_merchants?: Array<CheckoutComPaymentSetupSubMerchantInput>;
			/** The unique identifier for the invoice. */
			invoice_id?: string;
			/** The total shipping amount for the order. */
			shipping_amount?: number;
			/** The discount amount the merchant applied to the transaction. */
			discount_amount?: number;
			/** The total tax amount for the order. */
			tax_amount?: number;
			/** The total tipping amount for the order. */
			tipping_amount?: number;
			/** The total surcharge amount for the order. */
			surcharge_amount?: number;
			/** The sub-entities that the payment is being processed on behalf of. */
			amount_allocations?: Array<CheckoutComPaymentSetupAmountAllocationInput>;
		};
		billing?: CheckoutComPaymentSetupBillingInput;
		payment_plan?: CheckoutComPaymentSetupPaymentPlanInput;
		/** Industry-specific information. */
		industry?: {
			airline?: Array<CheckoutComPaymentSetupAirlineInput>;
			accommodation?: Array<CheckoutComPaymentSetupAccommodationInput>;
		};
		account_funding_transaction?: CheckoutComPaymentSetupAccountFundingTransactionInput;
		terminal?: CheckoutComPaymentSetupTerminalInput;
		billing_descriptor?: CheckoutComPaymentSetupBillingDescriptorInput;
		/** A set of key/value pairs you can attach to a payment. It can be useful for storing additional information about the payment. */
		metadata?: Record<string, string | number | boolean>;
	};
	'paymentSetups.get': {
		/** The unique identifier of the Payment Setup to retrieve. */
		id: string;
	};
	'paymentSetups.update': {
		/** The unique identifier of the Payment Setup to update. */
		id: string;
		/** The processing channel to use for the payment. */
		processing_channel_id: string;
		/** The payment amount, in the minor currency unit. */
		amount: number;
		/** The currency of the payment, as a three-letter ISO currency code. */
		currency: string;
		presentment_details?: CheckoutComPaymentSetupPresentmentDetailsInput;
		/** The type of payment. You must provide this field for card payments in which the cardholder is not present. For example, if the transaction is a recurring payment, or a mail order/telephone order (MOTO) payment. */
		payment_type?:
			| 'regular'
			| 'recurring'
			| 'moto'
			| 'installment'
			| 'pay_later'
			| 'unscheduled';
		/** A reference you can use to identify the payment. For example, an order number. */
		reference?: string;
		/** A description of the payment. Most payment methods accept up to 100 characters, but check the payment method's documentation for its limits and whether it's required. */
		description?: string;
		/** The payment methods that are enabled on your account and available for use. */
		payment_methods?: {
			/** The payment method that automatically confirms the payment when it is ready. */
			auto_confirm?: string;
			instrument?: CheckoutComPaymentSetupInstrumentInput;
			klarna?: CheckoutComKlarnaInput;
			stcpay?: CheckoutComStcPayInput;
			tabby?: CheckoutComTabbyInput;
			qpay?: CheckoutComQpayInput;
			ideal?: CheckoutComIdealInput;
			bancontact?: CheckoutComBancontactInput;
			blik?: CheckoutComBlikInput;
			alipay_cn?: CheckoutComAlipayCnInput;
			alipay_hk?: CheckoutComAlipayHKInput;
			gcash?: CheckoutComGCashInput;
			tng?: CheckoutComTngInput;
			dana?: CheckoutComDanaInput;
			tamara?: CheckoutComTamaraInput;
			multibanco?: CheckoutComMultibancoInput;
			wechatpay?: CheckoutComWeChatPayInput;
			kakaopay?: CheckoutComKakaoPayInput;
			truemoney?: CheckoutComTrueMoneyInput;
			p24?: CheckoutComP24Input;
			alma?: CheckoutComAlmaInput;
			swish?: CheckoutComSwishInput;
			sequra?: CheckoutComSequraInput;
			ach?: CheckoutComAchInput;
			sepa?: CheckoutComSepaInput;
			bacs?: CheckoutComBacsInput;
			paybybank?: CheckoutComPayByBankInput;
			paypal?: CheckoutComPayPalInput;
			cashapp?: CheckoutComCashAppInput;
			googlepay?: CheckoutComGooglePayInput;
			applepay?: CheckoutComApplePayInput;
			samsungpay?: CheckoutComSamsungPayInput;
			card?: CheckoutComCardInput;
			card_present?: CheckoutComCardPresentInput;
			stablecoin?: CheckoutComStablecoinInput;
		};
		/** Settings for the Payment Setup. */
		settings?: {
			/** The URL to redirect the customer to, if the payment is successful. For payment methods with a redirect, this value overrides the default success redirect URL configured on your account. */
			success_url?: string;
			/** The URL to redirect the customer to, if the payment is unsuccessful. For payment methods with a redirect, this value overrides the default failure redirect URL configured on your account. */
			failure_url?: string;
			/** Indicates whether to capture the payment immediately. */
			capture?: boolean;
			/** The list of payment methods excluded from the Payment Setup. */
			excluded_payment_methods?: Array<string>;
		};
		/** Risk assessment settings for the Payment Setup. */
		risk?: {
			/** Indicates whether a risk assessment should be performed. */
			enabled?: boolean;
		};
		/** The customer's details. */
		customer?: {
			/** The two-letter ISO country code of the customer for this payment. */
			country?: string;
			/** The customer's preferred language, as a lowercase ISO 639-1 code. Payment methods that support it use it to localize their payment pages. Check the payment method's documentation for the values it supports, its default, and whether it's required. */
			language?: string;
			/** The unique identifier of the customer. */
			id?: string;
			/** Details of the customer's email. */
			email?: {
				/** The customer's email address. */
				address?: string;
				/** Specifies whether the customer's email address is verified. */
				verified?: boolean;
			};
			/** The customer's full name. */
			name?: string;
			/** The customer's tax identification number. */
			tax_number?: string;
			phone?: CheckoutComPaymentSetupPhoneInput;
			/** Details of the customer's device. */
			device?: {
				/** The locale of the device. */
				locale?: string;
				/** A unique identifier for the customer's device. */
				fingerprint?: string;
				/** The customer's device IPv4 address, used by some payment methods for risk and eligibility checks. */
				ipv4?: string;
				/** The customer's device IPv6 address, used by some payment methods for risk and eligibility checks. */
				ipv6?: string;
				/** The type of client the customer uses to initiate the payment. */
				client?: 'web' | 'mobile_web' | 'app';
				/** The operating system of the customer's device. */
				os?: 'android' | 'ios';
			};
			merchant_account?: CheckoutComPaymentSetupMerchantAccountInput;
		};
		/** The customer's order details. */
		order?: {
			/** A list of items in the order. */
			items?: Array<CheckoutComOrderItemInput>;
			shipping?: CheckoutComPaymentSetupShippingInput;
			/** The details of the sub-merchants. */
			sub_merchants?: Array<CheckoutComPaymentSetupSubMerchantInput>;
			/** The unique identifier for the invoice. */
			invoice_id?: string;
			/** The total shipping amount for the order. */
			shipping_amount?: number;
			/** The discount amount the merchant applied to the transaction. */
			discount_amount?: number;
			/** The total tax amount for the order. */
			tax_amount?: number;
			/** The total tipping amount for the order. */
			tipping_amount?: number;
			/** The total surcharge amount for the order. */
			surcharge_amount?: number;
			/** The sub-entities that the payment is being processed on behalf of. */
			amount_allocations?: Array<CheckoutComPaymentSetupAmountAllocationInput>;
		};
		billing?: CheckoutComPaymentSetupBillingInput;
		payment_plan?: CheckoutComPaymentSetupPaymentPlanInput;
		/** Industry-specific information. */
		industry?: {
			airline?: Array<CheckoutComPaymentSetupAirlineInput>;
			accommodation?: Array<CheckoutComPaymentSetupAccommodationInput>;
		};
		account_funding_transaction?: CheckoutComPaymentSetupAccountFundingTransactionInput;
		terminal?: CheckoutComPaymentSetupTerminalInput;
		billing_descriptor?: CheckoutComPaymentSetupBillingDescriptorInput;
		/** A set of key/value pairs you can attach to a payment. It can be useful for storing additional information about the payment. */
		metadata?: Record<string, string | number | boolean>;
	};
	'paymentSetups.confirm': {
		/** An optional idempotency key for safely retrying payment requests */
		idempotency_key?: string;
		/** The unique identifier of the Payment Setup. */
		id: string;
		/** The name of the payment method to process the payment with (For example, `tabby`, `klarna`, `card`). */
		payment_method_name: string;
	};
	'reports.list': {
		/** Filters reports to those created on or after the specified timestamp, in UTC. Format – ISO 8601 code */
		created_after?: string;
		/** Filters reports to those created before the specified timestamp, in UTC. Format – ISO 8601 code */
		created_before?: string;
		/** Filters reports to those created for the specified entity. Sub-entity IDs are not supported. */
		entity_id?: string;
		/** The number of results you want to include per page. For example, if there are 50 results and you set limit=10, you receive 5 pages each containing 10 results. */
		limit?: number;
		/** A token used to paginate multiple pages of results. */
		pagination_token?: string;
	};
	'reports.get': {
		/** The ID of the report to retrieve. */
		id: string;
	};
	'reports.getFile': {
		/** The ID of the report that the file belongs to. */
		id: string;
		/** The ID of the file to retrieve. */
		fileId: string;
	};
	'secrets.list': Record<string, never>;
	'secrets.create': {
		/** Secret name. Format – 1-64 characters. Alphanumeric and underscore. */
		name: string;
		/** Plaintext secret value. Max 8KB. */
		value: string;
		/** Optional.When provided, the secret is scoped to this entity */
		entity_id?: string;
	};
	'secrets.update': {
		/** Secret name. */
		name: string;
		/** Update the entity scope. */
		entity_id?: string;
		/** New plaintext secret value. Max 8KB. */
		value?: string;
	};
	'secrets.delete': {
		/** Secret name. */
		name: string;
	};
	'tokens.getMetadata': {
		/** The token ID */
		tokenId: string;
	};
	'transfers.create': {
		/** An idempotency key for safely retrying transfer requests */
		idempotency_key: string;
		/** A reference you can use later to identify this transfer */
		reference?: string;
		transfer_type: CheckoutComTransferTypeInput;
		source: CheckoutComTransferSourceInput;
		destination: CheckoutComTransferDestinationInput;
	};
	'transfers.get': {
		/** The transfer identifier */
		id: string;
	};
};

export type CheckoutComOperationOutputs = {
	'subEntities.listMembers': CheckoutComOrNoData<CheckoutComPlatformsHostedOnboardGetMembers>;
	'subEntities.reinviteMember':
		| CheckoutComOrNoData<CheckoutComPlatformsHostedOnboardReinviteResponse>
		| CheckoutComLandedWrite;
	'subEntities.getPaymentInstrument': CheckoutComOrNoData<CheckoutComPlatformsPaymentInstrumentRead>;
	'subEntities.updatePaymentInstrument':
		| CheckoutComOrNoData<
				CheckoutComEntityLinks & {
					id?: string | null;
				}
		  >
		| CheckoutComLandedWrite;
	'subEntities.getReserveRule': CheckoutComOrNoData<CheckoutComReserveRuleReadResponse>;
	'subEntities.updateReserveRule':
		| CheckoutComOrNoData<CheckoutComReserveRuleWriteResponse>
		| CheckoutComLandedWrite;
	'subEntities.getBusinessDetails': CheckoutComOrNoData<
		CheckoutComBusinessDetailsCompany | CheckoutComBusinessDetailsSoleTrader
	>;
	'subEntities.updateBusinessDetails':
		| CheckoutComOrNoData<
				CheckoutComBusinessDetailsCompany | CheckoutComBusinessDetailsSoleTrader
		  >
		| CheckoutComLandedWrite;
	'subEntities.listPaymentInstruments': CheckoutComOrNoData<CheckoutComPlatformsPaymentInstrumentQuery>;
	'subEntities.addPaymentInstrument':
		| CheckoutComOrNoData<{
				id?: string | null;
		  }>
		| CheckoutComLandedWrite;
	'subEntities.getPayoutSchedule': CheckoutComOrNoData<
		CheckoutComGetScheduleResponse | CheckoutComGetScheduleResponseIsv
	>;
	'subEntities.updatePayoutSchedule':
		| CheckoutComOrNoData<CheckoutComEntityLinks>
		| CheckoutComLandedWrite;
	'subEntities.getRepresentatives': CheckoutComOrNoData<CheckoutComSubEntityRepresentatives>;
	'subEntities.updateRepresentatives':
		| CheckoutComOrNoData<CheckoutComSubEntityRepresentatives>
		| CheckoutComLandedWrite;
	'subEntities.listRequirements': CheckoutComOrNoData<CheckoutComEntityRequirementListResponse>;
	'subEntities.getRequirement': CheckoutComOrNoData<CheckoutComEntityRequirementDetails>;
	'subEntities.resolveRequirement':
		| CheckoutComOrNoData<CheckoutComEntityRequirementUpdateResponse>
		| CheckoutComLandedWrite;
	'subEntities.listReserveRules': CheckoutComOrNoData<CheckoutComReserveRuleQueryResponse>;
	'subEntities.addReserveRule':
		| CheckoutComOrNoData<CheckoutComReserveRuleWriteResponse>
		| CheckoutComLandedWrite;
	'bacs.sendPreNotification':
		| CheckoutComOrNoData<CheckoutComBacsNotificationResponse>
		| CheckoutComLandedWrite;
	'balances.get': CheckoutComOrNoData<CheckoutComBalancesResponse>;
	'complianceRequests.get': CheckoutComOrNoData<CheckoutComComplianceRequestDetails>;
	'complianceRequests.respond':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'customers.create':
		| CheckoutComOrNoData<CheckoutComStoreCustomerResponse>
		| CheckoutComLandedWrite;
	'customers.get': CheckoutComOrNoData<CheckoutComRetrieveCustomerResponse>;
	'customers.update':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'customers.delete':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'disputes.list': CheckoutComOrNoData<CheckoutComDisputePaged>;
	'disputes.get': CheckoutComOrNoData<CheckoutComDispute>;
	'disputes.accept':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'disputes.provideEvidence':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'disputes.getSubmittedArbitrationEvidence': CheckoutComOrNoData<CheckoutComSubmittedEvidenceResponse>;
	'disputes.getSubmittedEvidence': CheckoutComOrNoData<CheckoutComSubmittedEvidenceResponse>;
	'disputes.getSchemeFiles': CheckoutComOrNoData<CheckoutComSchemeFileResponse>;
	'balances.getTopUpInstructions': CheckoutComOrNoData<CheckoutComTopUpInstructionsResponse>;
	'subEntities.createFileUpload':
		| CheckoutComOrNoData<CheckoutComPlatformsFileUploadResponse>
		| CheckoutComLandedWrite;
	'subEntities.getFile': CheckoutComOrNoData<CheckoutComPlatformsFileRetrieveResponse>;
	'files.get': CheckoutComOrNoData<CheckoutComFileResult>;
	'financialActions.list': CheckoutComOrNoData<CheckoutComFinancialActionListResponse>;
	'workflows.list': CheckoutComOrNoData<CheckoutComGetAllWorkflowsResponse>;
	'workflows.create':
		| CheckoutComOrNoData<CheckoutComAddWorkflowResponse>
		| CheckoutComLandedWrite;
	'workflows.get': CheckoutComOrNoData<CheckoutComGetWorkflowResponse>;
	'workflows.update':
		| CheckoutComOrNoData<CheckoutComPatchWorkflowResponse>
		| CheckoutComLandedWrite;
	'workflows.delete':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflows.addAction':
		| CheckoutComOrNoData<CheckoutComAddWorkflowActionResponse>
		| CheckoutComLandedWrite;
	'workflows.updateAction':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflows.removeAction':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflows.addCondition':
		| CheckoutComOrNoData<CheckoutComAddWorkflowConditionResponse>
		| CheckoutComLandedWrite;
	'workflows.updateCondition':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflows.removeCondition':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflows.listEventTypes': CheckoutComOrNoData<CheckoutComGetEventTypesResponse>;
	'workflowEvents.get': CheckoutComOrNoData<CheckoutComGetEventResponse>;
	'workflowEvents.listActionInvocations': CheckoutComOrNoData<CheckoutComGetInvocationsResponse>;
	'workflowEvents.reflowEvent':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflowEvents.reflowEventForWorkflow':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflowEvents.reflow':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflowEvents.listForSubject': CheckoutComOrNoData<CheckoutComSubjectEventsResponse>;
	'workflowEvents.reflowSubject':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'workflowEvents.reflowSubjectForWorkflow':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'forward.send':
		| CheckoutComOrNoData<CheckoutComForwardResponse>
		| CheckoutComLandedWrite;
	'forward.get': CheckoutComOrNoData<CheckoutComGetForwardRequestResponse>;
	'hostedPayments.create':
		| CheckoutComOrNoData<CheckoutComHostedPaymentsResponse>
		| CheckoutComLandedWrite;
	'hostedPayments.get': CheckoutComOrNoData<CheckoutComGetHostedPaymentsResponse>;
	'instruments.create':
		| CheckoutComOrNoData<CheckoutComStoreInstrumentResponse>
		| CheckoutComLandedWrite;
	'instruments.get': CheckoutComOrNoData<CheckoutComRetrieveInstrumentResponse>;
	'instruments.update':
		| CheckoutComOrNoData<CheckoutComUpdateInstrumentResponse>
		| CheckoutComLandedWrite;
	'instruments.delete':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'cardMetadata.get': CheckoutComOrNoData<CheckoutComCardMetadataResponse>;
	'paymentContexts.create':
		| CheckoutComOrNoData<CheckoutComPaymentContextResponse>
		| CheckoutComLandedWrite;
	'paymentContexts.get': CheckoutComOrNoData<CheckoutComPaymentContextDetails>;
	'paymentLinks.create':
		| CheckoutComOrNoData<CheckoutComPaymentLinksResponse>
		| CheckoutComLandedWrite;
	'paymentLinks.get': CheckoutComOrNoData<CheckoutComGetPaymentLinkResponse>;
	'paymentMethods.list': CheckoutComOrNoData<CheckoutComPaymentMethodsResponse>;
	'paymentSessions.create':
		| CheckoutComOrNoData<CheckoutComCreatePaymentSessionsResponse>
		| CheckoutComLandedWrite;
	'paymentSessions.submit':
		| CheckoutComOrNoData<CheckoutComSubmitPaymentSessionsProcessedResponse>
		| CheckoutComLandedWrite;
	'paymentSessions.createWithPayment':
		| CheckoutComOrNoData<CheckoutComCreateAndSubmitPaymentSessionsProcessedResponse>
		| CheckoutComLandedWrite;
	'payments.list': CheckoutComOrNoData<CheckoutComPaymentPaged>;
	'payments.request':
		| CheckoutComOrNoData<CheckoutComPaymentResponse>
		| CheckoutComLandedWrite;
	'payments.get': CheckoutComOrNoData<
		| CheckoutComPaymentDetails
		| CheckoutComPayoutDetails
		| CheckoutComCardPayoutDetails
	>;
	'payments.listActions': CheckoutComOrNoData<
		CheckoutComPaymentActionsResponse | CheckoutComCardPayoutActionsResponse
	>;
	'payments.incrementAuthorization':
		| CheckoutComOrNoData<CheckoutComAuthorizationResponse>
		| CheckoutComLandedWrite;
	'payments.cancelScheduledRetry':
		| CheckoutComOrNoData<CheckoutComCancellationAcceptedResponse>
		| CheckoutComLandedWrite;
	'payments.capture':
		| CheckoutComOrNoData<
				CheckoutComIdempotentActionResponse &
					Record<string, CheckoutComJsonValue>
		  >
		| CheckoutComLandedWrite;
	'payments.refund':
		| CheckoutComOrNoData<
				CheckoutComIdempotentActionResponse &
					Record<string, CheckoutComJsonValue>
		  >
		| CheckoutComLandedWrite;
	'payments.reverse':
		| CheckoutComOrNoData<
				CheckoutComIdempotentActionResponse &
					Record<string, CheckoutComJsonValue>
		  >
		| CheckoutComLandedWrite;
	'payments.void':
		| CheckoutComOrNoData<
				CheckoutComIdempotentActionResponse &
					Record<string, CheckoutComJsonValue>
		  >
		| CheckoutComLandedWrite;
	'payments.search': CheckoutComOrNoData<
		| CheckoutComPayinResponse
		| CheckoutComBankPayoutResponse
		| CheckoutComCardPayoutResponse
	>;
	'paymentSetups.create':
		| CheckoutComOrNoData<CheckoutComPaymentSetup>
		| CheckoutComLandedWrite;
	'paymentSetups.get': CheckoutComOrNoData<CheckoutComPaymentSetup>;
	'paymentSetups.update':
		| CheckoutComOrNoData<CheckoutComPaymentSetup>
		| CheckoutComLandedWrite;
	'paymentSetups.confirm':
		| CheckoutComOrNoData<CheckoutComPaymentSetup>
		| CheckoutComLandedWrite;
	'reports.list': CheckoutComOrNoData<CheckoutComReportListResponse>;
	'reports.get': CheckoutComOrNoData<CheckoutComReportResponse>;
	'reports.getFile': FileOutput;
	'secrets.list': CheckoutComOrNoData<{
		data?: Array<CheckoutComSecretResponse> | null;
	}>;
	'secrets.create':
		| CheckoutComOrNoData<CheckoutComSecretResponse>
		| CheckoutComLandedWrite;
	'secrets.update':
		| CheckoutComOrNoData<CheckoutComSecretResponse>
		| CheckoutComLandedWrite;
	'secrets.delete':
		| {
				/** Checkout.com accepted the call; it answered with no body. */
				success: true;
		  }
		| CheckoutComLandedWrite;
	'tokens.getMetadata': CheckoutComOrNoData<CheckoutComTokenMetadataResponse>;
	'transfers.create':
		| CheckoutComOrNoData<CheckoutComCreateTransferResponse>
		| CheckoutComLandedWrite;
	'transfers.get': CheckoutComOrNoData<CheckoutComTransfer>;
};
