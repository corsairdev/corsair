// Generated with endpoints/operation-types.ts from Braintree's GraphQL schema:
// one entry per operation in braintree-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { braintreeSchemaEntry } from './openapi-schema';
import { createBraintreeOperation as op } from './operations';

export const braintreeEndpointsNested = {
	accessTokens: {
		create: op('accessTokens.create'),
	},
	applePay: {
		createWebSession: op('applePay.createWebSession'),
		listDomains: op('applePay.listDomains'),
		registerDomains: op('applePay.registerDomains'),
		tokenizeCard: op('applePay.tokenizeCard'),
		unregisterDomain: op('applePay.unregisterDomain'),
	},
	bankAccounts: {
		charge: op('bankAccounts.charge'),
		refund: op('bankAccounts.refund'),
		tokenize: op('bankAccounts.tokenize'),
		vault: op('bankAccounts.vault'),
		verify: op('bankAccounts.verify'),
	},
	cards: {
		authorize: op('cards.authorize'),
		charge: op('cards.charge'),
		refund: op('cards.refund'),
		tokenize: op('cards.tokenize'),
		updateBillingAddress: op('cards.updateBillingAddress'),
		updateCardholderName: op('cards.updateCardholderName'),
		updateExpirationDate: op('cards.updateExpirationDate'),
		vault: op('cards.vault'),
		verify: op('cards.verify'),
	},
	clientTokens: {
		create: op('clientTokens.create'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	disputes: {
		accept: op('disputes.accept'),
		addFileEvidence: op('disputes.addFileEvidence'),
		addTextEvidence: op('disputes.addTextEvidence'),
		deleteEvidence: op('disputes.deleteEvidence'),
		finalize: op('disputes.finalize'),
		list: op('disputes.list'),
		submitFeedback: op('disputes.submitFeedback'),
	},
	gateway: {
		confirmMicroTransferAmounts: op('gateway.confirmMicroTransferAmounts'),
		createBillingAgreementJwt: op('gateway.createBillingAgreementJwt'),
		createLocalPaymentContext: op('gateway.createLocalPaymentContext'),
		createNonInstantLocalPaymentContext: op(
			'gateway.createNonInstantLocalPaymentContext',
		),
		createOfflineDeclinedTransaction: op(
			'gateway.createOfflineDeclinedTransaction',
		),
		createVenmoPaymentContext: op('gateway.createVenmoPaymentContext'),
		generateEditFundingInstrumentUrl: op(
			'gateway.generateEditFundingInstrumentUrl',
		),
		getClientConfiguration: op('gateway.getClientConfiguration'),
		getViewer: op('gateway.getViewer'),
		partialCaptureTransaction: op('gateway.partialCaptureTransaction'),
		performThreeDSecureLookup: op('gateway.performThreeDSecureLookup'),
		ping: op('gateway.ping'),
	},
	locations: {
		create: op('locations.create'),
		delete: op('locations.delete'),
		list: op('locations.list'),
		search: op('locations.search'),
		update: op('locations.update'),
	},
	nodes: {
		get: op('nodes.get'),
		resolveLegacyIds: op('nodes.resolveLegacyIds'),
	},
	paymentMethods: {
		authorize: op('paymentMethods.authorize'),
		charge: op('paymentMethods.charge'),
		delete: op('paymentMethods.delete'),
		tokenizeCustomActionsPaymentMethod: op(
			'paymentMethods.tokenizeCustomActionsPaymentMethod',
		),
		tokenizeCvv: op('paymentMethods.tokenizeCvv'),
		tokenizeEmvCard: op('paymentMethods.tokenizeEmvCard'),
		tokenizeMagstripeCard: op('paymentMethods.tokenizeMagstripeCard'),
		tokenizeNetworkToken: op('paymentMethods.tokenizeNetworkToken'),
		vault: op('paymentMethods.vault'),
		verify: op('paymentMethods.verify'),
	},
	payments: {
		authorizeInStoreCreditCard: op('payments.authorizeInStoreCreditCard'),
		chargeInStoreCreditCard: op('payments.chargeInStoreCreditCard'),
		list: op('payments.list'),
		updateCustomFields: op('payments.updateCustomFields'),
		updateEmvCaptureData: op('payments.updateEmvCaptureData'),
	},
	paypalBillingAgreement: {
		get: op('paypalBillingAgreement.get'),
	},
	paypalBillingAgreements: {
		create: op('paypalBillingAgreements.create'),
		tokenize: op('paypalBillingAgreements.tokenize'),
		vault: op('paypalBillingAgreements.vault'),
	},
	paypalOrder: {
		get: op('paypalOrder.get'),
	},
	paypalPayments: {
		authorize: op('paypalPayments.authorize'),
		charge: op('paypalPayments.charge'),
		create: op('paypalPayments.create'),
		tokenize: op('paypalPayments.tokenize'),
		update: op('paypalPayments.update'),
	},
	pingInStoreReader: {
		list: op('pingInStoreReader.list'),
	},
	readers: {
		list: op('readers.list'),
		pair: op('readers.pair'),
		requestAmountPrompt: op('readers.requestAmountPrompt'),
		requestAuthorize: op('readers.requestAuthorize'),
		requestCancel: op('readers.requestCancel'),
		requestCharge: op('readers.requestCharge'),
		requestConfirmationPrompt: op('readers.requestConfirmationPrompt'),
		requestFirmwareUpdate: op('readers.requestFirmwareUpdate'),
		requestItemDisplay: op('readers.requestItemDisplay'),
		requestMultiChoiceSingleSelectPrompt: op(
			'readers.requestMultiChoiceSingleSelectPrompt',
		),
		requestNonPciCardData: op('readers.requestNonPciCardData'),
		requestPrint: op('readers.requestPrint'),
		requestRefund: op('readers.requestRefund'),
		requestSignaturePrompt: op('readers.requestSignaturePrompt'),
		requestTextDisplay: op('readers.requestTextDisplay'),
		requestTextPrompt: op('readers.requestTextPrompt'),
		requestVault: op('readers.requestVault'),
		update: op('readers.update'),
	},
	refunds: {
		list: op('refunds.list'),
		refundInStoreCreditCard: op('refunds.refundInStoreCreditCard'),
		reverse: op('refunds.reverse'),
	},
	reports: {
		getPaymentLevelFees: op('reports.getPaymentLevelFees'),
	},
	roles: {
		list: op('roles.list'),
	},
	sandbox: {
		settleTransaction: op('sandbox.settleTransaction'),
	},
	subscriptionAddOnTemplates: {
		create: op('subscriptionAddOnTemplates.create'),
		delete: op('subscriptionAddOnTemplates.delete'),
		update: op('subscriptionAddOnTemplates.update'),
	},
	subscriptionDiscountTemplates: {
		create: op('subscriptionDiscountTemplates.create'),
		delete: op('subscriptionDiscountTemplates.delete'),
		update: op('subscriptionDiscountTemplates.update'),
	},
	subscriptionPlans: {
		create: op('subscriptionPlans.create'),
		delete: op('subscriptionPlans.delete'),
		list: op('subscriptionPlans.list'),
		listAddOns: op('subscriptionPlans.listAddOns'),
		listDiscounts: op('subscriptionPlans.listDiscounts'),
		update: op('subscriptionPlans.update'),
	},
	subscriptions: {
		cancel: op('subscriptions.cancel'),
		charge: op('subscriptions.charge'),
		create: op('subscriptions.create'),
		list: op('subscriptions.list'),
		update: op('subscriptions.update'),
	},
	transactions: {
		capture: op('transactions.capture'),
		createPackageTracking: op('transactions.createPackageTracking'),
		createRiskContext: op('transactions.createRiskContext'),
		evaluateRisk: op('transactions.evaluateRisk'),
		list: op('transactions.list'),
		quoteExchangeRate: op('transactions.quoteExchangeRate'),
		refund: op('transactions.refund'),
		reverse: op('transactions.reverse'),
		reverseEmvTransaction: op('transactions.reverseEmvTransaction'),
		submitFeedback: op('transactions.submitFeedback'),
		updateAmount: op('transactions.updateAmount'),
		void: op('transactions.void'),
	},
	venmoPayments: {
		authorize: op('venmoPayments.authorize'),
		charge: op('venmoPayments.charge'),
	},
	verifications: {
		list: op('verifications.list'),
	},
} as const;

export const braintreeEndpointSchemas = {
	'accessTokens.create': braintreeSchemaEntry('accessTokens.create'),
	'applePay.createWebSession': braintreeSchemaEntry(
		'applePay.createWebSession',
	),
	'applePay.listDomains': braintreeSchemaEntry('applePay.listDomains'),
	'applePay.registerDomains': braintreeSchemaEntry('applePay.registerDomains'),
	'applePay.tokenizeCard': braintreeSchemaEntry('applePay.tokenizeCard'),
	'applePay.unregisterDomain': braintreeSchemaEntry(
		'applePay.unregisterDomain',
	),
	'bankAccounts.charge': braintreeSchemaEntry('bankAccounts.charge'),
	'bankAccounts.refund': braintreeSchemaEntry('bankAccounts.refund'),
	'bankAccounts.tokenize': braintreeSchemaEntry('bankAccounts.tokenize'),
	'bankAccounts.vault': braintreeSchemaEntry('bankAccounts.vault'),
	'bankAccounts.verify': braintreeSchemaEntry('bankAccounts.verify'),
	'cards.authorize': braintreeSchemaEntry('cards.authorize'),
	'cards.charge': braintreeSchemaEntry('cards.charge'),
	'cards.refund': braintreeSchemaEntry('cards.refund'),
	'cards.tokenize': braintreeSchemaEntry('cards.tokenize'),
	'cards.updateBillingAddress': braintreeSchemaEntry(
		'cards.updateBillingAddress',
	),
	'cards.updateCardholderName': braintreeSchemaEntry(
		'cards.updateCardholderName',
	),
	'cards.updateExpirationDate': braintreeSchemaEntry(
		'cards.updateExpirationDate',
	),
	'cards.vault': braintreeSchemaEntry('cards.vault'),
	'cards.verify': braintreeSchemaEntry('cards.verify'),
	'clientTokens.create': braintreeSchemaEntry('clientTokens.create'),
	'customers.create': braintreeSchemaEntry('customers.create'),
	'customers.delete': braintreeSchemaEntry('customers.delete'),
	'customers.list': braintreeSchemaEntry('customers.list'),
	'customers.update': braintreeSchemaEntry('customers.update'),
	'disputes.accept': braintreeSchemaEntry('disputes.accept'),
	'disputes.addFileEvidence': braintreeSchemaEntry('disputes.addFileEvidence'),
	'disputes.addTextEvidence': braintreeSchemaEntry('disputes.addTextEvidence'),
	'disputes.deleteEvidence': braintreeSchemaEntry('disputes.deleteEvidence'),
	'disputes.finalize': braintreeSchemaEntry('disputes.finalize'),
	'disputes.list': braintreeSchemaEntry('disputes.list'),
	'disputes.submitFeedback': braintreeSchemaEntry('disputes.submitFeedback'),
	'gateway.confirmMicroTransferAmounts': braintreeSchemaEntry(
		'gateway.confirmMicroTransferAmounts',
	),
	'gateway.createBillingAgreementJwt': braintreeSchemaEntry(
		'gateway.createBillingAgreementJwt',
	),
	'gateway.createLocalPaymentContext': braintreeSchemaEntry(
		'gateway.createLocalPaymentContext',
	),
	'gateway.createNonInstantLocalPaymentContext': braintreeSchemaEntry(
		'gateway.createNonInstantLocalPaymentContext',
	),
	'gateway.createOfflineDeclinedTransaction': braintreeSchemaEntry(
		'gateway.createOfflineDeclinedTransaction',
	),
	'gateway.createVenmoPaymentContext': braintreeSchemaEntry(
		'gateway.createVenmoPaymentContext',
	),
	'gateway.generateEditFundingInstrumentUrl': braintreeSchemaEntry(
		'gateway.generateEditFundingInstrumentUrl',
	),
	'gateway.getClientConfiguration': braintreeSchemaEntry(
		'gateway.getClientConfiguration',
	),
	'gateway.getViewer': braintreeSchemaEntry('gateway.getViewer'),
	'gateway.partialCaptureTransaction': braintreeSchemaEntry(
		'gateway.partialCaptureTransaction',
	),
	'gateway.performThreeDSecureLookup': braintreeSchemaEntry(
		'gateway.performThreeDSecureLookup',
	),
	'gateway.ping': braintreeSchemaEntry('gateway.ping'),
	'locations.create': braintreeSchemaEntry('locations.create'),
	'locations.delete': braintreeSchemaEntry('locations.delete'),
	'locations.list': braintreeSchemaEntry('locations.list'),
	'locations.search': braintreeSchemaEntry('locations.search'),
	'locations.update': braintreeSchemaEntry('locations.update'),
	'nodes.get': braintreeSchemaEntry('nodes.get'),
	'nodes.resolveLegacyIds': braintreeSchemaEntry('nodes.resolveLegacyIds'),
	'paymentMethods.authorize': braintreeSchemaEntry('paymentMethods.authorize'),
	'paymentMethods.charge': braintreeSchemaEntry('paymentMethods.charge'),
	'paymentMethods.delete': braintreeSchemaEntry('paymentMethods.delete'),
	'paymentMethods.tokenizeCustomActionsPaymentMethod': braintreeSchemaEntry(
		'paymentMethods.tokenizeCustomActionsPaymentMethod',
	),
	'paymentMethods.tokenizeCvv': braintreeSchemaEntry(
		'paymentMethods.tokenizeCvv',
	),
	'paymentMethods.tokenizeEmvCard': braintreeSchemaEntry(
		'paymentMethods.tokenizeEmvCard',
	),
	'paymentMethods.tokenizeMagstripeCard': braintreeSchemaEntry(
		'paymentMethods.tokenizeMagstripeCard',
	),
	'paymentMethods.tokenizeNetworkToken': braintreeSchemaEntry(
		'paymentMethods.tokenizeNetworkToken',
	),
	'paymentMethods.vault': braintreeSchemaEntry('paymentMethods.vault'),
	'paymentMethods.verify': braintreeSchemaEntry('paymentMethods.verify'),
	'payments.authorizeInStoreCreditCard': braintreeSchemaEntry(
		'payments.authorizeInStoreCreditCard',
	),
	'payments.chargeInStoreCreditCard': braintreeSchemaEntry(
		'payments.chargeInStoreCreditCard',
	),
	'payments.list': braintreeSchemaEntry('payments.list'),
	'payments.updateCustomFields': braintreeSchemaEntry(
		'payments.updateCustomFields',
	),
	'payments.updateEmvCaptureData': braintreeSchemaEntry(
		'payments.updateEmvCaptureData',
	),
	'paypalBillingAgreement.get': braintreeSchemaEntry(
		'paypalBillingAgreement.get',
	),
	'paypalBillingAgreements.create': braintreeSchemaEntry(
		'paypalBillingAgreements.create',
	),
	'paypalBillingAgreements.tokenize': braintreeSchemaEntry(
		'paypalBillingAgreements.tokenize',
	),
	'paypalBillingAgreements.vault': braintreeSchemaEntry(
		'paypalBillingAgreements.vault',
	),
	'paypalOrder.get': braintreeSchemaEntry('paypalOrder.get'),
	'paypalPayments.authorize': braintreeSchemaEntry('paypalPayments.authorize'),
	'paypalPayments.charge': braintreeSchemaEntry('paypalPayments.charge'),
	'paypalPayments.create': braintreeSchemaEntry('paypalPayments.create'),
	'paypalPayments.tokenize': braintreeSchemaEntry('paypalPayments.tokenize'),
	'paypalPayments.update': braintreeSchemaEntry('paypalPayments.update'),
	'pingInStoreReader.list': braintreeSchemaEntry('pingInStoreReader.list'),
	'readers.list': braintreeSchemaEntry('readers.list'),
	'readers.pair': braintreeSchemaEntry('readers.pair'),
	'readers.requestAmountPrompt': braintreeSchemaEntry(
		'readers.requestAmountPrompt',
	),
	'readers.requestAuthorize': braintreeSchemaEntry('readers.requestAuthorize'),
	'readers.requestCancel': braintreeSchemaEntry('readers.requestCancel'),
	'readers.requestCharge': braintreeSchemaEntry('readers.requestCharge'),
	'readers.requestConfirmationPrompt': braintreeSchemaEntry(
		'readers.requestConfirmationPrompt',
	),
	'readers.requestFirmwareUpdate': braintreeSchemaEntry(
		'readers.requestFirmwareUpdate',
	),
	'readers.requestItemDisplay': braintreeSchemaEntry(
		'readers.requestItemDisplay',
	),
	'readers.requestMultiChoiceSingleSelectPrompt': braintreeSchemaEntry(
		'readers.requestMultiChoiceSingleSelectPrompt',
	),
	'readers.requestNonPciCardData': braintreeSchemaEntry(
		'readers.requestNonPciCardData',
	),
	'readers.requestPrint': braintreeSchemaEntry('readers.requestPrint'),
	'readers.requestRefund': braintreeSchemaEntry('readers.requestRefund'),
	'readers.requestSignaturePrompt': braintreeSchemaEntry(
		'readers.requestSignaturePrompt',
	),
	'readers.requestTextDisplay': braintreeSchemaEntry(
		'readers.requestTextDisplay',
	),
	'readers.requestTextPrompt': braintreeSchemaEntry(
		'readers.requestTextPrompt',
	),
	'readers.requestVault': braintreeSchemaEntry('readers.requestVault'),
	'readers.update': braintreeSchemaEntry('readers.update'),
	'refunds.list': braintreeSchemaEntry('refunds.list'),
	'refunds.refundInStoreCreditCard': braintreeSchemaEntry(
		'refunds.refundInStoreCreditCard',
	),
	'refunds.reverse': braintreeSchemaEntry('refunds.reverse'),
	'reports.getPaymentLevelFees': braintreeSchemaEntry(
		'reports.getPaymentLevelFees',
	),
	'roles.list': braintreeSchemaEntry('roles.list'),
	'sandbox.settleTransaction': braintreeSchemaEntry(
		'sandbox.settleTransaction',
	),
	'subscriptionAddOnTemplates.create': braintreeSchemaEntry(
		'subscriptionAddOnTemplates.create',
	),
	'subscriptionAddOnTemplates.delete': braintreeSchemaEntry(
		'subscriptionAddOnTemplates.delete',
	),
	'subscriptionAddOnTemplates.update': braintreeSchemaEntry(
		'subscriptionAddOnTemplates.update',
	),
	'subscriptionDiscountTemplates.create': braintreeSchemaEntry(
		'subscriptionDiscountTemplates.create',
	),
	'subscriptionDiscountTemplates.delete': braintreeSchemaEntry(
		'subscriptionDiscountTemplates.delete',
	),
	'subscriptionDiscountTemplates.update': braintreeSchemaEntry(
		'subscriptionDiscountTemplates.update',
	),
	'subscriptionPlans.create': braintreeSchemaEntry('subscriptionPlans.create'),
	'subscriptionPlans.delete': braintreeSchemaEntry('subscriptionPlans.delete'),
	'subscriptionPlans.list': braintreeSchemaEntry('subscriptionPlans.list'),
	'subscriptionPlans.listAddOns': braintreeSchemaEntry(
		'subscriptionPlans.listAddOns',
	),
	'subscriptionPlans.listDiscounts': braintreeSchemaEntry(
		'subscriptionPlans.listDiscounts',
	),
	'subscriptionPlans.update': braintreeSchemaEntry('subscriptionPlans.update'),
	'subscriptions.cancel': braintreeSchemaEntry('subscriptions.cancel'),
	'subscriptions.charge': braintreeSchemaEntry('subscriptions.charge'),
	'subscriptions.create': braintreeSchemaEntry('subscriptions.create'),
	'subscriptions.list': braintreeSchemaEntry('subscriptions.list'),
	'subscriptions.update': braintreeSchemaEntry('subscriptions.update'),
	'transactions.capture': braintreeSchemaEntry('transactions.capture'),
	'transactions.createPackageTracking': braintreeSchemaEntry(
		'transactions.createPackageTracking',
	),
	'transactions.createRiskContext': braintreeSchemaEntry(
		'transactions.createRiskContext',
	),
	'transactions.evaluateRisk': braintreeSchemaEntry(
		'transactions.evaluateRisk',
	),
	'transactions.list': braintreeSchemaEntry('transactions.list'),
	'transactions.quoteExchangeRate': braintreeSchemaEntry(
		'transactions.quoteExchangeRate',
	),
	'transactions.refund': braintreeSchemaEntry('transactions.refund'),
	'transactions.reverse': braintreeSchemaEntry('transactions.reverse'),
	'transactions.reverseEmvTransaction': braintreeSchemaEntry(
		'transactions.reverseEmvTransaction',
	),
	'transactions.submitFeedback': braintreeSchemaEntry(
		'transactions.submitFeedback',
	),
	'transactions.updateAmount': braintreeSchemaEntry(
		'transactions.updateAmount',
	),
	'transactions.void': braintreeSchemaEntry('transactions.void'),
	'venmoPayments.authorize': braintreeSchemaEntry('venmoPayments.authorize'),
	'venmoPayments.charge': braintreeSchemaEntry('venmoPayments.charge'),
	'verifications.list': braintreeSchemaEntry('verifications.list'),
} satisfies RequiredPluginEndpointSchemas<typeof braintreeEndpointsNested>;

export const braintreeEndpointMeta = {
	'accessTokens.create': {
		riskLevel: 'destructive',
		description:
			'Create a PayPal access token that can be used to make additional API calls or initialize a client.',
	},
	'applePay.createWebSession': {
		riskLevel: 'destructive',
		description: 'Creates an Apple Pay web session for domain validation.',
	},
	'applePay.listDomains': {
		riskLevel: 'read',
		description:
			'Retrieves a list of domains registered with Apple for Apple Pay.',
	},
	'applePay.registerDomains': {
		riskLevel: 'destructive',
		description: 'Registers one or more domains for Apple Pay.',
	},
	'applePay.tokenizeCard': {
		riskLevel: 'destructive',
		description:
			'Tokenize Apple Pay card fields and return a payload that includes a single-use payment method.',
	},
	'applePay.unregisterDomain': {
		riskLevel: 'destructive',
		description: 'Unregisters a domain from Apple Pay.',
	},
	'bankAccounts.charge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge a US bank account and return a payload that includes details of the resulting transaction. See https://developers.braintreepayments.com/guides/ach/configuration for information on eligibility and setup.',
	},
	'bankAccounts.refund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a detached refund (unassociated with any previous Braintree payment) to a US Bank Account and return a payload that includes details of the refund. We have previously referred to this as issuing a "detached credit," and it is disallowed by default. See the [documentation](https://articles.braintreepayments.com/control-panel/transactions/refunds-voids-credits#detached-credits) for more information regarding eligibility and configuration.',
	},
	'bankAccounts.tokenize': {
		riskLevel: 'destructive',
		description:
			'Tokenize US bank account fields and return a payload that includes a single-use payment method.',
	},
	'bankAccounts.vault': {
		riskLevel: 'destructive',
		description:
			'Vault payment information from a single-use US bank account payment method and return a payload that includes a new multi-use payment method.',
	},
	'bankAccounts.verify': {
		riskLevel: 'destructive',
		description:
			'Run a verification on a multi-use US bank account payment method. When using an OAuth Access Token to call this mutation, it must include the MULTI_USE_PAYMENT_METHOD_UPDATE scope.',
	},
	'cards.authorize': {
		riskLevel: 'destructive',
		description:
			'Authorize a credit card of any origin and return a payload that includes details of the resulting transaction.',
	},
	'cards.charge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge a credit card of any origin and return a payload that includes details of the resulting transaction.',
	},
	'cards.refund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a detached refund (unassociated with any previous Braintree payment) to a credit card and return a payload that includes details of the refund. We have previously referred to this as issuing a "detached credit," and it is disallowed by default. See the [documentation](https://articles.braintreepayments.com/control-panel/transactions/refunds-voids-credits#detached-credits) for more information regarding eligibility and configuration.',
	},
	'cards.tokenize': {
		riskLevel: 'destructive',
		description:
			'Tokenize credit card fields and return a payload that includes a single-use payment method.',
	},
	'cards.updateBillingAddress': {
		riskLevel: 'destructive',
		description:
			'Set a new billing address for a multi-use credit card payment method. By default, this mutation will also verify the card with the new billing address before updating.',
	},
	'cards.updateCardholderName': {
		riskLevel: 'destructive',
		description:
			'Set a new cardholder name for a multi-use credit card payment method. By default, this mutation will also verify the card with the new cardholder name before updating.',
	},
	'cards.updateExpirationDate': {
		riskLevel: 'destructive',
		description:
			'Set a new expiration date for a multi-use credit card payment method. By default, this mutation will also verify the card with the new expiration date before updating.',
	},
	'cards.vault': {
		riskLevel: 'destructive',
		description:
			'Vault payment information from a single-use credit card and return a payload that includes a new multi-use payment method. By default, this mutation will also verify the card before vaulting.',
	},
	'cards.verify': {
		riskLevel: 'destructive',
		description:
			'Run a verification on a credit card payment method. When using an OAuth Access Token to call this mutation, it must include the MULTI_USE_PAYMENT_METHOD_UPDATE scope for a multi-use payment method or the STANDALONE_VERIFICATIONS scope for a single-use payment method.',
	},
	'clientTokens.create': {
		riskLevel: 'destructive',
		description:
			'Create a client token that can be used to initialize a client in order to tokenize payment information.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create a customer for storing individual customer information and/or grouping transactions and multi-use payment methods.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a customer, breaking association between any of the customer's transactions. Will not delete if the customer has existing payment methods.",
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'A paginated list of customers that match the CustomerSearchInput.',
	},
	'customers.update': {
		riskLevel: 'write',
		description: "Update a customer's information.",
	},
	'disputes.accept': {
		riskLevel: 'destructive',
		description:
			'Accepts a dispute and returns a payload that includes the dispute that was accepted. Only disputes with a status of OPEN can be accepted.',
	},
	'disputes.addFileEvidence': {
		riskLevel: 'destructive',
		description:
			"Uploads an evidence file and associates it with a dispute. **Note:**: file upload requires a special request format. See the ['Uploading Files' integration guide](https://graphql.braintreepayments.com/integration_guides/uploading_files) for instructions on how to perform this mutation.",
	},
	'disputes.addTextEvidence': {
		riskLevel: 'destructive',
		description:
			'Creates text evidence to a dispute and returns a payload that includes the evidence that was created. Only disputes with a status of OPEN can have text evidence created for them.',
	},
	'disputes.deleteEvidence': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes evidence from a dispute.',
	},
	'disputes.finalize': {
		riskLevel: 'destructive',
		description:
			'Finalizes a dispute and returns a payload that includes the dispute that was finalized. Only disputes with a status of OPEN can be finalized.',
	},
	'disputes.list': {
		riskLevel: 'read',
		description:
			'A paginated list of disputes that match the DisputeSearchInput.',
	},
	'disputes.submitFeedback': {
		riskLevel: 'destructive',
		description: 'Submit feedback of a dispute.',
	},
	'gateway.confirmMicroTransferAmounts': {
		riskLevel: 'destructive',
		description:
			'Confirm micro-transfer amounts initiated by vaultUsBankAccount or verifyUsBankAccount, completing the verification process for a US Bank Account via micro-transfer.',
	},
	'gateway.createBillingAgreementJwt': {
		riskLevel: 'destructive',
		description:
			'Exchanges a Payment Method JWT for a Billing Agreement JWT for the View/Edit Funding Instrument workflow.',
	},
	'gateway.createLocalPaymentContext': {
		riskLevel: 'destructive',
		description:
			'Creates a local payment context. Your account must be enabled to use this feature.',
	},
	'gateway.createNonInstantLocalPaymentContext': {
		riskLevel: 'destructive',
		description:
			'Creates a non-instant local payment context. Your account must be enabled to use this feature.',
	},
	'gateway.createOfflineDeclinedTransaction': {
		riskLevel: 'destructive',
		description:
			'Create an EMV chip declined transaction and return a payload that includes details of the created transaction.',
	},
	'gateway.createVenmoPaymentContext': {
		riskLevel: 'destructive',
		description: 'Create a Venmo payment context.',
	},
	'gateway.generateEditFundingInstrumentUrl': {
		riskLevel: 'destructive',
		description: 'Generates an edit funding instrument URL.',
	},
	'gateway.getClientConfiguration': {
		riskLevel: 'read',
		description:
			'The client-side environment and payment method configuration.',
	},
	'gateway.getViewer': {
		riskLevel: 'read',
		description: 'The currently authenticated viewer.',
	},
	'gateway.partialCaptureTransaction': {
		riskLevel: 'destructive',
		description:
			'Partially capture funds from a transaction that was successfully authorized and return a payload that includes a new transaction with information about the capture. This is available for [Venmo](https://developers.braintreepayments.com/guides/venmo/submit-for-partial-settlement) and [PayPal](https://articles.braintreepayments.com/guides/payment-methods/paypal/processing#multiple-partial-settlements) transactions.',
	},
	'gateway.performThreeDSecureLookup': {
		riskLevel: 'destructive',
		description:
			'Attempt to perform 3D Secure Authentication on credit card payment method. This may consume the payment method and return a new single-use payment method.',
	},
	'gateway.ping': {
		riskLevel: 'read',
		description: "Returns the literal string 'pong'.",
	},
	'locations.create': {
		riskLevel: 'write',
		description: 'Creates a new In-Store Location to associate Readers.',
	},
	'locations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an In-Store Location.',
	},
	'locations.list': {
		riskLevel: 'read',
		description: 'Retrieve a paginated list of all in-store locations.',
	},
	'locations.search': {
		riskLevel: 'read',
		description:
			'A paginated list of in-store locations that match the InStoreLocationSearchInput.',
	},
	'locations.update': {
		riskLevel: 'write',
		description: 'Updates an In-Store Location.',
	},
	'nodes.get': {
		riskLevel: 'read',
		description:
			'Fetch any object that extends the Node interface using its ID.',
	},
	'nodes.resolveLegacyIds': {
		riskLevel: 'read',
		description:
			'Get GraphQL IDs from a list of legacy IDs and their types. Does not verify existence except for payment methods; if a payment method cannot be resolved, `null` is returned at that position in the list. Already-global IDs are returned as-is. Min: 1 Max: 50 IDs. When calling this query with an OAuth access token, include a find scope (an `OAuthScope` ending in `_FIND`). Converting `PAYMENT_METHOD` IDs requires `MULTI_USE_PAYMENT_METHOD_FIND`; use this scope if your integration supports every `LegacyIdType`.',
	},
	'paymentMethods.authorize': {
		riskLevel: 'destructive',
		description:
			'Authorize an eligible payment method and return a payload that includes details of the resulting transaction.',
	},
	'paymentMethods.charge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge any payment method and return a payload that includes details of the resulting transaction. When using an OAuth Access Token to call this mutation, it must include the TRANSACTION_SALE and TRANSACTION_MANAGE_SETTLEMENT scopes.',
	},
	'paymentMethods.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a multi-use payment method from the vault.',
	},
	'paymentMethods.tokenizeCustomActionsPaymentMethod': {
		riskLevel: 'destructive',
		description:
			'Tokenize Custom Actions fields and return a payload that includes a single-use payment method.',
	},
	'paymentMethods.tokenizeCvv': {
		riskLevel: 'destructive',
		description:
			"Tokenize a credit card's CVV and return a payload that includes a single-use payment method.",
	},
	'paymentMethods.tokenizeEmvCard': {
		riskLevel: 'destructive',
		description:
			'Tokenize EMV credit card fields and return a payload that includes a single-use payment method.',
	},
	'paymentMethods.tokenizeMagstripeCard': {
		riskLevel: 'destructive',
		description:
			'Tokenize magstripe credit card fields and return a payload that includes a single-use payment method.',
	},
	'paymentMethods.tokenizeNetworkToken': {
		riskLevel: 'destructive',
		description:
			'Tokenize a network tokenized payment instrument and return a payload that includes a single-use payment method.',
	},
	'paymentMethods.vault': {
		riskLevel: 'destructive',
		description:
			'Vault payment information from a single-use payment method and return a payload that includes a new multi-use payment method. When vaulting a credit card, by default, this mutation will also verify that card before vaulting. When using an OAuth Access Token to call this mutation, it must include the CUSTOMER_CREATE and MULTI_USE_PAYMENT_METHOD_CREATE scopes.',
	},
	'paymentMethods.verify': {
		riskLevel: 'destructive',
		description:
			'Run a verification on a multi-use payment method. When using an OAuth Access Token to call this mutation, it must include the MULTI_USE_PAYMENT_METHOD_UPDATE scope.',
	},
	'payments.authorizeInStoreCreditCard': {
		riskLevel: 'destructive',
		description:
			'Authorize an in-store credit card and return a payload that includes details of the resulting transaction.',
	},
	'payments.chargeInStoreCreditCard': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge an in-store credit card and return a payload that includes details of the resulting transaction.',
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			'A paginated list of all types of Payment that match the PaymentSearchInput.',
	},
	'payments.updateCustomFields': {
		riskLevel: 'destructive',
		description:
			'Update custom fields on a transaction or refund. Custom fields are [defined in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#store-and-pass-back-fields).',
	},
	'payments.updateEmvCaptureData': {
		riskLevel: 'destructive',
		description:
			'Updates EMV data necessary to capture an EMV contact transaction.',
	},
	'paypalBillingAgreement.get': {
		riskLevel: 'read',
		description: 'Returns the details of the billing agreement.',
	},
	'paypalBillingAgreements.create': {
		riskLevel: 'destructive',
		description:
			'Set up a PayPal Billing Agreement Token for approval by a PayPal user.',
	},
	'paypalBillingAgreements.tokenize': {
		riskLevel: 'destructive',
		description:
			'Tokenize PayPal account and return a payload that includes a single-use payment method.',
	},
	'paypalBillingAgreements.vault': {
		riskLevel: 'destructive',
		description:
			'Vault an existing PayPal Billing Agreement that was not created through Braintree. Only use this mutation if you need to import PayPal Billing Agreements from an existing PayPal integration into your Braintree account.',
	},
	'paypalOrder.get': {
		riskLevel: 'read',
		description: 'Returns the details of the PayPal order.',
	},
	'paypalPayments.authorize': {
		riskLevel: 'destructive',
		description:
			'Authorize an eligible PayPal account and return a payload that includes details of the resulting transaction.',
	},
	'paypalPayments.charge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge a PayPal account and return a payload that includes details of the resulting transaction.',
	},
	'paypalPayments.create': {
		riskLevel: 'destructive',
		description:
			'Set up a PayPal One-Time Payment for approval by a PayPal user. See [documentation](https://developer.paypal.com/braintree/docs/guides/paypal/checkout-with-paypal) for more information. Your account must be enabled for this feature.',
	},
	'paypalPayments.tokenize': {
		riskLevel: 'destructive',
		description:
			'Tokenize PayPal One-Time Payment and return a payload that includes a single-use payment method.',
	},
	'paypalPayments.update': {
		riskLevel: 'destructive',
		description:
			'Update a PayPal one-time payment with revised amount, line items, and shipping details.',
	},
	'pingInStoreReader.list': {
		riskLevel: 'read',
		description:
			'Triggers a beep on a connected Reader and returns the Reader information or an error if unable to ping the device.',
	},
	'readers.list': {
		riskLevel: 'read',
		description:
			'A paginated list of in-store readers that match the InStoreReaderSearchInput.',
	},
	'readers.pair': {
		riskLevel: 'destructive',
		description: 'Pairs a Reader to an account and In-Store Location.',
	},
	'readers.requestAmountPrompt': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to display an amount prompt. Only supported on payment application versions >= 5.2.0.',
	},
	'readers.requestAuthorize': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to begin the authorize flow. Only supported on payment application versions >= 5.1.0.',
	},
	'readers.requestCancel': {
		riskLevel: 'destructive',
		description: 'Request an in-store reader to cancel the charge flow.',
	},
	'readers.requestCharge': {
		riskLevel: 'destructive',
		description: 'Request an in-store reader to begin the charge flow.',
	},
	'readers.requestConfirmationPrompt': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to display a confirmation prompt. Only supported on payment application versions >= 3.3.0.',
	},
	'readers.requestFirmwareUpdate': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to update to the latest version of software.',
	},
	'readers.requestItemDisplay': {
		riskLevel: 'destructive',
		description: 'Request an in-store reader to display line items.',
	},
	'readers.requestMultiChoiceSingleSelectPrompt': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to display a multi-choice single-select prompt. Only supported on payment application versions >= 5.4.0.',
	},
	'readers.requestNonPciCardData': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to collect non [PCI-scoped](https://www.braintreepayments.com/blog/understanding-pci-dss-compliance) card data. Only supported on payment application versions >= 5.2.0.',
	},
	'readers.requestPrint': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to print content. Only supported on the Verifone V400m device using payment application version >= 5.5.0.',
	},
	'readers.requestRefund': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to start an unreferenced refund flow.',
	},
	'readers.requestSignaturePrompt': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to display a signature prompt. Only supported on payment application versions >= 3.3.0.',
	},
	'readers.requestTextDisplay': {
		riskLevel: 'destructive',
		description: 'Request an in-store reader to display text.',
	},
	'readers.requestTextPrompt': {
		riskLevel: 'destructive',
		description:
			'Request an in-store reader to display a text prompt. Only supported on payment application versions >= 5.2.0.',
	},
	'readers.requestVault': {
		riskLevel: 'destructive',
		description: 'Request an in-store reader to vault a payment method.',
	},
	'readers.update': {
		riskLevel: 'destructive',
		description: 'Updates an In-Store Reader.',
	},
	'refunds.list': {
		riskLevel: 'read',
		description:
			'A paginated list of refunds that match the RefundSearchInput.',
	},
	'refunds.refundInStoreCreditCard': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a detached refund (unassociated with any previous Braintree payment) to an in-store credit card and return a payload that includes details of the refund.',
	},
	'refunds.reverse': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reverse a refund and return a payload that includes voided refund.',
	},
	'reports.getPaymentLevelFees': {
		riskLevel: 'read',
		description:
			'A collection of the available reports. Each field on the `Report` type is a different report that can be queried with its own input parameters.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'A paginated list of roles that match the RoleSearchInput.',
	},
	'sandbox.settleTransaction': {
		riskLevel: 'destructive',
		description:
			'Force a transaction to settle in the sandbox environment. Generates an error elsewhere.',
	},
	'subscriptionAddOnTemplates.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new recurring billing subscription plan add-on template.',
	},
	'subscriptionAddOnTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an existing recurring billing subscription plan add-on template.',
	},
	'subscriptionAddOnTemplates.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing recurring billing subscription plan add-on template.',
	},
	'subscriptionDiscountTemplates.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new recurring billing subscription plan discount template.',
	},
	'subscriptionDiscountTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an existing recurring billing subscription plan discount template.',
	},
	'subscriptionDiscountTemplates.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing recurring billing subscription plan discount template.',
	},
	'subscriptionPlans.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new recurring billing subscription plan template that subscriptions can be based upon.',
	},
	'subscriptionPlans.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a recurring billing subscription plan permanently. After deletion, querying the plan by Node ID will return a NOT_FOUND error. Note: This mutation is different from canceling a subscription: - DELETE plan: Removes the plan definition entirely (requires no active, past due, or pending subscriptions) - CANCEL subscription: Sets individual subscription to CANCELED status (can be reactivated).',
	},
	'subscriptionPlans.list': {
		riskLevel: 'read',
		description: 'Retrieve all recurring billing subscription plans.',
	},
	'subscriptionPlans.listAddOns': {
		riskLevel: 'read',
		description: 'Retrieve all recurring billing subscription plan add-ons.',
	},
	'subscriptionPlans.listDiscounts': {
		riskLevel: 'read',
		description: 'Retrieve all recurring billing subscription plan discounts.',
	},
	'subscriptionPlans.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing recurring billing subscription plan's metadata or default billing settings.",
	},
	'subscriptions.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels a recurring billing subscription. Returns the subscription with Canceled status.',
	},
	'subscriptions.charge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Manually retry charging a past due subscription. Creates a new transaction for the subscription's current balance or a specified amount. See [managing subscriptions](https://developer.paypal.com/braintree/docs/guides/recurring-billing/manage) for details.",
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description: 'Creates a new recurring billing subscription.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'A paginated list of recurring billing subscriptions that match the RecurringBillingSubscriptionSearchInput.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing recurring billing subscription.',
	},
	'transactions.capture': {
		riskLevel: 'destructive',
		description:
			'Capture an authorized transaction and return a payload that includes details of the transaction.',
	},
	'transactions.createPackageTracking': {
		riskLevel: 'destructive',
		description:
			'Creates a package tracker record for Pay with PayPal transactions. Your account must be enabled to use this feature.',
	},
	'transactions.createRiskContext': {
		riskLevel: 'destructive',
		description: 'Create a transaction context for risk assessment purposes.',
	},
	'transactions.evaluateRisk': {
		riskLevel: 'destructive',
		description:
			'Evaluates the risk of a transaction and return a payload that includes details of the risk evaluation.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'A paginated list of transactions that match the TransactionSearchInput.',
	},
	'transactions.quoteExchangeRate': {
		riskLevel: 'read',
		description:
			"Generate a customized currency exchange rate quote for items on a merchant's page. This allows merchants to advertise products in their customer's currency. Your account must be enabled to use this feature.",
	},
	'transactions.refund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Refund a settled transaction and return a payload that includes details of the refund.',
	},
	'transactions.reverse': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reverse a transaction and return a payload that includes either the voided transaction or a refund. When using an OAuth Access Token to call this mutation, it must include the TRANSACTION_REFUND and TRANSACTION_VOID scopes.',
	},
	'transactions.reverseEmvTransaction': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reverse an EMV card declined transaction and return a payload that includes the voided transaction.',
	},
	'transactions.submitFeedback': {
		riskLevel: 'destructive',
		description: 'Submit feedback of a transaction.',
	},
	'transactions.updateAmount': {
		riskLevel: 'destructive',
		description: 'Updates the authorization amount of the transaction.',
	},
	'transactions.void': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Void a transaction and return a payload that includes details of the voided transaction.',
	},
	'venmoPayments.authorize': {
		riskLevel: 'destructive',
		description:
			'Authorize an eligible Venmo account and return a payload that includes details of the resulting transaction.',
	},
	'venmoPayments.charge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Charge a Venmo account and return a payload that includes details of the resulting transaction. See https://articles.braintreepayments.com/guides/payment-methods/venmo for information on eligibility and setup.',
	},
	'verifications.list': {
		riskLevel: 'read',
		description:
			'A paginated list of verifications that match the VerificationSearchInput.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof braintreeEndpointsNested
>;
