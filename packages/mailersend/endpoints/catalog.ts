// Generated with endpoints/operation-types.ts from an OpenAPI document built from MailerSend's API reference:
// one entry per operation in mailersend-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { mailersendSchemaEntry } from './openapi-schema';
import { createMailerSendOperation as op } from './operations';

export const mailersendEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	activity: {
		get: op('activity.get'),
		list: op('activity.list'),
	},
	analytics: {
		getByDate: op('analytics.getByDate'),
		getOpensByCountry: op('analytics.getOpensByCountry'),
		getOpensByReadingEnvironment: op('analytics.getOpensByReadingEnvironment'),
		getOpensByUserAgent: op('analytics.getOpensByUserAgent'),
	},
	apiQuota: {
		get: op('apiQuota.get'),
	},
	blocklistMonitors: {
		create: op('blocklistMonitors.create'),
		delete: op('blocklistMonitors.delete'),
		get: op('blocklistMonitors.get'),
		list: op('blocklistMonitors.list'),
		update: op('blocklistMonitors.update'),
	},
	bulkEmails: {
		getStatus: op('bulkEmails.getStatus'),
		send: op('bulkEmails.send'),
	},
	dmarcMonitors: {
		addFavoriteIp: op('dmarcMonitors.addFavoriteIp'),
		create: op('dmarcMonitors.create'),
		delete: op('dmarcMonitors.delete'),
		getIpReport: op('dmarcMonitors.getIpReport'),
		getReport: op('dmarcMonitors.getReport'),
		list: op('dmarcMonitors.list'),
		listReportSources: op('dmarcMonitors.listReportSources'),
		removeFavoriteIp: op('dmarcMonitors.removeFavoriteIp'),
		update: op('dmarcMonitors.update'),
	},
	domains: {
		create: op('domains.create'),
		delete: op('domains.delete'),
		get: op('domains.get'),
		getDnsRecords: op('domains.getDnsRecords'),
		getVerificationStatus: op('domains.getVerificationStatus'),
		list: op('domains.list'),
		listRecipients: op('domains.listRecipients'),
		updateSettings: op('domains.updateSettings'),
	},
	emailVerification: {
		createList: op('emailVerification.createList'),
		getAsyncStatus: op('emailVerification.getAsyncStatus'),
		getList: op('emailVerification.getList'),
		getListResults: op('emailVerification.getListResults'),
		listLists: op('emailVerification.listLists'),
		verify: op('emailVerification.verify'),
		verifyAsync: op('emailVerification.verifyAsync'),
		verifyList: op('emailVerification.verifyList'),
	},
	emails: {
		get: op('emails.get'),
		list: op('emails.list'),
		send: op('emails.send'),
	},
	inboundRoutes: {
		create: op('inboundRoutes.create'),
		delete: op('inboundRoutes.delete'),
		get: op('inboundRoutes.get'),
		list: op('inboundRoutes.list'),
		update: op('inboundRoutes.update'),
	},
	invites: {
		delete: op('invites.delete'),
		get: op('invites.get'),
		list: op('invites.list'),
		resend: op('invites.resend'),
	},
	messages: {
		get: op('messages.get'),
		list: op('messages.list'),
	},
	recipients: {
		delete: op('recipients.delete'),
		get: op('recipients.get'),
		list: op('recipients.list'),
	},
	scheduledMessages: {
		delete: op('scheduledMessages.delete'),
		get: op('scheduledMessages.get'),
		list: op('scheduledMessages.list'),
	},
	senderIdentities: {
		create: op('senderIdentities.create'),
		delete: op('senderIdentities.delete'),
		deleteByEmail: op('senderIdentities.deleteByEmail'),
		get: op('senderIdentities.get'),
		getByEmail: op('senderIdentities.getByEmail'),
		list: op('senderIdentities.list'),
		resendVerification: op('senderIdentities.resendVerification'),
		update: op('senderIdentities.update'),
		updateByEmail: op('senderIdentities.updateByEmail'),
	},
	sms: {
		send: op('sms.send'),
	},
	smsActivity: {
		list: op('smsActivity.list'),
	},
	smsInboundRoutes: {
		create: op('smsInboundRoutes.create'),
		delete: op('smsInboundRoutes.delete'),
		get: op('smsInboundRoutes.get'),
		list: op('smsInboundRoutes.list'),
		update: op('smsInboundRoutes.update'),
	},
	smsMessages: {
		get: op('smsMessages.get'),
		list: op('smsMessages.list'),
	},
	smsNumbers: {
		delete: op('smsNumbers.delete'),
		get: op('smsNumbers.get'),
		list: op('smsNumbers.list'),
		update: op('smsNumbers.update'),
	},
	smsRecipients: {
		get: op('smsRecipients.get'),
		list: op('smsRecipients.list'),
		update: op('smsRecipients.update'),
	},
	smsWebhooks: {
		create: op('smsWebhooks.create'),
		delete: op('smsWebhooks.delete'),
		get: op('smsWebhooks.get'),
		list: op('smsWebhooks.list'),
		update: op('smsWebhooks.update'),
	},
	smtpUsers: {
		create: op('smtpUsers.create'),
		delete: op('smtpUsers.delete'),
		get: op('smtpUsers.get'),
		list: op('smtpUsers.list'),
		update: op('smtpUsers.update'),
	},
	suppressions: {
		blocklist: {
			add: op('suppressions.blocklist.add'),
			deleteAll: op('suppressions.blocklist.deleteAll'),
			deleteMany: op('suppressions.blocklist.deleteMany'),
			list: op('suppressions.blocklist.list'),
		},
		hardBounces: {
			add: op('suppressions.hardBounces.add'),
			deleteAll: op('suppressions.hardBounces.deleteAll'),
			deleteMany: op('suppressions.hardBounces.deleteMany'),
			list: op('suppressions.hardBounces.list'),
		},
		onHoldList: {
			deleteAll: op('suppressions.onHoldList.deleteAll'),
			deleteMany: op('suppressions.onHoldList.deleteMany'),
			list: op('suppressions.onHoldList.list'),
		},
		spamComplaints: {
			add: op('suppressions.spamComplaints.add'),
			deleteAll: op('suppressions.spamComplaints.deleteAll'),
			deleteMany: op('suppressions.spamComplaints.deleteMany'),
			list: op('suppressions.spamComplaints.list'),
		},
		unsubscribes: {
			add: op('suppressions.unsubscribes.add'),
			deleteAll: op('suppressions.unsubscribes.deleteAll'),
			deleteMany: op('suppressions.unsubscribes.deleteMany'),
			list: op('suppressions.unsubscribes.list'),
		},
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
	tokens: {
		create: op('tokens.create'),
		delete: op('tokens.delete'),
		get: op('tokens.get'),
		list: op('tokens.list'),
		rename: op('tokens.rename'),
		updateStatus: op('tokens.updateStatus'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	whatsapp: {
		getInboundMessage: op('whatsapp.getInboundMessage'),
		getItem: op('whatsapp.getItem'),
		getMessage: op('whatsapp.getMessage'),
		getRecipient: op('whatsapp.getRecipient'),
		getTemplate: op('whatsapp.getTemplate'),
		listActivities: op('whatsapp.listActivities'),
		listInboundMessages: op('whatsapp.listInboundMessages'),
		listItems: op('whatsapp.listItems'),
		listMessages: op('whatsapp.listMessages'),
		listRecipients: op('whatsapp.listRecipients'),
		listTemplates: op('whatsapp.listTemplates'),
		send: op('whatsapp.send'),
	},
} as const;

export const mailersendEndpointSchemas = {
	'account.get': mailersendSchemaEntry('account.get'),
	'activity.get': mailersendSchemaEntry('activity.get'),
	'activity.list': mailersendSchemaEntry('activity.list'),
	'analytics.getByDate': mailersendSchemaEntry('analytics.getByDate'),
	'analytics.getOpensByCountry': mailersendSchemaEntry(
		'analytics.getOpensByCountry',
	),
	'analytics.getOpensByReadingEnvironment': mailersendSchemaEntry(
		'analytics.getOpensByReadingEnvironment',
	),
	'analytics.getOpensByUserAgent': mailersendSchemaEntry(
		'analytics.getOpensByUserAgent',
	),
	'apiQuota.get': mailersendSchemaEntry('apiQuota.get'),
	'blocklistMonitors.create': mailersendSchemaEntry('blocklistMonitors.create'),
	'blocklistMonitors.delete': mailersendSchemaEntry('blocklistMonitors.delete'),
	'blocklistMonitors.get': mailersendSchemaEntry('blocklistMonitors.get'),
	'blocklistMonitors.list': mailersendSchemaEntry('blocklistMonitors.list'),
	'blocklistMonitors.update': mailersendSchemaEntry('blocklistMonitors.update'),
	'bulkEmails.getStatus': mailersendSchemaEntry('bulkEmails.getStatus'),
	'bulkEmails.send': mailersendSchemaEntry('bulkEmails.send'),
	'dmarcMonitors.addFavoriteIp': mailersendSchemaEntry(
		'dmarcMonitors.addFavoriteIp',
	),
	'dmarcMonitors.create': mailersendSchemaEntry('dmarcMonitors.create'),
	'dmarcMonitors.delete': mailersendSchemaEntry('dmarcMonitors.delete'),
	'dmarcMonitors.getIpReport': mailersendSchemaEntry(
		'dmarcMonitors.getIpReport',
	),
	'dmarcMonitors.getReport': mailersendSchemaEntry('dmarcMonitors.getReport'),
	'dmarcMonitors.list': mailersendSchemaEntry('dmarcMonitors.list'),
	'dmarcMonitors.listReportSources': mailersendSchemaEntry(
		'dmarcMonitors.listReportSources',
	),
	'dmarcMonitors.removeFavoriteIp': mailersendSchemaEntry(
		'dmarcMonitors.removeFavoriteIp',
	),
	'dmarcMonitors.update': mailersendSchemaEntry('dmarcMonitors.update'),
	'domains.create': mailersendSchemaEntry('domains.create'),
	'domains.delete': mailersendSchemaEntry('domains.delete'),
	'domains.get': mailersendSchemaEntry('domains.get'),
	'domains.getDnsRecords': mailersendSchemaEntry('domains.getDnsRecords'),
	'domains.getVerificationStatus': mailersendSchemaEntry(
		'domains.getVerificationStatus',
	),
	'domains.list': mailersendSchemaEntry('domains.list'),
	'domains.listRecipients': mailersendSchemaEntry('domains.listRecipients'),
	'domains.updateSettings': mailersendSchemaEntry('domains.updateSettings'),
	'emailVerification.createList': mailersendSchemaEntry(
		'emailVerification.createList',
	),
	'emailVerification.getAsyncStatus': mailersendSchemaEntry(
		'emailVerification.getAsyncStatus',
	),
	'emailVerification.getList': mailersendSchemaEntry(
		'emailVerification.getList',
	),
	'emailVerification.getListResults': mailersendSchemaEntry(
		'emailVerification.getListResults',
	),
	'emailVerification.listLists': mailersendSchemaEntry(
		'emailVerification.listLists',
	),
	'emailVerification.verify': mailersendSchemaEntry('emailVerification.verify'),
	'emailVerification.verifyAsync': mailersendSchemaEntry(
		'emailVerification.verifyAsync',
	),
	'emailVerification.verifyList': mailersendSchemaEntry(
		'emailVerification.verifyList',
	),
	'emails.get': mailersendSchemaEntry('emails.get'),
	'emails.list': mailersendSchemaEntry('emails.list'),
	'emails.send': mailersendSchemaEntry('emails.send'),
	'inboundRoutes.create': mailersendSchemaEntry('inboundRoutes.create'),
	'inboundRoutes.delete': mailersendSchemaEntry('inboundRoutes.delete'),
	'inboundRoutes.get': mailersendSchemaEntry('inboundRoutes.get'),
	'inboundRoutes.list': mailersendSchemaEntry('inboundRoutes.list'),
	'inboundRoutes.update': mailersendSchemaEntry('inboundRoutes.update'),
	'invites.delete': mailersendSchemaEntry('invites.delete'),
	'invites.get': mailersendSchemaEntry('invites.get'),
	'invites.list': mailersendSchemaEntry('invites.list'),
	'invites.resend': mailersendSchemaEntry('invites.resend'),
	'messages.get': mailersendSchemaEntry('messages.get'),
	'messages.list': mailersendSchemaEntry('messages.list'),
	'recipients.delete': mailersendSchemaEntry('recipients.delete'),
	'recipients.get': mailersendSchemaEntry('recipients.get'),
	'recipients.list': mailersendSchemaEntry('recipients.list'),
	'scheduledMessages.delete': mailersendSchemaEntry('scheduledMessages.delete'),
	'scheduledMessages.get': mailersendSchemaEntry('scheduledMessages.get'),
	'scheduledMessages.list': mailersendSchemaEntry('scheduledMessages.list'),
	'senderIdentities.create': mailersendSchemaEntry('senderIdentities.create'),
	'senderIdentities.delete': mailersendSchemaEntry('senderIdentities.delete'),
	'senderIdentities.deleteByEmail': mailersendSchemaEntry(
		'senderIdentities.deleteByEmail',
	),
	'senderIdentities.get': mailersendSchemaEntry('senderIdentities.get'),
	'senderIdentities.getByEmail': mailersendSchemaEntry(
		'senderIdentities.getByEmail',
	),
	'senderIdentities.list': mailersendSchemaEntry('senderIdentities.list'),
	'senderIdentities.resendVerification': mailersendSchemaEntry(
		'senderIdentities.resendVerification',
	),
	'senderIdentities.update': mailersendSchemaEntry('senderIdentities.update'),
	'senderIdentities.updateByEmail': mailersendSchemaEntry(
		'senderIdentities.updateByEmail',
	),
	'sms.send': mailersendSchemaEntry('sms.send'),
	'smsActivity.list': mailersendSchemaEntry('smsActivity.list'),
	'smsInboundRoutes.create': mailersendSchemaEntry('smsInboundRoutes.create'),
	'smsInboundRoutes.delete': mailersendSchemaEntry('smsInboundRoutes.delete'),
	'smsInboundRoutes.get': mailersendSchemaEntry('smsInboundRoutes.get'),
	'smsInboundRoutes.list': mailersendSchemaEntry('smsInboundRoutes.list'),
	'smsInboundRoutes.update': mailersendSchemaEntry('smsInboundRoutes.update'),
	'smsMessages.get': mailersendSchemaEntry('smsMessages.get'),
	'smsMessages.list': mailersendSchemaEntry('smsMessages.list'),
	'smsNumbers.delete': mailersendSchemaEntry('smsNumbers.delete'),
	'smsNumbers.get': mailersendSchemaEntry('smsNumbers.get'),
	'smsNumbers.list': mailersendSchemaEntry('smsNumbers.list'),
	'smsNumbers.update': mailersendSchemaEntry('smsNumbers.update'),
	'smsRecipients.get': mailersendSchemaEntry('smsRecipients.get'),
	'smsRecipients.list': mailersendSchemaEntry('smsRecipients.list'),
	'smsRecipients.update': mailersendSchemaEntry('smsRecipients.update'),
	'smsWebhooks.create': mailersendSchemaEntry('smsWebhooks.create'),
	'smsWebhooks.delete': mailersendSchemaEntry('smsWebhooks.delete'),
	'smsWebhooks.get': mailersendSchemaEntry('smsWebhooks.get'),
	'smsWebhooks.list': mailersendSchemaEntry('smsWebhooks.list'),
	'smsWebhooks.update': mailersendSchemaEntry('smsWebhooks.update'),
	'smtpUsers.create': mailersendSchemaEntry('smtpUsers.create'),
	'smtpUsers.delete': mailersendSchemaEntry('smtpUsers.delete'),
	'smtpUsers.get': mailersendSchemaEntry('smtpUsers.get'),
	'smtpUsers.list': mailersendSchemaEntry('smtpUsers.list'),
	'smtpUsers.update': mailersendSchemaEntry('smtpUsers.update'),
	'suppressions.blocklist.add': mailersendSchemaEntry(
		'suppressions.blocklist.add',
	),
	'suppressions.blocklist.deleteAll': mailersendSchemaEntry(
		'suppressions.blocklist.deleteAll',
	),
	'suppressions.blocklist.deleteMany': mailersendSchemaEntry(
		'suppressions.blocklist.deleteMany',
	),
	'suppressions.blocklist.list': mailersendSchemaEntry(
		'suppressions.blocklist.list',
	),
	'suppressions.hardBounces.add': mailersendSchemaEntry(
		'suppressions.hardBounces.add',
	),
	'suppressions.hardBounces.deleteAll': mailersendSchemaEntry(
		'suppressions.hardBounces.deleteAll',
	),
	'suppressions.hardBounces.deleteMany': mailersendSchemaEntry(
		'suppressions.hardBounces.deleteMany',
	),
	'suppressions.hardBounces.list': mailersendSchemaEntry(
		'suppressions.hardBounces.list',
	),
	'suppressions.onHoldList.deleteAll': mailersendSchemaEntry(
		'suppressions.onHoldList.deleteAll',
	),
	'suppressions.onHoldList.deleteMany': mailersendSchemaEntry(
		'suppressions.onHoldList.deleteMany',
	),
	'suppressions.onHoldList.list': mailersendSchemaEntry(
		'suppressions.onHoldList.list',
	),
	'suppressions.spamComplaints.add': mailersendSchemaEntry(
		'suppressions.spamComplaints.add',
	),
	'suppressions.spamComplaints.deleteAll': mailersendSchemaEntry(
		'suppressions.spamComplaints.deleteAll',
	),
	'suppressions.spamComplaints.deleteMany': mailersendSchemaEntry(
		'suppressions.spamComplaints.deleteMany',
	),
	'suppressions.spamComplaints.list': mailersendSchemaEntry(
		'suppressions.spamComplaints.list',
	),
	'suppressions.unsubscribes.add': mailersendSchemaEntry(
		'suppressions.unsubscribes.add',
	),
	'suppressions.unsubscribes.deleteAll': mailersendSchemaEntry(
		'suppressions.unsubscribes.deleteAll',
	),
	'suppressions.unsubscribes.deleteMany': mailersendSchemaEntry(
		'suppressions.unsubscribes.deleteMany',
	),
	'suppressions.unsubscribes.list': mailersendSchemaEntry(
		'suppressions.unsubscribes.list',
	),
	'templates.create': mailersendSchemaEntry('templates.create'),
	'templates.delete': mailersendSchemaEntry('templates.delete'),
	'templates.get': mailersendSchemaEntry('templates.get'),
	'templates.list': mailersendSchemaEntry('templates.list'),
	'templates.update': mailersendSchemaEntry('templates.update'),
	'tokens.create': mailersendSchemaEntry('tokens.create'),
	'tokens.delete': mailersendSchemaEntry('tokens.delete'),
	'tokens.get': mailersendSchemaEntry('tokens.get'),
	'tokens.list': mailersendSchemaEntry('tokens.list'),
	'tokens.rename': mailersendSchemaEntry('tokens.rename'),
	'tokens.updateStatus': mailersendSchemaEntry('tokens.updateStatus'),
	'users.create': mailersendSchemaEntry('users.create'),
	'users.delete': mailersendSchemaEntry('users.delete'),
	'users.get': mailersendSchemaEntry('users.get'),
	'users.list': mailersendSchemaEntry('users.list'),
	'users.update': mailersendSchemaEntry('users.update'),
	'webhooks.create': mailersendSchemaEntry('webhooks.create'),
	'webhooks.delete': mailersendSchemaEntry('webhooks.delete'),
	'webhooks.get': mailersendSchemaEntry('webhooks.get'),
	'webhooks.list': mailersendSchemaEntry('webhooks.list'),
	'webhooks.update': mailersendSchemaEntry('webhooks.update'),
	'whatsapp.getInboundMessage': mailersendSchemaEntry(
		'whatsapp.getInboundMessage',
	),
	'whatsapp.getItem': mailersendSchemaEntry('whatsapp.getItem'),
	'whatsapp.getMessage': mailersendSchemaEntry('whatsapp.getMessage'),
	'whatsapp.getRecipient': mailersendSchemaEntry('whatsapp.getRecipient'),
	'whatsapp.getTemplate': mailersendSchemaEntry('whatsapp.getTemplate'),
	'whatsapp.listActivities': mailersendSchemaEntry('whatsapp.listActivities'),
	'whatsapp.listInboundMessages': mailersendSchemaEntry(
		'whatsapp.listInboundMessages',
	),
	'whatsapp.listItems': mailersendSchemaEntry('whatsapp.listItems'),
	'whatsapp.listMessages': mailersendSchemaEntry('whatsapp.listMessages'),
	'whatsapp.listRecipients': mailersendSchemaEntry('whatsapp.listRecipients'),
	'whatsapp.listTemplates': mailersendSchemaEntry('whatsapp.listTemplates'),
	'whatsapp.send': mailersendSchemaEntry('whatsapp.send'),
} satisfies RequiredPluginEndpointSchemas<typeof mailersendEndpointsNested>;

export const mailersendEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Retrieve the account behind your API token.',
	},
	'activity.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single activity. Returns the record: `id`, `created_at`, `updated_at`, `type`, `email`.',
	},
	'activity.list': {
		riskLevel: 'read',
		description:
			'With this endpoint, you can retrieve every single data point of the activity that happened for a specific domain. Obtain a list of activities. Only activity that is still stored is returned. How long activity is stored depends on the data retention the account had when the email was sent.',
	},
	'analytics.getByDate': {
		riskLevel: 'read',
		description: 'Retrieve data grouped by date, based on activity.',
	},
	'analytics.getOpensByCountry': {
		riskLevel: 'read',
		description: 'Retrieve data grouped by country, based on activity.',
	},
	'analytics.getOpensByReadingEnvironment': {
		riskLevel: 'read',
		description:
			'Retrieve data grouped by the reading environment (webmail, mobile, desktop), based on activity.',
	},
	'analytics.getOpensByUserAgent': {
		riskLevel: 'read',
		description:
			'Retrieve data grouped by user-agent name (browser and operating system), based on activity.',
	},
	'apiQuota.get': {
		riskLevel: 'read',
		description:
			'The `/v1/api-quota` endpoint reports how many requests you have remaining and when your limit resets. Requests to this endpoint do not count toward your quota.',
	},
	'blocklistMonitors.create': {
		riskLevel: 'destructive',
		description:
			'Create a new blocklist monitor. Requires `address` in the body; returns the record: `id`, `name`, `address`, `type`, `in_progress`, `notify` and more.',
	},
	'blocklistMonitors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a blocklist monitor. Answers 204 with no body.',
	},
	'blocklistMonitors.get': {
		riskLevel: 'read',
		description: 'Retrieve information about a specific blocklist monitor.',
	},
	'blocklistMonitors.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of your blocklist monitors.',
	},
	'blocklistMonitors.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing blocklist monitor. Takes `name`, `notify`, `notify_email`, `notify_address` in the body; returns the record: `id`, `name`, `address`, `type`, `in_progress`, `notify` and more.',
	},
	'bulkEmails.getStatus': {
		riskLevel: 'read',
		description:
			'Get the bulk email information like validation errors, failed emails and more. Check the bulk email status.',
	},
	'bulkEmails.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This endpoint allows you to send multiple asynchronous emails. It returns the status of the request sent with a `bulk_email_id` that can be used to continuously query for the status using the Email API. Prevent long waiting periods for a response, each email validation is done after the request and then the result is stored. If there is any validation error, you can query it using the `bulk_email_id` provided. Send a bulk email. Needs a Hobby plan or higher; takes up to 500 emails per call (5 on Sandbox), each counting toward the plan's sending quota.",
	},
	'dmarcMonitors.addFavoriteIp': {
		riskLevel: 'write',
		description:
			'Mark an IP address as a favorite for a monitor. Returns a JSON array.',
	},
	'dmarcMonitors.create': {
		riskLevel: 'write',
		description: 'Create a new DMARC monitor for a domain.',
	},
	'dmarcMonitors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a DMARC monitor. Answers 204 with no body.',
	},
	'dmarcMonitors.getIpReport': {
		riskLevel: 'read',
		description: 'Retrieve detailed DMARC reports for a specific IP address.',
	},
	'dmarcMonitors.getReport': {
		riskLevel: 'read',
		description: 'Retrieve aggregated DMARC reports for a monitor.',
	},
	'dmarcMonitors.list': {
		riskLevel: 'read',
		description: 'Retrieve information about multiple DMARC monitors.',
	},
	'dmarcMonitors.listReportSources': {
		riskLevel: 'read',
		description:
			'Retrieve a list of report sources for a monitor. Returns a list of items (`report_source`, `reports`).',
	},
	'dmarcMonitors.removeFavoriteIp': {
		riskLevel: 'destructive',
		description:
			'Remove an IP address from favorites for a monitor. Answers 204 with no body.',
	},
	'dmarcMonitors.update': {
		riskLevel: 'write',
		description:
			'Update a DMARC monitor. Requires `wanted_dmarc_record` in the body; returns the record: `id`, `dmarc_record`, `wanted_dmarc_record`, `dmarc_valid`, `dmarc_record_checked_at`, `spf_record` and more.',
	},
	'domains.create': {
		riskLevel: 'write',
		description:
			'Add a new domain. Requires `name` in the body; returns the record: `id`, `name`, `dkim`, `spf`, `mx`, `tracking` and more.',
	},
	'domains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a domain name. Answers 204 with no body.',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Retrieve information about a single domain name.',
	},
	'domains.getDnsRecords': {
		riskLevel: 'read',
		description:
			"Retrieve the domain's DNS records. Returns the record: `id`, `spf`, `dkim_ms1`, `dkim_ms2`, `dkim`, `return_path` and more.",
	},
	'domains.getVerificationStatus': {
		riskLevel: 'read',
		description:
			'Retrieve the verification status for a domain. Returns the record: `dkim`, `spf`, `mx`, `tracking`, `cname`, `rp_cname`.',
	},
	'domains.list': {
		riskLevel: 'read',
		description: 'Retrieve information about multiple domains.',
	},
	'domains.listRecipients': {
		riskLevel: 'read',
		description:
			'Retrieve information (creation date, update date, deletion date) about the recipients for a domain name.',
	},
	'domains.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Update the domain name settings. Takes `send_paused`, `track_clicks`, `track_opens`, `track_unsubscribe`, `track_unsubscribe_html`, `track_unsubscribe_plain` and more in the body; returns the record: `id`, `name`, `dkim`, `spf`, `tracking`, `is_verified` and more.',
	},
	'emailVerification.createList': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Add a new email verification list. Takes 1 to 10,000 addresses per call; with `verify: true` it also starts verification at once, spending one credit per address (up to 10,000 credits).',
	},
	'emailVerification.getAsyncStatus': {
		riskLevel: 'read',
		description:
			'Retrieve information about an async email verification status.',
	},
	'emailVerification.getList': {
		riskLevel: 'read',
		description: 'Retrieve information about a single email verification list.',
	},
	'emailVerification.getListResults': {
		riskLevel: 'read',
		description:
			'Get the result for each individual email of an email verification list.',
	},
	'emailVerification.listLists': {
		riskLevel: 'read',
		description:
			'Get all email verifications lists. Returns a list of items (`id`, `name`, `total`, `verification_started`, `verification_ended`, `created_at` and more) with `links` and `meta` for paging.',
	},
	'emailVerification.verify': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Verify a single email. Requires `email` in the body; returns `status`. Spends one email verification credit per call.',
	},
	'emailVerification.verifyAsync': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Check a single email and receive the result asynchronously to avoid delays and timeouts. Spends one email verification credit per call.',
	},
	'emailVerification.verifyList': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Verify an email verification list. Returns the record: `id`, `name`, `total`, `verification_started`, `verification_ended`, `created_at` and more. Spends one email verification credit for every address in the list, and running it again on a verified list verifies (and spends) again.',
	},
	'emails.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single email, its content and its activity events.',
	},
	'emails.list': {
		riskLevel: 'read',
		description:
			'Retrieve the emails sent from one of your domains. `domain_id`, `date_from` and `date_to` are required. They keep every query bounded to a single domain and a single time window, which is what allows the endpoint to stay fast over large sending volumes. Emails are returned newest first. Only emails that are still stored are returned. How long an email is stored depends on the data retention the account had when it was sent.',
	},
	'emails.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint allows you to send an asynchronous email. It returns the status of the email sent with an `x-message-id` that can be used to continuously query for the status using the Email API. Send an email.',
	},
	'inboundRoutes.create': {
		riskLevel: 'destructive',
		description:
			'Add a new inbound route to a domain. Requires `domain_id`, `name`, `domain_enabled`, `match_filter`, `forwards` in the body; returns the record: `id`, `name`, `address`, `domain`, `dns_checked_at`, `enabled` and more.',
	},
	'inboundRoutes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an inbound route. Answers 204 with no body.',
	},
	'inboundRoutes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single inbound route. Returns the record: `id`, `name`, `address`, `domain`, `dns_checked_at`, `enabled` and more.',
	},
	'inboundRoutes.list': {
		riskLevel: 'read',
		description: 'Retrieve information about multiple inbound routes.',
	},
	'inboundRoutes.update': {
		riskLevel: 'destructive',
		description:
			'Update the information of an existing inbound route. Requires `name`, `domain_enabled`, `match_filter`, `forwards` in the body; returns the record: `id`, `name`, `address`, `domain`, `dns_checked_at`, `enabled` and more.',
	},
	'invites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a user invite from account.',
	},
	'invites.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single invite. Returns the record: `domains`, `templates`.',
	},
	'invites.list': {
		riskLevel: 'read',
		description: 'Retrieve information about account invited users.',
	},
	'invites.resend': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Resend a user invite. Returns the record: `domains`, `templates`.',
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single message: one send request, with the emails it produced (one per recipient) and its domain.',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'Retrieve the messages sent from the account. A message is one send request; its emails (one per recipient) are listed by emails.list.',
	},
	'recipients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a single recipient and add its email address to the domain's blocklist. The recipient is soft-deleted: it no longer appears in Get recipients, but Get a single recipient still returns it with `deleted_at` set.",
	},
	'recipients.get': {
		riskLevel: 'read',
		description:
			'Retrieve the information of a single recipient and its domain.',
	},
	'recipients.list': {
		riskLevel: 'read',
		description: 'Retrieve the email addresses of recipients.',
	},
	'scheduledMessages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a scheduled message. Answers 204 with no body.',
	},
	'scheduledMessages.get': {
		riskLevel: 'read',
		description:
			'Get information about a specific scheduled message, like its subject, creation date, sending date and domain.',
	},
	'scheduledMessages.list': {
		riskLevel: 'read',
		description:
			'Get information on scheduled messages, such as subject, time of creation, and time of sending.',
	},
	'senderIdentities.create': {
		riskLevel: 'destructive',
		description:
			'Add a new sender identity from which you can send emails without having to verify a domain.',
	},
	'senderIdentities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a sender identity. Answers 204 with no body.',
	},
	'senderIdentities.deleteByEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a sender identity by email. Answers 202 with no body.',
	},
	'senderIdentities.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single sender identity. Returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more.',
	},
	'senderIdentities.getByEmail': {
		riskLevel: 'read',
		description:
			'Retrieve a single sender identity by email. Returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more.',
	},
	'senderIdentities.list': {
		riskLevel: 'read',
		description: 'Retrieve information about sender identities.',
	},
	'senderIdentities.resendVerification': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Resend the verification email for a sender identity. Returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more.',
	},
	'senderIdentities.update': {
		riskLevel: 'destructive',
		description:
			'Update the information of an existing sender identity. Takes `name`, `reply_to_email`, `reply_to_name`, `add_note`, `personal_note` in the body; returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more.',
	},
	'senderIdentities.updateByEmail': {
		riskLevel: 'destructive',
		description:
			'Update the information of an existing sender identity by email. Takes `name`, `reply_to_email`, `reply_to_name`, `add_note`, `personal_note` in the body; returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more.',
	},
	'sms.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint allows you to send an asynchronous SMS. It returns the status of the SMS sent with a `X-SMS-Message-Id` that can be used to continuously query for the status using the SMS API. Send an SMS.',
	},
	'smsActivity.list': {
		riskLevel: 'read',
		description:
			'With this endpoint, you can retrieve every single data point of the activity that happened for a specific phone number. Get a list of activities.',
	},
	'smsInboundRoutes.create': {
		riskLevel: 'destructive',
		description:
			'Add a new SMS inbound route to a domain. Requires `sms_number_id`, `name`, `forward_url` in the body; returns the record: `id`, `name`, `filter`, `forward_url`, `enabled`, `created_at`.',
	},
	'smsInboundRoutes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SMS inbound route. Answers 204 with no body.',
	},
	'smsInboundRoutes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single SMS inbound route. Returns the record: `id`, `name`, `filter`, `forward_url`, `enabled`, `created_at` and more.',
	},
	'smsInboundRoutes.list': {
		riskLevel: 'read',
		description: 'Retrieve information about multiple SMS inbound routes.',
	},
	'smsInboundRoutes.update': {
		riskLevel: 'destructive',
		description:
			'Update the information of an existing inbound route. Takes `sms_number_id`, `name`, `forward_url`, `filter`, `enabled` in the body; returns the record: `id`, `name`, `filter`, `forward_url`, `enabled`, `created_at`.',
	},
	'smsMessages.get': {
		riskLevel: 'read',
		description:
			'With this endpoint, you can get every single activity data point that happened to a specific SMS message. Get a list of activities for the SMS message specified.',
	},
	'smsMessages.list': {
		riskLevel: 'read',
		description:
			'Get a list of SMS messages information. Returns a list of items (`id`, `from`, `to`, `text`, `paused`, `created_at`) with `links` and `meta` for paging.',
	},
	'smsNumbers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SMS phone number. Answers 204 with no body.',
	},
	'smsNumbers.get': {
		riskLevel: 'read',
		description: 'Get information about a specific SMS phone number.',
	},
	'smsNumbers.list': {
		riskLevel: 'read',
		description:
			'Get a list of SMS phone numbers information. Returns a list of items (`id`, `telephone_number`, `paused`, `created_at`) with `links` and `meta` for paging.',
	},
	'smsNumbers.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific SMS phone number. Returns the record: `id`, `telephone_number`, `paused`, `created_at`. `paused: false` resumes sending from the number, and `paused: true` holds every SMS it would send.',
	},
	'smsRecipients.get': {
		riskLevel: 'read',
		description: 'Get information about a specific SMS recipient.',
	},
	'smsRecipients.list': {
		riskLevel: 'read',
		description:
			'Get a list of SMS recipients information. Returns a list of items (`id`, `number`, `status`, `opted_out_at`, `opt_out_source`, `created_at`) with `links` and `meta` for paging.',
	},
	'smsRecipients.update': {
		riskLevel: 'destructive',
		description:
			'Update a specific SMS recipient. Returns the record: `id`, `number`, `status`, `opted_out_at`, `opt_out_source`, `created_at`. `status: active` lets SMS reach a recipient who opted out again, as removing an unsubscribe does for email.',
	},
	'smsWebhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a SMS webhook. Requires `url`, `name`, `events`, `sms_number_id` in the body; returns the record: `id`, `url`, `events`, `name`, `enabled`, `created_at` and more.',
	},
	'smsWebhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a SMS webhook. Answers 204 with no body.',
	},
	'smsWebhooks.get': {
		riskLevel: 'read',
		description: 'Retrieve information about a single SMS webhook.',
	},
	'smsWebhooks.list': {
		riskLevel: 'read',
		description: 'Retrieve information about SMS webhooks.',
	},
	'smsWebhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a SMS webhook. Takes `url`, `name`, `events`, `enabled` in the body; returns the record: `id`, `url`, `events`, `name`, `enabled`, `created_at` and more.',
	},
	'smtpUsers.create': {
		riskLevel: 'destructive',
		description:
			'Add a SMTP user to your domain. Requires `name` in the body; returns the record: `id`, `name`, `username`, `enabled`, `accessed_at`, `server` and more.',
	},
	'smtpUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove SMTP user. Answers 204 with no body.',
	},
	'smtpUsers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single account SMTP user. Returns the record: `id`, `name`, `username`, `enabled`, `accessed_at`, `server` and more.',
	},
	'smtpUsers.list': {
		riskLevel: 'read',
		description: 'Retrieve information about account SMTP users.',
	},
	'smtpUsers.update': {
		riskLevel: 'destructive',
		description:
			'Update the information of an existing SMTP user. Takes `name`, `enabled` in the body; returns the record: `id`, `name`, `username`, `enabled`, `accessed_at`, `server` and more.',
	},
	'suppressions.blocklist.add': {
		riskLevel: 'destructive',
		description:
			'Add a recipient to a blocklist. Takes `domain_id`, `recipients`, `patterns` in the body; returns a list of items (`id`, `type`, `pattern`, `created_at`, `updated_at`).',
	},
	'suppressions.blocklist.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete every entry in the blocklist (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list.",
	},
	'suppressions.blocklist.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Delete blocklist entries by id from the blocklist (the account's, or one domain's with `domain_id`). suppressions.blocklist.add puts an entry back.",
	},
	'suppressions.blocklist.list': {
		riskLevel: 'read',
		description:
			"List the recipients on the blocklist. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it.",
	},
	'suppressions.hardBounces.add': {
		riskLevel: 'destructive',
		description: 'Add a hard bounce for one or more recipients.',
	},
	'suppressions.hardBounces.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete every entry in the hard bounce list (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list.",
	},
	'suppressions.hardBounces.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Delete hard bounces by id from the hard bounce list (the account's, or one domain's with `domain_id`). suppressions.hardBounces.add puts an entry back.",
	},
	'suppressions.hardBounces.list': {
		riskLevel: 'read',
		description:
			"List the hard-bounced recipients. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it.",
	},
	'suppressions.onHoldList.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete every entry in the on-hold list (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list.",
	},
	'suppressions.onHoldList.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete on-hold recipients by id from the on-hold list (the account's, or one domain's with `domain_id`).",
	},
	'suppressions.onHoldList.list': {
		riskLevel: 'read',
		description:
			"List the recipients on hold. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it.",
	},
	'suppressions.spamComplaints.add': {
		riskLevel: 'destructive',
		description: 'Add a spam complaint for one or more recipients.',
	},
	'suppressions.spamComplaints.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete every entry in the spam complaint list (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list.",
	},
	'suppressions.spamComplaints.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Delete spam complaints by id from the spam complaint list (the account's, or one domain's with `domain_id`). suppressions.spamComplaints.add puts an entry back.",
	},
	'suppressions.spamComplaints.list': {
		riskLevel: 'read',
		description:
			"List the recipients who made a spam complaint. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it.",
	},
	'suppressions.unsubscribes.add': {
		riskLevel: 'destructive',
		description: 'Set one or more recipients as unsubscribed.',
	},
	'suppressions.unsubscribes.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete every entry in the unsubscribe list (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list.",
	},
	'suppressions.unsubscribes.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Delete unsubscribes by id from the unsubscribe list (the account's, or one domain's with `domain_id`). suppressions.unsubscribes.add puts an entry back.",
	},
	'suppressions.unsubscribes.list': {
		riskLevel: 'read',
		description:
			"List the unsubscribed recipients. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it.",
	},
	'templates.create': {
		riskLevel: 'write',
		description:
			'Create a new template. Requires `html`, `text` in the body; returns the record: `id`, `name`, `description`, `type`, `image_path`, `variables` and more.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a template. Answers 200 with no body.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'Retrieve the information of a single template, its category, domain, and stats.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Retrieve the account templates. Returns a list of items (`id`, `name`, `description`, `type`, `image_path`, `variables` and more) with `links` and `meta` for paging.',
	},
	'templates.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing template using this `PUT` request. Only templates created via API (`origin=api`) can be updated — templates created in the MailerSend app return `404`.',
	},
	'tokens.create': {
		riskLevel: 'destructive',
		description:
			'Create an API token. Requires `name`, `scopes` in the body; returns the record: `id`, `accessToken`, `name`, `created_at`, `scopes`, `has_full` and more.',
	},
	'tokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an API token. Answers 200 with no body.',
	},
	'tokens.get': {
		riskLevel: 'read',
		description:
			'View API token. Returns the record: `id`, `name`, `status`, `created_at`, `scopes`, `domain`.',
	},
	'tokens.list': {
		riskLevel: 'read',
		description:
			'List API token. Returns a list of items (`id`, `name`, `status`, `created_at`, `scopes`, `domain`) with `links` and `meta` for paging.',
	},
	'tokens.rename': {
		riskLevel: 'write',
		description:
			"Change an API token's name. Requires `name` in the body; returns the record: `id`, `name`, `status`, `created_at`, `scopes`, `domain`. Pausing or resuming the token is tokens.updateStatus.",
	},
	'tokens.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Update an API token. Takes `name`, `status` in the body; returns the record: `id`, `name`, `status`, `created_at`, `scopes`, `domain`.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Add a new user to your account.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a user from account. Answers 204 with no body.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single account user. Returns the record: `id`, `avatar`, `email`, `last_name`, `name`, `2fa` and more.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Retrieve information about account users.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Update the information of an existing account user. Requires `role` in the body; returns `id`, `avatar`, `email`, `last_name`, `name`, `2fa` and more.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook. Requires `url`, `name`, `events`, `domain_id` in the body; returns the record: `id`, `url`, `events`, `name`, `version`, `enabled` and more.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook. Answers 204 with no body.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Retrieve information about a single webhook.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Retrieve information about webhooks.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook. Takes `url`, `name`, `events`, `enabled`, `version` in the body; returns the record: `id`, `url`, `events`, `name`, `version`, `enabled` and more.',
	},
	'whatsapp.getInboundMessage': {
		riskLevel: 'read',
		description:
			'Get a single inbound message. Returns the record: `id`, `whatsapp_account_id`, `from`, `to`, `type`, `received_at` and more.',
	},
	'whatsapp.getItem': {
		riskLevel: 'read',
		description:
			'Get a single item, together with its recipient and every status it moved through.',
	},
	'whatsapp.getMessage': {
		riskLevel: 'read',
		description:
			'Get a single WhatsApp message, together with the delivery to each of its recipients.',
	},
	'whatsapp.getRecipient': {
		riskLevel: 'read',
		description:
			'Get information about a specific WhatsApp recipient, together with their latest deliveries.',
	},
	'whatsapp.getTemplate': {
		riskLevel: 'read',
		description:
			'Get a single WhatsApp template. Returns the record: `id`, `whatsapp_account_id`, `name`, `readable_name`, `category`, `language` and more.',
	},
	'whatsapp.listActivities': {
		riskLevel: 'read',
		description:
			'Get a list of the status events of your WhatsApp messages. Activities are returned newest first. To get the activity of one item in status order (`queued`, `sent`, `delivered`, `read`, `failed`), use `GET` /v1/whatsapp/items/\\{item_id\\}.',
	},
	'whatsapp.listInboundMessages': {
		riskLevel: 'read',
		description:
			'Get a list of the WhatsApp messages received by your phone numbers. Inbound messages are returned newest first.',
	},
	'whatsapp.listItems': {
		riskLevel: 'read',
		description:
			'Get a list of the deliveries of your WhatsApp messages. Items are returned newest first.',
	},
	'whatsapp.listMessages': {
		riskLevel: 'read',
		description:
			'Get a list of the WhatsApp messages sent from your account. Messages are returned newest first. The list does not include `items`; use `GET` /v1/whatsapp/messages/\\{message_id\\} or `GET` /v1/whatsapp/items for the delivery to each recipient.',
	},
	'whatsapp.listRecipients': {
		riskLevel: 'read',
		description:
			'Get a list of WhatsApp recipients. Recipients are returned newest first.',
	},
	'whatsapp.listTemplates': {
		riskLevel: 'read',
		description:
			'Get a list of your WhatsApp templates. Templates are returned newest first. Templates of a deleted sender are not listed.',
	},
	'whatsapp.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This endpoint sends an asynchronous WhatsApp message to up to 10 recipients. It returns the ID of the created message in the response body and in the `X-Message-Id` header. Send a WhatsApp message.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof mailersendEndpointsNested
>;
