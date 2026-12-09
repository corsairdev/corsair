// Generated with endpoints/operation-types.ts from Polar's OpenAPI spec:
// one entry per operation in polar-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { polarSchemaEntry } from './openapi-schema';
import { createPolarOperation as op } from './operations';

export const polarEndpointsNested = {
	benefitGrants: {
		list: op('benefitGrants.list'),
	},
	benefits: {
		create: op('benefits.create'),
		delete: op('benefits.delete'),
		get: op('benefits.get'),
		list: op('benefits.list'),
		listFiles: op('benefits.listFiles'),
		listGrants: op('benefits.listGrants'),
		update: op('benefits.update'),
	},
	checkoutLinks: {
		create: op('checkoutLinks.create'),
		delete: op('checkoutLinks.delete'),
		get: op('checkoutLinks.get'),
		list: op('checkoutLinks.list'),
		update: op('checkoutLinks.update'),
	},
	checkouts: {
		create: op('checkouts.create'),
		get: op('checkouts.get'),
		list: op('checkouts.list'),
		update: op('checkouts.update'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	customerMeters: {
		get: op('customerMeters.get'),
		list: op('customerMeters.list'),
	},
	customerSeats: {
		assign: op('customerSeats.assign'),
		list: op('customerSeats.list'),
		resendInvitation: op('customerSeats.resendInvitation'),
		revoke: op('customerSeats.revoke'),
	},
	customerSessions: {
		create: op('customerSessions.create'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		deleteByExternalId: op('customers.deleteByExternalId'),
		get: op('customers.get'),
		getByExternalId: op('customers.getByExternalId'),
		getState: op('customers.getState'),
		getStateByExternalId: op('customers.getStateByExternalId'),
		list: op('customers.list'),
		listPaymentMethods: op('customers.listPaymentMethods'),
		listPaymentMethodsByExternalId: op(
			'customers.listPaymentMethodsByExternalId',
		),
		update: op('customers.update'),
		updateByExternalId: op('customers.updateByExternalId'),
	},
	discounts: {
		create: op('discounts.create'),
		delete: op('discounts.delete'),
		get: op('discounts.get'),
		list: op('discounts.list'),
		update: op('discounts.update'),
	},
	disputes: {
		accept: op('disputes.accept'),
		get: op('disputes.get'),
		list: op('disputes.list'),
	},
	eventTypes: {
		list: op('eventTypes.list'),
		update: op('eventTypes.update'),
	},
	events: {
		get: op('events.get'),
		ingest: op('events.ingest'),
		list: op('events.list'),
		listNames: op('events.listNames'),
	},
	files: {
		completeUpload: op('files.completeUpload'),
		create: op('files.create'),
		delete: op('files.delete'),
		list: op('files.list'),
		update: op('files.update'),
	},
	licenseKeys: {
		activate: op('licenseKeys.activate'),
		deactivate: op('licenseKeys.deactivate'),
		get: op('licenseKeys.get'),
		getActivation: op('licenseKeys.getActivation'),
		list: op('licenseKeys.list'),
		rotate: op('licenseKeys.rotate'),
		update: op('licenseKeys.update'),
		validate: op('licenseKeys.validate'),
	},
	members: {
		create: op('members.create'),
		createByCustomerExternalId: op('members.createByCustomerExternalId'),
		delete: op('members.delete'),
		deleteByExternalId: op('members.deleteByExternalId'),
		get: op('members.get'),
		getByExternalId: op('members.getByExternalId'),
		list: op('members.list'),
		listByCustomerExternalId: op('members.listByCustomerExternalId'),
		update: op('members.update'),
		updateByExternalId: op('members.updateByExternalId'),
	},
	meters: {
		create: op('meters.create'),
		get: op('meters.get'),
		getQuantities: op('meters.getQuantities'),
		list: op('meters.list'),
		update: op('meters.update'),
	},
	metrics: {
		get: op('metrics.get'),
		getLimits: op('metrics.getLimits'),
	},
	orders: {
		create: op('orders.create'),
		export: op('orders.export'),
		finalize: op('orders.finalize'),
		generateInvoice: op('orders.generateInvoice'),
		get: op('orders.get'),
		getInvoice: op('orders.getInvoice'),
		getReceipt: op('orders.getReceipt'),
		list: op('orders.list'),
		update: op('orders.update'),
	},
	organizations: {
		create: op('organizations.create'),
		get: op('organizations.get'),
		list: op('organizations.list'),
		update: op('organizations.update'),
	},
	payments: {
		get: op('payments.get'),
		list: op('payments.list'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
		updateBenefits: op('products.updateBenefits'),
	},
	refunds: {
		create: op('refunds.create'),
		list: op('refunds.list'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		revoke: op('subscriptions.revoke'),
		update: op('subscriptions.update'),
	},
	webhookDeliveries: {
		list: op('webhookDeliveries.list'),
	},
	webhookEndpoints: {
		create: op('webhookEndpoints.create'),
		delete: op('webhookEndpoints.delete'),
		get: op('webhookEndpoints.get'),
		list: op('webhookEndpoints.list'),
		resetSecret: op('webhookEndpoints.resetSecret'),
		update: op('webhookEndpoints.update'),
	},
	webhookEvents: {
		redeliver: op('webhookEvents.redeliver'),
	},
} as const;

export const polarEndpointSchemas = {
	'benefitGrants.list': polarSchemaEntry('benefitGrants.list'),
	'benefits.create': polarSchemaEntry('benefits.create'),
	'benefits.delete': polarSchemaEntry('benefits.delete'),
	'benefits.get': polarSchemaEntry('benefits.get'),
	'benefits.list': polarSchemaEntry('benefits.list'),
	'benefits.listFiles': polarSchemaEntry('benefits.listFiles'),
	'benefits.listGrants': polarSchemaEntry('benefits.listGrants'),
	'benefits.update': polarSchemaEntry('benefits.update'),
	'checkoutLinks.create': polarSchemaEntry('checkoutLinks.create'),
	'checkoutLinks.delete': polarSchemaEntry('checkoutLinks.delete'),
	'checkoutLinks.get': polarSchemaEntry('checkoutLinks.get'),
	'checkoutLinks.list': polarSchemaEntry('checkoutLinks.list'),
	'checkoutLinks.update': polarSchemaEntry('checkoutLinks.update'),
	'checkouts.create': polarSchemaEntry('checkouts.create'),
	'checkouts.get': polarSchemaEntry('checkouts.get'),
	'checkouts.list': polarSchemaEntry('checkouts.list'),
	'checkouts.update': polarSchemaEntry('checkouts.update'),
	'customFields.create': polarSchemaEntry('customFields.create'),
	'customFields.delete': polarSchemaEntry('customFields.delete'),
	'customFields.get': polarSchemaEntry('customFields.get'),
	'customFields.list': polarSchemaEntry('customFields.list'),
	'customFields.update': polarSchemaEntry('customFields.update'),
	'customerMeters.get': polarSchemaEntry('customerMeters.get'),
	'customerMeters.list': polarSchemaEntry('customerMeters.list'),
	'customerSeats.assign': polarSchemaEntry('customerSeats.assign'),
	'customerSeats.list': polarSchemaEntry('customerSeats.list'),
	'customerSeats.resendInvitation': polarSchemaEntry(
		'customerSeats.resendInvitation',
	),
	'customerSeats.revoke': polarSchemaEntry('customerSeats.revoke'),
	'customerSessions.create': polarSchemaEntry('customerSessions.create'),
	'customers.create': polarSchemaEntry('customers.create'),
	'customers.delete': polarSchemaEntry('customers.delete'),
	'customers.deleteByExternalId': polarSchemaEntry(
		'customers.deleteByExternalId',
	),
	'customers.get': polarSchemaEntry('customers.get'),
	'customers.getByExternalId': polarSchemaEntry('customers.getByExternalId'),
	'customers.getState': polarSchemaEntry('customers.getState'),
	'customers.getStateByExternalId': polarSchemaEntry(
		'customers.getStateByExternalId',
	),
	'customers.list': polarSchemaEntry('customers.list'),
	'customers.listPaymentMethods': polarSchemaEntry(
		'customers.listPaymentMethods',
	),
	'customers.listPaymentMethodsByExternalId': polarSchemaEntry(
		'customers.listPaymentMethodsByExternalId',
	),
	'customers.update': polarSchemaEntry('customers.update'),
	'customers.updateByExternalId': polarSchemaEntry(
		'customers.updateByExternalId',
	),
	'discounts.create': polarSchemaEntry('discounts.create'),
	'discounts.delete': polarSchemaEntry('discounts.delete'),
	'discounts.get': polarSchemaEntry('discounts.get'),
	'discounts.list': polarSchemaEntry('discounts.list'),
	'discounts.update': polarSchemaEntry('discounts.update'),
	'disputes.accept': polarSchemaEntry('disputes.accept'),
	'disputes.get': polarSchemaEntry('disputes.get'),
	'disputes.list': polarSchemaEntry('disputes.list'),
	'eventTypes.list': polarSchemaEntry('eventTypes.list'),
	'eventTypes.update': polarSchemaEntry('eventTypes.update'),
	'events.get': polarSchemaEntry('events.get'),
	'events.ingest': polarSchemaEntry('events.ingest'),
	'events.list': polarSchemaEntry('events.list'),
	'events.listNames': polarSchemaEntry('events.listNames'),
	'files.completeUpload': polarSchemaEntry('files.completeUpload'),
	'files.create': polarSchemaEntry('files.create'),
	'files.delete': polarSchemaEntry('files.delete'),
	'files.list': polarSchemaEntry('files.list'),
	'files.update': polarSchemaEntry('files.update'),
	'licenseKeys.activate': polarSchemaEntry('licenseKeys.activate'),
	'licenseKeys.deactivate': polarSchemaEntry('licenseKeys.deactivate'),
	'licenseKeys.get': polarSchemaEntry('licenseKeys.get'),
	'licenseKeys.getActivation': polarSchemaEntry('licenseKeys.getActivation'),
	'licenseKeys.list': polarSchemaEntry('licenseKeys.list'),
	'licenseKeys.rotate': polarSchemaEntry('licenseKeys.rotate'),
	'licenseKeys.update': polarSchemaEntry('licenseKeys.update'),
	'licenseKeys.validate': polarSchemaEntry('licenseKeys.validate'),
	'members.create': polarSchemaEntry('members.create'),
	'members.createByCustomerExternalId': polarSchemaEntry(
		'members.createByCustomerExternalId',
	),
	'members.delete': polarSchemaEntry('members.delete'),
	'members.deleteByExternalId': polarSchemaEntry('members.deleteByExternalId'),
	'members.get': polarSchemaEntry('members.get'),
	'members.getByExternalId': polarSchemaEntry('members.getByExternalId'),
	'members.list': polarSchemaEntry('members.list'),
	'members.listByCustomerExternalId': polarSchemaEntry(
		'members.listByCustomerExternalId',
	),
	'members.update': polarSchemaEntry('members.update'),
	'members.updateByExternalId': polarSchemaEntry('members.updateByExternalId'),
	'meters.create': polarSchemaEntry('meters.create'),
	'meters.get': polarSchemaEntry('meters.get'),
	'meters.getQuantities': polarSchemaEntry('meters.getQuantities'),
	'meters.list': polarSchemaEntry('meters.list'),
	'meters.update': polarSchemaEntry('meters.update'),
	'metrics.get': polarSchemaEntry('metrics.get'),
	'metrics.getLimits': polarSchemaEntry('metrics.getLimits'),
	'orders.create': polarSchemaEntry('orders.create'),
	'orders.export': polarSchemaEntry('orders.export'),
	'orders.finalize': polarSchemaEntry('orders.finalize'),
	'orders.generateInvoice': polarSchemaEntry('orders.generateInvoice'),
	'orders.get': polarSchemaEntry('orders.get'),
	'orders.getInvoice': polarSchemaEntry('orders.getInvoice'),
	'orders.getReceipt': polarSchemaEntry('orders.getReceipt'),
	'orders.list': polarSchemaEntry('orders.list'),
	'orders.update': polarSchemaEntry('orders.update'),
	'organizations.create': polarSchemaEntry('organizations.create'),
	'organizations.get': polarSchemaEntry('organizations.get'),
	'organizations.list': polarSchemaEntry('organizations.list'),
	'organizations.update': polarSchemaEntry('organizations.update'),
	'payments.get': polarSchemaEntry('payments.get'),
	'payments.list': polarSchemaEntry('payments.list'),
	'products.create': polarSchemaEntry('products.create'),
	'products.delete': polarSchemaEntry('products.delete'),
	'products.get': polarSchemaEntry('products.get'),
	'products.list': polarSchemaEntry('products.list'),
	'products.update': polarSchemaEntry('products.update'),
	'products.updateBenefits': polarSchemaEntry('products.updateBenefits'),
	'refunds.create': polarSchemaEntry('refunds.create'),
	'refunds.list': polarSchemaEntry('refunds.list'),
	'subscriptions.create': polarSchemaEntry('subscriptions.create'),
	'subscriptions.get': polarSchemaEntry('subscriptions.get'),
	'subscriptions.list': polarSchemaEntry('subscriptions.list'),
	'subscriptions.revoke': polarSchemaEntry('subscriptions.revoke'),
	'subscriptions.update': polarSchemaEntry('subscriptions.update'),
	'webhookDeliveries.list': polarSchemaEntry('webhookDeliveries.list'),
	'webhookEndpoints.create': polarSchemaEntry('webhookEndpoints.create'),
	'webhookEndpoints.delete': polarSchemaEntry('webhookEndpoints.delete'),
	'webhookEndpoints.get': polarSchemaEntry('webhookEndpoints.get'),
	'webhookEndpoints.list': polarSchemaEntry('webhookEndpoints.list'),
	'webhookEndpoints.resetSecret': polarSchemaEntry(
		'webhookEndpoints.resetSecret',
	),
	'webhookEndpoints.update': polarSchemaEntry('webhookEndpoints.update'),
	'webhookEvents.redeliver': polarSchemaEntry('webhookEvents.redeliver'),
} satisfies RequiredPluginEndpointSchemas<typeof polarEndpointsNested>;

export const polarEndpointMeta = {
	'benefitGrants.list': {
		riskLevel: 'read',
		description:
			"List benefit grants across all benefits accessible to the authenticated subject. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, customer_id, external_customer_id, is_granted. sorting orders the results (a field name, - in front for descending). Scope: benefits:read or benefits:write.",
	},
	'benefits.create': {
		riskLevel: 'write',
		description:
			'Create a benefit, for example license keys, file downloads or Discord access. Body: metadata, type (required), description (required), organization_id, visibility, properties (required). Scope: benefits:write.',
	},
	'benefits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a benefit. Every grants associated with the benefit will be revoked. Users will lose access to the benefit. Scope: benefits:write. Revokes every grant of the benefit: customers lose access.',
	},
	'benefits.get': {
		riskLevel: 'read',
		description:
			'Get a benefit by ID. Returns id, created_at, modified_at, type, description, selectable, deletable, is_deleted, organization_id, metadata, visibility, properties…. Scope: benefits:read or benefits:write.',
	},
	'benefits.list': {
		riskLevel: 'read',
		description:
			"List benefits. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, type, id, exclude_id. query searches by text. metadata filters by metadata keys (metadata[key]=value). sorting orders the results (a field name, - in front for descending). Scope: benefits:read or benefits:write.",
	},
	'benefits.listFiles': {
		riskLevel: 'read',
		description:
			"List the downloadable files for a benefit with their download statistics. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Scope: benefits:read or benefits:write.",
	},
	'benefits.listGrants': {
		riskLevel: 'read',
		description:
			"List the individual grants for a benefit. It's especially useful to check if a user has been granted a benefit. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: is_granted, customer_id, member_id. Scope: benefits:read or benefits:write.",
	},
	'benefits.update': {
		riskLevel: 'destructive',
		description:
			'Update a benefit. Body: metadata, description, visibility, type (required), properties. Scope: benefits:write. Applies to every customer already granted the benefit (Discord role, GitHub repository access, files, license key settings).',
	},
	'checkoutLinks.create': {
		riskLevel: 'write',
		description:
			'Creates a reusable checkout link for one or more products: each visit to its url starts a new checkout session. Body: metadata, trial_interval, trial_interval_count, payment_processor (required), label, allow_discount_codes, require_billing_address, discount_id, seats, units, and more. Scope: checkout_links:write.',
	},
	'checkoutLinks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a checkout link. Scope: checkout_links:write. The link stops working.',
	},
	'checkoutLinks.get': {
		riskLevel: 'read',
		description:
			'Get a checkout link by ID. Returns id, created_at, modified_at, trial_interval, trial_interval_count, metadata, payment_processor, success_url, return_url, label, allow_discount_codes, require_billing_address…. Scope: checkout_links:read or checkout_links:write.',
	},
	'checkoutLinks.list': {
		riskLevel: 'read',
		description:
			"List checkout links. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, product_id. sorting orders the results (a field name, - in front for descending). Scope: checkout_links:read or checkout_links:write.",
	},
	'checkoutLinks.update': {
		riskLevel: 'write',
		description:
			'Update a checkout link. Body: trial_interval, trial_interval_count, metadata, products, label, allow_discount_codes, require_billing_address, discount_id, seats, units, and more. Scope: checkout_links:write.',
	},
	'checkouts.create': {
		riskLevel: 'write',
		description:
			"Creates a checkout session for one or more products (or a price): the answer's url is the payment page to send the customer. Prefill customer details, set a discount, amount, success_url, return_url, metadata or embed origin. Body: trial_interval, trial_interval_count, metadata, custom_field_data, discount_id, allow_discount_codes, require_billing_address, amount, seats, min_seats, and more. Scope: checkouts:write.",
	},
	'checkouts.get': {
		riskLevel: 'read',
		description:
			'Get a checkout session by ID. Returns id, created_at, modified_at, custom_field_data, payment_processor, status, url, expires_at, success_url, return_url, embed_origin, amount…. Scope: checkouts:read or checkouts:write.',
	},
	'checkouts.list': {
		riskLevel: 'read',
		description:
			"List checkout sessions. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, product_id, customer_id, external_customer_id, status. query searches by text. sorting orders the results (a field name, - in front for descending). Scope: checkouts:read or checkouts:write.",
	},
	'checkouts.update': {
		riskLevel: 'write',
		description:
			'Update a checkout session. Body: custom_field_data, product_id, amount, seats, units, is_business_customer, customer_name, customer_email, customer_billing_name, customer_billing_address, and more. Scope: checkouts:write.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description:
			'Create a custom field. Body: metadata, type (required), slug (required), name (required), organization_id, properties (required). Scope: custom_fields:write.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a custom field. Scope: custom_fields:write. The field disappears from checkouts and its answers from new orders.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description:
			'Get a custom field by ID. Returns created_at, modified_at, id, metadata, type, slug, name, organization_id, properties. Scope: custom_fields:read or custom_fields:write.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			"List custom fields. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, type. query searches by text. sorting orders the results (a field name, - in front for descending). Scope: custom_fields:read or custom_fields:write.",
	},
	'customFields.update': {
		riskLevel: 'write',
		description:
			'Update a custom field. Body: metadata, name, slug, type (required), properties. Scope: custom_fields:write.',
	},
	'customerMeters.get': {
		riskLevel: 'read',
		description:
			'Get a customer meter by ID. Returns id, created_at, modified_at, customer_id, meter_id, consumed_units, credited_units, balance, customer, meter. Scope: customer_meters:read.',
	},
	'customerMeters.list': {
		riskLevel: 'read',
		description:
			"List customer meters. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, customer_id, external_customer_id, meter_id. sorting orders the results (a field name, - in front for descending). Scope: customer_meters:read.",
	},
	'customerSeats.assign': {
		riskLevel: 'destructive',
		description:
			"Assign a seat for a subscription or order. Body: subscription_id, order_id, email, external_customer_id, customer_id, external_member_id, member_id, metadata, immediate_claim. Scope: customer_seats:write. Emails an invitation to claim the seat, which grants the product's benefits.",
	},
	'customerSeats.list': {
		riskLevel: 'read',
		description:
			'List seats for a subscription or order. Query: subscription_id, order_id. Returns seats, available_seats, total_seats. Scope: customer_seats:read.',
	},
	'customerSeats.resendInvitation': {
		riskLevel: 'destructive',
		description:
			'Resend an invitation for a pending customer seat. Scope: customer_seats:write. Emails the invitation again.',
	},
	'customerSeats.revoke': {
		riskLevel: 'destructive',
		description:
			"Revoke a customer seat. Scope: customer_seats:write. The seat holder loses the product's benefits.",
	},
	'customerSessions.create': {
		riskLevel: 'destructive',
		description:
			'Create a customer session. For organizations with `member_model_enabled`, this will automatically create a member session for the owner member of the customer. Body: member_id, external_member_id, return_url, customer_id, external_customer_id. Scope: customer_sessions:write. The answer holds a customer access token and portal link that act as the customer for whoever has them, so the call needs approval.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			"Create a customer. Set `external_id` to the customer's ID in your system to look it up by that ID. Body: metadata, external_id, name, billing_address, tax_id, locale, organization_id, owner, type, email. Scope: customers:write.",
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a customer. This action cannot be undone and will immediately: ; Cancel any active subscriptions for the customer ; Revoke all their benefits ; Clear any `external_id` Use it only in the context of deleting a user within your own service. Otherwise, use more granular API endpoints to cancel a specific subscription or revoke certain benefits. Note: The customers information will nonetheless be retained for historic orders and subscriptions. Set `anonymize=true` to also anonymize PII for GDPR compliance. Query: anonymize. Scope: customers:write. Cancels the customer's active subscriptions at once, revokes all their benefits and clears external_id; it cannot be undone.",
	},
	'customers.deleteByExternalId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a customer by external ID. Immediately cancels any active subscriptions and revokes any active benefits. Set `anonymize=true` to also anonymize PII for GDPR compliance. Query: anonymize. Scope: customers:write. Cancels the customer's active subscriptions at once and revokes all their benefits; anonymize=true also erases their personal data. It cannot be undone.",
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Get a customer by ID. Returns id, created_at, modified_at, metadata, external_id, email, email_verified, type, name, billing_name, billing_address, tax_id…. Scope: customers:read or customers:write.',
	},
	'customers.getByExternalId': {
		riskLevel: 'read',
		description:
			'Get a customer by external ID. Returns id, created_at, modified_at, metadata, external_id, email, email_verified, type, name, billing_name, billing_address, tax_id…. Scope: customers:read or customers:write.',
	},
	'customers.getState': {
		riskLevel: 'read',
		description:
			"Returns a customer's state: the customer with their active subscriptions, granted benefits and active meters in one object. The call to use when deciding what a customer has access to. Returns id, created_at, modified_at, metadata, external_id, email, email_verified, type, name, billing_name, billing_address, tax_id…. Scope: customers:read or customers:write.",
	},
	'customers.getStateByExternalId': {
		riskLevel: 'read',
		description:
			'Returns the state of the customer with this external_id: the customer with their active subscriptions, granted benefits and active meters in one object. Returns id, created_at, modified_at, metadata, external_id, email, email_verified, type, name, billing_name, billing_address, tax_id…. Scope: customers:read or customers:write.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			"List customers. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, email, active. query searches by text. metadata filters by metadata keys (metadata[key]=value). sorting orders the results (a field name, - in front for descending). Scope: customers:read or customers:write.",
	},
	'customers.listPaymentMethods': {
		riskLevel: 'read',
		description:
			"Get saved payment methods of a customer. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Scope: customers:read or customers:write.",
	},
	'customers.listPaymentMethodsByExternalId': {
		riskLevel: 'read',
		description:
			"Get saved payment methods of a customer by external ID. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Scope: customers:read or customers:write.",
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Update a customer. Body: metadata, email, name, billing_address, tax_id, locale, external_id, type. Scope: customers:write.',
	},
	'customers.updateByExternalId': {
		riskLevel: 'write',
		description:
			'Update a customer by external ID. Body: metadata, email, name, billing_address, tax_id, locale. Scope: customers:write.',
	},
	'discounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a discount. Body: metadata, name (required), code, starts_at, ends_at, max_redemptions, max_redemptions_per_customer, products, organization_id, type, and more. Scope: discounts:write. The code takes money off orders for whoever uses it.',
	},
	'discounts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a discount. Scope: discounts:write. The code stops working on new checkouts.',
	},
	'discounts.get': {
		riskLevel: 'read',
		description:
			'Get a discount by ID. Returns duration, type, amount, currency, amounts, created_at, modified_at, id, metadata, name, code, starts_at…. Scope: discounts:read or discounts:write.',
	},
	'discounts.list': {
		riskLevel: 'read',
		description:
			"List discounts. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id. query searches by text. sorting orders the results (a field name, - in front for descending). Scope: discounts:read or discounts:write.",
	},
	'discounts.update': {
		riskLevel: 'destructive',
		description:
			'Update a discount. Body: metadata, name, code, starts_at, ends_at, max_redemptions, max_redemptions_per_customer, duration, duration_in_months, type, and more. Scope: discounts:write. Changes the amount, code, products or redemption limits of a discount customers may be using.',
	},
	'disputes.accept': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Accepts a dispute, conceding the chargeback: Polar closes it with the processor as lost and records the decision on the dispute's support case. Scope: disputes:write. Concedes the chargeback: the dispute closes as lost and the amount stays with the customer.",
	},
	'disputes.get': {
		riskLevel: 'read',
		description:
			'Get a dispute by ID. Returns created_at, modified_at, id, status, resolved, closed, amount, tax_amount, currency, reason, evidence_due_by, past_due…. Scope: disputes:read or disputes:write.',
	},
	'disputes.list': {
		riskLevel: 'read',
		description:
			"List disputes. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, order_id, status. sorting orders the results (a field name, - in front for descending). Scope: disputes:read or disputes:write.",
	},
	'eventTypes.list': {
		riskLevel: 'read',
		description:
			"List event types with aggregated statistics. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, customer_id, external_customer_id, root_events, parent_id, source. query searches by text. sorting orders the results (a field name, - in front for descending). Scope: events:read or events:write.",
	},
	'eventTypes.update': {
		riskLevel: 'write',
		description:
			"Update an event type's label. Body: label (required), label_property_selector. Scope: events:write.",
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Get an event by ID. Returns id, timestamp, organization_id, customer_id, customer, external_customer_id, member_id, external_member_id, child_count, parent_id, label, source…. Scope: events:read or events:write.',
	},
	'events.ingest': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Ingests a batch of usage events (events: name, customer_id or external_customer_id, metadata, timestamp) for usage-based billing. Meters aggregate them into customer usage. Body: events (required). Scope: events:write. Each event counts toward the customers' usage meters, and metered prices bill that usage at the next cycle; ingested events cannot be deleted.",
	},
	'events.list': {
		riskLevel: 'read',
		description:
			"List events. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, filter, start_timestamp, end_timestamp, customer_id, external_customer_id, meter_id, name, source, parent_id, depth. query searches by text. metadata filters by metadata keys (metadata[key]=value). sorting orders the results (a field name, - in front for descending). Scope: events:read or events:write.",
	},
	'events.listNames': {
		riskLevel: 'read',
		description:
			"List event names. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, customer_id, external_customer_id, source. query searches by text. sorting orders the results (a field name, - in front for descending). Scope: events:read or events:write.",
	},
	'files.completeUpload': {
		riskLevel: 'write',
		description:
			"Completes a file upload once its parts are uploaded: send the parts' ETags and checksums from the upload. Body: path (required), parts (required). Scope: files:write.",
	},
	'files.create': {
		riskLevel: 'write',
		description:
			'Starts a file upload (a downloadable, product media or organization avatar): the answer has the file id and presigned upload URLs for each part. Upload the parts, then call files.completeUpload. Body: organization_id, name (required), mime_type (required), size (required), checksum_sha256_base64, upload (required), service (required), version. Scope: files:write.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a file. Scope: files:write. Removes the file from the downloadable benefits that use it.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			"List files. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, ids. Scope: files:read or files:write.",
	},
	'files.update': {
		riskLevel: 'write',
		description: 'Update a file. Body: name, version. Scope: files:write.',
	},
	'licenseKeys.activate': {
		riskLevel: 'write',
		description:
			'Activates an instance of a license key (label, conditions, meta) and returns the activation; it fails when the key has no activations left. Body: key (required), organization_id (required), label (required), conditions, meta. Scope: license_keys:write.',
	},
	'licenseKeys.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a license key instance. Body: key (required), organization_id (required), activation_id (required). Scope: license_keys:write. Frees an activation: the instance stops validating.',
	},
	'licenseKeys.get': {
		riskLevel: 'destructive',
		description:
			'Get a license key. Returns id, created_at, modified_at, organization_id, customer_id, customer, member_id, member, benefit_id, key, display_key, status…. Scope: license_keys:read or license_keys:write. The answer holds the license key itself, which unlocks the software for whoever has it, so the call needs approval.',
	},
	'licenseKeys.getActivation': {
		riskLevel: 'destructive',
		description:
			'Get a license key activation. Returns id, license_key_id, label, meta, created_at, modified_at, license_key. Scope: license_keys:read or license_keys:write. The answer holds the license key itself, which unlocks the software for whoever has it, so the call needs approval.',
	},
	'licenseKeys.list': {
		riskLevel: 'destructive',
		description:
			"Get license keys connected to the given organization & filters. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, benefit_id, status. Scope: license_keys:read or license_keys:write. The answer holds the license keys themselves, which unlock the software for whoever has them, so the call needs approval.",
	},
	'licenseKeys.rotate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Rotate a license key. Generates a new key string for the same license key record. The previous key string immediately stops validating. Status, usage, limits, expiry, and activations are preserved. Scope: license_keys:write. The old key string stops validating at once; the customer needs the new one.',
	},
	'licenseKeys.update': {
		riskLevel: 'destructive',
		description:
			'Update a license key. Body: status, usage, limit_activations, limit_usage, expires_at. Scope: license_keys:write. Can revoke or disable the key (status), or change its usage and activation limits and expiry.',
	},
	'licenseKeys.validate': {
		riskLevel: 'write',
		description:
			'Validates a license key for an organization (and optionally an activation, benefit or customer); increment_usage counts a use against its limit. Body: key (required), organization_id (required), activation_id, benefit_id, customer_id, increment_usage, conditions. Scope: license_keys:write.',
	},
	'members.create': {
		riskLevel: 'destructive',
		description:
			"Create a new member for a customer. Only B2B customers with the member management feature enabled can add members. The authenticated user or organization must have access to the customer's organization. Body: email (required), name, external_id, role. Scope: members:write. The member gets access to the customer's benefits.",
	},
	'members.createByCustomerExternalId': {
		riskLevel: 'destructive',
		description:
			"Create a new member for a customer identified by its external ID. Body: email (required), name, role. Scope: members:write. The member gets access to the customer's benefits.",
	},
	'members.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a member of a customer. Scope: members:write. The member loses access to the customer's benefits.",
	},
	'members.deleteByExternalId': {
		riskLevel: 'destructive',
		description:
			"Delete a member by external ID for a customer identified by its external ID. Scope: members:write. The member loses access to the customer's benefits.",
	},
	'members.get': {
		riskLevel: 'read',
		description:
			'Get a member of a customer by its ID. Returns id, created_at, modified_at, customer_id, email, name, external_id, role. Scope: members:read or members:write.',
	},
	'members.getByExternalId': {
		riskLevel: 'read',
		description:
			'Get a member by external ID for a customer identified by its external ID. Returns id, created_at, modified_at, customer_id, email, name, external_id, role. Scope: members:read or members:write.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			"List the members of a customer. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: role. sorting orders the results (a field name, - in front for descending). Scope: members:read or members:write.",
	},
	'members.listByCustomerExternalId': {
		riskLevel: 'read',
		description:
			"List the members of a customer identified by its external ID. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: role. sorting orders the results (a field name, - in front for descending). Scope: members:read or members:write.",
	},
	'members.update': {
		riskLevel: 'destructive',
		description:
			"Update a member of a customer. Only name, email and role can be updated. Body: name, email, role. Scope: members:write. Changes the member's email or role (owner, billing_manager, member), and so what they can do.",
	},
	'members.updateByExternalId': {
		riskLevel: 'destructive',
		description:
			"Update a member by external ID for a customer identified by its external ID. Body: name, email, role. Scope: members:write. Changes the member's email or role (owner, billing_manager, member), and so what they can do.",
	},
	'meters.create': {
		riskLevel: 'write',
		description:
			'Create a meter. Body: metadata, name (required), unit, custom_label, custom_multiplier, filter (required), aggregation (required), organization_id. Scope: meters:write.',
	},
	'meters.get': {
		riskLevel: 'read',
		description:
			'Get a meter by ID. Returns metadata, created_at, modified_at, id, name, unit, custom_label, custom_multiplier, filter, aggregation, organization_id, archived_at. Scope: meters:read or meters:write.',
	},
	'meters.getQuantities': {
		riskLevel: 'read',
		description:
			'Get quantities of a meter over a time period. Query: start_timestamp (required), end_timestamp (required), interval (required), timezone, customer_id, external_customer_id, customer_aggregation_function, metadata. Returns quantities, total. Scope: meters:read or meters:write.',
	},
	'meters.list': {
		riskLevel: 'read',
		description:
			"List meters. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, is_archived. query searches by text. metadata filters by metadata keys (metadata[key]=value). sorting orders the results (a field name, - in front for descending). Scope: meters:read or meters:write.",
	},
	'meters.update': {
		riskLevel: 'destructive',
		description:
			'Update a meter. Body: metadata, name, unit, custom_label, custom_multiplier, filter, aggregation, is_archived. Scope: meters:write. Changes which events the meter counts and how, and so what metered prices bill.',
	},
	'metrics.get': {
		riskLevel: 'read',
		description:
			'Returns metrics about orders and subscriptions (revenue, MRR, orders, active subscriptions, checkouts, ...) per interval between start_date and end_date, in the timezone given; currency values are in cents. Filter by organization, product, billing type or customer. Query: start_date (required), end_date (required), timezone, interval (required), organization_id, product_id, billing_type, customer_id, metrics. Returns periods, totals, metrics. Scope: metrics:read.',
	},
	'metrics.getLimits': {
		riskLevel: 'read',
		description:
			'Returns the earliest date metrics can start from and the longest range allowed per interval (hour, day, week, month, year). Returns min_date, intervals. Scope: metrics:read.',
	},
	'orders.create': {
		riskLevel: 'write',
		description:
			"Creates a draft order for an off-session charge against a customer's saved payment method. The order starts as draft with no invoice number; orders.finalize attempts the charge. The organization must have off-session charges enabled. Body: custom_field_data, metadata, organization_id, currency, amount, units, description, customer_id (required), product_id (required). Scope: orders:write.",
	},
	'orders.export': {
		riskLevel: 'read',
		description:
			'Exports orders as a CSV file (filter by organization or product). Query: organization_id, product_id, status, created_after, created_before, timezone, columns. Scope: orders:read.',
	},
	'orders.finalize': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Finalize a draft order and synchronously attempt an off-session charge. On success, the order transitions to `paid` and benefit grants fire before the response returns. On failure (decline, missing payment method, SCA challenge), the order stays in `draft` and a 4xx error is returned. If the charge requires customer authentication (`PaymentActionRequired`), send the customer to `https://polar.sh/<org-slug>/portal/orders/<order-id>/pay` (`https://sandbox.polar.sh/...` in the sandbox) to authenticate and pay it in the customer portal. The request fails with 412 if the order is not in `draft` status. Body: payment_method_id. Scope: orders:write. Charges the customer's saved payment method now (off-session).",
	},
	'orders.generateInvoice': {
		riskLevel: 'write',
		description:
			"Trigger generation of an order's invoice. Scope: orders:read.",
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Get an order by ID. Returns id, created_at, modified_at, status, paid, subtotal_amount, discount_amount, net_amount, tax_amount, total_amount, applied_balance_amount, due_amount…. Scope: orders:read.',
	},
	'orders.getInvoice': {
		riskLevel: 'destructive',
		description:
			"Get an order's invoice data. Returns url. Scope: orders:read. The url is a presigned link to the invoice PDF that works for whoever has it.",
	},
	'orders.getReceipt': {
		riskLevel: 'destructive',
		description:
			"Get a presigned URL to download an order's receipt PDF. Returns url. Scope: orders:read. The url is a presigned link to the receipt PDF that works for whoever has it.",
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			"List orders. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, product_id, product_billing_type, discount_id, customer_id, external_customer_id, checkout_id, subscription_id, status, created_after, created_before. metadata filters by metadata keys (metadata[key]=value). sorting orders the results (a field name, - in front for descending). Scope: orders:read.",
	},
	'orders.update': {
		riskLevel: 'write',
		description:
			'Update an order. Body: billing_name, billing_address. Scope: orders:write.',
	},
	'organizations.create': {
		riskLevel: 'write',
		description:
			"Creates an organization owned by the signed-in user. Needs an oauth_2 connection: an organization access token can't create organizations. Body: name (required), slug (required), avatar_url, legal_entity, email, website, socials, details, country, feature_settings, and more. Scope: organizations:write.",
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Get an organization by ID. Returns created_at, modified_at, id, name, slug, avatar_url, proration_behavior, allow_customer_updates, email, website, socials, status…. Scope: organizations:read or organizations:write.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			"List organizations. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: slug. sorting orders the results (a field name, - in front for descending). Scope: organizations:read or organizations:write.",
	},
	'organizations.update': {
		riskLevel: 'write',
		description:
			'Update an organization. Body: name, avatar_url, email, website, socials, details, country, feature_settings, subscription_settings, customer_email_settings, and more. Scope: organizations:write.',
	},
	'payments.get': {
		riskLevel: 'read',
		description:
			'Get a payment by ID. Returns created_at, modified_at, id, processor, status, amount, currency, method, trigger, decline_reason, decline_message, organization_id…. Scope: payments:read.',
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			"List payments. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, checkout_id, order_id, customer_id, status, method, customer_email. sorting orders the results (a field name, - in front for descending). Scope: payments:read.",
	},
	'products.create': {
		riskLevel: 'destructive',
		description:
			'Create a product. Body: metadata, name (required), description, visibility, prices (required), medias, attached_custom_fields, organization_id, trial_interval, trial_interval_count, and more. Scope: products:write. Products are public by default (visibility) and can be bought through checkout at the prices set.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a product. Only products without orders, subscriptions, trials or discounts can be deleted. Products that are in use can only be archived. Scope: products:write. Only products with no orders, subscriptions, trials or discounts can be deleted.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get a product by ID. Returns id, created_at, modified_at, trial_interval, trial_interval_count, name, description, visibility, recurring_interval, recurring_interval_count, meter_interval, meter_interval_count…. Scope: products:read or products:write.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			"List products. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: id, organization_id, is_archived, is_recurring, benefit_id, visibility. query searches by text. metadata filters by metadata keys (metadata[key]=value). sorting orders the results (a field name, - in front for descending). Scope: products:read or products:write.",
	},
	'products.update': {
		riskLevel: 'destructive',
		description:
			'Update a product. Body: metadata, trial_interval, trial_interval_count, name, description, is_archived, visibility, prices, medias, attached_custom_fields, and more. Scope: products:write. Can change prices (new orders and renewals use them), visibility (public puts the product on sale) or archive the product.',
	},
	'products.updateBenefits': {
		riskLevel: 'destructive',
		description:
			'Update benefits granted by a product. Body: benefits (required). Scope: products:write. Grants the new benefits to every current customer of the product and revokes the removed ones.',
	},
	'refunds.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create a refund. Body: metadata, order_id (required), reason (required), amount (required), comment, revoke_benefits. Scope: refunds:write. Sends money back to the customer's payment method; revoke_benefits also removes their access.",
	},
	'refunds.list': {
		riskLevel: 'read',
		description:
			"List refunds. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: id, organization_id, order_id, subscription_id, customer_id, external_customer_id, succeeded. sorting orders the results (a field name, - in front for descending). Scope: refunds:read or refunds:write.",
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a subscription to a free product for a customer, with no initial order and no confirmation email. Paid products go through checkout. Body: metadata, product_id (required), customer_id, external_customer_id. Scope: subscriptions:write. Starts a subscription (free products only) and grants its benefits to the customer.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Get a subscription by ID. Returns created_at, modified_at, id, amount, currency, recurring_interval, recurring_interval_count, status, current_period_start, current_period_end, current_meter_period_start, current_meter_period_end…. Scope: subscriptions:read or subscriptions:write.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			"List subscriptions. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id, product_id, customer_id, external_customer_id, discount_id, active, status, cancel_at_period_end, customer_cancellation_reason, canceled_at_after, canceled_at_before, started_after, started_before. metadata filters by metadata keys (metadata[key]=value). sorting orders the results (a field name, - in front for descending). Scope: subscriptions:read or subscriptions:write.",
	},
	'subscriptions.revoke': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a subscription, i.e cancel immediately. Scope: subscriptions:write. Cancels the subscription now: the customer loses its benefits at once.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update a subscription. Body: metadata, product_id, proration_behavior, discount_id, trial_end, seats, units, current_billing_period_end, customer_cancellation_reason, customer_cancellation_comment, and more. Scope: subscriptions:write. Can switch the product (and so the price billed from then on, with proration), apply a discount, cancel at period end or revoke, change seats or the trial; the customer is billed by the new terms.',
	},
	'webhookDeliveries.list': {
		riskLevel: 'read',
		description:
			"List webhook deliveries. Deliveries are all the attempts to deliver a webhook event to an endpoint. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: endpoint_id, start_timestamp, end_timestamp, succeeded, http_code_class, event_type. query searches by text. Scope: webhooks:read or webhooks:write.",
	},
	'webhookEndpoints.create': {
		riskLevel: 'destructive',
		description:
			"Create a webhook endpoint. Body: url (required), name, api_version, format (required), events (required), organization_id. Scope: webhooks:write. Polar sends every chosen event, with customer data, to this URL from then on. The answer leaves out the endpoint's signing secret: copy it from the dashboard into the tenant's webhook_signature.",
	},
	'webhookEndpoints.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a webhook endpoint. Scope: webhooks:write. Polar stops sending events to its URL.',
	},
	'webhookEndpoints.get': {
		riskLevel: 'read',
		description:
			'Get a webhook endpoint by ID. Returns created_at, modified_at, id, url, name, api_version, format, organization_id, events, enabled, uses_standard_webhook_signature. Scope: webhooks:read or webhooks:write.',
	},
	'webhookEndpoints.list': {
		riskLevel: 'read',
		description:
			"List webhook endpoints. Pages with page (from 1) and limit (default 10, at most 100); the answer's pagination carries total_count and max_page. Filters: organization_id. Scope: webhooks:read or webhooks:write.",
	},
	'webhookEndpoints.resetSecret': {
		riskLevel: 'destructive',
		description:
			'Regenerate a webhook endpoint secret. Scope: webhooks:write. The old secret stops working at once: deliveries fail verification until the new one (shown in the dashboard; left out of the answer) is stored.',
	},
	'webhookEndpoints.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook endpoint. Body: url, name, api_version, format, events, enabled. Scope: webhooks:write. Can point the endpoint at another URL or add events: Polar sends them there.',
	},
	'webhookEvents.redeliver': {
		riskLevel: 'write',
		description:
			'Schedules another delivery of a webhook event (its id from webhookDeliveries.list) to its endpoint, with the same webhook-id header. Scope: webhooks:write.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof polarEndpointsNested>;
