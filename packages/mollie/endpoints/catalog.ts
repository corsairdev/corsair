// Generated with endpoints/operation-types.ts from Mollie's OpenAPI spec:
// one entry per operation in mollie-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { mollieSchemaEntry } from './openapi-schema';
import { createMollieOperation as op } from './operations';

export const mollieEndpointsNested = {
	balanceTransfers: {
		create: op('balanceTransfers.create'),
		get: op('balanceTransfers.get'),
		list: op('balanceTransfers.list'),
	},
	balances: {
		get: op('balances.get'),
		getPrimary: op('balances.getPrimary'),
		getReport: op('balances.getReport'),
		list: op('balances.list'),
		listTransactions: op('balances.listTransactions'),
	},
	businessAccounts: {
		verifyPayee: op('businessAccounts.verifyPayee'),
	},
	capabilities: {
		list: op('capabilities.list'),
	},
	captures: {
		create: op('captures.create'),
		get: op('captures.get'),
		list: op('captures.list'),
	},
	chargebacks: {
		get: op('chargebacks.get'),
		list: op('chargebacks.list'),
		listAll: op('chargebacks.listAll'),
	},
	checkoutSessions: {
		create: op('checkoutSessions.create'),
		get: op('checkoutSessions.get'),
	},
	clientLinks: {
		create: op('clientLinks.create'),
	},
	clients: {
		get: op('clients.get'),
		getBillingConfiguration: op('clients.getBillingConfiguration'),
		list: op('clients.list'),
		updateBillingConfiguration: op('clients.updateBillingConfiguration'),
	},
	customers: {
		create: op('customers.create'),
		createPayment: op('customers.createPayment'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		listPayments: op('customers.listPayments'),
		update: op('customers.update'),
	},
	disputes: {
		createDefense: op('disputes.createDefense'),
		createResolution: op('disputes.createResolution'),
		get: op('disputes.get'),
		getDefense: op('disputes.getDefense'),
		list: op('disputes.list'),
		listDefenses: op('disputes.listDefenses'),
		listForPayment: op('disputes.listForPayment'),
	},
	draftTransfers: {
		cancel: op('draftTransfers.cancel'),
		create: op('draftTransfers.create'),
		get: op('draftTransfers.get'),
		list: op('draftTransfers.list'),
	},
	files: {
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
	},
	invoiceTemplates: {
		create: op('invoiceTemplates.create'),
		delete: op('invoiceTemplates.delete'),
		get: op('invoiceTemplates.get'),
		list: op('invoiceTemplates.list'),
		update: op('invoiceTemplates.update'),
	},
	invoices: {
		get: op('invoices.get'),
		list: op('invoices.list'),
	},
	mandates: {
		create: op('mandates.create'),
		get: op('mandates.get'),
		list: op('mandates.list'),
		revoke: op('mandates.revoke'),
	},
	methods: {
		disable: op('methods.disable'),
		disableIssuer: op('methods.disableIssuer'),
		enable: op('methods.enable'),
		enableIssuer: op('methods.enableIssuer'),
		get: op('methods.get'),
		list: op('methods.list'),
		listAll: op('methods.listAll'),
	},
	onboarding: {
		getStatus: op('onboarding.getStatus'),
		submit: op('onboarding.submit'),
	},
	organizations: {
		get: op('organizations.get'),
		getCurrent: op('organizations.getCurrent'),
		getPartnerStatus: op('organizations.getPartnerStatus'),
	},
	paymentLinks: {
		create: op('paymentLinks.create'),
		delete: op('paymentLinks.delete'),
		get: op('paymentLinks.get'),
		list: op('paymentLinks.list'),
		listPayments: op('paymentLinks.listPayments'),
		update: op('paymentLinks.update'),
	},
	payments: {
		cancel: op('payments.cancel'),
		create: op('payments.create'),
		get: op('payments.get'),
		list: op('payments.list'),
		releaseAuthorization: op('payments.releaseAuthorization'),
		update: op('payments.update'),
	},
	payouts: {
		cancel: op('payouts.cancel'),
		create: op('payouts.create'),
		get: op('payouts.get'),
		list: op('payouts.list'),
	},
	permissions: {
		get: op('permissions.get'),
		list: op('permissions.list'),
	},
	profiles: {
		create: op('profiles.create'),
		delete: op('profiles.delete'),
		get: op('profiles.get'),
		getCurrent: op('profiles.getCurrent'),
		list: op('profiles.list'),
		update: op('profiles.update'),
	},
	refunds: {
		cancel: op('refunds.cancel'),
		create: op('refunds.create'),
		get: op('refunds.get'),
		list: op('refunds.list'),
		listAll: op('refunds.listAll'),
	},
	reports: {
		create: op('reports.create'),
		get: op('reports.get'),
	},
	routes: {
		create: op('routes.create'),
		get: op('routes.get'),
		list: op('routes.list'),
	},
	salesInvoices: {
		create: op('salesInvoices.create'),
		delete: op('salesInvoices.delete'),
		get: op('salesInvoices.get'),
		list: op('salesInvoices.list'),
		update: op('salesInvoices.update'),
	},
	settlements: {
		get: op('settlements.get'),
		getNext: op('settlements.getNext'),
		getOpen: op('settlements.getOpen'),
		list: op('settlements.list'),
		listCaptures: op('settlements.listCaptures'),
		listChargebacks: op('settlements.listChargebacks'),
		listPayments: op('settlements.listPayments'),
		listRefunds: op('settlements.listRefunds'),
	},
	subscriptions: {
		cancel: op('subscriptions.cancel'),
		create: op('subscriptions.create'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		listAll: op('subscriptions.listAll'),
		listPayments: op('subscriptions.listPayments'),
		update: op('subscriptions.update'),
	},
	taxSchemes: {
		create: op('taxSchemes.create'),
		delete: op('taxSchemes.delete'),
		get: op('taxSchemes.get'),
		list: op('taxSchemes.list'),
		update: op('taxSchemes.update'),
	},
	terminals: {
		get: op('terminals.get'),
		getPairingCode: op('terminals.getPairingCode'),
		list: op('terminals.list'),
		listPairingCodes: op('terminals.listPairingCodes'),
		requestPairingCode: op('terminals.requestPairingCode'),
		revokePairingCode: op('terminals.revokePairingCode'),
	},
	transfers: {
		get: op('transfers.get'),
	},
	unmatchedCreditTransfers: {
		get: op('unmatchedCreditTransfers.get'),
		list: op('unmatchedCreditTransfers.list'),
		match: op('unmatchedCreditTransfers.match'),
		return: op('unmatchedCreditTransfers.return'),
	},
	wallets: {
		requestApplePaySession: op('wallets.requestApplePaySession'),
	},
	webhookEvents: {
		get: op('webhookEvents.get'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		test: op('webhooks.test'),
		update: op('webhooks.update'),
	},
} as const;

export const mollieEndpointSchemas = {
	'balanceTransfers.create': mollieSchemaEntry('balanceTransfers.create'),
	'balanceTransfers.get': mollieSchemaEntry('balanceTransfers.get'),
	'balanceTransfers.list': mollieSchemaEntry('balanceTransfers.list'),
	'balances.get': mollieSchemaEntry('balances.get'),
	'balances.getPrimary': mollieSchemaEntry('balances.getPrimary'),
	'balances.getReport': mollieSchemaEntry('balances.getReport'),
	'balances.list': mollieSchemaEntry('balances.list'),
	'balances.listTransactions': mollieSchemaEntry('balances.listTransactions'),
	'businessAccounts.verifyPayee': mollieSchemaEntry(
		'businessAccounts.verifyPayee',
	),
	'capabilities.list': mollieSchemaEntry('capabilities.list'),
	'captures.create': mollieSchemaEntry('captures.create'),
	'captures.get': mollieSchemaEntry('captures.get'),
	'captures.list': mollieSchemaEntry('captures.list'),
	'chargebacks.get': mollieSchemaEntry('chargebacks.get'),
	'chargebacks.list': mollieSchemaEntry('chargebacks.list'),
	'chargebacks.listAll': mollieSchemaEntry('chargebacks.listAll'),
	'checkoutSessions.create': mollieSchemaEntry('checkoutSessions.create'),
	'checkoutSessions.get': mollieSchemaEntry('checkoutSessions.get'),
	'clientLinks.create': mollieSchemaEntry('clientLinks.create'),
	'clients.get': mollieSchemaEntry('clients.get'),
	'clients.getBillingConfiguration': mollieSchemaEntry(
		'clients.getBillingConfiguration',
	),
	'clients.list': mollieSchemaEntry('clients.list'),
	'clients.updateBillingConfiguration': mollieSchemaEntry(
		'clients.updateBillingConfiguration',
	),
	'customers.create': mollieSchemaEntry('customers.create'),
	'customers.createPayment': mollieSchemaEntry('customers.createPayment'),
	'customers.delete': mollieSchemaEntry('customers.delete'),
	'customers.get': mollieSchemaEntry('customers.get'),
	'customers.list': mollieSchemaEntry('customers.list'),
	'customers.listPayments': mollieSchemaEntry('customers.listPayments'),
	'customers.update': mollieSchemaEntry('customers.update'),
	'disputes.createDefense': mollieSchemaEntry('disputes.createDefense'),
	'disputes.createResolution': mollieSchemaEntry('disputes.createResolution'),
	'disputes.get': mollieSchemaEntry('disputes.get'),
	'disputes.getDefense': mollieSchemaEntry('disputes.getDefense'),
	'disputes.list': mollieSchemaEntry('disputes.list'),
	'disputes.listDefenses': mollieSchemaEntry('disputes.listDefenses'),
	'disputes.listForPayment': mollieSchemaEntry('disputes.listForPayment'),
	'draftTransfers.cancel': mollieSchemaEntry('draftTransfers.cancel'),
	'draftTransfers.create': mollieSchemaEntry('draftTransfers.create'),
	'draftTransfers.get': mollieSchemaEntry('draftTransfers.get'),
	'draftTransfers.list': mollieSchemaEntry('draftTransfers.list'),
	'files.get': mollieSchemaEntry('files.get'),
	'files.list': mollieSchemaEntry('files.list'),
	'files.upload': mollieSchemaEntry('files.upload'),
	'invoiceTemplates.create': mollieSchemaEntry('invoiceTemplates.create'),
	'invoiceTemplates.delete': mollieSchemaEntry('invoiceTemplates.delete'),
	'invoiceTemplates.get': mollieSchemaEntry('invoiceTemplates.get'),
	'invoiceTemplates.list': mollieSchemaEntry('invoiceTemplates.list'),
	'invoiceTemplates.update': mollieSchemaEntry('invoiceTemplates.update'),
	'invoices.get': mollieSchemaEntry('invoices.get'),
	'invoices.list': mollieSchemaEntry('invoices.list'),
	'mandates.create': mollieSchemaEntry('mandates.create'),
	'mandates.get': mollieSchemaEntry('mandates.get'),
	'mandates.list': mollieSchemaEntry('mandates.list'),
	'mandates.revoke': mollieSchemaEntry('mandates.revoke'),
	'methods.disable': mollieSchemaEntry('methods.disable'),
	'methods.disableIssuer': mollieSchemaEntry('methods.disableIssuer'),
	'methods.enable': mollieSchemaEntry('methods.enable'),
	'methods.enableIssuer': mollieSchemaEntry('methods.enableIssuer'),
	'methods.get': mollieSchemaEntry('methods.get'),
	'methods.list': mollieSchemaEntry('methods.list'),
	'methods.listAll': mollieSchemaEntry('methods.listAll'),
	'onboarding.getStatus': mollieSchemaEntry('onboarding.getStatus'),
	'onboarding.submit': mollieSchemaEntry('onboarding.submit'),
	'organizations.get': mollieSchemaEntry('organizations.get'),
	'organizations.getCurrent': mollieSchemaEntry('organizations.getCurrent'),
	'organizations.getPartnerStatus': mollieSchemaEntry(
		'organizations.getPartnerStatus',
	),
	'paymentLinks.create': mollieSchemaEntry('paymentLinks.create'),
	'paymentLinks.delete': mollieSchemaEntry('paymentLinks.delete'),
	'paymentLinks.get': mollieSchemaEntry('paymentLinks.get'),
	'paymentLinks.list': mollieSchemaEntry('paymentLinks.list'),
	'paymentLinks.listPayments': mollieSchemaEntry('paymentLinks.listPayments'),
	'paymentLinks.update': mollieSchemaEntry('paymentLinks.update'),
	'payments.cancel': mollieSchemaEntry('payments.cancel'),
	'payments.create': mollieSchemaEntry('payments.create'),
	'payments.get': mollieSchemaEntry('payments.get'),
	'payments.list': mollieSchemaEntry('payments.list'),
	'payments.releaseAuthorization': mollieSchemaEntry(
		'payments.releaseAuthorization',
	),
	'payments.update': mollieSchemaEntry('payments.update'),
	'payouts.cancel': mollieSchemaEntry('payouts.cancel'),
	'payouts.create': mollieSchemaEntry('payouts.create'),
	'payouts.get': mollieSchemaEntry('payouts.get'),
	'payouts.list': mollieSchemaEntry('payouts.list'),
	'permissions.get': mollieSchemaEntry('permissions.get'),
	'permissions.list': mollieSchemaEntry('permissions.list'),
	'profiles.create': mollieSchemaEntry('profiles.create'),
	'profiles.delete': mollieSchemaEntry('profiles.delete'),
	'profiles.get': mollieSchemaEntry('profiles.get'),
	'profiles.getCurrent': mollieSchemaEntry('profiles.getCurrent'),
	'profiles.list': mollieSchemaEntry('profiles.list'),
	'profiles.update': mollieSchemaEntry('profiles.update'),
	'refunds.cancel': mollieSchemaEntry('refunds.cancel'),
	'refunds.create': mollieSchemaEntry('refunds.create'),
	'refunds.get': mollieSchemaEntry('refunds.get'),
	'refunds.list': mollieSchemaEntry('refunds.list'),
	'refunds.listAll': mollieSchemaEntry('refunds.listAll'),
	'reports.create': mollieSchemaEntry('reports.create'),
	'reports.get': mollieSchemaEntry('reports.get'),
	'routes.create': mollieSchemaEntry('routes.create'),
	'routes.get': mollieSchemaEntry('routes.get'),
	'routes.list': mollieSchemaEntry('routes.list'),
	'salesInvoices.create': mollieSchemaEntry('salesInvoices.create'),
	'salesInvoices.delete': mollieSchemaEntry('salesInvoices.delete'),
	'salesInvoices.get': mollieSchemaEntry('salesInvoices.get'),
	'salesInvoices.list': mollieSchemaEntry('salesInvoices.list'),
	'salesInvoices.update': mollieSchemaEntry('salesInvoices.update'),
	'settlements.get': mollieSchemaEntry('settlements.get'),
	'settlements.getNext': mollieSchemaEntry('settlements.getNext'),
	'settlements.getOpen': mollieSchemaEntry('settlements.getOpen'),
	'settlements.list': mollieSchemaEntry('settlements.list'),
	'settlements.listCaptures': mollieSchemaEntry('settlements.listCaptures'),
	'settlements.listChargebacks': mollieSchemaEntry(
		'settlements.listChargebacks',
	),
	'settlements.listPayments': mollieSchemaEntry('settlements.listPayments'),
	'settlements.listRefunds': mollieSchemaEntry('settlements.listRefunds'),
	'subscriptions.cancel': mollieSchemaEntry('subscriptions.cancel'),
	'subscriptions.create': mollieSchemaEntry('subscriptions.create'),
	'subscriptions.get': mollieSchemaEntry('subscriptions.get'),
	'subscriptions.list': mollieSchemaEntry('subscriptions.list'),
	'subscriptions.listAll': mollieSchemaEntry('subscriptions.listAll'),
	'subscriptions.listPayments': mollieSchemaEntry('subscriptions.listPayments'),
	'subscriptions.update': mollieSchemaEntry('subscriptions.update'),
	'taxSchemes.create': mollieSchemaEntry('taxSchemes.create'),
	'taxSchemes.delete': mollieSchemaEntry('taxSchemes.delete'),
	'taxSchemes.get': mollieSchemaEntry('taxSchemes.get'),
	'taxSchemes.list': mollieSchemaEntry('taxSchemes.list'),
	'taxSchemes.update': mollieSchemaEntry('taxSchemes.update'),
	'terminals.get': mollieSchemaEntry('terminals.get'),
	'terminals.getPairingCode': mollieSchemaEntry('terminals.getPairingCode'),
	'terminals.list': mollieSchemaEntry('terminals.list'),
	'terminals.listPairingCodes': mollieSchemaEntry('terminals.listPairingCodes'),
	'terminals.requestPairingCode': mollieSchemaEntry(
		'terminals.requestPairingCode',
	),
	'terminals.revokePairingCode': mollieSchemaEntry(
		'terminals.revokePairingCode',
	),
	'transfers.get': mollieSchemaEntry('transfers.get'),
	'unmatchedCreditTransfers.get': mollieSchemaEntry(
		'unmatchedCreditTransfers.get',
	),
	'unmatchedCreditTransfers.list': mollieSchemaEntry(
		'unmatchedCreditTransfers.list',
	),
	'unmatchedCreditTransfers.match': mollieSchemaEntry(
		'unmatchedCreditTransfers.match',
	),
	'unmatchedCreditTransfers.return': mollieSchemaEntry(
		'unmatchedCreditTransfers.return',
	),
	'wallets.requestApplePaySession': mollieSchemaEntry(
		'wallets.requestApplePaySession',
	),
	'webhookEvents.get': mollieSchemaEntry('webhookEvents.get'),
	'webhooks.create': mollieSchemaEntry('webhooks.create'),
	'webhooks.delete': mollieSchemaEntry('webhooks.delete'),
	'webhooks.get': mollieSchemaEntry('webhooks.get'),
	'webhooks.list': mollieSchemaEntry('webhooks.list'),
	'webhooks.test': mollieSchemaEntry('webhooks.test'),
	'webhooks.update': mollieSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof mollieEndpointsNested>;

export const mollieEndpointMeta = {
	'balanceTransfers.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This API endpoint allows you to create a balance transfer from your organization's balance to a connected organization's balance, or vice versa. You can also create a balance transfer between two connected organizations. To create a balance transfer, you must be authenticated as the source organization, and the destination organization must be a connected organization that has authorized the `balance-transfers.write` scope for your organization. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'balanceTransfers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single Connect balance transfer object by its ID. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'balanceTransfers.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of balance transfers associated with your organization. These may be a balance transfer that was received or sent from your balance, or a balance transfer that you initiated on behalf of your clients. If no balance transfers are available, the resulting array will be empty. This request should never throw an error. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'balances.get': {
		riskLevel: 'read',
		description:
			'When processing payments with Mollie, we put all pending funds — usually minus Mollie fees — on a balance. Once you have linked a bank account to your Mollie account, we can pay out your balance towards this bank account. With the Balances API you can retrieve your current balance. The response includes two amounts: * The *pending amount*. These are payments that have been marked as `paid`, but are not yet available on your balance. * The *available amount*. This is the amount that you can get paid out to your bank account, or use for refunds. With instant payment methods like iDEAL, payments are moved to the available balance instantly. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'balances.getPrimary': {
		riskLevel: 'read',
		description:
			"Retrieve the primary balance. This is the balance of your account's primary currency, where all payments are settled to by default. This endpoint is a convenient alias of the Get balance endpoint. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'balances.getReport': {
		riskLevel: 'read',
		description:
			"Retrieve a summarized report for all transactions on a given balance within a given timeframe. The API also provides a detailed report on all 'prepayments' for Mollie fees that were deducted from your balance during the reported period, ahead of your Mollie invoice. The alias `primary` can be used instead of the balance ID to refer to the organization's primary balance. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'balances.list': {
		riskLevel: 'read',
		description:
			"Retrieve a list of the organization's balances, including the primary balance. The results are paginated. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'balances.listTransactions': {
		riskLevel: 'read',
		description:
			"Retrieve a list of all balance transactions. Transactions include for example payments, refunds, chargebacks, and settlements. For an aggregated report of these balance transactions, refer to the Get balance report endpoint. The alias `primary` can be used instead of the balance ID to refer to the organization's primary balance. The results are paginated. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'businessAccounts.verifyPayee': {
		riskLevel: 'write',
		description:
			'Beta: the specification may still change. Perform a Verification of Payee (VoP) check. This allows you to verify the account holder name against the records held by the receiving bank before initiating a transfer. The verification result indicates whether the provided name matches, closely matches, or does not match the name on file at the receiving bank. This helps prevent misdirected payments. Simulating verification scenarios in test mode In test mode, you can simulate various verification outcomes by adjusting the creditor name in the `creditorBankAccount.accountHolderName` property. This allows you to test all possible Verification of Payee results without needing special properties. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'capabilities.list': {
		riskLevel: 'read',
		description:
			"Beta: the specification may still change. Retrieve a list of capabilities for an organization. This API provides detailed insights into the specific requirements and status of each client's onboarding journey. Capabilities are at the organization level, indicating if the organization can perform a given capability. Capabilities may have requirements, which provide more information on what is needed to use this capability. Requirements may have a due date, which indicates the date by which the requirement should be fulfilled. If a requirement is past due, the capability is disabled until the requirement is fulfilled. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'captures.create': {
		riskLevel: 'destructive',
		description:
			"Capture an *authorized* payment. Some payment methods allow you to first collect a customer's authorization, and capture the amount at a later point. By default, Mollie captures payments automatically. If however you configured your payment with `captureMode: manual`, you can capture the payment using this endpoint after having collected the customer's authorization. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'captures.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single payment capture by its ID and the ID of its parent payment.',
	},
	'captures.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all captures created for a specific payment. The results are paginated.',
	},
	'chargebacks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single payment chargeback by its ID and the ID of its parent payment.',
	},
	'chargebacks.list': {
		riskLevel: 'read',
		description:
			'Retrieve the chargebacks initiated for a specific payment. The results are paginated.',
	},
	'chargebacks.listAll': {
		riskLevel: 'read',
		description:
			'Retrieve all chargebacks initiated for all your payments. The results are paginated.',
	},
	'checkoutSessions.create': {
		riskLevel: 'destructive',
		description:
			'Beta: the specification may still change. Create a Checkout Session to start a checkout process with Mollie Components. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'checkoutSessions.get': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieve a Checkout Session to view its details and status to inform your customers about the checkout process. `clientAccessToken` (it initializes Mollie Components) is left out; it comes back from checkoutSessions.create only.',
	},
	'clientLinks.create': {
		riskLevel: 'write',
		description:
			'Link a new or existing organization to your OAuth application, in effect creating a new client. The response contains a `clientLink` where you should redirect your customer to. Redirecting the Customer The `clientLink` URL behaves similarly to a standard OAuth authorization URL. Therefore, after receiving the `clientLink` URL in the API response, you need to **append the following query parameters** *before* redirecting the customer: * `client_id` _string (required)_ The client ID you received when you registered your OAuth app. The ID starts with `app_`. For example: `app_abc123qwerty`. * `state` _string (required)_ A random string **generated by your app** to prevent CSRF attacks. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'clients.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single client by its ID. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'clients.getBillingConfiguration': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieve the billing configuration for a single client. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'clients.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all clients linked to your account. The results are paginated. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'clients.updateBillingConfiguration': {
		riskLevel: 'destructive',
		description:
			"Beta: the specification may still change. Update a client's billing configuration by attaching or detaching a tax scheme and/or an invoice template. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Creates a simple minimal representation of a customer. Payments, recurring mandates, and subscriptions can be linked to this customer object, which simplifies management of recurring payments. Once registered, customers will also appear in your Mollie dashboard. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'customers.createPayment': {
		riskLevel: 'destructive',
		description:
			"Creates a payment for the customer. Linking customers to payments enables you to: * Keep track of payment preferences for your customers * Allow your customers to charge a previously used credit card with a single click in our hosted checkout * Improve payment insights in the Mollie dashboard * Use recurring payments This endpoint is effectively an alias of the Create payment endpoint with the `customerId` parameter predefined. With `sequenceType: recurring` Mollie charges the customer's mandate at once, so the call needs approval. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a customer. All mandates and subscriptions created for this customer will be canceled as well. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Retrieve a single customer by its ID.',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all customers. The results are paginated.',
	},
	'customers.listPayments': {
		riskLevel: 'read',
		description: 'Retrieve all payments linked to the customer.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Update an existing customer. For an in-depth explanation of each parameter, refer to the Create customer endpoint. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'disputes.createDefense': {
		riskLevel: 'destructive',
		description:
			'Beta: the specification may still change. Submits a defense for a dispute. The API stores the defense before it submits the defense to the payment provider asynchronously. Reuse the same idempotency key when you retry a request. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within 24 hours is not done twice. Mollie keeps a dispute key for 24 hours per organization: after that, check whether the first call went through before retrying.',
	},
	'disputes.createResolution': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Beta: the specification may still change. Accepting the loss is an available action for a dispute. Accepting the loss means that you have no evidence to submit and acknowledge the dispute as lost. The dispute status changes to `lost`. The payment provider may create a chargeback or confirm an existing chargeback. The API processes this request synchronously. The action is irreversible. Reuse the same idempotency key when you retry a request. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within 24 hours is not done twice. Mollie keeps a dispute key for 24 hours per organization: after that, check whether the first call went through before retrying.',
	},
	'disputes.get': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Returns details about a dispute, including its status, reason, amount, related payment, and requested embeds. Evidence download links (single-use, 10 minutes) are left out; open the files in the Mollie dashboard.',
	},
	'disputes.getDefense': {
		riskLevel: 'read',
		description:
			"Beta: the specification may still change. Retrieves the details of a specific defense, including all evidence and the merchant's explanation. Useful for reviewing previously submitted responses to a dispute.",
	},
	'disputes.list': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Returns disputes for the authenticated merchant. Filter by status or payment ID, or sort by response deadline. For update-time synchronization, sort by `updatedAt` in ascending order and follow each next link unchanged. Pages can repeat disputes. This is an at-least-once scan, not an exactly-once change feed. Evidence download links (single-use, 10 minutes) are left out; open the files in the Mollie dashboard.',
	},
	'disputes.listDefenses': {
		riskLevel: 'read',
		description:
			"Beta: the specification may still change. Returns defenses submitted for a dispute. Each defense contains the merchant's explanation and evidence.",
	},
	'disputes.listForPayment': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Returns disputes linked to a payment. Evidence download links (single-use, 10 minutes) are left out; open the files in the Mollie dashboard.',
	},
	'draftTransfers.cancel': {
		riskLevel: 'destructive',
		description:
			'Beta: the specification may still change. Cancels a draft transfer created via this API. Transitions the draft transfer to `declined` with `statusReason.code` set to `deleted-by-creator`. Only draft transfers created via this API, and still in `pending-review`, can be cancelled this way. A `422` is returned if the initiator has already started approving it. In test mode, this always returns a synthetic `declined` draft. See Create draft transfer for how to simulate `approved` and `declined` outcomes. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'draftTransfers.create': {
		riskLevel: 'destructive',
		description:
			"Beta: the specification may still change. Creates a draft transfer. The draft transfer immediately enters `pending-review` and appears in the initiator's queue in Mollie Apps. It carries no legal weight and moves no funds until a human initiator approves it there. Test mode Creating a draft transfer always returns a synthetic draft in `pending-review` status, using synthetic data, same as in live mode. No real funds move and nothing is sent to Mollie Apps. Editing a draft transfer after creation is not supported via the API. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'draftTransfers.get': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieves a single draft transfer by its identifier. Only draft transfers created via this API are visible via this endpoint. Draft transfers created in Mollie Apps return a `404`, even though they appear in the list endpoint. In test mode, this returns synthetic data only, not your real draft transfer. See Create draft transfer for how to simulate `approved` and `declined` outcomes. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'draftTransfers.list': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieves a list of draft transfers created via this API for the organization. The results are paginated. In test mode, this returns synthetic draft transfers only, not your real data. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieves the details of a previously uploaded file.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieves a list of files uploaded to the platform.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Beta: the specification may still change. Uploads a file to the platform. The file must be sent as multipart/form-data and comply with RFC 2388. Currently, only files with the purpose `dispute-evidence` are accepted. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'invoiceTemplates.create': {
		riskLevel: 'write',
		description:
			'Beta: the specification may still change. Create a new invoice template for your organization. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'invoiceTemplates.delete': {
		riskLevel: 'destructive',
		description:
			'Beta: the specification may still change. Delete an invoice template. All client billing configurations referencing it are detached from it as part of the same operation. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'invoiceTemplates.get': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieve a single invoice template by its ID. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'invoiceTemplates.list': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieve a paginated list of all invoice templates for your organization. If no invoice templates are available, the resulting array will be empty. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'invoiceTemplates.update': {
		riskLevel: 'write',
		description:
			'Beta: the specification may still change. Update one or more fields of an invoice template. Fields that are omitted are left unchanged. Updating a template affects every client it is attached to. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single invoice by its ID. If you want to retrieve the details of an invoice by its invoice number, call the List invoices endpoint with the `reference` parameter. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all your invoices, optionally filtered by year or by invoice reference. The results are paginated. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'mandates.create': {
		riskLevel: 'destructive',
		description:
			"Create a mandate for a specific customer. Mandates allow you to charge a customer's card, PayPal account or bank account recurrently. It is only possible to create mandates for IBANs and PayPal billing agreements with this endpoint. To create mandates for cards, your customers need to perform a 'first payment' with their card. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'mandates.get': {
		riskLevel: 'read',
		description:
			"Retrieve a single mandate by its ID. Depending on the type of mandate, the object will contain the customer's bank account details, card details, or PayPal account details.",
	},
	'mandates.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all mandates. The results are paginated.',
	},
	'mandates.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Revoke a customer's mandate. You will no longer be able to charge the customer's bank account or card with this mandate, and all connected subscriptions will be canceled. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'methods.disable': {
		riskLevel: 'destructive',
		description:
			'Disable a payment method on a specific profile. When using a profile-specific API credential, the alias `me` can be used instead of the profile ID to refer to the current profile. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'methods.disableIssuer': {
		riskLevel: 'destructive',
		description:
			'Disable an issuer for a payment method on a specific profile. Currently only the payment methods `voucher` and `giftcard` are supported. When using a profile-specific API credential, the alias `me` can be used instead of the profile ID to refer to the current profile. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'methods.enable': {
		riskLevel: 'write',
		description:
			'Enable a payment method on a specific profile. When using a profile-specific API credential, the alias `me` can be used instead of the profile ID to refer to the current profile. Some payment methods require extra steps in order to be activated. In cases where a step at the payment method provider needs to be completed first, the status will be set to `pending-external` and the response will contain a link to complete the activation at the provider. To enable voucher or gift card issuers, refer to the Enable payment method issuer endpoint. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'methods.enableIssuer': {
		riskLevel: 'write',
		description:
			'Enable an issuer for a payment method on a specific profile. Currently only the payment methods `voucher` and `giftcard` are supported. When using a profile-specific API credential, the alias `me` can be used instead of the profile ID to refer to the current profile. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'methods.get': {
		riskLevel: 'read',
		description:
			"Retrieve a single payment method by its ID. If a method is not available on this profile, a `404 Not Found` response is returned. If the method is available but not enabled yet, a status `403 Forbidden` is returned. You can enable payments methods via the Enable payment method endpoint of the Profiles API, or via the Mollie Dashboard. If you do not know the method's ID, you can use the methods list endpoint to retrieve all payment methods that are available. Additionally, it is possible to check if wallet methods such as Apple Pay are enabled by passing the wallet ID (`applepay`) as the method ID.",
	},
	'methods.list': {
		riskLevel: 'read',
		description:
			'Retrieve all enabled payment methods. The results of this endpoint are **not** paginated — unlike most other list endpoints in our API. For test mode, all pending and enabled payment methods are returned. If no payment methods are requested yet, the most popular payment methods are returned in the test mode. For live mode, only fully enabled payment methods are returned. Payment methods can be requested and enabled via the Mollie Dashboard, or via the Enable payment method endpoint of the Profiles API. The list can optionally be filtered using a number of parameters described below. By default, only payment methods for the Euro currency are returned.',
	},
	'methods.listAll': {
		riskLevel: 'read',
		description:
			'Retrieve all payment methods that Mollie offers, regardless of the eligibility of the organization for the specific method. The results of this endpoint are **not** paginated — unlike most other list endpoints in our API. The list can optionally be filtered using a number of parameters described below. ℹ️ **Note:** This endpoint only returns **online** payment methods. If you wish to retrieve the information about a non-online payment method, you can use the Get payment method endpoint.',
	},
	'onboarding.getStatus': {
		riskLevel: 'read',
		description:
			'Retrieve the onboarding status of the currently authenticated organization. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'onboarding.submit': {
		riskLevel: 'write',
		description:
			"** We no longer recommend implementing this endpoint. Please refer to the Client Links API instead to kick off the onboarding process for your merchants.** Submit data that will be prefilled in the merchant's onboarding. The data you submit will only be processed when the onboarding status is `needs-data`. Information that the merchant has entered in their dashboard will not be overwritten. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			"Retrieve a single organization by its ID. You can normally only retrieve the currently authenticated organization with this endpoint. This is primarily useful for OAuth apps. See also Get current organization. If you have a *partner account*', you can retrieve organization details of connected organizations. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'organizations.getCurrent': {
		riskLevel: 'read',
		description:
			'Retrieve the currently authenticated organization. A convenient alias of the Get organization endpoint. For a complete reference of the organization object, refer to the Get organization endpoint documentation. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'organizations.getPartnerStatus': {
		riskLevel: 'read',
		description:
			'Retrieve partnership details about the currently authenticated organization. Only relevant for so-called *partner accounts*. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'paymentLinks.create': {
		riskLevel: 'destructive',
		description:
			'With the Payment links API you can generate payment links that by default, unlike regular payments, do not expire. The payment link can be shared with your customers and will redirect them to them the payment page where they can complete the payment. A payment will only be created once the customer initiates the payment. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'paymentLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Payment links which have not been opened and no payments have been made yet can be deleted entirely. This can be useful for removing payment links that have been incorrectly configured or that are no longer relevant. Once deleted, the payment link will no longer show up in the API or Mollie dashboard. To simply disable a payment link without fully deleting it, you can use the `archived` parameter on the Update payment link endpoint instead. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'paymentLinks.get': {
		riskLevel: 'read',
		description: 'Retrieve a single payment link by its ID.',
	},
	'paymentLinks.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all payment links. The results are paginated.',
	},
	'paymentLinks.listPayments': {
		riskLevel: 'read',
		description:
			'Retrieve the list of payments for a specific payment link. The results are paginated.',
	},
	'paymentLinks.update': {
		riskLevel: 'destructive',
		description:
			'Certain details of an existing payment link can be updated. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'payments.cancel': {
		riskLevel: 'destructive',
		description:
			'Depending on the payment method, you may be able to cancel a payment for a certain amount of time — usually until the next business day or as long as the payment status is open. Payments may also be canceled manually from the Mollie Dashboard. The `isCancelable` property on the Payment object will indicate if the payment can be canceled. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'payments.create': {
		riskLevel: 'destructive',
		description:
			"Payment creation is elemental to the Mollie API: this is where most payment implementations start off. Once you have created a payment, you should redirect your customer to the URL in the `_links.checkout` property from the response. To wrap your head around the payment process, an explanation and flow charts can be found in the 'Accepting payments' guide. If you specify the `method` parameter when creating a payment, optional additional parameters may be available for the payment method that are not listed below. Please refer to the guide on method-specific parameters. With `sequenceType: recurring` Mollie charges the customer's mandate at once, so the call needs approval. Mollie's fees apply per paid payment. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'payments.get': {
		riskLevel: 'read',
		description: 'Retrieve a single payment object by its payment ID.',
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			'Retrieve all payments created with the current website profile. The results are paginated.',
	},
	'payments.releaseAuthorization': {
		riskLevel: 'destructive',
		description:
			'Releases the full remaining authorized amount. Call this endpoint when you will not be making any additional captures. Payment authorizations may also be released manually from the Mollie Dashboard. Mollie will do its best to process release requests, but it is not guaranteed that it will succeed. It is up to the issuing bank if and when the hold will be released. If the request does succeed, the payment status will change to `canceled` for payments without captures. If there is a successful capture, the payment will transition to `paid`. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'payments.update': {
		riskLevel: 'write',
		description:
			'Certain details of an existing payment can be updated. Updating the payment details will not result in a webhook call. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'payouts.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a payout. A payout can only be canceled while it has the status `requested`. Once the payout moves to `initiated`, it is too late to cancel. The canceled payout object is returned with the status set to `canceled`. Takes an API key or an organization access token. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'payouts.create': {
		riskLevel: 'destructive',
		description:
			"Request a payout from one of your balances to the balance's configured bank account. The payout will be executed on the next scheduled business day. If no `amount` is specified, the full available balance minus any configured balance reserve is paid out. Once the payout is created with status `requested`, you can cancel it via the Cancel payout endpoint, up until the payout moves to `initiated`. Creating a payout via the API automatically sets the balance's `transferFrequency` to `never`, pausing any previously configured automatic settlement schedule. To resume automatic settlements, update the transfer frequency via the dashboard. Takes an API key or an organization access token. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'payouts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single payout by its ID. Takes an API key or an organization access token.',
	},
	'payouts.list': {
		riskLevel: 'read',
		description:
			"Retrieve a list of all payouts for your organization, including payouts initiated automatically by the balance's payout schedule and payouts requested via the API or dashboard. Only payouts created on or after April 1st, 2026 are returned. The results are paginated. Use the `from` query parameter together with `_links.next` to iterate through the full result set. Takes an API key or an organization access token.",
	},
	'permissions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single permission by its ID, and see if the permission is granted to the current access token. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'permissions.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all permissions available to the current access token. The results are **not** paginated. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'profiles.create': {
		riskLevel: 'write',
		description:
			'Create a profile to process payments on. Profiles are required for payment processing. Normally they are created via the Mollie dashboard. Alternatively, you can use this endpoint to automate profile creation. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'profiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a profile. A deleted profile and its related credentials can no longer be used for accepting payments. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single profile by its ID. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'profiles.getCurrent': {
		riskLevel: 'read',
		description:
			'Retrieve the currently authenticated profile. A convenient alias of the Get profile endpoint. For a complete reference of the profile object, refer to the Get profile endpoint documentation. Needs an API key (`live_...` or `test_...`); an organization access token is refused.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all of your profiles. The results are paginated. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'profiles.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing profile. Profiles are required for payment processing. Normally they are created and updated via the Mollie dashboard. Alternatively, you can use this endpoint to automate profile management. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'refunds.cancel': {
		riskLevel: 'destructive',
		description:
			'Refunds will be executed with a delay of two hours. Until that time, refunds may be canceled manually via the Mollie Dashboard, or by using this endpoint. A refund can only be canceled while its `status` field is either `queued` or `pending`. See the Get refund endpoint for more information. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'refunds.create': {
		riskLevel: 'destructive',
		description:
			"Creates a refund for a specific payment. The refunded amount is credited to your customer usually either via a bank transfer or by refunding the amount to your customer's credit card. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'refunds.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single payment refund by its ID and the ID of its parent payment.',
	},
	'refunds.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all refunds created for a specific payment. The results are paginated.',
	},
	'refunds.listAll': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all of your refunds. The results are paginated.',
	},
	'reports.create': {
		riskLevel: 'write',
		description:
			"Beta: the specification may still change. Create a report. Mollie generates it in the background, so you get a `pending` status back right away. Poll Get report to check on progress, and grab a download link once it's ready. Creating a report with the exact same parameters while one is already pending or completed doesn't create a new one. You get the existing report back instead, whatever status it currently has. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'reports.get': {
		riskLevel: 'destructive',
		description:
			"Beta: the specification may still change. Retrieve a single report by its ID. Poll this to check on a report you created, and to grab a download link once it's ready. The download link is pre-signed and freshly generated on every call, and expires 15 minutes after you get it. If it expires before you download the file, just call this endpoint again for a new one. Expiry of the link doesn't affect the report itself. Needs an organization access token (`access_...`); an API key is refused. A completed report carries a pre-signed `_links.download` link to the file, so the read needs approval.",
	},
	'routes.create': {
		riskLevel: 'destructive',
		description:
			'Create a route for a specific payment. The routed amount is credited to the account of your customer. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'routes.get': {
		riskLevel: 'read',
		description: 'Retrieve a single route created for a specific payment.',
	},
	'routes.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all routes created for a specific payment.',
	},
	'salesInvoices.create': {
		riskLevel: 'destructive',
		description:
			'With the Sales Invoice API you can generate sales invoices to send to your customers. `status: issued` emails the invoice to the recipient (with `emailDetails`); `paid` marks it paid. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'salesInvoices.delete': {
		riskLevel: 'destructive',
		description:
			'Sales invoices which are in status `draft` can be deleted. For all other statuses, please use the Update sales invoice endpoint instead. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'salesInvoices.get': {
		riskLevel: 'read',
		description: 'Retrieve a single sales invoice by its ID.',
	},
	'salesInvoices.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all sales invoices created through the API. The results are paginated.',
	},
	'salesInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Certain details of an existing sales invoice can be updated. For `draft` it is all values listed below, but for statuses `paid` and `issued` there are certain additional requirements (`paymentDetails` and `emailDetails`, respectively). `status: issued` emails the invoice to the recipient (with `emailDetails`); `paid` marks it paid. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'settlements.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single settlement by its ID. To lookup settlements by their bank reference, replace the ID in the URL by a reference. For example: `1234567.2404.03`. A settlement represents a transfer of your balance funds to your external bank account. Settlements will typically include a report that details what balance transactions have taken place between this settlement and the previous one. For more accurate bookkeeping, refer to the balance report endpoint or the balance transactions endpoint. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'settlements.getNext': {
		riskLevel: 'read',
		description:
			'Retrieve the details of the current settlement, that has not yet been paid out. For a complete reference of the settlement object, refer to the Get settlement endpoint documentation. For more accurate bookkeeping, refer to the balance report endpoint or the balance transactions endpoint. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'settlements.getOpen': {
		riskLevel: 'read',
		description:
			"Retrieve the details of the open balance of the organization. This will return a settlement object representing your organization's balance. For a complete reference of the settlement object, refer to the Get settlement endpoint documentation. For more accurate bookkeeping, refer to the balance report endpoint or the balance transactions endpoint. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'settlements.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all your settlements. The results are paginated. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'settlements.listCaptures': {
		riskLevel: 'read',
		description:
			'Retrieve all captures included in the given settlement. The response is in the same format as the response of the List captures endpoint. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'settlements.listChargebacks': {
		riskLevel: 'read',
		description:
			"Retrieve all chargebacks 'deducted' from the given settlement. The response is in the same format as the response of the List chargebacks endpoint. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'settlements.listPayments': {
		riskLevel: 'read',
		description:
			'Retrieve all payments included in the given settlement. The response is in the same format as the response of the List payments endpoint. For capture-based payment methods such as Klarna, the payments are not listed here. Refer to the List captures endpoint endpoint instead. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'settlements.listRefunds': {
		riskLevel: 'read',
		description:
			"Retrieve all refunds 'deducted' from the given settlement. The response is in the same format as the response of the List refunds endpoint. Needs an organization access token (`access_...`); an API key is refused.",
	},
	'subscriptions.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel an existing subscription. Canceling a subscription has no effect on the mandates of the customer. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'With subscriptions, you can schedule recurring payments to take place at regular intervals. For example, by simply specifying an `amount` and an `interval`, you can create an endless subscription to charge a monthly fee, until you cancel the subscription. Or, you could use the times parameter to only charge a limited number of times, for example to split a big transaction in multiple parts. A few example usages: `amount[currency]="EUR"` `amount[value]="5.00"` `interval="2 weeks"` Your customer will be charged €5 once every two weeks. `amount[currency]="EUR"` `amount[value]="20.00"` `interval="1 day" times=5` Your customer will be charged €20 every day, for five consecutive days. The customer\'s mandate is charged on every interval until `times` is reached or the subscription is canceled. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single subscription by its ID and the ID of its parent customer.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'Retrieve all subscriptions of a customer. The results are paginated.',
	},
	'subscriptions.listAll': {
		riskLevel: 'read',
		description:
			'Retrieve all subscriptions initiated across all your customers. The results are paginated.',
	},
	'subscriptions.listPayments': {
		riskLevel: 'read',
		description:
			'Retrieve all payments of a specific subscription. The results are paginated.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing subscription. Canceled subscriptions cannot be updated. For an in-depth explanation of each parameter, refer to the Create subscription endpoint. A new `amount`, `interval` or `mandateId` changes what is charged from the next payment on. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'taxSchemes.create': {
		riskLevel: 'write',
		description:
			'Beta: the specification may still change. Create a new tax scheme for your organization. A tax-scheme resource serves as a blueprint for defining a tax configuration applied to client fees. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'taxSchemes.delete': {
		riskLevel: 'destructive',
		description:
			"Beta: the specification may still change. Delete a tax scheme. A tax scheme that is currently attached to a client's billing configuration cannot be deleted — detach it first. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'taxSchemes.get': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieve a single tax scheme by its ID. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'taxSchemes.list': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieve a paginated list of all tax schemes for your organization. If no tax schemes are available, the resulting array will be empty. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'taxSchemes.update': {
		riskLevel: 'write',
		description:
			'Beta: the specification may still change. Replace the VAT configuration of a tax scheme. The full `transactionFees` object is required again — this endpoint does not merge partial updates into the existing configuration. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'terminals.get': {
		riskLevel: 'read',
		description: 'Retrieve a single terminal by its ID.',
	},
	'terminals.getPairingCode': {
		riskLevel: 'read',
		description:
			'Not available in test mode. Get a pairing code to onboard a point-of-sale terminal. The response includes a human-readable `code` for manual entry on the terminal and, optionally, a QR Code as a base64 encoded SVG data URI when you use the `include` query parameter with value `details.qrCode`. We keep a pairing code for one month after it is revoked or expires, then delete it. Once deleted, this endpoint returns a 404. Active pairing codes are never deleted. Needs an API key (`live_...` or `test_...`); an organization access token is refused. The pairing code is left out of the answer: it pairs a terminal with the account. terminals.requestPairingCode returns a new one.',
	},
	'terminals.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all physical point-of-sale devices. The results are paginated.',
	},
	'terminals.listPairingCodes': {
		riskLevel: 'read',
		description:
			'Not available in test mode. Returns your pairing codes: `active`, `expired`, and `revoked`. Results are paginated. We keep a pairing code for one month after it is revoked or expires, then delete it. Deleted codes drop out of this list. Active pairing codes are never deleted. Needs an API key (`live_...` or `test_...`); an organization access token is refused. Pairing codes are left out of the answer: they pair a terminal with the account. terminals.requestPairingCode returns a new one.',
	},
	'terminals.requestPairingCode': {
		riskLevel: 'destructive',
		description:
			'Not available in test mode. Request a pairing code to onboard a point-of-sale terminal. The response includes a human-readable `code` for manual entry on the terminal, and a QR Code as a base64 encoded SVG data URI for scanning if you specify the query parameter `include` with value `details.qrCode`. Pairing codes expire after 90 days (see `expiresAt`) and can be used multiple times. Needs an API key (`live_...` or `test_...`); an organization access token is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'terminals.revokePairingCode': {
		riskLevel: 'destructive',
		description:
			'Not available in test mode. Revoke a pairing code, preventing the onboarding of new point-of-sale terminals. Terminals that have already paired with this code are not affected. We keep a revoked pairing code for one month, then delete it. Once deleted, this endpoint returns a 404. Needs an API key (`live_...` or `test_...`); an organization access token is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'transfers.get': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieve a single transfer object by its transfer ID. This allows you to check the current status and details of a previously created transfer. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'unmatchedCreditTransfers.get': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieves a single unmatched credit transfer by its identifier.',
	},
	'unmatchedCreditTransfers.list': {
		riskLevel: 'read',
		description:
			'Beta: the specification may still change. Retrieves a list of unmatched credit transfers for the profile. The results are paginated.',
	},
	'unmatchedCreditTransfers.match': {
		riskLevel: 'destructive',
		description:
			'To get access to this functionality, a virtual IBAN must be assigned to your webshop. We are currently rolling out virtual IBANs to our merchant base. Contact our support team or your account/sales manager to request access today. Matches an unmatched credit transfer to one or more payments, settling the funds accordingly. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'unmatchedCreditTransfers.return': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Beta: the specification may still change. Returns an unmatched credit transfer, sending the funds back to the original sender. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'wallets.requestApplePaySession': {
		riskLevel: 'write',
		description:
			"When integrating Apple Pay in your own checkout on the web, you need to provide merchant validation. This is normally done using Apple's Requesting an Apple Pay Session. The merchant validation proves to Apple that a validated merchant is calling the Apple Pay Javascript APIs. To integrate Apple Pay via Mollie, you will have to call the Mollie API instead of Apple's API. The response of this API call can then be passed as-is to the completion method, `completeMerchantValidation`. Before requesting an Apple Pay Payment Session, you must place the domain validation file on your server at: `https://[domain]/.well-known/apple-developer-merchantid-domain-association`. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'webhookEvents.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single webhook event object by its event ID. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"A webhook must have a name, an url and a list of event types. You can also create webhooks in the webhooks settings section of the Dashboard. Needs an organization access token (`access_...`); an API key is refused. The subscription's signing secret is stored on the connected account for the webhook signature check and is never returned (`webhookSecretStored`). Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a single webhook object by its webhook ID. Needs an organization access token (`access_...`); an API key is refused. The stored signing secret of the subscription is removed too. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single webhook object by its ID. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of your webhooks. If no webhook endpoints are available, the resulting array will be empty. This request should never throw an error. Needs an organization access token (`access_...`); an API key is refused.',
	},
	'webhooks.test': {
		riskLevel: 'write',
		description:
			'Sends a test event to the webhook to verify the endpoint is working as expected. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Updates the webhook. You may edit the name, url and the list of subscribed event types. Needs an organization access token (`access_...`); an API key is refused. Sends an Idempotency-Key (`idempotencyKey`, or a UUID4 Corsair makes); it comes back in the answer and in any error, so a retry with it within an hour is not done twice. Mollie keeps a key for one hour only: after that, check whether the first call went through before retrying.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof mollieEndpointsNested>;
