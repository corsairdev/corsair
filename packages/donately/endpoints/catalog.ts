// Generated with endpoints/operation-types.ts from Donately's OpenAPI spec:
// one entry per operation in donately-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { donatelySchemaEntry } from './openapi-schema';
import { createDonatelyOperation as op } from './operations';

export const donatelyEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		getCurrent: op('accounts.getCurrent'),
		list: op('accounts.list'),
	},
	campaigns: {
		delete: op('campaigns.delete'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
	},
	donations: {
		create: op('donations.create'),
		get: op('donations.get'),
		list: op('donations.list'),
		refund: op('donations.refund'),
		sendReceipt: op('donations.sendReceipt'),
	},
	forms: {
		delete: op('forms.delete'),
		get: op('forms.get'),
		getConfig: op('forms.getConfig'),
		list: op('forms.list'),
		setDefault: op('forms.setDefault'),
	},
	fundraisers: {
		get: op('fundraisers.get'),
		list: op('fundraisers.list'),
	},
	people: {
		get: op('people.get'),
		list: op('people.list'),
	},
	subscriptions: {
		chargeNow: op('subscriptions.chargeNow'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const donatelyEndpointSchemas = {
	'accounts.get': donatelySchemaEntry('accounts.get'),
	'accounts.getCurrent': donatelySchemaEntry('accounts.getCurrent'),
	'accounts.list': donatelySchemaEntry('accounts.list'),
	'campaigns.delete': donatelySchemaEntry('campaigns.delete'),
	'campaigns.get': donatelySchemaEntry('campaigns.get'),
	'campaigns.list': donatelySchemaEntry('campaigns.list'),
	'donations.create': donatelySchemaEntry('donations.create'),
	'donations.get': donatelySchemaEntry('donations.get'),
	'donations.list': donatelySchemaEntry('donations.list'),
	'donations.refund': donatelySchemaEntry('donations.refund'),
	'donations.sendReceipt': donatelySchemaEntry('donations.sendReceipt'),
	'forms.delete': donatelySchemaEntry('forms.delete'),
	'forms.get': donatelySchemaEntry('forms.get'),
	'forms.getConfig': donatelySchemaEntry('forms.getConfig'),
	'forms.list': donatelySchemaEntry('forms.list'),
	'forms.setDefault': donatelySchemaEntry('forms.setDefault'),
	'fundraisers.get': donatelySchemaEntry('fundraisers.get'),
	'fundraisers.list': donatelySchemaEntry('fundraisers.list'),
	'people.get': donatelySchemaEntry('people.get'),
	'people.list': donatelySchemaEntry('people.list'),
	'subscriptions.chargeNow': donatelySchemaEntry('subscriptions.chargeNow'),
	'subscriptions.get': donatelySchemaEntry('subscriptions.get'),
	'subscriptions.list': donatelySchemaEntry('subscriptions.list'),
	'webhooks.create': donatelySchemaEntry('webhooks.create'),
	'webhooks.delete': donatelySchemaEntry('webhooks.delete'),
	'webhooks.get': donatelySchemaEntry('webhooks.get'),
	'webhooks.list': donatelySchemaEntry('webhooks.list'),
	'webhooks.update': donatelySchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof donatelyEndpointsNested>;

export const donatelyEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieve an organization by its Donately account ID.',
	},
	'accounts.getCurrent': {
		riskLevel: 'read',
		description:
			'Retrieve the organization associated with the authenticated API token.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List the organizations accessible to the authenticated token.',
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a campaign by its ID.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Retrieve campaign details, including the fundraising goal and total raised.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Find campaigns by publication status, campaign type, title or content. Set the connected account ID before calling this endpoint.',
	},
	'donations.create': {
		riskLevel: 'destructive',
		description:
			'Record a donation using the specified amount and attribution. This may initiate a payment. Set the connected account ID before calling this endpoint.',
	},
	'donations.get': {
		riskLevel: 'read',
		description:
			'Retrieve a donation and its related campaign and recurring gift information.',
	},
	'donations.list': {
		riskLevel: 'read',
		description:
			'Find donations by donor, campaign, amount, date range, and payment status. Set the connected account ID before calling this endpoint.',
	},
	'donations.refund': {
		riskLevel: 'destructive',
		description:
			'Issue a donation refund through its original payment processor.',
	},
	'donations.sendReceipt': {
		riskLevel: 'destructive',
		description: 'Resend the donation receipt email to the donor.',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a donation form by its ID.',
	},
	'forms.get': {
		riskLevel: 'read',
		description: 'Retrieve a donation form by its Donately form ID.',
	},
	'forms.getConfig': {
		riskLevel: 'read',
		description:
			'Retrieve the configuration used to render an embeddable donation form.',
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			'List donation forms belonging to the organization. Set the connected account ID before calling this endpoint.',
	},
	'forms.setDefault': {
		riskLevel: 'destructive',
		description: 'Change the default donation form for the organization.',
	},
	'fundraisers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a fundraiser, its parent campaign, and fundraising totals.',
	},
	'fundraisers.list': {
		riskLevel: 'read',
		description:
			'List individual and team fundraisers. Filter results to one parent campaign. Set the connected account ID before calling this endpoint.',
	},
	'people.get': {
		riskLevel: 'read',
		description: 'Retrieve a donor or contact by their Donately person ID.',
	},
	'people.list': {
		riskLevel: 'read',
		description:
			'Find donor and contact records by name or email. Set the connected account ID before calling this endpoint.',
	},
	'subscriptions.chargeNow': {
		riskLevel: 'destructive',
		description: 'Immediately charge the recurring donation payment method.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a recurring gift schedule, its current status, and its next charge date.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List scheduled recurring donations for the organization. Set the connected account ID before calling this endpoint.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Subscribe a URL to Donately account events. This sends future delivery payloads to that URL. Set the connected account ID before calling this endpoint.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Remove the outgoing webhook and its delivery history.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Inspect a webhook subscription and its delivery and failure counts.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'List outgoing event subscriptions and filter by hook, delivery status, or disabled state. Set the connected account ID before calling this endpoint.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Change the URL or title of a webhook, or pause or resume its deliveries.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof donatelyEndpointsNested>;
