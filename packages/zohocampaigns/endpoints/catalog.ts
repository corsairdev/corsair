// Generated with endpoints/operation-types.ts from the Zoho Campaigns API reference:
// one entry per operation in zohocampaigns-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohocampaignsSchemaEntry } from './openapi-schema';
import { createZohoCampaignsOperation as op } from './operations';

export const zohocampaignsEndpointsNested = {
	campaigns: {
		clone: op('campaigns.clone'),
		create: op('campaigns.create'),
		delete: op('campaigns.delete'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
		listSent: op('campaigns.listSent'),
		send: op('campaigns.send'),
	},
	contacts: {
		markDoNotMail: op('contacts.markDoNotMail'),
		subscribe: op('contacts.subscribe'),
		unsubscribe: op('contacts.unsubscribe'),
	},
	coupons: {
		get: op('coupons.get'),
		markUsed: op('coupons.markUsed'),
	},
	fields: {
		create: op('fields.create'),
		list: op('fields.list'),
	},
	lists: {
		addContacts: op('lists.addContacts'),
		countSubscribers: op('lists.countSubscribers'),
		createWithContacts: op('lists.createWithContacts'),
		delete: op('lists.delete'),
		getDetails: op('lists.getDetails'),
		list: op('lists.list'),
		listSubscribers: op('lists.listSubscribers'),
		update: op('lists.update'),
	},
	mergeTags: {
		create: op('mergeTags.create'),
	},
	reports: {
		get: op('reports.get'),
		getLast: op('reports.getLast'),
		listRecipients: op('reports.listRecipients'),
	},
	segments: {
		get: op('segments.get'),
		listContacts: op('segments.listContacts'),
	},
} as const;

export const zohocampaignsEndpointSchemas = {
	'campaigns.clone': zohocampaignsSchemaEntry('campaigns.clone'),
	'campaigns.create': zohocampaignsSchemaEntry('campaigns.create'),
	'campaigns.delete': zohocampaignsSchemaEntry('campaigns.delete'),
	'campaigns.get': zohocampaignsSchemaEntry('campaigns.get'),
	'campaigns.list': zohocampaignsSchemaEntry('campaigns.list'),
	'campaigns.listSent': zohocampaignsSchemaEntry('campaigns.listSent'),
	'campaigns.send': zohocampaignsSchemaEntry('campaigns.send'),
	'contacts.markDoNotMail': zohocampaignsSchemaEntry('contacts.markDoNotMail'),
	'contacts.subscribe': zohocampaignsSchemaEntry('contacts.subscribe'),
	'contacts.unsubscribe': zohocampaignsSchemaEntry('contacts.unsubscribe'),
	'coupons.get': zohocampaignsSchemaEntry('coupons.get'),
	'coupons.markUsed': zohocampaignsSchemaEntry('coupons.markUsed'),
	'fields.create': zohocampaignsSchemaEntry('fields.create'),
	'fields.list': zohocampaignsSchemaEntry('fields.list'),
	'lists.addContacts': zohocampaignsSchemaEntry('lists.addContacts'),
	'lists.countSubscribers': zohocampaignsSchemaEntry('lists.countSubscribers'),
	'lists.createWithContacts': zohocampaignsSchemaEntry(
		'lists.createWithContacts',
	),
	'lists.delete': zohocampaignsSchemaEntry('lists.delete'),
	'lists.getDetails': zohocampaignsSchemaEntry('lists.getDetails'),
	'lists.list': zohocampaignsSchemaEntry('lists.list'),
	'lists.listSubscribers': zohocampaignsSchemaEntry('lists.listSubscribers'),
	'lists.update': zohocampaignsSchemaEntry('lists.update'),
	'mergeTags.create': zohocampaignsSchemaEntry('mergeTags.create'),
	'reports.get': zohocampaignsSchemaEntry('reports.get'),
	'reports.getLast': zohocampaignsSchemaEntry('reports.getLast'),
	'reports.listRecipients': zohocampaignsSchemaEntry('reports.listRecipients'),
	'segments.get': zohocampaignsSchemaEntry('segments.get'),
	'segments.listContacts': zohocampaignsSchemaEntry('segments.listContacts'),
} satisfies RequiredPluginEndpointSchemas<typeof zohocampaignsEndpointsNested>;

export const zohocampaignsEndpointMeta = {
	'campaigns.clone': {
		riskLevel: 'write',
		description: 'Create a new draft from an existing campaign.',
	},
	'campaigns.create': {
		riskLevel: 'write',
		description:
			'Create a campaign draft with a sender and target audience. Supply at least one mailing list in list_details or one segment in segments.',
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing campaign.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'Get the details and status of a campaign.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'List recent campaigns, optionally filtered by status.',
	},
	'campaigns.listSent': {
		riskLevel: 'read',
		description: 'List the most recently sent campaigns.',
	},
	'campaigns.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send a campaign now, or schedule it with all four scheduledate, schedulehour, scheduleminute, and am_pm fields.',
	},
	'contacts.markDoNotMail': {
		riskLevel: 'write',
		description: 'Put a contact on the do-not-mail registry.',
	},
	'contacts.subscribe': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Subscribe or update a contact on a mailing list.',
	},
	'contacts.unsubscribe': {
		riskLevel: 'write',
		description: 'Unsubscribe a contact from a mailing list.',
	},
	'coupons.get': {
		riskLevel: 'read',
		description: 'Get the details for a campaign coupon.',
	},
	'coupons.markUsed': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Mark an existing campaign coupon as used.',
	},
	'fields.create': {
		riskLevel: 'write',
		description: 'Create a custom contact field.',
	},
	'fields.list': {
		riskLevel: 'read',
		description: 'List fields available on contacts.',
	},
	'lists.addContacts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Add contacts to an existing mailing list in bulk.',
	},
	'lists.countSubscribers': {
		riskLevel: 'read',
		description: 'Count mailing list subscribers by status.',
	},
	'lists.createWithContacts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a mailing list and add its first contacts.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a mailing list and optionally delete its contacts.',
	},
	'lists.getDetails': {
		riskLevel: 'read',
		description: 'Get contact and campaign details for a mailing list.',
	},
	'lists.list': {
		riskLevel: 'read',
		description: 'List mailing lists with pagination.',
	},
	'lists.listSubscribers': {
		riskLevel: 'read',
		description: 'List the subscribers on a mailing list.',
	},
	'lists.update': {
		riskLevel: 'write',
		description: 'Rename a mailing list and set its signup form availability.',
	},
	'mergeTags.create': {
		riskLevel: 'write',
		description: 'Create a custom merge tag for campaign content.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Get the report for a campaign.',
	},
	'reports.getLast': {
		riskLevel: 'read',
		description: 'Get the most recent campaign report.',
	},
	'reports.listRecipients': {
		riskLevel: 'read',
		description:
			'List campaign recipients for a selected delivery or engagement action.',
	},
	'segments.get': {
		riskLevel: 'read',
		description: 'Get details for a mailing list segment.',
	},
	'segments.listContacts': {
		riskLevel: 'read',
		description: 'List contacts in a mailing list segment.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohocampaignsEndpointsNested
>;
