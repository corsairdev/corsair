// Generated with endpoints/operation-types.ts from Maxio's OpenAPI spec:
// one entry per operation in maxio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { maxioSchemaEntry } from './openapi-schema';
import { createMaxioOperation as op } from './operations';

export const maxioEndpointsNested = {
	components: {
		archive: op('components.archive'),
		createMetered: op('components.createMetered'),
		createOnOff: op('components.createOnOff'),
		createQuantityBased: op('components.createQuantityBased'),
		get: op('components.get'),
		list: op('components.list'),
		listForFamily: op('components.listForFamily'),
		update: op('components.update'),
	},
	coupons: {
		archive: op('coupons.archive'),
		create: op('coupons.create'),
		findByCode: op('coupons.findByCode'),
		get: op('coupons.get'),
		list: op('coupons.list'),
		update: op('coupons.update'),
		validate: op('coupons.validate'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		findByReference: op('customers.findByReference'),
		get: op('customers.get'),
		list: op('customers.list'),
		listSubscriptions: op('customers.listSubscriptions'),
		update: op('customers.update'),
	},
	events: {
		count: op('events.count'),
		list: op('events.list'),
		listForSubscription: op('events.listForSubscription'),
	},
	invoices: {
		create: op('invoices.create'),
		delete: op('invoices.delete'),
		get: op('invoices.get'),
		getCreditNote: op('invoices.getCreditNote'),
		issue: op('invoices.issue'),
		list: op('invoices.list'),
		listCreditNotes: op('invoices.listCreditNotes'),
		listEvents: op('invoices.listEvents'),
		recordBulkPayment: op('invoices.recordBulkPayment'),
		recordPayment: op('invoices.recordPayment'),
		refund: op('invoices.refund'),
		send: op('invoices.send'),
		update: op('invoices.update'),
		void: op('invoices.void'),
	},
	paymentProfiles: {
		create: op('paymentProfiles.create'),
		delete: op('paymentProfiles.delete'),
		get: op('paymentProfiles.get'),
		list: op('paymentProfiles.list'),
		setDefaultSubscriptionProfile: op(
			'paymentProfiles.setDefaultSubscriptionProfile',
		),
		update: op('paymentProfiles.update'),
	},
	productFamilies: {
		create: op('productFamilies.create'),
		get: op('productFamilies.get'),
		list: op('productFamilies.list'),
		listProducts: op('productFamilies.listProducts'),
	},
	products: {
		archive: op('products.archive'),
		create: op('products.create'),
		get: op('products.get'),
		getByHandle: op('products.getByHandle'),
		list: op('products.list'),
		update: op('products.update'),
	},
	sites: {
		clearSite: op('sites.clearSite'),
		get: op('sites.get'),
		list: op('sites.list'),
	},
	subscriptions: {
		activate: op('subscriptions.activate'),
		applyCoupons: op('subscriptions.applyCoupons'),
		cancel: op('subscriptions.cancel'),
		cancelDunning: op('subscriptions.cancelDunning'),
		create: op('subscriptions.create'),
		findByReference: op('subscriptions.findByReference'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		override: op('subscriptions.override'),
		pause: op('subscriptions.pause'),
		preview: op('subscriptions.preview'),
		previewRenewal: op('subscriptions.previewRenewal'),
		purge: op('subscriptions.purge'),
		reactivate: op('subscriptions.reactivate'),
		removeCoupon: op('subscriptions.removeCoupon'),
		resume: op('subscriptions.resume'),
		retry: op('subscriptions.retry'),
		scheduleCancellation: op('subscriptions.scheduleCancellation'),
		scheduleResumption: op('subscriptions.scheduleResumption'),
		undoScheduledCancellation: op('subscriptions.undoScheduledCancellation'),
		update: op('subscriptions.update'),
		updatePrepaidConfiguration: op('subscriptions.updatePrepaidConfiguration'),
	},
	webhooks: {
		createEndpoint: op('webhooks.createEndpoint'),
		enable: op('webhooks.enable'),
		list: op('webhooks.list'),
		listEndpoints: op('webhooks.listEndpoints'),
		replay: op('webhooks.replay'),
		updateEndpoint: op('webhooks.updateEndpoint'),
	},
} as const;

export const maxioEndpointSchemas = {
	'components.archive': maxioSchemaEntry('components.archive'),
	'components.createMetered': maxioSchemaEntry('components.createMetered'),
	'components.createOnOff': maxioSchemaEntry('components.createOnOff'),
	'components.createQuantityBased': maxioSchemaEntry(
		'components.createQuantityBased',
	),
	'components.get': maxioSchemaEntry('components.get'),
	'components.list': maxioSchemaEntry('components.list'),
	'components.listForFamily': maxioSchemaEntry('components.listForFamily'),
	'components.update': maxioSchemaEntry('components.update'),
	'coupons.archive': maxioSchemaEntry('coupons.archive'),
	'coupons.create': maxioSchemaEntry('coupons.create'),
	'coupons.findByCode': maxioSchemaEntry('coupons.findByCode'),
	'coupons.get': maxioSchemaEntry('coupons.get'),
	'coupons.list': maxioSchemaEntry('coupons.list'),
	'coupons.update': maxioSchemaEntry('coupons.update'),
	'coupons.validate': maxioSchemaEntry('coupons.validate'),
	'customers.create': maxioSchemaEntry('customers.create'),
	'customers.delete': maxioSchemaEntry('customers.delete'),
	'customers.findByReference': maxioSchemaEntry('customers.findByReference'),
	'customers.get': maxioSchemaEntry('customers.get'),
	'customers.list': maxioSchemaEntry('customers.list'),
	'customers.listSubscriptions': maxioSchemaEntry(
		'customers.listSubscriptions',
	),
	'customers.update': maxioSchemaEntry('customers.update'),
	'events.count': maxioSchemaEntry('events.count'),
	'events.list': maxioSchemaEntry('events.list'),
	'events.listForSubscription': maxioSchemaEntry('events.listForSubscription'),
	'invoices.create': maxioSchemaEntry('invoices.create'),
	'invoices.delete': maxioSchemaEntry('invoices.delete'),
	'invoices.get': maxioSchemaEntry('invoices.get'),
	'invoices.getCreditNote': maxioSchemaEntry('invoices.getCreditNote'),
	'invoices.issue': maxioSchemaEntry('invoices.issue'),
	'invoices.list': maxioSchemaEntry('invoices.list'),
	'invoices.listCreditNotes': maxioSchemaEntry('invoices.listCreditNotes'),
	'invoices.listEvents': maxioSchemaEntry('invoices.listEvents'),
	'invoices.recordBulkPayment': maxioSchemaEntry('invoices.recordBulkPayment'),
	'invoices.recordPayment': maxioSchemaEntry('invoices.recordPayment'),
	'invoices.refund': maxioSchemaEntry('invoices.refund'),
	'invoices.send': maxioSchemaEntry('invoices.send'),
	'invoices.update': maxioSchemaEntry('invoices.update'),
	'invoices.void': maxioSchemaEntry('invoices.void'),
	'paymentProfiles.create': maxioSchemaEntry('paymentProfiles.create'),
	'paymentProfiles.delete': maxioSchemaEntry('paymentProfiles.delete'),
	'paymentProfiles.get': maxioSchemaEntry('paymentProfiles.get'),
	'paymentProfiles.list': maxioSchemaEntry('paymentProfiles.list'),
	'paymentProfiles.setDefaultSubscriptionProfile': maxioSchemaEntry(
		'paymentProfiles.setDefaultSubscriptionProfile',
	),
	'paymentProfiles.update': maxioSchemaEntry('paymentProfiles.update'),
	'productFamilies.create': maxioSchemaEntry('productFamilies.create'),
	'productFamilies.get': maxioSchemaEntry('productFamilies.get'),
	'productFamilies.list': maxioSchemaEntry('productFamilies.list'),
	'productFamilies.listProducts': maxioSchemaEntry(
		'productFamilies.listProducts',
	),
	'products.archive': maxioSchemaEntry('products.archive'),
	'products.create': maxioSchemaEntry('products.create'),
	'products.get': maxioSchemaEntry('products.get'),
	'products.getByHandle': maxioSchemaEntry('products.getByHandle'),
	'products.list': maxioSchemaEntry('products.list'),
	'products.update': maxioSchemaEntry('products.update'),
	'sites.clearSite': maxioSchemaEntry('sites.clearSite'),
	'sites.get': maxioSchemaEntry('sites.get'),
	'sites.list': maxioSchemaEntry('sites.list'),
	'subscriptions.activate': maxioSchemaEntry('subscriptions.activate'),
	'subscriptions.applyCoupons': maxioSchemaEntry('subscriptions.applyCoupons'),
	'subscriptions.cancel': maxioSchemaEntry('subscriptions.cancel'),
	'subscriptions.cancelDunning': maxioSchemaEntry(
		'subscriptions.cancelDunning',
	),
	'subscriptions.create': maxioSchemaEntry('subscriptions.create'),
	'subscriptions.findByReference': maxioSchemaEntry(
		'subscriptions.findByReference',
	),
	'subscriptions.get': maxioSchemaEntry('subscriptions.get'),
	'subscriptions.list': maxioSchemaEntry('subscriptions.list'),
	'subscriptions.override': maxioSchemaEntry('subscriptions.override'),
	'subscriptions.pause': maxioSchemaEntry('subscriptions.pause'),
	'subscriptions.preview': maxioSchemaEntry('subscriptions.preview'),
	'subscriptions.previewRenewal': maxioSchemaEntry(
		'subscriptions.previewRenewal',
	),
	'subscriptions.purge': maxioSchemaEntry('subscriptions.purge'),
	'subscriptions.reactivate': maxioSchemaEntry('subscriptions.reactivate'),
	'subscriptions.removeCoupon': maxioSchemaEntry('subscriptions.removeCoupon'),
	'subscriptions.resume': maxioSchemaEntry('subscriptions.resume'),
	'subscriptions.retry': maxioSchemaEntry('subscriptions.retry'),
	'subscriptions.scheduleCancellation': maxioSchemaEntry(
		'subscriptions.scheduleCancellation',
	),
	'subscriptions.scheduleResumption': maxioSchemaEntry(
		'subscriptions.scheduleResumption',
	),
	'subscriptions.undoScheduledCancellation': maxioSchemaEntry(
		'subscriptions.undoScheduledCancellation',
	),
	'subscriptions.update': maxioSchemaEntry('subscriptions.update'),
	'subscriptions.updatePrepaidConfiguration': maxioSchemaEntry(
		'subscriptions.updatePrepaidConfiguration',
	),
	'webhooks.createEndpoint': maxioSchemaEntry('webhooks.createEndpoint'),
	'webhooks.enable': maxioSchemaEntry('webhooks.enable'),
	'webhooks.list': maxioSchemaEntry('webhooks.list'),
	'webhooks.listEndpoints': maxioSchemaEntry('webhooks.listEndpoints'),
	'webhooks.replay': maxioSchemaEntry('webhooks.replay'),
	'webhooks.updateEndpoint': maxioSchemaEntry('webhooks.updateEndpoint'),
} satisfies RequiredPluginEndpointSchemas<typeof maxioEndpointsNested>;

export const maxioEndpointMeta = {
	'components.archive': {
		riskLevel: 'destructive',
		description:
			'Archives the component; all current subscribers will continue to be charged as usual.',
	},
	'components.createMetered': {
		riskLevel: 'destructive',
		description:
			'Creates a metered component definition under the specified product family. A metered component can then be added and “allocated” for a subscription. Metered components are used to bill for any type of unit that resets to 0 at the end of the billing period (think daily Google Ads clicks or monthly cell phone minutes). This is most commonly associated with usage-based billing and many other pricing schemes. Note that this is different from recurring quantity-based components, which DO NOT reset to zero at the start of every billing period. If you want to bill for a quantity of something that does not change unless you change it, then you want quantity components, instead.',
	},
	'components.createOnOff': {
		riskLevel: 'destructive',
		description:
			'Creates an On/Off component definition under the specified product family. An On/Off component can then be added and “allocated” for a subscription. On/off components are used for any flat fee, recurring add on (think $99/month for tech support or a flat add on shipping fee). For more information on components, see our documentation here (https://docs.maxio. com/billing/catalog/products/understand-products). If you have the new [Catalog experience](page:help/announcements/2026-announcements#new-catalog- experience-and-terminology) enabled, taxable components must include a non-blank `tax_code`. Sending `"tax_code": ""` returns `422`.',
	},
	'components.createQuantityBased': {
		riskLevel: 'destructive',
		description:
			'Creates a Quantity Based component definition under the specified product family. A Quantity Based component can then be added and “allocated” for a subscription. When defining a Quantity Based component, you can choose one of two types:.',
	},
	'components.get': {
		riskLevel: 'read',
		description:
			"Returns information regarding a component from a specific product family. You can read the component by either the component's id or handle. When using the handle, it must be prefixed with `handle:`.",
	},
	'components.list': {
		riskLevel: 'read',
		description: 'Lists components for a site.',
	},
	'components.listForFamily': {
		riskLevel: 'read',
		description: 'Lists components for a particular product family.',
	},
	'components.update': {
		riskLevel: 'destructive',
		description:
			'Updates a component. You may read the component by either the component\'s id or handle. When using the handle, it must be prefixed with `handle:`. If you have the new [Catalog experience](page:help/announcements/2026-announcements#new-catalog- experience-and-terminology) enabled, taxable components must include a non-blank `tax_code`. Sending `"tax_code": ""` returns `422`.',
	},
	'coupons.archive': {
		riskLevel: 'destructive',
		description:
			'Archives a coupon, making it unavailable for future use while remaining active on existing subscriptions. Archiving makes that Coupon unavailable for future use, but allows it to remain attached and functional on existing Subscriptions that are using it. The `archived_at` date and time will be assigned.',
	},
	'coupons.create': {
		riskLevel: 'destructive',
		description:
			'Creates a coupon under the specified product family. You can create either a flat amount coupon, by specifying `amount_in_cents`, or percentage coupon by specifying `percentage`. See Apply Coupons to Subscriptions (https://docs.maxio.com/billing/catalog/coupons/apply-coupons-to- subscriptions) for information on applying a coupon to a subscription in the Advanced Billing UI.',
	},
	'coupons.findByCode': {
		riskLevel: 'read',
		description:
			'Searches for a coupon by code. If you have more than one product family and if the coupon you are trying to find does not belong to the default product family in your site, you need to specify (either in the URL or as a query string param) the `product_family_id`.',
	},
	'coupons.get': {
		riskLevel: 'read',
		description:
			'Returns a coupon by its system-assigned ID. You must identify the Coupon in this call by the ID parameter assigned to it. If instead you would like to find a Coupon using a Coupon code, use the [Find Coupon]($e/Coupons/findCoupon) endpoint. If the coupon is set to `use_site_exchange_rate: true`, it returns pricing based on the current exchange rate. If the flag is set to false, it returns all of the defined prices for each currency.',
	},
	'coupons.list': {
		riskLevel: 'read',
		description: 'Lists coupons for a site.',
	},
	'coupons.update': {
		riskLevel: 'destructive',
		description:
			'Updates a coupon. You can restrict a coupon to only apply to specific products / components by optionally passing in hashes of `restricted_products` and/or `restricted_components` in the format: `{ "<product/component_id>": boolean_value }`.',
	},
	'coupons.validate': {
		riskLevel: 'read',
		description:
			'Verifies whether a specific coupon code is valid. This method is useful for validating coupon codes that are entered by a customer. If you have more than one product family and if the coupon you are validating does not belong to the first product family in your site, you need to specify the product family, either in the URL or as a query string param. This can be done by supplying the id or the handle in the `handle:my-family` format. Supplying the `product_family_handle` in the URL: ``` https://<subdomain>.chargify.com/product_families/handle:<product_family_handle>/coupons/validate. <format>?code=<coupon_code> ``` Supplying the `product_family_id` as a query parameter: ``` https://<subdomain>.chargify.com/coupons/validate.<format>? code=<coupon_code>&product_family_id=<id> ```.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Creates a new customer; can also be created alongside a new subscription. The only validation restriction is that you can only create one customer for a given reference value. If provided, the `reference` value must be unique. It represents a unique identifier for the customer from your own app, i.e. the customer’s ID. This allows you to retrieve a given customer via a piece of shared information. Alternatively, you can choose to leave `reference` blank, and store the system-assigned unique ID for the customer, which is in the `id` attribute. For more information, see Customer Details (https://docs.maxio. com/billing/subscriptions/customers/view-customer-information).',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the customer.',
	},
	'customers.findByReference': {
		riskLevel: 'read',
		description:
			'Returns a customer by their unique reference ID. It will return a single match.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Retrieves the Customer properties by Advanced Billing-generated Customer ID.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'Lists all customers associated with your site, or filters results using the search parameter.',
	},
	'customers.listSubscriptions': {
		riskLevel: 'read',
		description:
			"Lists all subscriptions that belong to a customer. If you have the new [Catalog experience](page:help/announcements/2026-announcements#new-catalog- experience-and-terminology) enabled, subscriptions no longer require an associated product. For subscriptions without an associated product, 'product', 'product_price_point_id', and 'product_price_point_type' are returned as 'null'.",
	},
	'customers.update': {
		riskLevel: 'destructive',
		description: 'Updates the customer.',
	},
	'events.count': {
		riskLevel: 'read',
		description:
			'Returns the total count of events for a given site. If you’re using the [enhanced Catalog experience](page:help/announcements/2026-announcements#new- catalog-experience-and-terminology), you’ll see updated naming in webhook events and messages. Event name changes: - subscription_product_change → subscription_plan_change - component_allocation_change → allocation_change - component_billing_date_change → product_billing_date_change Message updates: - “Successful payment for allocation changes to Product on Subscription” - “Failed payment for allocation changes to Product on Subscription” - “Plan changed on Subscription from previous plan to new plan”.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Lists events for a site. Events include various activity that happens around a Site. This information is especially useful to track down issues that arise when subscriptions are not created due to errors. Within the UI, Events are referred to as Site Activity. For more information, see Site Activity (https://docs.maxio.com/configuration/advanced-billing/sites/site-activity). Use query string filters to narrow down results. You can use the `filter` parameter to filter by event key.',
	},
	'events.listForSubscription': {
		riskLevel: 'read',
		description: 'Lists events for a subscription.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description: 'Creates an ad hoc invoice.',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		description: 'Deletes an ad hoc invoice while it is in the `draft` state.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Returns the details for an invoice.',
	},
	'invoices.getCreditNote': {
		riskLevel: 'read',
		description: 'Returns the details for a credit note.',
	},
	'invoices.issue': {
		riskLevel: 'destructive',
		description:
			'Issues an invoice that is in "pending" or "draft" status. For example, you can issue an invoice that was created when allocating new quantity on a component and using "accrue charges" option. You cannot issue a pending child invoice that was created for a member subscription in a group. For Remittance subscriptions, the invoice will go into "open" status and payment won\'t be attempted. The value for `on_failed_payment` would be rejected if sent. Any prepayments or service credits that exist on the subscription will be automatically applied. Additionally, if the setting is enabled, an email will be sent for the issued invoice. For Automatic subscriptions, prepayments and service credits will apply to the invoice before payment is attempted. On successful payment, the invoice will go into "paid" status and email will be sent to the customer (if setting applies). When payment fails, the next event depends on the `on_failed_payment` value: - `leave_open_invoice` - prepayments and credits applied to invoice; invoice status set to "open"; email sent to the customer for the issued invoice (if setting applies); payment failure recorded in the invoice history. This is the default option. - `rollback_to_pending` - prepayments and credits not applied; invoice remains in "pending" status; no email sent to the customer; payment failure recorded in the invoice history. - `initiate_dunning` - prepayments and credits applied to the invoice; invoice status set to "open"; email sent to the customer for the issued invoice (if setting applies); payment failure recorded in the invoice history; subscription will most likely go into "past_due" or "canceled" state (depending upon net terms and dunning settings).',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Lists invoices for a site. By default, invoices returned on the index will only include totals, not detailed breakdowns for `line_items`, `discounts`, `taxes`, `credits`, `payments`, `custom_fields`, or `refunds`. To include breakdowns, pass the specific field as a key in the query with a value set to `true`.',
	},
	'invoices.listCreditNotes': {
		riskLevel: 'read',
		description:
			'Lists credit notes for a site. Credit Notes are like inverse invoices. They reduce the amount a customer owes. By default, the credit notes returned by this endpoint will exclude the arrays of `line_items`, `discounts`, `taxes`, `applications`, or `refunds`. To include these arrays, pass the specific field as a key in the query with a value set to `true`.',
	},
	'invoices.listEvents': {
		riskLevel: 'read',
		description:
			'Lists invoice events for a site. Each event contains event "data" (such as an applied payment) as well as a snapshot of the `invoice` at the time of event completion. Exposed event types are: + issue_invoice + apply_credit_note + apply_payment + refund_invoice + void_invoice + void_remainder + backport_invoice + change_invoice_status + change_invoice_collection_method + remove_payment + failed_payment + apply_debit_note + create_debit_note + change_chargeback_status Invoice events are returned in ascending order. If both a `since_date` and `since_id` are provided in request parameters, the `since_date` will be used. Note - invoice events that occurred prior to 09/05/2018 __will not__ contain an `invoice` snapshot.',
	},
	'invoices.recordBulkPayment': {
		riskLevel: 'destructive',
		description:
			'Records an external payment against multiple invoices. To apply a payment to multiple invoices, at minimum, specify the `amount` and `applications` (i.e., `invoice_uid` and `amount`) details. Note that the invoice payment amounts must be greater than 0. Total amount must be greater or equal to invoices payment amount sum.',
	},
	'invoices.recordPayment': {
		riskLevel: 'destructive',
		description:
			'Applies a payment of a given type against a specific invoice. If you would like to apply a payment across multiple invoices, you can use the [Record Payment for Multiple Invoices]($e/Invoices/recordPaymentForMultipleInvoices) endpoint.',
	},
	'invoices.refund': {
		riskLevel: 'destructive',
		description: 'Refunds an invoice, segment, or consolidated invoice.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description:
			'Sends an invoice to the customer via email. This endpoint supports the delivery of both ad-hoc and automatically generated invoices. Additionally, this endpoint supports email delivery to direct recipients, carbon-copy (cc) recipients, and blind carbon-copy (bcc) recipients.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description: 'Updates an ad hoc invoice while it is in the `draft` state.',
	},
	'invoices.void': {
		riskLevel: 'destructive',
		description:
			'Voids any invoice with the "open" or "canceled" status. It will also allow voiding of an invoice with the "pending" status if it is not a consolidated invoice.',
	},
	'paymentProfiles.create': {
		riskLevel: 'destructive',
		description:
			'Creates a payment profile for a customer. When you create a new payment profile for a customer via the API, it does not automatically make the profile current for any of the customer’s subscriptions. To use the payment profile as the default, you must set it explicitly for the subscription or subscription group. Select an option from the Request Examples drop-down on the right side of the portal to see examples of common scenarios for creating payment profiles. Do not use real card information for testing. See the Sites articles that cover testing your site setup (https://docs.maxio.com/configuration/advanced-billing/sites/testing-overview) for more details on testing in your sandbox. Note that collecting and sending raw card details in production requires [PCI compliance](https: //docs.maxio.com/configuration/compliance/understand-pci-compliance) on your end. If your business is not PCI compliant, use Maxio.js (formerly Chargify.js) (https://docs.maxio. com/configuration/advanced-billing/maxiojs-formerly-chargifyjs/understand-maxiojs) to collect credit card or bank account information. See the following articles to learn more about subscriptions and payments: + Subscriber Payment Details (https://docs.maxio.com/getting-started/maxio-platform-basics/advanced- billing-overview-and-resources/subscription-summary-tabs/managing-payment-methods) + Self Service Pages (https://docs.maxio.com/billing/public-pages/understand-self-service-pages) (Allows credit card updates by Subscriber) + Public Signup Pages payment settings (https://docs.maxio.com/selling/public-signup- pages/individual-page-settings) + Taxes (https://developers.chargify.com/docs/developer-docs/d2e9e34db740e-signups#taxes) + Maxio.js (formerly Chargify.js) (https://docs.maxio.com/configuration/advanced-billing/maxiojs- formerly-chargifyjs/understand-maxiojs) + Maxio.js with GoCardless - minimal example (https://docs.maxio.com/configuration/advanced- billing/maxiojs-formerly-chargifyjs/review-maxiojs-form-examples#minimal-example-with-direct-debit- gocardless-gateway) + Maxio.js with GoCardless - full example (https://docs.maxio.com/configuration/advanced- billing/maxiojs-formerly-chargifyjs/review-maxiojs-form-examples#full-example-with-direct-debit- gocardless-gateway) + Maxio.js with Stripe Direct Debit - minimal example (https://docs.maxio. com/configuration/advanced-billing/maxiojs-formerly-chargifyjs/review-maxiojs-form-examples#minimal- example-with-sepa-becs-or-bacs-direct-debit-stripe-gateway) + Maxio.js with Stripe Direct Debit - full example (https://docs.maxio. com/configuration/advanced-billing/maxiojs-formerly-chargifyjs/review-maxiojs-form-examples#full- example-with-sepa-direct-debit-stripe-gateway) + Maxio.js with Stripe BECS Direct Debit - minimal example (https://developers.chargify. com/docs/developer-docs/ZG9jOjE0NjAzNDIy-examples#minimal-example-with-sepa-or-becs-direct-debit- stripe-gateway) + Maxio.js with Stripe BECS Direct Debit - full example (https://developers.chargify. com/docs/developer-docs/ZG9jOjE0NjAzNDIy-examples#full-example-with-sepa-direct-debit-stripe- gateway) + Full documentation on GoCardless (https://docs.maxio.com/payments/additional-gateways/supported- payment-methods/direct-debit/gocardless) + Full documentation on Stripe SEPA Direct Debit (https://docs.maxio.com/payments/additional- gateways/supported-payment-methods/direct-debit/stripe-sepa-and-becs-direct-debit) + Full documentation on Stripe BECS Direct Debit (https://docs.maxio.com/payments/additional- gateways/supported-payment-methods/direct-debit/stripe-sepa-and-becs-direct-debit) + Full documentation on Stripe BACS Direct Debit (https://docs.maxio.com/payments/additional- gateways/supported-payment-methods/direct-debit/stripe-sepa-and-becs-direct-debit).',
	},
	'paymentProfiles.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an unused payment profile. If the payment profile is in use by one or more subscriptions or groups, an error message is returned.',
	},
	'paymentProfiles.get': {
		riskLevel: 'read',
		description:
			'Returns a payment profile identified by its unique ID. Note that a different JSON object will be returned if the card method on file is a bank account.',
	},
	'paymentProfiles.list': {
		riskLevel: 'read',
		description:
			'Lists all active payment profiles for a site, or for one customer within a site. If no payment profiles are found, this endpoint returns an empty array.',
	},
	'paymentProfiles.setDefaultSubscriptionProfile': {
		riskLevel: 'destructive',
		description:
			'Changes the default payment profile on the subscription to the existing payment profile with the specified ID. You must elect to change the existing payment profile to a new payment profile ID in order to receive a satisfactory response from this endpoint.',
	},
	'paymentProfiles.update': {
		riskLevel: 'destructive',
		description: 'Updates a payment profile.',
	},
	'productFamilies.create': {
		riskLevel: 'write',
		description:
			'Creates a Product Family within your site. Full documentation on how Product Families operate within the Advanced Billing UI can be located here (https://docs.maxio.com/billing/catalog/plans/organize-product-families).',
	},
	'productFamilies.get': {
		riskLevel: 'read',
		description:
			'Retrieves a Product Family via the `product_family_id`. The response will contain a Product Family object. The product family can be specified either with the id number, or with the `handle:my-family` format.',
	},
	'productFamilies.list': {
		riskLevel: 'read',
		description: 'Lists Product Families for a site.',
	},
	'productFamilies.listProducts': {
		riskLevel: 'read',
		description: 'Retrieves a list of Products belonging to a Product Family.',
	},
	'products.archive': {
		riskLevel: 'destructive',
		description:
			'Archives the product. All current subscribers will be unaffected; their subscription/purchase will continue to be charged monthly. This will restrict the option to chose the product for purchase via the Billing Portal, as well as disable Public Signup Pages for the product.',
	},
	'products.create': {
		riskLevel: 'destructive',
		description:
			"Creates a product in your site. If you have the new [Catalog experience](page:help/announcements/2026-announcements#new-catalog- experience-and-terminology) enabled, the `auto_create_signup_page` parameter is not supported. If `auto_create_signup_page` is included (with any value) an error is returned. For more information, see: + Products Overview (https://docs.maxio.com/billing/catalog/plans/understand-plans) + Changing a Subscription's Product (https://docs.maxio. com/billing/subscriptions/management/subscription-actions/understand-upgrade-and-downgrade- scenarios).",
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Reads the current details of a product.',
	},
	'products.getByHandle': {
		riskLevel: 'read',
		description: 'Retrieves a Product object by its `api_handle`.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'Lists products belonging to a site.',
	},
	'products.update': {
		riskLevel: 'destructive',
		description: 'Updates aspects of an existing product.',
	},
	'sites.clearSite': {
		riskLevel: 'destructive',
		description:
			'Clears all data from a test site asynchronously. This call is asynchronous and there may be a delay before the site data is fully deleted. If you are clearing site data for an automated test, you will need to build in a delay and/or check that there are no products, etc., in the site before proceeding.',
	},
	'sites.get': {
		riskLevel: 'read',
		description:
			'Retrieves site data. For more information, see Sites (https://docs.maxio.com/configuration/advanced-billing/sites/sites- overview) in the product documentation. Specifically, the Clearing Site Data (https://docs.maxio. com/configuration/advanced-billing/sites/clearing-site-data) section is relevant to this endpoint.',
	},
	'sites.list': {
		riskLevel: 'read',
		description: 'Lists public keys used for Maxio.js (formerly Chargify.js).',
	},
	'subscriptions.activate': {
		riskLevel: 'destructive',
		description:
			"Activates awaiting signup and trialing subscriptions. This feature is only available on the Relationship Invoicing architecture. Subscriptions in a group cannot be activated immediately. The `revert_on_failure` parameter controls the behavior upon activation failure. - If set to `true` and something goes wrong i.e. payment fails, the subscription's state does not change. The subscription’s billing period also remains the same. - If set to `false` and something goes wrong i.e. payment fails, the activation continues and enters an end of life state. For trialing subscriptions, that is either trial ended (if the trial is no obligation), past due (if the trial has an obligation), or canceled (if the site has no dunning strategy, or has a strategy that says to cancel immediately). For awaiting signup subscriptions, that is always canceled. The default activation failure behavior can be configured per activation attempt, or you can set a default value under Config > Settings > Subscription Activation Settings.",
	},
	'subscriptions.applyCoupons': {
		riskLevel: 'destructive',
		description:
			'Applies one or more coupon codes to an existing subscription. An existing subscription can accommodate multiple discounts/coupon codes. This is only applicable if each coupon is stackable. For more information on stackable coupons, we recommend reviewing our coupon documentation. (https://docs.maxio.com/billing/catalog/coupons/apply-coupons-to- subscriptions#stackability-rules).',
	},
	'subscriptions.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels the Subscription. The Delete method sets the Subscription state to `canceled`. To cancel the subscription immediately, omit any schedule parameters from the request. To use the schedule options, the Schedule Subscription Cancellation feature must be enabled on your site.',
	},
	'subscriptions.cancelDunning': {
		riskLevel: 'destructive',
		description:
			'Cancels the active dunning process for a subscription and sets it to active.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Subscription for a customer and product. Specify the product with `product_id` or `product_handle`. To set a specific product price point, use `product_price_point_handle` or `product_price_point_id`. Identify an existing customer with `customer_id` or `customer_reference`. Optionally, include an existing payment profile using `payment_profile_id`. To create a new customer, pass customer_attributes. Select an option from the Request Examples drop-down on the right side of the portal to see examples of common scenarios for creating subscriptions.',
	},
	'subscriptions.findByReference': {
		riskLevel: 'read',
		description: 'Finds a subscription by its reference.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			"Retrieves subscription details. If you have the new [Catalog experience](page:help/announcements/2026-announcements#new-catalog- experience-and-terminology) enabled, some subscriptions may not have an associated product. For subscriptions without an associated product, 'product', 'product_price_point_id', and 'product_price_point_type' are returned as 'null'.",
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			"Lists subscriptions for a site. Use the query string filters and pagination to control responses from the server. If you have the new [Catalog experience](page:help/announcements/2026-announcements#new-catalog- experience-and-terminology) enabled, some subscriptions may not have an associated product. For subscriptions without an associated product, 'product', 'product_price_point_id', and 'product_price_point_type' are returned as 'null'.",
	},
	'subscriptions.override': {
		riskLevel: 'destructive',
		description:
			'Sets certain subscription fields that are usually managed automatically. Some of the fields can be set via the normal Subscriptions Update API, but others can only be set using this endpoint. This endpoint is provided for cases where you need to “align” Advanced Billing data with data that happened in your system, perhaps before you started using Advanced Billing. For example, you may choose to import your historical subscription data, and would like the activation and cancellation dates in Advanced Billing to match your existing historical dates. Advanced Billing does not backfill historical events (i.e. from the Events API), but some static data can be changed via this API. Why are some fields only settable from this endpoint, and not the normal subscription create and update endpoints? Because we want users of this endpoint to be aware that these fields are usually managed by Advanced Billing, and using this API means you are stepping out on your own. Changing these fields will not affect any other attributes. For example, adding an expiration date will not affect the next assessment date on the subscription. If you regularly need to override the current_period_starts_at for new subscriptions, this can also be accomplished by setting both `previous_billing_at` and `next_billing_at` at subscription creation. See the documentation on Importing Subscriptions for more information.',
	},
	'subscriptions.pause': {
		riskLevel: 'destructive',
		description:
			'Places the subscription on hold, preventing it from renewing.',
	},
	'subscriptions.preview': {
		riskLevel: 'read',
		description:
			'Previews a subscription by POSTing the same JSON or XML as for a subscription creation. The "Next Billing" amount and "Next Billing" date are represented in each Subscriber\'s Summary. This endpoint does not create a subscription; it is meant to serve as a prediction. For more information, see Subscriber Interface Overview (https://docs.maxio.com/billing/billing- portal/using/see-the-billing-portal-screens-subscribers-use).',
	},
	'subscriptions.previewRenewal': {
		riskLevel: 'read',
		description:
			'Previews a subscription’s next renewal assessment. Renewal Preview is an object representing a subscription’s next assessment. You can retrieve it to see a snapshot of how much your customer will be charged on their next renewal. The "Next Billing" amount and "Next Billing" date are already represented in the UI on each Subscriber\'s Summary. For more information, see Subscriber Interface Overview (https://docs.maxio. com/billing/billing-portal/using/see-the-billing-portal-screens-subscribers-use).',
	},
	'subscriptions.purge': {
		riskLevel: 'destructive',
		description:
			'Purges an individual subscription for sites in test mode. Provide the subscription ID in the URL. To confirm, supply the customer ID in the query string `ack` parameter. You may also delete the customer record and/or payment profiles by passing `cascade` parameters. For example, to delete just the customer record, the query params would be: `? ack={customer_id}&cascade[]=customer` If you need to remove subscriptions from a live site, contact support to discuss your use case.',
	},
	'subscriptions.reactivate': {
		riskLevel: 'destructive',
		description:
			'Reactivates a previously canceled subscription. For details on how the reactivation works, and how to reactivate subscriptions through the application, see reactivation (https://docs.maxio. com/billing/subscriptions/management/state-management/understand-reactivation-and-resume-scenarios).',
	},
	'subscriptions.removeCoupon': {
		riskLevel: 'destructive',
		description:
			'Removes a coupon from an existing subscription. For more information on the expected behavior of removing a coupon from a subscription, see Coupons and Subscriptions (https://docs.maxio.com/billing/catalog/coupons/apply-coupons-to- subscriptions#removing-a-coupon).',
	},
	'subscriptions.resume': {
		riskLevel: 'destructive',
		description:
			"Resumes a paused (on-hold) subscription. If the normal next renewal date has not passed, the subscription will return to active and will renew on that date. Otherwise, it will behave like a reactivation, setting the billing date to 'now' and charging the subscriber.",
	},
	'subscriptions.retry': {
		riskLevel: 'destructive',
		description:
			'Retries collecting the balance due on a past-due subscription without waiting for the next scheduled attempt.',
	},
	'subscriptions.scheduleCancellation': {
		riskLevel: 'destructive',
		description:
			"Cancels a subscription at the end of the current billing period based on the subscription's current product. You cannot set `cancel_at_end_of_period` at subscription creation, or if the subscription is past due.",
	},
	'subscriptions.scheduleResumption': {
		riskLevel: 'destructive',
		description:
			"Updates the date on which a paused subscription will automatically resume. To update a subscription's resume date, use this method to change or update the `automatically_resume_at` date.",
	},
	'subscriptions.undoScheduledCancellation': {
		riskLevel: 'destructive',
		description:
			'Removes the delayed cancellation from a subscription, ensuring it is not canceled at the end of the current period. The request will reset the `cancel_at_end_of_period` flag to `false`. This endpoint is idempotent. If the subscription was not set to cancel in the future, removing the delayed cancellation has no effect and the call will be successful.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description: 'Updates one or more attributes of a subscription.',
	},
	'subscriptions.updatePrepaidConfiguration': {
		riskLevel: 'destructive',
		description: "Updates a subscription's prepaid configuration.",
	},
	'webhooks.createEndpoint': {
		riskLevel: 'destructive',
		description:
			'Creates an endpoint and assigns a list of webhook subscriptions (events) to it. See the [Webhooks Reference](page:introduction/webhooks/webhooks-reference#events) page for available events.',
	},
	'webhooks.enable': {
		riskLevel: 'destructive',
		description: 'Enables webhooks for your site.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of webhooks. You can pass query parameters if you want to filter webhooks. See the [Webhooks](page:introduction/webhooks/webhooks) documentation for more information.',
	},
	'webhooks.listEndpoints': {
		riskLevel: 'read',
		description: 'Lists endpoints configured for a site.',
	},
	'webhooks.replay': {
		riskLevel: 'destructive',
		description:
			'Replays webhooks. Posting to this endpoint does not immediately resend the webhooks. They are added to a queue and sent as soon as possible, depending on available system resources. You can submit an array of up to 1000 webhook IDs in the replay request.',
	},
	'webhooks.updateEndpoint': {
		riskLevel: 'destructive',
		description:
			'Updates an Endpoint. You can change the `url` of your endpoint or the list of `webhook_subscriptions` to which you are subscribed. See the [Webhooks Reference](page: introduction/webhooks/webhooks-reference#events) page for available events. Always send a complete list of events to which you want to subscribe. Sending a PUT request for an existing endpoint with an empty list of `webhook_subscriptions` will unsubscribe all events. If you want to unsubscribe from a specific event, send a list of `webhook_subscriptions` without the specific event key.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof maxioEndpointsNested>;
