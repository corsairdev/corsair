// Generated with endpoints/operation-types.ts from Tremendous's OpenAPI spec:
// one entry per operation in tremendous-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { tremendousSchemaEntry } from './openapi-schema';
import { createTremendousOperation as op } from './operations';

export const tremendousEndpointsNested = {
	balanceTransactions: {
		list: op('balanceTransactions.list'),
	},
	campaigns: {
		create: op('campaigns.create'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
		update: op('campaigns.update'),
	},
	connectedOrganizationMembers: {
		create: op('connectedOrganizationMembers.create'),
		createSession: op('connectedOrganizationMembers.createSession'),
		delete: op('connectedOrganizationMembers.delete'),
		get: op('connectedOrganizationMembers.get'),
		list: op('connectedOrganizationMembers.list'),
	},
	connectedOrganizations: {
		create: op('connectedOrganizations.create'),
		delete: op('connectedOrganizations.delete'),
		get: op('connectedOrganizations.get'),
		list: op('connectedOrganizations.list'),
	},
	exchangeRates: {
		list: op('exchangeRates.list'),
	},
	fields: {
		create: op('fields.create'),
		list: op('fields.list'),
	},
	fraudReviews: {
		block: op('fraudReviews.block'),
		get: op('fraudReviews.get'),
		list: op('fraudReviews.list'),
		release: op('fraudReviews.release'),
	},
	fraudRules: {
		configure: op('fraudRules.configure'),
		delete: op('fraudRules.delete'),
		list: op('fraudRules.list'),
		updateList: op('fraudRules.updateList'),
	},
	fundingSources: {
		get: op('fundingSources.get'),
		list: op('fundingSources.list'),
	},
	invoices: {
		create: op('invoices.create'),
		delete: op('invoices.delete'),
		downloadCsv: op('invoices.downloadCsv'),
		downloadPdf: op('invoices.downloadPdf'),
		get: op('invoices.get'),
		list: op('invoices.list'),
	},
	members: {
		create: op('members.create'),
		delete: op('members.delete'),
		get: op('members.get'),
		list: op('members.list'),
		update: op('members.update'),
	},
	orders: {
		approve: op('orders.approve'),
		create: op('orders.create'),
		get: op('orders.get'),
		list: op('orders.list'),
		reject: op('orders.reject'),
	},
	organizations: {
		create: op('organizations.create'),
		list: op('organizations.list'),
	},
	products: {
		get: op('products.get'),
		list: op('products.list'),
	},
	reports: {
		create: op('reports.create'),
		get: op('reports.get'),
	},
	rewards: {
		cancel: op('rewards.cancel'),
		generateLink: op('rewards.generateLink'),
		get: op('rewards.get'),
		list: op('rewards.list'),
		resend: op('rewards.resend'),
	},
	roles: {
		list: op('roles.list'),
	},
	topups: {
		create: op('topups.create'),
		get: op('topups.get'),
		list: op('topups.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		listEvents: op('webhooks.listEvents'),
		simulate: op('webhooks.simulate'),
	},
} as const;

export const tremendousEndpointSchemas = {
	'balanceTransactions.list': tremendousSchemaEntry('balanceTransactions.list'),
	'campaigns.create': tremendousSchemaEntry('campaigns.create'),
	'campaigns.get': tremendousSchemaEntry('campaigns.get'),
	'campaigns.list': tremendousSchemaEntry('campaigns.list'),
	'campaigns.update': tremendousSchemaEntry('campaigns.update'),
	'connectedOrganizationMembers.create': tremendousSchemaEntry(
		'connectedOrganizationMembers.create',
	),
	'connectedOrganizationMembers.createSession': tremendousSchemaEntry(
		'connectedOrganizationMembers.createSession',
	),
	'connectedOrganizationMembers.delete': tremendousSchemaEntry(
		'connectedOrganizationMembers.delete',
	),
	'connectedOrganizationMembers.get': tremendousSchemaEntry(
		'connectedOrganizationMembers.get',
	),
	'connectedOrganizationMembers.list': tremendousSchemaEntry(
		'connectedOrganizationMembers.list',
	),
	'connectedOrganizations.create': tremendousSchemaEntry(
		'connectedOrganizations.create',
	),
	'connectedOrganizations.delete': tremendousSchemaEntry(
		'connectedOrganizations.delete',
	),
	'connectedOrganizations.get': tremendousSchemaEntry(
		'connectedOrganizations.get',
	),
	'connectedOrganizations.list': tremendousSchemaEntry(
		'connectedOrganizations.list',
	),
	'exchangeRates.list': tremendousSchemaEntry('exchangeRates.list'),
	'fields.create': tremendousSchemaEntry('fields.create'),
	'fields.list': tremendousSchemaEntry('fields.list'),
	'fraudReviews.block': tremendousSchemaEntry('fraudReviews.block'),
	'fraudReviews.get': tremendousSchemaEntry('fraudReviews.get'),
	'fraudReviews.list': tremendousSchemaEntry('fraudReviews.list'),
	'fraudReviews.release': tremendousSchemaEntry('fraudReviews.release'),
	'fraudRules.configure': tremendousSchemaEntry('fraudRules.configure'),
	'fraudRules.delete': tremendousSchemaEntry('fraudRules.delete'),
	'fraudRules.list': tremendousSchemaEntry('fraudRules.list'),
	'fraudRules.updateList': tremendousSchemaEntry('fraudRules.updateList'),
	'fundingSources.get': tremendousSchemaEntry('fundingSources.get'),
	'fundingSources.list': tremendousSchemaEntry('fundingSources.list'),
	'invoices.create': tremendousSchemaEntry('invoices.create'),
	'invoices.delete': tremendousSchemaEntry('invoices.delete'),
	'invoices.downloadCsv': tremendousSchemaEntry('invoices.downloadCsv'),
	'invoices.downloadPdf': tremendousSchemaEntry('invoices.downloadPdf'),
	'invoices.get': tremendousSchemaEntry('invoices.get'),
	'invoices.list': tremendousSchemaEntry('invoices.list'),
	'members.create': tremendousSchemaEntry('members.create'),
	'members.delete': tremendousSchemaEntry('members.delete'),
	'members.get': tremendousSchemaEntry('members.get'),
	'members.list': tremendousSchemaEntry('members.list'),
	'members.update': tremendousSchemaEntry('members.update'),
	'orders.approve': tremendousSchemaEntry('orders.approve'),
	'orders.create': tremendousSchemaEntry('orders.create'),
	'orders.get': tremendousSchemaEntry('orders.get'),
	'orders.list': tremendousSchemaEntry('orders.list'),
	'orders.reject': tremendousSchemaEntry('orders.reject'),
	'organizations.create': tremendousSchemaEntry('organizations.create'),
	'organizations.list': tremendousSchemaEntry('organizations.list'),
	'products.get': tremendousSchemaEntry('products.get'),
	'products.list': tremendousSchemaEntry('products.list'),
	'reports.create': tremendousSchemaEntry('reports.create'),
	'reports.get': tremendousSchemaEntry('reports.get'),
	'rewards.cancel': tremendousSchemaEntry('rewards.cancel'),
	'rewards.generateLink': tremendousSchemaEntry('rewards.generateLink'),
	'rewards.get': tremendousSchemaEntry('rewards.get'),
	'rewards.list': tremendousSchemaEntry('rewards.list'),
	'rewards.resend': tremendousSchemaEntry('rewards.resend'),
	'roles.list': tremendousSchemaEntry('roles.list'),
	'topups.create': tremendousSchemaEntry('topups.create'),
	'topups.get': tremendousSchemaEntry('topups.get'),
	'topups.list': tremendousSchemaEntry('topups.list'),
	'webhooks.create': tremendousSchemaEntry('webhooks.create'),
	'webhooks.delete': tremendousSchemaEntry('webhooks.delete'),
	'webhooks.get': tremendousSchemaEntry('webhooks.get'),
	'webhooks.list': tremendousSchemaEntry('webhooks.list'),
	'webhooks.listEvents': tremendousSchemaEntry('webhooks.listEvents'),
	'webhooks.simulate': tremendousSchemaEntry('webhooks.simulate'),
} satisfies RequiredPluginEndpointSchemas<typeof tremendousEndpointsNested>;

export const tremendousEndpointMeta = {
	'balanceTransactions.list': {
		riskLevel: 'read',
		description: 'Fetch a list of all balance transactions on your account.',
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		description:
			'Create campaign. Use the Tremendous identifier for the resource you want to act on.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Retrieve a campaign, identified by the given `id` in the URL.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all campaigns created in your account.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		description:
			'Update campaign. Use the Tremendous identifier for the resource you want to act on.',
	},
	'connectedOrganizationMembers.create': {
		riskLevel: 'destructive',
		description: 'Create a connected organization member.',
	},
	'connectedOrganizationMembers.createSession': {
		riskLevel: 'destructive',
		description: 'Create a connected organization member session.',
	},
	'connectedOrganizationMembers.delete': {
		riskLevel: 'destructive',
		description:
			'Removes a connected organization member. If the member has completed registration and has an associated Tremendous member, that membership is also revoked. The connected organization itself is not affected.',
	},
	'connectedOrganizationMembers.get': {
		riskLevel: 'read',
		description:
			'Retrieve the connected organization member, identified by the given `id` in the URL.',
	},
	'connectedOrganizationMembers.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of connected organization members.',
	},
	'connectedOrganizations.create': {
		riskLevel: 'destructive',
		description:
			"Create a connected organization. Optionally pass `currency_code` to set the connected organization's balance currency. Supported values are `USD`, `EUR`, `GBP`, and `CAD`. If omitted, the balance currency defaults to `USD`. Optionally pass a `kyb_prefill` object to forward KYB (Know Your Business) details you have already collected for the end client. When provided, these values prefill the end client's onboarding form; the end client still reviews, edits where needed, and submits the form. Every `kyb_prefill` field is optional, but any value provided is validated. Malformed KYB details (for example an unsupported `country_code` or a malformed `website_url`) return a `400`.",
	},
	'connectedOrganizations.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a connected organization and revokes the associated OAuth connection. The underlying Tremendous organization is not affected and remains accessible.',
	},
	'connectedOrganizations.get': {
		riskLevel: 'read',
		description:
			'Retrieve the connected organization, identified by the given `id` in the URL.',
	},
	'connectedOrganizations.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of connected organizations.',
	},
	'exchangeRates.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of exchange rates.',
	},
	'fields.create': {
		riskLevel: 'write',
		description:
			'Create a custom field to be associated with rewards. Custom fields can be used for reporting and analytics purposes.',
	},
	'fields.list': {
		riskLevel: 'read',
		description:
			'For reporting and analytics purposes, custom fields can be associated with rewards generated through the API. Custom fields must be first added by members of your admin team through the Tremendous Dashboard.',
	},
	'fraudReviews.block': {
		riskLevel: 'destructive',
		description:
			'Completes the fraud review identified by the given `id` in the URL, and blocks the reward. The reward is canceled and the amount refunded.',
	},
	'fraudReviews.get': {
		riskLevel: 'read',
		description:
			"Retrieve the details of a fraud review, identified by the given `id` in the URL. Returns additional details regarding the fraud review beyond what's provided in the List fraud reviews endpoint, including reward details, recipient geolocation, etc.",
	},
	'fraudReviews.list': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of all fraud reviews. List can be filtered by status, created or redeemed at dates.',
	},
	'fraudReviews.release': {
		riskLevel: 'destructive',
		description:
			'Completes the fraud review identified by the given `id` in the URL, and releases the associated reward to the recipient.',
	},
	'fraudRules.configure': {
		riskLevel: 'destructive',
		description:
			'Configure a fraud rule of the type passed in the URL. If a rule of the same type already exists, it will be overwritten.',
	},
	'fraudRules.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the rule of the type passed in the URL.',
	},
	'fraudRules.list': {
		riskLevel: 'read',
		description:
			'List active fraud rules associated with the organization tied to your API key.',
	},
	'fraudRules.updateList': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to modify a list associated with an already-configured rule. Add and remove operations supported. For example, to append new IPs to the `review_ip` rule, a valid JSON body would be: ```json { "operation": "add", "config": { "ips": ["123.123.123.123"] } } ```.',
	},
	'fundingSources.get': {
		riskLevel: 'read',
		description:
			"Retrieve a funding source, identified by the given `id` in the URL. You can also use the following special keywords (case-insensitive): - `BALANCE` retrieves the organization's balance funding source. - `INVOICE` retrieves the organization's active commercial invoice funding source. Note: Commercial invoicing is only available to select Enterprise clients with an existing commercial invoicing setup. If your organization already uses commercial invoicing and you have questions, contact your Customer Success Manager.",
	},
	'fundingSources.list': {
		riskLevel: 'read',
		description:
			"Retrieve a list of all funding sources in your organization's account.",
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			"Creating an invoice is the way for your organization to fund your account's balance. 1. Create an invoice 2. Pay the invoice 3. Funds get added to your account's balance.",
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		description:
			'Removes an invoice. This has no further consequences but is a rather cosmetic operation.',
	},
	'invoices.downloadCsv': {
		riskLevel: 'read',
		description:
			'Generates a CSV version for an invoice listing the associated rewards and orders. Downloads are limited to 25 MiB.',
	},
	'invoices.downloadPdf': {
		riskLevel: 'read',
		description:
			'Generates a PDF version for an invoice. Downloads are limited to 25 MiB.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve an invoice, identified by the given `id` in the URL.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'Fetch a list of all invoices on your account.',
	},
	'members.create': {
		riskLevel: 'destructive',
		description:
			'Each organization has one or more users that can access and manage that organization. These users are called members. Members can take actions via the Tremendous web dashboard directly. These actions include adding funding sources to the organization, creating Campaigns, and more. ### Permissions Members can have a role that determine their permissions within the organization. Check the Roles API for the available roles. To create members of a sub-organization, use an API key for that organization. You can create one in the Tremendous dashboard. ### Inviting new members After creating a member, an automatic invite is sent to the email address. If the user is not registered yet, that person will then need to sign up for a Tremendous account.',
	},
	'members.delete': {
		riskLevel: 'destructive',
		description:
			"Removes an existing member from the organization, identified by the given `id` in the URL. The member loses access to the organization and a `MEMBERS.DELETED` webhook event is emitted. Admins can't be removed through the API. Remove an Admin in the Tremendous dashboard instead.",
	},
	'members.get': {
		riskLevel: 'read',
		description:
			'Retrieve member. Use the Tremendous identifier for the resource you want to act on.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			'To list members of a sub-organization, use an API key for that organization. You can create one in the Tremendous dashboard.',
	},
	'members.update': {
		riskLevel: 'destructive',
		description:
			'Updates the role of an existing member, identified by the given `id` in the URL. Check the Roles API for the roles available within the organization.',
	},
	'orders.approve': {
		riskLevel: 'destructive',
		description:
			"Approves an order that is pending review, identified by the given `id` in the URL. Approvals is a feature that requires orders to be approved by an organization admin before they are sent out. To enable approvals for your organization, please enable 'Allow approvals via API' via the organization''s 'Order Approvals' settings from the Tremendous dashboard.",
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			'Create and fund an order for a single reward. Use a stable external_id to retry the same order without issuing another reward. Check orders.get if a card payment outcome is pending.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Retrieve the order, identified by the given `id` in the URL.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of orders.',
	},
	'orders.reject': {
		riskLevel: 'destructive',
		description:
			"Rejects an order that is pending review, identified by the given `id` in the URL. Approvals is a feature that requires orders to be approved by an organization admin before they are sent out. To enable approvals for your organization, please enable 'Allow approvals via API' via the organization''s 'Order Approvals' settings from the Tremendous dashboard.",
	},
	'organizations.create': {
		riskLevel: 'destructive',
		description:
			'Organizations are a way to separate different parts of your business within the same Tremendous account. You can assign users in your Tremendous team as members to any organization. Users can be members of multiple organizations at once. API keys belong to a single organization. The API key used in a request determines on behalf of which organization the request is carried out. Important note: When creating an organization, you are required to either pass `with_api_key` or `copy_settings[user]` in the request body as `true`. This ensures that your new Organization can either be accessed via the API or the Dashboard.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'The returned list only includes the organization to which the API key belongs to, that is used for the request.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Retrieve a product, identified by the given `id` in the URL.',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of available products.',
	},
	'reports.create': {
		riskLevel: 'destructive',
		description:
			"Creating a report allows your organization to programmatically retrieve information that's available in our dashboard UI. This request creates a new report object with a unique ID, and kicks off an async report generation. To retrieve a completed report, either poll `/api/v2/reports/{id}` or listen for REPORTS webhook event. Pass `timezone` to interpret date filters and render timestamps in a specific time zone. Reports created through the API default to UTC and never use your organization's dashboard time zone.",
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Check an asynchronous report by ID. Once Tremendous makes the report available, download its file and return its contents.',
	},
	'rewards.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels a reward, identified by the given `id` in the URL. Only non-expired rewards with a delivery failure can be canceled. Rewards that have already been redeemed cannot be canceled: the request fails with a `422` error and the reward is left unchanged.',
	},
	'rewards.generateLink': {
		riskLevel: 'destructive',
		description:
			'Generate a redemption link for the reward identified by the `id` in the URL.',
	},
	'rewards.get': {
		riskLevel: 'read',
		description:
			'Retrieve the reward, identified by the given `id` in the URL.',
	},
	'rewards.list': {
		riskLevel: 'read',
		description:
			'Lists created rewards. Use custom_fields to filter rewards by the labels configured in Tremendous.',
	},
	'rewards.resend': {
		riskLevel: 'destructive',
		description:
			'Resends a reward, identified by the given `id` in the URL, to its recipient. Only rewards with a previous delivery failure can be resent.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'List all available roles in the organization.',
	},
	'topups.create': {
		riskLevel: 'destructive',
		description:
			'Create a topup. Use the Tremendous identifier for the resource you want to act on.',
	},
	'topups.get': {
		riskLevel: 'read',
		description: 'Retrieve a topup, identified by the given `id` in the URL.',
	},
	'topups.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all topup requests.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Tremendous uses webhooks as a notification system for various events that happen in your account. Every organization can define a single webhook endpoint where we send requests to, whenever an event happens. This endpoint allows you to setup that endpoint. The URL of the endpoint can be changed by making a request to this endpoint again with the new URL.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete webhook. Use the Tremendous identifier for the resource you want to act on.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Retrieve webhook. Use the Tremendous identifier for the resource you want to act on.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Every organization can only have one webhook. This endpoint shows the details about that webhook.',
	},
	'webhooks.listEvents': {
		riskLevel: 'read',
		description:
			'Lists all event types that can be sent to the configured webhook endpoint.',
	},
	'webhooks.simulate': {
		riskLevel: 'destructive',
		description:
			'Making a request to this endpoint will cause our system to trigger a webhook for the specified event. This can be very useful when testing the setup that processes webhooks on your end.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof tremendousEndpointsNested
>;
