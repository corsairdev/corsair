// Generated from Braintree's GraphQL schema (github.com/braintree/graphql-api,
// introspected 2026-12-08); braintree-manifest.json is the same contract as JSON.
// Inputs are the field's GraphQL arguments. Outputs are the selected fields:
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type BraintreeJsonValue =
	| null
	| boolean
	| number
	| string
	| BraintreeJsonValue[]
	| { [key: string]: BraintreeJsonValue | undefined };

export const BRAINTREE_OPERATION_IDS = [
	'accessTokens.create',
	'applePay.createWebSession',
	'applePay.listDomains',
	'applePay.registerDomains',
	'applePay.tokenizeCard',
	'applePay.unregisterDomain',
	'bankAccounts.charge',
	'bankAccounts.refund',
	'bankAccounts.tokenize',
	'bankAccounts.vault',
	'bankAccounts.verify',
	'cards.authorize',
	'cards.charge',
	'cards.refund',
	'cards.tokenize',
	'cards.updateBillingAddress',
	'cards.updateCardholderName',
	'cards.updateExpirationDate',
	'cards.vault',
	'cards.verify',
	'clientTokens.create',
	'customers.create',
	'customers.delete',
	'customers.list',
	'customers.update',
	'disputes.accept',
	'disputes.addFileEvidence',
	'disputes.addTextEvidence',
	'disputes.deleteEvidence',
	'disputes.finalize',
	'disputes.list',
	'disputes.submitFeedback',
	'gateway.confirmMicroTransferAmounts',
	'gateway.createBillingAgreementJwt',
	'gateway.createLocalPaymentContext',
	'gateway.createNonInstantLocalPaymentContext',
	'gateway.createOfflineDeclinedTransaction',
	'gateway.createVenmoPaymentContext',
	'gateway.generateEditFundingInstrumentUrl',
	'gateway.getClientConfiguration',
	'gateway.getViewer',
	'gateway.partialCaptureTransaction',
	'gateway.performThreeDSecureLookup',
	'gateway.ping',
	'locations.create',
	'locations.delete',
	'locations.list',
	'locations.search',
	'locations.update',
	'nodes.get',
	'nodes.resolveLegacyIds',
	'paymentMethods.authorize',
	'paymentMethods.charge',
	'paymentMethods.delete',
	'paymentMethods.tokenizeCustomActionsPaymentMethod',
	'paymentMethods.tokenizeCvv',
	'paymentMethods.tokenizeEmvCard',
	'paymentMethods.tokenizeMagstripeCard',
	'paymentMethods.tokenizeNetworkToken',
	'paymentMethods.vault',
	'paymentMethods.verify',
	'payments.authorizeInStoreCreditCard',
	'payments.chargeInStoreCreditCard',
	'payments.list',
	'payments.updateCustomFields',
	'payments.updateEmvCaptureData',
	'paypalBillingAgreement.get',
	'paypalBillingAgreements.create',
	'paypalBillingAgreements.tokenize',
	'paypalBillingAgreements.vault',
	'paypalOrder.get',
	'paypalPayments.authorize',
	'paypalPayments.charge',
	'paypalPayments.create',
	'paypalPayments.tokenize',
	'paypalPayments.update',
	'pingInStoreReader.list',
	'readers.list',
	'readers.pair',
	'readers.requestAmountPrompt',
	'readers.requestAuthorize',
	'readers.requestCancel',
	'readers.requestCharge',
	'readers.requestConfirmationPrompt',
	'readers.requestFirmwareUpdate',
	'readers.requestItemDisplay',
	'readers.requestMultiChoiceSingleSelectPrompt',
	'readers.requestNonPciCardData',
	'readers.requestPrint',
	'readers.requestRefund',
	'readers.requestSignaturePrompt',
	'readers.requestTextDisplay',
	'readers.requestTextPrompt',
	'readers.requestVault',
	'readers.update',
	'refunds.list',
	'refunds.refundInStoreCreditCard',
	'refunds.reverse',
	'reports.getPaymentLevelFees',
	'roles.list',
	'sandbox.settleTransaction',
	'subscriptionAddOnTemplates.create',
	'subscriptionAddOnTemplates.delete',
	'subscriptionAddOnTemplates.update',
	'subscriptionDiscountTemplates.create',
	'subscriptionDiscountTemplates.delete',
	'subscriptionDiscountTemplates.update',
	'subscriptionPlans.create',
	'subscriptionPlans.delete',
	'subscriptionPlans.list',
	'subscriptionPlans.listAddOns',
	'subscriptionPlans.listDiscounts',
	'subscriptionPlans.update',
	'subscriptions.cancel',
	'subscriptions.charge',
	'subscriptions.create',
	'subscriptions.list',
	'subscriptions.update',
	'transactions.capture',
	'transactions.createPackageTracking',
	'transactions.createRiskContext',
	'transactions.evaluateRisk',
	'transactions.list',
	'transactions.quoteExchangeRate',
	'transactions.refund',
	'transactions.reverse',
	'transactions.reverseEmvTransaction',
	'transactions.submitFeedback',
	'transactions.updateAmount',
	'transactions.void',
	'venmoPayments.authorize',
	'venmoPayments.charge',
	'verifications.list',
] as const;

export type BraintreeOperationId = (typeof BRAINTREE_OPERATION_IDS)[number];

/** A NACHA standard entry class (SEC) code, which designates how an ACH transaction was authorized. */
export type BraintreeACHStandardEntryClassCodeInput =
	| 'CCD'
	| 'PPD'
	| 'TEL'
	| 'WEB';

/** The type of ACH transaction, indicating whether it is processed through the standard or same-day ACH network. */
export type BraintreeACHTypeInput = 'SAME_DAY' | 'STANDARD';

/** The authentication context class reference that indcates how a universal access token can be used. */
export type BraintreeACRTypeInput = 'CLIENT' | 'SERVER';

/** Top-level input fields for accepting a dispute. */
export type BraintreeAcceptDisputeInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the dispute to be accepted. */
	disputeId: string;
};

/** Input fields for an Address. */
export type BraintreeAddressInputInput = {
	/** Company name. 255 character maximum. */
	company?: string;
	/** The street address. 255 character maximum. */
	streetAddress?: string;
	/** The first line of the street address, such as street number, street name. 255 character maximum. */
	addressLine1?: string;
	/** Extended address information, such as an apartment or suite number. 255 character maximum. */
	extendedAddress?: string;
	/** Extended address information, such as apartment number or suite number. 255 character maximum. */
	addressLine2?: string;
	/** First name. 255 character maximum. */
	firstName?: string;
	/** Last name. 255 character maximum. */
	lastName?: string;
	/** Locality/city. 255 character maximum. */
	locality?: string;
	/** A city, town or village. 255 character maximum. */
	adminArea2?: string;
	/** State or province. 255 character maximum. */
	region?: string;
	/** Highest level subdivision, such as state, province or ISO-3166-2 subdivision. 255 character maximum. */
	adminArea1?: string;
	/** Postal code in any country's format, otherwise known as CAP, CEP, Eircode, NPA, PIN, PLZ, or ZIP code. Nine alphanumeric characters maximum, may also contain spaces and hyphens. *Required in the shipping address for Level 3 processing*. */
	postalCode?: string;
	/** Country code for the address. *Required in the shipping address for Level 3 processing*. */
	countryCode?: string;
	/** Phone associated with the address. */
	phone?: BraintreePhoneInputInput;
};

/** Apple Pay payment token details. */
export type BraintreeApplePaymentTokenInputInput = {
	/** The base64-encoded Apple Pay payment token data. */
	paymentData: string;
	/** The name of the card as it appears in the Apple Pay Wallet. */
	paymentInstrumentName?: string;
	/** The payment Network for the card. */
	paymentNetwork: string;
	/** A unique transaction identifier provided by Apple. */
	transactionIdentifier?: string;
};

/** Top-level input fields for creating a transaction by authorizing a credit card. */
export type BraintreeAuthorizeCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of a credit card payment method to be authorized. */
	paymentMethodId: string;
	/** Input fields related to the credit card being authorized. */
	options?: BraintreeCreditCardTransactionOptionsInputInput;
	/** Input fields for the authorization, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Top-level input fields for creating an in-store transaction by authorizing a credit card. */
export type BraintreeAuthorizeInStoreCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of a credit card payment method to be authorized. */
	paymentMethodId: string;
	/** Input fields related to the in-store credit card being authorized. */
	options?: BraintreeInStoreCreditCardTransactionOptionsInputInput;
	/** Input fields for the authorization, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Top-level input fields for creating a transaction by authorizing a PayPal account. */
export type BraintreeAuthorizePayPalAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of a PayPal payment method to be authorized. */
	paymentMethodId: string;
	/** Input fields related to the PayPal account being authorized. */
	options?: BraintreeAuthorizePayPalAccountOptionsInputInput;
	/** Input fields for the authorization, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Input fields for authorizing a PayPal account. */
export type BraintreeAuthorizePayPalAccountOptionsInputInput = {
	/** Variable passed directly to PayPal for your own tracking purposes. Customers do not see this value. */
	customField?: string;
	/** Description of the transaction that is displayed to customers in PayPal email receipts. */
	description?: string;
};

/** Top-level input fields for creating a transaction by authorizing a payment method. */
export type BraintreeAuthorizePaymentMethodInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of a payment method to be authorized. */
	paymentMethodId: string;
	/** Input fields for the authorization, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Top-level input fields for creating a transaction by authorizing a Venmo account. */
export type BraintreeAuthorizeVenmoAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of a Venmo payment method to be authorized. */
	paymentMethodId: string;
	/** Input fields related to the Venmo account being authorized. */
	options?: BraintreeAuthorizeVenmoAccountOptionsInputInput;
	/** Input fields for the authorization, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Input fields for authorizing a Venmo account. */
export type BraintreeAuthorizeVenmoAccountOptionsInputInput = {
	/** Specifies which Venmo business profile to use for the transaction. */
	profileId?: string;
};

/** Response codes from the processing bank's Address Verification System (AVS) and CVV verification. */
export type BraintreeAvsCvvResponseCodeInput =
	| 'BYPASS'
	| 'DOES_NOT_MATCH'
	| 'ISSUER_DOES_NOT_PARTICIPATE'
	| 'MATCHES'
	| 'NOT_APPLICABLE'
	| 'NOT_PROVIDED'
	| 'NOT_VERIFIED'
	| 'SYSTEM_ERROR';

/** Top-level input fields for canceling a subscription. */
export type BraintreeCancelRecurringBillingSubscriptionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the subscription to cancel. */
	subscriptionId: string;
};

/** Top-level input fields for capturing an authorized transaction. */
export type BraintreeCaptureTransactionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of the transaction to be captured. */
	transactionId: string;
	/** Input fields for the capture, with details that will define the resulting transaction. */
	transaction?: BraintreeCaptureTransactionOptionsInputInput;
};

/** Input fields for a capture, with details that will define the resulting transaction. */
export type BraintreeCaptureTransactionOptionsInputInput = {
	/** The amount to capture on the transaction. Must be greater than 0. You can't capture more than the authorized amount unless your industry and processor support settlement adjustment (capturing a certain percentage over the authorized amount); [contact us for… */
	amount?: string;
	/** Fields used to define what will appear on a customer's bank statement for a specific purchase. If specified, this will update the existing descriptor on the transaction. */
	descriptor?: BraintreeTransactionDescriptorInputInput;
	/** Discount amount that was included in the total transaction amount. Does not add to the total amount the payment method will be charged. This value can't be negative. Please note that this field is not used on PayPal transactions. *Required for Level 3 processing*. */
	discountAmount?: string;
	/** Line items for this transaction. Up to 249 line items may be specified. *Required for Level 3 processing*. */
	lineItems?: Array<BraintreeTransactionLineItemInputInput>;
	/** Additional information about the transaction. On PayPal transactions, this field maps to the PayPal invoice number. PayPal invoice numbers must be unique in your PayPal business account. Maximum 255 characters or 127 for PayPal transactions. If specified, this will update the existing order ID… */
	orderId?: string;
	/** A purchase order identification value you associate with this transaction. *Required for Level 2 processing*. */
	purchaseOrderNumber?: string;
	/** Shipping information. *Required for Level 3 processing*. */
	shipping?: BraintreeTransactionShippingInputInput;
	/** Tax information about the transaction. *Required for Level 2 processing*. */
	tax?: BraintreeTransactionTaxInputInput;
	/** Industry data information. Only one of the three sub-input fields can be provided. */
	industry?: BraintreeTransactionIndustryInputInput;
};

/** The type of account to be used when transacting with a combo card. */
export type BraintreeCardAccountTypeInput = 'CREDIT' | 'DEBIT';

/** Top-level input fields for creating a transaction by charging a credit card. */
export type BraintreeChargeCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of a credit card payment method to be charged. */
	paymentMethodId: string;
	/** Input fields for creating a credit card transaction. */
	options?: BraintreeCreditCardTransactionOptionsInputInput;
	/** Input fields for the charge, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Top-level input fields for creating an in-store transaction by charging a credit card. */
export type BraintreeChargeInStoreCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of a credit card payment method to be charged. */
	paymentMethodId: string;
	/** Input fields for creating an in-store credit card transaction. */
	options?: BraintreeInStoreCreditCardTransactionOptionsInputInput;
	/** Input fields for the charge, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Top-level input fields for creating a transaction by charging a PayPal account. */
export type BraintreeChargePayPalAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** The ID of an existing PayPal account. */
	paymentMethodId: string;
	/** Input fields related to the PayPal account being charged. */
	options?: BraintreeChargePayPalAccountOptionsInputInput;
	/** Input fields for the charge, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Input fields for creating a transaction with a PayPal account. */
export type BraintreeChargePayPalAccountOptionsInputInput = {
	/** Variable passed directly to PayPal for your own tracking purposes. Customers do not see this value. */
	customField?: string;
	/** Description of the transaction that is displayed to customers in PayPal email receipts. */
	description?: string;
};

/** Top-level input fields for creating a transaction by charging a payment method. */
export type BraintreeChargePaymentMethodInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of a payment method to be charged. */
	paymentMethodId: string;
	/** Input fields for the charge, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Input fields for charging a past due subscription. */
export type BraintreeChargeRecurringBillingSubscriptionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the subscription to retry charging. */
	subscriptionId: string;
	/** The amount to charge the customer if different from the current balance on the subscription. This value must be greater than 0, and must match the appropriate currency format. If omitted, the current balance on the subscription will be charged. */
	amount?: string;
	/** If set to true, the transaction will automatically be submitted for settlement if the retry request is successful. If false or omitted, the transaction must be manually submitted for settlement. */
	submitForSettlement?: boolean;
};

/** Top-level input fields for creating a transaction by charging a US bank account. */
export type BraintreeChargeUsBankAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** The ID of an existing US bank account. */
	paymentMethodId: string;
	/** The requested type of ACH transaction. */
	achType?: BraintreeACHTypeInput;
	/** Input fields related to the US bank account being charged. */
	options?: BraintreeChargeUsBankAccountOptionsInputInput;
	/** Input fields for the charge, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Input fields for creating a transaction with a US bank account. */
export type BraintreeChargeUsBankAccountOptionsInputInput = {
	/** A NACHA standard entry class (SEC) code, which designates how the transaction was authorized. Most internet-based sales should use the `WEB` code. */
	standardEntryClassCode?: BraintreeACHStandardEntryClassCodeInput;
	/** Language used to prove that you have the customer's explicit permission to debit their bank account. */
	achMandate?: string;
	/** The date and time when the ACH mandate was accepted by the customer. */
	achMandateAcceptedAt?: BraintreeJsonValue;
};

/** Top-level input fields for creating a transaction by charging a Venmo account. */
export type BraintreeChargeVenmoAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** The ID of an existing Venmo account. */
	paymentMethodId: string;
	/** Input fields for creating a Pay with Venmo transaction. */
	options?: BraintreeChargeVenmoAccountOptionsInputInput;
	/** Input fields for the charge, with details that will define the resulting transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Input fields for creating a Pay with Venmo transaction. */
export type BraintreeChargeVenmoAccountOptionsInputInput = {
	/** Specifies which Venmo business profile to use for the transaction. */
	profileId?: string;
};

/** Input fields for creating a client token. */
export type BraintreeClientTokenInputInput = {
	/** The merchant account ID used to create the client token. Defaults to your default merchant account ID. */
	merchantAccountId?: string;
	/** The ID of an existing customer. Including this will allow your customer to vault and manage their payment methods. */
	customerId?: string;
	/** The version of the client token to generate. The default value is 2. Current supported versions are 1, 2, and 3. Please check your client-side SDKs in use before changing this value. */
	version?: number;
	/** Some services require a list of domains that are allowed to use this token. Must be domain names as defined by the Domain Name System (DNS), e.g. "example.com". */
	domains?: Array<string>;
	/** Flag that prevents the same payment method from being stored multiple times for the same customer. */
	failOnDuplicatePaymentMethodForCustomer?: boolean;
	/** The ID of the preferred payment method to be shown in the View/Edit Funding Instrument flow. */
	paymentMethodId?: string;
};

/** Top-level input field for confirming micro-transfer values. */
export type BraintreeConfirmMicroTransferAmountsInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the verification from vaulting the bank account. */
	verificationId: string;
	/** The amounts, in cents, of two deposits made into the customer's bank account after initiating a MICRO_TRANSFERS verification. These values should be collected from your customer. */
	amountsInCents: Array<number>;
};

/** Input fields for creating an Apple Pay web session. */
export type BraintreeCreateApplePayWebSessionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The domain name requesting the Apple Pay session. */
	domainName: string;
	/** The display name to show in the Apple Pay sheet. */
	displayName: string;
	/** The validation URL from Apple Pay. */
	validationUrl: string;
};

/** Input fields for creating a Billing Agreement JWT for the View/Edit Funding Instrument workflow. */
export type BraintreeCreateBillingAgreementJwtInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The Payment Method JWT from the client token, used to identify the vaulted billing agreement. */
	paymentMethodJwt: string;
};

/** Top-level input field for generating a client token. */
export type BraintreeCreateClientTokenInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for creating a client token. */
	clientToken?: BraintreeClientTokenInputInput;
};

/** Top-level field for creating a customer. */
export type BraintreeCreateCustomerInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for creating a customer. */
	customer?: BraintreeCustomerInputInput;
};

/** Top-level input fields for adding file evidence to a dispute. */
export type BraintreeCreateDisputeFileEvidenceInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the dispute to be accepted. */
	disputeId: string;
	/** The category for the evidence file. */
	category?: BraintreeDisputeFileEvidenceCategoryInput;
};

/** Top-level input fields for creating text evidence for a dispute. */
export type BraintreeCreateDisputeTextEvidenceInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the dispute to create the evidence for. */
	disputeId: string;
	/** The category of the text evidence. */
	category?: BraintreeDisputeTextEvidenceCategoryInput;
	/** The content of the text evidence. */
	content: string;
};

/** Input fields for creating an in store location. */
export type BraintreeCreateInStoreLocationInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields to create an in-store Location. */
	location: BraintreeInStoreLocationInputInput;
};

/** Top-level input fields for creating a local payment context. */
export type BraintreeCreateLocalPaymentContextInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for creating a local payment context. */
	paymentContext: BraintreeLocalPaymentContextInputInput;
};

/** Top-level input fields for creating a non-instant local payment context. */
export type BraintreeCreateNonInstantLocalPaymentContextInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for creating a non-instant local payment context. */
	paymentContext: BraintreeNonInstantLocalPaymentContextInputInput;
};

/** Top-level input fields for creating a transaction in declined state if the transaction was already declined offline by an EMV chip card. */
export type BraintreeCreateOfflineDeclinedTransactionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of a payment method to be charged. */
	paymentMethodId: string;
	/** Input fields for the transaction, with details that will define the resulting declined transaction. */
	transaction: BraintreeTransactionInputInput;
};

/** Top-level input field for creating a PayPal Billing Agreement Token. */
export type BraintreeCreatePayPalBillingAgreementInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Braintree merchant account ID associated with the PayPal account to be used for the Billing Agreement creation. */
	merchantAccountId?: string;
	/** URL for redirect back to merchant app on the client indicating successful approval. */
	returnUrl: BraintreeJsonValue;
	/** URL for redirect back to merchant app on the client indicating unsuccessful approval. */
	cancelUrl: BraintreeJsonValue;
	/** Description of the PayPal Billing Agreement, displayed to the PayPal user on paypal.com and other PayPal user experiences. */
	description?: string;
	/** Email of the payer (if known). This will prepopulate the input field in the PayPal approval page. */
	email?: BraintreeJsonValue;
	/** Indicates whether PayPal Credit should be offered in the PayPal approval flow. */
	offerPayPalCredit?: boolean;
	/** Billing plan for recurring payments. */
	recurringBillingPlan?: BraintreePayPalRecurringBillingPlanInputInput;
	/** PayPal Risk correlation ID (also known as the Client Metadata ID). */
	paypalRiskCorrelationId?: string;
	/** Defines the experience profile used to render the billing agreement approval flow. */
	paypalExperienceProfile?: BraintreePayPalBillingAgreementExperienceProfileInputInput;
	/** Merchant-provided shipping address. Fields addressLine1, adminArea2, and countryCode are required for Billing Agreements. */
	shippingAddress?: BraintreeAddressInputInput;
	/** Product attributes input for PayPal billing agreement. */
	paypalProductAttributes?: BraintreePayPalProductAttributesInputInput;
	/** A unique identifier which can be used to manage shopper context across merchant's shopping pages. */
	customerSessionId?: string;
	/** Context information for enabling App Switch to the PayPal app during checkout. */
	appSwitchContext?: BraintreePayPalAppSwitchContextInputInput;
};

/** Top-level input field for creating a PayPal One-Time Payment. */
export type BraintreeCreatePayPalOneTimePaymentInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Braintree merchant account ID associated with the PayPal account to be used for the One-Time payment creation. */
	merchantAccountId?: string;
	/** Total amount for payment to be charged to consumer. */
	amount: BraintreeMonetaryAmountInputInput;
	/** URL for redirect back to merchant app on the client indicating unsuccessful approval. */
	cancelUrl: BraintreeJsonValue;
	/** The payment intent. */
	intent: BraintreePayPalIntentInput;
	/** The line items for this transaction. Maximum 249 line items. */
	lineItems?: Array<BraintreePayPalLineItemInputInput>;
	/** Indicates whether PayPal Pay Later should be offered in the PayPal approval flow. */
	offerPayLater?: boolean;
	/** Indicates whether PayPal Credit should be offered in the PayPal approval flow. */
	offerPayPalCredit?: boolean;
	/** Email of the payer. This will prepopulate the input field in the PayPal approval login page. */
	payerEmail?: BraintreeJsonValue;
	/** PayPal Risk correlation ID (also known as the Client Metadata ID). */
	paypalRiskCorrelationId?: string;
	/** Defines the experience profile used to render the approval flow. */
	paypalExperienceProfile?: BraintreePayPalExperienceProfileInputInput;
	/** Indicates whether this payment uses the [Billing Agreement with Purchase flow](https://developers.braintreepayments.com/guides/paypal/checkout-with-paypal/javascript/v3#checkout-using-paypal-billing-agreement-with-purchase-flow). This will request Billing Agreement approval from the customer,… */
	requestBillingAgreement?: boolean;
	/** A description of the Billing Agreement being requested. This is displayed to the customer on paypal.com when `requestBillingAgreement` is true. Maximum 127 characters. */
	billingAgreementDescription?: string;
	/** Recipient email address. This field is used when the buyer is different from the recipient of the product. */
	recipientEmail?: BraintreeJsonValue;
	/** URL for redirect back to merchant app on the client indicating successful approval. */
	returnUrl: BraintreeJsonValue;
	/** Merchant-provided shipping address. If passing a shipping address, fields addressLine1, adminArea2, and countryCode are required. */
	shippingAddress?: BraintreeAddressInputInput;
	/** List of shipping options offered by the payee or merchant to the payer to ship or pick up their items. **Note:** `shippingOptions` may not be passed with intent `ORDER` payments. */
	shippingOptions?: Array<BraintreePayPalShippingOptionInputInput>;
	/** URL for redirecting back to the merchant app to update a customer shipping address. */
	shippingCallbackUrl?: BraintreeJsonValue;
	/** A unique identifier which can be used to manage shopper context across merchant's shopping pages. */
	customerSessionId?: string;
	/** Context information for enabling app switch to the PayPal app during checkout. */
	appSwitchContext?: BraintreePayPalAppSwitchContextInputInput;
	/** The amount breakdown for this transaction. */
	amountBreakDown?: BraintreePayPalAmountBreakDownInputInput;
	/** Billing plan for recurring payments. */
	recurringBillingPlan?: BraintreePayPalRecurringBillingPlanInputInput;
};

/** Top-level input fields for creating a subscription. */
export type BraintreeCreateRecurringBillingSubscriptionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Required. The plan identifier. */
	planId: string;
	/** The payment method to use for this subscription. Accepts single-use or vaulted payment methods. */
	paymentMethodId: string;
	/** The merchant account ID used to create the subscription's transactions. Currency is determined by merchant account ID and must match the plan's currency. */
	merchantAccountId?: string;
	/** The descriptor for bank statements. */
	descriptor?: BraintreeRecurringBillingSubscriptionDescriptorInputInput;
	/** The base price for the subscription. Must be a positive value (e.g., 10 or 10.00). Overrides the plan's price regardless of billing frequency. Currency is determined by the merchant account. */
	price?: string;
	/** The number of times the billing cycle will be executed. Set to 0 to indicate the subscription never expires (bills indefinitely). Valid range: 0-999. */
	numberOfBillingCycles?: number;
	/** Controls when the subscription starts billing. Only one option may be provided. If omitted, the plan's default settings are used. */
	options?: BraintreeRecurringBillingSubscriptionOptionsInputInput;
	/** The description displayed to customers in PayPal email receipts. 127 character maximum. */
	payPalDescription?: string;
	/** How to apply add-on and discount modifications. If omitted, the plan's add-ons and discounts are inherited. */
	modifications?: BraintreeRecurringBillingSubscriptionModificationInputInput;
};

/** Input for adding an add-on when creating a recurring billing subscription plan. */
export type BraintreeCreateRecurringBillingSubscriptionPlanAddOnInputInput = {
	/** The ID of the add-on template to add to the plan. */
	addOnId: string;
	/** The amount for this add-on. */
	amount?: string;
	/** The name of the add-on. */
	name?: string;
	/** A description of the add-on. */
	description?: string;
	/** The number of times the billing cycle will be executed. Omit to inherit from the add-on template. Pass 0 to set as never expires. */
	numberOfBillingCycles?: number;
};

/** Top-level input fields for creating a recurring billing subscription plan add-on template. */
export type BraintreeCreateRecurringBillingSubscriptionPlanAddOnTemplateInputInput =
	{
		/** An identifier used to reconcile requests and responses. 255 characters maximum. */
		clientMutationId?: string;
		/** The name of the add-on. */
		name: string;
		/** A description of the add-on. */
		description?: string;
		/** The add-on amount. */
		amount: string;
		/** The number of times the billing cycle will be executed. Use 0 to indicate the add-on never expires. */
		numberOfBillingCycles?: number;
	};

/** Input for adding a discount when creating a recurring billing subscription plan. */
export type BraintreeCreateRecurringBillingSubscriptionPlanDiscountInputInput =
	{
		/** The ID of the discount template to add to the plan. */
		discountId: string;
		/** The amount for this discount. */
		amount?: string;
		/** The name of the discount. */
		name?: string;
		/** A description of the discount. */
		description?: string;
		/** The number of times the billing cycle will be executed. Omit to inherit from the discount template. Pass 0 to set as never expires. */
		numberOfBillingCycles?: number;
	};

/** Top-level input fields for creating a recurring billing subscription plan discount template. */
export type BraintreeCreateRecurringBillingSubscriptionPlanDiscountTemplateInputInput =
	{
		/** An identifier used to reconcile requests and responses. 255 characters maximum. */
		clientMutationId?: string;
		/** The name of the discount. */
		name: string;
		/** A description of the discount. */
		description?: string;
		/** The discount amount. */
		amount: string;
		/** The number of times the billing cycle will be executed. Use 0 to indicate the discount never expires. */
		numberOfBillingCycles?: number;
	};

/** Top-level input fields for creating a recurring billing subscription plan. */
export type BraintreeCreateRecurringBillingSubscriptionPlanInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The name of the plan. */
	name: string;
	/** A description of the plan. */
	description?: string;
	/** The base price and currency for the plan. */
	monetaryAmount: BraintreeMonetaryAmountInputInput;
	/** Specifies the billing interval of the plan. */
	billingFrequency: number;
	/** The day of the month subscriptions to this plan are billed. If not specified, subscriptions will be billed on the day they are created. For example, a subscription created on the 15th will bill on the 15th of each cycle. Valid values are 1-28 and 31 (last day of month). Values 29 and 30 are not… */
	billingDayOfMonth?: number;
	/** The number of times the billing cycle will be executed. Use 0 to indicate the plan never expires. */
	numberOfBillingCycles: number;
	/** Trial period configuration for the plan. */
	trial?: BraintreeRecurringBillingSubscriptionTrialInputInput;
	/** The collection of add-on and discount IDs to associate with this plan. These reference existing add-on and discount templates. Ignored if either add-ons or discounts are provided. */
	modificationIds?: Array<string>;
	/** Operations for managing add-ons on this plan. Takes precedence over modificationIds. */
	addOns?: Array<BraintreeCreateRecurringBillingSubscriptionPlanAddOnInputInput>;
	/** Operations for managing discounts on this plan. Takes precedence over modificationIds. */
	discounts?: Array<BraintreeCreateRecurringBillingSubscriptionPlanDiscountInputInput>;
};

/** Input fields for creating an individual package tracker for a PayPal transaction. */
export type BraintreeCreateTransactionPackageTrackingInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the transaction to create the tracker for. The transaction be must be submitted for settlement before adding trackers. If this is a partial settlement transaction, provide the child transaction ID. */
	transactionId: string;
	/** Tracking number for this package. 64 characters maximum. */
	trackingNumber: string;
	/** Shipping carrier. In order to provide customer with convenient tracking updates, refer to [PayPal Add Tracking API Carriers](https://developer.paypal.com/docs/tracking/reference/carriers/), and use the middle column of screaming snake case values for the carrier of the shipment. If the carrier… */
	carrier: string;
	/** Indicator of whether or not to send customer notifications of shipment. Defaults to false. */
	notifyPayer?: boolean;
	/** Line items for this shipment. Up to 249 line items may be specified. */
	lineItems?: Array<BraintreeTransactionPackageTrackingLineItemInputInput>;
};

/** Top-level input fields for creating a transaction risk context. */
export type BraintreeCreateTransactionRiskContextInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** PayPal Risk correlation ID (also known as the Client Metadata ID). If this is not passed, one is generated downstream and is returned in the response. */
	paypalRiskCorrelationId?: string;
	/** Input fields setting the transaction context for risk assessment purposes. */
	riskContext: BraintreePayPalTransactionRiskContextInputInput;
};

/** Top-level input field for generating a PayPal access token. */
export type BraintreeCreateUniversalAccessTokenInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of an existing customer. Including this will allow the access token to interact with this customer's data. */
	customerId?: string;
	/** Authentication context class reference for the universal access token. */
	type: BraintreeACRTypeInput;
};

/** Fields that are provided when creating a Venmo context. */
export type BraintreeCreateVenmoPaymentContextInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Complete the transaction from merchant site or Venmo App. */
	intent: BraintreeVenmoIntentInput;
	/** Whether the resulting payment method may be used to make a one time payment (`SINGLE_USE`) or to create a vaulted multi-use payment token (`MULTI_USE`). */
	paymentMethodUsage: BraintreePaymentMethodUsageInput;
	/** Client the customer used to initiate the transaction. */
	customerClient: BraintreeCustomerClientInput;
	/** An identifier representing the profile of the merchant used to initiate the transaction. */
	merchantProfileId?: string;
	/** The sub-merchant display name shown on the Venmo app consent screen. This field will only be present for PayFast channel partner merchants. */
	displayName?: string;
	/** Details about the information to be displayed on the Venmo Paysheet. */
	paysheetDetails?: BraintreeVenmoPaysheetDetailsInputInput;
	/** Indicates whether the purchase amount is the final amount. */
	isFinalAmount?: boolean;
	/** URL for redirecting back to merchant app or website on the client. */
	returnUrl?: BraintreeJsonValue;
	/** Venmo Risk correlation ID (also known as the Client Metadata ID). */
	venmoRiskCorrelationId?: string;
	/** Venmo app switch context information. */
	appSwitchContext?: BraintreeVenmoAppSwitchContextInputInput;
};

/** A code identifying the card brand. */
export type BraintreeCreditCardBrandCodeInput =
	| 'AMERICAN_EXPRESS'
	| 'CITI'
	| 'DINERS'
	| 'DISCOVER'
	| 'ELO'
	| 'HIPER'
	| 'HIPERCARD'
	| 'INTERNATIONAL_MAESTRO'
	| 'JCB'
	| 'MASTERCARD'
	| 'NARANJA'
	| 'SOLO'
	| 'SWITCH'
	| 'TROY'
	| 'UK_MAESTRO'
	| 'UNION_PAY'
	| 'UNKNOWN'
	| 'VERVE'
	| 'VISA'
	| 'american_express'
	| 'citi'
	| 'diners'
	| 'discover'
	| 'elo'
	| 'hiper'
	| 'hipercard'
	| 'international_maestro'
	| 'jcb'
	| 'mastercard'
	| 'naranja'
	| 'solo'
	| 'switch'
	| 'troy'
	| 'uk_maestro'
	| 'union_pay'
	| 'unknown'
	| 'verve'
	| 'visa';

/** The location of customer in the transaction. */
export type BraintreeCreditCardCustomerLocationInput = 'INTERNATIONAL' | 'US';

/** Input fields related to credit card detached refund processing. */
export type BraintreeCreditCardDetachedRefundOptionsInputInput = {
	/** Merchant Category Code (MCC) used to classify the type of business associated with this transaction. Defaults to merchant account's configured MCC unless explicitly overridden during transaction creation. */
	merchantCategoryCode?: BraintreeJsonValue;
	/** The portion of the total refund amount attributable to the surcharge. This amount is already included in the total refund amount and must not be added separately. Value must be non-negative. Applicable to e-commerce credit card transactions only. [US region]. */
	surchargeAmount?: string;
};

/** Input fields that allow you to skip certain fraud checks. These will override Control Panel settings. */
export type BraintreeCreditCardFraudToolsOptionsInputInput = {
	/** Skip CVV checks. Will result in a `cvvResponse` of `BYPASS` in the response from the processor. This only applies to chargeCreditCard and authorizeCreditCard; you cannot use these fields for vaultCreditCard and verifyCreditCard. */
	skipCvv?: boolean;
	/** Skip AVS checks. Will result in an `avsPostalCodeResponse` of `BYPASS` in the response from the processor. This only applies to chargeCreditCard and authorizeCreditCard; you cannot use these fields for vaultCreditCard and verifyCreditCard. */
	skipAvs?: boolean;
	/** Skip [advanced fraud checks](https://developer.paypal.com/braintree/docs/guides/premium-fraud-management-tools/overview/). */
	skipAdvancedFraudChecking?: boolean;
};

/** Input fields for a credit card. */
export type BraintreeCreditCardInputInput = {
	/** The 12-to-19-digit value that uniquely identifies this credit card, also known as the primary account number or PAN. */
	number?: string;
	/** The two- or four-digit year associated with a credit card, formatted `YYYY` or `YY`. */
	expirationYear?: string;
	/** The expiration month of a credit card, formatted `MM`. */
	expirationMonth?: string;
	/** A three- or four-digit card verification value assigned to credit cards. The CVV will never be stored, but it can be provided with one-time requests to verify the card. */
	cvv?: string;
	/** When supplied, the cardholder name that will be tokenized with the contents of the fields. */
	cardholderName?: string;
	/** The billing address for the credit card. */
	billingAddress?: BraintreeAddressInputInput;
};

/** Input fields for creating a transaction by authorizing or charging a credit card. */
export type BraintreeCreditCardTransactionOptionsInputInput = {
	/** Details about this transaction if it's being created from a credit card that is or will be stored in an non-Braintree vault. */
	externalVault?: BraintreeTransactionExternalVaultOptionsInputInput;
	/** A billing address to use for the transaction. If a billing address was provided when tokenizing or is present on the vaulted credit card, it will be *merged* with this input value, with priority given to this input value. */
	billingAddress?: BraintreeAddressInputInput;
	/** The type of account to be used when transacting with a combo card. */
	accountType?: BraintreeCardAccountTypeInput;
	/** The CVV for the credit card to be used when creating this transction, securely tokenized with the `tokenizeCvv` mutation. */
	tokenizedCvv?: string;
	/** Control which fraud tools will be applied to this transaction. Fraud tools cannot be retroactively applied to a transaction if skipped. */
	fraudTools?: BraintreeCreditCardFraudToolsOptionsInputInput;
	/** 3D Secure authentication information performed for this transaction. Only use these fields if you are charging or authorizing a single-use payment method ID that was *not* generated by a 3DS flow on on the client. */
	threeDSecureAuthentication?: BraintreeThreeDSecureAuthenticationInputInput;
	/** The type of Strong Customer Authentication Exemption requested. */
	scaExemption?: BraintreeScaExemptionTypeInput;
	/** Number of monthly installments (can be anywhere between 2 and 48). */
	installmentCount?: number;
};

/** Input fields that specify options for verifying the credit card. */
export type BraintreeCreditCardVerificationOptionsInputInput = {
	/** The type of account to be used when verifying a combo card. */
	accountType?: BraintreeCardAccountTypeInput;
	/** Customer device information, which is sent directly to supported processors for fraud analysis. */
	riskData?: BraintreeRiskDataInputInput;
	/** Control which fraud tools will be applied to this verification. Fraud tools cannot be retroactively applied to a verification if skipped. */
	fraudTools?: BraintreeCreditCardFraudToolsOptionsInputInput;
	/** The CVV for the credit card to be used when verifying the credit card, securely tokenized with the `tokenizeCvv` mutation. */
	tokenizedCvv?: string;
	/** The amount to use to verify the credit card. */
	amount?: string;
	/** Whether to opt out of verifying the credit card. Defaults to `false`. Clients should only pass `true` in the uncommon scenario that the credit card has been verified externally to Braintree. */
	skip?: boolean;
};

/** Fields that are provided during tokenization and are presented to the invoked action to be consumed. */
export type BraintreeCustomActionsPaymentMethodFieldInputInput = {
	/** The name of this field. e.g. "accountNumber". */
	name: string;
	/** The value of this field. e.g. "123456789". */
	value: string;
	/** The value displayed in the Control Panel or API. e.g. "*****6789". */
	displayValue: string;
};

/** Input fields for a Custom Actions payment method. */
export type BraintreeCustomActionsPaymentMethodInputInput = {
	/** The action you wish to invoke when using the tokenized payment method. */
	actionName: string;
	/** Fields that your action requires. */
	fields: Array<BraintreeCustomActionsPaymentMethodFieldInputInput>;
};

/** Custom field name/value pairs. Maximum 255 characters. You must [set up each custom field in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#creating-a-custom-field) prior to passing it with a request. */
export type BraintreeCustomFieldInputInput = {
	/** Name of the custom field as defined in the Control Panel. */
	name: BraintreeJsonValue;
	/** Value for the named custom field. A null value will ignore (on create) or remove (on update) the custom field. */
	value?: string;
};

/** Client the customer used to initiate the transaction. */
export type BraintreeCustomerClientInput =
	| 'DESKTOP'
	| 'MOBILE_APP'
	| 'MOBILE_WEB'
	| 'NATIVE_WEB';

/** Input fields for creating or updating a customer. On update, omitted fields will not be updated. Passing a null value will assign null to that field. */
export type BraintreeCustomerInputInput = {
	/** Company or business name associated with the customer. */
	company?: string;
	/** Collection of custom field/value pairs. You must [set up each custom field in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#creating-a-custom-field) prior to passing it with a request. */
	customFields?: Array<BraintreeCustomFieldInputInput>;
	/** Email address for the customer. */
	email?: string;
	/** Customer's first name. */
	firstName?: string;
	/** Customer's last name. */
	lastName?: string;
	/** The customer's phone number. */
	phoneNumber?: string;
	/** The customer's fax. */
	fax?: string;
	/** The customer's website. */
	website?: BraintreeJsonValue;
	/** A set of country code ID pairs, analogous to Social Security numbers in the United States. A customer may have multiple tax identifiers, but only one per tax jurisdiction. The values provided for an update will be stored and previous entries will be updated. **Note:** You will only need to use… */
	taxIdentifiers?: Array<BraintreeCustomerTaxIdentifierInputInput>;
};

/** Input fields for searching for customers. */
export type BraintreeCustomerSearchInputInput = {
	/** Find customers with an id or ids. */
	id?: BraintreeSearchValueInputInput;
	/** Find customers with a given company or business name. */
	company?: BraintreeSearchTextInputInput;
	/** Find customers with a given created at time. */
	createdAt?: BraintreeSearchTimestampInputInput;
	/** Find customers with a given email address. */
	email?: BraintreeSearchTextInputInput;
	/** Find customers with a given first name. */
	firstName?: BraintreeSearchTextInputInput;
	/** Find customers with a given last name. */
	lastName?: BraintreeSearchTextInputInput;
	/** Find customers with a given phone number. */
	phoneNumber?: BraintreeSearchTextInputInput;
};

/** The customer's tax identifer for a given tax jurisdiction. */
export type BraintreeCustomerTaxIdentifierInputInput = {
	/** The identifier provided in the format required for the given tax jurisdiction. */
	identifier: string;
	/** The country code of the tax jurisdiction for this tax identifier. */
	countryCode: string;
};

/** The allowed digits to the right of the decimal point. */
export type BraintreeDecimalPlacesInput = 'THREE' | 'TWO' | 'ZERO';

/** Top-level input fields for deleting a customer. */
export type BraintreeDeleteCustomerInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the customer to be deleted. */
	customerId: string;
};

/** Input fields for deleting dispute evidence. */
export type BraintreeDeleteDisputeEvidenceInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the evidence to be deleted. */
	evidenceId: string;
	/** The ID of the dispute that the evidence belongs to. */
	disputeId: string;
};

/** Top-level input fields for deleting an in-store location. */
export type BraintreeDeleteInStoreLocationInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the location to be deleted. */
	locationId: string;
};

/** Top-level input fields for deleting a multi-use payment method from the vault. */
export type BraintreeDeletePaymentMethodFromVaultInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the multi-use payment method to be deleted. */
	paymentMethodId: string;
};

/** Top-level input fields for deleting a recurring billing subscription plan add-on template. */
export type BraintreeDeleteRecurringBillingSubscriptionPlanAddOnTemplateInputInput =
	{
		/** An identifier used to reconcile requests and responses. 255 characters maximum. */
		clientMutationId?: string;
		/** The add-on's identifier. */
		id: string;
	};

/** Top-level input fields for deleting a recurring billing subscription plan discount template. */
export type BraintreeDeleteRecurringBillingSubscriptionPlanDiscountTemplateInputInput =
	{
		/** An identifier used to reconcile requests and responses. 255 characters maximum. */
		clientMutationId?: string;
		/** The discount's identifier. */
		id: string;
	};

/** Top-level input fields for deleting a recurring billing subscription plan. */
export type BraintreeDeleteRecurringBillingSubscriptionPlanInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The plan's identifier. Accepts both global and legacy plan IDs. */
	id: string;
};

/** Specific input fields for describing a detached refund. */
export type BraintreeDetachedRefundInputInput = {
	/** The amount to refund. */
	amount: string;
	/** The refund's order ID. */
	orderId?: string;
	/** ID of the merchant account that will be used when performing the refund. */
	merchantAccountId?: string;
	/** Collection of custom field/value pairs. You must [set up each custom field in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#creating-a-custom-field) prior to passing it with a request. */
	customFields?: Array<BraintreeCustomFieldInputInput>;
	/** Fields used to define what will appear on a customer's statement (for instance, credit card or bank statement) for this refund. This should match the original transaction if possible. */
	descriptor?: BraintreeTransactionDescriptorInputInput;
};

/** The display item type to be displayed on the in-store reader. */
export type BraintreeDisplayItemTypeInput =
	| 'CHARGE'
	| 'DISCOUNT'
	| 'LINE_BREAK'
	| 'TEXT';

/** For file evidence: the evidence category that specifies which requirement it satisfies. */
export type BraintreeDisputeFileEvidenceCategoryInput =
	| 'GENERAL'
	| 'LEGIT_PAYMENTS_FOR_SAME_MERCHANDISE'
	| 'MERCHANT_WEBSITE_OR_APP_ACCESS'
	| 'PROFILE_SETUP_OR_APP_ACCESS'
	| 'PROOF_OF_3D_SECURE'
	| 'PROOF_OF_AUTHORIZED_SIGNER'
	| 'PROOF_OF_DELIVERY'
	| 'PROOF_OF_DELIVERY_EMP_ADDRESS'
	| 'PROOF_OF_POSSESSION_OR_USAGE'
	| 'SIGNED_DELIVERY_FORM'
	| 'SIGNED_ORDER_FORM'
	| 'TICKET_PROOF';

/** The Protection level indicates if dispute is eligible for protection through any feature enabled on your account. */
export type BraintreeDisputeProtectionLevelInput =
	| 'CHARGEBACK_PROTECTION_TOOL'
	| 'EFFORTLESS_CHARGEBACK_PROTECTION_TOOL'
	| 'NO_PROTECTION';

/** The reason a customer opened a chargeback, pre-arbitration, or retrieval. */
export type BraintreeDisputeReasonInput =
	| 'CANCELLED_RECURRING_TRANSACTION'
	| 'CREDIT_NOT_PROCESSED'
	| 'DUPLICATE'
	| 'FRAUD'
	| 'GENERAL'
	| 'INVALID_ACCOUNT'
	| 'NOT_RECOGNIZED'
	| 'PRODUCT_NOT_RECEIVED'
	| 'PRODUCT_UNSATISFACTORY'
	| 'RETRIEVAL'
	| 'TRANSACTION_AMOUNT_DIFFERS';

/** Input fields for searching for Disputes. */
export type BraintreeDisputeSearchInputInput = {
	/** Find disputes with an id or ids. */
	id?: BraintreeSearchValueInputInput;
	/** Find disputes with a given status. */
	status?: BraintreeSearchDisputeStatusInputInput;
	/** Find disputes with a given type. */
	type?: BraintreeSearchDisputeTypeInputInput;
	/** Find disputes with a given reason description. */
	reason?: BraintreeSearchDisputeReasonInputInput;
	/** Find disputes with a given processor's caseNumber. */
	caseNumber?: BraintreeSearchTextInputInput;
	/** Find disputes with a given transaction referenceNumber. */
	referenceNumber?: BraintreeSearchTextInputInput;
	/** Find disputes for a given amount or currency. */
	amountDisputed?: BraintreeMonetaryAmountSearchInputInput;
	/** Find disputes by the amount won. */
	amountWon?: BraintreeMonetaryAmountSearchInputInput;
	/** Find disputes by the date received. */
	receivedDate?: BraintreeSearchDateInputInput;
	/** Find disputes by the reply by date. */
	replyByDate?: BraintreeSearchDateInputInput;
	/** Find disputes by the date a status change history event took effect. */
	effectiveDate?: BraintreeSearchDateInputInput;
	/** Find disputes based on a set of transaction criteria. */
	transaction?: BraintreeDisputeTransactionSearchInputInput;
	/** Find disputes with a given protection level. */
	protectionLevel?: BraintreeSearchDisputeProtectionLevelInputInput;
	/** Find disputes with a given pre-dispute program. */
	preDisputeProgram?: BraintreeSearchPreDisputeProgramInputInput;
};

/** The status of the dispute. */
export type BraintreeDisputeStatusInput =
	| 'ACCEPTED'
	| 'AUTO_ACCEPTED'
	| 'DISPUTED'
	| 'EXPIRED'
	| 'LOST'
	| 'OPEN'
	| 'UNDER_REVIEW'
	| 'WON';

/** For text evidence: the evidence category that specifies which requirement it satisfies. */
export type BraintreeDisputeTextEvidenceCategoryInput =
	| 'AVS_RESPONSE'
	| 'CARRIER_NAME'
	| 'CREDIT_ISSUED_AMOUNT'
	| 'CREDIT_ISSUED_ARN'
	| 'CREDIT_ISSUED_DATE_TIME'
	| 'DEVICE_ID'
	| 'DEVICE_NAME'
	| 'DOWNLOAD_DATE_TIME'
	| 'GENERAL'
	| 'GEOGRAPHICAL_LOCATION'
	| 'PRIOR_DIGITAL_GOODS_TRANSACTION_ARN'
	| 'PRIOR_DIGITAL_GOODS_TRANSACTION_DATE_TIME'
	| 'PRIOR_DIGITAL_GOODS_TRANSACTION_ID'
	| 'PRIOR_NON_DISPUTED_TRANSACTION_ARN'
	| 'PRIOR_NON_DISPUTED_TRANSACTION_DATE_TIME'
	| 'PRIOR_NON_DISPUTED_TRANSACTION_EMAIL_ADDRESS'
	| 'PRIOR_NON_DISPUTED_TRANSACTION_ID'
	| 'PRIOR_NON_DISPUTED_TRANSACTION_IP_ADDRESS'
	| 'PRIOR_NON_DISPUTED_TRANSACTION_PHONE_NUMBER'
	| 'PRIOR_NON_DISPUTED_TRANSACTION_PHYSICAL_ADDRESS'
	| 'PURCHASER_EMAIL_ADDRESS'
	| 'PURCHASER_IP_ADDRESS'
	| 'PURCHASER_NAME'
	| 'RECURRING_TRANSACTION_ARN'
	| 'RECURRING_TRANSACTION_DATE_TIME'
	| 'RECURRING_TRANSACTION_ID'
	| 'REFUND_ID'
	| 'TRACKING_NUMBER';

/** Transaction input fields for searching for disputes. */
export type BraintreeDisputeTransactionSearchInputInput = {
	/** Find disputes for a transaction id or ids. */
	transactionId?: BraintreeSearchValueInputInput;
	/** Find disputes for a customer id or ids. */
	customerId?: BraintreeSearchValueInputInput;
	/** Find disputes with a given transaction source. */
	transactionSource?: BraintreeSearchTransactionSourceInputInput;
	/** Find disputes on transactions charging payment methods of the given type. */
	paymentMethodSnapshotType?: BraintreeSearchPaymentMethodSnapshotTypeInputInput;
	/** Find disputes on transactions created by a third party via the Grant API using a given OAuth application client ID. */
	facilitatorOAuthApplicationClientId?: BraintreeSearchValueInputInput;
	/** Find disputes by the transaction's disbursement date. */
	disbursementDate?: BraintreeSearchDateInputInput;
	/** Find disputes on transactions associated with a merchant account ID or IDs. */
	merchantAccountId?: BraintreeSearchDisputeMerchantAccountIdInputInput;
};

/** Type of dispute. */
export type BraintreeDisputeTypeInput =
	| 'CHARGEBACK'
	| 'PRE_ARBITRATION'
	| 'RETRIEVAL';

/** Input fields for an EMV card. */
export type BraintreeEmvCardInputInput = {
	/** EMV data. */
	emvData?: string;
};

/** Top-level input fields used for risk evaluation of a transaction. */
export type BraintreeEvaluateTransactionRiskInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of a credit card payment method to be authorized. */
	paymentMethodId: string;
	/** Input fields used to define a transaction for risk evaluation. */
	transaction: BraintreeTransactionRiskEvaluateInputInput;
};

/** Input to generate the exchange rate quote. */
export type BraintreeExchangeRateQuoteInputInput = {
	/** The currency code from which the exchange rate will be used to convert to the `quoteCurrency`. */
	baseCurrency: BraintreeJsonValue;
	/** The currency code to which the exchange rate will be used to convert from `baseCurrency`. */
	quoteCurrency: BraintreeJsonValue;
	/** The amount in the `baseCurrency` to be converted to the `quoteCurrency`. If this is provided, the result will include the converted amount properly rounded. */
	baseAmount?: string;
	/** A percentage added into the exchange rate. This allows the merchant to settle for more than the quoted `tradeRate`. */
	markup?: BraintreeJsonValue;
};

/** Input fields for external Payment status. */
export type BraintreeExternalPaymentResponseInputInput = {
	/** Status of the payment. */
	status: BraintreeExternalPaymentStatusInput;
	/** Reason for the status of this payment. */
	reason?: string;
};

/** The type of payment status returned by external processors. */
export type BraintreeExternalPaymentStatusInput =
	| 'DECLINE'
	| 'ERROR'
	| 'REJECTED'
	| 'SUCCESS';

/** The name of the payment service provider processing the transaction. */
export type BraintreeExternalProcessorInput =
	| 'ACI_WORLDWIDE'
	| 'ADYEN'
	| 'AIB_MERCHANT_SERVICES'
	| 'AMAZON_PAY'
	| 'AUTHORIZE_NET'
	| 'AUTOPAY'
	| 'BAMBORA'
	| 'BANK_OF_AMERICA_MERCHANT_SERVICES'
	| 'BARCLAYCARD_PAYMENTS'
	| 'BUCKAROO'
	| 'CHASE'
	| 'CHECKOUT_COM'
	| 'CM_COM'
	| 'COMPUTOP'
	| 'ECOMMPAY'
	| 'ELAVON'
	| 'EMERCHANTPAY'
	| 'FIS'
	| 'FISERV'
	| 'GETNET'
	| 'GLOBAL_PAYMENTS'
	| 'GOCARDLESS'
	| 'HEARTLAND_PAYMENT_SYSTEMS'
	| 'HELCIM'
	| 'MOLLIE'
	| 'MONERIS'
	| 'MULTISAFEPAY'
	| 'NEXI_GROUP'
	| 'NUVEI'
	| 'OPAYO'
	| 'PAYONE'
	| 'PAYSAFE'
	| 'PAYU'
	| 'PPRO'
	| 'PRIORITY_TECHNOLOGY'
	| 'PRZELEWY24'
	| 'RAPYD'
	| 'REDSYS'
	| 'SHIFT4_PAYMENTS'
	| 'SQUARE'
	| 'STRIPE'
	| 'TRUSTLY'
	| 'TRUST_PAYMENTS'
	| 'TSYS'
	| 'UNZER'
	| 'VERIFONE_2CHECKOUT'
	| 'WELLS_FARGO_MERCHANT_SERVICES'
	| 'WORLDLINE'
	| 'WORLDPAY';

/** Input fields for external processor response. */
export type BraintreeExternalProcessorResponseInputInput = {
	/** AVS verification response code. */
	avsResponseCode?: BraintreeAvsCvvResponseCodeInput;
	/** CVV verification response code. */
	cvvResponseCode?: BraintreeAvsCvvResponseCodeInput;
};

/** A credit card's association with an external vault. */
export type BraintreeExternalVaultStatusInput = 'VAULTED' | 'WILL_VAULT';

/** Top-level input fields for finalizing a dispute. */
export type BraintreeFinalizeDisputeInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the dispute to be finalized. */
	disputeId: string;
};

/** Fraud Protection custom field name/value pairs. Used to pass arbitrary data to Fraud Protection for rule evaluation. No field definition is required up-front. */
export type BraintreeFraudProtectionCustomFieldInputInput = {
	/** Name for the custom field. Maximum 255 characters. */
	name: BraintreeJsonValue;
	/** Value for the custom field. Maximum 255 characters. */
	value: string;
};

/** The unit of time for the interval which the payment is charged in a recurring billing plan. */
export type BraintreeFrequencyUnitInput = 'DAY' | 'MONTH' | 'WEEK' | 'YEAR';

/** Input for generating a URL for editing a funding instrument details. */
export type BraintreeGenerateEditFundingInstrumentUrlInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The vaulted billing agreement id. */
	vaultedBillingAgreementId: string;
	/** URL for redirecting back to merchant app or website on the client. */
	returnUrl: BraintreeJsonValue;
	/** URL for redirect back to merchant app on the client indicating unsuccessful approval. */
	cancelUrl: BraintreeJsonValue;
	/** PayPal Risk correlation ID (also known as the Client Metadata ID). */
	paypalRiskCorrelationId?: string;
};

/** Input to generate a list of exchange rate quotes. */
export type BraintreeGenerateExchangeRateQuoteInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Base and quote currency combinations for which the quote will be generated. */
	quotes: Array<BraintreeExchangeRateQuoteInputInput>;
};

/** Input for the idsFromLegacyIds query. */
export type BraintreeIdsFromLegacyIdsInputInput = {
	/** The list of legacy ID and type pairs to resolve. Min: 1 Max: 50. */
	ids: Array<BraintreeLegacyIdElementsInputInput>;
};

/** Input fields for creating an in-store authorization. */
export type BraintreeInStoreAuthorizationInputInput = {
	/** Billing amount of the request. This value must be greater than 0, and must match the currency format of the merchant account. This can only contain numbers and one decimal point (e.g. x.xx). Can't be greater than the maximum allowed by the processor. */
	amount: string;
	/** Merchant account ID used to process the transaction. Currency is also determined by merchant account ID. If no merchant account ID is specified, we will use your default merchant account. */
	merchantAccountId?: string;
	/** Additional information about the transaction. On PayPal transactions, this field maps to the PayPal invoice number. PayPal invoice numbers must be unique in your PayPal business account. Maximum 255 characters or 127 for PayPal transactions. */
	orderId?: string;
	/** Collection of custom field/value pairs. You must [set up each custom field in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#creating-a-custom-field) prior to passing it with a request. */
	customFields?: Array<BraintreeCustomFieldInputInput>;
	/** Fields used to define what will appear on a customer's bank statement for a specific purchase. */
	descriptor?: BraintreeTransactionDescriptorInputInput;
	/** If charging a single-use payment method, optional ID of a customer to associate the transaction with. If vaulting the single-use payment method, this customer will be associated with the resulting multi-use payment method. */
	customerId?: string;
	/** When a single-use payment method is used to create this transaction, it can be automatically stored in the vault after transacting. If this field is left blank, the single-use payment method will not be vaulted. */
	vaultPaymentMethodAfterTransacting?: BraintreeVaultPaymentMethodAfterTransactingInputInput;
	/** For partners and shopping carts only. If you are a shopping cart provider or other Braintree partner, pass a string identifier for your service. For PayPal transactions, this maps to paypal.bn_code. */
	channel?: string;
	/** Industry data information. Only one of the three sub-input fields can be provided. */
	industry?: BraintreeTransactionIndustryInputInput;
	/** Controls whether to allow partial authorizations (or "partial approvals") for this transaction. Defaults to false. */
	acceptPartialAuthorization?: boolean;
	/** This field denotes the nature or characteristic of a transaction, including whether it is initiated by the merchant or the customer. */
	paymentInitiator?: BraintreeInStorePaymentInitiatorInput;
};

/** The type of background style on an in-store reader. */
export type BraintreeInStoreBackgroundStyleInput = 'PRIMARY' | 'SECONDARY';

/** Input fields for a choice on an in-store reader. */
export type BraintreeInStoreChoiceInputInput = {
	/** The primary text of the choice to be displayed on the in-store reader, with a maximum of 35 characters. */
	primaryText: string;
	/** The secondary text of the choice to be displayed on the in-store reader, with a maximum of 35 characters. */
	secondaryText?: string;
	/** The background style of the choice. Defaults to PRIMARY. */
	style?: BraintreeInStoreBackgroundStyleInput;
};

/** Input fields for creating an in-store credit card refund. */
export type BraintreeInStoreCreditCardRefundOptionsInputInput = {
	/** The refund date and time as reported by the in-store payment terminal. */
	paymentInitiatedAt?: BraintreeJsonValue;
	/** Merchant Category Code (MCC) used to classify the type of business associated with this transaction. Defaults to merchant account's configured MCC unless explicitly overridden during transaction creation. */
	merchantCategoryCode?: BraintreeJsonValue;
};

/** Input fields for creating an in-store transaction by authorizing or charging a credit card. */
export type BraintreeInStoreCreditCardTransactionOptionsInputInput = {
	/** The transaction date and time as reported by the in-store payment terminal. */
	paymentInitiatedAt?: BraintreeJsonValue;
};

/** Input fields for an individual display item on an in-store reader. */
export type BraintreeInStoreDisplayItemInputInput = {
	/** The display item type to be displayed on the in-store reader. */
	kind: BraintreeDisplayItemTypeInput;
	/** The display item text to be displayed on the in-store reader. 35 character maximum. */
	description?: string;
	/** The number of units for a CHARGE or DISCOUNT item. Must be greater than 0. */
	quantity?: number;
	/** The total amount of a CHARGE or DISCOUNT item. */
	amount?: string;
};

/** Input fields for an in-store Location Address. */
export type BraintreeInStoreLocationAddressInputInput = {
	/** The street address. */
	streetAddress: string;
	/** Extended address information, such as an apartment or suite number. */
	extendedAddress?: string;
	/** Locality/city. */
	locality: string;
	/** State or province. */
	region: string;
	/** Postal code in any country's format, otherwise known as CAP, CEP, Eircode, NPA, PIN, PLZ, or ZIP code. */
	postalCode: string;
	/** Country code for the address. */
	countryCode: string;
};

/** Input fields for searching an in-store location address. If multiple fields are specified, location addresses will be returned which meet all of the specified criteria. */
export type BraintreeInStoreLocationAddressSearchInputInput = {
	/** Find in-store locations with a given street address (case-insensitive). */
	streetAddress?: BraintreeSearchTextValueInputInput;
	/** Find in-store locations with a given extended address (case-insensitive). */
	extendedAddress?: BraintreeSearchTextValueInputInput;
	/** Find in-store locations with a given locality (case-insensitive). */
	locality?: BraintreeSearchTextValueInputInput;
	/** Find in-store locations with a given region (case-insensitive). */
	region?: BraintreeSearchTextValueInputInput;
	/** Find in-store locations with a given postal code. */
	postalCode?: BraintreeSearchTextValueInputInput;
};

/** Input fields for an in-store Location Address update. */
export type BraintreeInStoreLocationAddressUpdateInputInput = {
	/** The street address. */
	streetAddress?: string;
	/** Extended address information, such as an apartment or suite number. */
	extendedAddress?: string;
	/** Locality/city. */
	locality?: string;
	/** State or province. */
	region?: string;
	/** Postal code in any country's format, otherwise known as CAP, CEP, Eircode, NPA, PIN, PLZ, or ZIP code. */
	postalCode?: string;
	/** Country code for the address. */
	countryCode?: string;
};

/** Input fields for searching an in-store location. If multiple fields are specified, locations will be returned which meet all of the specified criteria. */
export type BraintreeInStoreLocationConditionInputInput = {
	/** Find in-store locations with a given ID or IDs. */
	id?: BraintreeSearchValueInputInput;
	/** Find in-store locations with a given name (case-insensitive). */
	name?: BraintreeSearchTextValueInputInput;
	/** Find in-store locations with a given internal name (case-insensitive). */
	internalName?: BraintreeSearchTextValueInputInput;
	/** Find in-store locations with a given address. */
	address?: BraintreeInStoreLocationAddressSearchInputInput;
};

/** Fields required for an instore location. */
export type BraintreeInStoreLocationInputInput = {
	/** The publicly visible label of this Location. */
	name: string;
	/** Name assigned by the merchant to uniquely identify this Location. */
	internalName: string;
	/** The address of the in-store Location. */
	address: BraintreeInStoreLocationAddressInputInput;
	/** The PayPal account ID to which this Location will be added. */
	payerId?: string;
	/** Whether QR code payments will be enabled for this location. */
	enableQRCodePayments: boolean;
};

/** Input fields for searching in-store locations. */
export type BraintreeInStoreLocationSearchInputInput = {
	/** Find in-store locations which meet any of the specified conditions. */
	conditionsIn?: Array<BraintreeInStoreLocationConditionInputInput>;
};

/** Fields required to update an in-store location. */
export type BraintreeInStoreLocationUpdateInputInput = {
	/** The publicly visible label of this location. */
	name?: string;
	/** Name assigned by the merchant to uniquely identify this location. */
	internalName?: string;
	/** The address of the location. */
	address?: BraintreeInStoreLocationAddressUpdateInputInput;
	/** The PayPal account ID to which this location will be added. */
	payerId?: string;
	/** Whether QR code payments will be enabled for this location. */
	enableQRCodePayments?: boolean;
};

/** The nature or characteristic of a transaction, including whether it is initiated by the merchant or the customer. */
export type BraintreeInStorePaymentInitiatorInput = 'ESTIMATED';

/** The alignment of the content when printed on the in-store reader. */
export type BraintreeInStorePrintAlignmentInput = 'CENTER' | 'LEFT' | 'RIGHT';

/** Input fields for content to be printed on the in-store reader. */
export type BraintreeInStorePrintContentInputInput = {
	/** The text content to be printed. */
	text?: BraintreeInStorePrintTextInputInput;
	/** The image content to be printed. */
	image?: BraintreeInStorePrintImageInputInput;
};

/** Input fields for image content to be printed on the in-store reader. */
export type BraintreeInStorePrintImageInputInput = {
	/** The base64-encoded string representation of the image. The image must be in PNG format and cannot exceed 76,800 bytes in size. */
	value: string;
	/** A boolean flag indicating whether this is the last item on the current line. Defaults to `true`. Also, it offers the option for the caller to print two or more items side-by-side. */
	endOfLineFlag?: boolean;
	/** The alignment of the image on the printed paper. Defaults to `CENTER`. */
	alignment?: BraintreeInStorePrintAlignmentInput;
};

/** The decoration of the text on an in-store reader. */
export type BraintreeInStorePrintTextDecorationInput =
	| 'LINE_THROUGH'
	| 'NORMAL'
	| 'OVERLINE'
	| 'UNDERLINE';

/** The font style of the text on an in-store reader. */
export type BraintreeInStorePrintTextFontStyleInput = 'ITALIC' | 'NORMAL';

/** The font weight of the text on an in-store reader. */
export type BraintreeInStorePrintTextFontWeightInput = 'BOLD' | 'NORMAL';

/** Input fields for text content to be printed on the in-store reader. */
export type BraintreeInStorePrintTextInputInput = {
	/** The text value to be printed. */
	value: string;
	/** A boolean flag indicating whether this is the last item on the current line. Defaults to `true`. */
	endOfLineFlag?: boolean;
	/** The alignment of the text on the printed paper. Defaults to `CENTER`. */
	alignment?: BraintreeInStorePrintAlignmentInput;
	/** The decoration of the text. Defaults to `NORMAL`. */
	textDecoration?: BraintreeInStorePrintTextDecorationInput;
	/** The font weight of the text. Defaults to `NORMAL`. */
	fontWeight?: BraintreeInStorePrintTextFontWeightInput;
	/** The font style of the text. Defaults to `NORMAL`. */
	fontStyle?: BraintreeInStorePrintTextFontStyleInput;
	/** The font size of the text. Defaults to `24`. */
	fontSize?: number;
};

/** Input fields for searching an in-store reader. If multiple fields are specified, only readers that meet all of the specified criteria will be returned. */
export type BraintreeInStoreReaderConditionInputInput = {
	/** Find in-store readers with a given ID or IDs. */
	id?: BraintreeSearchValueInputInput;
	/** Find in-store readers with a given name. Note: Field is case insensitive. */
	name?: BraintreeSearchTextValueInputInput;
	/** Find in-store readers with a given reader status. */
	status?: BraintreeReaderStatusInput;
	/** Find in-store readers with a given software version. Note: Field is case insensitive. */
	softwareVersion?: BraintreeSearchTextValueInputInput;
	/** Find in-store readers with a given model. Note: Field is case insensitive. */
	model?: BraintreeSearchTextValueInputInput;
	/** Find in-store readers with a given serial number. Note: Field is case insensitive. */
	serialNumber?: BraintreeSearchTextValueInputInput;
	/** Find in-store readers with a given location. */
	location?: Array<BraintreeInStoreLocationConditionInputInput>;
};

/** The alignment of the text when displayed on the in-store reader. */
export type BraintreeInStoreReaderDisplayAlignmentInput = 'CENTER' | 'LEFT';

/** Input fields for searching for in-store readers. */
export type BraintreeInStoreReaderSearchInputInput = {
	/** Find in-store readers which meet any of the specified conditions. */
	conditionsIn?: Array<BraintreeInStoreReaderConditionInputInput>;
};

/** Fields that are reader specific for pairing a reader. */
export type BraintreeInStoreReaderSetupInputInput = {
	/** In-Store Location to attach Reader to. */
	locationId: string;
	/** Name given to the Reader. */
	name?: string;
};

/** The type of text prompt on the in-store reader. If any of the SENSITIVE values are selected, the input characters will be masked on the device display. */
export type BraintreeInStoreReaderTextPromptTypeInput =
	| 'ALPHANUMERIC'
	| 'NUMERIC'
	| 'SENSITIVE_ALPHANUMERIC'
	| 'SENSITIVE_NUMERIC';

/** Input fields for creating an in-store transaction. */
export type BraintreeInStoreRefundInputInput = {
	/** Refund amount of the request. This value must be greater than 0, and must match the currency format of the merchant account. This can only contain numbers and one decimal point (e.g. x.xx). Can't be greater than the maximum allowed by the processor. */
	amount: string;
	/** Merchant account ID used to process the refund. Currency is also determined by merchant account ID. If no merchant account ID is specified, we will use your default merchant account. */
	merchantAccountId?: string;
	/** Additional information about the refund. On PayPal refunds, this field maps to the PayPal invoice number. PayPal invoice numbers must be unique in your PayPal business account. Maximum 255 characters or 127 for PayPal refunds. */
	orderId?: string;
	/** Collection of custom field/value pairs. You must [set up each custom field in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#creating-a-custom-field) prior to passing it with a request. */
	customFields?: Array<BraintreeCustomFieldInputInput>;
	/** Fields used to define what will appear on a customer's bank statement for a specific purchase. */
	descriptor?: BraintreeTransactionDescriptorInputInput;
};

/** Input fields for creating an in-store transaction. */
export type BraintreeInStoreTransactionInputInput = {
	/** Billing amount of the request. This value must be greater than 0, and must match the currency format of the merchant account. This can only contain numbers and one decimal point (e.g. x.xx). Can't be greater than the maximum allowed by the processor. */
	amount: string;
	/** Merchant account ID used to process the transaction. Currency is also determined by merchant account ID. If no merchant account ID is specified, we will use your default merchant account. */
	merchantAccountId?: string;
	/** Additional information about the transaction. On PayPal transactions, this field maps to the PayPal invoice number. PayPal invoice numbers must be unique in your PayPal business account. Maximum 255 characters or 127 for PayPal transactions. */
	orderId?: string;
	/** Collection of custom field/value pairs. You must [set up each custom field in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#creating-a-custom-field) prior to passing it with a request. */
	customFields?: Array<BraintreeCustomFieldInputInput>;
	/** Fields used to define what will appear on a customer's bank statement for a specific purchase. */
	descriptor?: BraintreeTransactionDescriptorInputInput;
	/** If charging a single-use payment method, optional ID of a customer to associate the transaction with. If vaulting the single-use payment method, this customer will be associated with the resulting multi-use payment method. */
	customerId?: string;
	/** When a single-use payment method is used to create this transaction, it can be automatically stored in the vault after transacting. If this field is left blank, the single-use payment method will not be vaulted. */
	vaultPaymentMethodAfterTransacting?: BraintreeVaultInStorePaymentMethodAfterTransactingInputInput;
	/** For partners and shopping carts only. If you are a shopping cart provider or other Braintree partner, pass a string identifier for your service. For PayPal transactions, this maps to paypal.bn_code. */
	channel?: string;
	/** A purchase order identification value you associate with this transaction. *Required for Level 2 processing*. */
	purchaseOrderNumber?: string;
	/** Tax information about the transaction. *Required for Level 2 processing*. */
	tax?: BraintreeTransactionTaxInputInput;
	/** Shipping information. *Required for Level 3 processing*. */
	shipping?: BraintreeTransactionShippingInputInput;
	/** Discount amount that was included in the total transaction amount. Does not add to the total amount the payment method will be charged. This value can't be negative. Please note that this field is not used on PayPal transactions. *Required for Level 3 processing*. */
	discountAmount?: string;
	/** Line items for this transaction. Up to 249 line items may be specified. *Required for Level 3 processing*. */
	lineItems?: Array<BraintreeTransactionLineItemInputInput>;
	/** Industry data information. Only one of the three sub-input fields can be provided. */
	industry?: BraintreeTransactionIndustryInputInput;
	/** Controls whether to allow partial authorizations (or "partial approvals") for this transaction. Defaults to false. */
	acceptPartialAuthorization?: boolean;
};

/** Input fields for industry data additional charges. */
export type BraintreeIndustryAdditionalChargeInputInput = {
	/** The kind of charge. */
	kind: BraintreeIndustryAdditionalChargeTypeInput;
	/** The amount of the additional charge. */
	amount: string;
};

/** The type of additional charge for industry data. */
export type BraintreeIndustryAdditionalChargeTypeInput =
	| 'GIFT_SHOP'
	| 'LAUNDRY'
	| 'MINI_BAR'
	| 'OTHER'
	| 'RESTAURANT'
	| 'TELEPHONE';

/** Input fields for industry cruise data. */
export type BraintreeIndustryCruiseInputInput = {
	/** The cruise travel package. */
	travelPackage: BraintreeIndustryCruiseTravelPackageTypeInput;
	/** The date of cruise check in. */
	lodgingCheckInDate?: string;
	/** The date of cruise check out. */
	lodgingCheckOutDate?: string;
	/** The date of cruise departure. */
	departureDate?: string;
	/** The cruise lodging name. */
	lodgingName?: string;
};

/** The type of cruise travel package. */
export type BraintreeIndustryCruiseTravelPackageTypeInput =
	| 'CAR'
	| 'FLIGHT'
	| 'FLIGHT_AND_CAR'
	| 'OTHER';

/** Input fields for industry flight data. */
export type BraintreeIndustryFlightInputInput = {
	/** The passenger's first name. */
	passengerFirstName?: string;
	/** The passenger's last name. */
	passengerLastName?: string;
	/** The passenger's middle initial. */
	passengerMiddleInitial?: string;
	/** The passenger's title (e.g. Mr, Ms). */
	passengerTitle?: string;
	/** The passenger's date of birth. */
	dateOfBirth?: string;
	/** The passenger's nationality. */
	countryCode?: string;
	/** The day on which the tickets were issued. */
	issuedDate?: string;
	/** The travel agency's name. */
	travelAgencyName?: string;
	/** The travel agency's IATA code. */
	travelAgencyCode?: string;
	/** The primary ticket number. Maximum 15 characters. */
	ticketNumber?: string;
	/** The ticket issuer's IATA code. Maximum 4 characters. For airline, code is obtained from the Official Airline Guide or its equivalent. Required for Reduced Interchange. */
	issuingCarrierCode?: string;
	/** The code supplied by the customer using a purchase card. Maximum 17 characters. */
	customerCode?: string;
	/** The fare amount. */
	fareAmount?: string;
	/** The fee amount. */
	feeAmount?: string;
	/** The tax amount. */
	taxAmount?: string;
	/** Indicates if the ticket is restricted. */
	restrictedTicket: boolean;
	/** The date of check-in. */
	arrivalDate?: string;
	/** The address of the agency issuing the ticket. */
	ticketIssuerAddress?: BraintreeAddressInputInput;
	/** Identifies the different legs of travel. It can include up to 12 items. */
	legs?: Array<BraintreeIndustryFlightLegInputInput>;
};

/** Input fields for industry data legs. */
export type BraintreeIndustryFlightLegInputInput = {
	/** The conjunction ticket. Maximum 14 characters. */
	conjunctionTicket?: string;
	/** The ticket number issued when the ticket was exchanged. Maximum 15 characters. */
	exchangeTicket?: string;
	/** The coupon number. Exactly 1 character. */
	couponNumber?: string;
	/** The class of service's IATA code. Maximum 2 characters. */
	serviceClass?: string;
	/** The carrier's IATA code. Maximum 2 characters. */
	carrierCode?: string;
	/** The fare basis code. Maximum 15 characters. */
	fareBasisCode?: string;
	/** The flight number. Maximum 5 characters. */
	flightNumber?: string;
	/** The day of departure. */
	departureDate?: string;
	/** The departure airport's IATA code. Exactly 3 characters. */
	departureAirportCode?: string;
	/** The departure time in the 24-hour format HH:MM. */
	departureTime?: string;
	/** The arrival airport's IATA code. Exactly 3 characters. */
	arrivalAirportCode?: string;
	/** The arrival time in the 24-hour format HH:MM. */
	arrivalTime?: string;
	/** Indicates whether a stopover is permitted. */
	stopoverPermitted?: boolean;
	/** The fare amount. */
	fareAmount?: string;
	/** The fee amount. */
	feeAmount?: string;
	/** The tax amount. */
	taxAmount?: string;
	/** The notes or notations about endorsements or restrictions (e.g. NOT REFUNDABLE). */
	endorsementOrRestrictions?: string;
};

/** Input fields for industry lodging data. */
export type BraintreeIndustryLodgingInputInput = {
	/** The folio number assigned to the itemized statement assigned to this stay. Alphanumeric with a maximum of 12 characters. */
	folioNumber?: string;
	/** Customer check-in date. */
	checkInDate?: string;
	/** Customer check-out date. */
	checkOutDate?: string;
	/** Hotel daily room charge. */
	roomRate?: string;
	/** Hotel daily tax. */
	roomTax?: string;
	/** Indicates whether or not the customer checked in, rented a car, etc. It should be true when the guest did not show up for the reservation. */
	noShow?: boolean;
	/** This transaction is an advanced payment for a hotel stay. */
	advancedDeposit?: boolean;
	/** This property complies with the Hotel and Motel Fire Safety Act of 1990. */
	fireSafe?: boolean;
	/** The property's 10-digit phone number, consisting of digits (0-9), dashes (-), parentheses (()), and dots (.). Examples: (555)555-1234, 555-555-1234. */
	propertyPhone?: string;
	/** The list of additional charges for the hotel stay. */
	additionalCharges?: Array<BraintreeIndustryAdditionalChargeInputInput>;
};

/** A legacy ID paired with its type, used for batch ID lookup. */
export type BraintreeLegacyIdElementsInputInput = {
	/** The legacy ID. */
	legacyId: string;
	/** The type of the legacy ID. */
	type: BraintreeLegacyIdTypeInput;
};

/** The type of object the legacy ID represents when converting it to a global ID. */
export type BraintreeLegacyIdTypeInput =
	| 'CUSTOMER'
	| 'DISPUTE'
	| 'MERCHANT_ACCOUNT_APPLICATION'
	| 'PAYMENT_CONTEXT'
	| 'PAYMENT_METHOD'
	| 'RECURRING_BILLING_SUBSCRIPTION'
	| 'RECURRING_BILLING_SUBSCRIPTION_PLAN'
	| 'RECURRING_BILLING_SUBSCRIPTION_PLAN_ADD_ON'
	| 'RECURRING_BILLING_SUBSCRIPTION_PLAN_DISCOUNT'
	| 'REFUND'
	| 'TRANSACTION'
	| 'US_BANK_ACCOUNT_VERIFICATION'
	| 'VERIFICATION';

/** UPC(Universal Product Code) of a line item. */
export type BraintreeLineItemUpcInputInput = {
	/** UPC code for the item. Minimum 6 characters, maximum 17 characters. */
	upcCode: string;
	/** UPC type for the item. */
	upcType: BraintreeUpcTypeInput;
};

/** Input fields for local payment addresses. */
export type BraintreeLocalPaymentAddressInputInput = {
	/** The street address. */
	streetAddress?: string;
	/** Extended address information, such as an apartment or suite number. */
	extendedAddress?: string;
	/** Locality/city. */
	locality?: string;
	/** State or province. */
	region?: string;
	/** Postal code in any country's format, otherwise known as CAP, CEP, Eircode, NPA, PIN, PLZ, or ZIP code. */
	postalCode?: string;
	/** Country code for the address. */
	countryCode?: string;
};

/** Input fields for local payment context. */
export type BraintreeLocalPaymentContextInputInput = {
	/** The order id of the eventual Braintree transaction and the order number of the local payment context. Maximum 127 characters. */
	orderId?: string;
	/** The amount of the local payment. */
	amount: BraintreeMonetaryAmountInputInput;
	/** The type of local payment. */
	type: BraintreeLocalPaymentMethodTypeInput;
	/** The country code of the local payment. For local payments supported in multiple countries, this value may determine which banks are presented to the customer. */
	countryCode?: string;
	/** The language in which to localize the error-related strings. */
	locale?: BraintreeJsonValue;
	/** The URL where the customer is redirected to after the customer approves the payment. */
	returnUrl: string;
	/** The URL where the customer is redirected to after the customer cancels the payment. */
	cancelUrl: string;
	/** ID of the PayPal merchant account that will be used when charging this payment method. */
	merchantAccountId?: string;
	/** The payer's information. */
	payerInfo: BraintreeLocalPaymentPayerInfoInputInput;
	/** Overrides the default date at which the local payment context will expire. MULTIBANCO is not overridable. */
	expiryDate?: string;
};

/** A value identifying the type of regional payment method. */
export type BraintreeLocalPaymentMethodTypeInput =
	| 'ALIPAY'
	| 'BANCOMATPAY'
	| 'BANCONTACT'
	| 'BIZUM'
	| 'BLIK'
	| 'BLIK_PAY_LATER'
	| 'BOLETOBANCARIO'
	| 'CRYPTO'
	| 'EPS'
	| 'GIROPAY'
	| 'GRABPAY'
	| 'IDEAL'
	| 'KLARNA'
	| 'MBWAY'
	| 'MULTIBANCO'
	| 'MYBANK'
	| 'OXXO'
	| 'OXXO_PAY'
	| 'P24'
	| 'PAYU'
	| 'PAY_UPON_INVOICE'
	| 'PIX_INTERNATIONAL'
	| 'SATISPAY'
	| 'SEPA'
	| 'SKRILL'
	| 'SOFORT'
	| 'SWISH'
	| 'TRUSTLY'
	| 'TWINT'
	| 'VERKKOPANKKI'
	| 'VIPPS'
	| 'WECHAT_PAY';

/** Input fields for the payer of a local payment. */
export type BraintreeLocalPaymentPayerInfoInputInput = {
	/** The payer's given (first) name. */
	givenName: string;
	/** The payer's surname (last name). */
	surname: string;
	/** The payer's email. */
	email?: BraintreeJsonValue;
	/** The payer's phone number. */
	phoneNumber?: string;
	/** The country code for the payer's phone number. */
	phoneCountryCode?: string;
	/** The payer's shipping address. */
	shippingAddress?: BraintreeLocalPaymentAddressInputInput;
	/** The payer's billing address. */
	billingAddress?: BraintreeLocalPaymentAddressInputInput;
};

/** Input fields for a magstripe card. */
export type BraintreeMagstripeCardInputInput = {
	/** Magstripe data. */
	magstripeData?: string;
};

/** Input fields representing an amount with currency. */
export type BraintreeMonetaryAmountInputInput = {
	/** The amount of money, either a whole number or a number with up to 3 decimal places. */
	value: string;
	/** The currency code for the monetary amount. */
	currencyCode: BraintreeJsonValue;
};

/** Input fields for searching for a transaction or refund amount. */
export type BraintreeMonetaryAmountSearchInputInput = {
	/** Find transactions for a given amount. */
	value?: BraintreeSearchRangeInputInput;
	/** Find transactions with a given currency. */
	currencyCode?: BraintreeSearchTextInputInput;
};

/** Input fields for a network tokenized card. */
export type BraintreeNetworkTokenInputInput = {
	/** A one-time-use string generated by the token requester to validate the transaction. This input is required when the origin it not NETWORK_TOKEN. */
	cryptogram?: string;
	/** A two-digit string that should be passed along in the authorization message. */
	eCommerceIndicator?: BraintreeJsonValue;
	/** A two-digit string representing the expiration month of the DPAN. */
	expirationMonth: BraintreeJsonValue;
	/** A four-digit string representing the expiration year of the DPAN. */
	expirationYear: BraintreeJsonValue;
	/** The card number used in processing. This is a device PAN (DPAN), not the backing card number (FPAN). */
	number: BraintreeJsonValue;
	/** Additional information about a network token. */
	originDetails: BraintreeNetworkTokenOriginDetailsInputInput;
};

/** The source of the network token. */
export type BraintreeNetworkTokenOriginInput =
	| 'APPLE_PAY'
	| 'GOOGLE_PAY'
	| 'NETWORK_TOKEN';

/** Information about the network token, such as the origin of the network token, source card details, and other token requestor data. */
export type BraintreeNetworkTokenOriginDetailsInputInput = {
	/** The origin of the network token. */
	origin: BraintreeNetworkTokenOriginInput;
	/** A string, suitable for display, that describes the backing card. */
	sourceCardDescription?: string;
	/** The last 4 digits of the backing card number (FPAN). */
	sourceCardLast4?: BraintreeJsonValue;
	/** The card type of the backing card. */
	sourceCardType?: BraintreeCreditCardBrandCodeInput;
	/** The token requestor ID of the entity that generated this network token. */
	tokenRequestorId?: string;
	/** The transaction ID for this network token. */
	transactionId?: string;
};

/** Input fields for non-instant local payment context. */
export type BraintreeNonInstantLocalPaymentContextInputInput = {
	/** The order id of the eventual Braintree transaction and the invoice number of the local payment context. Maximum 127 characters. */
	orderId?: string;
	/** The amount of the local payment. */
	amount: BraintreeMonetaryAmountInputInput;
	/** The type of the non-instant local payment. */
	type: BraintreeNonInstantLocalPaymentMethodTypeInput;
	/** The country code of the local payment. For local payments supported in multiple countries, this value may determine which banks are presented to the customer. */
	countryCode?: string;
	/** The language tag for the language in which to localize the error-related strings. */
	locale?: BraintreeJsonValue;
	/** The URL where the customer is redirected after the customer approves the payment. */
	returnUrl: string;
	/** The URL where the customer is redirected after the customer cancels the payment. */
	cancelUrl: string;
	/** ID of the PayPal merchant account that will be used when charging this payment method. */
	merchantAccountId?: string;
	/** The payer's information. */
	payerInfo: BraintreeLocalPaymentPayerInfoInputInput;
	/** Overrides the default date at which the local payment context will expire. MULTIBANCO is not overridable. */
	expiryDate?: string;
};

/** A value identifying the type of non-instant regional payment method. */
export type BraintreeNonInstantLocalPaymentMethodTypeInput =
	| 'BOLETOBANCARIO'
	| 'MULTIBANCO'
	| 'OXXO'
	| 'OXXO_PAY'
	| 'TRUSTLY';

/** Input fields for pairing an in store reader. */
export type BraintreePairInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Code displayed on Reader during pairing. */
	userCode: string;
	/** Inputs for Reader. */
	reader: BraintreeInStoreReaderSetupInputInput;
};

/** Top-level input fields for capturing outstanding funds authorized by a transaction. */
export type BraintreePartialCaptureTransactionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of the original authorized transaction to be partially captured. */
	transactionId: string;
	/** Input fields for the capture, with details that will define the resulting capture transaction. */
	transaction?: BraintreePartialCaptureTransactionOptionsInputInput;
};

/** Input fields for the capture, with details that will define the resulting capture transaction. */
export type BraintreePartialCaptureTransactionOptionsInputInput = {
	/** The amount to capture on the transaction against the parent authorization transaction. Must be greater than 0. You can perform multiple partial capture transactions as long as the cumulative amount of those transactions is less than or equal to the amount authorized by the parent transaction.… */
	amount: string;
	/** Discount amount that was included in the total transaction amount. Does not add to the total amount the payment method will be charged. This value can't be negative. Please note that this field is not on PayPal transactions. *Required for Level 3 processing*. */
	discountAmount?: string;
	/** Input to specify current partial capture is the final one for parent authorized transaction. */
	finalCapture?: boolean;
	/** Line items for this transaction. Up to 249 line items may be specified. *Required for Level 3 processing*. */
	lineItems?: Array<BraintreeTransactionLineItemInputInput>;
	/** Additional information about the transaction. On PayPal transactions, this field maps to the PayPal invoice number. PayPal invoice numbers must be unique in your PayPal business account. Maximum 255 characters or 127 for PayPal transactions. If specified, this will update the existing order ID… */
	orderId?: string;
	/** A purchase order identification value you associate with this transaction. *Required for Level 2 processing*. */
	purchaseOrderNumber?: string;
	/** Shipping information. *Required for Level 3 processing*. */
	shipping?: BraintreeTransactionShippingInputInput;
	/** Tax information about the transaction. *Required for Level 2 processing*. */
	tax?: BraintreeTransactionTaxInputInput;
	/** Fields used to define what will appear on a customer's bank statement for a specific purchase. If specified, this will update the existing descriptor on the transaction. */
	descriptor?: BraintreeTransactionDescriptorInputInput;
	/** Industry data information. Only one of the three sub-input fields can be provided. */
	industry?: BraintreeTransactionIndustryInputInput;
};

/** Input for identifying a PayPal account. */
export type BraintreePayPalAccountInputInput = {
	/** The unique PayPal ID of the PayPal account. */
	payerId?: string;
};

/** Input fields used to specify the breakdown of a transaction's total amount. */
export type BraintreePayPalAmountBreakDownInputInput = {
	/** The total amount for all the line items, including charges from billing plan, before any discounts or taxes. */
	itemTotal?: string;
	/** The amount charged for the shipping. */
	shipping?: string;
	/** The handling charges applied to the transaction. */
	handling?: string;
	/** The total tax applied to the transaction. */
	taxTotal?: string;
	/** The insurance cost associated with the transaction. */
	insurance?: string;
	/** The discount applied to the shipping for the transaction. */
	shippingDiscount?: string;
	/** The total discount applied to the transaction. */
	discount?: string;
};

/** Input fields for enabling app switch from a merchant app directly to the PayPal app. */
export type BraintreePayPalAppSwitchContextInputInput = {
	/** Specifies details when the payment flow originates from a native mobile application. */
	nativeApp?: BraintreePayPalAppSwitchNativeAppInputInput;
	/** Specifies details when the payment flow originates from a mobile web browser. */
	mobileWeb?: BraintreePayPalAppSwitchMobileWebInputInput;
};

/** Input fields describing the mobile web environment initiating the checkout. */
export type BraintreePayPalAppSwitchMobileWebInputInput = {
	/** User Agent of the buyer's browser, used to detect device and browser details. */
	buyerUserAgent?: string;
	/** Type of the return flow from the PayPal app back to the merchant website after payment approval. */
	returnFlow?: BraintreePayPalAppSwitchReturnFlowInput;
};

/** Input fields describing the native application initiating the checkout. */
export type BraintreePayPalAppSwitchNativeAppInputInput = {
	/** OS of the buyer's device initiating the flow. */
	osType?: BraintreePayPalAppSwitchOsTypeInput;
	/** OS version running on the buyer's device. */
	osVersion?: string;
	/** The universal URL of the merchant's native app to which PayPal redirects the buyer after the buyer approves the payment. */
	returnAppUrl?: BraintreeJsonValue;
	/** The universal URL of the merchant's native app to which PayPal redirects the buyer after the buyer cancels the payment. */
	cancelAppUrl?: BraintreeJsonValue;
	/** A fallback URL scheme used to deep-link back to the merchant app when the universal/app link cannot be opened. The scheme must be allowlisted by Braintree. */
	fallbackUrlScheme?: string;
};

/** OS type of the buyer's device. */
export type BraintreePayPalAppSwitchOsTypeInput = 'ANDROID' | 'IOS' | 'OTHER';

/** Specifies how the buyer should be returned to the merchant website after approving the payment in the PayPal app. */
export type BraintreePayPalAppSwitchReturnFlowInput = 'AUTO' | 'MANUAL';

/** Expected business/pricing model for a billing agreement (Charge Patterns). */
export type BraintreePayPalBillingAgreementChargePatternInput =
	| 'DEFERRED'
	| 'IMMEDIATE'
	| 'RECURRING_POSTPAID'
	| 'RECURRING_PREPAID'
	| 'THRESHOLD_POSTPAID'
	| 'THRESHOLD_PREPAID';

/** Input fields for getting the billing agreement details. */
export type BraintreePayPalBillingAgreementDetailsInputInput = {
	/** The billing agreement token. */
	billingAgreementToken: string;
	/** Merchant Account ID. */
	merchantAccountId?: string;
};

/** Controls the experience in a PayPal billing agreement approval flow. */
export type BraintreePayPalBillingAgreementExperienceProfileInputInput = {
	/** Merchant brand name to be displayed on the PayPal approval pages. */
	brandName?: string;
	/** Specifies the PayPal page to display when a user lands on the PayPal site to complete the payment. */
	landingPageType?: BraintreePayPalLandingPageTypeInput;
	/** Locale of the PayPal payment approval experience. */
	locale?: BraintreeJsonValue;
	/** Presents the customer with either the Continue or Setup Now flow. Default is Continue flow if the field is not provided. */
	userAction?: BraintreePayPalBillingAgreementUserActionInput;
	/** Controls how the buyer's shipping address is handled during checkout. */
	shippingPreference?: BraintreePayPalShippingPreferenceInput;
};

/** Input fields for a PayPal account to be vaulted. */
export type BraintreePayPalBillingAgreementInputInput = {
	/** The Billing Agreement token. */
	billingAgreementToken: string;
};

/** User action type for PayPal billing agreements. */
export type BraintreePayPalBillingAgreementUserActionInput =
	| 'CONTINUE'
	| 'SETUP_NOW';

/** Controls the experience in a PayPal approval flow. */
export type BraintreePayPalExperienceProfileInputInput = {
	/** Merchant brand name to be displayed on the PayPal approval pages. */
	brandName?: string;
	/** Specifies the PayPal page to display when a user lands on the PayPal site to complete the payment. */
	landingPageType?: BraintreePayPalLandingPageTypeInput;
	/** Locale of the PayPal payment approval experience. */
	locale?: BraintreeJsonValue;
	/** Presents the customer with either the Continue or Pay Now (COMMIT) checkout flow. Default is Continue flow if the field is not provided. */
	userAction?: BraintreePayPalUserActionInput;
	/** Indicates the contact information preferred by the customers. */
	contactPreference?: BraintreePayPalUserContactPreferenceInput;
	/** Controls how the buyer's shipping address is handled during checkout. */
	shippingPreference?: BraintreePayPalShippingPreferenceInput;
};

/** The intent for PayPal payments. */
export type BraintreePayPalIntentInput = 'AUTHORIZE' | 'ORDER' | 'SALE';

/** The type of landing page to display on the PayPal site for user checkout. */
export type BraintreePayPalLandingPageTypeInput =
	| 'BILLING'
	| 'DEFAULT'
	| 'LOGIN';

/** Line items for a PayPal payment. */
export type BraintreePayPalLineItemInputInput = {
	/** Item name. Maximum 127 characters. */
	name: string;
	/** Number of units of the item purchased. This value can't be negative or zero. */
	quantity: number;
	/** Per-unit price of the item. Can include up to 2 decimal places. This value can't be negative or zero. */
	unitAmount: string;
	/** Indicates whether the line item is a debit (sale) or credit (refund or discount) to the customer. */
	type: BraintreeTransactionLineItemTypeInput;
	/** Item description. Maximum 127 characters. */
	description?: string;
	/** Product or UPC code for the item. Maximum 127 characters. */
	productCode?: string;
	/** Per-unit tax price of the item. Can include up to 2 decimal places. This value can't be negative or zero. If this is a line item for a Venmo transaction, this value can be zero. */
	unitTaxAmount: string;
	/** The URL to product information. */
	url?: BraintreeJsonValue;
	/** URL to an image that represents the product. Max 1024 characters. */
	imageUrl?: BraintreeJsonValue;
	/** UPC of the line item. */
	upc?: BraintreeLineItemUpcInputInput;
};

/** Input fields for a PayPal account for a One-Time payment. */
export type BraintreePayPalOneTimePaymentInputInput = {
	/** The PayPal payer ID. */
	payerId: string;
	/** The PayPal payment ID. This ID is prefixed with "PAYID-". */
	paymentId: string;
};

/** Input fields for fetching the PayPal order status. */
export type BraintreePayPalOrderDetailsInputInput = {
	/** The PayPal order ID. */
	orderId: string;
	/** Merchant Account ID. */
	merchantAccountId?: string;
};

/** Product attributes input for PayPal billing agreement. */
export type BraintreePayPalProductAttributesInputInput = {
	/** Expected business/pricing model for a billing agreement (Charge Patterns). */
	paypalBillingAgreementChargePattern?: BraintreePayPalBillingAgreementChargePatternInput;
};

/** The billing cycle that is a part of a recurring billing plan. */
export type BraintreePayPalRecurringBillingCycleInputInput = {
	/** Whether the cycle is or is not a trial period. */
	trial?: boolean;
	/** The pricing scheme for the billing cycle. */
	pricingScheme?: BraintreePayPalRecurringBillingPricingSchemeInputInput;
	/** The frequency interval of the payments towards the plan. */
	frequencyInterval?: BraintreePayPalRecurringBillingFrequencyIntervalInputInput;
	/** The order that this cycle runs among other billing cycles. */
	billingCycleSequence: number;
	/** Start date for the billing cycle. */
	startDate?: string;
	/** The number of times the billing cycle will be executed. Zero indicates infinite. */
	numberOfExecutions?: number;
};

/** The frequency interval of payments in a recurring billing cycle. */
export type BraintreePayPalRecurringBillingFrequencyIntervalInputInput = {
	/** The unit of time for the interval which the payment is charged. */
	billingFrequencyUnit?: BraintreeFrequencyUnitInput;
	/** The amount of time of the interval which the next payment is charged. */
	billingFrequency?: number;
};

/** Charges due at the initial checkout for a recurring billing plan. */
export type BraintreePayPalRecurringBillingOneTimeChargesInputInput = {
	/** The one-time setup fee. */
	oneTimeFeeAmount?: string;
	/** The shipping amount for the product. */
	shippingAmount?: string;
};

/** The type of recurring billing plan associated with the billing agreement. */
export type BraintreePayPalRecurringBillingPlanInput =
	| 'INSTALLMENT'
	| 'RECURRING'
	| 'SUBSCRIPTION'
	| 'UNSCHEDULED';

/** Billing plan for recurring payments. */
export type BraintreePayPalRecurringBillingPlanInputInput = {
	/** The type of recurring billing plan. */
	planType: BraintreePayPalRecurringBillingPlanInput;
	/** Additional properties of the recurring billing plan. */
	planMetadata?: BraintreePayPalRecurringBillingPlanMetadataInputInput;
};

/** Additional properties of a recurring billing plan. */
export type BraintreePayPalRecurringBillingPlanMetadataInputInput = {
	/** The name of the billing plan to be displayed at checkout. */
	name?: string;
	/** The optional product included or associated with the recurring payment. */
	product?: BraintreePayPalRecurringBillingProductInputInput;
	/** Array of billing cycles. At most two trial cycles and one regular cycle. */
	billingCycles: Array<BraintreePayPalRecurringBillingCycleInputInput>;
	/** Charges due at initial checkout. */
	oneTimeCharges?: BraintreePayPalRecurringBillingOneTimeChargesInputInput;
	/** The total amount associated with the billing cycle at the time of checkout. */
	totalAmount: string;
	/** The tax amount for the billing cycle at the time of checkout. */
	taxAmount?: string;
	/** The currency code for the entire billing plan. */
	currencyCode: BraintreeJsonValue;
};

/** The type of pricing model used for recurring billing. */
export type BraintreePayPalRecurringBillingPricingModelInput =
	| 'AUTO_RELOAD'
	| 'FIXED'
	| 'VARIABLE';

/** The pricing scheme for a recurring billing cycle. */
export type BraintreePayPalRecurringBillingPricingSchemeInputInput = {
	/** The type of pricing model used. */
	pricingModel?: BraintreePayPalRecurringBillingPricingModelInput;
	/** The recurring charge amount. */
	price?: string;
	/** The reload trigger threshold condition amount when the customer is charged. */
	reloadThresholdAmount?: string;
};

/** The optional product included in a recurring billing plan. */
export type BraintreePayPalRecurringBillingProductInputInput = {
	/** The description of the product. */
	description?: string;
	/** The quantity of the product included. */
	quantity?: number;
	/** The unit price of the product. */
	price?: string;
};

/** A shipping option for a PayPal One-Time payment. */
export type BraintreePayPalShippingOptionInputInput = {
	/** The cost for this shipping option. */
	amount: BraintreeMonetaryAmountInputInput;
	/** A unique ID that identifies a shipping option. */
	id: string;
	/** The shipping option description. Localize this description to the payer's locale. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. */
	description: string;
	/** Indicates which shipping option is selected by default when the payer views the shipping options within the PayPal checkout experience. Only one shipping option can be selected at a time. */
	selected: boolean;
	/** The method by which the payer wants to receive their items. */
	type: BraintreePayPalShippingOptionTypeInput;
};

/** The method by which the payer wants to receive their items. */
export type BraintreePayPalShippingOptionTypeInput = 'PICKUP' | 'SHIPPING';

/** Controls how the buyer's shipping address is handled during PayPal checkout. */
export type BraintreePayPalShippingPreferenceInput =
	| 'BUYER_SELECTS_ADDRESS'
	| 'MERCHANT_PROVIDED_ADDRESS_LOCKED'
	| 'NO_SHIPPING_ADDRESS';

/** A key-value pair for a PayPal SetTransactionContext field. */
export type BraintreePayPalTransactionRiskContextDataFieldInputInput = {
	/** The name of the field. Must correspond exactly to the PayPal key/field name. */
	name?: string;
	/** The value of the field. Maximum 4000 characters. */
	value?: string;
};

/** Input fields setting the PayPal transaction context for risk assessment. In order to use this, your PayPal account must be set up to use the PayPal SetTransactionContext feature. */
export type BraintreePayPalTransactionRiskContextInputInput = {
	/** Provide a maximum of 100 fields. */
	fields?: Array<BraintreePayPalTransactionRiskContextDataFieldInputInput>;
};

/** PayPal User action type. */
export type BraintreePayPalUserActionInput = 'COMMIT' | 'CONTINUE';

/** PayPal User Contact Preference types. */
export type BraintreePayPalUserContactPreferenceInput =
	| 'NO_CONTACT_INFO'
	| 'RETAIN_CONTACT_INFO'
	| 'UPDATE_CONTACT_INFO';

/** Details of the payment facilitator. */
export type BraintreePaymentFacilitatorInputInput = {
	/** Unique identifier for the Payment Facilitator given by the Card Schemes. */
	id: string;
	/** Details of the sub-merchant. */
	subMerchantDetails: BraintreeSubMerchantDetailsInputInput;
};

/** The initiator of the payment. Payment can either be merchant-initiated or customer-initiated. */
export type BraintreePaymentInitiatorInput =
	| 'ESTIMATED'
	| 'ESTIMATED_MOTO'
	| 'INSTALLMENT'
	| 'INSTALLMENT_FIRST'
	| 'MOTO'
	| 'RECURRING'
	| 'RECURRING_FIRST'
	| 'UNSCHEDULED';

/** A value identifying the type of payment method used for a transaction. For certain payment methods such as credit cards, this value also encodes the origin from which a customer provided that payment method. */
export type BraintreePaymentMethodSnapshotSearchTypeInput =
	| 'ALIPAY_VIA_PAYPAL'
	| 'BANCOMATPAY_VIA_PAYPAL'
	| 'BANCONTACT_VIA_PAYPAL'
	| 'BIZUM_VIA_PAYPAL'
	| 'BLIK_PAY_LATER_VIA_PAYPAL'
	| 'BLIK_VIA_PAYPAL'
	| 'BOLETOBANCARIO_VIA_PAYPAL'
	| 'CREDIT_CARD'
	| 'CREDIT_CARD_VIA_APPLE_PAY'
	| 'CREDIT_CARD_VIA_GOOGLE_PAY'
	| 'CREDIT_CARD_VIA_MASTERPASS'
	| 'CREDIT_CARD_VIA_META_CHECKOUT'
	| 'CREDIT_CARD_VIA_NETWORK_TOKEN'
	| 'CREDIT_CARD_VIA_SAMSUNG_PAY'
	| 'CREDIT_CARD_VIA_VISA_CHECKOUT'
	| 'CRYPTO_VIA_PAYPAL'
	| 'EPS_VIA_PAYPAL'
	| 'GIROPAY_VIA_PAYPAL'
	| 'GRABPAY_VIA_PAYPAL'
	| 'IDEAL_VIA_PAYPAL'
	| 'KLARNA_VIA_PAYPAL'
	| 'LOCAL_PAYMENT'
	| 'MBWAY_VIA_PAYPAL'
	| 'MULTIBANCO_VIA_PAYPAL'
	| 'MYBANK_VIA_PAYPAL'
	| 'OXXO_PAY_VIA_PAYPAL'
	| 'OXXO_VIA_PAYPAL'
	| 'P24_VIA_PAYPAL'
	| 'PAYPAL'
	| 'PAYU_VIA_PAYPAL'
	| 'PAY_UPON_INVOICE_VIA_PAYPAL'
	| 'PIX_INTERNATIONAL_VIA_PAYPAL'
	| 'SATISPAY_VIA_PAYPAL'
	| 'SEPA_DIRECT_DEBIT'
	| 'SEPA_VIA_PAYPAL'
	| 'SKRILL_VIA_PAYPAL'
	| 'SOFORT_VIA_PAYPAL'
	| 'SWISH_VIA_PAYPAL'
	| 'TRUSTLY_VIA_PAYPAL'
	| 'TWINT_VIA_PAYPAL'
	| 'US_BANK_ACCOUNT'
	| 'VENMO_ACCOUNT'
	| 'VERKKOPANKKI_VIA_PAYPAL'
	| 'VIPPS_VIA_PAYPAL'
	| 'WECHAT_PAY_VIA_PAYPAL';

/** Possible usages for payment methods. */
export type BraintreePaymentMethodUsageInput = 'MULTI_USE' | 'SINGLE_USE';

/** Input fields that specify options for verifying the vaulted payment method. Only applicable for payment method types that suport verification. */
export type BraintreePaymentMethodVerificationOptionsInputInput = {
	/** ID of the merchant account to use when verifying the payment method. The verification will use the default merchant account if this field is left blank. */
	merchantAccountId?: string;
	/** Whether to opt out of verifying the payment method. Defaults to `false` for payment methods that support verification. Clients should only pass `true` in the uncommon scenario that the payment method has been verified externally to Braintree. */
	skip?: boolean;
};

/** The input mode used on the payment reader to facilitate an in-store transaction. */
export type BraintreePaymentReaderInputModeInput =
	| 'CONTACT'
	| 'CONTACTLESS'
	| 'MAGSTRIPE'
	| 'MAGSTRIPE_FALLBACK'
	| 'VAULT';

/** Metadata about the payment reader facilitating an in-store transaction. */
export type BraintreePaymentReaderMetadataInputInput = {
	/** The input mode used on the payment reader to facilitate an in-store transaction. */
	inputMode: BraintreePaymentReaderInputModeInput;
	/** The device identifier for the payment reader. */
	deviceId?: string;
	/** The ID of the store that the transaction was processed in. */
	storeId?: string;
	/** The logical name of the payment reader that processed this transaction. */
	readerName?: string;
	/** A flag used to indicate that the payment method was approved offline due to connectivity issues on the payment reader. Defaults to `false` when the payment method was approved online. */
	deferredAuthorization?: boolean;
};

/** Input fields for searching for any type of Payment. */
export type BraintreePaymentSearchInputInput = {
	/** Find payments with an ID or IDs. */
	id?: BraintreeSearchValueInputInput;
	/** Find payments by their type. Use this field to search for payments by the direction of money movement. */
	type?: BraintreeSearchPaymentTypeInputInput;
	/** Find payments with a given status. */
	status?: BraintreeSearchPaymentStatusInputInput;
	/** Find payments based on the time at which they transitioned to a given status. */
	statusTransition?: BraintreeSearchPaymentStatusTransitionInputInput;
	/** Find payments based on the time they were created. */
	createdAt?: BraintreeSearchTimestampInputInput;
	/** Find payments for a given amount or currency. */
	amount?: BraintreeMonetaryAmountSearchInputInput;
	/** Find payments with a given orderId. */
	orderId?: BraintreeSearchTextInputInput;
	/** Find payments processed through a merchant account ID or IDs. */
	merchantAccountId?: BraintreeSearchPaymentMerchantAccountIdInputInput;
	/** Find payments with a given customer. */
	customer?: BraintreeSearchPaymentCustomerInputInput;
	/** Find payments by their disbursement date. Only use this search criteria if you have an eligible merchant account. Note that payments can only be disbursed after they reach the SETTLED status. */
	disbursementDate?: BraintreeSearchDateInputInput;
	/** Find payments created with a given source. */
	source?: BraintreeSearchPaymentSourceInputInput;
	/** Find payments by the batch ID under which the payment was submitted for settlement. */
	settlementBatchId?: BraintreeSearchTextInputInput;
	/** Find payments based on information about the payment method used for the payment. */
	paymentMethod?: BraintreeSearchPaymentPaymentMethodInputInput;
	/** Find payments created by a third party via the Grant API using a given OAuth application client ID. */
	facilitatorOAuthApplicationClientId?: BraintreeSearchValueInputInput;
	/** Find payments with a user ID or IDs. */
	userId?: BraintreeSearchValueInputInput;
	/** Find payments by the ID of the store that the transaction was processed in. */
	storeId?: BraintreeSearchValueInputInput;
	/** Find payments by the reader ID. */
	readerId?: BraintreeSearchValueInputInput;
	/** Find payments by the shipping address. */
	shippingAddress?: BraintreeSearchAddressInputInput;
	/** Find payments by the billing address. */
	billingAddress?: BraintreeSearchAddressInputInput;
	/** Find payments by dispute received date. */
	disputeReceivedDate?: BraintreeSearchDateInputInput;
	/** Find payments by the processor authorization code. */
	processorAuthorizationId?: BraintreeSearchTextInputInput;
	/** Find payments by the processing mode. */
	processingMode?: BraintreeSearchProcessingModeInputInput;
};

/** The type of a Payment, based primarily on implementing type. */
export type BraintreePaymentSearchTypeInput =
	| 'DETACHED_REFUND'
	| 'REFUND'
	| 'TRANSACTION';

/** The origin of a request that created or changed a transaction or refund. */
export type BraintreePaymentSourceInput =
	| 'API'
	| 'CONTROL_PANEL'
	| 'PAYMENT_READER'
	| 'RECURRING'
	| 'UNKNOWN';

/** The status of the payment, indicating its success or failure, and where it is in its [lifecycle](https://articles.braintreepayments.com/get-started/transaction-lifecycle). For further details on why any given status occurred, consult the corresponding `PaymentStatusEvent` in the payment's… */
export type BraintreePaymentStatusInput =
	| 'AUTHORIZATION_EXPIRED'
	| 'AUTHORIZED'
	| 'AUTHORIZING'
	| 'FAILED'
	| 'GATEWAY_REJECTED'
	| 'PROCESSOR_DECLINED'
	| 'SETTLED'
	| 'SETTLEMENT_CONFIRMED'
	| 'SETTLEMENT_DECLINED'
	| 'SETTLEMENT_PENDING'
	| 'SETTLING'
	| 'SUBMITTED_FOR_SETTLEMENT'
	| 'VOIDED';

/** Top-level fields for performing a 3D Secure Lookup. */
export type BraintreePerformThreeDSecureLookupInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the merchant account that will be used when charging the payment method. */
	merchantAccountId?: string;
	/** Reference ID used by our MPI provider CardinalCommerce to connect the lookup request to the device data that was previously collected. */
	dfReferenceId?: string;
	/** Unique and unchanging identifier linked to a specific user device that is consistent across 3DS transactions for that device. Device ID can be used for DCAP eligibility. */
	deviceId?: string;
	/** ID of a payment method to perform the lookup on. */
	paymentMethodId: string;
	/** The amount you plan to charge the payment method after the 3D Secure authentication. */
	amount: string;
	/** Additional information about the transaction when authenticating through 3D Secure. */
	transactionInformation?: BraintreeThreeDSecureLookupTransactionInformationInputInput;
	/** Additional information about the cardholder when authenticating through 3D Secure. */
	cardholderInformation?: BraintreeThreeDSecureLookupCardholderInformationInputInput;
	/** When set to true, requests a 3D Secure authentication challenge from the issuer. A challenge will result in the acsUrl field being populated on the response, requiring you to open the challenge on the client side. */
	requestAuthenticationChallenge?: boolean;
	/** Indicates an exemption to be requested. If the exemption's conditions are satisfied, then will it be applied to 3D Secure. */
	requestedExemptionType?: BraintreeScaExemptionTypeInput;
	/** Information about the client-side lookup process. */
	clientInformation?: BraintreeThreeDSecureLookupClientInformationInputInput;
	/** When set to true, the data-only 3D Secure call will be created. The status of [DATA_ONLY_SUCCESSFUL](https://developers.braintreepayments.com/guides/3d-secure/advanced-options#using-data-only-3d-secure) will be returned as `ThreeDSecureAuthenticationStatus` for a successful response. */
	dataOnlyRequested?: boolean;
	/** If set to true, a card-add challenge will be requested from the issuer to confirm adding new card to the merchant's vault. This flag should only be used when adding a card to a merchant’s vault and not for creating transactions. */
	cardAdd?: boolean;
	/** 3RI (3DS Requester Initiated) request. */
	merchantInitiatedRequest?: BraintreeThreeDSecureMerchantInitiatedRequestInputInput;
};

/** The phone number in its international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). */
export type BraintreePhoneInputInput = {
	/** The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and… */
	countryPhoneCode: string;
	/** The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code… */
	phoneNumber: string;
	/** The extension number. */
	extensionNumber?: string;
};

/** The pre-dispute program of the dispute. */
export type BraintreePreDisputeProgramInput = 'NONE' | 'VISA_RDR';

/** A value identifying whether the authorization for a transaction was requested online or as a deferred authorization. */
export type BraintreeProcessingModeInput = 'DEFERRED' | 'ONLINE';

/** Indicates the status of a Reader. */
export type BraintreeReaderStatusInput = 'OFFLINE' | 'ONLINE';

/** Input fields for an add-on on a subscription. */
export type BraintreeRecurringBillingSubscriptionAddOnInputInput = {
	/** Required. The add-on template ID. */
	addOnId: string;
	/** The quantity of this add-on. Defaults to 1. */
	quantity?: number;
	/** The amount for this add-on. */
	amount?: string;
	/** The number of times the billing cycle will be executed. Set to 0 to indicate the add-on never expires (bills indefinitely). Valid range: 0-999. */
	numberOfBillingCycles?: number;
};

/** Input fields for dynamic descriptors that define what appears on a customer's credit card statement for subscriptions. Not all accounts have this enabled by default. If you receive error 92203, please contact support to enable dynamic descriptors. */
export type BraintreeRecurringBillingSubscriptionDescriptorInputInput = {
	/** The company name displayed on customer bank statements. Max 22 characters. The clearer the name, the lower the risk of chargebacks. */
	companyName?: string;
	/** Contact phone number displayed on customer bank statements. */
	phoneNumber?: string;
	/** Customer service URL. */
	url?: BraintreeJsonValue;
};

/** Input fields for a discount on a subscription. */
export type BraintreeRecurringBillingSubscriptionDiscountInputInput = {
	/** Required. The discount template ID. */
	discountId: string;
	/** The quantity of this discount. Defaults to 1. */
	quantity?: number;
	/** The amount for this discount. */
	amount?: string;
	/** The number of times the billing cycle will be executed. Set to 0 to indicate the discount never expires (bills indefinitely). Valid range: 0-999. */
	numberOfBillingCycles?: number;
};

/** Specifies how modifications should be applied to the subscription. Exactly one field must be provided. */
export type BraintreeRecurringBillingSubscriptionModificationInputInput = {
	/** Retain existing plan add-ons and discounts, applying only the specified changes. */
	retainExisting?: BraintreeRecurringBillingSubscriptionRetainExistingModificationsInputInput;
	/** Replace all plan add-ons and discounts with the provided list. */
	replaceExisting?: BraintreeRecurringBillingSubscriptionReplaceExistingModificationsInputInput;
};

/** Input fields for specifying when the subscription starts billing. */
export type BraintreeRecurringBillingSubscriptionOptionsInputInput = {
	/** When true, starts the subscription immediately, overriding the plan's default start date settings. When false, the plan's default settings apply unless startDate is also provided. Cannot be true when startDate is also provided. */
	startImmediately?: boolean;
	/** The specific date configuration for when the subscription starts billing. Exactly one field must be provided. Cannot be combined with startImmediately: true. */
	startDate?: BraintreeRecurringBillingSubscriptionStartDateInputInput;
};

/** Replace all plan add-ons and discounts with the provided list. */
export type BraintreeRecurringBillingSubscriptionReplaceExistingModificationsInputInput =
	{
		/** The add-ons to set on this subscription. */
		addOns?: Array<BraintreeRecurringBillingSubscriptionAddOnInputInput>;
		/** The discounts to set on this subscription. */
		discounts?: Array<BraintreeRecurringBillingSubscriptionDiscountInputInput>;
	};

/** Operations for add-ons when retaining existing modifications. */
export type BraintreeRecurringBillingSubscriptionRetainExistingAddOnsInputInput =
	{
		/** Add-ons to add (by template ID). */
		add?: Array<BraintreeRecurringBillingSubscriptionAddOnInputInput>;
		/** Add-ons to edit (by template ID; server resolves to instance). */
		edit?: Array<BraintreeRecurringBillingSubscriptionAddOnInputInput>;
		/** IDs of add-on instances to remove. */
		remove?: Array<string>;
	};

/** Operations for discounts when retaining existing modifications. */
export type BraintreeRecurringBillingSubscriptionRetainExistingDiscountsInputInput =
	{
		/** Discounts to add (by template ID). */
		add?: Array<BraintreeRecurringBillingSubscriptionDiscountInputInput>;
		/** Discounts to edit (by template ID; server resolves to instance). */
		edit?: Array<BraintreeRecurringBillingSubscriptionDiscountInputInput>;
		/** IDs of discount instances to remove. */
		remove?: Array<string>;
	};

/** Retain existing add-ons and discounts, applying incremental changes. */
export type BraintreeRecurringBillingSubscriptionRetainExistingModificationsInputInput =
	{
		/** Operations for managing add-ons. */
		addOns?: BraintreeRecurringBillingSubscriptionRetainExistingAddOnsInputInput;
		/** Operations for managing discounts. */
		discounts?: BraintreeRecurringBillingSubscriptionRetainExistingDiscountsInputInput;
	};

/** Input fields for searching for recurring billing subscriptions. */
export type BraintreeRecurringBillingSubscriptionSearchInputInput = {
	/** Find subscriptions with a given ID or IDs. */
	id?: BraintreeSearchValueInputInput;
	/** Find subscriptions with a given plan ID or IDs. */
	planId?: BraintreeSearchTextValueInputInput;
	/** Find subscriptions with a given status. */
	status?: Array<BraintreeRecurringBillingSubscriptionStatusInput>;
	/** Find subscriptions with a given merchant account ID. */
	merchantAccountId?: BraintreeSearchValueInputInput;
	/** Find subscriptions currently in a trial period. */
	inTrialPeriod?: boolean;
	/** Find subscriptions with a given transaction ID. */
	transactionId?: BraintreeSearchTextInputInput;
	/** Find subscriptions created at a given time. */
	createdAt?: BraintreeSearchTimestampInputInput;
	/** Find subscriptions with a given price. */
	price?: BraintreeSearchRangeInputInput;
	/** Find subscriptions with a given number of days past due. */
	daysPastDue?: BraintreeSearchRangeInputInput;
	/** Find subscriptions with a given number of billing cycles remaining. */
	billingCyclesRemaining?: BraintreeSearchRangeInputInput;
	/** Find subscriptions with a given next billing date. */
	nextBillingDate?: BraintreeSearchDateInputInput;
};

/** Input fields for specifying the billing start date for a subscription. Exactly one field must be provided. */
export type BraintreeRecurringBillingSubscriptionStartDateInputInput = {
	/** The date the subscription starts billing. Must be a future date. Dates are interpreted as UTC. */
	firstBillingDate?: string;
	/** The day of the month the subscription will be charged on every billing cycle. Must be 1-28 or 31. A value of 31 charges on the last day of the month. For dates 29 or 30, use 31 (last day of month) to avoid validation errors. */
	billingDayOfMonth?: number;
	/** Trial period configuration. Overrides the plan's default trial settings. */
	trial?: BraintreeRecurringBillingSubscriptionTrialInputInput;
};

/** The current lifecycle state of a subscription. */
export type BraintreeRecurringBillingSubscriptionStatusInput =
	| 'ACTIVE'
	| 'CANCELED'
	| 'EXPIRED'
	| 'PAST_DUE'
	| 'PENDING';

/** Units used to define the duration of a recurring billing subscription trial period. */
export type BraintreeRecurringBillingSubscriptionTrialDurationUnitInput =
	| 'DAY'
	| 'MONTH';

/** Input for configuring a trial period on a recurring billing subscription plan. */
export type BraintreeRecurringBillingSubscriptionTrialInputInput = {
	/** The trial timeframe. A value of 0 starts the subscription immediately without a trial period. */
	duration: number;
	/** The trial unit of time. */
	durationUnit: BraintreeRecurringBillingSubscriptionTrialDurationUnitInput;
};

/** Top-level input fields for creating a detached refund on a credit card. */
export type BraintreeRefundCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of the credit card to be refunded. */
	paymentMethodId: string;
	/** Input fields containing details about the refund. */
	refund: BraintreeDetachedRefundInputInput;
	/** Input fields related to credit card detached refund processing. */
	options?: BraintreeCreditCardDetachedRefundOptionsInputInput;
};

/** Top-level input fields for creating a detached refund on an in-store credit card. */
export type BraintreeRefundInStoreCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of the credit card to be refunded. */
	paymentMethodId: string;
	/** Input fields containing details about the refund. */
	refund: BraintreeDetachedRefundInputInput;
	/** Input fields for creating an in-store credit card refund. */
	options?: BraintreeInStoreCreditCardRefundOptionsInputInput;
};

/** Specific input fields for describing a refund. */
export type BraintreeRefundInputInput = {
	/** The amount to refund. Must be less than or equal to the amount of the original transaction. Defaults to the total amount of the original transaction. */
	amount?: string;
	/** The refund's order ID. Defaults to the order ID of the original transaction. */
	orderId?: string;
	/** ID of the merchant account that will be used when performing the refund. */
	merchantAccountId?: string;
	/** Description of the refund that is displayed to customers in PayPal email receipts. */
	description?: string;
	/** The portion of the total refund amount attributable to the surcharge. This amount is already included in the total refund amount and must not be added separately. Value must be non-negative. Applicable to e-commerce credit card transactions only. [US region]. */
	surchargeAmount?: string;
	/** Line items for this refund. Up to 249 line items may be specified. Only allowed for Custom Actions transactions. */
	lineItems?: Array<BraintreeTransactionLineItemInputInput>;
};

/** Input fields for searching for refunds. */
export type BraintreeRefundSearchInputInput = {
	/** Find refunds with an ID or IDs. */
	id?: BraintreeSearchValueInputInput;
	/** Find refunds with the given status. */
	status?: BraintreeSearchTransactionStatusInputInput;
	/** Find payments based on the time at which they transitioned to a given status. */
	statusTransition?: BraintreeSearchPaymentStatusTransitionInputInput;
	/** Find refunds based on the time they were created. */
	createdAt?: BraintreeSearchTimestampInputInput;
	/** Find refunds with a given amount or currency. */
	amount?: BraintreeMonetaryAmountSearchInputInput;
	/** Find refunds with a given orderId. */
	orderId?: BraintreeSearchTextInputInput;
	/** Find refunds processed through a merchant account ID or IDs. In most cases, this will be the merchant account of the original refunded transaction. */
	merchantAccountId?: BraintreeSearchPaymentMerchantAccountIdInputInput;
	/** Find refunds with a given customer. */
	customer?: BraintreeSearchPaymentCustomerInputInput;
	/** Find refunds by their disbursement date. Only use this search criteria if you have an eligible merchant account. Note that refunds can only be disbursed after they reach the SETTLED status. */
	disbursementDate?: BraintreeSearchDateInputInput;
	/** Find refunds created with a given source. */
	source?: BraintreeSearchPaymentSourceInputInput;
	/** Find refunds by the batch ID under which the refund was submitted for settlement. */
	settlementBatchId?: BraintreeSearchTextInputInput;
	/** Find refunds based on information about the payment method used for the refund. */
	paymentMethod?: BraintreeSearchPaymentPaymentMethodInputInput;
	/** Find refunds created by a third party via the Grant API using a given OAuth application client ID. */
	facilitatorOAuthApplicationClientId?: BraintreeSearchValueInputInput;
	/** Find refunds with a user ID or IDs. */
	userId?: BraintreeSearchValueInputInput;
	/** Find refunds by the ID of the store that the transaction was processed in. */
	storeId?: BraintreeSearchValueInputInput;
	/** Find refunds by the reader ID. */
	readerId?: BraintreeSearchValueInputInput;
	/** Find refunds by the shipping address. */
	shippingAddress?: BraintreeSearchAddressInputInput;
	/** Find refunds by the billing address. */
	billingAddress?: BraintreeSearchAddressInputInput;
	/** Find refunds by dispute received date. */
	disputeReceivedDate?: BraintreeSearchDateInputInput;
	/** Find refunds by the processor authorization code. */
	processorAuthorizationId?: BraintreeSearchTextInputInput;
	/** Find refunds by the processing mode. */
	processingMode?: BraintreeSearchProcessingModeInputInput;
};

/** Top-level input fields for refunding a transaction. */
export type BraintreeRefundTransactionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** The ID of a transaction to be refunded. */
	transactionId: string;
	/** Input fields for the details of the refund. */
	refund?: BraintreeRefundInputInput;
};

/** Top-level input fields for creating a detached refund on a US Bank Account. */
export type BraintreeRefundUsBankAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** ID of the US Bank Account to be refunded. */
	paymentMethodId: string;
	/** Input fields related to the US bank account being charged. */
	options?: BraintreeChargeUsBankAccountOptionsInputInput;
	/** Input fields containing details about the refund. */
	refund: BraintreeDetachedRefundInputInput;
};

/** Top-level Input fields for registering apple pay domains. */
export type BraintreeRegisterApplePayDomainsInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** List of domains to register. */
	domains: Array<string>;
};

/** Input fields for requesting an amount on an in-store reader. */
export type BraintreeRequestAmountPromptFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the in-store reader to request an amount from. */
	readerId: string;
	/** Title to be displayed on the in-store reader. 1000 character maximum. */
	title?: string;
	/** Text to be displayed on the in-store reader. 65536 character maximum. '\n' line breaks will be respected. */
	text?: string;
	/** The way the text is aligned when displayed on an in-store reader. Defaults to CENTER. */
	alignment?: BraintreeInStoreReaderDisplayAlignmentInput;
	/** Once the customer submits a response, a loading screen should be displayed on the in-store reader until the next request comes in. The screen saver is displayed by default. */
	waitForNextRequest?: boolean;
	/** Display timeout in seconds. This is the time allotted for the user to complete their input. Defaults to 120 seconds. */
	displayTimeout?: number;
	/** The number of digits that appear after the decimal point in the amount. Defaults to TWO. Allowed to be ZERO, TWO, or THREE. */
	decimalPlaces?: BraintreeDecimalPlacesInput;
	/** Text for the cancellation button to be displayed on the in-store reader. 20 character maximum. Defaults to 'Cancel'. */
	cancellationText?: string;
	/** Text for the confirmation button to be displayed on the in-store reader. 20 character maximum. Defaults to 'Submit'. */
	confirmationText?: string;
};

/** Input fields for requesting an authorization from an in-store reader. */
export type BraintreeRequestAuthorizeFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request an authorization from. */
	readerId: string;
	/** Information about the requested in-store transaction. */
	transaction: BraintreeInStoreAuthorizationInputInput;
};

/** Input fields for requesting a cancel during an in-store charge flow. */
export type BraintreeRequestCancelFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Unique ID for the charge flow. */
	inStoreContextId: string;
};

/** Input fields for beginning the in-store charge flow. */
export type BraintreeRequestChargeFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request a charge from. */
	readerId: string;
	/** Information about the requested in-store transaction. */
	transaction: BraintreeInStoreTransactionInputInput;
};

/** Input fields for requesting a confirmation prompt on an in-store reader. */
export type BraintreeRequestConfirmationPromptFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request a confirmation prompt from. */
	readerId: string;
	/** Title to be displayed on the in-store reader. 50 character maximum. */
	title: string;
	/** Text to be displayed on the in-store reader. 65536 character maximum. '\n' line breaks will be respected. */
	text: string;
	/** The way the text is aligned when displayed on an in-store reader. Defaults to CENTER. */
	alignment?: BraintreeInStoreReaderDisplayAlignmentInput;
	/** Once the customer submits a response, a loading screen should be displayed on the in-store reader until the next request comes in. The screen saver is displayed by default. Only supported on payment application versions >= 5.2.0. */
	waitForNextRequest?: boolean;
	/** Display timeout in seconds. This is the time allotted for the user to complete their input. Defaults to 120 seconds. Only supported on payment application versions >= 5.2.0. */
	displayTimeout?: number;
	/** Text for the cancellation option to be displayed on the in-store reader. 20 character maximum. */
	cancellationText?: string;
	/** Text for the confirmation option to be displayed on the in-store reader. 20 character maximum. */
	confirmationText?: string;
};

/** Input fields for requesting a firmware update for an in-store reader. */
export type BraintreeRequestFirmwareUpdateFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The in-store reader to receive the firmware update. */
	readerId: string;
};

/** Input fields for beginning the in-store display line items flow. */
export type BraintreeRequestItemDisplayFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to display items on. */
	readerId: string;
	/** Items to be displayed on the in-store reader. Up to 249 items may be specified. */
	displayItems?: Array<BraintreeInStoreDisplayItemInputInput>;
	/** The total tax amount for the entire transaction, including all display line items. */
	tax: string;
	/** The total amount for the entire transaction, including tax. */
	amount: string;
	/** The total discount amount for the entire transaction. */
	discountAmount?: string;
};

/** Input fields for requesting a multi-choice single select prompt on an in-store reader. */
export type BraintreeRequestMultiChoiceSingleSelectPromptFromInStoreReaderInputInput =
	{
		/** An identifier used to reconcile requests and responses. 255 characters maximum. */
		clientMutationId?: string;
		/** ID of the in-store reader to request a multi-choice single-select from. */
		readerId: string;
		/** Title to be displayed on the in-store reader. 1000 character maximum. */
		title?: string;
		/** Text to be displayed on the in-store reader. 65536 character maximum. '\n' line breaks will be respected. */
		text?: string;
		/** The way the text is aligned when displayed on an in-store reader. Defaults to CENTER. */
		alignment?: BraintreeInStoreReaderDisplayAlignmentInput;
		/** Once the customer submits a response, a loading screen should be displayed on the in-store reader until the next request comes in. The screensaver is displayed by default. */
		waitForNextRequest?: boolean;
		/** Display timeout in seconds. This is the time allotted for the user to complete their input. Defaults to 120 seconds. */
		displayTimeout?: number;
		/** The list of available choices for user selection, limited to a maximum of 15 choices. */
		choices: Array<BraintreeInStoreChoiceInputInput>;
	};

/** Input fields for requesting non [PCI-scoped](https://www.braintreepayments.com/blog/understanding-pci-dss-compliance) card data from an in-store reader. */
export type BraintreeRequestNonPciCardDataFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request card data from. */
	readerId: string;
	/** Title to be displayed on the in-store reader. 1000 character maximum. '\n' line breaks will be respected. */
	title?: string;
	/** Large text to be displayed on the in-store reader directly below the title. 1000 character maximum. '\n' line breaks will be respected. */
	textAreaOne?: string;
	/** Text to be displayed on the in-store reader. 1000 character maximum. '\n' line breaks will be respected. */
	textAreaTwo?: string;
	/** Once the customer submits a response, a loading screen should be displayed on the in-store reader until the next request comes in. The screen saver is displayed by default. */
	waitForNextRequest?: boolean;
	/** Display timeout in seconds. This is the time allotted for the user to complete their input. Defaults to 120 seconds. Unsuccessful input attempts will reset the timer. */
	displayTimeout?: number;
};

/** Input fields for initiating a request to print content on an in-store reader. */
export type BraintreeRequestPrintFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request printing content from. */
	readerId: string;
	/** Contents to be printed on the in-store reader. The `contents` field must not exceed 122,880 bytes in size. */
	contents: Array<BraintreeInStorePrintContentInputInput>;
};

/** Input fields for beginning the in-store refund flow. */
export type BraintreeRequestRefundFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request a refund from. */
	readerId: string;
	/** Information about the requested in-store refund. */
	refund: BraintreeInStoreRefundInputInput;
};

/** Input fields for requesting a signature prompt on an in-store reader. */
export type BraintreeRequestSignaturePromptFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request a signature prompt from. */
	readerId: string;
	/** Title to be displayed on the in-store reader. 50 character maximum. */
	title?: string;
	/** Once the customer submits a response, a loading screen should be displayed on the in-store reader until the next request comes in. The screen saver is displayed by default. Only supported on payment application versions >= 5.2.0. */
	waitForNextRequest?: boolean;
	/** Display timeout in seconds. This is the time allotted for the user to complete their input. Defaults to 120 seconds. Only supported on payment application versions >= 5.2.0. */
	displayTimeout?: number;
	/** Text for the cancellation option to be displayed on the in-store reader. 20 character maximum. */
	cancellationText?: string;
	/** Text for the confirmation option to be displayed on the in-store reader. 20 character maximum. */
	confirmationText?: string;
};

/** Input fields for beginning the in-store display text flow. */
export type BraintreeRequestTextDisplayFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request a text display from. */
	readerId: string;
	/** Title to be displayed on the in-store reader. 1000 character maximum. Only supported on payment application versions >= 5.2.0. */
	title?: string;
	/** The way the text is aligned when displayed on an in-store reader. Defaults to CENTER. Only supported on payment application versions >= 5.2.0. */
	alignment?: BraintreeInStoreReaderDisplayAlignmentInput;
	/** Text to be displayed on the in-store reader. 65536 character maximum. '\n' line breaks will be respected. */
	text: string;
	/** Once the customer submits a response, a loading screen should be displayed on the in-store reader until the next request comes in. The screen saver is displayed by default. Supported on payment application version >= 5.2.0. */
	waitForNextRequest?: boolean;
	/** Display timeout in seconds. This is the time allotted for the user to complete their input. Defaults to 120 seconds. Only supported on payment application versions >= 5.2.0. */
	displayTimeout?: number;
};

/** Input fields for requesting a text on an in-store reader. */
export type BraintreeRequestTextPromptFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the in-store reader to request a text prompt from. */
	readerId: string;
	/** Title to be displayed on the in-store reader. 1000 character maximum. */
	title?: string;
	/** Text to be displayed on the in-store reader. 65536 character maximum. '\n' line breaks will be respected. */
	text?: string;
	/** The way the text is aligned when displayed on an in-store reader. Defaults to CENTER. */
	alignment?: BraintreeInStoreReaderDisplayAlignmentInput;
	/** Once the customer submits a response, a loading screen should be displayed on the in-store reader until the next request comes in. The screen saver is displayed by default. */
	waitForNextRequest?: boolean;
	/** Display timeout in seconds. This is the time allotted for the user to complete their input. Defaults to 120 seconds. */
	displayTimeout?: number;
	/** The input types available for user input. */
	inputType: BraintreeInStoreReaderTextPromptTypeInput;
	/** Placeholder text in the input box to indicate to the user the expected input format. */
	inputPlaceholder?: string;
	/** Custom format used for text input, where the '*' symbol indicates a mandatory input character, and all other characters are treated as literals. For instance, a phone number format in the US would be '(***) ***-****', while a zip code format would be '*****'. */
	inputFormat?: string;
	/** Text for the cancellation button to be displayed on the in-store reader. 20 character maximum. Defaults to 'Cancel'. */
	cancellationText?: string;
	/** Text for the confirmation button to be displayed on the in-store reader. 20 character maximum. Defaults to 'Submit'. */
	confirmationText?: string;
};

/** Input fields for beginning the in-store charge flow. */
export type BraintreeRequestVaultFromInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the Reader to request a vault from. */
	readerId: string;
	/** Input fields that specify options for verifying the payment method before vaulting. Only applicable if the payment method is of a type that supports verification. For supported types, verification is performed by default. If the verification fails, the payment method will not be vaulted. */
	verification?: BraintreePaymentMethodVerificationOptionsInputInput;
	/** ID of the customer to associate the resulting multi-use payment method with. */
	customerId?: string;
};

/** Input fields for reversing an EMV card declined transaction. */
export type BraintreeReverseEmvTransactionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** The ID of the transaction to reverse. */
	transactionId: string;
	/** EMV data received from a payment reader to be included as part of the reversal. */
	emvData: string;
};

/** Input fields for reversing a refund. */
export type BraintreeReverseRefundInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** The ID of the refund to reverse. */
	refundId: string;
};

/** Input fields for reversing a transaction. */
export type BraintreeReverseTransactionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** The ID of the transaction to reverse. */
	transactionId: string;
};

/** Input fields for data used by processors for risk analysis. */
export type BraintreeRiskDataInputInput = {
	/** The User-Agent header provided by the customer's browser, which gives information about the browser. Maximum 255 characters. */
	customerBrowser?: string;
	/** The customer's IP address. */
	customerIp?: string;
	/** Customer device information. Required when creating transactions using cards (only if using Advanced Fraud Tools), PayPal (only for one-time Vaulted PayPal transactions), and Venmo payment method types. This value will contain a Fraud Merchant ID as the unique, numeric identifier for a Kount… */
	deviceData?: string;
};

/** Input fields for searching for merchant roles. */
export type BraintreeRoleSearchInputInput = {
	/** Find merchant roles with an ID or IDs. */
	id?: BraintreeSearchValueInputInput;
};

/** Top-level input fields for settling a transaction in the sandbox environment. */
export type BraintreeSandboxSettleTransactionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Id of the transaction to force settlement in the sandbox environment. */
	transactionId: string;
	/** The target settlement state for the transaction in the sandbox environment. */
	settlementState?: BraintreeSandboxSettlementStateInput;
};

/** The settlement state when forcing transaction settlement in the sandbox environment. */
export type BraintreeSandboxSettlementStateInput =
	| 'SETTLED'
	| 'SETTLEMENT_DECLINED';

/** The type of Strong Customer Authentication Exemption. */
export type BraintreeScaExemptionTypeInput =
	| 'LOW_VALUE'
	| 'SECURE_CORPORATE'
	| 'TRANSACTION_RISK_ANALYSIS'
	| 'TRUSTED_BENEFICIARY';

/** Input fields for searching for a transaction with a given ACH type. */
export type BraintreeSearchACHTypeInputInput = {
	/** The ACH type used is exactly this value. */
	is?: BraintreeACHTypeInput;
	/** The ACH type used is one of these values. */
	in?: Array<BraintreeACHTypeInput>;
};

/** Input fields for searching by address. */
export type BraintreeSearchAddressInputInput = {
	/** Company name. */
	company?: BraintreeSearchTextInputInput;
	/** The first line of the street address, such as street number, street name. */
	addressLine1?: BraintreeSearchTextInputInput;
	/** Extended address information, such as apartment number or suite number. */
	addressLine2?: BraintreeSearchTextInputInput;
	/** First name. */
	firstName?: BraintreeSearchTextInputInput;
	/** Last name. */
	lastName?: BraintreeSearchTextInputInput;
	/** Highest level subdivision, such as state, province or ISO-3166-2 subdivision. */
	adminArea1?: BraintreeSearchTextInputInput;
	/** A city, town or village. */
	adminArea2?: BraintreeSearchTextInputInput;
	/** Postal code in any country's format, otherwise known as CAP, CEP, Eircode, NPA, PIN, PLZ, or ZIP code. */
	postalCode?: BraintreeSearchTextInputInput;
	/** Country code for the address. */
	countryName?: BraintreeSearchTextInputInput;
};

/** Input fields for searching for payments by credit card brand. */
export type BraintreeSearchCreditCardBrandCodeInputInput = {
	/** Credit card brand code is exactly this value. */
	is?: BraintreeCreditCardBrandCodeInput;
	/** Credit card brand code is one of these values. */
	in?: Array<BraintreeCreditCardBrandCodeInput>;
};

/** Input fields for searching for a transaction created with a give credit card customer location. */
export type BraintreeSearchCreditCardCustomerLocationInputInput = {
	/** The creditCardCustomerLocation is exactly this value. */
	is?: BraintreeCreditCardCustomerLocationInput;
	/** The creditCardCustomerLocation is one of these values. */
	in?: Array<BraintreeCreditCardCustomerLocationInput>;
};

/** Input fields for searching for payments by payment method snapshot credit card expiration date criteria. */
export type BraintreeSearchCreditCardExpirationDateInputInput = {
	/** Field is exactly this value. */
	is?: BraintreeSearchCreditCardExpirationMonthYearInputInput;
	/** Field is not this value. */
	isNot?: BraintreeSearchCreditCardExpirationMonthYearInputInput;
};

/** Input fields for searching for payments by payment method snapshot credit card expiration date criteria. */
export type BraintreeSearchCreditCardExpirationMonthYearInputInput = {
	/** The month of the credit card expiration as MM. */
	expirationMonth: string;
	/** The year of the credit card expiration as YYYY. */
	expirationYear: string;
};

/** Input fields for searching for payments by payment method snapshot credit card number criteria. */
export type BraintreeSearchCreditCardNumberInputInput = {
	/** Up to the first six digits of the credit card number (the credit card's BIN). */
	startsWith?: string;
	/** Up to four digits of the last four digits of the credit card number. */
	endsWith?: string;
};

/** Input fields for searching for a date. These ranges are precise to the day. */
export type BraintreeSearchDateInputInput = {
	/** Date is greater than or equal to this value. */
	greaterThanOrEqualTo?: string;
	/** Date is less than or equal to this value. */
	lessThanOrEqualTo?: string;
};

/** Input fields for searching disputes with merchant account id criteria. */
export type BraintreeSearchDisputeMerchantAccountIdInputInput = {
	/** Field is exactly this value. */
	is?: string;
	/** Field is one of these values. */
	in?: Array<string>;
	/** Field is not this value. */
	isNot?: string;
	/** Field starts with this value. */
	startsWith?: string;
	/** Field ends with this value. */
	endsWith?: string;
	/** Field contains this value. */
	contains?: string;
};

/** Input fields for searching for a dispute with a given protection level. */
export type BraintreeSearchDisputeProtectionLevelInputInput = {
	/** The dispute's protection level is exactly this value. */
	is?: BraintreeDisputeProtectionLevelInput;
	/** The dispute's protection level is one of these values. */
	in?: Array<BraintreeDisputeProtectionLevelInput>;
};

/** Input fields for searching for a dispute with a given reason description. */
export type BraintreeSearchDisputeReasonInputInput = {
	/** The dispute reason is one of these values. */
	in?: Array<BraintreeDisputeReasonInput>;
};

/** Input fields for searching for a dispute with a given status. */
export type BraintreeSearchDisputeStatusInputInput = {
	/** The dispute status is exactly this value. */
	is?: BraintreeDisputeStatusInput;
	/** The dispute status is one of these values. */
	in?: Array<BraintreeDisputeStatusInput>;
};

/** Input fields for searching for a dispute with a given type. */
export type BraintreeSearchDisputeTypeInputInput = {
	/** The dispute type is exactly this value. */
	is?: BraintreeDisputeTypeInput;
	/** The dispute type is one of these values. */
	in?: Array<BraintreeDisputeTypeInput>;
};

/** Input fields for searching for payments by payment method snapshot credit card details criteria. */
export type BraintreeSearchPaymentCreditCardDetailsInputInput = {
	/** The credit card number used for the payment. */
	number?: BraintreeSearchCreditCardNumberInputInput;
	/** Find payments based on the expiration date of the credit card used for the payment. */
	expirationDate?: BraintreeSearchCreditCardExpirationDateInputInput;
	/** The unique identifier of the credit card number used for the payment. */
	uniqueNumberIdentifier?: BraintreeSearchTextInputInput;
	/** The card holder name of the credit card number used for the payment. */
	cardholderName?: BraintreeSearchTextInputInput;
	/** The brand code of the credit card number used for the payment. */
	brandCode?: BraintreeSearchCreditCardBrandCodeInputInput;
	/** Find transaction by the credit card customer location. */
	customerLocation?: BraintreeSearchCreditCardCustomerLocationInputInput;
};

/** Input fields for searching payments by customer. */
export type BraintreeSearchPaymentCustomerInputInput = {
	/** Find payments with a given customer ID. */
	id?: BraintreeSearchValueInputInput;
	/** Find payments with a given first name. */
	firstName?: BraintreeSearchTextInputInput;
	/** Find payments with a given last name. */
	lastName?: BraintreeSearchTextInputInput;
	/** Find payments with a given customer company. */
	company?: BraintreeSearchTextInputInput;
	/** Find payments with a customer email. */
	email?: BraintreeSearchTextInputInput;
	/** Find payments with a customer fax. */
	fax?: BraintreeSearchTextInputInput;
	/** Find payments with a customer phone. */
	phone?: BraintreeSearchTextInputInput;
	/** Find payments with a customer website. */
	website?: BraintreeSearchTextInputInput;
};

/** Input fields for searching transactions with merchant account id criteria. */
export type BraintreeSearchPaymentMerchantAccountIdInputInput = {
	/** Field is exactly this value. */
	is?: string;
	/** Field is one of these values. */
	in?: Array<string>;
	/** Field is not this value. */
	isNot?: string;
	/** Field starts with this value. */
	startsWith?: string;
	/** Field ends with this value. */
	endsWith?: string;
	/** Field contains this value. */
	contains?: string;
};

/** Input fields for searching transactions by payment method snapshot type. */
export type BraintreeSearchPaymentMethodSnapshotTypeInputInput = {
	/** This value represents the payment method type used to create a transaction. In the case of credit cards, this value also encode the origin from which a customer provided that payment method. */
	is?: BraintreePaymentMethodSnapshotSearchTypeInput;
	/** These values represent the payment method type used to create a transaction. In the case of credit cards, these values also encode the origin from which a customer provided that payment method. */
	in?: Array<BraintreePaymentMethodSnapshotSearchTypeInput>;
};

/** Input fields for searching for payments by payment method snapshot PayPal details criteria. */
export type BraintreeSearchPaymentPayPalDetailsInputInput = {
	/** The email address of the PayPal payer. */
	payerEmail?: BraintreeSearchTextInputInput;
	/** The PayPal ID for the authorization. */
	authorizationId?: BraintreeSearchTextInputInput;
	/** The identification value of the payment within PayPal's API. */
	paymentId?: BraintreeSearchTextInputInput;
};

/** Input fields for searching for payments by payment method criteria. */
export type BraintreeSearchPaymentPaymentMethodInputInput = {
	/** The ID of the vaulted payment method used for the payment. */
	paymentMethodId?: BraintreeSearchValueInputInput;
	/** The snapshot of the payment method at the time of payment creation. */
	paymentMethodSnapshot?: BraintreeSearchPaymentPaymentMethodSnapshotInputInput;
};

/** Input fields for searching for payments by payment method snapshot criteria. */
export type BraintreeSearchPaymentPaymentMethodSnapshotInputInput = {
	/** Find payments based on the payment instrument type. */
	type?: BraintreeSearchPaymentMethodSnapshotTypeInputInput;
	/** Find payments made with credit cards, based on the details of the credit card used for the payment. Passing an object with non-empty, non-null fields will scope your search to *only* credit card payment methods. This overrides the `type` field. */
	creditCardDetails?: BraintreeSearchPaymentCreditCardDetailsInputInput;
	/** Find payments made with PayPal, based on the PayPal details used for the payment. Passing a value here will scope your search to *only* PayPal payment methods. This overrides the `type` field. */
	payPalDetails?: BraintreeSearchPaymentPayPalDetailsInputInput;
	/** Find SEPA payments with SEPA details. Passing a value here will scope your search to *only* SEPA Direct Debit payment methods. This overrides the `type` field. */
	sepaDirectDebitDetails?: BraintreeSearchPaymentSEPADirectDebitDetailsInputInput;
};

/** Input field for searching for payments by payment method snapshot SEPA Direct Debit details criteria. */
export type BraintreeSearchPaymentSEPADirectDebitDetailsInputInput = {
	/** PayPal V2 OrderId. */
	paymentId?: BraintreeSearchValueInputInput;
};

/** Input fields for searching for a transaction or refund created with a given source. */
export type BraintreeSearchPaymentSourceInputInput = {
	/** The transaction source is one of these values. */
	in?: Array<BraintreePaymentSourceInput>;
};

/** Input fields for searching for a transaction or refund with a given status. */
export type BraintreeSearchPaymentStatusInputInput = {
	/** The transaction status is one of these values. */
	in?: Array<BraintreePaymentStatusInput>;
};

/** Payment status transition times. Used by payment and refund searches. Includes all payment lifecycle timestamps (e.g. authorizationExpiredAt, gatewayRejectedAt, processorDeclinedAt) that are not applicable to transaction searches. */
export type BraintreeSearchPaymentStatusTransitionInputInput = {
	/** Find transactions with a given failed at time. */
	failedAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given settled at time. */
	settledAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given submitted for settlement time. */
	submittedForSettlementAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given voided at time. */
	voidedAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given authorization expired at time. */
	authorizationExpiredAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given authorized at time. */
	authorizedAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given gateway rejected at time. */
	gatewayRejectedAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given processor declined at time. */
	processorDeclinedAt?: BraintreeSearchTimestampInputInput;
};

/** Input fields for searching for payments by implementing type. */
export type BraintreeSearchPaymentTypeInputInput = {
	/** The payment is a transaction and/or a refund. */
	in?: Array<BraintreePaymentSearchTypeInput>;
};

/** Input fields for searching for a dispute with a given pre-dispute program. */
export type BraintreeSearchPreDisputeProgramInputInput = {
	/** The dispute's pre-dispute program is exactly this value. */
	is?: BraintreePreDisputeProgramInput;
	/** The dispute's pre-dispute program is one of these values. */
	in?: Array<BraintreePreDisputeProgramInput>;
};

/** Input fields for searching for transactions with a given processing mode. */
export type BraintreeSearchProcessingModeInputInput = {
	/** This value represents the processing mode used to create a transaction. */
	is?: BraintreeProcessingModeInput;
	/** These values represent the processing mode used to create a transaction. */
	in?: Array<BraintreeProcessingModeInput>;
};

/** Input fields for searching for a range. */
export type BraintreeSearchRangeInputInput = {
	/** Field is exactly this value. */
	is?: string;
	/** Field is greater than or equal to this value. */
	greaterThanOrEqualTo?: string;
	/** Field is less than or equal to this value. */
	lessThanOrEqualTo?: string;
};

/** Input fields for searching text fields. */
export type BraintreeSearchTextInputInput = {
	/** Field is exactly this value. */
	is?: string;
	/** Field is not this value. */
	isNot?: string;
	/** Field starts with this value. */
	startsWith?: string;
	/** Field ends with this value. */
	endsWith?: string;
	/** Field contains this value. */
	contains?: string;
};

/** Input fields for searching text fields or for specific values. */
export type BraintreeSearchTextValueInputInput = {
	/** Field is exactly this value. */
	is?: string;
	/** Field is not this value. */
	isNot?: string;
	/** Field starts with this value. */
	startsWith?: string;
	/** Field ends with this value. */
	endsWith?: string;
	/** Field contains this value. */
	contains?: string;
	/** Field is one of these values. */
	in?: Array<string>;
};

/** Input fields for searching by timestamp. These ranges have the following properties: The lower bound is inclusive, the upper bound is exclusive, and one minute is always added to the upper bound. As an example, the results of searching for an object created between 12/17/2015 17:00 and… */
export type BraintreeSearchTimestampInputInput = {
	/** Timestamp is greater than or equal to this value. */
	greaterThanOrEqualTo?: BraintreeJsonValue;
	/** Timestamp is less than this value. */
	lessThanOrEqualTo?: BraintreeJsonValue;
};

/** Input fields for searching for a transaction created with a given source. */
export type BraintreeSearchTransactionSourceInputInput = {
	/** The transaction source is one of these values. */
	in?: Array<BraintreePaymentSourceInput>;
};

/** Input fields for searching for a transaction with a given status. */
export type BraintreeSearchTransactionStatusInputInput = {
	/** The transaction status is exactly this value. */
	is?: BraintreePaymentStatusInput;
	/** The transaction status is one of these values. */
	in?: Array<BraintreePaymentStatusInput>;
};

/** Transaction status transition times. Used only by transaction searches. A subset of `SearchPaymentStatusTransitionInput` with only the four fields supported by transaction search. */
export type BraintreeSearchTransactionStatusTransitionInputInput = {
	/** Find transactions with a given failed at time. */
	failedAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given settled at time. */
	settledAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given submitted for settlement time. */
	submittedForSettlementAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions with a given voided at time. */
	voidedAt?: BraintreeSearchTimestampInputInput;
};

/** Input fields for searching for specific values. */
export type BraintreeSearchValueInputInput = {
	/** Field is exactly this value. */
	is?: string;
	/** Field is one of these values. */
	in?: Array<string>;
};

/** Input fields for searching for a verification with a given status. */
export type BraintreeSearchVerificationStatusInputInput = {
	/** The verification status is exactly this value. */
	is?: BraintreeVerificationStatusInput;
	/** The verification status is one of these values. */
	in?: Array<BraintreeVerificationStatusInput>;
};

/** Details of the sub-merchants of PayFac and Marketplaces merchants. */
export type BraintreeSubMerchantDetailsInputInput = {
	/** Id of the sub-merchant. Unique ID given by the Payment Facilitator (PayFac). */
	id: string;
	/** Legal Business name of the sub-merchant. */
	legalName: string;
	/** Tax identification number of the sub-merchant, Tax ID (CNPJ (14 characters) for companies and CPF (11 characters) for individual). */
	taxId: string;
	/** Address of the sub-merchant. */
	address: BraintreeAddressInputInput;
};

/** Top-level input fields for submitting dispute feedback. */
export type BraintreeSubmitDisputeFeedbackInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The external processor's transaction ID. */
	externalTransactionId: string;
	/** The amount disputed. */
	amountDisputed?: string;
	/** The reason for the dispute. */
	disputeReason: BraintreeDisputeReasonInput;
	/** The current status of the dispute. */
	disputeStatus: BraintreeDisputeStatusInput;
	/** Timestamp when the dispute was received. */
	disputeCreatedAt?: BraintreeJsonValue;
};

/** Top-level input fields for submitting transaction feedback. */
export type BraintreeSubmitTransactionFeedbackInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The riskData ID returned in the evaluateTransactionRisk response for the original transaction. */
	riskDataId: string;
	/** The external processor's transaction ID. */
	externalTransactionId: string;
	/** Status details of payment. */
	externalPaymentResponse: BraintreeExternalPaymentResponseInputInput;
	/** Issuer response. */
	externalProcessorResponse?: BraintreeExternalProcessorResponseInputInput;
};

/** An override field that a merchant can pass in to set the challenge window size to display to the end cardholder. The ACS will reply with content that is formatted appropriately to this window size to allow for the best user experience. The sizes are width x height in pixels of the window… */
export type BraintreeThreeDSecureAuthenticationAcsWindowSizeInput =
	| 'FULL_PAGE'
	| 'W250_H400'
	| 'W390_H400'
	| 'W500_H600'
	| 'W600_H400';

/** Indicates the delivery timeframe if applicable. */
export type BraintreeThreeDSecureAuthenticationDeliveryTimeframeInput =
	| 'ELECTRONIC_DELIVERY'
	| 'OVERNIGHT_SHIPPING'
	| 'SAME_DAY_SHIPPING'
	| 'TWO_OR_MORE_DAY_SHIPPING';

/** Input fields for passing auxillary 3D Secure information manually, as opposed to tokenized on a single-use payment method ID. */
export type BraintreeThreeDSecureAuthenticationInputInput = {
	/** Braintree unique ID of the 3D Secure authentication performed for this transaction. You will only need to use this field if you are charging or authorizing a vaulted payment method ID. */
	authenticationId?: string;
	/** Results of a merchant-performed 3D Secure authentication. You will only need to use these fields if you've performed your own integration with a 3D Secure MPI provider (e.g. Cardinal Centinel). Otherwise, Braintree's SDKs handle this for you in our standard 3D Secure integration. */
	passThrough?: BraintreeThreeDSecurePassThroughInputInput;
	/** Specify whether to require 3D Secure verification to succeed before creating a transaction. Defaults to true for transactions sent through 3D Secure verification but to false for transactions not sent through 3D Secure verification. */
	required?: boolean;
};

/** Merchant product code. */
export type BraintreeThreeDSecureAuthenticationMerchantProductCodeInput =
	| 'ACCOMMODATION_RETAIL'
	| 'AIRLINE'
	| 'CAR_RENTAL'
	| 'CASH_DISPENSING'
	| 'DIGITAL_GOODS'
	| 'FUEL'
	| 'GENERAL_RETAIL'
	| 'LUXURY_RETAIL'
	| 'OTHER'
	| 'RESTAURANT'
	| 'SERVICES'
	| 'TRAVEL';

/** Indicates the shipping type for the transaction. */
export type BraintreeThreeDSecureAuthenticationShippingTypeInput =
	| 'DIGITAL_GOODS'
	| 'OTHER'
	| 'SHIP_TO_ADDRESS_ON_FILE'
	| 'SHIP_TO_BILLING_ADDRESS'
	| 'SHIP_TO_OTHER_ADDRESS'
	| 'SHIP_TO_STORE'
	| 'TICKETS_NOT_SHIPPED';

/** Indicates the type of transaction for 3D Secure authentication. */
export type BraintreeThreeDSecureAuthenticationTransactionTypeInput =
	| 'ADD_CARD'
	| 'CARDHOLDER_VERIFICATION'
	| 'DELAYED_SHIPMENT'
	| 'INSTALLMENT'
	| 'MAINTAIN_CARD'
	| 'PAYMENT'
	| 'PAYMENT_WITH_MULTIPLE_MERCHANTS'
	| 'RECURRING'
	| 'SPLIT_SHIPMENT';

/** The 3D Secure device channel. */
export type BraintreeThreeDSecureDeviceChannelInput =
	| 'BROWSER'
	| 'SDK'
	| 'THREE_R_I';

/** The billing address of the cardholder sent with 3D Secure Lookup requests. */
export type BraintreeThreeDSecureLookupBillingAddressInputInput = {
	/** The given (first) name associated with the billing address used for verification. */
	givenName?: string;
	/** The surname (last name) associated with the billing address used for verification. */
	surname?: string;
	/** The billing phone number used for verification. */
	phoneNumber?: string;
	/** Line 1 of the billing address used for verification. */
	line1?: string;
	/** Line 2 of the billing address used for verification. */
	line2?: string;
	/** Line 3 of the billing address used for verification. */
	line3?: string;
	/** City or locality of billing address used for verification. */
	locality?: string;
	/** State or region of billing address used for verification. */
	region?: string;
	/** Country code of billing address used for verification. */
	countryCode?: string;
	/** Postal code of billing address used for verification. */
	postalCode?: string;
};

/** Information about the cardholder's browser. */
export type BraintreeThreeDSecureLookupBrowserInformationInputInput = {
	/** Whether the cardholder browser can execute Java. */
	javaEnabled?: boolean;
	/** Whether the cardholder browser can execute JavaScript. */
	javascriptEnabled?: boolean;
	/** The exact content of the HTTP accept headers sent from the cardholder's browser. */
	acceptHeader?: string;
	/** The browser language as defined in IETF BCP47. */
	language?: string;
	/** The bit depth of the color palette for displaying images, in bits per pixel. */
	colorDepth?: number;
	/** Total height of the cardholder's screen in pixels. */
	screenHeight?: number;
	/** Total width of the cardholder's screen in pixels. */
	screenWidth?: number;
	/** Time difference between UTC time and the cardholder browser local time, in minutes. */
	timeZone?: number;
	/** The exact content of the HTTP user agent header. */
	userAgent?: string;
};

/** Additional information about the cardholder when authenticating through 3D Secure. */
export type BraintreeThreeDSecureLookupCardholderInformationInputInput = {
	/** The billing address of the cardholder. */
	billingAddress?: BraintreeThreeDSecureLookupBillingAddressInputInput;
};

/** Information about the client side lookup process. */
export type BraintreeThreeDSecureLookupClientInformationInputInput = {
	/** Version of the Braintree client-side SDK being used. */
	sdkVersion?: string;
	/** Version of 3D Secure requested when performing the lookup. */
	requestedThreeDSecureVersion?: string;
	/** Number of milliseconds taken for the issuer to collect device data. */
	issuerDeviceDataCollectionMillisecondsElapsed?: number;
	/** Whether device data collection by the issuer succeeded. */
	issuerDeviceDataCollectionResult?: boolean;
	/** Number of milliseconds taken for the 3D Secure server to collect device data. */
	threeDSecureServerDeviceDataCollectionMillisecondsElapsed?: number;
};

/** The shipping address of the transaction to be sent with 3D Secure Lookup requests. */
export type BraintreeThreeDSecureLookupShippingAddressInputInput = {
	/** The given (first) name associated with the shipping address used for verification. */
	givenName?: string;
	/** The surname (last name) associated with the shipping address used for verification. */
	surname?: string;
	/** The shipping phone number used for verification. */
	phoneNumber?: string;
	/** Line 1 of the shipping address used for verification. */
	line1?: string;
	/** Line 2 of the shipping address used for verification. */
	line2?: string;
	/** Line 3 of the shipping address used for verification. */
	line3?: string;
	/** City or locality of shipping address used for verification. */
	locality?: string;
	/** State or region of shipping address used for verification. */
	region?: string;
	/** Country code of shipping address used for verification. */
	countryCode?: string;
	/** Postal code of shipping address used for verification. */
	postalCode?: string;
};

/** Indicates the shipping method chosen for the transaction in the 3D Secure lookup. */
export type BraintreeThreeDSecureLookupShippingMethodInput =
	| 'ELECTRONIC_DELIVERY'
	| 'GROUND'
	| 'OVERNIGHT_EXPEDITED'
	| 'PRIORITY'
	| 'SAME_DAY'
	| 'SHIP_TO_STORE';

/** Additional information about the transaction when authenticating through 3D Secure. */
export type BraintreeThreeDSecureLookupTransactionInformationInputInput = {
	/** The email associated with the transaction. */
	email?: string;
	/** Indicates the shipping method chosen for the transaction in the 3D Secure lookup. */
	shippingMethod?: BraintreeThreeDSecureLookupShippingMethodInput;
	/** The phone number associated with the transaction. */
	phoneNumber?: string;
	/** The shipping address for the transaction. */
	shippingAddress?: BraintreeThreeDSecureLookupShippingAddressInputInput;
	/** The work phone number associated with the transaction. */
	workPhoneNumber?: string;
	/** Indicates the type of transaction. */
	transactionType?: BraintreeThreeDSecureAuthenticationTransactionTypeInput;
	/** Indicates the delivery timeframe if applicable. */
	deliveryTimeframe?: BraintreeThreeDSecureAuthenticationDeliveryTimeframeInput;
	/** For electronic delivery, email address to which the product was delivered. */
	deliveryEmail?: string;
	/** Indicates shipping type chosen for the transaction. */
	shippingType?: BraintreeThreeDSecureAuthenticationShippingTypeInput;
	/** Merchant product code. */
	productCode?: BraintreeThreeDSecureAuthenticationMerchantProductCodeInput;
	/** Indicates whether the cardholder is reordering merchandise purchased in a previous order. */
	reorderIndicator?: boolean;
	/** Indicates whether cardholder is placing an order with a future availability or release date. */
	preorderIndicator?: boolean;
	/** Expected date that a pre-ordered purchase will be available. */
	preorderDate?: string;
	/** The purchase amount total for prepaid gift cards. */
	giftCardAmount?: string;
	/** ISO 4217 currency code for the gift card purchased. */
	giftCardCurrencyCode?: BraintreeJsonValue;
	/** Total count of individual prepaid gift cards purchased. */
	giftCardCount?: number;
	/** Indicates whether the cardholder created the account during this transaction. */
	accountCreatedDuringTransaction?: boolean;
	/** Date the cardholder opened the account. */
	accountCreateDate?: string;
	/** Indicates whether the cardholder changed the account during this transaction. This includes changes to the billing or shipping address, new payment accounts or new users added. */
	accountChangedDuringTransaction?: boolean;
	/** Date the cardholder's account was last changed. This includes changes to the billing or shipping address, new payment accounts or new users added. */
	accountChangeDate?: string;
	/** Indicates whether the cardholder changed or reset the password on the account during this transaction. */
	accountPasswordChangedDuringTransaction?: boolean;
	/** Date the cardholder changed or reset the password on the account. */
	accountPasswordChangeDate?: string;
	/** Indicates whether this transaction represents the first use of this shipping address. */
	firstUseOfShippingAddress?: boolean;
	/** Date when the shipping address used for this transaction was first used. */
	shippingAddressFirstUsageDate?: string;
	/** Number of transactions (successful or incomplete) for this cardholder account within the last 24 hours. */
	transactionCountDay?: number;
	/** Number of transactions (successful or incomplete) for this cardholder account within the last year. */
	transactionCountYear?: number;
	/** Number of attempts that have been made to add a card to this account in the last 24 hours. */
	addCardAttempts?: number;
	/** Number of purchases with this cardholder account during the previous six months. */
	accountPurchases?: number;
	/** Indicates whether the merchant experienced suspicious activity (including previous fraud) on the account. */
	suspiciousActivityObserved?: boolean;
	/** Indicates if the cardholder name on the account is identical to the shipping name used for the transaction. */
	accountNameMatchesShippingName?: boolean;
	/** Indicates whether the payment method was added to the cardholder account during this transaction. */
	paymentMethodAddedDuringTransaction?: boolean;
	/** Date the payment method was added to the cardholder account. */
	paymentMethodAddedToAccountDate?: string;
	/** An override field that a merchant can pass in to set the challenge window size to display to the end cardholder. The ACS will reply with content that is formatted appropriately to this window size to allow for the best user experience. The sizes are width x height in pixels of the window… */
	acsWindowSize?: BraintreeThreeDSecureAuthenticationAcsWindowSizeInput;
	/** This field indicates the maximum amount of time for all 3DS 2.0 messages to be communicated between all components (in minutes). Minimum is 05. Defaults to 15. */
	sdkMaxTimeout?: number;
	/** Indicates whether cardholder billing and shipping addresses match. */
	billingAddressMatchesShippingAddress?: boolean;
	/** Additional cardholder account information. */
	accountId?: string;
	/** The IP address of the cardholder. Both IPv4 and IPv6 formats are supported. */
	ipAddress?: string;
	/** Brief Description of items purchased. */
	orderDescription?: string;
	/** Tax amount. */
	taxAmount?: string;
	/** Information about the cardholder's browser. */
	browserInformation?: BraintreeThreeDSecureLookupBrowserInformationInputInput;
	/** Indicates the maximum number of authorizations for installment payments. An integer value greater than 1 indicating the maximum number of permitted authorizations for installment payments. */
	installment?: number;
	/** Datetime of original purchase. */
	purchaseDate?: BraintreeJsonValue;
	/** The date after which no further recurring authorizations should be performed. */
	recurringEnd?: string;
	/** Integer value indicating the minimum number of days between recurring authorizations. A frequency of monthly is indicated by the value 28. Multiple of 28 days will be used to indicate months. Example: 6 months = 168. */
	recurringFrequency?: number;
	/** The channel for the transaction. */
	deviceChannel?: BraintreeThreeDSecureDeviceChannelInput;
};

/** 3RI (3DS Requester Initiated) request. */
export type BraintreeThreeDSecureMerchantInitiatedRequestInputInput = {
	/** The type of 3RI request. */
	requestType: BraintreeThreeDSecureMerchantInitiatedRequestTypeInput;
	/** Information about the customer-initiated 3DS. */
	priorAuthentication: BraintreeThreeDSecurePriorAuthenticationInputInput;
	/** Directory server name of the merchant on whose behalf the customer-initiated 3DS was performed. Required when requestType is `PAYMENT_WITH_MULTIPLE_MERCHANTS`. */
	merchantOnRecordName?: string;
};

/** The 3D Secure Merchant Initiated Request Type. */
export type BraintreeThreeDSecureMerchantInitiatedRequestTypeInput =
	| 'DELAYED_SHIPMENT'
	| 'INSTALLMENT'
	| 'PAYMENT_WITH_MULTIPLE_MERCHANTS'
	| 'RECURRING'
	| 'SPLIT_SHIPMENT';

/** Results of a merchant-performed 3D Secure authentication. */
export type BraintreeThreeDSecurePassThroughInputInput = {
	/** The value of the electronic commerce indicator (ECI) flag, which indicates the outcome of the 3D Secure authentication. */
	eciFlag: BraintreeJsonValue;
	/** Cardholder authentication verification value or CAVV. The main encrypted message issuers and card networks use to verify authentication has occurred. Mastercard uses an AVV (Authentication Verification Value) message and American Express uses an AEVV (American Express Verification Value)… */
	cavv?: string;
	/** Transaction identifier resulting from 3D Secure authentication. Uniquely identifies the transaction and sometimes required in the authorization message. Must be base64-encoded. This field will no longer be used in 3D Secure 2 authentications. */
	xId?: string;
	/** 3D Secure server transaction identifier resulting from 3D Secure authentication. */
	threeDSecureServerTransactionId?: string;
	/** The version of 3D Secure authentication used for the transaction. Required on Visa and Mastercard authentications. */
	version?: BraintreeJsonValue;
	/** The 3D Secure directory server response. */
	directoryServerResponse?: BraintreeJsonValue;
	/** The algorithm used to generate the CAVV value. This is only returned for Mastercard SecureCode transactions (3DS 1.0). */
	cavvAlgorithm?: BraintreeJsonValue;
	/** A unique identifier for the 3D Secure 2 interaction with the card brand directory server. This field must be supplied for Mastercard Identity Check. */
	directoryServerTransactionId?: string;
	/** Specifies which network was used during 3D Secure authentication, so processing occurs on the same network. This is primarily for dual-network cards (e.g., eftpos cards). If not supplied, Braintree selects the network automatically, which, for dual-network cards, may not match the network used… */
	network?: BraintreeThreeDSecurePassThroughNetworkInput;
};

/** The payment network used during 3D Secure authentication. */
export type BraintreeThreeDSecurePassThroughNetworkInput =
	| 'EFTPOS'
	| 'MASTERCARD'
	| 'VISA';

/** The authentication details of the customer-initiated 3DS performed externally. */
export type BraintreeThreeDSecurePriorAuthenticationDetailsInputInput = {
	/** The Directory Server Transaction ID of the customer-initiated 3DS. */
	dsTransactionId?: string;
	/** The Access Control Server Transaction ID of the customer-initiated 3DS. */
	acsTransactionId?: string;
	/** Mechanism used to authenticate the customer-initiated 3DS. */
	authenticationMethod?: BraintreeThreeDSecurePriorAuthenticationMethodInput;
	/** DateTime of the customer-initiated 3DS. */
	authenticationTime?: BraintreeJsonValue;
};

/** Information about the customer-initiated 3DS. */
export type BraintreeThreeDSecurePriorAuthenticationInputInput = {
	/** The authenticationId of the customer-initiated 3DS performed at Braintree. 255 characters maximum. */
	authenticationId?: string;
	/** The authentication details of the customer-initiated 3DS performed externally. To be sent in lieu of authenticationId. */
	authenticationDetails?: BraintreeThreeDSecurePriorAuthenticationDetailsInputInput;
};

/** The 3D Secure Prior Authentication Method. */
export type BraintreeThreeDSecurePriorAuthenticationMethodInput =
	| 'AVS_VERIFIED'
	| 'CHALLENGE'
	| 'FRICTIONLESS'
	| 'OTHER_ISSUER_METHOD';

/** Top-level input fields for tokenizing an Apple Pay card. */
export type BraintreeTokenizeApplePayCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for an Apple Pay payment token. */
	applePaymentToken: BraintreeApplePaymentTokenInputInput;
};

/** Top-level input fields for tokenizing a credit card. */
export type BraintreeTokenizeCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for a credit card. */
	creditCard: BraintreeCreditCardInputInput;
	/** Credit card tokenization options. */
	options?: BraintreeTokenizeCreditCardOptionsInputInput;
};

/** Credit card tokenization options. */
export type BraintreeTokenizeCreditCardOptionsInputInput = {
	/** Whether to run validations on credit card fields. Validations default to true when supported by the authentication method; otherwise they default to false and cannot be enabled. */
	validate?: boolean;
};

/** Top-level input fields for tokenizing Custom Actions. */
export type BraintreeTokenizeCustomActionsPaymentMethodInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for a Custom Actions payment method. */
	customActionsPaymentMethod: BraintreeCustomActionsPaymentMethodInputInput;
};

/** Top-level input fields for tokenizing a CVV, otherwise known as CSC or CVC. */
export type BraintreeTokenizeCvvInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** A 3 or 4 digit card verification value assigned to credit cards. The CVV will never be stored, but it can be provided with one-time requests to verify the card. */
	cvv: BraintreeJsonValue;
};

/** Top-level input fields for tokenizing an EMV card. */
export type BraintreeTokenizeEmvCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for an EMV card. */
	emvCard: BraintreeEmvCardInputInput;
	/** Metadata from the payment reader. */
	paymentReaderMetadata: BraintreePaymentReaderMetadataInputInput;
};

/** Top-level input fields for tokenizing a magstripe card. */
export type BraintreeTokenizeMagstripeCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for a magstripe card. */
	magstripeCard: BraintreeMagstripeCardInputInput;
	/** Metadata from the payment reader. */
	paymentReaderMetadata: BraintreePaymentReaderMetadataInputInput;
};

/** Top-level input field for tokenizing a network token. */
export type BraintreeTokenizeNetworkTokenInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for a network token object. */
	networkToken: BraintreeNetworkTokenInputInput;
};

/** Top-level input fields for tokenizing a PayPal account. */
export type BraintreeTokenizePayPalBillingAgreementInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Braintree merchant account ID associated with the PayPal account to be used for the One-Time payment tokenization. */
	merchantAccountId?: string;
	/** Input fields for a PayPal Billing Agreement. */
	billingAgreement: BraintreePayPalBillingAgreementInputInput;
};

/** Top-level input fields for tokenizing a PayPal account. */
export type BraintreeTokenizePayPalOneTimePaymentInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Braintree merchant account ID associated with the PayPal account to be used for the One-Time payment tokenization. */
	merchantAccountId?: string;
	/** Input fields for a PayPal One-Time Payment. */
	paypalOneTimePayment: BraintreePayPalOneTimePaymentInputInput;
};

/** Top-level input fields for tokenizing a US bank account. */
export type BraintreeTokenizeUsBankAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Input fields for a US bank account object. */
	usBankAccount: BraintreeUsBankAccountInputInput;
};

/** Customer details to be stored on the transaction itself, if the transaction is not associated with a customer. Used for fraud detection purposes. */
export type BraintreeTransactionCustomerDetailsInputInput = {
	/** Email address for the customer. */
	email?: string;
	/** Phone number for the customer. */
	phoneNumber?: string;
	/** First name of the customer. 255 character maximum. */
	firstName?: string;
	/** Last name of the customer. 255 character maximum. */
	lastName?: string;
};

/** Fields used to define what will appear on a customer's bank statement for a specific purchase. */
export type BraintreeTransactionDescriptorInputInput = {
	/** The value in the business name field of a customer's statement. */
	name?: string;
	/** The value in the phone number field of a customer's statement. */
	phone?: string;
	/** The value in the URL/web address field of a customer's statement. */
	url?: string;
};

/** Input for transactions created with credit cards vaulted in an external vault, not the Braintree Vault. Do not use for transactions created from Braintree multi-use payment methods, or from single-use payment methods which will not be stored in an external vault. */
export type BraintreeTransactionExternalVaultOptionsInputInput = {
	/** The credit card's association with an external vault. */
	status: BraintreeExternalVaultStatusInput;
	/** The network transaction ID of the first _transaction_ after which this payment method was stored in the external vault. If the `status` is `WILL_VAULT`, do not pass this value; the network transaction ID of the resulting transaction can be passed in this field for _subsequent_ transactions. If… */
	verifyingNetworkTransactionId?: string;
	/** The mastercard transaction link ID of the first _transaction_ after which this payment method was stored in the external vault. If the `status` is `WILL_VAULT`, do not pass this value; the mastercard transaction link ID of the resulting transaction can be passed in this field for _subsequent_… */
	previousMastercardTransactionLinkId?: string;
};

/** Input fields for industry data. Only one of the input fields may be provided. */
export type BraintreeTransactionIndustryInputInput = {
	/** Input fields for lodging data. */
	lodging?: BraintreeIndustryLodgingInputInput;
	/** Input fields for cruise data. */
	cruise?: BraintreeIndustryCruiseInputInput;
	/** Input fields for flight data. */
	flight?: BraintreeIndustryFlightInputInput;
};

/** Input fields for creating a transaction. */
export type BraintreeTransactionInputInput = {
	/** Billing amount of the request. This value must be greater than 0, and must match the currency format of the merchant account. This can only contain numbers and one decimal point (e.g. x.xx). Can't be greater than the maximum allowed by the processor. */
	amount: string;
	/** Merchant account ID used to process the transaction. Currency is also determined by merchant account ID. If no merchant account ID is specified, we will use your default merchant account. */
	merchantAccountId?: string;
	/** Additional information about the transaction. On PayPal transactions, this field maps to the PayPal invoice number. PayPal invoice numbers must be unique in your PayPal business account. Maximum 255 characters or 127 for PayPal transactions. */
	orderId?: string;
	/** ID of exchange rate quote to be used for the transaction. */
	exchangeRateQuoteId?: string;
	/** A purchase order identification value you associate with this transaction. *Required for Level 2 processing*. */
	purchaseOrderNumber?: string;
	/** Customer device information, which is sent directly to supported processors for fraud analysis. */
	riskData?: BraintreeRiskDataInputInput;
	/** Collection of custom field/value pairs. You must [set up each custom field in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#creating-a-custom-field) prior to passing it with a request. */
	customFields?: Array<BraintreeCustomFieldInputInput>;
	/** Fields used to define what will appear on a customer's bank statement for a specific purchase. */
	descriptor?: BraintreeTransactionDescriptorInputInput;
	/** The initiator of the payment. Payment can either be merchant-initiated or customer-initiated. If the transaction is an ecommerce transaction initiated by the customer, no value is passed. */
	paymentInitiator?: BraintreePaymentInitiatorInput;
	/** For partners and shopping carts only. If you are a shopping cart provider or other Braintree partner, pass a string identifier for your service. For PayPal transactions, this maps to paypal.bn_code. */
	channel?: string;
	/** If charging a single-use payment method, optional ID of a customer to associate the transaction with. If vaulting the single-use payment method, this customer will be associated with the resulting multi-use payment method. */
	customerId?: string;
	/** Shipping information. *Required for Level 3 processing*. */
	shipping?: BraintreeTransactionShippingInputInput;
	/** Tax information about the transaction. *Required for Level 2 processing*. */
	tax?: BraintreeTransactionTaxInputInput;
	/** Discount amount that was included in the total transaction amount. Does not add to the total amount the payment method will be charged. This value can't be negative. Please note that this field is not used on PayPal transactions. *Required for Level 3 processing*. */
	discountAmount?: string;
	/** Surcharge amount that was included in the total transaction amount. Does not add to the total amount the payment method will be charged. This value can't be negative. *Required for Visa Rent Discount Program*. */
	surchargeAmount?: string;
	/** Line items for this transaction. Up to 249 line items may be specified. *Required for Level 3 processing*. */
	lineItems?: Array<BraintreeTransactionLineItemInputInput>;
	/** When a single-use payment method is used to create this transaction, it can be automatically stored in the vault after transacting. If this field is left blank, the single-use payment method will not be vaulted. */
	vaultPaymentMethodAfterTransacting?: BraintreeVaultPaymentMethodAfterTransactingInputInput;
	/** Customer information to be stored on the transaction and used for fraud protection. Use this if you wish to pass customer information on a transaction without creating an independent stored customer record in the vault. This parameter can only be used if you do not pass `customerId`, and if you… */
	customerDetails?: BraintreeTransactionCustomerDetailsInputInput;
	/** The values provided will take precedence over any similar fields, and will only be used for processing. These values will not update any similar fields and will not be returned in responses. */
	processingOverrides?: BraintreeTransactionProcessingOverridesInputInput;
	/** Industry data information. Only one of the three sub-input fields can be provided. */
	industry?: BraintreeTransactionIndustryInputInput;
	/** Controls whether to allow partial authorizations (or "partial approvals") for this transaction. Defaults to false. */
	acceptPartialAuthorization?: boolean;
	/** Details of the Payment Facilitator (mandatory for PayFac Merchants). */
	paymentFacilitator?: BraintreePaymentFacilitatorInputInput;
	/** Merchant Category Code (MCC) used to classify the type of business associated with this transaction. Defaults to merchant account's configured MCC unless explicitly overridden during transaction creation. */
	merchantCategoryCode?: BraintreeJsonValue;
};

/** Data for individual line items on a transaction. */
export type BraintreeTransactionLineItemInputInput = {
	/** Item name. Maximum 35 characters, or 127 characters for PayPal transactions. *Required for Level 3 processing*. */
	name: string;
	/** Indicates whether the line item is a sale or refund. *Required for Level 3 processing*. */
	kind: BraintreeTransactionLineItemTypeInput;
	/** Number of units of the item purchased. Can include up to 4 decimal places. This value can't be negative or zero. *Required for Level 3 processing*. */
	quantity: string;
	/** Per-unit price of the item. Maximum 4 decimal places, or 2 decimal places for PayPal transactions. This value can't be negative or zero. *Required for Level 3 processing*. */
	unitAmount: string;
	/** Total price amount for the line item: quantity multiplied by unitAmount. Can include up to 2 decimal places. *Required for Level 3 processing*. */
	totalAmount: string;
	/** Per-unit tax price of the item. Can include up to 2 decimal places. This value can't be negative or zero. *Required for Level 3 processing*. */
	unitTaxAmount?: string;
	/** Tax amount for the line item. Can include up to 2 decimal places. This value can't be negative. *Required for Level 3 processing*. */
	taxAmount?: string;
	/** Amount of discount for the line item. Can include up to 2 decimal places. This value can't be negative. Please note that this field is not used on PayPal transactions. *Required for Level 3 processing*. */
	discountAmount?: string;
	/** The unit of measure or the unit of measure code. Maximum 12 characters. *Required for Level 3 processing*. */
	unitOfMeasure?: string;
	/** Product or UPC code for the item. Maximum 12 characters, or 127 characters for PayPal transactions. *Required for Level 3 processing*. */
	productCode?: string;
	/** Code used to classify items purchased and track the total amount spent across various categories of products and services. Different corporate purchasing organizations may use different standards, but the [United Nations Standard Products and Services Code (UNSPSC)](https://www.unspsc.org/) is… */
	commodityCode?: string;
	/** Item description. Maximum 127 characters. *Required for Level 3 processing*. */
	description?: string;
	/** A URL to information about the product. *Required for Level 3 processing*. */
	url?: string;
	/** The type of the line item, i.e., physical, digital etc. */
	itemType?: string;
	/** URL to an image that represents the product. Max 1024 characters. */
	imageUrl?: string;
	/** UPC of the line item. */
	upc?: BraintreeLineItemUpcInputInput;
};

/** Indicates whether a transaction line item is a debit (sale) or credit (refund). */
export type BraintreeTransactionLineItemTypeInput = 'CREDIT' | 'DEBIT';

/** Data for individual line items for adding package trackers for transactions. */
export type BraintreeTransactionPackageTrackingLineItemInputInput = {
	/** Item name. Maximum 127 characters. */
	name: string;
	/** Number of units of the item purchased. Can include up to 4 decimal places. This value can't be negative or zero. */
	quantity: string;
	/** Product code(SKU) for the item. */
	productCode?: string;
	/** Item description. */
	description?: string;
	/** A URL to information about the product. */
	url?: BraintreeJsonValue;
	/** URL to an image that represents the product. */
	imageUrl?: BraintreeJsonValue;
	/** UPC of the line item. */
	upc?: BraintreeLineItemUpcInputInput;
};

/** Processing overrides are additional data fields to be used only for processing. Provided values will take precedence over any similar fields(e.g. `processingOverrides.customerEmail` takes precedence over the vaulted customer's email address). However, these values will not update any similar… */
export type BraintreeTransactionProcessingOverridesInputInput = {
	/** Customer's email address to be used by the processor. */
	customerEmail?: string;
	/** Customer's first name to be used by the processor. */
	customerFirstName?: string;
	/** Customer's last name to be used by the processor. */
	customerLastName?: string;
	/** Customer's tax identifier to be used by the processor. It is the social security number analogue for the corresponding country. */
	customerTaxIdentifier?: string;
};

/** Input fields used to define a transaction for risk evaluation. */
export type BraintreeTransactionRiskEvaluateInputInput = {
	/** Amount of a transaction under risk evaluation. */
	amount: BraintreeMonetaryAmountInputInput;
	/** The payment processor handling the transaction. */
	externalProcessor?: BraintreeExternalProcessorInput;
	/** Additional information about the transaction. On PayPal transactions, this field maps to the PayPal invoice number. PayPal invoice numbers must be unique in your PayPal business account. Maximum 255 characters or 127 for PayPal transactions. */
	orderId?: string;
	/** Customer device information, which is sent directly for fraud analysis. */
	riskData?: BraintreeRiskDataInputInput;
	/** Collection of Fraud Protection custom field/value pairs passed through for Fraud Protection rule evaluation. No field definition is required up-front. */
	fraudProtectionCustomFields?: Array<BraintreeFraudProtectionCustomFieldInputInput>;
	/** The initiator of the payment. Payment can either be merchant-initiated or customer-initiated. If the transaction is an ecommerce transaction initiated by the customer, no value is passed. */
	paymentInitiator?: BraintreePaymentInitiatorInput;
	/** If charging a single-use payment method, optional ID of a customer to associate the transaction with. If vaulting the single-use payment method, this customer will be associated with the resulting multi-use payment method. */
	customerId?: string;
	/** Customer information to be stored on the transaction and used for fraud protection. Use this if you wish to pass customer information on a transaction without creating an independent stored customer record in the vault. This parameter can only be used if you do not pass `customerId`, and if you… */
	customerDetails?: BraintreeTransactionCustomerDetailsInputInput;
	/** Shipping address for the transaction. */
	shippingAddress?: BraintreeAddressInputInput;
	/** Billing address for the transaction. */
	billingAddress?: BraintreeAddressInputInput;
	/** Line items for this transaction. Up to 249 line items may be specified. *Required for Level 3 processing*. */
	lineItems?: Array<BraintreeTransactionLineItemInputInput>;
};

/** Input fields for searching for transactions. */
export type BraintreeTransactionSearchInputInput = {
	/** Find transactions with an ID or IDs. */
	id?: BraintreeSearchValueInputInput;
	/** Find transactions with a given transaction status. */
	status?: BraintreeSearchTransactionStatusInputInput;
	/** Find transactions based on the given transaction status transition times. */
	statusTransition?: BraintreeSearchTransactionStatusTransitionInputInput;
	/** Find transactions based on the time they were created. */
	createdAt?: BraintreeSearchTimestampInputInput;
	/** Find transactions for a given amount or currency. */
	amount?: BraintreeMonetaryAmountSearchInputInput;
	/** Find transactions with a given orderId. */
	orderId?: BraintreeSearchTextInputInput;
	/** Find payments processed through a merchant account ID or IDs. */
	merchantAccountId?: BraintreeSearchPaymentMerchantAccountIdInputInput;
	/** Find transactions with a given customer. */
	customer?: BraintreeSearchPaymentCustomerInputInput;
	/** Find transactions created by charging payment methods of the given type. */
	paymentMethodSnapshotType?: BraintreeSearchPaymentMethodSnapshotTypeInputInput;
	/** Find transactions by their disbursement date. Only use this search criteria if you have an eligible merchant account. Note that transactions can only be disbursed after they reach the SETTLED status. */
	disbursementDate?: BraintreeSearchDateInputInput;
	/** Find transactions created with a given transaction source. */
	source?: BraintreeSearchTransactionSourceInputInput;
	/** Find transactions by the batch ID under which the transaction was submitted for settlement. */
	settlementBatchId?: BraintreeSearchTextInputInput;
	/** Find transactions based on information about the payment method used for the transaction. */
	paymentMethod?: BraintreeSearchPaymentPaymentMethodInputInput;
	/** Find transactions created by a third party via the Grant API using a given OAuth application client ID. */
	facilitatorOAuthApplicationClientId?: BraintreeSearchValueInputInput;
	/** Find transactions with a user ID or IDs. */
	userId?: BraintreeSearchValueInputInput;
	/** Find transactions by the ID of the store that the transaction was processed in. */
	storeId?: BraintreeSearchValueInputInput;
	/** Find transactions by the reader ID. */
	readerId?: BraintreeSearchValueInputInput;
	/** Find transactions by the shipping address. */
	shippingAddress?: BraintreeSearchAddressInputInput;
	/** Find transactions by the billing address. */
	billingAddress?: BraintreeSearchAddressInputInput;
	/** Find transactions by dispute received date. */
	disputeReceivedDate?: BraintreeSearchDateInputInput;
	/** Find transactions by the processor authorization code. */
	processorAuthorizationId?: BraintreeSearchTextInputInput;
	/** Find fully or partially authorized transactions. */
	partiallyAuthorized?: boolean;
	/** Find transactions by the processing mode. */
	processingMode?: BraintreeSearchProcessingModeInputInput;
	/** Find transactions by the ACH type used. */
	achType?: BraintreeSearchACHTypeInputInput;
};

/** Information related to shipping a physical product. */
export type BraintreeTransactionShippingInputInput = {
	/** Shipping destination address information. *Required for Level 3 processing*. */
	shippingAddress?: BraintreeAddressInputInput;
	/** Shipping cost on the entire transaction. *Required for Level 3 processing*. */
	shippingAmount?: string;
	/** The postal code of the source shipping location, in any country's format. *Required for Level 3 processing*. */
	shipsFromPostalCode?: string;
	/** The shipping method. */
	shippingMethod?: BraintreeTransactionShippingMethodInput;
	/** Shipping tax amount on the entire transaction. *Required for Level 3 processing*. */
	shippingTaxAmount?: string;
};

/** Shipping method. */
export type BraintreeTransactionShippingMethodInput =
	| 'ELECTRONIC'
	| 'GROUND'
	| 'NEXT_DAY'
	| 'PICKUP_IN_STORE'
	| 'PRIORITY'
	| 'SAME_DAY'
	| 'SHIP_TO_STORE';

/** Information related to taxes on the transaction. */
export type BraintreeTransactionTaxInputInput = {
	/** Amount of tax that was included in the total transaction amount. Does not add to the total amount the payment method will be charged. *Required for Level 2 processing* unless `taxExempt` is `true`. */
	taxAmount?: string;
	/** Whether the transaction should be considered eligible for tax exemption. *Required for Level 2 processing*. */
	taxExempt?: boolean;
};

/** Input fields for unregistering a domain from Apple Pay. */
export type BraintreeUnregisterApplePayDomainInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** Domain to unregister from Apple Pay. Must be a domain name as defined by the Domain Name System (DNS), e.g. "example.com". */
	domain: string;
};

/** The type of UPC(Universal Product Code). */
export type BraintreeUpcTypeInput =
	| 'UPC_2'
	| 'UPC_5'
	| 'UPC_A'
	| 'UPC_B'
	| 'UPC_C'
	| 'UPC_D'
	| 'UPC_E';

/** Top-level input fields for updating a multi-use credit card to use a new billing address. */
export type BraintreeUpdateCreditCardBillingAddressInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The multi-use credit card for which the billing address will be updated or added. */
	paymentMethodId: string;
	/** The new billing address. */
	billingAddress?: BraintreeAddressInputInput;
	/** Input fields that specify options for verifying the credit card with the new billing address. By default, a verification will be performed. If the verification fails, the update will not be performed. */
	verification?: BraintreeCreditCardVerificationOptionsInputInput;
};

/** Top-level input fields for updating a multi-use credit card to use a new cardholder name. */
export type BraintreeUpdateCreditCardCardholderNameInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The multi-use credit card for which the expiration date will be updated or added. */
	paymentMethodId: string;
	/** The new cardholder name that will be added to the multi-use credit card. */
	cardholderName: string;
	/** Input fields that specify options for verifying the credit card with the new billing address. By default, a verification will be performed. If the verification fails, the update will not be performed. */
	verification?: BraintreeCreditCardVerificationOptionsInputInput;
};

/** Top-level input fields for updating a multi-use credit card to use a new expiration date. */
export type BraintreeUpdateCreditCardExpirationDateInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The multi-use credit card for which the expiration date will be updated or added. */
	paymentMethodId: string;
	/** The new four-digit year associated with a credit card, formatted `YYYY`. */
	expirationYear?: BraintreeJsonValue;
	/** The new expiration month of a credit card, formatted `MM`. */
	expirationMonth?: BraintreeJsonValue;
	/** Input fields that specify options for verifying the credit card with the new billing address. By default, a verification will be performed. If the verification fails, the update will not be performed. */
	verification?: BraintreeCreditCardVerificationOptionsInputInput;
};

/** Input for creating or updating custom fields on a transaction or a refund. */
export type BraintreeUpdateCustomFieldsInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the transaction or the refund to update. */
	id: string;
	/** The list of custom fields to update. You must [set up each custom field in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#creating-a-custom-field) prior to passing it with a request. */
	customFields: Array<BraintreeCustomFieldInputInput>;
};

/** Top-level field for updating a customer. */
export type BraintreeUpdateCustomerInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the customer to be updated. */
	customerId: string;
	/** Input fields for the updates to be made on the customer. */
	customer?: BraintreeCustomerInputInput;
};

/** Input fields for storing EMV data required for capture requests. */
export type BraintreeUpdateEmvCaptureDataInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The transaction id. */
	transactionId: string;
	/** EMV data. */
	emvData: string;
};

/** Input fields for updating an in-store location. */
export type BraintreeUpdateInStoreLocationInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the location to be updated. */
	locationId: string;
	/** Input fields to update an in-store location. */
	location: BraintreeInStoreLocationUpdateInputInput;
};

/** Input fields for updating an in-store reader. */
export type BraintreeUpdateInStoreReaderInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the in-store reader to update. */
	readerId: string;
	/** The new name for the in-store reader. */
	name?: string;
	/** The new location ID for the in-store reader. */
	locationId?: string;
};

/** Operation type for updating recurring billing subscription modifications (add-ons and discounts). */
export type BraintreeUpdateModificationOperationInput =
	| 'ADD'
	| 'EDIT'
	| 'REMOVE';

/** Input fields for updating a PayPal one-time payment. */
export type BraintreeUpdatePayPalOneTimePaymentInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The payment method ID of the PayPal payment to update. */
	paymentMethodId: string;
	/** Total amount for the payment. */
	amount?: BraintreeMonetaryAmountInputInput;
	/** The amount breakdown for this transaction. */
	amountBreakdown?: BraintreePayPalAmountBreakDownInputInput;
	/** The line items for this payment. */
	lineItems?: Array<BraintreePayPalLineItemInputInput>;
	/** List of shipping options offered by the payee or merchant to the payer to ship or pick up their items. */
	shippingOptions?: Array<BraintreePayPalShippingOptionInputInput>;
	/** Shipping address. */
	shippingAddress?: BraintreeAddressInputInput;
	/** Custom field for merchant tracking. */
	customField?: string;
	/** Description shown in PayPal emails. */
	description?: string;
	/** The PayPal invoice number. It must be unique in your PayPal business account and can contain a maximum of 127 characters. If specified, transactions created from the resulting payment method will have this orderId. */
	orderId?: string;
	/** Email address of the payee. */
	payeeEmail?: BraintreeJsonValue;
};

/** Top-level input fields for updating a subscription. */
export type BraintreeUpdateRecurringBillingSubscriptionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The ID of the subscription to update. */
	subscriptionId: string;
	/** Updating a plan only changes the association; the price is not automatically changed. You can only update to a plan with the same billing cycle. You can't edit the plan on a Past Due, Expired, or Canceled subscription. */
	planId?: string;
	/** The merchant account ID used to create the subscription's transactions. Currency is also determined by merchant account ID and it must match the Plan's currency. */
	merchantAccountId?: string;
	/** The new base price for the subscription. Must be a positive decimal value (e.g., 10 or 10.00). Overrides the previous price. Cannot be changed if the subscription is Past Due, Expired, or Canceled. Currency is determined by the merchant account. */
	price?: string;
	/** The number of times the billing cycle will be executed. Set to 0 to indicate the subscription never expires (bills indefinitely). Valid range: 0-999. */
	numberOfBillingCycles?: number;
	/** The payment method identifier to use for this subscription. Accepts single-use or multi-use payment methods. A single-use payment method will be vaulted automatically. */
	paymentMethodId?: string;
	/** The description displayed to customers in PayPal email receipts. 127 character maximum. */
	payPalDescription?: string;
	/** How to apply add-on and discount modifications. */
	modifications?: BraintreeRecurringBillingSubscriptionModificationInputInput;
	/** Optional execution flags for subscription updates. */
	overrides?: BraintreeUpdateRecurringBillingSubscriptionOptionsInputInput;
	/** Update the bank statement descriptor fields. */
	descriptor?: BraintreeRecurringBillingSubscriptionDescriptorInputInput;
};

/** Input fields for subscription update options. */
export type BraintreeUpdateRecurringBillingSubscriptionOptionsInputInput = {
	/** A flag that specifies whether the change in subscription price should be prorated. If omitted, defaults to the merchant account's prorate upgrades/downgrades setting. */
	prorateCharges?: boolean;
	/** By default, if the transaction for the prorated amount fails, the subscription is reverted. If you would like to continue with the update to the subscription and add the prorated amount to the balance even though the transaction failed, you should set this field to false. */
	revertSubscriptionOnProrationFailure?: boolean;
};

/** Input for managing add-ons when updating a recurring billing subscription plan. */
export type BraintreeUpdateRecurringBillingSubscriptionPlanAddOnInputInput = {
	/** The operation to perform. */
	action: BraintreeUpdateModificationOperationInput;
	/** The ID of the add-on. For ADD, this is the template ID. For EDIT and REMOVE, this is the existing add-on ID on the plan. */
	addOnId: string;
	/** The amount for this add-on. */
	amount?: string;
	/** The name of the add-on. */
	name?: string;
	/** A description of the add-on. */
	description?: string;
	/** The number of times the billing cycle will be executed. For ADD, omit to inherit from the template. For EDIT, omit to keep the current value. Pass 0 to set as never expires. */
	numberOfBillingCycles?: number;
};

/** Top-level input fields for updating a recurring billing subscription plan add-on template. */
export type BraintreeUpdateRecurringBillingSubscriptionPlanAddOnTemplateInputInput =
	{
		/** An identifier used to reconcile requests and responses. 255 characters maximum. */
		clientMutationId?: string;
		/** The add-on's identifier. */
		id: string;
		/** The name of the add-on. */
		name?: string;
		/** A description of the add-on. */
		description?: string;
		/** The add-on amount. */
		amount?: string;
		/** The number of times the billing cycle will be executed. Use 0 to indicate the add-on never expires. */
		numberOfBillingCycles?: number;
	};

/** Input for managing discounts when updating a recurring billing subscription plan. */
export type BraintreeUpdateRecurringBillingSubscriptionPlanDiscountInputInput =
	{
		/** The operation to perform. */
		action: BraintreeUpdateModificationOperationInput;
		/** The ID of the discount. For ADD, this is the template ID. For EDIT and REMOVE, this is the existing discount ID on the plan. */
		discountId: string;
		/** The amount for this discount. */
		amount?: string;
		/** The name of the discount. */
		name?: string;
		/** A description of the discount. */
		description?: string;
		/** The number of times the billing cycle will be executed. For ADD, omit to inherit from the template. For EDIT, omit to keep the current value. Pass 0 to set as never expires. */
		numberOfBillingCycles?: number;
	};

/** Top-level input fields for updating a recurring billing subscription plan discount template. */
export type BraintreeUpdateRecurringBillingSubscriptionPlanDiscountTemplateInputInput =
	{
		/** An identifier used to reconcile requests and responses. 255 characters maximum. */
		clientMutationId?: string;
		/** The discount's identifier. */
		id: string;
		/** The name of the discount. */
		name?: string;
		/** A description of the discount. */
		description?: string;
		/** The discount amount. */
		amount?: string;
		/** The number of times the billing cycle will be executed. Use 0 to indicate the discount never expires. */
		numberOfBillingCycles?: number;
	};

/** Top-level input fields for updating a recurring billing subscription plan. */
export type BraintreeUpdateRecurringBillingSubscriptionPlanInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** The plan's identifier. */
	id: string;
	/** The name of the plan. */
	name?: string;
	/** A description of the plan. */
	description?: string;
	/** The base price and currency for the plan. */
	monetaryAmount?: BraintreeMonetaryAmountInputInput;
	/** The day of the month the subscription is billed. */
	billingDayOfMonth?: number;
	/** Specifies the billing interval of the plan. */
	billingFrequency?: number;
	/** The number of times the billing cycle will be executed. A value of 0 indicates the plan never expires. */
	numberOfBillingCycles?: number;
	/** Trial period configuration for the plan. */
	trial?: BraintreeRecurringBillingSubscriptionTrialInputInput;
	/** The collection of add-on and discount IDs to associate with this plan. These reference existing add-on and discount templates. Ignored if either add-ons or discounts are provided. */
	modificationIds?: Array<string>;
	/** Operations for managing add-ons on this plan. Takes precedence over modificationIds. */
	addOns?: Array<BraintreeUpdateRecurringBillingSubscriptionPlanAddOnInputInput>;
	/** Operations for managing discounts on this plan. Takes precedence over modificationIds. */
	discounts?: Array<BraintreeUpdateRecurringBillingSubscriptionPlanDiscountInputInput>;
};

/** Top-level input fields for a updating a transaction's amount. */
export type BraintreeUpdateTransactionAmountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the transaction on which to perform the adjustment. */
	transactionId: string;
	/** The new total amount to be authorized on a transaction. This value must be greater than 0, and must match the currency format of the merchant account, and cannot be greater than the maximum allowed by the processor. */
	amount: string;
};

/** A billing address for a US bank account. This is a subset of the fields required on `AddressInput`. */
export type BraintreeUsBankAccountBillingAddressInputInput = {
	/** The street address. */
	streetAddress: string;
	/** The extended address information—such as an apartment or suite number. */
	extendedAddress?: string;
	/** The city. */
	city: string;
	/** The state. */
	state: BraintreeUsStateCodeInput;
	/** The ZIP code. */
	zipCode: BraintreeJsonValue;
};

/** The name of the owner of a business US bank account. */
export type BraintreeUsBankAccountBusinessOwnerInputInput = {
	/** The name of the business that owns the account. */
	businessName: string;
};

/** The name of the owner of a personal US bank account. */
export type BraintreeUsBankAccountIndividualOwnerInputInput = {
	/** The first name of the accountholder. */
	firstName: string;
	/** The last name of the accountholder. */
	lastName: string;
};

/** Input fields for a US bank account object. */
export type BraintreeUsBankAccountInputInput = {
	/** The account number of the bank account. */
	accountNumber: BraintreeJsonValue;
	/** The routing number of the bank that holds the account. */
	routingNumber: BraintreeJsonValue;
	/** The type of account. */
	accountType: BraintreeUsBankAccountTypeInput;
	/** Information about the business that owns the account. This should only be specified for business accounts. */
	businessOwner?: BraintreeUsBankAccountBusinessOwnerInputInput;
	/** Information about the individual that owns the account. This should only be specified for individual accounts. */
	individualOwner?: BraintreeUsBankAccountIndividualOwnerInputInput;
	/** The billing address of the account. */
	billingAddress?: BraintreeUsBankAccountBillingAddressInputInput;
	/** Language used to prove that you have the customer's explicit permission to debit their bank account. */
	achMandate: string;
};

/** The type of US Bank Account. */
export type BraintreeUsBankAccountTypeInput = 'CHECKING' | 'SAVINGS';

/** Additional verifications for UsBankAccountVerificationMethod of type Network Check. See our [ACH guide](https://articles.braintreepayments.com/guides/payment-methods/ach#verification-methods). */
export type BraintreeUsBankAccountVerificationAddOnInput =
	'CUSTOMER_VERIFICATION';

/** The type of verification on a US bank account payment method. See our [ACH guide](https://articles.braintreepayments.com/guides/payment-methods/ach#verification-methods). */
export type BraintreeUsBankAccountVerificationMethodInput =
	| 'INDEPENDENT_CHECK'
	| 'INSTANT_VERIFICATION_ACCOUNT_VALIDATION'
	| 'MICRO_TRANSFERS'
	| 'NETWORK_CHECK'
	| 'TOKENIZED_CHECK';

/** A two-letter code representing a US state or territory. */
export type BraintreeUsStateCodeInput =
	| 'AK'
	| 'AL'
	| 'AR'
	| 'AS'
	| 'AZ'
	| 'CA'
	| 'CO'
	| 'CT'
	| 'DC'
	| 'DE'
	| 'FL'
	| 'GA'
	| 'GU'
	| 'HI'
	| 'IA'
	| 'ID'
	| 'IL'
	| 'IN'
	| 'KS'
	| 'KY'
	| 'LA'
	| 'MA'
	| 'MD'
	| 'ME'
	| 'MI'
	| 'MN'
	| 'MO'
	| 'MP'
	| 'MS'
	| 'MT'
	| 'NC'
	| 'ND'
	| 'NE'
	| 'NH'
	| 'NJ'
	| 'NM'
	| 'NV'
	| 'NY'
	| 'OH'
	| 'OK'
	| 'OR'
	| 'PA'
	| 'PR'
	| 'RI'
	| 'SC'
	| 'SD'
	| 'TN'
	| 'TX'
	| 'UM'
	| 'UT'
	| 'VA'
	| 'VI'
	| 'VT'
	| 'WA'
	| 'WI'
	| 'WV'
	| 'WY';

/** Options used to indicate when a credit card is externally vaulted. */
export type BraintreeVaultCreditCardExternalVaultOptionsInputInput = {
	/** For use if this credit card is stored in an external vault. The network transaction ID of the first _transaction_ after which this credit card was stored in the external vault. */
	verifyingNetworkTransactionId?: string;
	/** For use if this credit card is stored in an external vault. The mastercard transaction link ID of the first _transaction_ after which this credit card was stored in the external vault. It is recommended to pass `verifyingNetworkTransactionId` along with this field. */
	mastercardTransactionLinkId?: string;
};

/** Top-level input field for vaulting a credit card so it can be used multiple times. */
export type BraintreeVaultCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of an existing single-use credit card payment method to be vaulted. */
	paymentMethodId: string;
	/** Input fields that specify options for verifying the credit card before vaulting. By default, a verification will be performed. If the verification fails, the credit card will not be vaulted. */
	verification?: BraintreeVaultCreditCardVerificationOptionsInputInput;
	/** Options used to indicate when a credit card is externally vaulted. */
	externalVault?: BraintreeVaultCreditCardExternalVaultOptionsInputInput;
	/** ID of the customer to associate the resulting multi-use payment method with. */
	customerId?: string;
	/** The type of account to be used when verifying a combo card. */
	accountType?: BraintreeCardAccountTypeInput;
	/** A billing address to associate with the vaulted credit card. If billing address data was included when tokenizing the credit card, it will be *merged* with this input value. */
	billingAddress?: BraintreeAddressInputInput;
	/** Results of a merchant-performed 3D Secure authentication. You will only need to use these fields if you've performed your own integration with a 3D Secure MPI provider (e.g. Cardinal Centinel). Otherwise, Braintree's SDKs handle this for you in our standard 3D Secure integration. */
	threeDSecurePassThrough?: BraintreeThreeDSecurePassThroughInputInput;
	/** ID of 3D Secure authentication performed using the Braintree SDK. */
	threeDSecureAuthenticationId?: string;
	/** Customer device information, which is sent directly to supported processors for fraud analysis. */
	riskData?: BraintreeRiskDataInputInput;
	/** This option makes the specified payment method the default for the customer. */
	makeDefault?: boolean;
	/** If this option is passed and the same payment method has already been added to the Vault for any customer, the request will fail. This option will be ignored for Apple pay and Google pay payment methods. */
	failOnDuplicatePaymentMethod?: boolean;
	/** If this option is passed and the same payment method has already been added to the Vault for the same customer, the request will fail. This option will be ignored for Apple pay and Google pay payment methods. */
	failOnDuplicatePaymentMethodForCustomer?: boolean;
};

/** Input fields that specify options for verifying the vaulted credit card. */
export type BraintreeVaultCreditCardVerificationOptionsInputInput = {
	/** ID of the merchant account to use when verifying the credit card. The verification will use the default merchant account if this field is left blank. */
	merchantAccountId?: string;
	/** Whether to opt out of verifying the credit card. Defaults to `false` for credit cards that support verification. Clients should only pass `true` in the uncommon scenario that the credit card has been verified externally to Braintree. */
	skip?: boolean;
	/** The amount to use to verify the credit card. */
	amount?: string;
	/** Control which fraud tools will be applied to this transaction. Fraud tools cannot be retroactively applied to a transaction if skipped. */
	fraudTools?: BraintreeCreditCardFraudToolsOptionsInputInput;
};

/** Specifies behavior for vaulting a single-use payment method for an in-store transaction. */
export type BraintreeVaultInStorePaymentMethodAfterTransactingInputInput = {
	/** Specifies the criteria which must be met to vault this payment method. */
	when: BraintreeVaultPaymentMethodCriteriaInput;
	/** Vaulting behavior override for QR code payments. */
	qrcOverride?: BraintreeVaultQRCOverrideInput;
};

/** Top-level input fields for importing and vaulting a PayPal Billing Agreement. */
export type BraintreeVaultPayPalBillingAgreementInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of a PayPal Billing Agreement, that was not created through Braintree, to import and vault. */
	billingAgreementId: string;
	/** Optional ID of the customer to associate the resulting payment method with. */
	customerId?: string;
	/** Optional ID of the merchant account associated with the linked PayPal account to be used to retrieve billing agreement details from PayPal. Only used for merchants with the PayPal multi-account feature enabled in Braintree. */
	merchantAccountId?: string;
	/** The merchant (payee) PayPal account associated with the PayPal Billing Agreement being vaulted. Only used when the specified merchant account is specially configured to handle indirect PayPal accounts. */
	indirectPayee?: BraintreePayPalAccountInputInput;
};

/** Specifies behavior for vaulting a single-use payment method after transacting with it. */
export type BraintreeVaultPaymentMethodAfterTransactingInputInput = {
	/** Specifies the criteria which must be met to vault this payment method. */
	when: BraintreeVaultPaymentMethodCriteriaInput;
};

/** Defines criteria for vaulting a single-use payment method after transacting with it. */
export type BraintreeVaultPaymentMethodCriteriaInput =
	| 'ALWAYS'
	| 'ON_SUCCESSFUL_TRANSACTION';

/** Top-level input field for vaulting a payment method so it can be used multiple times. */
export type BraintreeVaultPaymentMethodInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of an existing single-use payment method to be vaulted. */
	paymentMethodId: string;
	/** Input fields that specify options for verifying the payment method before vaulting. Only applicable if the payment method is of a type that supports verification. For supported types, verification is performed by default. If the verification fails, the payment method will not be vaulted. For… */
	verification?: BraintreePaymentMethodVerificationOptionsInputInput;
	/** ID of the customer to associate the resulting multi-use payment method with. */
	customerId?: string;
	/** Results of a merchant-performed 3D Secure authentication. You will only need to use these fields if you've performed your own integration with a 3D Secure MPI provider (e.g. Cardinal Centinel). Otherwise, Braintree's SDKs handle this for you in our standard 3D Secure integration. */
	threeDSecurePassThrough?: BraintreeThreeDSecurePassThroughInputInput;
	/** ID of 3D Secure authentication performed using the Braintree SDK. */
	threeDSecureAuthenticationId?: string;
	/** Customer device information, which is sent directly to supported processors for fraud analysis. */
	riskData?: BraintreeRiskDataInputInput;
	/** This option makes the specified payment method the default for the customer. */
	makeDefault?: boolean;
};

/** The override options for QR code vaulting. */
export type BraintreeVaultQRCOverrideInput = 'HIDE_QRC' | 'SHOW_QRC_NO_VAULT';

/** Top-level input field for vaulting a bank account so it can be used multiple times. */
export type BraintreeVaultUsBankAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of an existing single-use payment method to be vaulted. */
	paymentMethodId: string;
	/** ID of the merchant account to use when verifying the payment method. */
	verificationMerchantAccountId?: string;
	/** ID of the customer to associate the resulting multi-use payment method with. */
	customerId?: string;
	/** Type of US bank account verification to perform. */
	verificationMethod: BraintreeUsBankAccountVerificationMethodInput;
	/** Type of US bank account verification add ons. */
	verificationAddOns?: Array<BraintreeUsBankAccountVerificationAddOnInput>;
	/** This option makes the specified payment method the default for the customer. */
	makeDefault?: boolean;
	/** Language used to prove that you have the customer's explicit permission to debit their bank account. */
	achMandate?: string;
	/** The date and time when the ACH mandate was accepted by the customer. */
	achMandateAcceptedAt?: BraintreeJsonValue;
};

/** Input fields for the venmo app switch context information. */
export type BraintreeVenmoAppSwitchContextInputInput = {
	/** Input fields for the Venmo app switch context information for mobile web. */
	mobileWeb?: BraintreeVenmoAppSwitchMobileWebInputInput;
};

/** Input fields for the venmo app switch information for mobile web. */
export type BraintreeVenmoAppSwitchMobileWebInputInput = {
	/** User agent string from the customer's browser. */
	buyerUserAgent?: string;
	/** Indicates whether the browser is being initiated in incognito/private browsing mode. */
	isIncognito?: boolean;
};

/** The intended checkout flow communicated to the Venmo app. */
export type BraintreeVenmoIntentInput = 'CONTINUE' | 'PAY_FROM_APP';

/** Input fields for paysheet details. */
export type BraintreeVenmoPaysheetDetailsInputInput = {
	/** Indicates whether to collect a billing address from the customer on the paysheet. */
	collectCustomerBillingAddress?: boolean;
	/** Indicates whether to collect a shipping address from the customer on the paysheet. */
	collectCustomerShippingAddress?: boolean;
	/** Input fields for transaction details to be displayed on the Venmo Paysheet. */
	transactionDetails?: BraintreeVenmoPaysheetTransactionDetailsInputInput;
};

/** Line items for a Venmo pay sheet. */
export type BraintreeVenmoPaysheetLineItemInputInput = {
	/** Item name. Maximum 127 characters. */
	name: string;
	/** Number of units of the item purchased. This value can't be negative or zero. */
	quantity: number;
	/** Per-unit price of the item. Can include up to 2 decimal places. This value can't be negative or zero. */
	unitAmount: string;
	/** Indicates whether the line item is a debit (sale) or credit (refund or discount) to the customer. */
	type: BraintreeTransactionLineItemTypeInput;
	/** Item description. Maximum 127 characters. */
	description?: string;
	/** Product or UPC code for the item. Maximum 127 characters. */
	productCode?: string;
	/** Per-unit tax price of the item. Can include up to 2 decimal places. This value can't be negative or zero. If this is a line item for a Venmo transaction, this value can be zero. */
	unitTaxAmount: string;
	/** The URL to product information. */
	url?: BraintreeJsonValue;
};

/** Input fields for the transaction details to be displayed on the Venmo Paysheet. */
export type BraintreeVenmoPaysheetTransactionDetailsInputInput = {
	/** The subtotal amount of the transaction. Either a whole number or a number with two decimal places. Must be non-negative. */
	subTotalAmount?: string;
	/** The tax amount of the transaction. Either a whole number or a number with exactly two decimal places. Must be non-negative. */
	taxAmount?: string;
	/** The total discount applied to the transaction. Either a whole number or a number with two decimal places. Must be non-negative. */
	discountAmount?: string;
	/** The shipping amount for the transaction. Either a whole number or a number with two decimal places. Must be non-negative. */
	shippingAmount?: string;
	/** The grand total amount of the transaction. Either a whole number or a number with two decimal places. Must be non-negative. */
	totalAmount: string;
	/** The list of line items belonging to the pay sheet. Can include up to 249 line items. */
	venmoPaysheetLineItems?: Array<BraintreeVenmoPaysheetLineItemInputInput>;
};

/** Input fields for searching for verifications. */
export type BraintreeVerificationSearchInputInput = {
	/** Find verifications with an ID or IDs. */
	id?: BraintreeSearchValueInputInput;
	/** Find verifications with a given status. */
	status?: BraintreeSearchVerificationStatusInputInput;
	/** Find verifications with a given created at time. */
	createdAt?: BraintreeSearchTimestampInputInput;
};

/** The status of the verification, indicating whether the payment method was successfully verified. Braintree recommends only vaulting payment methods with successful verifications. */
export type BraintreeVerificationStatusInput =
	| 'FAILED'
	| 'GATEWAY_REJECTED'
	| 'PENDING'
	| 'PROCESSOR_DECLINED'
	| 'VERIFIED'
	| 'VERIFYING';

/** Top-level input field for verifying a credit card. */
export type BraintreeVerifyCreditCardInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of the payment method to be verified. */
	paymentMethodId: string;
	/** Input fields for verifying a credit card. */
	options?: BraintreeCreditCardVerificationOptionsInputInput;
};

/** Top-level input field for verifying a multi-use payment method. */
export type BraintreeVerifyPaymentMethodInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of an existing multi-use payment method to be verified. */
	paymentMethodId: string;
	/** ID of the merchant account to use when verifying the payment method. */
	merchantAccountId?: string;
};

/** Top-level input field for retrying a verification on a bank account. */
export type BraintreeVerifyUsBankAccountInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** ID of an existing multi-use payment method to be vaulted. */
	paymentMethodId: string;
	/** ID of the merchant account to use when verifying the payment method. */
	merchantAccountId?: string;
	/** Type of US bank account verification to perform. */
	verificationMethod: BraintreeUsBankAccountVerificationMethodInput;
	/** Type of US bank account verification add ons. */
	verificationAddOns?: Array<BraintreeUsBankAccountVerificationAddOnInput>;
};

/** Input fields for voiding a transaction. */
export type BraintreeVoidTransactionInputInput = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string;
	/** An identifier to detect duplicate operations and prevent double-processing. This can be used to protect from submitting a duplicate request; for instance, after receiving an INTERNAL error where the ultimate state of the request is uncertain. If a request is made with a new `apiRequestKey`, it… */
	apiRequestKey?: string;
	/** The ID of the transaction to void. */
	transactionId: string;
};

/** Top-level field returned when accepting a dispute. */
export type BraintreeAcceptDisputePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Information about the dispute that was accepted. */
	dispute?: BraintreeDisputeSummary | null;
};

/** An OAuth access token. */
export type BraintreeAccessTokenSummary = {
	/** The access token. */
	accessToken?: string | null;
	/** The refresh token for getting a new access token. */
	refreshToken?: string | null;
	/** The type of token. */
	tokenType?: BraintreeOAuthTokenType | null;
	/** Expiration in ISO time format. */
	expiresAt?: string | null;
};

/** Representation of an address. */
export type BraintreeAddressSummary = {
	/** Company name. */
	company?: string | null;
	/** The first line of the street address, such as street number, street name. */
	addressLine1?: string | null;
	/** Extended address information, such as an apartment number or suite number. */
	addressLine2?: string | null;
	/** Full name. */
	fullName?: string | null;
	/** A city, town, or village. */
	adminArea2?: string | null;
	/** Highest level subdivision, such as state, province, or ISO-3166-2 subdivison. */
	adminArea1?: string | null;
	/** Postal code, otherwise known as CAP, CEP, Eircode, NPA, PIN, PLZ, or ZIP code. */
	postalCode?: string | null;
	/** Country code for the address. */
	countryCode?: string | null;
};

/** Configuration for Apple Pay on iOS. */
export type BraintreeApplePayConfigurationSummary = {
	/** The environment being used for Apple Pay. */
	status?: BraintreeApplePayStatus | null;
	/** The country code of the acquiring bank where the transaction is likely to be processed. */
	countryCode?: string | null;
	/** The merchant's Apple Pay currency code. */
	currencyCode?: BraintreeJsonValue | null;
	/** The merchant identifier that must be supplied when making an Apple Pay request. */
	merchantIdentifier?: string | null;
	/** A list of card brands supported by the merchant for Apple Pay. */
	supportedCardBrands?: Array<BraintreeCreditCardBrandCode> | null;
};

/** Top-level fields returned when retrieving Apple Pay registered domains. */
export type BraintreeApplePayRegisteredDomainsPayload = {
	/** A list of domains that have been registered with Apple for Apple Pay. */
	registeredDomains?: Array<string> | null;
};

/** The environment being used for Apple Pay. */
export type BraintreeApplePayStatus = string;

/** Configuration for Apple Pay on web. */
export type BraintreeApplePayWebConfigurationSummary = {
	/** The merchant's Apple Pay country code. */
	countryCode?: string | null;
	/** The merchant's Apple Pay currency code. */
	currencyCode?: BraintreeJsonValue | null;
	/** The merchant identifier that must be supplied when making an Apple Pay request. */
	merchantIdentifier?: string | null;
	/** A list of card brands supported by the merchant for Apple Pay. */
	supportedCardBrands?: Array<BraintreeCreditCardBrandCode> | null;
};

/** Records of authorization adjustments performed when a transaction is captured for less or more than its original authorization amount. */
export type BraintreeAuthorizationAdjustmentSummary = {
	/** Indicates if the adjustment was successful or not. */
	successful?: boolean | null;
	/** Date and time when this adjustment was performed. */
	timestamp?: BraintreeJsonValue | null;
};

/** Response codes from the processing bank's Address Verification System (AVS) and CVV verification. */
export type BraintreeAvsCvvResponseCode = string;

/** A list of challenges that are required by the current merchant to process a given credit card. */
export type BraintreeChallenge = string;

/** Top-level fields returned from the client configuration query. */
export type BraintreeClientConfiguration = {
	/** Configuration for Apple Pay on iOS. */
	applePay?: BraintreeApplePayConfigurationSummary | null;
	/** Configuration for Apple Pay on the web. */
	applePayWeb?: BraintreeApplePayWebConfigurationSummary | null;
	/** A URL pointing to the base path of Braintree's web pages used for various browser switches and popups. */
	assetsUrl?: string | null;
	/** Configuration for credit card tokenization. */
	creditCard?: BraintreeCreditCardConfigurationSummary | null;
	/** The enum of the current environment. */
	environment?: BraintreeClientConfigurationEnvironment | null;
	/** Configuration for PayPal Fastlane. */
	fastlane?: BraintreeFastlaneConfigurationSummary | null;
	/** Configuration for fraud protection provider. */
	fraudProvider?: BraintreeFraudProviderConfigurationSummary | null;
	/** Configuration for Google Pay on Android and the web. */
	googlePay?: BraintreeGooglePayConfigurationSummary | null;
	/** Configuration for Masterpass. */
	masterpass?: BraintreeMasterpassConfigurationSummary | null;
	/** The merchant ID. */
	merchantId?: string | null;
	/** Configuration for PayPal. */
	paypal?: BraintreePayPalConfigurationSummary | null;
	/** Configuration for UnionPay cards. */
	unionPay?: BraintreeUnionPayConfigurationSummary | null;
	/** Configuration for US bank account processing. */
	usBankAccount?: BraintreeUsBankAccountConfigurationSummary | null;
	/** Configuration for Pay with Venmo. */
	venmo?: BraintreeVenmoConfigurationSummary | null;
	/** Configuration for Meta Checkout. */
	metaCheckout?: BraintreeMetaCheckoutConfigurationSummary | null;
	/** A list of challenges that are required by the current merchant to process a given credit card. */
	challenges?: Array<BraintreeChallenge> | null;
	/** Configuration for Open Banking. */
	openBanking?: BraintreeOpenBankingConfigurationSummary | null;
};

/** The client configuration environment being used. */
export type BraintreeClientConfigurationEnvironment = string;

/** Top-level output field from confirming micro-transfer amounts on bank account. */
export type BraintreeConfirmMicroTransferAmountsPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The verification that was run on the payment method prior to vaulting. */
	verification?: BraintreeVerificationSummary | null;
	/** The status of the micro-transfer amounts confirmation. */
	status?: BraintreeConfirmMicroTransferAmountsStatus | null;
};

/** The status of a micro-transfer amount confirmation. */
export type BraintreeConfirmMicroTransferAmountsStatus = string;

/** Payload returned when creating an Apple Pay web session. */
export type BraintreeCreateApplePayWebSessionPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The Apple Pay session identifier. */
	merchantSessionIdentifier?: string | null;
};

/** The payload containing a newly created Billing Agreement JWT for the View/Edit Funding Instrument workflow. */
export type BraintreeCreateBillingAgreementJwtPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The signed Billing Agreement JWT containing the billing agreement ID. */
	jwt?: string | null;
};

/** Top-level fields returned when creating a client token. */
export type BraintreeCreateClientTokenPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A Base64 encoded string used to initialize client SDKs. */
	clientToken?: string | null;
};

/** Top-level fields returned when creating a customer. */
export type BraintreeCreateCustomerPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Information about the customer that was created. Can be used when vaulting payment methods or creating transactions to associate those objects. */
	customer?: BraintreeCustomerSummary | null;
};

/** Top-level field returned when creating file evidence for a dispute. */
export type BraintreeCreateDisputeFileEvidencePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The evidence object created. */
	evidence?: BraintreeDisputeFileEvidenceSummary | null;
	/** Information about the dispute the evidence is attached to. */
	dispute?: BraintreeDisputeSummary | null;
};

/** Top-level field returned when creating text evidence for a dispute. */
export type BraintreeCreateDisputeTextEvidencePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The evidence object created. */
	evidence?: BraintreeDisputeTextEvidenceSummary | null;
};

/** Top-level fields returned when creating an in-store location. */
export type BraintreeCreateInStoreLocationPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The in-store location. */
	location?: BraintreeInStoreLocationSummary | null;
};

/** The result of a request to make a local payment context. */
export type BraintreeCreateLocalPaymentContextPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Details about the local payment context. */
	paymentContext?: BraintreeLocalPaymentContextSummary | null;
};

/** The result of a request to make a non-instant local payment context. */
export type BraintreeCreateNonInstantLocalPaymentContextPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Details about the local payment context. */
	paymentContext?: BraintreeLocalPaymentContextSummary | null;
};

/** Top-level fields returned from setting up a PayPal Billing Agreement Token. */
export type BraintreeCreatePayPalBillingAgreementPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The Billing Agreement token. */
	billingAgreementToken?: string | null;
	/** The URL for getting user approval of the PayPal Billing Agreement. */
	approvalUrl?: BraintreeJsonValue | null;
	/** Indicates app switch eligibility. */
	launchPayPalApp?: boolean | null;
};

/** Top-level fields returned from setting up a PayPal One-Time Payment. */
export type BraintreeCreatePayPalOneTimePaymentPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The URL for getting user approval of the PayPal payment. */
	approvalUrl?: BraintreeJsonValue | null;
	/** The PayPal payment ID / order ID. */
	paymentId?: string | null;
	/** Indicates app switch eligibility. */
	launchPayPalApp?: boolean | null;
};

/** Top-level output field from creating a transaction package tracker. */
export type BraintreeCreateTransactionPackageTrackingPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The package tracker created during the request. */
	packageTracker?: BraintreeTransactionPackageTrackerSummary | null;
	/** The representing of the transaction for which the tracker was added. */
	transaction?: BraintreeTransactionSummary | null;
};

/** Top-level fields returned when creating a universal access token. */
export type BraintreeCreateUniversalAccessTokenPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The created universal access token. */
	accessToken?: BraintreeAccessTokenSummary | null;
};

/** A code identifying the card brand. */
export type BraintreeCreditCardBrandCode = string;

/** Configuration for credit card tokenization. */
export type BraintreeCreditCardConfigurationSummary = {
	/** A list of card brands supported by the merchant for credit card processing. */
	supportedCardBrands?: Array<BraintreeCreditCardBrandCode> | null;
	/** A list of challenges that are required by the merchant to process a given credit card. */
	challenges?: Array<BraintreeChallenge> | null;
	/** Whether or not fraud data collection is enabled for the merchant. */
	fraudDataCollectionEnabled?: boolean | null;
};

/** A merchant-defined custom field to store additional information. */
export type BraintreeCustomFieldSummary = {
	/** The name of the custom field. */
	name?: string | null;
	/** The value of the custom field. */
	value?: string | null;
};

/** Information about a customer and their associated payment methods and transactions. */
export type BraintreeCustomer = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Company or business name associated with this customer. */
	company?: string | null;
	/** Date and time at which the customer was created. */
	createdAt?: BraintreeJsonValue | null;
	/** Collection of custom field/value pairs. Custom fields are [defined in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#store-and-pass-back-fields). */
	customFields?: Array<BraintreeCustomFieldSummary> | null;
	/** Customer's default payment method. */
	defaultPaymentMethod?: BraintreePaymentMethodSummary | null;
	/** Email address for this customer. */
	email?: string | null;
	/** Customer's first name. */
	firstName?: string | null;
	/** Customer's last name. */
	lastName?: string | null;
	/** The phone number for this customer. */
	phoneNumber?: string | null;
	/** Customer's fax. */
	fax?: string | null;
	/** Customer's website. */
	website?: string | null;
};

/** Client the customer used to initiate the transaction. */
export type BraintreeCustomerClient = string;

/** Information about a customer and their associated payment methods and transactions. */
export type BraintreeCustomerSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Company or business name associated with this customer. */
	company?: string | null;
	/** Date and time at which the customer was created. */
	createdAt?: BraintreeJsonValue | null;
	/** Email address for this customer. */
	email?: string | null;
	/** Customer's first name. */
	firstName?: string | null;
	/** Customer's last name. */
	lastName?: string | null;
	/** The phone number for this customer. */
	phoneNumber?: string | null;
	/** Customer's fax. */
	fax?: string | null;
	/** Customer's website. */
	website?: string | null;
};

/** Top-level output field from deleting a customer. */
export type BraintreeDeleteCustomerPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** Top-level field returned when deleting evidence from a dispute. */
export type BraintreeDeleteDisputeEvidencePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** Top-level fields returned when deleting an in-store location. */
export type BraintreeDeleteInStoreLocationPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** Top-level output field from deleting a multi-use payment method. */
export type BraintreeDeletePaymentMethodFromVaultPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** The response object returned after deleting a recurring billing subscription plan add-on template. */
export type BraintreeDeleteRecurringBillingSubscriptionPlanAddOnPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** The response object returned after deleting a recurring billing subscription plan discount template. */
export type BraintreeDeleteRecurringBillingSubscriptionPlanDiscountPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** The response object returned after deleting a recurring billing subscription plan. */
export type BraintreeDeleteRecurringBillingSubscriptionPlanPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** Disbursement details contain information about how and when the transaction was disbursed, including timing and currency information. This field is only available if you have an eligible merchant account. */
export type BraintreeDisbursementDetailsSummary = {
	/** The date that the funds associated with this transaction were disbursed. */
	date?: string | null;
	/** The exchange rate from the presentment currency to the settlement currency. If the currencies are the same, this will be 1. */
	exchangeRate?: string | null;
	/** Indicates whether funds have been withheld from a disbursement to the merchant's account. */
	fundsHeld?: boolean | null;
};

/** [A case raised by a customer to either request information about or to challenge a charge](https://articles.braintreepayments.com/risk-and-security/chargebacks-retrievals/overview). These are initiated via a customer's payment provider, such as their bank, and require a merchant to provide… */
export type BraintreeDispute = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** The amount of money from the original charge that the customer is disputing. Can be 0. This amount is debited from a merchant's account and held in a third-party account until the dispute is resolved, at which time it is sent to either the merchant or customer. */
	amountDisputed?: BraintreeMonetaryAmountSummary | null;
	/** If an amount was disputed, the amount of money awarded back to the merchant if the dispute was reversed. */
	amountWon?: BraintreeMonetaryAmountSummary | null;
	/** The case number for the dispute. */
	caseNumber?: string | null;
	/** Date and time at which the dispute was created. */
	createdAt?: BraintreeJsonValue | null;
	/** Date the dispute was received by the merchant. */
	receivedDate?: string | null;
	/** The transaction reference number for the dispute. */
	referenceNumber?: string | null;
	/** The deadline for the merchant to submit a response to the dispute. */
	responseDeadline?: BraintreeJsonValue | null;
	/** The reply by date for the merchant to submit a response to the dispute. */
	replyByDate?: string | null;
	/** The type of dispute. */
	type?: BraintreeDisputeType | null;
	/** Evidence records submitted by the merchant for the dispute. */
	evidence?: Array<BraintreeDisputeEvidenceSummary> | null;
	/** If this dispute is a follow-up to a previous chargeback or retrieval, the original dispute. */
	originalDispute?: BraintreeDisputeSummary | null;
	/** Additional information from the payment processor. */
	processorResponse?: BraintreeDisputeProcessorResponseSummary | null;
	/** The status of the dispute. */
	status?: BraintreeDisputeStatus | null;
	/** A log of history events containing status changes by date for this dispute. */
	statusHistory?: Array<BraintreeDisputeStatusEventSummary> | null;
	/** The disputed transaction which the customer is either requesting further information on or challenging. */
	transaction?: BraintreeTransactionSummary | null;
	/** The protection level of the dispute. */
	protectionLevel?: BraintreeDisputeProtectionLevel | null;
	/** The pre-dispute program of the dispute. */
	preDisputeProgram?: BraintreePreDisputeProgram | null;
	/** The remaining storage available for file evidence on a dispute in bytes. */
	remainingFileEvidenceStorage?: number | null;
};

/** The evidence category that specifies which requirement it satisfies. */
export type BraintreeDisputeEvidenceCategory = string;

/** Evidence provided by a merchant to respond to a dispute. */
export type BraintreeDisputeEvidenceSummary = {
	__typename?: string | null;
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Date and time when the evidence was created with Braintree. */
	createdAt?: BraintreeJsonValue | null;
	/** Date and time when the evidence was sent to the processor. */
	sentToProcessorAt?: BraintreeJsonValue | null;
	/** The evidence category. */
	category?: BraintreeDisputeEvidenceCategory | null;
};

/** Images, files, or other evidence supporting a dispute case. */
export type BraintreeDisputeFileEvidenceSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Date and time at which the evidence was created with Braintree. */
	createdAt?: BraintreeJsonValue | null;
	/** Date and time at which the evidence was sent to the processor. */
	sentToProcessorAt?: BraintreeJsonValue | null;
	/** A URL where you can retrieve the dispute evidence. */
	url?: string | null;
	/** The evidence category. */
	category?: BraintreeDisputeEvidenceCategory | null;
};

/** Information about the dispute provided by the processor. */
export type BraintreeDisputeProcessorResponseSummary = {
	/** Additional comments forwarded by the processor. */
	processorComments?: string | null;
	/** The reason the dispute was created. */
	reason?: BraintreeDisputeReason | null;
	/** The reason code provided by the processor. */
	reasonCode?: string | null;
	/** The reason code description based on the `reasonCode`. */
	reasonDescription?: string | null;
	/** Date the dispute was received by the merchant. */
	receivedDate?: string | null;
	/** The string value representing the reference number provided by the processor (if any). */
	referenceNumber?: string | null;
};

/** The Protection level indicates if dispute is eligible for protection through any feature enabled on your account. */
export type BraintreeDisputeProtectionLevel = string;

/** The reason a customer opened a chargeback, pre-arbitration, or retrieval. */
export type BraintreeDisputeReason = string;

/** The status of the dispute. */
export type BraintreeDisputeStatus = string;

/** A record of a status the dispute has passed through. */
export type BraintreeDisputeStatusEventSummary = {
	/** The date any funds associated with this event were disbursed. */
	disbursementDate?: string | null;
	/** The status of the dispute. */
	status?: BraintreeDisputeStatus | null;
	/** Date and time when the status event occurred. */
	timestamp?: BraintreeJsonValue | null;
	/** The date the status event took effect. */
	effectiveDate?: string | null;
};

/** [A case raised by a customer to either request information about or to challenge a charge](https://articles.braintreepayments.com/risk-and-security/chargebacks-retrievals/overview). These are initiated via a customer's payment provider, such as their bank, and require a merchant to provide… */
export type BraintreeDisputeSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** The case number for the dispute. */
	caseNumber?: string | null;
	/** Date and time at which the dispute was created. */
	createdAt?: BraintreeJsonValue | null;
	/** Date the dispute was received by the merchant. */
	receivedDate?: string | null;
	/** The transaction reference number for the dispute. */
	referenceNumber?: string | null;
	/** The deadline for the merchant to submit a response to the dispute. */
	responseDeadline?: BraintreeJsonValue | null;
	/** The reply by date for the merchant to submit a response to the dispute. */
	replyByDate?: string | null;
	/** The type of dispute. */
	type?: BraintreeDisputeType | null;
	/** The status of the dispute. */
	status?: BraintreeDisputeStatus | null;
	/** The protection level of the dispute. */
	protectionLevel?: BraintreeDisputeProtectionLevel | null;
	/** The pre-dispute program of the dispute. */
	preDisputeProgram?: BraintreePreDisputeProgram | null;
	/** The remaining storage available for file evidence on a dispute in bytes. */
	remainingFileEvidenceStorage?: number | null;
};

/** Text evidence supporting a dispute case. */
export type BraintreeDisputeTextEvidenceSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Date and time at which the evidence was created with Braintree. */
	createdAt?: BraintreeJsonValue | null;
	/** Date and time at which the evidence was sent to the processor. */
	sentToProcessorAt?: BraintreeJsonValue | null;
	/** The body for text evidence. */
	content?: string | null;
	/** The evidence category. */
	category?: BraintreeDisputeEvidenceCategory | null;
};

/** Type of dispute. */
export type BraintreeDisputeType = string;

/** Exchange rate quotes for a specific customer. */
export type BraintreeExchangeRateQuotePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Exchange rate quote details for each base and quote currency combination. */
	quotes?: Array<BraintreeExchangeRateQuoteSummary> | null;
};

/** Details of the generated exchange rate quote. */
export type BraintreeExchangeRateQuoteSummary = {
	/** Unique identifier, which must be passed in the payment request in order to honor the exchange rate during settlement. */
	id?: string | null;
	/** This much of `quoteCurrency` is required to buy 1 unit of `baseCurrency`. This includes merchant `markupPercentage` if any. If a `markupPercentage` is specified, this field will be the sum of that percentage and the `tradeRate`. */
	exchangeRate?: BraintreeJsonValue | null;
	/** This is the rate at which PayPal will settle with the merchant. */
	tradeRate?: BraintreeJsonValue | null;
	/** When the exchange rate quote represents expires. */
	expiresAt?: BraintreeJsonValue | null;
	/** When the exchange rate quote represents will be refreshed. */
	refreshesAt?: BraintreeJsonValue | null;
};

/** Configuration for PayPal Fastlane. */
export type BraintreeFastlaneConfigurationSummary = {
	/** Whether or not Fastlane is enabled for the merchant. */
	enabled?: boolean | null;
};

/** Top-level field returned when finalizing a dispute. */
export type BraintreeFinalizeDisputePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Information about the dispute that was finalized. */
	dispute?: BraintreeDisputeSummary | null;
};

/** Configuration for fraud protection provider. */
export type BraintreeFraudProviderConfigurationSummary = {
	/** The merchant ID used by the fraud protection provider to identify the fraud data collection request. */
	merchantId?: string | null;
	/** The name of the fraud provider. */
	name?: string | null;
};

/** The fraud service provider used to generate the risk decision. */
export type BraintreeFraudServiceProvider = string;

/** Possible reasons why a transaction was rejected by the gateway. */
export type BraintreeGatewayRejectionReason = string;

/** Details for editing a funding instrument. */
export type BraintreeGenerateEditFundingInstrumentUrlPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The Billing Agreement token. */
	billingAgreementToken?: string | null;
	/** The URL to which a customer should be redirected to edit the funding instrument details. */
	approvalUrl?: BraintreeJsonValue | null;
};

/** Coordinates describing a geographic position. */
export type BraintreeGeoCoordinatesSummary = {
	/** The angular distance of a place north or south of the earth's equator. A positive value is north of the equator, a negative value is south of the equator. */
	latitude?: number | null;
	/** The angular distance of a place east or west of the meridian at Greenwich, England. A positive value is east of the prime meridian, a negative value is west of the prime meridian. */
	longitude?: number | null;
};

/** Configuration for Google Pay on Android and the web. */
export type BraintreeGooglePayConfigurationSummary = {
	/** The country code of the acquiring bank where the transaction is likely to be processed. */
	countryCode?: string | null;
	/** A string used to identify the merchant to the customer. */
	displayName?: string | null;
	/** The environment being used for Google Pay. */
	environment?: BraintreeGooglePayEnvironment | null;
	/** A string used to identify the merchant's PayPal account when generating a PayPal Closed Loop Token. */
	paypalClientId?: string | null;
	/** A list of card brands supported by the merchant for Google Pay. */
	supportedCardBrands?: Array<BraintreeCreditCardBrandCode> | null;
};

/** The environment being used for Google Pay. */
export type BraintreeGooglePayEnvironment = string;

/** Top-level fields returned when requesting a state change on an in-store reader. */
export type BraintreeInStoreContextPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A unique ID for this in-store context request. */
	id?: string | null;
	/** The reader associated with the in-store request. */
	reader?: BraintreeInStoreReaderSummary | null;
	/** The status of the context created. */
	status?: BraintreeInStoreContextStatus | null;
};

/** Potential statuses of a context created as part of an in-store request. */
export type BraintreeInStoreContextStatus = string;

/** An in-store location. */
export type BraintreeInStoreLocation = {
	/** Unique identifier. */
	id?: string | null;
	/** Name of the in-store location. */
	name?: string | null;
	/** A merchant-assigned internal name of this location, unique to this merchant. */
	internalName?: string | null;
	/** The address of the in-store location. */
	address?: BraintreeInStoreLocationAddressSummary | null;
	/** The coordinates of this location. */
	geoCoordinates?: BraintreeGeoCoordinatesSummary | null;
	/** The PayPal account ID to which this location was added. */
	payerId?: string | null;
	/** Whether QR code payments will be enabled for this location. */
	qrCodePaymentsEnabled?: boolean | null;
};

/** Input fields for an in-store location address. */
export type BraintreeInStoreLocationAddressSummary = {
	/** The street address. */
	streetAddress?: string | null;
	/** Extended address information, such as an apartment or suite number. */
	extendedAddress?: string | null;
	/** Locality/city. */
	locality?: string | null;
	/** State or province. */
	region?: string | null;
	/** Postal code in any country's format, otherwise known as CAP, CEP, Eircode, NPA, PIN, PLZ, or ZIP code. */
	postalCode?: string | null;
	/** Country code for the address. */
	countryCode?: string | null;
};

/** An in-store location. */
export type BraintreeInStoreLocationSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Name of the in-store location. */
	name?: string | null;
	/** A merchant-assigned internal name of this location, unique to this merchant. */
	internalName?: string | null;
	/** The PayPal account ID to which this location was added. */
	payerId?: string | null;
	/** Whether QR code payments will be enabled for this location. */
	qrCodePaymentsEnabled?: boolean | null;
};

/** An in-store payment card reader. */
export type BraintreeInStoreReader = {
	/** Unique identifier. */
	id?: string | null;
	/** Name given to the reader. */
	name?: string | null;
	/** Vendor-specific information about the reader. */
	vendor?: BraintreeInStoreReaderVendorSummary | null;
	/** The in-store location the reader is attached to. */
	location?: BraintreeInStoreLocationSummary | null;
	/** Current status of the reader. */
	status?: BraintreeReaderStatus | null;
	/** Date and time when the reader was paired. */
	pairedAt?: BraintreeJsonValue | null;
	/** Date and time when the reader last established a connection. */
	lastSeenAt?: BraintreeJsonValue | null;
	/** Date and time when the reader last disconnected. */
	offlineSince?: BraintreeJsonValue | null;
	/** The version of the payment application running on the Reader. */
	softwareVersion?: string | null;
};

/** Top-level fields returned for an in-store reader. */
export type BraintreeInStoreReaderPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The reader. */
	reader?: BraintreeInStoreReaderSummary | null;
};

/** An in-store payment card reader. */
export type BraintreeInStoreReaderSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Name given to the reader. */
	name?: string | null;
	/** Current status of the reader. */
	status?: BraintreeReaderStatus | null;
	/** Date and time when the reader was paired. */
	pairedAt?: BraintreeJsonValue | null;
	/** Date and time when the reader last established a connection. */
	lastSeenAt?: BraintreeJsonValue | null;
	/** Date and time when the reader last disconnected. */
	offlineSince?: BraintreeJsonValue | null;
	/** The version of the payment application running on the Reader. */
	softwareVersion?: string | null;
};

/** One of: VerifoneVendor. */
export type BraintreeInStoreReaderVendorSummary = {
	__typename?: string | null;
};

/** The LocalPayment object. */
export type BraintreeLocalPaymentContextSummary = {
	/** Unique identifier for the payment context. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** The type of the local payment. */
	type?: BraintreeLocalPaymentMethodType | null;
	/** The URL to which a customer should be redirected to approve the local payment. */
	approvalUrl?: string | null;
	/** The merchant account used to create the payment context. */
	merchantAccountId?: string | null;
	/** Date and time when the local payment context was used to create a transaction. */
	transactedAt?: BraintreeJsonValue | null;
	/** Date and time when the local payment context was approved by the customer. */
	approvedAt?: BraintreeJsonValue | null;
	/** Date and time when the local payment context was created. */
	createdAt?: BraintreeJsonValue | null;
	/** Date and time when the local payment context was updated. */
	updatedAt?: BraintreeJsonValue | null;
	/** Date and time when the local payment context was expired. */
	expiredAt?: BraintreeJsonValue | null;
	/** Unique identifier for the local payment. */
	paymentId?: string | null;
	/** The PayPal Invoice ID. */
	orderId?: string | null;
};

/** A value identifying the type of regional payment method. */
export type BraintreeLocalPaymentMethodType = string;

/** Configuration for Masterpass. */
export type BraintreeMasterpassConfigurationSummary = {
	/** The Masterpass merchant checkout ID used to identify the merchant in Masterpass requests. */
	merchantCheckoutId?: string | null;
	/** A list of card brands supported by the merchant for Masterpass. */
	supportedCardBrands?: Array<BraintreeCreditCardBrandCode> | null;
};

/** Details about a merchant and its current settings. */
export type BraintreeMerchantSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Current status. */
	status?: string | null;
	/** Company name. */
	companyName?: string | null;
	/** The merchant's main website. */
	website?: string | null;
	/** The timezone that the merchant operates in. */
	timezone?: string | null;
	/** The country the merchant operates in. */
	countryName?: string | null;
};

/** Configuration for Meta Checkout. */
export type BraintreeMetaCheckoutConfigurationSummary = {
	/** The Meta Checkout partner id. */
	partnerId?: string | null;
	/** The merchant identifier that must be supplied to Meta when onboarding a merchant for Meta Checkout. */
	partnerMerchantId?: string | null;
	/** A list of supported container types for Meta Checkout. */
	supportedContainers?: Array<string> | null;
	/** The acquirer country code used for Meta Checkout. */
	acquirerCountryCode?: string | null;
};

/** A monetary amount with currency. */
export type BraintreeMonetaryAmountSummary = {
	/** The amount of money, either a whole number or a number with up to 3 decimal places. */
	value?: string | null;
	/** The currency code for the monetary amount. */
	currencyCode?: BraintreeJsonValue | null;
};

/** Relay compatible Node interface. */
export type BraintreeNode = {
	__typename?: string | null;
	/** Global ID for a given object. */
	id?: string | null;
};

/** OAuth access token type. */
export type BraintreeOAuthTokenType = string;

/** Open Banking Configuration for Bank Account Instant Verification. */
export type BraintreeOpenBankingConfigurationSummary = {
	/** A list of allowed business names. */
	businessNames?: Array<string> | null;
	/** A list of allowed Internet domain names (e.g. example.com) allowed for use in return and cancel URLs. */
	allowListedDomains?: Array<string> | null;
	/** The profile ID. */
	profileId?: string | null;
};

/** One of: ChildCapture, ParentAuthorization. */
export type BraintreePartialCaptureDetailsSummary = {
	__typename?: string | null;
};

/** Top-level output field from partially capturing a transaction. */
export type BraintreePartialCaptureTransactionPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The transaction representing the partial capture. */
	capture?: BraintreeTransactionSummary | null;
};

/** The details of the billing agreement. */
export type BraintreePayPalBillingAgreementDetailsPayload = {
	/** The Billing Agreement token. */
	billingAgreementToken?: string | null;
	/** The status of the billing agreement. */
	status?: BraintreePayPalBillingAgreementStatus | null;
	/** The current status of the PayPal checkout process during approval. */
	experienceStatus?: BraintreePayPalBillingAgreementExperienceStatus | null;
	/** Custom fields related to a PayPal Billing Agreement (twenty [20] items maximum). */
	customFields?: Array<BraintreePayPalCustomFieldSummary> | null;
};

/** Represents the current status of the buyer's PayPal approval experience during the billing agreement flow. */
export type BraintreePayPalBillingAgreementExperienceStatus = string;

/** The status of the billing agreement. */
export type BraintreePayPalBillingAgreementStatus = string;

/** Configuration for PayPal. */
export type BraintreePayPalConfigurationSummary = {
	/** The merchant's company name for displaying to customers in the PayPal UI. */
	displayName?: string | null;
	/** The merchant's PayPal client ID. */
	clientId?: string | null;
	/** A URL pointing to the base path of Braintree's web pages used for various browser switches and popups. */
	assetsUrl?: string | null;
	/** The PayPal environment. */
	environment?: BraintreePayPalEnvironment | null;
	/** Whether or not the merchant has been vetted. */
	unvettedMerchant?: boolean | null;
	/** Braintree's PayPal client ID. */
	braintreeClientId?: string | null;
	/** Whether billing agreements are enabled and should be used instead of future payments. */
	billingAgreementsEnabled?: boolean | null;
	/** The merchant account being used. This affects the currency code and other options. */
	merchantAccountId?: string | null;
	/** The currency code to use. */
	currencyCode?: BraintreeJsonValue | null;
	/** The email address of the PayPal account that will receive the funds when a transaction is created. */
	payeeEmail?: string | null;
};

/** Custom field related to a PayPal payment method. */
export type BraintreePayPalCustomFieldSummary = {
	/** The name of this custom field (maximum 40 characters). */
	name?: string | null;
	/** The value for this custom field (maximum 4000 characters). */
	value?: string | null;
};

/** The environment being used for PayPal. */
export type BraintreePayPalEnvironment = string;

/** Information about a PayPal order. */
export type BraintreePayPalOrderDetailsPayload = {
	/** The status of the PayPal order. */
	status?: BraintreePayPalOrderStatus | null;
	/** The PayPal ID of the PayPal account. */
	payerId?: string | null;
	/** The current status of the PayPal checkout process in the order lifecycle. */
	experienceStatus?: BraintreePayPalOrderExperienceStatus | null;
};

/** Represents the stages of the PayPal checkout experience throughout the order lifecycle. */
export type BraintreePayPalOrderExperienceStatus = string;

/** Information about a PayPal order. */
export type BraintreePayPalOrderStatus = string;

/** Top-level output field from creating a PayPal transaction. */
export type BraintreePayPalTransactionPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The transaction representing the charge on the payment method. */
	transaction?: BraintreeTransactionSummary | null;
	/** If the paymentMethodId passed to this mutation was a single-use PayPal payment method created with the [Billing Agreement with Purchase flow](https://developers.braintreepayments.com/guides/paypal/checkout-with-paypal/javascript/v3#checkout-using-paypal-billing-agreement-with-purchase-flow),… */
	billingAgreementWithPurchasePaymentMethod?: BraintreePaymentMethodSummary | null;
};

/** A merchant-initiated movement of money between the merchant and a customer, by way of a payment method. Payments can represent money moving either from a customer to the merchant by charging a payment method (a Transaction), or from the merchant back to a customer by refunding a previous… */
export type BraintreePayment = {
	__typename?: string | null;
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Date and time when the payment was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The amount charged or credited to the payment method. Note that in the case of a Transaction, this amount will represent the amount moving from the customer to the merchant, and in the case of a Refund, will represent the amount moving from the merchant back to the customer. */
	amount?: BraintreeMonetaryAmountSummary | null;
	/** The order ID. */
	orderId?: string | null;
	/** The current status of this payment. */
	status?: BraintreePaymentStatus | null;
	/** The records of all statuses this payment has passed through, with additional information on why each status occurred. Returned in reverse chronological order, with the most recent event first in the list. */
	statusHistory?: Array<BraintreePaymentStatusEventSummary> | null;
	/** The ID of the merchant account that processed this payment. */
	merchantAccountId?: string | null;
	/** How the payment was created. */
	source?: BraintreePaymentSource | null;
	/** Snapshot of payment method details used to create the payment, preserved at the time the transaction was created. This will always be present. */
	paymentMethodSnapshot?: BraintreePaymentMethodSnapshotSummary | null;
};

/** The [payment-level fee report (formerly known as the transaction-level fee report)](https://articles.braintreepayments.com/control-panel/reporting/transaction-level-fee-report) provides a breakdown of fees per individual payments (encompassing transactions and refunds). */
export type BraintreePaymentLevelFeeReport = {
	/** The URL where the generated report is stored. Download the report from this URL. */
	url?: string | null;
};

/** One of: CustomActionsPaymentMethodDetails, CreditCardDetails, PayPalTransactionDetails, VenmoAccountDetails, UsBankAccountDetails, LocalPaymentDetails, CreditCardTransactionDetails, SEPADirectDebitTransactionDetails, UsBankAccountTransactionDetails. */
export type BraintreePaymentMethodSnapshotSummary = {
	__typename?: string | null;
};

/** Top-level field representing a payment method. */
export type BraintreePaymentMethodSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. May be the same as ID for single-use payment methods. */
	legacyId?: string | null;
	/** Whether a payment method may be used only once or multiple times. */
	usage?: BraintreePaymentMethodUsage | null;
	/** Date and time when the payment method was vaulted. */
	createdAt?: BraintreeJsonValue | null;
};

/** Possible usages for payment methods. */
export type BraintreePaymentMethodUsage = string;

/** The network response. When present, this field can provide additional detail about why an authorization or verification was declined, but the processorResponse should be considered the source of truth. */
export type BraintreePaymentNetworkResponseSummary = {
	/** The network response code for [authorizations](https://developers.braintreepayments.com/reference/response/transaction/#network-response-codes) or [verifications](https://developers.braintreepayments.com/reference/response/credit-card-verification#network-response-codes). */
	code?: string | null;
	/** The network response text. */
	message?: string | null;
};

/** The origin of a request that created or changed a transaction or refund. */
export type BraintreePaymentSource = string;

/** The status of the payment, indicating its success or failure, and where it is in its [lifecycle](https://articles.braintreepayments.com/get-started/transaction-lifecycle). For further details on why any given status occurred, consult the corresponding `PaymentStatusEvent` in the payment's… */
export type BraintreePaymentStatus = string;

/** Status event in the [lifecycle of a payment](https://articles.braintreepayments.com/get-started/transaction-lifecycle). */
export type BraintreePaymentStatusEventSummary = {
	__typename?: string | null;
	/** New status of the payment. */
	status?: BraintreePaymentStatus | null;
	/** Date and time when the status event occurred. */
	timestamp?: BraintreeJsonValue | null;
	/** Source that caused the status event to occur. */
	source?: BraintreePaymentSource | null;
	/** Whether this is the final state for the payment. If false, this transaction will pass into another subsequent state. */
	terminal?: boolean | null;
};

/** Top-level fields returned when performing a 3D Secure Lookup. */
export type BraintreePerformThreeDSecureLookupPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Data fields containing information from the MPI provider about the 3D Secure Lookup result. */
	threeDSecureLookupData?: BraintreeThreeDSecureLookupDataSummary | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** The pre-dispute program of the dispute. */
export type BraintreePreDisputeProgram = string;

/** A value identifying whether the authorization for a transaction was requested online or as a deferred authorization. */
export type BraintreeProcessingMode = string;

/** Indicates the status of a Reader. */
export type BraintreeReaderStatus = string;

/** Represents a user's subscription record, containing billing status, pricing details, and lifecycle timing within a specific merchant account. */
export type BraintreeRecurringBillingSubscription = {
	/** The unique identifier for this subscription. */
	id?: string | null;
	/** The legacy subscription identifier. */
	legacyId?: string | null;
	/** The description of the transaction displayed to customers in PayPal email receipts. */
	payPalDescription?: string | null;
	/** The current lifecycle state of the subscription. */
	status?: BraintreeRecurringBillingSubscriptionStatus | null;
	/** The base price and currency for this subscription. */
	price?: string | null;
	/** The amount of outstanding charges associated with a subscription. */
	balance?: string | null;
	/** The day of the month when the subscription will be charged on every billing cycle. Valid values are 1-28 or 31 (31 represents the last day of the month). */
	billingDayOfMonth?: number | null;
	/** The subscription's current billing cycle. It is incremented each time the subscription passes the billingPeriodEndDate. */
	currentBillingCycle?: number | null;
	/** The number of billing cycles to execute. A value of 0 indicates it never expires. */
	numberOfBillingCycles?: number | null;
	/** The number of consecutive failed charge attempts by the recurring billing engine. Increments with each failed attempt and resets to 0 after a successful charge. */
	failureCount?: number | null;
	/** The number of days that the subscription is past due. */
	daysPastDue?: number | null;
	/** Timeline information including billing dates and payment status. */
	timeline?: BraintreeRecurringBillingSubscriptionTimelineSummary | null;
	/** The total subscription amount for the next billing period. This amount includes add-ons and discounts but does not include the current balance. */
	nextBillingPeriodAmount?: string | null;
	/** Trial period settings for this subscription. Empty indicates there is no trial. */
	trial?: BraintreeRecurringBillingSubscriptionTrialSummary | null;
	/** The descriptive value on bank statements. This value may comprise static or dynamic information, and is passed on a per-transaction basis. */
	descriptor?: BraintreeRecurringBillingSubscriptionDescriptorSummary | null;
	/** The plan identifier. */
	planId?: string | null;
	/** The payment method to use for this subscription. Accepts single-use or vaulted payment methods. */
	paymentMethodId?: string | null;
	/** The merchant account ID used for the subscription. */
	merchantAccountId?: string | null;
	/** The collection of add-ons associated with this subscription. */
	addOns?: Array<BraintreeRecurringBillingSubscriptionAddOnSummary> | null;
	/** The collection of discounts associated with this subscription. */
	discounts?: Array<BraintreeRecurringBillingSubscriptionDiscountSummary> | null;
	/** IDs of transactions associated with the subscription, sorted by creation date with the most recent first. When returned in a subscription webhook, this array contains only the 20 most recent transaction IDs; otherwise, it contains all transaction IDs associated with the subscription. */
	transactionIds?: Array<string> | null;
	/** Array of up to 50 subscription history events. */
	statusHistory?: Array<BraintreeRecurringBillingSubscriptionStatusEventSummary> | null;
};

/** Represents a specific instance of an add-on attached to a subscription. */
export type BraintreeRecurringBillingSubscriptionAddOnSummary = {
	/** The cost associated with this add-on for this specific subscription. */
	amount?: string | null;
	/** The number of units of this add-on applied to the subscription. */
	quantity?: number | null;
	/** The number of billing cycles that have already passed for this add-on. */
	currentBillingCycle?: number | null;
	/** The number of billing cycles to execute. A value of 0 indicates it never expires. */
	numberOfBillingCycles?: number | null;
	/** The ID of the plan add-on template this instance was created from. */
	addOnId?: string | null;
};

/** The dynamic information that appears on a customer's bank or credit card statement for a specific subscription. */
export type BraintreeRecurringBillingSubscriptionDescriptorSummary = {
	/** The company name displayed on the statement (e.g., 'Spotify*Premium'). */
	companyName?: string | null;
	/** The customer service phone number displayed on customer bank statements. */
	phoneNumber?: string | null;
	/** The customer service URL or support website displayed on the statement. */
	url?: BraintreeJsonValue | null;
};

/** Represents a specific instance of a discount attached to a subscription. */
export type BraintreeRecurringBillingSubscriptionDiscountSummary = {
	/** The discount amount for this specific subscription. */
	amount?: string | null;
	/** The number of units of this discount applied to the subscription. */
	quantity?: number | null;
	/** The number of billing cycles that have already passed for this discount. */
	currentBillingCycle?: number | null;
	/** The number of billing cycles to execute. A value of 0 indicates it never expires. */
	numberOfBillingCycles?: number | null;
	/** The ID of the plan discount template this instance was created from. */
	discountId?: string | null;
};

/** The response object returned after a subscription-related mutation. */
export type BraintreeRecurringBillingSubscriptionPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The subscription that was created, updated, or modified. */
	subscription?: BraintreeRecurringBillingSubscriptionSummary | null;
};

/** The response object returned after a recurring billing subscription plan add-on template mutation. */
export type BraintreeRecurringBillingSubscriptionPlanAddOnPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The add-on that was created or updated. */
	addOn?: BraintreeRecurringBillingSubscriptionPlanAddOnSummary | null;
};

/** The global template for a recurring billing subscription plan add-on. */
export type BraintreeRecurringBillingSubscriptionPlanAddOnSummary = {
	/** The add-on identifier. */
	id?: string | null;
	/** The legacy add-on identifier. */
	legacyId?: string | null;
	/** The name of the add-on. */
	name?: string | null;
	/** A description of the add-on. */
	description?: string | null;
	/** The add-on amount. */
	amount?: string | null;
	/** The number of billing cycles to execute. A value of 0 indicates it never expires. */
	numberOfBillingCycles?: number | null;
	/** The date/time the add-on was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The date/time the add-on was last updated. */
	updatedAt?: BraintreeJsonValue | null;
};

/** The response object returned when querying recurring billing subscription plan add-ons. */
export type BraintreeRecurringBillingSubscriptionPlanAddOnsPayload = {
	/** A list of recurring billing subscription plan add-ons. */
	addOns?: Array<BraintreeRecurringBillingSubscriptionPlanAddOnSummary> | null;
};

/** The response object returned after a recurring billing subscription plan discount template mutation. */
export type BraintreeRecurringBillingSubscriptionPlanDiscountPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The discount that was created or updated. */
	discount?: BraintreeRecurringBillingSubscriptionPlanDiscountSummary | null;
};

/** The global template for a recurring billing subscription plan discount. */
export type BraintreeRecurringBillingSubscriptionPlanDiscountSummary = {
	/** The discount identifier. */
	id?: string | null;
	/** The legacy discount identifier. */
	legacyId?: string | null;
	/** The name of the discount. */
	name?: string | null;
	/** A description of the discount. */
	description?: string | null;
	/** The discount amount. */
	amount?: string | null;
	/** The number of billing cycles to execute. A value of 0 indicates it never expires. */
	numberOfBillingCycles?: number | null;
	/** The date/time the discount was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The date/time the discount was last updated. */
	updatedAt?: BraintreeJsonValue | null;
};

/** The response object returned when querying recurring billing subscription plan discounts. */
export type BraintreeRecurringBillingSubscriptionPlanDiscountsPayload = {
	/** A list of recurring billing subscription plan discounts. */
	discounts?: Array<BraintreeRecurringBillingSubscriptionPlanDiscountSummary> | null;
};

/** The response object returned after a recurring billing subscription plan mutation. */
export type BraintreeRecurringBillingSubscriptionPlanPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The plan that was created or updated. */
	plan?: BraintreeRecurringBillingSubscriptionPlanSummary | null;
};

/** A recurring billing subscription plan template that subscriptions can be based upon. */
export type BraintreeRecurringBillingSubscriptionPlanSummary = {
	/** The plan identifier. */
	id?: string | null;
	/** The legacy plan identifier. */
	legacyId?: string | null;
	/** The name of the plan. */
	name?: string | null;
	/** A description of the plan. */
	description?: string | null;
	/** The billing interval of the plan in months. */
	billingFrequency?: number | null;
	/** The day of the month the subscription is billed. */
	billingDayOfMonth?: number | null;
	/** The number of times the billing cycle will be executed. A value of 0 indicates the plan never expires. */
	numberOfBillingCycles?: number | null;
	/** The date/time the plan was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The date/time the plan was last updated. */
	updatedAt?: BraintreeJsonValue | null;
};

/** The response object returned when querying recurring billing subscription plans. */
export type BraintreeRecurringBillingSubscriptionPlansPayload = {
	/** A list of recurring billing subscription plans. */
	plans?: Array<BraintreeRecurringBillingSubscriptionPlanSummary> | null;
};

/** Where the subscription event was created. */
export type BraintreeRecurringBillingSubscriptionSource = string;

/** The current lifecycle state of a subscription. */
export type BraintreeRecurringBillingSubscriptionStatus = string;

/** Represents a status change event in a subscription's lifecycle. */
export type BraintreeRecurringBillingSubscriptionStatusEventSummary = {
	/** The subscription status. */
	status?: BraintreeRecurringBillingSubscriptionStatus | null;
	/** The balance of the subscription. */
	balance?: string | null;
	/** The price of the subscription. */
	price?: string | null;
	/** The source that triggered the subscription status change. */
	subscriptionSource?: BraintreeRecurringBillingSubscriptionSource | null;
	/** The date and time when the status change occurred. */
	timestamp?: BraintreeJsonValue | null;
	/** The plan ID associated with the subscription at the time of the status change. */
	planId?: string | null;
	/** The currency code at the time of the status change. */
	currencyIsoCode?: BraintreeJsonValue | null;
};

/** Represents a user's subscription record, containing billing status, pricing details, and lifecycle timing within a specific merchant account. */
export type BraintreeRecurringBillingSubscriptionSummary = {
	/** The unique identifier for this subscription. */
	id?: string | null;
	/** The legacy subscription identifier. */
	legacyId?: string | null;
	/** The description of the transaction displayed to customers in PayPal email receipts. */
	payPalDescription?: string | null;
	/** The current lifecycle state of the subscription. */
	status?: BraintreeRecurringBillingSubscriptionStatus | null;
	/** The base price and currency for this subscription. */
	price?: string | null;
	/** The amount of outstanding charges associated with a subscription. */
	balance?: string | null;
	/** The day of the month when the subscription will be charged on every billing cycle. Valid values are 1-28 or 31 (31 represents the last day of the month). */
	billingDayOfMonth?: number | null;
	/** The subscription's current billing cycle. It is incremented each time the subscription passes the billingPeriodEndDate. */
	currentBillingCycle?: number | null;
	/** The number of billing cycles to execute. A value of 0 indicates it never expires. */
	numberOfBillingCycles?: number | null;
	/** The number of consecutive failed charge attempts by the recurring billing engine. Increments with each failed attempt and resets to 0 after a successful charge. */
	failureCount?: number | null;
	/** The number of days that the subscription is past due. */
	daysPastDue?: number | null;
	/** The total subscription amount for the next billing period. This amount includes add-ons and discounts but does not include the current balance. */
	nextBillingPeriodAmount?: string | null;
	/** The plan identifier. */
	planId?: string | null;
	/** The payment method to use for this subscription. Accepts single-use or vaulted payment methods. */
	paymentMethodId?: string | null;
	/** The merchant account ID used for the subscription. */
	merchantAccountId?: string | null;
	/** IDs of transactions associated with the subscription, sorted by creation date with the most recent first. When returned in a subscription webhook, this array contains only the 20 most recent transaction IDs; otherwise, it contains all transaction IDs associated with the subscription. */
	transactionIds?: Array<string> | null;
};

/** Timeline information for a subscription, including billing dates and payment status. */
export type BraintreeRecurringBillingSubscriptionTimelineSummary = {
	/** The date when the subscription first started billing. For pending subscriptions with a future start date, this will be a future date. */
	firstBillingDate?: string | null;
	/** The date when the system will attempt to bill the subscription again. For pending subscriptions that have not yet started, this equals firstBillingDate. This date adjusts automatically with each billing attempt. For past due subscriptions with automatic retry enabled, this date will advance… */
	nextBillingDate?: string | null;
	/** The start date for the current billing period, regardless of subscription status. Automatic retries on past due subscriptions do not change the start and end dates of the current billing period. */
	billingPeriodStartDate?: string | null;
	/** The end date for the current billing period, regardless of subscription status. Automatic retries on past due subscriptions do not change the start and end dates of the current billing period. */
	billingPeriodEndDate?: string | null;
	/** The date through which the subscription has been paid. It is the billingPeriodEndDate at the time of the last successful transaction. If the subscription is pending (has a future start date), this field is null. */
	paidThroughDate?: string | null;
	/** The date and time when the subscription was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The date and time when the subscription was last updated. */
	updatedAt?: BraintreeJsonValue | null;
};

/** Units used to define the duration of a recurring billing subscription trial period. */
export type BraintreeRecurringBillingSubscriptionTrialDurationUnit = string;

/** Trial period configuration for recurring billing subscription plans. */
export type BraintreeRecurringBillingSubscriptionTrialSummary = {
	/** The duration of the trial period. */
	duration?: number | null;
	/** The unit for the trial duration. */
	durationUnit?: BraintreeRecurringBillingSubscriptionTrialDurationUnit | null;
};

/** A refund of a charge on a payment method, representing an attempt to send money from a previous transaction back to the customer. */
export type BraintreeRefund = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Date and time when the refund was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The amount that will be refunded, which can be less than or equal to the original charge amount. */
	amount?: BraintreeMonetaryAmountSummary | null;
	/** The order ID for this refund. For PayPal transactions, the PayPal Invoice ID. */
	orderId?: string | null;
	/** The current status of this refund. */
	status?: BraintreePaymentStatus | null;
	/** Fields describing the payment authorization processor response. */
	processorAuthorizationResponse?: BraintreeTransactionAuthorizationProcessorResponseSummary | null;
	/** The records of all statuses this refund has passed through, with additional information on why each status occurred. Returned in reverse chronological order, with the most recent event first in the list. */
	statusHistory?: Array<BraintreePaymentStatusEventSummary> | null;
	/** Payment method specific details about the refund. */
	details?: BraintreeRefundPaymentMethodDetailsSummary | null;
	/** The ID of the merchant account that processed this refund. */
	merchantAccountId?: string | null;
	/** How the refund was created. */
	source?: BraintreePaymentSource | null;
	/** The original transaction that this refunds. If this is not present, then this refund represents a refund of a transaction that does not belong to this Braintree gateway account. */
	refundedTransaction?: BraintreeTransactionSummary | null;
	/** Snapshot of payment method details that will receive the refund, typically based on the original transaction. This will always be present. Equivalent to `refundedTransaction.paymentMethodSnapshot`. */
	paymentMethodSnapshot?: BraintreePaymentMethodSnapshotSummary | null;
	/** The multi-use payment method that will receive the refund. Only present if a multi-use payment method was used to create the original transaction and it has not been since deleted. The details of this PaymentMethod may have changed since the transaction was created; details used for the… */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** The customer that the vaulted payment method (if it exists) belongs to. Equivalent to `refundedTransaction.customer` (if present). */
	customer?: BraintreeCustomerSummary | null;
	/** The portion of the total refund amount attributable to the surcharge. This amount is already included in the total refund amount and must not be added separately. Value must be non-negative. Applicable to e-commerce credit card transactions only. [US region]. */
	surchargeAmount?: string | null;
	/** Line items for this refund. */
	lineItems?: Array<BraintreeTransactionLineItemSummary> | null;
	/** Collection of custom field/value pairs passed when creating the refund. Custom fields are [defined in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#store-and-pass-back-fields). For all refunds except "detached refunds", these will always be null. */
	customFields?: Array<BraintreeCustomFieldSummary> | null;
	/** Fields used to define what will appear on a customer's statement (for instance, credit card or bank statement) for this refund. This will always match the descriptor from the refunded transaction (if present). */
	descriptor?: BraintreeTransactionDescriptorSummary | null;
	/** The disbursement details associated with this refund. This field is only available after the refund is SETTLED and if you have an eligible merchant account. */
	disbursementDetails?: BraintreeDisbursementDetailsSummary | null;
	/** The refund date and time as reported by the in-store payment terminal. */
	paymentInitiatedAt?: BraintreeJsonValue | null;
	/** The ID of the merchant that processed this refund. */
	merchantId?: string | null;
};

/** Top-level output field from creating a detached refund for a credit card. */
export type BraintreeRefundCreditCardPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The information about the created refund. */
	refund?: BraintreeRefundSummary | null;
};

/** One of: PayPalRefundDetails, PayPalLocalPaymentRefundDetails, SEPADirectDebitRefundDetails. */
export type BraintreeRefundPaymentMethodDetailsSummary = {
	__typename?: string | null;
};

/** A refund of a charge on a payment method, representing an attempt to send money from a previous transaction back to the customer. */
export type BraintreeRefundSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Date and time when the refund was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The order ID for this refund. For PayPal transactions, the PayPal Invoice ID. */
	orderId?: string | null;
	/** The current status of this refund. */
	status?: BraintreePaymentStatus | null;
	/** The ID of the merchant account that processed this refund. */
	merchantAccountId?: string | null;
	/** How the refund was created. */
	source?: BraintreePaymentSource | null;
	/** The portion of the total refund amount attributable to the surcharge. This amount is already included in the total refund amount and must not be added separately. Value must be non-negative. Applicable to e-commerce credit card transactions only. [US region]. */
	surchargeAmount?: string | null;
	/** The refund date and time as reported by the in-store payment terminal. */
	paymentInitiatedAt?: BraintreeJsonValue | null;
	/** The ID of the merchant that processed this refund. */
	merchantId?: string | null;
};

/** Top-level output field from refunding a transaction. */
export type BraintreeRefundTransactionPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The information about the created refund. */
	refund?: BraintreeRefundSummary | null;
};

/** Top-level output field from creating a detached refund for a US Bank Account. */
export type BraintreeRefundUsBankAccountPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The information about the created refund. */
	refund?: BraintreeRefundSummary | null;
};

/** Top-level fields returned after registering an Apple Pay domain. */
export type BraintreeRegisterApplePayDomainsPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** Top-level output field for reversing a transaction. */
export type BraintreeReverseTransactionPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A transaction (if the original transaction was voided) or refund (if the original transaction was refunded). A reversal will attempt to void the original transaction if it has not yet settled. If the original transaction has settled, a reversal will create a refund for the full amount. */
	reversal?: BraintreeTransactionReversalSummary | null;
};

/** A right assigned to a user. */
export type BraintreeRightSummary = {
	/** A human-readable name. */
	name?: string | null;
};

/** Data from advanced risk evaluations. */
export type BraintreeRiskDataSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** The risk decision on whether the transaction should be permitted. */
	decision?: BraintreeRiskDecision | null;
	/** The reasons for the approve/decline decision from the fraud service provider. */
	decisionReasons?: Array<string> | null;
	/** Whether data associated with the customer's device was captured and used in the decision process. */
	deviceDataCaptured?: boolean | null;
	/** The fraud service provider used to generate the risk decision. */
	fraudServiceProvider?: BraintreeFraudServiceProvider | null;
	/** The numeric risk score assigned by the fraud service provider. */
	score?: number | null;
};

/** The risk decision provides further context on how a transaction was scored for risk by Braintree. */
export type BraintreeRiskDecision = string;

/** Groups of rights assigned to the user. */
export type BraintreeRole = {
	/** Unique identifier. */
	id?: string | null;
	/** A human-readable name. */
	name?: string | null;
	/** Whether the role grants account admin status. */
	isAccountAdmin?: boolean | null;
	/** The rights associated with the role. */
	rights?: Array<BraintreeRightSummary> | null;
};

/** The type of Strong Customer Authentication Exemption. */
export type BraintreeScaExemptionType = string;

/** Top-level output field from submitting a feedback of an evaluated transaction. */
export type BraintreeSubmitFeedbackPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** Data fields containing information from the MPI provider about the 3D Secure Lookup result. */
export type BraintreeThreeDSecureLookupDataSummary = {
	/** The URL to use to issue a challenge to the cardholder for 3D Secure authentication. */
	acsUrl?: string | null;
	/** Braintree unique ID of the 3D Secure authentication performed for this transaction. You will only need to use this field if you are charging or authorizing a vaulted payment method ID. */
	authenticationId?: string | null;
	/** The version of the 3D Secure protocol used in the authentication. */
	version?: string | null;
	/** The "PAReq" or "Payment Authentication Request" is the encoded request message used to initiate authentication. */
	pareq?: string | null;
	/** The unique 3D Secure identifier assigned by Braintree to track the 3D Secure call as it progresses. */
	md?: string | null;
	/** A fully qualified URL that the customer will be redirected to once the authentication completes. */
	termUrl?: string | null;
	/** A unique identifier used by the MPI provider to identify the 3D Secure interaction. The MPI provider provides the framework for determining if a card is enrolled in a 3D Secure program and for facilitating interactions with the issuer. */
	transactionId?: string | null;
};

/** Top-level fields returned from a tokenized Apple Pay card. */
export type BraintreeTokenizeApplePayCardPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** Type of the payment method. */
	type?: string | null;
};

/** Top-level fields returned from a tokenized credit card. */
export type BraintreeTokenizeCreditCardPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** Top-level fields returned from tokenizing a CustomActionsPaymentMethod. */
export type BraintreeTokenizeCustomActionsPaymentMethodPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** Top-level fields returned from a tokenized CVV. */
export type BraintreeTokenizeCvvPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use tokenized CVV. */
	tokenizedCvv?: BraintreeTokenizedCvvSummary | null;
};

/** Top-level fields returned from a tokenized EMV card. */
export type BraintreeTokenizeEmvCardPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** Top-level fields returned from a tokenized magstripe card. */
export type BraintreeTokenizeMagstripeCardPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** Top-level fields returned from a tokenized Network Token. */
export type BraintreeTokenizeNetworkTokenPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** Top-level fields returned from a tokenized PayPal account. */
export type BraintreeTokenizePayPalBillingAgreementPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** The URL to which the merchant should redirect the user after tokenizing the PayPal Billing Agreement. */
	returnUrl?: BraintreeJsonValue | null;
};

/** Top-level fields returned from a tokenized PayPal account. */
export type BraintreeTokenizePayPalOneTimePaymentPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** Top-level fields returned from a tokenized US bank account. */
export type BraintreeTokenizeUsBankAccountPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** A single-use, tokenized value representing a CVV (card verification value), otherwise known as CSC or CVC. This cannot be charged or authorized, since it is not a payment method, but it can be used alongside a multi-use credit card payment method. */
export type BraintreeTokenizedCvvSummary = {
	/** Unique identifier for the tokenized CVV. */
	id?: string | null;
};

/** A charge on a payment method. */
export type BraintreeTransaction = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Date and time when the transaction was created. */
	createdAt?: BraintreeJsonValue | null;
	/** Snapshot of payment method details used to create the transaction, preserved at the time the transaction was created. This will always be present. */
	paymentMethodSnapshot?: BraintreePaymentMethodSnapshotSummary | null;
	/** The multi-use payment method associated with the transaction. Only present if a multi-use payment method was used to create the transaction and it has not been deleted. The details of this PaymentMethod may have changed since the transaction was created; details used for the transaction can be… */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** The amount charged in this transaction. For transactions that are partially captured, this amount will be the cummulative amount captured on this transaction. For transactions that are partially authorized, the amount will be less than the `initialRequestedAuthorizationAmount`. */
	amount?: BraintreeMonetaryAmountSummary | null;
	/** The initial requested authorization amount for this transaction. */
	initialRequestedAuthorizationAmount?: BraintreeMonetaryAmountSummary | null;
	/** Collection of custom field/value pairs. Custom fields are [defined in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#store-and-pass-back-fields). */
	customFields?: Array<BraintreeCustomFieldSummary> | null;
	/** The ID of the merchant that processed this transaction. */
	merchantId?: string | null;
	/** The ID of the merchant account that processed this transaction. */
	merchantAccountId?: string | null;
	/** The display name of the merchant that processed this transaction. */
	merchantName?: string | null;
	/** The address of the merchant that processed this transaction. */
	merchantAddress?: BraintreeAddressSummary | null;
	/** The order ID for this transaction. For PayPal transactions, the PayPal Invoice ID. */
	orderId?: string | null;
	/** A purchase order identification value you associate with this transaction. */
	purchaseOrderNumber?: string | null;
	/** The current status of this transaction. */
	status?: BraintreePaymentStatus | null;
	/** Fields describing the payment authorization processor response. */
	processorAuthorizationResponse?: BraintreeTransactionAuthorizationProcessorResponseSummary | null;
	/** Fields describing the payment settlement processor response. */
	processorSettlementResponse?: BraintreeTransactionSettlementProcessorResponseSummary | null;
	/** Risk data evaluated for this transaction. */
	riskData?: BraintreeRiskDataSummary | null;
	/** Fields used to define what will appear on customers' credit card statements for a specific purchase. */
	descriptor?: BraintreeTransactionDescriptorSummary | null;
	/** The records of all statuses this transaction has passed through, with additional information on why each status occurred. Returned in reverse chronological order, with the most recent event first in the list. */
	statusHistory?: Array<BraintreePaymentStatusEventSummary> | null;
	/** If the transaction request was performed through a shopping cart provider or Braintree partner, this field will have a string identifier for that shopping cart provider or partner. For PayPal transactions, this maps to the PayPal account's bn_code. */
	channel?: string | null;
	/** How the transaction was created. */
	source?: BraintreePaymentSource | null;
	/** Customer associated with the transaction, if applicable. */
	customer?: BraintreeCustomerSummary | null;
	/** Shipping information. */
	shipping?: BraintreeTransactionShippingSummary | null;
	/** Tax information. */
	tax?: BraintreeTransactionTaxInformationSummary | null;
	/** The type of Strong Customer Authentication Exemption that was requested for this transaction. */
	scaExemptionRequested?: BraintreeScaExemptionType | null;
	/** Discount amount that was included in the total transaction amount. */
	discountAmount?: string | null;
	/** Surcharge amount that was included in the total transaction amount. */
	surchargeAmount?: string | null;
	/** Line items for this transaction. */
	lineItems?: Array<BraintreeTransactionLineItemSummary> | null;
	/** The list of refunds issued against this transaction. */
	refunds?: Array<BraintreeRefundSummary> | null;
	/** For transactions created or captured using the `partialCaptureTransaction` mutation. This field links a given transaction to its original authorization or all its partial captures. */
	partialCaptureDetails?: BraintreePartialCaptureDetailsSummary | null;
	/** A collection of disputes associated with the transaction. */
	disputes?: Array<BraintreeDisputeSummary> | null;
	/** The disbursement details associated with this transaction. This field is only available after the transaction is SETTLED and if you have an eligible merchant account. */
	disbursementDetails?: BraintreeDisbursementDetailsSummary | null;
	/** The billing address associated with the transaction. */
	billingAddress?: BraintreeAddressSummary | null;
	/** A collection of AuthorizationAdjustments associated with the transaction. */
	authorizationAdjustments?: Array<BraintreeAuthorizationAdjustmentSummary> | null;
	/** Whether or not the transaction was automatically retried by Braintree's internal systems. */
	retried?: boolean | null;
	/** If this transaction is an automatic retry of a previous, failed transaction, this is the parent transaction that was retried. */
	retriedParentTransaction?: BraintreeTransactionSummary | null;
	/** If this transaction was automatically retried, this is a collection of all the retry transactions. */
	retriedTransactions?: Array<BraintreeTransactionSummary> | null;
	/** The date an upcoming retry will be submitted, formatted `YYYY-MM-DD`. */
	upcomingRetryDate?: string | null;
	/** Installment details associated with the transaction. */
	installmentDetails?: BraintreeTransactionInstallmentDetailsSummary | null;
	/** The transaction date and time as reported by the in-store payment terminal. */
	paymentInitiatedAt?: BraintreeJsonValue | null;
	/** The processing mode of the transaction. */
	processingMode?: BraintreeProcessingMode | null;
	/** Indicates whether the transaction has been authorized for an amount lower than the requested amount. */
	partiallyAuthorized?: boolean | null;
};

/** Detailed response information from the processor when attempting to authorize a transaction. */
export type BraintreeTransactionAuthorizationProcessorResponseSummary = {
	/** A code based on the response from the processor, indicating the result of attempting to authorize this transaction. See the [list of possible processor response codes for authorization](https://developers.braintreepayments.com/reference/general/processor-responses/authorization-responses). */
	legacyCode?: string | null;
	/** The text explanation of the processor response legacyCode. */
	message?: string | null;
	/** The processing bank's response to the provided CVV. */
	cvvResponse?: BraintreeAvsCvvResponseCode | null;
	/** The processing bank's response to the provided billing postal or zip code. */
	avsPostalCodeResponse?: BraintreeAvsCvvResponseCode | null;
	/** The processing bank's response to the provided billing street address. */
	avsStreetAddressResponse?: BraintreeAvsCvvResponseCode | null;
	/** The processor's unique ID or "code" for the authorization. */
	authorizationId?: string | null;
	/** If present, any additional information recieved from the processor. May provide further insight into the `legacyCode`. */
	additionalInformation?: string | null;
	/** The processor's reference number for the authorization. */
	retrievalReferenceNumber?: string | null;
	/** Response EMV data provided by the processor if this was an EMV transaction. */
	emvData?: string | null;
	/** The Mastercard transaction link identifier is used for linking related subsequent transactions. This field is applicable only to transactions processed through Mastercard. */
	mastercardTransactionLinkId?: string | null;
};

/** Fields used to define what will appear on a customer's bank statement for a specific purchase. */
export type BraintreeTransactionDescriptorSummary = {
	/** The value in the business name field of a customer's statement. */
	name?: string | null;
	/** The value in the phone number field of a customer's statement. */
	phone?: string | null;
	/** The value in the URL/web address field of a customer's statement. */
	url?: string | null;
};

/** Installment details for the transaction. */
export type BraintreeTransactionInstallmentDetailsSummary = {
	/** The installment count associated with the transaction. */
	count?: string | null;
};

/** Data for individual line items on a transaction. */
export type BraintreeTransactionLineItemSummary = {
	/** Item name. */
	name?: string | null;
	/** Indicates whether the line item is a sale or refund. */
	kind?: BraintreeTransactionLineItemType | null;
	/** Number of units of the item purchased. */
	quantity?: string | null;
	/** Per-unit price of the item. */
	unitAmount?: string | null;
	/** Total price amount for the line item, i.e. quantity multiplied by unit amount. */
	totalAmount?: string | null;
	/** Per-unit tax price of the item. */
	unitTaxAmount?: string | null;
	/** Tax amount for the line item. */
	taxAmount?: string | null;
	/** The discount amount of the line item. */
	discountAmount?: string | null;
	/** The unit of measure or the unit of measure code. */
	unitOfMeasure?: string | null;
	/** Product or UPC code for the item. */
	productCode?: string | null;
	/** Code used to classify items purchased and track the total amount spent across various categories of products and services. Different corporate purchasing organizations may use different standards, but the [United Nations Standard Products and Services Code (UNSPSC)](https://www.unspsc.org/) is… */
	commodityCode?: string | null;
	/** Item description. */
	description?: string | null;
	/** The URL to product information. */
	url?: string | null;
	/** The type of the line item, i.e., physical, digital etc. */
	itemType?: string | null;
	/** URL to an image that represents the product. Max 1024 characters. */
	imageUrl?: string | null;
};

/** Indicates whether a transaction line item is a debit (sale) or credit (refund). */
export type BraintreeTransactionLineItemType = string;

/** Data for an individual package tracker on a PayPal transaction. */
export type BraintreeTransactionPackageTrackerSummary = {
	/** Unique identifier for the tracker. */
	id?: string | null;
	/** Tracking number for this package. */
	trackingNumber?: string | null;
	/** Shipping carrier. */
	carrier?: string | null;
	/** PayPal assigned identifier for this tracker. This field may not be immediately available, but will be available when querying the transaction at a later time. This field is only available for PayPal transactions. */
	paypalTrackerId?: string | null;
};

/** Top-level output field from creating a transaction. */
export type BraintreeTransactionPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The transaction representing the charge on the payment method. */
	transaction?: BraintreeTransactionSummary | null;
};

/** One of: Refund, Transaction. */
export type BraintreeTransactionReversalSummary = {
	__typename?: string | null;
};

/** Top-level fields returned from a transaction risk context. */
export type BraintreeTransactionRiskContextPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The identifier of the transaction risk context, to be used as the Client Metadata ID. */
	paypalRiskCorrelationId?: string | null;
};

/** Top-level output field from evaluating risk for a transaction. */
export type BraintreeTransactionRiskEvaluatePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Risk data evaluated for this transaction. */
	riskData?: BraintreeRiskDataSummary | null;
};

/** Detailed response information from the processor when attempting to settle a transaction. */
export type BraintreeTransactionSettlementProcessorResponseSummary = {
	/** A code based on the response from the processor, indicating the result of attempting to settle this transaction. See the [list of possible processor response codes for settlement](https://developers.braintreepayments.com/reference/general/processor-responses/settlement-responses). */
	legacyCode?: string | null;
	/** The text explanation of the processor response legacyCode. */
	message?: string | null;
	/** The ACH return code, if applicable. */
	achReturnCode?: string | null;
	/** The ACH reject reason, if applicable. */
	achRejectReason?: string | null;
};

/** Shipping method. */
export type BraintreeTransactionShippingMethod = string;

/** Information related to shipping a physical product. */
export type BraintreeTransactionShippingSummary = {
	/** The shipping cost of the entire transaction. */
	shippingAmount?: string | null;
	/** The postal code of the source shipping location. */
	shipsFromPostalCode?: string | null;
	/** The shipping method. */
	shippingMethod?: BraintreeTransactionShippingMethod | null;
	/** Shipping tax amount on the entire transaction. */
	shippingTaxAmount?: string | null;
};

/** A charge on a payment method. */
export type BraintreeTransactionSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Date and time when the transaction was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The ID of the merchant that processed this transaction. */
	merchantId?: string | null;
	/** The ID of the merchant account that processed this transaction. */
	merchantAccountId?: string | null;
	/** The display name of the merchant that processed this transaction. */
	merchantName?: string | null;
	/** The order ID for this transaction. For PayPal transactions, the PayPal Invoice ID. */
	orderId?: string | null;
	/** A purchase order identification value you associate with this transaction. */
	purchaseOrderNumber?: string | null;
	/** The current status of this transaction. */
	status?: BraintreePaymentStatus | null;
	/** If the transaction request was performed through a shopping cart provider or Braintree partner, this field will have a string identifier for that shopping cart provider or partner. For PayPal transactions, this maps to the PayPal account's bn_code. */
	channel?: string | null;
	/** How the transaction was created. */
	source?: BraintreePaymentSource | null;
	/** The type of Strong Customer Authentication Exemption that was requested for this transaction. */
	scaExemptionRequested?: BraintreeScaExemptionType | null;
	/** Discount amount that was included in the total transaction amount. */
	discountAmount?: string | null;
	/** Surcharge amount that was included in the total transaction amount. */
	surchargeAmount?: string | null;
	/** Whether or not the transaction was automatically retried by Braintree's internal systems. */
	retried?: boolean | null;
	/** The date an upcoming retry will be submitted, formatted `YYYY-MM-DD`. */
	upcomingRetryDate?: string | null;
	/** The transaction date and time as reported by the in-store payment terminal. */
	paymentInitiatedAt?: BraintreeJsonValue | null;
	/** The processing mode of the transaction. */
	processingMode?: BraintreeProcessingMode | null;
	/** Indicates whether the transaction has been authorized for an amount lower than the requested amount. */
	partiallyAuthorized?: boolean | null;
};

/** Information related to taxes on the transaction. */
export type BraintreeTransactionTaxInformationSummary = {
	/** The amount of tax that was included in the total transaction amount. */
	taxAmount?: string | null;
	/** Whether the transaction should be considered eligible for tax exemption. */
	taxExempt?: boolean | null;
};

/** Configuration for UnionPay cards. */
export type BraintreeUnionPayConfigurationSummary = {
	/** The Braintree merchant account ID with UnionPay processing enabled. */
	merchantAccountId?: string | null;
};

/** Top-level field returned when unregistering a domain from Apple Pay. */
export type BraintreeUnregisterApplePayDomainPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
};

/** Top-level fields returned when updating a multi-use credit card to a new billing address. */
export type BraintreeUpdateCreditCardBillingAddressPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The multi-use payment method which was updated. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** The verification that was run on the payment method prior to updating the billing address, if present. */
	verification?: BraintreeVerificationSummary | null;
};

/** Top-level fields returned when updating a multi-use credit card to a new cardholder name. */
export type BraintreeUpdateCreditCardCardholderNamePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** The verification that was run on the payment method prior to updating the cardholder name, if present. */
	verification?: BraintreeVerificationSummary | null;
};

/** Top-level fields returned when updating a multi-use credit card to a new expiration date. */
export type BraintreeUpdateCreditCardExpirationDatePayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A single-use payment method. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** The verification that was run on the payment method prior to updating the expiration date, if present. */
	verification?: BraintreeVerificationSummary | null;
};

/** Top-level output field from updating custom fields for a specific transaction or a refund. */
export type BraintreeUpdateCustomFieldsPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A list of all custom fields on the updated transaction or refund. Custom fields are [defined in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#store-and-pass-back-fields). */
	customFields?: Array<BraintreeCustomFieldSummary> | null;
};

/** Top-level fields returned when updating a customer. */
export type BraintreeUpdateCustomerPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** Information about the customer that was updated. */
	customer?: BraintreeCustomerSummary | null;
};

/** Top-level fields returned when updating an in-store location. */
export type BraintreeUpdateInStoreLocationPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The in-store location. */
	location?: BraintreeInStoreLocationSummary | null;
};

/** The result of updating a PayPal one-time payment. */
export type BraintreeUpdatePayPalOneTimePaymentPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The updated payment method containing the new payment method ID. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** Configuration for US bank account processing. */
export type BraintreeUsBankAccountConfigurationSummary = {
	/** The route ID used to process a US bank account payment. */
	routeId?: string | null;
};

/** The status of the user. */
export type BraintreeUserStatus = string;

/** Details about the user. */
export type BraintreeUserSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Email address. */
	email?: string | null;
	/** Current status. */
	status?: BraintreeUserStatus | null;
	/** Full name. */
	name?: string | null;
};

/** Top-level fields returned when importing and vaulting a PayPal Billing Agreement. */
export type BraintreeVaultPayPalBillingAgreementPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The vaulted payment method containing the imported PayPal Billing Agreement. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
};

/** Top-level output field from vaulting a payment method. */
export type BraintreeVaultPaymentMethodPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** A payment method that has been stored in a merchant's vault and can be reused. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** The verification that was run on the payment method prior to vaulting. */
	verification?: BraintreeVerificationSummary | null;
};

/** Configuration for Pay with Venmo. */
export type BraintreeVenmoConfigurationSummary = {
	/** The Venmo merchant ID. */
	merchantId?: string | null;
	/** Authorization to use when tokenizing a Venmo payment method. */
	accessToken?: string | null;
	/** The Venmo environment. */
	environment?: BraintreeVenmoEnvironment | null;
	/** Indicates whether Enriched Customer Data is enabled for your merchant. */
	enrichedCustomerDataEnabled?: boolean | null;
};

/** The environment being used for Venmo. */
export type BraintreeVenmoEnvironment = string;

/** The intended checkout flow communicated to the Venmo app. */
export type BraintreeVenmoIntent = string;

/** Top-level fields returned when creating a Venmo payment context. */
export type BraintreeVenmoPaymentContextPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The payment context object. */
	venmoPaymentContext?: BraintreeVenmoPaymentContextSummary | null;
};

/** The status of the Venmo payment context. */
export type BraintreeVenmoPaymentContextStatus = string;

/** Fields returned from a Venmo payment context. */
export type BraintreeVenmoPaymentContextSummary = {
	/** The unique identifier. */
	id?: string | null;
	/** The ID of the transacting merchant. */
	merchantId?: string | null;
	/** The intended payment flow this payment context was created with. */
	intent?: BraintreeVenmoIntent | null;
	/** Date and time when the payment context was created. */
	createdAt?: BraintreeJsonValue | null;
	/** Date and time when the payment context was updated. */
	updatedAt?: BraintreeJsonValue | null;
	/** The status of the payment context. */
	status?: BraintreeVenmoPaymentContextStatus | null;
	/** The Venmo environment this payment context was created in. */
	environment?: BraintreeVenmoEnvironment | null;
	/** Indicates whether the purchase amount is the final amount. */
	isFinalAmount?: boolean | null;
	/** Date and time when the payment context expires. */
	expiresAt?: BraintreeJsonValue | null;
	/** The single-use Venmo account payment method ID. */
	paymentMethodId?: string | null;
	/** Whether the `paymentMethodId` may be used to make a one time payment (`SINGLE_USE`) or to create a vaulted multi-use payment token (`MULTI_USE`). This field will only be populated when the context was created by the `createVenmoPaymentContext` mutation, it will be `null` if the context was… */
	paymentMethodUsage?: BraintreePaymentMethodUsage | null;
	/** Client the customer used to initiate the transaction. This field will only be populated when the context was created by the `createVenmoPaymentContext` mutation, it will be `null` if the context was created by the deprecated `createVenmoQRCodePaymentContext` mutation. */
	customerClient?: BraintreeCustomerClient | null;
	/** An identifier representing the profile of the merchant used to initiate the transaction. */
	merchantProfileId?: string | null;
	/** The unique identifier of the parent payment context. The presence of this field indicates that a customer has previously consented to all future purchases with this merchant, so they should not be asked again for this specific merchant. */
	parentPaymentContextId?: string | null;
	/** The sub-merchant display name shown on the Venmo app consent screen. This field will only be present for PayFast channel partner merchants. */
	displayName?: string | null;
	/** URL for redirecting back to merchant app on the client. */
	returnUrl?: BraintreeJsonValue | null;
	/** Venmo Risk Correlation ID (also known as the Client Metadata ID). */
	venmoRiskCorrelationId?: string | null;
};

/** A verification reporting whether the payment method has passed your fraud rules and the issuer has ensured it is associated with a valid account. */
export type BraintreeVerification = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** Snapshot of payment method details that were verified. This will always be present. */
	paymentMethodSnapshot?: BraintreePaymentMethodSnapshotSummary | null;
	/** The multi-use payment method that was verified, if it was vaulted. The details of this PaymentMethod may have changed since it was verified. */
	paymentMethod?: BraintreePaymentMethodSummary | null;
	/** The merchant account used for the verification. */
	merchantAccountId?: string | null;
	/** The current status of this verification, indicating whether the verification was successful. Braintree recommends only vaulting payment methods that are successfully verified. */
	status?: BraintreeVerificationStatus | null;
	/** Detailed response information from the processor. Will not be present if the verification was rejected prior to contacting the processor. */
	processorResponse?: BraintreeVerificationProcessorResponseSummary | null;
	/** Fields describing the network response to the verification request. */
	networkResponse?: BraintreePaymentNetworkResponseSummary | null;
	/** Date and time at which the verification was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The reason the verification was rejected. This will only be set if status is GATEWAY_REJECTED. */
	gatewayRejectionReason?: BraintreeGatewayRejectionReason | null;
	/** Risk data evaluated for this verification. */
	riskData?: BraintreeRiskDataSummary | null;
	/** Details unique to the verification based on payment method type being verified. */
	paymentMethodVerificationDetails?: BraintreeVerificationDetailsSummary | null;
};

/** One of: UsBankAccountVerificationDetails, CreditCardVerificationDetails. */
export type BraintreeVerificationDetailsSummary = {
	__typename?: string | null;
};

/** Detailed response information from the processor. */
export type BraintreeVerificationProcessorResponseSummary = {
	/** The [processor response code](https://developers.braintreepayments.com/reference/general/processor-responses/authorization-responses) indicating the result of attempting the verification. */
	legacyCode?: string | null;
	/** The text explanation of the processor response code. */
	message?: string | null;
	/** The processing bank's response to the provided CVV. */
	cvvResponse?: BraintreeAvsCvvResponseCode | null;
	/** The processing bank's response to the provided billing postal or zip code. */
	avsPostalCodeResponse?: BraintreeAvsCvvResponseCode | null;
	/** The processing bank's response to the provided billing street address. */
	avsStreetAddressResponse?: BraintreeAvsCvvResponseCode | null;
	/** If present, any additional information received from the processor. May provide further insight into the `legacyCode`. */
	additionalInformation?: string | null;
	/** The Mastercard transaction link identifier is used for linking related subsequent transactions. This field is applicable only to transactions processed through Mastercard. */
	mastercardTransactionLinkId?: string | null;
};

/** The status of the verification, indicating whether the payment method was successfully verified. Braintree recommends only vaulting payment methods with successful verifications. */
export type BraintreeVerificationStatus = string;

/** A verification reporting whether the payment method has passed your fraud rules and the issuer has ensured it is associated with a valid account. */
export type BraintreeVerificationSummary = {
	/** Unique identifier. */
	id?: string | null;
	/** Legacy unique identifier. */
	legacyId?: string | null;
	/** The merchant account used for the verification. */
	merchantAccountId?: string | null;
	/** The current status of this verification, indicating whether the verification was successful. Braintree recommends only vaulting payment methods that are successfully verified. */
	status?: BraintreeVerificationStatus | null;
	/** Date and time at which the verification was created. */
	createdAt?: BraintreeJsonValue | null;
	/** The reason the verification was rejected. This will only be set if status is GATEWAY_REJECTED. */
	gatewayRejectionReason?: BraintreeGatewayRejectionReason | null;
};

/** Top-level output field from verifying a payment method. */
export type BraintreeVerifyPaymentMethodPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The verification that was run on the payment method. */
	verification?: BraintreeVerificationSummary | null;
};

/** Details about the user and merchant authenticated in this request. */
export type BraintreeViewer = {
	/** Details about the authenticated user. */
	user?: BraintreeUserSummary | null;
	/** Details about the authenticated merchant. */
	merchant?: BraintreeMerchantSummary | null;
	/** Associated rights based on authentication. */
	rights?: Array<BraintreeRightSummary> | null;
};

/** Top-level output field from voiding a transaction. */
export type BraintreeVoidTransactionPayload = {
	/** An identifier used to reconcile requests and responses. 255 characters maximum. */
	clientMutationId?: string | null;
	/** The transaction representing the charge on the payment method. */
	transaction?: BraintreeTransactionSummary | null;
};

export type BraintreeOperationInputs = {
	'accessTokens.create': {
		input: BraintreeCreateUniversalAccessTokenInputInput;
	};
	'applePay.createWebSession': {
		input: BraintreeCreateApplePayWebSessionInputInput;
	};
	'applePay.listDomains': Record<string, never>;
	'applePay.registerDomains': {
		input: BraintreeRegisterApplePayDomainsInputInput;
	};
	'applePay.tokenizeCard': {
		input: BraintreeTokenizeApplePayCardInputInput;
	};
	'applePay.unregisterDomain': {
		input: BraintreeUnregisterApplePayDomainInputInput;
	};
	'bankAccounts.charge': {
		input: BraintreeChargeUsBankAccountInputInput;
	};
	'bankAccounts.refund': {
		input: BraintreeRefundUsBankAccountInputInput;
	};
	'bankAccounts.tokenize': {
		input: BraintreeTokenizeUsBankAccountInputInput;
	};
	'bankAccounts.vault': {
		input: BraintreeVaultUsBankAccountInputInput;
	};
	'bankAccounts.verify': {
		input: BraintreeVerifyUsBankAccountInputInput;
	};
	'cards.authorize': {
		input: BraintreeAuthorizeCreditCardInputInput;
	};
	'cards.charge': {
		input: BraintreeChargeCreditCardInputInput;
	};
	'cards.refund': {
		input: BraintreeRefundCreditCardInputInput;
	};
	'cards.tokenize': {
		input: BraintreeTokenizeCreditCardInputInput;
	};
	'cards.updateBillingAddress': {
		input: BraintreeUpdateCreditCardBillingAddressInputInput;
	};
	'cards.updateCardholderName': {
		input: BraintreeUpdateCreditCardCardholderNameInputInput;
	};
	'cards.updateExpirationDate': {
		input: BraintreeUpdateCreditCardExpirationDateInputInput;
	};
	'cards.vault': {
		input: BraintreeVaultCreditCardInputInput;
	};
	'cards.verify': {
		input: BraintreeVerifyCreditCardInputInput;
	};
	'clientTokens.create': {
		input?: BraintreeCreateClientTokenInputInput;
	};
	'customers.create': {
		input?: BraintreeCreateCustomerInputInput;
	};
	'customers.delete': {
		input: BraintreeDeleteCustomerInputInput;
	};
	'customers.list': {
		input: BraintreeCustomerSearchInputInput;
		first?: number;
		after?: string;
	};
	'customers.update': {
		input: BraintreeUpdateCustomerInputInput;
	};
	'disputes.accept': {
		input: BraintreeAcceptDisputeInputInput;
	};
	'disputes.addFileEvidence': {
		input: BraintreeCreateDisputeFileEvidenceInputInput;
	};
	'disputes.addTextEvidence': {
		input: BraintreeCreateDisputeTextEvidenceInputInput;
	};
	'disputes.deleteEvidence': {
		input: BraintreeDeleteDisputeEvidenceInputInput;
	};
	'disputes.finalize': {
		input: BraintreeFinalizeDisputeInputInput;
	};
	'disputes.list': {
		input: BraintreeDisputeSearchInputInput;
		first?: number;
		after?: string;
	};
	'disputes.submitFeedback': {
		input: BraintreeSubmitDisputeFeedbackInputInput;
	};
	'gateway.confirmMicroTransferAmounts': {
		input: BraintreeConfirmMicroTransferAmountsInputInput;
	};
	'gateway.createBillingAgreementJwt': {
		input: BraintreeCreateBillingAgreementJwtInputInput;
	};
	'gateway.createLocalPaymentContext': {
		input: BraintreeCreateLocalPaymentContextInputInput;
	};
	'gateway.createNonInstantLocalPaymentContext': {
		input: BraintreeCreateNonInstantLocalPaymentContextInputInput;
	};
	'gateway.createOfflineDeclinedTransaction': {
		input: BraintreeCreateOfflineDeclinedTransactionInputInput;
	};
	'gateway.createVenmoPaymentContext': {
		input: BraintreeCreateVenmoPaymentContextInputInput;
	};
	'gateway.generateEditFundingInstrumentUrl': {
		input: BraintreeGenerateEditFundingInstrumentUrlInputInput;
	};
	'gateway.getClientConfiguration': Record<string, never>;
	'gateway.getViewer': Record<string, never>;
	'gateway.partialCaptureTransaction': {
		input: BraintreePartialCaptureTransactionInputInput;
	};
	'gateway.performThreeDSecureLookup': {
		input: BraintreePerformThreeDSecureLookupInputInput;
	};
	'gateway.ping': Record<string, never>;
	'locations.create': {
		input: BraintreeCreateInStoreLocationInputInput;
	};
	'locations.delete': {
		input: BraintreeDeleteInStoreLocationInputInput;
	};
	'locations.list': {
		first?: number;
		after?: string;
	};
	'locations.search': {
		input: BraintreeInStoreLocationSearchInputInput;
		first?: number;
		after?: string;
	};
	'locations.update': {
		input: BraintreeUpdateInStoreLocationInputInput;
	};
	'nodes.get': {
		id: string;
	};
	'nodes.resolveLegacyIds': {
		input: BraintreeIdsFromLegacyIdsInputInput;
	};
	'paymentMethods.authorize': {
		input: BraintreeAuthorizePaymentMethodInputInput;
	};
	'paymentMethods.charge': {
		input: BraintreeChargePaymentMethodInputInput;
	};
	'paymentMethods.delete': {
		input: BraintreeDeletePaymentMethodFromVaultInputInput;
	};
	'paymentMethods.tokenizeCustomActionsPaymentMethod': {
		input: BraintreeTokenizeCustomActionsPaymentMethodInputInput;
	};
	'paymentMethods.tokenizeCvv': {
		input: BraintreeTokenizeCvvInputInput;
	};
	'paymentMethods.tokenizeEmvCard': {
		input: BraintreeTokenizeEmvCardInputInput;
	};
	'paymentMethods.tokenizeMagstripeCard': {
		input: BraintreeTokenizeMagstripeCardInputInput;
	};
	'paymentMethods.tokenizeNetworkToken': {
		input: BraintreeTokenizeNetworkTokenInputInput;
	};
	'paymentMethods.vault': {
		input: BraintreeVaultPaymentMethodInputInput;
	};
	'paymentMethods.verify': {
		input: BraintreeVerifyPaymentMethodInputInput;
	};
	'payments.authorizeInStoreCreditCard': {
		input: BraintreeAuthorizeInStoreCreditCardInputInput;
	};
	'payments.chargeInStoreCreditCard': {
		input: BraintreeChargeInStoreCreditCardInputInput;
	};
	'payments.list': {
		input: BraintreePaymentSearchInputInput;
		first?: number;
		after?: string;
	};
	'payments.updateCustomFields': {
		input: BraintreeUpdateCustomFieldsInputInput;
	};
	'payments.updateEmvCaptureData': {
		input: BraintreeUpdateEmvCaptureDataInputInput;
	};
	'paypalBillingAgreement.get': {
		input: BraintreePayPalBillingAgreementDetailsInputInput;
	};
	'paypalBillingAgreements.create': {
		input: BraintreeCreatePayPalBillingAgreementInputInput;
	};
	'paypalBillingAgreements.tokenize': {
		input: BraintreeTokenizePayPalBillingAgreementInputInput;
	};
	'paypalBillingAgreements.vault': {
		input: BraintreeVaultPayPalBillingAgreementInputInput;
	};
	'paypalOrder.get': {
		input: BraintreePayPalOrderDetailsInputInput;
	};
	'paypalPayments.authorize': {
		input: BraintreeAuthorizePayPalAccountInputInput;
	};
	'paypalPayments.charge': {
		input: BraintreeChargePayPalAccountInputInput;
	};
	'paypalPayments.create': {
		input: BraintreeCreatePayPalOneTimePaymentInputInput;
	};
	'paypalPayments.tokenize': {
		input: BraintreeTokenizePayPalOneTimePaymentInputInput;
	};
	'paypalPayments.update': {
		input: BraintreeUpdatePayPalOneTimePaymentInputInput;
	};
	'pingInStoreReader.list': {
		readerId: string;
	};
	'readers.list': {
		input: BraintreeInStoreReaderSearchInputInput;
		first?: number;
		after?: string;
	};
	'readers.pair': {
		input: BraintreePairInStoreReaderInputInput;
	};
	'readers.requestAmountPrompt': {
		input: BraintreeRequestAmountPromptFromInStoreReaderInputInput;
	};
	'readers.requestAuthorize': {
		input: BraintreeRequestAuthorizeFromInStoreReaderInputInput;
	};
	'readers.requestCancel': {
		input: BraintreeRequestCancelFromInStoreReaderInputInput;
	};
	'readers.requestCharge': {
		input: BraintreeRequestChargeFromInStoreReaderInputInput;
	};
	'readers.requestConfirmationPrompt': {
		input: BraintreeRequestConfirmationPromptFromInStoreReaderInputInput;
	};
	'readers.requestFirmwareUpdate': {
		input: BraintreeRequestFirmwareUpdateFromInStoreReaderInputInput;
	};
	'readers.requestItemDisplay': {
		input: BraintreeRequestItemDisplayFromInStoreReaderInputInput;
	};
	'readers.requestMultiChoiceSingleSelectPrompt': {
		input: BraintreeRequestMultiChoiceSingleSelectPromptFromInStoreReaderInputInput;
	};
	'readers.requestNonPciCardData': {
		input: BraintreeRequestNonPciCardDataFromInStoreReaderInputInput;
	};
	'readers.requestPrint': {
		input: BraintreeRequestPrintFromInStoreReaderInputInput;
	};
	'readers.requestRefund': {
		input: BraintreeRequestRefundFromInStoreReaderInputInput;
	};
	'readers.requestSignaturePrompt': {
		input: BraintreeRequestSignaturePromptFromInStoreReaderInputInput;
	};
	'readers.requestTextDisplay': {
		input: BraintreeRequestTextDisplayFromInStoreReaderInputInput;
	};
	'readers.requestTextPrompt': {
		input: BraintreeRequestTextPromptFromInStoreReaderInputInput;
	};
	'readers.requestVault': {
		input: BraintreeRequestVaultFromInStoreReaderInputInput;
	};
	'readers.update': {
		input: BraintreeUpdateInStoreReaderInputInput;
	};
	'refunds.list': {
		input: BraintreeRefundSearchInputInput;
		first?: number;
		after?: string;
	};
	'refunds.refundInStoreCreditCard': {
		input: BraintreeRefundInStoreCreditCardInputInput;
	};
	'refunds.reverse': {
		input: BraintreeReverseRefundInputInput;
	};
	'reports.getPaymentLevelFees': {
		/** Report date (UTC). */
		date: string;
		merchantAccountId?: string;
	};
	'roles.list': {
		input: BraintreeRoleSearchInputInput;
		first?: number;
		after?: string;
	};
	'sandbox.settleTransaction': {
		input: BraintreeSandboxSettleTransactionInputInput;
	};
	'subscriptionAddOnTemplates.create': {
		input: BraintreeCreateRecurringBillingSubscriptionPlanAddOnTemplateInputInput;
	};
	'subscriptionAddOnTemplates.delete': {
		input: BraintreeDeleteRecurringBillingSubscriptionPlanAddOnTemplateInputInput;
	};
	'subscriptionAddOnTemplates.update': {
		input: BraintreeUpdateRecurringBillingSubscriptionPlanAddOnTemplateInputInput;
	};
	'subscriptionDiscountTemplates.create': {
		input: BraintreeCreateRecurringBillingSubscriptionPlanDiscountTemplateInputInput;
	};
	'subscriptionDiscountTemplates.delete': {
		input: BraintreeDeleteRecurringBillingSubscriptionPlanDiscountTemplateInputInput;
	};
	'subscriptionDiscountTemplates.update': {
		input: BraintreeUpdateRecurringBillingSubscriptionPlanDiscountTemplateInputInput;
	};
	'subscriptionPlans.create': {
		input: BraintreeCreateRecurringBillingSubscriptionPlanInputInput;
	};
	'subscriptionPlans.delete': {
		input: BraintreeDeleteRecurringBillingSubscriptionPlanInputInput;
	};
	'subscriptionPlans.list': Record<string, never>;
	'subscriptionPlans.listAddOns': Record<string, never>;
	'subscriptionPlans.listDiscounts': Record<string, never>;
	'subscriptionPlans.update': {
		input: BraintreeUpdateRecurringBillingSubscriptionPlanInputInput;
	};
	'subscriptions.cancel': {
		input: BraintreeCancelRecurringBillingSubscriptionInputInput;
	};
	'subscriptions.charge': {
		input: BraintreeChargeRecurringBillingSubscriptionInputInput;
	};
	'subscriptions.create': {
		input: BraintreeCreateRecurringBillingSubscriptionInputInput;
	};
	'subscriptions.list': {
		input: BraintreeRecurringBillingSubscriptionSearchInputInput;
		first?: number;
		after?: string;
	};
	'subscriptions.update': {
		input: BraintreeUpdateRecurringBillingSubscriptionInputInput;
	};
	'transactions.capture': {
		input: BraintreeCaptureTransactionInputInput;
	};
	'transactions.createPackageTracking': {
		input: BraintreeCreateTransactionPackageTrackingInputInput;
	};
	'transactions.createRiskContext': {
		input: BraintreeCreateTransactionRiskContextInputInput;
	};
	'transactions.evaluateRisk': {
		input: BraintreeEvaluateTransactionRiskInputInput;
	};
	'transactions.list': {
		input: BraintreeTransactionSearchInputInput;
		first?: number;
		after?: string;
	};
	'transactions.quoteExchangeRate': {
		input: BraintreeGenerateExchangeRateQuoteInputInput;
	};
	'transactions.refund': {
		input: BraintreeRefundTransactionInputInput;
	};
	'transactions.reverse': {
		input: BraintreeReverseTransactionInputInput;
	};
	'transactions.reverseEmvTransaction': {
		input: BraintreeReverseEmvTransactionInputInput;
	};
	'transactions.submitFeedback': {
		input: BraintreeSubmitTransactionFeedbackInputInput;
	};
	'transactions.updateAmount': {
		input: BraintreeUpdateTransactionAmountInputInput;
	};
	'transactions.void': {
		input: BraintreeVoidTransactionInputInput;
	};
	'venmoPayments.authorize': {
		input: BraintreeAuthorizeVenmoAccountInputInput;
	};
	'venmoPayments.charge': {
		input: BraintreeChargeVenmoAccountInputInput;
	};
	'verifications.list': {
		input: BraintreeVerificationSearchInputInput;
		first?: number;
		after?: string;
	};
};

export type BraintreeOperationOutputs = {
	'accessTokens.create': BraintreeCreateUniversalAccessTokenPayload | null;
	'applePay.createWebSession': BraintreeCreateApplePayWebSessionPayload | null;
	'applePay.listDomains': BraintreeApplePayRegisteredDomainsPayload | null;
	'applePay.registerDomains': BraintreeRegisterApplePayDomainsPayload | null;
	'applePay.tokenizeCard': BraintreeTokenizeApplePayCardPayload | null;
	'applePay.unregisterDomain': BraintreeUnregisterApplePayDomainPayload | null;
	'bankAccounts.charge': BraintreeTransactionPayload | null;
	'bankAccounts.refund': BraintreeRefundUsBankAccountPayload | null;
	'bankAccounts.tokenize': BraintreeTokenizeUsBankAccountPayload | null;
	'bankAccounts.vault': BraintreeVaultPaymentMethodPayload | null;
	'bankAccounts.verify': BraintreeVerifyPaymentMethodPayload | null;
	'cards.authorize': BraintreeTransactionPayload | null;
	'cards.charge': BraintreeTransactionPayload | null;
	'cards.refund': BraintreeRefundCreditCardPayload | null;
	'cards.tokenize': BraintreeTokenizeCreditCardPayload | null;
	'cards.updateBillingAddress': BraintreeUpdateCreditCardBillingAddressPayload | null;
	'cards.updateCardholderName': BraintreeUpdateCreditCardCardholderNamePayload | null;
	'cards.updateExpirationDate': BraintreeUpdateCreditCardExpirationDatePayload | null;
	'cards.vault': BraintreeVaultPaymentMethodPayload | null;
	'cards.verify': BraintreeVerifyPaymentMethodPayload | null;
	'clientTokens.create': BraintreeCreateClientTokenPayload | null;
	'customers.create': BraintreeCreateCustomerPayload | null;
	'customers.delete': BraintreeDeleteCustomerPayload | null;
	'customers.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeCustomer> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'customers.update': BraintreeUpdateCustomerPayload | null;
	'disputes.accept': BraintreeAcceptDisputePayload | null;
	'disputes.addFileEvidence': BraintreeCreateDisputeFileEvidencePayload | null;
	'disputes.addTextEvidence': BraintreeCreateDisputeTextEvidencePayload | null;
	'disputes.deleteEvidence': BraintreeDeleteDisputeEvidencePayload | null;
	'disputes.finalize': BraintreeFinalizeDisputePayload | null;
	'disputes.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeDispute> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'disputes.submitFeedback': BraintreeSubmitFeedbackPayload | null;
	'gateway.confirmMicroTransferAmounts': BraintreeConfirmMicroTransferAmountsPayload | null;
	'gateway.createBillingAgreementJwt': BraintreeCreateBillingAgreementJwtPayload | null;
	'gateway.createLocalPaymentContext': BraintreeCreateLocalPaymentContextPayload | null;
	'gateway.createNonInstantLocalPaymentContext': BraintreeCreateNonInstantLocalPaymentContextPayload | null;
	'gateway.createOfflineDeclinedTransaction': BraintreeTransactionPayload | null;
	'gateway.createVenmoPaymentContext': BraintreeVenmoPaymentContextPayload | null;
	'gateway.generateEditFundingInstrumentUrl': BraintreeGenerateEditFundingInstrumentUrlPayload | null;
	'gateway.getClientConfiguration': BraintreeClientConfiguration | null;
	'gateway.getViewer': BraintreeViewer | null;
	'gateway.partialCaptureTransaction': BraintreePartialCaptureTransactionPayload | null;
	'gateway.performThreeDSecureLookup': BraintreePerformThreeDSecureLookupPayload | null;
	'gateway.ping': string;
	'locations.create': BraintreeCreateInStoreLocationPayload | null;
	'locations.delete': BraintreeDeleteInStoreLocationPayload | null;
	'locations.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeInStoreLocation> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'locations.search': {
		/** The nodes of this page. */
		items?: Array<BraintreeInStoreLocation> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'locations.update': BraintreeUpdateInStoreLocationPayload | null;
	'nodes.get': BraintreeNode | null;
	'nodes.resolveLegacyIds': Array<string>;
	'paymentMethods.authorize': BraintreeTransactionPayload | null;
	'paymentMethods.charge': BraintreeTransactionPayload | null;
	'paymentMethods.delete': BraintreeDeletePaymentMethodFromVaultPayload | null;
	'paymentMethods.tokenizeCustomActionsPaymentMethod': BraintreeTokenizeCustomActionsPaymentMethodPayload | null;
	'paymentMethods.tokenizeCvv': BraintreeTokenizeCvvPayload | null;
	'paymentMethods.tokenizeEmvCard': BraintreeTokenizeEmvCardPayload | null;
	'paymentMethods.tokenizeMagstripeCard': BraintreeTokenizeMagstripeCardPayload | null;
	'paymentMethods.tokenizeNetworkToken': BraintreeTokenizeNetworkTokenPayload | null;
	'paymentMethods.vault': BraintreeVaultPaymentMethodPayload | null;
	'paymentMethods.verify': BraintreeVerifyPaymentMethodPayload | null;
	'payments.authorizeInStoreCreditCard': BraintreeTransactionPayload | null;
	'payments.chargeInStoreCreditCard': BraintreeTransactionPayload | null;
	'payments.list': {
		/** The nodes of this page. */
		items?: Array<BraintreePayment> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'payments.updateCustomFields': BraintreeUpdateCustomFieldsPayload | null;
	'payments.updateEmvCaptureData': BraintreeTransactionPayload | null;
	'paypalBillingAgreement.get': BraintreePayPalBillingAgreementDetailsPayload | null;
	'paypalBillingAgreements.create': BraintreeCreatePayPalBillingAgreementPayload | null;
	'paypalBillingAgreements.tokenize': BraintreeTokenizePayPalBillingAgreementPayload | null;
	'paypalBillingAgreements.vault': BraintreeVaultPayPalBillingAgreementPayload | null;
	'paypalOrder.get': BraintreePayPalOrderDetailsPayload | null;
	'paypalPayments.authorize': BraintreePayPalTransactionPayload | null;
	'paypalPayments.charge': BraintreePayPalTransactionPayload | null;
	'paypalPayments.create': BraintreeCreatePayPalOneTimePaymentPayload | null;
	'paypalPayments.tokenize': BraintreeTokenizePayPalOneTimePaymentPayload | null;
	'paypalPayments.update': BraintreeUpdatePayPalOneTimePaymentPayload | null;
	'pingInStoreReader.list': BraintreeInStoreReader | null;
	'readers.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeInStoreReader> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'readers.pair': BraintreeInStoreReaderPayload | null;
	'readers.requestAmountPrompt': BraintreeInStoreContextPayload | null;
	'readers.requestAuthorize': BraintreeInStoreContextPayload | null;
	'readers.requestCancel': BraintreeInStoreContextPayload | null;
	'readers.requestCharge': BraintreeInStoreContextPayload | null;
	'readers.requestConfirmationPrompt': BraintreeInStoreContextPayload | null;
	'readers.requestFirmwareUpdate': BraintreeInStoreContextPayload | null;
	'readers.requestItemDisplay': BraintreeInStoreContextPayload | null;
	'readers.requestMultiChoiceSingleSelectPrompt': BraintreeInStoreContextPayload | null;
	'readers.requestNonPciCardData': BraintreeInStoreContextPayload | null;
	'readers.requestPrint': BraintreeInStoreContextPayload | null;
	'readers.requestRefund': BraintreeInStoreContextPayload | null;
	'readers.requestSignaturePrompt': BraintreeInStoreContextPayload | null;
	'readers.requestTextDisplay': BraintreeInStoreContextPayload | null;
	'readers.requestTextPrompt': BraintreeInStoreContextPayload | null;
	'readers.requestVault': BraintreeInStoreContextPayload | null;
	'readers.update': BraintreeInStoreReaderPayload | null;
	'refunds.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeRefund> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'refunds.refundInStoreCreditCard': BraintreeRefundCreditCardPayload | null;
	'refunds.reverse': BraintreeRefundTransactionPayload | null;
	'reports.getPaymentLevelFees': {
		paymentLevelFees?: BraintreePaymentLevelFeeReport | null;
	};
	'roles.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeRole> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'sandbox.settleTransaction': BraintreeTransactionPayload | null;
	'subscriptionAddOnTemplates.create': BraintreeRecurringBillingSubscriptionPlanAddOnPayload | null;
	'subscriptionAddOnTemplates.delete': BraintreeDeleteRecurringBillingSubscriptionPlanAddOnPayload | null;
	'subscriptionAddOnTemplates.update': BraintreeRecurringBillingSubscriptionPlanAddOnPayload | null;
	'subscriptionDiscountTemplates.create': BraintreeRecurringBillingSubscriptionPlanDiscountPayload | null;
	'subscriptionDiscountTemplates.delete': BraintreeDeleteRecurringBillingSubscriptionPlanDiscountPayload | null;
	'subscriptionDiscountTemplates.update': BraintreeRecurringBillingSubscriptionPlanDiscountPayload | null;
	'subscriptionPlans.create': BraintreeRecurringBillingSubscriptionPlanPayload | null;
	'subscriptionPlans.delete': BraintreeDeleteRecurringBillingSubscriptionPlanPayload | null;
	'subscriptionPlans.list': BraintreeRecurringBillingSubscriptionPlansPayload | null;
	'subscriptionPlans.listAddOns': BraintreeRecurringBillingSubscriptionPlanAddOnsPayload | null;
	'subscriptionPlans.listDiscounts': BraintreeRecurringBillingSubscriptionPlanDiscountsPayload | null;
	'subscriptionPlans.update': BraintreeRecurringBillingSubscriptionPlanPayload | null;
	'subscriptions.cancel': BraintreeRecurringBillingSubscriptionPayload | null;
	'subscriptions.charge': BraintreeTransactionPayload | null;
	'subscriptions.create': BraintreeRecurringBillingSubscriptionPayload | null;
	'subscriptions.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeRecurringBillingSubscription> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'subscriptions.update': BraintreeRecurringBillingSubscriptionPayload | null;
	'transactions.capture': BraintreeTransactionPayload | null;
	'transactions.createPackageTracking': BraintreeCreateTransactionPackageTrackingPayload | null;
	'transactions.createRiskContext': BraintreeTransactionRiskContextPayload | null;
	'transactions.evaluateRisk': BraintreeTransactionRiskEvaluatePayload | null;
	'transactions.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeTransaction> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
	'transactions.quoteExchangeRate': BraintreeExchangeRateQuotePayload | null;
	'transactions.refund': BraintreeRefundTransactionPayload | null;
	'transactions.reverse': BraintreeReverseTransactionPayload | null;
	'transactions.reverseEmvTransaction': BraintreeTransactionPayload | null;
	'transactions.submitFeedback': BraintreeSubmitFeedbackPayload | null;
	'transactions.updateAmount': BraintreeTransactionPayload | null;
	'transactions.void': BraintreeVoidTransactionPayload | null;
	'venmoPayments.authorize': BraintreeTransactionPayload | null;
	'venmoPayments.charge': BraintreeTransactionPayload | null;
	'verifications.list': {
		/** The nodes of this page. */
		items?: Array<BraintreeVerification> | null;
		pageInfo?: {
			hasNextPage?: boolean | null;
			hasPreviousPage?: boolean | null;
			/** Pass as `before` for the page before. */
			startCursor?: string | null;
			/** Pass as `after` for the next page. */
			endCursor?: string | null;
		} | null;
	};
};
