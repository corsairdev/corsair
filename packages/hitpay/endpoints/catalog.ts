// Generated with endpoints/operation-types.ts from HitPay's OpenAPI spec:
// one entry per operation in hitpay-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { hitpaySchemaEntry } from './openapi-schema';
import { createHitPayOperation as op } from './operations';

export const hitpayEndpointsNested = {
	account: {
		getStatus: op('account.getStatus'),
	},
	balances: {
		emailTransactionsExport: op('balances.emailTransactionsExport'),
		list: op('balances.list'),
		listTransactions: op('balances.listTransactions'),
	},
	beneficiaries: {
		create: op('beneficiaries.create'),
		delete: op('beneficiaries.delete'),
		get: op('beneficiaries.get'),
		getSchema: op('beneficiaries.getSchema'),
		list: op('beneficiaries.list'),
		update: op('beneficiaries.update'),
	},
	billFiles: {
		upload: op('billFiles.upload'),
	},
	bills: {
		cancel: op('bills.cancel'),
		create: op('bills.create'),
		get: op('bills.get'),
		list: op('bills.list'),
		update: op('bills.update'),
	},
	charges: {
		get: op('charges.get'),
		list: op('charges.list'),
		listPaymentAttempts: op('charges.listPaymentAttempts'),
		listSucceededForExport: op('charges.listSucceededForExport'),
		printReceipt: op('charges.printReceipt'),
	},
	coupons: {
		create: op('coupons.create'),
		delete: op('coupons.delete'),
		get: op('coupons.get'),
		list: op('coupons.list'),
		update: op('coupons.update'),
		updateFields: op('coupons.updateFields'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	invoices: {
		create: op('invoices.create'),
		delete: op('invoices.delete'),
		list: op('invoices.list'),
		update: op('invoices.update'),
	},
	locations: {
		create: op('locations.create'),
		delete: op('locations.delete'),
		get: op('locations.get'),
		list: op('locations.list'),
		setActive: op('locations.setActive'),
		update: op('locations.update'),
	},
	notifications: {
		list: op('notifications.list'),
		update: op('notifications.update'),
	},
	orders: {
		create: op('orders.create'),
		delete: op('orders.delete'),
		get: op('orders.get'),
		list: op('orders.list'),
		update: op('orders.update'),
	},
	paymentAttempts: {
		get: op('paymentAttempts.get'),
	},
	paymentRequests: {
		create: op('paymentRequests.create'),
		delete: op('paymentRequests.delete'),
		get: op('paymentRequests.get'),
		list: op('paymentRequests.list'),
		update: op('paymentRequests.update'),
	},
	payouts: {
		get: op('payouts.get'),
		list: op('payouts.list'),
		listCharges: op('payouts.listCharges'),
		mock: op('payouts.mock'),
	},
	plans: {
		create: op('plans.create'),
		delete: op('plans.delete'),
		get: op('plans.get'),
		list: op('plans.list'),
		update: op('plans.update'),
	},
	productCategories: {
		list: op('productCategories.list'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
	},
	readers: {
		cancel: op('readers.cancel'),
		list: op('readers.list'),
	},
	refunds: {
		create: op('refunds.create'),
		get: op('refunds.get'),
	},
	remitters: {
		create: op('remitters.create'),
		delete: op('remitters.delete'),
		get: op('remitters.get'),
		list: op('remitters.list'),
	},
	staff: {
		get: op('staff.get'),
		list: op('staff.list'),
	},
	staticQr: {
		create: op('staticQr.create'),
		delete: op('staticQr.delete'),
		get: op('staticQr.get'),
		list: op('staticQr.list'),
		update: op('staticQr.update'),
	},
	subscriptions: {
		chargeSavedMethod: op('subscriptions.chargeSavedMethod'),
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		update: op('subscriptions.update'),
	},
	transfers: {
		create: op('transfers.create'),
		estimate: op('transfers.estimate'),
		get: op('transfers.get'),
		list: op('transfers.list'),
	},
	vendors: {
		addPaymentMethod: op('vendors.addPaymentMethod'),
		create: op('vendors.create'),
		get: op('vendors.get'),
		getPaymentMethodSchema: op('vendors.getPaymentMethodSchema'),
		list: op('vendors.list'),
		listPaymentMethods: op('vendors.listPaymentMethods'),
		removePaymentMethod: op('vendors.removePaymentMethod'),
		update: op('vendors.update'),
	},
	virtualAccounts: {
		create: op('virtualAccounts.create'),
		get: op('virtualAccounts.get'),
		list: op('virtualAccounts.list'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const hitpayEndpointSchemas = {
	'account.getStatus': hitpaySchemaEntry('account.getStatus'),
	'balances.emailTransactionsExport': hitpaySchemaEntry(
		'balances.emailTransactionsExport',
	),
	'balances.list': hitpaySchemaEntry('balances.list'),
	'balances.listTransactions': hitpaySchemaEntry('balances.listTransactions'),
	'beneficiaries.create': hitpaySchemaEntry('beneficiaries.create'),
	'beneficiaries.delete': hitpaySchemaEntry('beneficiaries.delete'),
	'beneficiaries.get': hitpaySchemaEntry('beneficiaries.get'),
	'beneficiaries.getSchema': hitpaySchemaEntry('beneficiaries.getSchema'),
	'beneficiaries.list': hitpaySchemaEntry('beneficiaries.list'),
	'beneficiaries.update': hitpaySchemaEntry('beneficiaries.update'),
	'billFiles.upload': hitpaySchemaEntry('billFiles.upload'),
	'bills.cancel': hitpaySchemaEntry('bills.cancel'),
	'bills.create': hitpaySchemaEntry('bills.create'),
	'bills.get': hitpaySchemaEntry('bills.get'),
	'bills.list': hitpaySchemaEntry('bills.list'),
	'bills.update': hitpaySchemaEntry('bills.update'),
	'charges.get': hitpaySchemaEntry('charges.get'),
	'charges.list': hitpaySchemaEntry('charges.list'),
	'charges.listPaymentAttempts': hitpaySchemaEntry(
		'charges.listPaymentAttempts',
	),
	'charges.listSucceededForExport': hitpaySchemaEntry(
		'charges.listSucceededForExport',
	),
	'charges.printReceipt': hitpaySchemaEntry('charges.printReceipt'),
	'coupons.create': hitpaySchemaEntry('coupons.create'),
	'coupons.delete': hitpaySchemaEntry('coupons.delete'),
	'coupons.get': hitpaySchemaEntry('coupons.get'),
	'coupons.list': hitpaySchemaEntry('coupons.list'),
	'coupons.update': hitpaySchemaEntry('coupons.update'),
	'coupons.updateFields': hitpaySchemaEntry('coupons.updateFields'),
	'customers.create': hitpaySchemaEntry('customers.create'),
	'customers.delete': hitpaySchemaEntry('customers.delete'),
	'customers.get': hitpaySchemaEntry('customers.get'),
	'customers.list': hitpaySchemaEntry('customers.list'),
	'customers.update': hitpaySchemaEntry('customers.update'),
	'invoices.create': hitpaySchemaEntry('invoices.create'),
	'invoices.delete': hitpaySchemaEntry('invoices.delete'),
	'invoices.list': hitpaySchemaEntry('invoices.list'),
	'invoices.update': hitpaySchemaEntry('invoices.update'),
	'locations.create': hitpaySchemaEntry('locations.create'),
	'locations.delete': hitpaySchemaEntry('locations.delete'),
	'locations.get': hitpaySchemaEntry('locations.get'),
	'locations.list': hitpaySchemaEntry('locations.list'),
	'locations.setActive': hitpaySchemaEntry('locations.setActive'),
	'locations.update': hitpaySchemaEntry('locations.update'),
	'notifications.list': hitpaySchemaEntry('notifications.list'),
	'notifications.update': hitpaySchemaEntry('notifications.update'),
	'orders.create': hitpaySchemaEntry('orders.create'),
	'orders.delete': hitpaySchemaEntry('orders.delete'),
	'orders.get': hitpaySchemaEntry('orders.get'),
	'orders.list': hitpaySchemaEntry('orders.list'),
	'orders.update': hitpaySchemaEntry('orders.update'),
	'paymentAttempts.get': hitpaySchemaEntry('paymentAttempts.get'),
	'paymentRequests.create': hitpaySchemaEntry('paymentRequests.create'),
	'paymentRequests.delete': hitpaySchemaEntry('paymentRequests.delete'),
	'paymentRequests.get': hitpaySchemaEntry('paymentRequests.get'),
	'paymentRequests.list': hitpaySchemaEntry('paymentRequests.list'),
	'paymentRequests.update': hitpaySchemaEntry('paymentRequests.update'),
	'payouts.get': hitpaySchemaEntry('payouts.get'),
	'payouts.list': hitpaySchemaEntry('payouts.list'),
	'payouts.listCharges': hitpaySchemaEntry('payouts.listCharges'),
	'payouts.mock': hitpaySchemaEntry('payouts.mock'),
	'plans.create': hitpaySchemaEntry('plans.create'),
	'plans.delete': hitpaySchemaEntry('plans.delete'),
	'plans.get': hitpaySchemaEntry('plans.get'),
	'plans.list': hitpaySchemaEntry('plans.list'),
	'plans.update': hitpaySchemaEntry('plans.update'),
	'productCategories.list': hitpaySchemaEntry('productCategories.list'),
	'products.create': hitpaySchemaEntry('products.create'),
	'products.delete': hitpaySchemaEntry('products.delete'),
	'products.get': hitpaySchemaEntry('products.get'),
	'products.list': hitpaySchemaEntry('products.list'),
	'products.update': hitpaySchemaEntry('products.update'),
	'readers.cancel': hitpaySchemaEntry('readers.cancel'),
	'readers.list': hitpaySchemaEntry('readers.list'),
	'refunds.create': hitpaySchemaEntry('refunds.create'),
	'refunds.get': hitpaySchemaEntry('refunds.get'),
	'remitters.create': hitpaySchemaEntry('remitters.create'),
	'remitters.delete': hitpaySchemaEntry('remitters.delete'),
	'remitters.get': hitpaySchemaEntry('remitters.get'),
	'remitters.list': hitpaySchemaEntry('remitters.list'),
	'staff.get': hitpaySchemaEntry('staff.get'),
	'staff.list': hitpaySchemaEntry('staff.list'),
	'staticQr.create': hitpaySchemaEntry('staticQr.create'),
	'staticQr.delete': hitpaySchemaEntry('staticQr.delete'),
	'staticQr.get': hitpaySchemaEntry('staticQr.get'),
	'staticQr.list': hitpaySchemaEntry('staticQr.list'),
	'staticQr.update': hitpaySchemaEntry('staticQr.update'),
	'subscriptions.chargeSavedMethod': hitpaySchemaEntry(
		'subscriptions.chargeSavedMethod',
	),
	'subscriptions.create': hitpaySchemaEntry('subscriptions.create'),
	'subscriptions.delete': hitpaySchemaEntry('subscriptions.delete'),
	'subscriptions.get': hitpaySchemaEntry('subscriptions.get'),
	'subscriptions.list': hitpaySchemaEntry('subscriptions.list'),
	'subscriptions.update': hitpaySchemaEntry('subscriptions.update'),
	'transfers.create': hitpaySchemaEntry('transfers.create'),
	'transfers.estimate': hitpaySchemaEntry('transfers.estimate'),
	'transfers.get': hitpaySchemaEntry('transfers.get'),
	'transfers.list': hitpaySchemaEntry('transfers.list'),
	'vendors.addPaymentMethod': hitpaySchemaEntry('vendors.addPaymentMethod'),
	'vendors.create': hitpaySchemaEntry('vendors.create'),
	'vendors.get': hitpaySchemaEntry('vendors.get'),
	'vendors.getPaymentMethodSchema': hitpaySchemaEntry(
		'vendors.getPaymentMethodSchema',
	),
	'vendors.list': hitpaySchemaEntry('vendors.list'),
	'vendors.listPaymentMethods': hitpaySchemaEntry('vendors.listPaymentMethods'),
	'vendors.removePaymentMethod': hitpaySchemaEntry(
		'vendors.removePaymentMethod',
	),
	'vendors.update': hitpaySchemaEntry('vendors.update'),
	'virtualAccounts.create': hitpaySchemaEntry('virtualAccounts.create'),
	'virtualAccounts.get': hitpaySchemaEntry('virtualAccounts.get'),
	'virtualAccounts.list': hitpaySchemaEntry('virtualAccounts.list'),
	'webhookSubscriptions.create': hitpaySchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': hitpaySchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': hitpaySchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': hitpaySchemaEntry('webhookSubscriptions.list'),
	'webhookSubscriptions.update': hitpaySchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof hitpayEndpointsNested>;

export const hitpayEndpointMeta = {
	'account.getStatus': {
		riskLevel: 'read',
		description:
			'Get the account status. The operation is scoped to the business authenticated by the API key.',
	},
	'balances.emailTransactionsExport': {
		riskLevel: 'destructive',
		description:
			"Export Balance Breakdown and the exported file will be included in attachment of sending email to the business's admin email. Currenly, we only support `Adyen` provider.",
	},
	'balances.list': {
		riskLevel: 'read',
		description:
			'Get Balances. The operation is scoped to the business authenticated by the API key.',
	},
	'balances.listTransactions': {
		riskLevel: 'read',
		description:
			"Get Balance Transactions and it's only applicable for Singapore merchants with Cards (by Adyen) Balance.",
	},
	'beneficiaries.create': {
		riskLevel: 'destructive',
		description:
			'A beneficiary is a person or business receiving the funds. HitPay currently supports local beneficiaries, enabling payouts within the same country and region.',
	},
	'beneficiaries.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the specified beneficiary from the business account.',
	},
	'beneficiaries.get': {
		riskLevel: 'read',
		description:
			'Get a beneficiary by ID. The operation is scoped to the business authenticated by the API key.',
	},
	'beneficiaries.getSchema': {
		riskLevel: 'read',
		description:
			'This API returns a dynamic schema that depends on the values of certain parameters. The schema contains the fields and validation rules for each payment scenario. A payment scenario is a combination of these parameters:country, transfer_method,transfer_type, currency, holder_type and bank_swift_code. To get the final schema, you need to submit the field values and re-render the form multiple times until all the fields are completed. For example, if you submit only the country parameter, the API will return a schema with the fields for country and transfer_method. If you submit the country and transfer_method parameters, the API will return a schema with the fields for country, transfer_method, currency, and so on.',
	},
	'beneficiaries.list': {
		riskLevel: 'read',
		description:
			'Get list of beneficiaries. The operation is scoped to the business authenticated by the API key.',
	},
	'beneficiaries.update': {
		riskLevel: 'destructive',
		description:
			'we only accept to update nickname, remark and is_favourite fields.',
	},
	'billFiles.upload': {
		riskLevel: 'write',
		description:
			"Upload the invoice of a bill you are about to create: a PDF, JPG or PNG up to 10 MB. Pass the returned `id` in the bill's `attachments`. A file can be attached to one bill only, and a file no bill is created with within 24 hours is deleted.",
	},
	'bills.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a bill nobody has acted on yet: status `pending`, not funded and with no transfer. Use it to undo a wrong bill, or when the invoice is voided in your system. The bill and its invoice file are kept, and the bills it was flagged as a duplicate of are checked again. A bill awaiting approval, approved, scheduled, in compliance screening or with a transfer returns 409; cancel it in the dashboard.',
	},
	'bills.create': {
		riskLevel: 'destructive',
		description:
			'Create a bill from its data, with its invoice file uploaded first through `POST /v1/files`. The data is used as sent; the file is not read. The bill is created `pending` with source `api`, and no approval rule runs. A person sends it for approval in the dashboard, at `dashboard_url`, and the approval rules apply to that person. Paying and scheduling also happen in the dashboard. The response flags a bill that matches another bill of the business, such as the same invoice sent twice, in `is_duplicated` and `duplicates`. Send an `Idempotency-Key` header to retry safely.',
	},
	'bills.get': {
		riskLevel: 'read',
		description:
			'Get a single bill. The operation is scoped to the business authenticated by the API key.',
	},
	'bills.list': {
		riskLevel: 'read',
		description:
			"The business's bills, newest first. Without `statuses`, cancelled bills and bills still being read from a file are left out.",
	},
	'bills.update': {
		riskLevel: 'destructive',
		description:
			'Replace the data of a bill nobody has acted on yet: status `pending`, not funded and with no transfer. Any other bill returns 409; edit it in the dashboard. The invoice file cannot be changed. Send every field. `invoice_number`, `invoice_date`, `due_date`, `category_id` and `description` accept `null` to clear them.',
	},
	'charges.get': {
		riskLevel: 'read',
		description:
			'Get charge details. The operation is scoped to the business authenticated by the API key.',
	},
	'charges.list': {
		riskLevel: 'read',
		description:
			'Get all charges. The operation is scoped to the business authenticated by the API key.',
	},
	'charges.listPaymentAttempts': {
		riskLevel: 'read',
		description:
			'List the attempts made to pay the charge, newest first, including declined card payments. The list is not paginated and returns the 100 most recent attempts. A declined card does not change the charge, which stays `requires_payment_method`. Take the charge ID from the `payments` array of `GET /v1/payment-requests/{request_id}`, which lists unpaid charges too.',
	},
	'charges.listSucceededForExport': {
		riskLevel: 'read',
		description:
			'Returns succeeded charges as JSON, 100 per page, newest first. This endpoint does not return a CSV file; to get a CSV export, use the Charges export in the dashboard, which emails you a CSV.',
	},
	'charges.printReceipt': {
		riskLevel: 'destructive',
		description:
			'Print out charge and refund receipts. Applicable for Singapore merchants who use an All-in-One Terminal only.',
	},
	'coupons.create': {
		riskLevel: 'destructive',
		description:
			'Create a coupon code customers can use at checkout. Amounts are sent in major currency units and returned in minor units (cents).',
	},
	'coupons.delete': {
		riskLevel: 'destructive',
		description: 'Delete a coupon. Customers can no longer use its code.',
	},
	'coupons.get': {
		riskLevel: 'read',
		description:
			'Get a coupon, including the categories or products it applies to.',
	},
	'coupons.list': {
		riskLevel: 'read',
		description:
			"List the business's coupons, newest first. Uses page-number pagination. List items don't include `applies_to_ids`; get a single coupon for those.",
	},
	'coupons.update': {
		riskLevel: 'destructive',
		description:
			"Replace a coupon's settings. This is a full update: send every required field, even the ones that don't change (sending only some fields returns 422). Omitting `starts_at`, `ends_at`, `coupons_left` or `banner_text` keeps their current values. For `coupon_type` 2 or 3, `applies_to_ids` replaces the current list.",
	},
	'coupons.updateFields': {
		riskLevel: 'destructive',
		description:
			'Same as `PUT /v1/coupons/{coupon_id}`. Despite the method, this is not a partial update: every required field must be sent.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'This endpoint allows you to create a customer. The customer will be created with the provided details and will be returned in the response.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description: 'This endpoint allows you to delete a customer.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			"A customer is a person or a company that is registered with HitPay. This endpoint allows you to retrieve a customer's details.",
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'This endpoint allows you to retrieve all customers.',
	},
	'customers.update': {
		riskLevel: 'destructive',
		description: "This endpoint allows you to update a customer's details.",
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			'Create the invoice. The operation is scoped to the business authenticated by the API key.',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Invoice. The operation is scoped to the business authenticated by the API key.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'Get the invoice and filter.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description:
			'Update the invoice. The operation is scoped to the business authenticated by the API key.',
	},
	'locations.create': {
		riskLevel: 'write',
		description:
			'Create a new location for the authenticated business. The business is resolved from the API key or OAuth bearer token. Newly created locations are active by default.',
	},
	'locations.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a location. The location must be inactive before deletion — call `PATCH /v1/locations/{location}` with `{"active": false}` first. Deletion is blocked if the location is still active, or if it is the last remaining location.',
	},
	'locations.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single location by ID for the authenticated business. Returns `404` if the location does not exist or belongs to another business.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of locations for the authenticated business. The business is resolved from the API key (`X-BUSINESS-API-KEY`) or OAuth bearer token. Cashiers and managers only see locations assigned to them.',
	},
	'locations.setActive': {
		riskLevel: 'destructive',
		description:
			'Activate or deactivate a location. A location must be deactivated before it can be deleted. Deactivation is blocked if: - the location is the only active location, or - the location is set as the main or back-order location.',
	},
	'locations.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing location's address fields. All fields are required.",
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'Use this API to get the notification setting.',
	},
	'notifications.update': {
		riskLevel: 'destructive',
		description: 'Use this API to update the notification setting.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			'Create Order with the given data. The order will be created with a `draft` status.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Order. The operation is scoped to the business authenticated by the API key.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Get the order details. The operation is scoped to the business authenticated by the API key.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'Get and filter the orders.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		description:
			'Update the order. The operation is scoped to the business authenticated by the API key.',
	},
	'paymentAttempts.get': {
		riskLevel: 'read',
		description: 'Get one payment attempt by its ID.',
	},
	'paymentRequests.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint creates a new payment request. This is the first step of the payment flow, once you have all the details from the user and are ready to collect payment use this API to create a payment request. Since this is a server-to-server communication, if you have a mobile or Web client that communicates with your REST API, you must have a new endpoint E.g. /create-order, or reuse an existing endpoint. This endpoint will be responsible for making the payment request API call to HitPay.',
	},
	'paymentRequests.delete': {
		riskLevel: 'destructive',
		description:
			"This endpoint is to delete a specific payment request. Note: We don't allow to delete the completed payment request.",
	},
	'paymentRequests.get': {
		riskLevel: 'read',
		description:
			'This endpoint is to get the status of a specific payment request.',
	},
	'paymentRequests.list': {
		riskLevel: 'read',
		description: 'Get all payment requests.',
	},
	'paymentRequests.update': {
		riskLevel: 'destructive',
		description: 'This endpoint is to update the payment request.',
	},
	'payouts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single payout by ID. Returns 404 if the ID is not a payout for this business.',
	},
	'payouts.list': {
		riskLevel: 'read',
		description:
			"List payouts of the business's available balance to its linked bank account, newest first. This is settlement to your own bank account, not send-money transfers to third parties.",
	},
	'payouts.listCharges': {
		riskLevel: 'read',
		description:
			'List charges settled by this payout. Response shape matches `GET /v1/charges`. You can also pass `payout_id` as a query parameter on `GET /v1/charges`.',
	},
	'payouts.mock': {
		riskLevel: 'destructive',
		description:
			'Mocks a payout of the available balance so you can test `payout.created` webhooks and list charges on a payout. This is not a production payout. Sandbox only. Returns 404 in production.',
	},
	'plans.create': {
		riskLevel: 'destructive',
		description:
			'A subscription plan consists of basic information like plan name, amount, and frequency. An example of a subscription plan could be “Spotify Premium Membership” which is SGD 9.90 monthly.',
	},
	'plans.delete': {
		riskLevel: 'destructive',
		description: 'Delete the Subscription plan.',
	},
	'plans.get': {
		riskLevel: 'read',
		description:
			'Use this API to get the subscription plan details, if you need to make any changes use the Update a Subscription Plan API.',
	},
	'plans.list': {
		riskLevel: 'read',
		description: 'Use this API to get all subscription plans details.',
	},
	'plans.update': {
		riskLevel: 'destructive',
		description:
			'Use this API to update the subscription plan, changes made to the plan will not affect current subscription. If you would like to make changes to the current subscriptions use the Update Recurring Billing API.',
	},
	'productCategories.list': {
		riskLevel: 'read',
		description: 'Use this API to get all product category.',
	},
	'products.create': {
		riskLevel: 'write',
		description: 'This endpoint allows you to create a product.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		description: 'This endpoint allows you to delete a product.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'This endpoint allows you to get a product detail.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to retrieve all products. You can also filter the products by name, category, and status.',
	},
	'products.update': {
		riskLevel: 'destructive',
		description: 'This endpoint allows you to update the product.',
	},
	'readers.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel the terminal reader. The operation is scoped to the business authenticated by the API key.',
	},
	'readers.list': {
		riskLevel: 'read',
		description:
			'Get all card readers. The operation is scoped to the business authenticated by the API key.',
	},
	'refunds.create': {
		riskLevel: 'destructive',
		description: 'The API to refund the charge.',
	},
	'refunds.get': {
		riskLevel: 'read',
		description:
			'Get the refund detail. The operation is scoped to the business authenticated by the API key.',
	},
	'remitters.create': {
		riskLevel: 'destructive',
		description:
			'Create new remitter. The operation is scoped to the business authenticated by the API key.',
	},
	'remitters.delete': {
		riskLevel: 'destructive',
		description:
			'Delete remitter. The operation is scoped to the business authenticated by the API key.',
	},
	'remitters.get': {
		riskLevel: 'read',
		description:
			'Get remitter detail. The operation is scoped to the business authenticated by the API key.',
	},
	'remitters.list': {
		riskLevel: 'read',
		description:
			'Get list of remitters. The operation is scoped to the business authenticated by the API key.',
	},
	'staff.get': {
		riskLevel: 'read',
		description:
			'Get Staff Detail. The operation is scoped to the business authenticated by the API key.',
	},
	'staff.list': {
		riskLevel: 'read',
		description:
			'Get All Staffs. The operation is scoped to the business authenticated by the API key.',
	},
	'staticQr.create': {
		riskLevel: 'destructive',
		description: 'This endpoint allows you to create static QR.',
	},
	'staticQr.delete': {
		riskLevel: 'destructive',
		description: 'This endpoint allows you to delete the static QR.',
	},
	'staticQr.get': {
		riskLevel: 'read',
		description: 'This endpoint allows you to get a static QR details.',
	},
	'staticQr.list': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to get all static QR codes. The static QR codes are the QR codes that you can use to receive payments.',
	},
	'staticQr.update': {
		riskLevel: 'destructive',
		description: 'This endpoint allows you to update a static QR.',
	},
	'subscriptions.chargeSavedMethod': {
		riskLevel: 'destructive',
		description:
			'Once the card is saved you can charged the card anytime using the charge API.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Once your customer has decided to start the subscription this endpoint will create the recurring billing request. Since this is a server-to-server communication, if you have a mobile or Web client that communicates with your REST API, you must have a new endpoint E.g. /create-subscription or reuse an existing endpoint. This endpoint will be responsible for making the recurring billing API call to HitPay.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Use this API to cancel the recurring billing subscription.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Use this API to get the detail of recurring billing with a saved card. If the card is saved the response will have the card details (The last 4 digits and card brand). You can use the card details to display it to the users so they are aware of which card is saved and give them the option to change the card by navigating to the “url”.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'Use this API to get the a list of all recurring billings.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Use this API to update the recurring billing, any changes made to the cycle will only be effective at the end of the current cycle.',
	},
	'transfers.create': {
		riskLevel: 'destructive',
		description:
			'Create a new transfer. The operation is scoped to the business authenticated by the API key.',
	},
	'transfers.estimate': {
		riskLevel: 'read',
		description:
			'Estimates transfer amounts and fees without initiating a transfer.',
	},
	'transfers.get': {
		riskLevel: 'read',
		description:
			'Get transfer by ID. The operation is scoped to the business authenticated by the API key.',
	},
	'transfers.list': {
		riskLevel: 'read',
		description:
			'Get list of transfers. The operation is scoped to the business authenticated by the API key.',
	},
	'vendors.addPaymentMethod': {
		riskLevel: 'destructive',
		description:
			'Send the fields the payment method schema lists. The first payment method of a vendor becomes its primary one. Send an `Idempotency-Key` header to retry safely.',
	},
	'vendors.create': {
		riskLevel: 'destructive',
		description:
			'Create a Bill Pay vendor. Send an `Idempotency-Key` header to retry safely.',
	},
	'vendors.get': {
		riskLevel: 'read',
		description:
			'Get a single vendor. The operation is scoped to the business authenticated by the API key.',
	},
	'vendors.getPaymentMethodSchema': {
		riskLevel: 'read',
		description:
			'The fields a vendor payment method needs for a country, currency and transfer method. Send the values you have so far; the response lists every remaining field to collect, with its label, type and validation rules — the same shape as `POST /v1/beneficiaries/schema`.',
	},
	'vendors.list': {
		riskLevel: 'read',
		description:
			"List the business's Bill Pay vendors, newest first. The business is resolved from the API key (`X-BUSINESS-API-KEY`) or OAuth bearer token. Needs a business with Bill Pay enabled.",
	},
	'vendors.listPaymentMethods': {
		riskLevel: 'read',
		description:
			"A vendor's payment methods. Account numbers are cut to their last 4 characters.",
	},
	'vendors.removePaymentMethod': {
		riskLevel: 'destructive',
		description:
			"The vendor's primary payment method, and one an open bill pays to, cannot be removed.",
	},
	'vendors.update': {
		riskLevel: 'destructive',
		description:
			'Send only the fields to change. Set `status` to `archived` to archive the vendor, or to `active` to restore it.',
	},
	'virtualAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a virtual account for the business in the bank country given by `bank_country`. HitPay picks the bank that serves that location. The locations a business can request depend on the business\'s own country: | Business country | `bank_country` | Currencies received | |---|---|---| | `sg` | `sg` | SGD, USD, EUR, GBP, CAD, CHF, CNH, CNY, HKD, NOK, NZD, SEK | | `sg` | `ph` | PHP | | `sg` | `gb` | GBP, EUR | | `sg` | `dk` | EUR | | `sg` | `lu` | EUR | | `ph` | `ph` | PHP | | `au` | `au` | AUD | The payment provider serving the location must have completed onboarding for the business, or the request returns 400. For `sg` and `ph` the business enables it under Settings > Payment Methods. HitPay sets up the provider for `gb`, `dk`, `lu` and `au`. A business can hold one virtual account per location. If one already exists, the request returns 409 Conflict. The business must have payments enabled. Migration note: `bank_country` is required. A request without it used to create the default virtual account for the business\'s country. It now returns 422. To keep the old behaviour, send the business\'s own country, for example `{"bank_country": "sg"}` for a Singapore business.',
	},
	'virtualAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve detailed information about a specific virtual account.',
	},
	'virtualAccounts.list': {
		riskLevel: 'read',
		description:
			'Retrieve the list of virtual accounts for a business. Results are paginated using cursor-based pagination and ordered by creation date (newest first).',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to create a webhook event. The webhook event will listen to the event types that you specify and send a POST request to the URL that you specify.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows you to delete a webhook event. You can use the `webhook_event_id` to delete the webhook event.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			"This endpoint allows you to get a webhook event's details. You can use the `webhook_event_id` to get the webhook event's details.",
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to get all webhook events. The webhook event will listen to the event types that you specify and send a POST request to the URL that you specify.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			"This endpoint allows you to update a webhook event. You can use the `webhook_event_id` to update the webhook event's details.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hitpayEndpointsNested>;
