// Generated with endpoints/operation-types.ts from Thrivecart's OpenAPI spec:
// one entry per operation in thrivecart-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { thrivecartSchemaEntry } from './openapi-schema';
import { createThrivecartOperation as op } from './operations';

export const thrivecartEndpointsNested = {
	accounts: {
		ping: op('accounts.ping'),
	},
	affiliates: {
		approve: op('affiliates.approve'),
		create: op('affiliates.create'),
		delete: op('affiliates.delete'),
		favorite: op('affiliates.favorite'),
		get: op('affiliates.get'),
		register: op('affiliates.register'),
		reject: op('affiliates.reject'),
		search: op('affiliates.search'),
		setCommissions: op('affiliates.setCommissions'),
		unfavorite: op('affiliates.unfavorite'),
	},
	bumps: {
		get: op('bumps.get'),
		getPricing: op('bumps.getPricing'),
		list: op('bumps.list'),
	},
	customers: {
		get: op('customers.get'),
		updateEmail: op('customers.updateEmail'),
	},
	downsells: {
		get: op('downsells.get'),
		getPricing: op('downsells.getPricing'),
		list: op('downsells.list'),
	},
	eventSubscriptions: {
		create: op('eventSubscriptions.create'),
		delete: op('eventSubscriptions.delete'),
	},
	products: {
		get: op('products.get'),
		getPricing: op('products.getPricing'),
		list: op('products.list'),
	},
	students: {
		create: op('students.create'),
	},
	subscriptions: {
		cancel: op('subscriptions.cancel'),
		pause: op('subscriptions.pause'),
		resume: op('subscriptions.resume'),
	},
	transactions: {
		refund: op('transactions.refund'),
		search: op('transactions.search'),
	},
	upsells: {
		get: op('upsells.get'),
		getPricing: op('upsells.getPricing'),
		list: op('upsells.list'),
	},
} as const;

export const thrivecartEndpointSchemas = {
	'accounts.ping': thrivecartSchemaEntry('accounts.ping'),
	'affiliates.approve': thrivecartSchemaEntry('affiliates.approve'),
	'affiliates.create': thrivecartSchemaEntry('affiliates.create'),
	'affiliates.delete': thrivecartSchemaEntry('affiliates.delete'),
	'affiliates.favorite': thrivecartSchemaEntry('affiliates.favorite'),
	'affiliates.get': thrivecartSchemaEntry('affiliates.get'),
	'affiliates.register': thrivecartSchemaEntry('affiliates.register'),
	'affiliates.reject': thrivecartSchemaEntry('affiliates.reject'),
	'affiliates.search': thrivecartSchemaEntry('affiliates.search'),
	'affiliates.setCommissions': thrivecartSchemaEntry(
		'affiliates.setCommissions',
	),
	'affiliates.unfavorite': thrivecartSchemaEntry('affiliates.unfavorite'),
	'bumps.get': thrivecartSchemaEntry('bumps.get'),
	'bumps.getPricing': thrivecartSchemaEntry('bumps.getPricing'),
	'bumps.list': thrivecartSchemaEntry('bumps.list'),
	'customers.get': thrivecartSchemaEntry('customers.get'),
	'customers.updateEmail': thrivecartSchemaEntry('customers.updateEmail'),
	'downsells.get': thrivecartSchemaEntry('downsells.get'),
	'downsells.getPricing': thrivecartSchemaEntry('downsells.getPricing'),
	'downsells.list': thrivecartSchemaEntry('downsells.list'),
	'eventSubscriptions.create': thrivecartSchemaEntry(
		'eventSubscriptions.create',
	),
	'eventSubscriptions.delete': thrivecartSchemaEntry(
		'eventSubscriptions.delete',
	),
	'products.get': thrivecartSchemaEntry('products.get'),
	'products.getPricing': thrivecartSchemaEntry('products.getPricing'),
	'products.list': thrivecartSchemaEntry('products.list'),
	'students.create': thrivecartSchemaEntry('students.create'),
	'subscriptions.cancel': thrivecartSchemaEntry('subscriptions.cancel'),
	'subscriptions.pause': thrivecartSchemaEntry('subscriptions.pause'),
	'subscriptions.resume': thrivecartSchemaEntry('subscriptions.resume'),
	'transactions.refund': thrivecartSchemaEntry('transactions.refund'),
	'transactions.search': thrivecartSchemaEntry('transactions.search'),
	'upsells.get': thrivecartSchemaEntry('upsells.get'),
	'upsells.getPricing': thrivecartSchemaEntry('upsells.getPricing'),
	'upsells.list': thrivecartSchemaEntry('upsells.list'),
} satisfies RequiredPluginEndpointSchemas<typeof thrivecartEndpointsNested>;

export const thrivecartEndpointMeta = {
	'accounts.ping': {
		riskLevel: 'read',
		description:
			"Get information about the account that your API key or access token grants access to. No parameters are required for this endpoint. It's also useful to check the validity of your token.",
	},
	'affiliates.approve': {
		riskLevel: 'destructive',
		description:
			"Approve an affiliate for a pending application to a product or products. Note, if the application isn't already pending, no changes will be made.",
	},
	'affiliates.create': {
		riskLevel: 'destructive',
		description:
			"Create a new affiliate in your account. You can optionally specify an affiliate_id key to set their preferred affiliate ID. Affiliate IDs are unique across the system, so this may be modified by the system to ensure uniqueness. If you do not specify any affiliate_id , we will generate one based on the user's name or email address. If the user already exists in the system and has an affiliate ID set already, your parameter will be ignored and their affiliate ID will not be modified.",
	},
	'affiliates.delete': {
		riskLevel: 'destructive',
		description: 'Remove the identified affiliate from the connected account.',
	},
	'affiliates.favorite': {
		riskLevel: 'write',
		description: "Mark an affiliate as a 'favorite' or VIP affiliate.",
	},
	'affiliates.get': {
		riskLevel: 'read',
		description:
			'Return the information about a specific affiliate by their affiliate ID, their numeric user ID, or their email address.',
	},
	'affiliates.register': {
		riskLevel: 'destructive',
		description:
			'Register an existing affiliate for a specific product or list of products.',
	},
	'affiliates.reject': {
		riskLevel: 'destructive',
		description:
			'Reject a pending affiliate application for each specified product. May notify the affiliate.',
	},
	'affiliates.search': {
		riskLevel: 'read',
		description:
			"Search for affiliates by the product ID they're approved for, or by their name, email, or affiliate ID.",
	},
	'affiliates.setCommissions': {
		riskLevel: 'destructive',
		description:
			'Specify a block of custom commissions for a specific affiliate and product they are promoting. This enables you to override the affiliate much like affiliate rules, and change how much, when, and how they get paid. See our example SDK for further examples and insight.',
	},
	'affiliates.unfavorite': {
		riskLevel: 'write',
		description: "Remove the 'favorite' marker from an affiliate.",
	},
	'bumps.get': {
		riskLevel: 'read',
		description: 'Get bump for the connected ThriveCart account.',
	},
	'bumps.getPricing': {
		riskLevel: 'read',
		description: 'Get bump price details for the connected ThriveCart account.',
	},
	'bumps.list': {
		riskLevel: 'read',
		description: 'List bump offers for the connected ThriveCart account.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Read the full history of an individual customer and all of their purchases and subscriptions.',
	},
	'customers.updateEmail': {
		riskLevel: 'destructive',
		description:
			"Update a customer's email address in your ThriveCart account. This affects all their orders and customer hub access associated with the customer. When the new email matches an existing customer in your account, explicit merge confirmation is required to prevent accidental data consolidation.",
	},
	'downsells.get': {
		riskLevel: 'read',
		description: 'Get downsell for the connected ThriveCart account.',
	},
	'downsells.getPricing': {
		riskLevel: 'read',
		description:
			'Get downsell price details for the connected ThriveCart account.',
	},
	'downsells.list': {
		riskLevel: 'read',
		description: 'List downsells for the connected ThriveCart account.',
	},
	'eventSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Subscribe an endpoint to receive custom webhook notifications. Accepts JSON containing event , target_url and trigger_fields . Target URL You must have registered the beginning of your target URL with your app. For example, to receive events at https://mysite.com/webhook , you must register at least https://mysite.com within your app's URL settings or you will receive an error. Important : Unsubscribing is done by URL. As such, as highly recommend creating a unique URL for each subscription you create! Potential event values * (receives all events) order_payment_product (notified when a product is purchased) order_payment_bump (notified when a bump offer is purchased) order_payment_upsell (notified when an upsell is purchased) order_payment_downsell (notified when a downsell is purchased) order_payment_declined_product (notified when a purchase is declined) cart_abandoned (notified when a cart is abandoned) order_refund (notified when a refund is issused) order_rebill (notified on successful recurring payment) order_rebill_failed (notified when a recurring payment fails) order_rebill_cancelled (notified on subscription cancellation) order_rebill_completed (notified once all payments in a split pay have been completed) subscription_paused (notified when a subscription is paused) subscription_resumed (notified when a subscription is resumed) affiliate_created (notified when a new affiliate is created) affiliate_approved (notified when an affiliate is approved for a product) affiliate_rejected (notified when an affiliate is rejected from a product) affiliate_commission_earned (notified when an affiliate earns commission) affiliate_commission_payout (notified when an affiliate is paid some commission) affiliate_commission_refund (notified when an affiliate has commission clawed back) See the detailed documentation on our developer site to see examples and learn how to filter using trigger fields.",
	},
	'eventSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Unsubscribe an endpoint and no longer receive notifications to it. Important : As noted when creating an event subscription, we highly recommend using random and unique URLs for each subscription so that they are easily removable.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Get product for the connected ThriveCart account.',
	},
	'products.getPricing': {
		riskLevel: 'read',
		description:
			'Get product price details for the connected ThriveCart account.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'List products for the connected ThriveCart account.',
	},
	'students.create': {
		riskLevel: 'destructive',
		description:
			"Create a new student in your Learn account. Specify the student's email address (which they will use to sign in), and the numeric course ID to add them to. You will receive a key auto_signin_url which will either take them to set up their password for the first time (if they aren't a student of yours already), or to sign in to your course automatically. Students should be taken here immediately after creating their access. You may specify an array of tags to apply to them. You may also specify an order ID, purchase type and purchase ID to assign this relationship to a purchase of theirs. The system will then automatically cancel their membership if the corresponding subscription is cancelled (depending on your course settings).",
	},
	'subscriptions.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a subscription using the order ID and subscription ID pulled from either a Transaction search or the full history of a customer.',
	},
	'subscriptions.pause': {
		riskLevel: 'destructive',
		description:
			'Pause a subscription using the order ID and subscription ID pulled from either a Transaction search or the full history of a customer. Note that you can provide an optional timestamp to automatically resume the subscription on that date, or leave this blank to pause indefinitely. An auto-resume timestamp must be at least 24 hours from now.',
	},
	'subscriptions.resume': {
		riskLevel: 'destructive',
		description:
			'Resume a subscription using the order ID and subscription ID pulled from either a Transaction search or the full history of a customer.',
	},
	'transactions.refund': {
		riskLevel: 'destructive',
		description:
			'Refund a specific transaction using the order ID and purchase reference pulled from either a Transaction search or the full history of a customer. The item reference is available in the order and identifies the line item to refund.',
	},
	'transactions.search': {
		riskLevel: 'read',
		description:
			'Search through transaction events and return the info about activity within your account. Events such as charges, rebills, refunds and cancellations will be included under the transaction_type key.',
	},
	'upsells.get': {
		riskLevel: 'read',
		description: 'Get upsell for the connected ThriveCart account.',
	},
	'upsells.getPricing': {
		riskLevel: 'read',
		description:
			'Get upsell price details for the connected ThriveCart account.',
	},
	'upsells.list': {
		riskLevel: 'read',
		description: 'List upsells for the connected ThriveCart account.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof thrivecartEndpointsNested
>;
