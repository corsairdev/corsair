// Generated with endpoints/operation-types.ts from Elastic Email's OpenAPI spec:
// one entry per operation in elasticemail-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { elasticemailSchemaEntry } from './openapi-schema';
import { createElasticEmailOperation as op } from './operations';

export const elasticemailEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	accounts: {
		list: op('accounts.list'),
	},
	apiKeys: {
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		get: op('apiKeys.get'),
		list: op('apiKeys.list'),
		update: op('apiKeys.update'),
	},
	automations: {
		trigger: op('automations.trigger'),
	},
	bounces: {
		addMany: op('bounces.addMany'),
		import: op('bounces.import'),
		list: op('bounces.list'),
	},
	campaigns: {
		create: op('campaigns.create'),
		delete: op('campaigns.delete'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
		pause: op('campaigns.pause'),
		update: op('campaigns.update'),
	},
	complaints: {
		addMany: op('complaints.addMany'),
		import: op('complaints.import'),
		list: op('complaints.list'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		deleteMany: op('contacts.deleteMany'),
		export: op('contacts.export'),
		get: op('contacts.get'),
		getExportStatus: op('contacts.getExportStatus'),
		import: op('contacts.import'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	domains: {
		checkRestriction: op('domains.checkRestriction'),
		create: op('domains.create'),
		delete: op('domains.delete'),
		generateDkimKeys: op('domains.generateDkimKeys'),
		get: op('domains.get'),
		list: op('domains.list'),
		setDefaultSender: op('domains.setDefaultSender'),
		update: op('domains.update'),
		verify: op('domains.verify'),
	},
	emails: {
		getStatus: op('emails.getStatus'),
		sendBulk: op('emails.sendBulk'),
		sendBulkWithAttachments: op('emails.sendBulkWithAttachments'),
		sendFromCsv: op('emails.sendFromCsv'),
		sendTransactional: op('emails.sendTransactional'),
		sendTransactionalWithAttachments: op(
			'emails.sendTransactionalWithAttachments',
		),
		view: op('emails.view'),
	},
	events: {
		export: op('events.export'),
		exportChannel: op('events.exportChannel'),
		getChannelExportStatus: op('events.getChannelExportStatus'),
		getExportStatus: op('events.getExportStatus'),
		list: op('events.list'),
		listByChannel: op('events.listByChannel'),
		listByMessage: op('events.listByMessage'),
		listByTransaction: op('events.listByTransaction'),
	},
	files: {
		create: op('files.create'),
		delete: op('files.delete'),
		download: op('files.download'),
		get: op('files.get'),
		list: op('files.list'),
	},
	inboundRoutes: {
		create: op('inboundRoutes.create'),
		delete: op('inboundRoutes.delete'),
		get: op('inboundRoutes.get'),
		list: op('inboundRoutes.list'),
		reorder: op('inboundRoutes.reorder'),
		update: op('inboundRoutes.update'),
	},
	listContacts: {
		addMany: op('listContacts.addMany'),
		list: op('listContacts.list'),
		removeMany: op('listContacts.removeMany'),
	},
	lists: {
		create: op('lists.create'),
		delete: op('lists.delete'),
		get: op('lists.get'),
		list: op('lists.list'),
		update: op('lists.update'),
	},
	segments: {
		create: op('segments.create'),
		delete: op('segments.delete'),
		get: op('segments.get'),
		list: op('segments.list'),
		update: op('segments.update'),
	},
	smtpCredentials: {
		create: op('smtpCredentials.create'),
		delete: op('smtpCredentials.delete'),
		get: op('smtpCredentials.get'),
		list: op('smtpCredentials.list'),
		update: op('smtpCredentials.update'),
	},
	statistics: {
		getAccount: op('statistics.getAccount'),
		getCampaign: op('statistics.getCampaign'),
		getChannel: op('statistics.getChannel'),
		listCampaigns: op('statistics.listCampaigns'),
		listChannels: op('statistics.listChannels'),
	},
	subAccounts: {
		create: op('subAccounts.create'),
		delete: op('subAccounts.delete'),
		get: op('subAccounts.get'),
		getApiKey: op('subAccounts.getApiKey'),
		list: op('subAccounts.list'),
		updateCredits: op('subAccounts.updateCredits'),
		updateEmailSettings: op('subAccounts.updateEmailSettings'),
	},
	suppressions: {
		addMany: op('suppressions.addMany'),
		delete: op('suppressions.delete'),
		get: op('suppressions.get'),
		list: op('suppressions.list'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
	unsubscribes: {
		addMany: op('unsubscribes.addMany'),
		import: op('unsubscribes.import'),
		list: op('unsubscribes.list'),
	},
	verificationFiles: {
		delete: op('verificationFiles.delete'),
		downloadResult: op('verificationFiles.downloadResult'),
		getResult: op('verificationFiles.getResult'),
		listResults: op('verificationFiles.listResults'),
		start: op('verificationFiles.start'),
		upload: op('verificationFiles.upload'),
	},
	verifications: {
		delete: op('verifications.delete'),
		get: op('verifications.get'),
		list: op('verifications.list'),
		verify: op('verifications.verify'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		rotateSecret: op('webhooks.rotateSecret'),
		update: op('webhooks.update'),
	},
} as const;

export const elasticemailEndpointSchemas = {
	'account.get': elasticemailSchemaEntry('account.get'),
	'accounts.list': elasticemailSchemaEntry('accounts.list'),
	'apiKeys.create': elasticemailSchemaEntry('apiKeys.create'),
	'apiKeys.delete': elasticemailSchemaEntry('apiKeys.delete'),
	'apiKeys.get': elasticemailSchemaEntry('apiKeys.get'),
	'apiKeys.list': elasticemailSchemaEntry('apiKeys.list'),
	'apiKeys.update': elasticemailSchemaEntry('apiKeys.update'),
	'automations.trigger': elasticemailSchemaEntry('automations.trigger'),
	'bounces.addMany': elasticemailSchemaEntry('bounces.addMany'),
	'bounces.import': elasticemailSchemaEntry('bounces.import'),
	'bounces.list': elasticemailSchemaEntry('bounces.list'),
	'campaigns.create': elasticemailSchemaEntry('campaigns.create'),
	'campaigns.delete': elasticemailSchemaEntry('campaigns.delete'),
	'campaigns.get': elasticemailSchemaEntry('campaigns.get'),
	'campaigns.list': elasticemailSchemaEntry('campaigns.list'),
	'campaigns.pause': elasticemailSchemaEntry('campaigns.pause'),
	'campaigns.update': elasticemailSchemaEntry('campaigns.update'),
	'complaints.addMany': elasticemailSchemaEntry('complaints.addMany'),
	'complaints.import': elasticemailSchemaEntry('complaints.import'),
	'complaints.list': elasticemailSchemaEntry('complaints.list'),
	'contacts.create': elasticemailSchemaEntry('contacts.create'),
	'contacts.delete': elasticemailSchemaEntry('contacts.delete'),
	'contacts.deleteMany': elasticemailSchemaEntry('contacts.deleteMany'),
	'contacts.export': elasticemailSchemaEntry('contacts.export'),
	'contacts.get': elasticemailSchemaEntry('contacts.get'),
	'contacts.getExportStatus': elasticemailSchemaEntry(
		'contacts.getExportStatus',
	),
	'contacts.import': elasticemailSchemaEntry('contacts.import'),
	'contacts.list': elasticemailSchemaEntry('contacts.list'),
	'contacts.update': elasticemailSchemaEntry('contacts.update'),
	'domains.checkRestriction': elasticemailSchemaEntry(
		'domains.checkRestriction',
	),
	'domains.create': elasticemailSchemaEntry('domains.create'),
	'domains.delete': elasticemailSchemaEntry('domains.delete'),
	'domains.generateDkimKeys': elasticemailSchemaEntry(
		'domains.generateDkimKeys',
	),
	'domains.get': elasticemailSchemaEntry('domains.get'),
	'domains.list': elasticemailSchemaEntry('domains.list'),
	'domains.setDefaultSender': elasticemailSchemaEntry(
		'domains.setDefaultSender',
	),
	'domains.update': elasticemailSchemaEntry('domains.update'),
	'domains.verify': elasticemailSchemaEntry('domains.verify'),
	'emails.getStatus': elasticemailSchemaEntry('emails.getStatus'),
	'emails.sendBulk': elasticemailSchemaEntry('emails.sendBulk'),
	'emails.sendBulkWithAttachments': elasticemailSchemaEntry(
		'emails.sendBulkWithAttachments',
	),
	'emails.sendFromCsv': elasticemailSchemaEntry('emails.sendFromCsv'),
	'emails.sendTransactional': elasticemailSchemaEntry(
		'emails.sendTransactional',
	),
	'emails.sendTransactionalWithAttachments': elasticemailSchemaEntry(
		'emails.sendTransactionalWithAttachments',
	),
	'emails.view': elasticemailSchemaEntry('emails.view'),
	'events.export': elasticemailSchemaEntry('events.export'),
	'events.exportChannel': elasticemailSchemaEntry('events.exportChannel'),
	'events.getChannelExportStatus': elasticemailSchemaEntry(
		'events.getChannelExportStatus',
	),
	'events.getExportStatus': elasticemailSchemaEntry('events.getExportStatus'),
	'events.list': elasticemailSchemaEntry('events.list'),
	'events.listByChannel': elasticemailSchemaEntry('events.listByChannel'),
	'events.listByMessage': elasticemailSchemaEntry('events.listByMessage'),
	'events.listByTransaction': elasticemailSchemaEntry(
		'events.listByTransaction',
	),
	'files.create': elasticemailSchemaEntry('files.create'),
	'files.delete': elasticemailSchemaEntry('files.delete'),
	'files.download': elasticemailSchemaEntry('files.download'),
	'files.get': elasticemailSchemaEntry('files.get'),
	'files.list': elasticemailSchemaEntry('files.list'),
	'inboundRoutes.create': elasticemailSchemaEntry('inboundRoutes.create'),
	'inboundRoutes.delete': elasticemailSchemaEntry('inboundRoutes.delete'),
	'inboundRoutes.get': elasticemailSchemaEntry('inboundRoutes.get'),
	'inboundRoutes.list': elasticemailSchemaEntry('inboundRoutes.list'),
	'inboundRoutes.reorder': elasticemailSchemaEntry('inboundRoutes.reorder'),
	'inboundRoutes.update': elasticemailSchemaEntry('inboundRoutes.update'),
	'listContacts.addMany': elasticemailSchemaEntry('listContacts.addMany'),
	'listContacts.list': elasticemailSchemaEntry('listContacts.list'),
	'listContacts.removeMany': elasticemailSchemaEntry('listContacts.removeMany'),
	'lists.create': elasticemailSchemaEntry('lists.create'),
	'lists.delete': elasticemailSchemaEntry('lists.delete'),
	'lists.get': elasticemailSchemaEntry('lists.get'),
	'lists.list': elasticemailSchemaEntry('lists.list'),
	'lists.update': elasticemailSchemaEntry('lists.update'),
	'segments.create': elasticemailSchemaEntry('segments.create'),
	'segments.delete': elasticemailSchemaEntry('segments.delete'),
	'segments.get': elasticemailSchemaEntry('segments.get'),
	'segments.list': elasticemailSchemaEntry('segments.list'),
	'segments.update': elasticemailSchemaEntry('segments.update'),
	'smtpCredentials.create': elasticemailSchemaEntry('smtpCredentials.create'),
	'smtpCredentials.delete': elasticemailSchemaEntry('smtpCredentials.delete'),
	'smtpCredentials.get': elasticemailSchemaEntry('smtpCredentials.get'),
	'smtpCredentials.list': elasticemailSchemaEntry('smtpCredentials.list'),
	'smtpCredentials.update': elasticemailSchemaEntry('smtpCredentials.update'),
	'statistics.getAccount': elasticemailSchemaEntry('statistics.getAccount'),
	'statistics.getCampaign': elasticemailSchemaEntry('statistics.getCampaign'),
	'statistics.getChannel': elasticemailSchemaEntry('statistics.getChannel'),
	'statistics.listCampaigns': elasticemailSchemaEntry(
		'statistics.listCampaigns',
	),
	'statistics.listChannels': elasticemailSchemaEntry('statistics.listChannels'),
	'subAccounts.create': elasticemailSchemaEntry('subAccounts.create'),
	'subAccounts.delete': elasticemailSchemaEntry('subAccounts.delete'),
	'subAccounts.get': elasticemailSchemaEntry('subAccounts.get'),
	'subAccounts.getApiKey': elasticemailSchemaEntry('subAccounts.getApiKey'),
	'subAccounts.list': elasticemailSchemaEntry('subAccounts.list'),
	'subAccounts.updateCredits': elasticemailSchemaEntry(
		'subAccounts.updateCredits',
	),
	'subAccounts.updateEmailSettings': elasticemailSchemaEntry(
		'subAccounts.updateEmailSettings',
	),
	'suppressions.addMany': elasticemailSchemaEntry('suppressions.addMany'),
	'suppressions.delete': elasticemailSchemaEntry('suppressions.delete'),
	'suppressions.get': elasticemailSchemaEntry('suppressions.get'),
	'suppressions.list': elasticemailSchemaEntry('suppressions.list'),
	'templates.create': elasticemailSchemaEntry('templates.create'),
	'templates.delete': elasticemailSchemaEntry('templates.delete'),
	'templates.get': elasticemailSchemaEntry('templates.get'),
	'templates.list': elasticemailSchemaEntry('templates.list'),
	'templates.update': elasticemailSchemaEntry('templates.update'),
	'unsubscribes.addMany': elasticemailSchemaEntry('unsubscribes.addMany'),
	'unsubscribes.import': elasticemailSchemaEntry('unsubscribes.import'),
	'unsubscribes.list': elasticemailSchemaEntry('unsubscribes.list'),
	'verificationFiles.delete': elasticemailSchemaEntry(
		'verificationFiles.delete',
	),
	'verificationFiles.downloadResult': elasticemailSchemaEntry(
		'verificationFiles.downloadResult',
	),
	'verificationFiles.getResult': elasticemailSchemaEntry(
		'verificationFiles.getResult',
	),
	'verificationFiles.listResults': elasticemailSchemaEntry(
		'verificationFiles.listResults',
	),
	'verificationFiles.start': elasticemailSchemaEntry('verificationFiles.start'),
	'verificationFiles.upload': elasticemailSchemaEntry(
		'verificationFiles.upload',
	),
	'verifications.delete': elasticemailSchemaEntry('verifications.delete'),
	'verifications.get': elasticemailSchemaEntry('verifications.get'),
	'verifications.list': elasticemailSchemaEntry('verifications.list'),
	'verifications.verify': elasticemailSchemaEntry('verifications.verify'),
	'webhooks.create': elasticemailSchemaEntry('webhooks.create'),
	'webhooks.delete': elasticemailSchemaEntry('webhooks.delete'),
	'webhooks.get': elasticemailSchemaEntry('webhooks.get'),
	'webhooks.list': elasticemailSchemaEntry('webhooks.list'),
	'webhooks.rotateSecret': elasticemailSchemaEntry('webhooks.rotateSecret'),
	'webhooks.update': elasticemailSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof elasticemailEndpointsNested>;

export const elasticemailEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Loads public information about the account authorized by the API key. Required Access Level: ViewAccount.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Returns the authenticated account and, when permitted, its direct subaccounts. Required Access Level: ViewAccount.',
	},
	'apiKeys.create': {
		riskLevel: 'destructive',
		description:
			"Creates an API key and returns its token. The token is returned in this response only and can never be read again, by any operation: store it before doing anything else. If it is lost, delete the key and create a new one. Grant either a list of AccessLevels or a Preset. A key can only grant access levels it holds itself, and only those on the account's plan. To create a key for a sub-account, send the sub-account's email in the X-ElasticEmail-ImpersonateAs header. Required Access Level: ModifyAccessTokens.",
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an API key. Calls made with it are refused from then on, including calls already on their way. A key can only delete a key whose access levels it holds itself; it can delete itself. Required Access Level: ModifyAccessTokens.',
	},
	'apiKeys.get': {
		riskLevel: 'read',
		description:
			'Returns an API key, including whether it has expired. Its token is never included. Required Access Level: ViewAccessTokens.',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description:
			'Returns every API key of the account. Tokens are never included. Required Access Level: ViewAccessTokens.',
	},
	'apiKeys.update': {
		riskLevel: 'destructive',
		description:
			"Changes an API key. Only the fields in the body change: a field left out, or sent as null, keeps its current value. AccessLevels (or Preset) and AllowedIpRanges replace the current values as a whole. The token stays the same and is not returned. A key can only change a key whose access levels it holds itself, and only grant levels it holds and that are on the account's plan. Required Access Level: ModifyAccessTokens.",
	},
	'automations.trigger': {
		riskLevel: 'destructive',
		description:
			'Manually trigger an Automation for a contact. Required Access Level: ModifyAutomations.',
	},
	'bounces.addMany': {
		riskLevel: 'write',
		description:
			'Suppresses up to 1,000 recipients whose delivery permanently bounced. Required Access Level: ModifyContacts, ModifySuppressions.',
	},
	'bounces.import': {
		riskLevel: 'write',
		description:
			"Imports a file of recipients whose delivery permanently bounced. Send the file as the raw request body. Send the file's raw bytes as the whole body, not JSON or multipart, with the file's own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation's other values as query parameters. A file that is itself JSON goes as application/octet-stream, since a JSON body is taken for a mistake, such as base64 in JSON. Required Access Level: ModifyContacts, ModifySuppressions.",
	},
	'bounces.list': {
		riskLevel: 'read',
		description:
			'Returns recipients whose delivery permanently bounced. Required Access Level: ViewContacts, ViewSuppressions.',
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		description:
			'Add a campaign for processing. Required Access Level: ModifyCampaigns.',
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the specific campaign.  This does not cancel in progress email, see Cancel In Progress. Required Access Level: ModifyCampaigns.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Returns the specified campaign details. Required Access Level: ViewCampaigns.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Returns a list all of your campaigns. Limited to 1000 results. Required Access Level: ViewCampaigns.',
	},
	'campaigns.pause': {
		riskLevel: 'destructive',
		description:
			'Pauses the specific campaign, cancelling emails that are waiting to be sent. Required Access Level: ModifyCampaigns.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		description:
			'Updates a previously added campaign.  Only Active and Paused campaigns can be updated. Required Access Level: ModifyCampaigns.',
	},
	'complaints.addMany': {
		riskLevel: 'write',
		description:
			'Suppresses up to 1,000 recipients who reported email as spam or abuse. Required Access Level: ModifyContacts, ModifySuppressions.',
	},
	'complaints.import': {
		riskLevel: 'write',
		description:
			"Imports a file of recipients who reported email as spam or abuse. Send the file as the raw request body. Send the file's raw bytes as the whole body, not JSON or multipart, with the file's own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation's other values as query parameters. A file that is itself JSON goes as application/octet-stream, since a JSON body is taken for a mistake, such as base64 in JSON. Required Access Level: ModifyContacts, ModifySuppressions.",
	},
	'complaints.list': {
		riskLevel: 'read',
		description:
			'Returns recipients who reported email as spam or abuse. Required Access Level: ViewContacts, ViewSuppressions.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Add new Contacts to your Lists. Up to 1000 can be added (for more please refer to the import request). Required Access Level: ModifyContacts.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the provided contact. Required Access Level: ModifyContacts.',
	},
	'contacts.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes provided contacts in bulk. Required Access Level: ModifyContacts.',
	},
	'contacts.export': {
		riskLevel: 'write',
		description:
			'Request an Export of specified Contacts. Required Access Level: Export.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Load detailed contact information for specified email. Required Access Level: ViewContacts.',
	},
	'contacts.getExportStatus': {
		riskLevel: 'read',
		description:
			'Check the current status of the export. Required Access Level: Export.',
	},
	'contacts.import': {
		riskLevel: 'write',
		description:
			'Upload contacts from a file. Required Access Level: ModifyContacts.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Returns a list of contacts. Required Access Level: ViewContacts.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			"Update selected contact. Omitted contact's fields will not be changed. Required Access Level: ModifyContacts.",
	},
	'domains.checkRestriction': {
		riskLevel: 'read',
		description:
			'Says whether a domain may be used as a sending domain at all, before trying to add it. Free providers such as gmail.com are restricted. Required Access Level: ViewSettings.',
	},
	'domains.create': {
		riskLevel: 'write',
		description:
			"Adds a sending domain to the account. The domain cannot send until its DNS records are published and verified, which the response's blockers and next steps describe. Required Access Level: ModifySettings.",
	},
	'domains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the domain from the account, along with any tracking certificate it holds. Required Access Level: ModifySettings.',
	},
	'domains.generateDkimKeys': {
		riskLevel: 'destructive',
		description:
			'Generates a DKIM key pair for the domain and returns the record to publish. A domain added without one needs this before it can be DKIM signed. Required Access Level: ModifySettings.',
	},
	'domains.get': {
		riskLevel: 'read',
		description:
			'Returns a domain configured for the account, including which DNS records still need fixing. Required Access Level: ViewSettings.',
	},
	'domains.list': {
		riskLevel: 'read',
		description:
			'Returns every domain configured for the account, each with the state of its DNS records. Required Access Level: ViewSettings.',
	},
	'domains.setDefaultSender': {
		riskLevel: 'write',
		description:
			"Makes this address the account's default sender. Its domain must already be verified on the account. Required Access Level: ModifySettings.",
	},
	'domains.update': {
		riskLevel: 'write',
		description:
			"Updates the domain's bounce handling and tracking certificate. Required Access Level: ModifySettings.",
	},
	'domains.verify': {
		riskLevel: 'write',
		description:
			"Re-checks the domain's DNS records and returns what is still missing. Call it after publishing the records; verification is not automatic. Required Access Level: ModifySettings.",
	},
	'emails.getStatus': {
		riskLevel: 'read',
		description:
			"Says what has happened to a send: how far it has got, how many emails were delivered, and which recipients were not delivered and why. While the send is still going, the response's poll says when to ask again. Required Access Level: ViewReports.",
	},
	'emails.sendBulk': {
		riskLevel: 'destructive',
		description:
			"Sends the email separately to each recipient, each copy merged with that recipient's fields. The response says the send was accepted; follow its poll to learn whether it was delivered. To attach files sent with the request, use /emails/with-attachments, which takes the same message as multipart/form-data. Required Access Level: SendHttp.",
	},
	'emails.sendBulkWithAttachments': {
		riskLevel: 'destructive',
		description:
			"Sends the email separately to each recipient, each copy merged with that recipient's fields, with files attached. The response says the send was accepted; follow its poll to learn whether it was delivered. Without files to send, use /emails, which takes the same message as JSON. Send the request as multipart/form-data, not JSON: first a 'message' part holding the JSON metadata, then one 'attachments' part per file, carrying the file's raw bytes rather than base64. Required Access Level: SendHttp.",
	},
	'emails.sendFromCsv': {
		riskLevel: 'destructive',
		description:
			"Sends the email separately to each recipient listed in a CSV file sent with the request, each copy merged with the fields of the recipient's row. The CSV is the 'files' part whose file name the message gives as MergeFileName; any other files are attached. The response says the send was accepted; follow its poll to learn whether it was delivered. Send the request as multipart/form-data, not JSON: first a 'message' part holding the JSON metadata, then one 'files' part per file, carrying the file's raw bytes rather than base64. Required Access Level: SendHttp.",
	},
	'emails.sendTransactional': {
		riskLevel: 'destructive',
		description:
			'Sends one email to a few recipients who all see one another. The response says the send was accepted; follow its poll to learn whether it was delivered. To attach files sent with the request, use the operation at /emails/transactional/with-attachments, which takes the same message as multipart/form-data. Required Access Level: SendHttp.',
	},
	'emails.sendTransactionalWithAttachments': {
		riskLevel: 'destructive',
		description:
			"Sends one email to a few recipients who all see one another, with files attached. The response says the send was accepted; follow its poll to learn whether it was delivered. Without files to send, use /emails/transactional, which takes the same message as JSON. Send the request as multipart/form-data, not JSON: first a 'message' part holding the JSON metadata, then one 'attachments' part per file, carrying the file's raw bytes rather than base64. Required Access Level: SendHttp.",
	},
	'emails.view': {
		riskLevel: 'read',
		description:
			'Returns one sent email: its content, the files it carried and what happened to it. The content of older emails is no longer kept. Required Access Level: ViewReports.',
	},
	'events.export': {
		riskLevel: 'write',
		description:
			'Starts an asynchronous export of account delivery and engagement events. Poll the returned status operation until the export is Ready. Required Access Level: Export.',
	},
	'events.exportChannel': {
		riskLevel: 'write',
		description:
			'Starts an asynchronous export of delivery and engagement events for one channel. Poll the returned status operation until the export is Ready. Required Access Level: Export.',
	},
	'events.getChannelExportStatus': {
		riskLevel: 'read',
		description:
			'Returns the current status of a channel event export. Required Access Level: Export.',
	},
	'events.getExportStatus': {
		riskLevel: 'read',
		description:
			'Returns the current status of an account event export. Required Access Level: Export.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Returns a page of delivery and engagement events for the account. Follow the page.next operation when page.has_more is true. Required Access Level: ViewReports.',
	},
	'events.listByChannel': {
		riskLevel: 'read',
		description:
			'Returns a page of delivery and engagement events for one channel. Follow the page.next operation when page.has_more is true. Required Access Level: ViewReports.',
	},
	'events.listByMessage': {
		riskLevel: 'read',
		description:
			"Returns the complete retained event history for one message ID. When the retained partition exists but no event has arrived yet, the response is Pending and its poll tells the caller how to wait. A false EventHorizon.HistoryComplete means delivery is still pending or the message's log partition has expired; inspect EventHorizon.Detail to distinguish them. Required Access Level: ViewReports.",
	},
	'events.listByTransaction': {
		riskLevel: 'read',
		description:
			'Returns a page of delivery and engagement events for one transaction. Follow the page.next operation when page.has_more is true. Required Access Level: ViewReports.',
	},
	'files.create': {
		riskLevel: 'write',
		description:
			'Uploads selected file to the server. Required Access Level: ModifyFiles.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes the file from your Account. Required Access Level: ModifyFiles.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Gets content of the specified File. Required Access Level: ViewFiles.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			"Returns the specified File's details. Required Access Level: ViewFiles.",
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all your available files. Required Access Level: ViewFiles.',
	},
	'inboundRoutes.create': {
		riskLevel: 'destructive',
		description:
			'Create new Inbound Route. Required Access Level: ModifySettings.',
	},
	'inboundRoutes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the Inbound Route. Required Access Level: ModifySettings.',
	},
	'inboundRoutes.get': {
		riskLevel: 'read',
		description: 'Load an Inbound Route. Required Access Level: ViewSettings.',
	},
	'inboundRoutes.list': {
		riskLevel: 'read',
		description:
			'Get all your Inbound Routes. Required Access Level: ViewSettings.',
	},
	'inboundRoutes.reorder': {
		riskLevel: 'write',
		description: 'Required Access Level: ViewSettings.',
	},
	'inboundRoutes.update': {
		riskLevel: 'destructive',
		description:
			'Update the Inbound Route. Required Access Level: ModifySettings.',
	},
	'listContacts.addMany': {
		riskLevel: 'write',
		description:
			'Add existing Contacts to specified list. Required Access Level: ModifyContacts.',
	},
	'listContacts.list': {
		riskLevel: 'read',
		description:
			'Returns a list of contacts. Required Access Level: ViewContacts.',
	},
	'listContacts.removeMany': {
		riskLevel: 'write',
		description:
			'Remove specified Contacts from your list. Required Access Level: ModifyContacts.',
	},
	'lists.create': {
		riskLevel: 'write',
		description: 'Add a new list. Required Access Level: ModifyContacts.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes List and removes all the Contacts from it (does not delete Contacts). Required Access Level: ModifyContacts.',
	},
	'lists.get': {
		riskLevel: 'read',
		description:
			'Returns detailed information about specified list. Required Access Level: ViewContacts.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			'Returns all your existing lists. Required Access Level: ViewContacts.',
	},
	'lists.update': {
		riskLevel: 'write',
		description: 'Update existing list. Required Access Level: ModifyContacts.',
	},
	'segments.create': {
		riskLevel: 'write',
		description:
			'Add a new segment, based on specified RULE. Required Access Level: ModifyContacts.',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing segment. Required Access Level: ModifyContacts.',
	},
	'segments.get': {
		riskLevel: 'read',
		description:
			'Returns details for the specified segment. Required Access Level: ViewContacts.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all your available Segments. Required Access Level: ViewContacts.',
	},
	'segments.update': {
		riskLevel: 'write',
		description:
			'Rename or change RULE for your segment. Required Access Level: ModifyContacts.',
	},
	'smtpCredentials.create': {
		riskLevel: 'destructive',
		description:
			"Creates an SMTP credential and returns its password. The password is returned in this response only and can never be read again, by any operation: store it before doing anything else. If it is lost, delete the credential and create a new one. The credential can only send email over SMTP, using Name as the username; the key making this call must itself be able to send (SendHttp). To create a credential for a sub-account, send the sub-account's email in the X-ElasticEmail-ImpersonateAs header. Required Access Level: ModifyAccessTokens.",
	},
	'smtpCredentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an SMTP credential. SMTP logins with it are refused from then on. The key making this call must itself be able to send (SendHttp). Required Access Level: ModifyAccessTokens.',
	},
	'smtpCredentials.get': {
		riskLevel: 'read',
		description:
			'Returns an SMTP credential, including whether it has expired. Its password is never included. Required Access Level: ViewAccessTokens.',
	},
	'smtpCredentials.list': {
		riskLevel: 'read',
		description:
			'Returns every SMTP credential of the account. Passwords are never included. Required Access Level: ViewAccessTokens.',
	},
	'smtpCredentials.update': {
		riskLevel: 'destructive',
		description:
			'Changes an SMTP credential. Only the fields in the body change: a field left out, or sent as null, keeps its current value. AllowedIpRanges replaces the current ranges as a whole. The password stays the same and is not returned. The key making this call must itself be able to send (SendHttp). Required Access Level: ModifyAccessTokens.',
	},
	'statistics.getAccount': {
		riskLevel: 'read',
		description:
			'Returns aggregate account statistics for whole UTC calendar days from from through to, inclusive. When to is omitted, the range ends on the current UTC day. Required Access Level: ViewReports.',
	},
	'statistics.getCampaign': {
		riskLevel: 'read',
		description:
			'Returns delivery and engagement totals for one campaign. Required Access Level: ViewChannels.',
	},
	'statistics.getChannel': {
		riskLevel: 'read',
		description:
			'Returns delivery and engagement totals for one named channel. Required Access Level: ViewChannels.',
	},
	'statistics.listCampaigns': {
		riskLevel: 'read',
		description:
			"Returns statistics for the account's campaigns. Follow the page.next operation when page.has_more is true. Required Access Level: ViewChannels.",
	},
	'statistics.listChannels': {
		riskLevel: 'read',
		description:
			"Returns statistics for the account's active non-campaign channels. Follow the page.next operation when page.has_more is true. Required Access Level: ViewChannels.",
	},
	'subAccounts.create': {
		riskLevel: 'destructive',
		description:
			"Add a new SubAccount to your Account. To receive an access token for this SubAccount, make a POST security/apikeys request using the 'subaccount' parameter.",
	},
	'subAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes specified SubAccount. An email will be sent to confirm this change. Required Access Level: ModifySubAccounts.',
	},
	'subAccounts.get': {
		riskLevel: 'read',
		description:
			'Returns details for the specified SubAccount. Required Access Level: ViewSubAccounts.',
	},
	'subAccounts.getApiKey': {
		riskLevel: 'destructive',
		description: 'Returns API key token for the specified SubAccount.',
	},
	'subAccounts.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all your SubAccounts. Required Access Level: ViewSubAccounts.',
	},
	'subAccounts.updateCredits': {
		riskLevel: 'destructive',
		description:
			'Update email credits of a subaccount by the given amount. Required Access Level: ModifySubAccounts.',
	},
	'subAccounts.updateEmailSettings': {
		riskLevel: 'destructive',
		description:
			'Update SubAccount email settings. Required Access Level: ModifySubAccounts.',
	},
	'suppressions.addMany': {
		riskLevel: 'write',
		description:
			'Suppresses up to 1,000 recipients for one specified reason. Required Access Level: ModifyContacts, ModifySuppressions.',
	},
	'suppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes one suppressed recipient after the caller confirms a person has approved removal for its particular reason. Required Access Level: ModifyContacts, ModifySuppressions.',
	},
	'suppressions.get': {
		riskLevel: 'read',
		description:
			'Returns why one recipient is suppressed and whether a person may decide to remove it. Required Access Level: ViewContacts, ViewSuppressions.',
	},
	'suppressions.list': {
		riskLevel: 'read',
		description:
			'Returns suppressed recipients on the account, regardless of their suppression reason. Required Access Level: ViewContacts, ViewSuppressions.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'Add a new Template. Required Access Level: ModifyTemplates.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete template with the specified name. Required Access Level: ModifyTemplates.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'Load detailed information of the specified template. Required Access Level: ViewTemplates.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Returns a list of templates for the specified type. Required Access Level: ViewTemplates.',
	},
	'templates.update': {
		riskLevel: 'write',
		description:
			'Update existing template, overwriting existing data. Required Access Level: ModifyTemplates.',
	},
	'unsubscribes.addMany': {
		riskLevel: 'write',
		description:
			'Suppresses up to 1,000 recipients who opted out of email. Required Access Level: ModifyContacts, ModifySuppressions.',
	},
	'unsubscribes.import': {
		riskLevel: 'write',
		description:
			"Imports a file of recipients who opted out of email. Send the file as the raw request body. Send the file's raw bytes as the whole body, not JSON or multipart, with the file's own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation's other values as query parameters. A file that is itself JSON goes as application/octet-stream, since a JSON body is taken for a mistake, such as base64 in JSON. Required Access Level: ModifyContacts, ModifySuppressions.",
	},
	'unsubscribes.list': {
		riskLevel: 'read',
		description:
			'Returns recipients who opted out of email. Required Access Level: ViewContacts, ViewSuppressions.',
	},
	'verificationFiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Verification Results if they exist. Required Access Level: VerifyEmails.',
	},
	'verificationFiles.downloadResult': {
		riskLevel: 'read',
		description:
			'Download verification results as a ZIP file. Required Access Level: ViewVerifyEmails.',
	},
	'verificationFiles.getResult': {
		riskLevel: 'read',
		description:
			'Returns status and results (if verified) of file with given ID. Required Access Level: ViewVerifyEmails.',
	},
	'verificationFiles.listResults': {
		riskLevel: 'read',
		description:
			'Returns a list of uploaded files, their statuses and results. Required Access Level: ViewVerifyEmails.',
	},
	'verificationFiles.start': {
		riskLevel: 'destructive',
		description:
			'Start a verification of the previously uploaded file with emails. Required Access Level: VerifyEmails.',
	},
	'verificationFiles.upload': {
		riskLevel: 'write',
		description:
			"Uploads a CSV file with list of emails that can then be triggered for verification. An 'email' column is required. Required Access Level: VerifyEmails.",
	},
	'verifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a result with given email if exists. Required Access Level: VerifyEmails.',
	},
	'verifications.get': {
		riskLevel: 'read',
		description:
			'Returns a result of verified email. Required Access Level: ViewVerifyEmails.',
	},
	'verifications.list': {
		riskLevel: 'read',
		description:
			'Returns a results of all verified single emails. Required Access Level: ViewVerifyEmails.',
	},
	'verifications.verify': {
		riskLevel: 'read',
		description:
			'Verify single email address and returns result of verification. Required Access Level: VerifyEmails.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Adds a webhook. Elastic Email first sends the URL a test notification with sample data, the way the webhook will send, and adds the webhook only if the endpoint answers with a 2xx status; for a signed webhook 401 and 403 are accepted too, because the endpoint cannot know the secret yet. A signed webhook's secret is returned in this response and never again. Signing and the delivery method cannot be changed later. Notifications: one request per event, with flat string fields, in the query string (Get) or as a JSON object body (PostJson, Content-Type application/json). Fields: transaction, to, from, date, status (the event's name as in Events: Sent, Opened, Clicked, Unsubscribed, AbuseReport or Error), channel, account, category, subject, messageid; target for a click; ip, country, state, city and useragent for opens and clicks when known; postback and the message's custom postback headers when set. In a JSON body, to, from, channel, subject and messageid may be null. Answer any notification with a 2xx status; anything else is retried with backoff for up to 24 hours. PostJson and signed webhooks do not follow redirects. Verifying a signed request: it carries X-ElasticEmail-Timestamp (Unix seconds), X-ElasticEmail-Webhook-Id and X-ElasticEmail-Signature, a comma-separated list of v1=<hex> entries. Read the raw body before parsing it. Join with line feeds the timestamp, the method (GET or POST), the request target (path and query exactly as received, still URL-encoded) and the raw body (empty for GET): \"{timestamp}\\n{METHOD}\\n{target}\\n{body}\". Compute HMAC-SHA256 over it, keyed with the UTF-8 bytes of the signing secret, as lowercase hex. Accept the request when any v1= entry matches in a constant-time comparison and the timestamp is within 5 minutes of your clock; otherwise answer 401, and the notification is retried. Every retry is signed again. Required Access Level: ModifyWebNotifications.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a webhook. Notifications already queued for it may still be delivered. Required Access Level: ModifyWebNotifications.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Returns a webhook, including whether anything stops it from being notified. Its signing secret is never included. Required Access Level: ViewWebNotifications.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			"Returns the account's webhooks. Signing secrets are never included. Required Access Level: ViewWebNotifications.",
	},
	'webhooks.rotateSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replaces the signing secret of a webhook added with signing, and returns the new secret in this response only. The previous secret is not kept, so update the endpoint promptly: a notification it rejects meanwhile is retried and signed with the new secret. Signatures are verified as Add Webhook describes. A webhook added without signing has no secret to rotate. Required Access Level: ModifyWebNotifications.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Changes a webhook. Only the fields in the body change: a field left out, or sent as null, keeps its current value, while false is a value and turns the setting off, so send only what should change. Events change one at a time the same way. A URL other than the current one is sent a test notification first, sent and signed the way the webhook sends, and saved only if it answers with a 2xx status; a signed webhook's endpoint already has the secret, so 401 and 403 are refused here. The current URL sent back unchanged is not tested again, so a webhook whose endpoint fails can still be disabled with the object read from Load Webhook. Signing and the delivery method cannot be changed: add a new webhook under a different URL for that, then delete this one. Required Access Level: ModifyWebNotifications.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof elasticemailEndpointsNested
>;
