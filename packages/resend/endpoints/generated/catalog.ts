// Generated from Resend's OpenAPI 1.5.1 (github.com/resend/resend-openapi resend.yaml). Run the Resend generator (corsair-brain kits/plugin-gen/resend) to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createResendOperation as op } from '../operations';
export const resendGeneratedEndpointsNested = {
	apiKeys: {
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		list: op('apiKeys.list'),
		update: op('apiKeys.update'),
	},
	automations: {
		cancelRun: op('automations.cancelRun'),
		create: op('automations.create'),
		delete: op('automations.delete'),
		duplicate: op('automations.duplicate'),
		get: op('automations.get'),
		getRun: op('automations.getRun'),
		list: op('automations.list'),
		listRuns: op('automations.listRuns'),
		stop: op('automations.stop'),
		update: op('automations.update'),
	},
	broadcasts: {
		cancel: op('broadcasts.cancel'),
		create: op('broadcasts.create'),
		delete: op('broadcasts.delete'),
		duplicate: op('broadcasts.duplicate'),
		get: op('broadcasts.get'),
		list: op('broadcasts.list'),
		listClickedLinks: op('broadcasts.listClickedLinks'),
		listRecipients: op('broadcasts.listRecipients'),
		send: op('broadcasts.send'),
		update: op('broadcasts.update'),
	},
	contactProperties: {
		create: op('contactProperties.create'),
		delete: op('contactProperties.delete'),
		get: op('contactProperties.get'),
		list: op('contactProperties.list'),
		update: op('contactProperties.update'),
	},
	contacts: {
		addToSegment: op('contacts.addToSegment'),
		createImport: op('contacts.createImport'),
		getImport: op('contacts.getImport'),
		listImports: op('contacts.listImports'),
		listSegments: op('contacts.listSegments'),
		listTopics: op('contacts.listTopics'),
		removeFromSegment: op('contacts.removeFromSegment'),
		updateTopics: op('contacts.updateTopics'),
	},
	domains: {
		createClaim: op('domains.createClaim'),
		enableForge: op('domains.enableForge'),
		getClaim: op('domains.getClaim'),
		getConnectLink: op('domains.getConnectLink'),
		update: op('domains.update'),
		verifyClaim: op('domains.verifyClaim'),
	},
	emails: {
		getAttachment: op('emails.getAttachment'),
		listAttachments: op('emails.listAttachments'),
		metrics: op('emails.metrics'),
		share: op('emails.share'),
		update: op('emails.update'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		send: op('events.send'),
		update: op('events.update'),
	},
	inboxes: {
		addThreadLabels: op('inboxes.addThreadLabels'),
		create: op('inboxes.create'),
		createDraft: op('inboxes.createDraft'),
		createLabel: op('inboxes.createLabel'),
		delete: op('inboxes.delete'),
		deleteDraft: op('inboxes.deleteDraft'),
		deleteLabel: op('inboxes.deleteLabel'),
		forwardThreadEmail: op('inboxes.forwardThreadEmail'),
		get: op('inboxes.get'),
		getAgent: op('inboxes.getAgent'),
		getDraft: op('inboxes.getDraft'),
		getThread: op('inboxes.getThread'),
		getThreadEmail: op('inboxes.getThreadEmail'),
		list: op('inboxes.list'),
		listDrafts: op('inboxes.listDrafts'),
		listLabels: op('inboxes.listLabels'),
		listThreadEmails: op('inboxes.listThreadEmails'),
		listThreads: op('inboxes.listThreads'),
		removeThreadLabel: op('inboxes.removeThreadLabel'),
		replyToThreadEmail: op('inboxes.replyToThreadEmail'),
		searchThreads: op('inboxes.searchThreads'),
		sendDraft: op('inboxes.sendDraft'),
		setThreadLabels: op('inboxes.setThreadLabels'),
		trashThread: op('inboxes.trashThread'),
		update: op('inboxes.update'),
		updateAgent: op('inboxes.updateAgent'),
		updateDraft: op('inboxes.updateDraft'),
		updateLabel: op('inboxes.updateLabel'),
		updateThread: op('inboxes.updateThread'),
	},
	logs: {
		get: op('logs.get'),
		list: op('logs.list'),
	},
	oauthGrants: {
		list: op('oauthGrants.list'),
		revoke: op('oauthGrants.revoke'),
	},
	receivedEmails: {
		get: op('receivedEmails.get'),
		getAttachment: op('receivedEmails.getAttachment'),
		list: op('receivedEmails.list'),
		listAttachments: op('receivedEmails.listAttachments'),
	},
	segments: {
		create: op('segments.create'),
		delete: op('segments.delete'),
		get: op('segments.get'),
		list: op('segments.list'),
		listContacts: op('segments.listContacts'),
		update: op('segments.update'),
	},
	suppressions: {
		add: op('suppressions.add'),
		batchAdd: op('suppressions.batchAdd'),
		batchRemove: op('suppressions.batchRemove'),
		get: op('suppressions.get'),
		list: op('suppressions.list'),
		remove: op('suppressions.remove'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		duplicate: op('templates.duplicate'),
		get: op('templates.get'),
		list: op('templates.list'),
		publish: op('templates.publish'),
		update: op('templates.update'),
	},
	topics: {
		create: op('topics.create'),
		delete: op('topics.delete'),
		get: op('topics.get'),
		list: op('topics.list'),
		update: op('topics.update'),
	},
	usage: {
		get: op('usage.get'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getEvent: op('webhooks.getEvent'),
		list: op('webhooks.list'),
		listEventAttempts: op('webhooks.listEventAttempts'),
		listEvents: op('webhooks.listEvents'),
		replayEvent: op('webhooks.replayEvent'),
		rotateSigningSecret: op('webhooks.rotateSigningSecret'),
		update: op('webhooks.update'),
	},
} as const;
export const resendGeneratedEndpointSchemas = {
	'apiKeys.create': schemaEntry('apiKeys.create'),
	'apiKeys.delete': schemaEntry('apiKeys.delete'),
	'apiKeys.list': schemaEntry('apiKeys.list'),
	'apiKeys.update': schemaEntry('apiKeys.update'),
	'automations.cancelRun': schemaEntry('automations.cancelRun'),
	'automations.create': schemaEntry('automations.create'),
	'automations.delete': schemaEntry('automations.delete'),
	'automations.duplicate': schemaEntry('automations.duplicate'),
	'automations.get': schemaEntry('automations.get'),
	'automations.getRun': schemaEntry('automations.getRun'),
	'automations.list': schemaEntry('automations.list'),
	'automations.listRuns': schemaEntry('automations.listRuns'),
	'automations.stop': schemaEntry('automations.stop'),
	'automations.update': schemaEntry('automations.update'),
	'broadcasts.cancel': schemaEntry('broadcasts.cancel'),
	'broadcasts.create': schemaEntry('broadcasts.create'),
	'broadcasts.delete': schemaEntry('broadcasts.delete'),
	'broadcasts.duplicate': schemaEntry('broadcasts.duplicate'),
	'broadcasts.get': schemaEntry('broadcasts.get'),
	'broadcasts.list': schemaEntry('broadcasts.list'),
	'broadcasts.listClickedLinks': schemaEntry('broadcasts.listClickedLinks'),
	'broadcasts.listRecipients': schemaEntry('broadcasts.listRecipients'),
	'broadcasts.send': schemaEntry('broadcasts.send'),
	'broadcasts.update': schemaEntry('broadcasts.update'),
	'contactProperties.create': schemaEntry('contactProperties.create'),
	'contactProperties.delete': schemaEntry('contactProperties.delete'),
	'contactProperties.get': schemaEntry('contactProperties.get'),
	'contactProperties.list': schemaEntry('contactProperties.list'),
	'contactProperties.update': schemaEntry('contactProperties.update'),
	'contacts.addToSegment': schemaEntry('contacts.addToSegment'),
	'contacts.createImport': schemaEntry('contacts.createImport'),
	'contacts.getImport': schemaEntry('contacts.getImport'),
	'contacts.listImports': schemaEntry('contacts.listImports'),
	'contacts.listSegments': schemaEntry('contacts.listSegments'),
	'contacts.listTopics': schemaEntry('contacts.listTopics'),
	'contacts.removeFromSegment': schemaEntry('contacts.removeFromSegment'),
	'contacts.updateTopics': schemaEntry('contacts.updateTopics'),
	'domains.createClaim': schemaEntry('domains.createClaim'),
	'domains.enableForge': schemaEntry('domains.enableForge'),
	'domains.getClaim': schemaEntry('domains.getClaim'),
	'domains.getConnectLink': schemaEntry('domains.getConnectLink'),
	'domains.update': schemaEntry('domains.update'),
	'domains.verifyClaim': schemaEntry('domains.verifyClaim'),
	'emails.getAttachment': schemaEntry('emails.getAttachment'),
	'emails.listAttachments': schemaEntry('emails.listAttachments'),
	'emails.metrics': schemaEntry('emails.metrics'),
	'emails.share': schemaEntry('emails.share'),
	'emails.update': schemaEntry('emails.update'),
	'events.create': schemaEntry('events.create'),
	'events.delete': schemaEntry('events.delete'),
	'events.get': schemaEntry('events.get'),
	'events.list': schemaEntry('events.list'),
	'events.send': schemaEntry('events.send'),
	'events.update': schemaEntry('events.update'),
	'inboxes.addThreadLabels': schemaEntry('inboxes.addThreadLabels'),
	'inboxes.create': schemaEntry('inboxes.create'),
	'inboxes.createDraft': schemaEntry('inboxes.createDraft'),
	'inboxes.createLabel': schemaEntry('inboxes.createLabel'),
	'inboxes.delete': schemaEntry('inboxes.delete'),
	'inboxes.deleteDraft': schemaEntry('inboxes.deleteDraft'),
	'inboxes.deleteLabel': schemaEntry('inboxes.deleteLabel'),
	'inboxes.forwardThreadEmail': schemaEntry('inboxes.forwardThreadEmail'),
	'inboxes.get': schemaEntry('inboxes.get'),
	'inboxes.getAgent': schemaEntry('inboxes.getAgent'),
	'inboxes.getDraft': schemaEntry('inboxes.getDraft'),
	'inboxes.getThread': schemaEntry('inboxes.getThread'),
	'inboxes.getThreadEmail': schemaEntry('inboxes.getThreadEmail'),
	'inboxes.list': schemaEntry('inboxes.list'),
	'inboxes.listDrafts': schemaEntry('inboxes.listDrafts'),
	'inboxes.listLabels': schemaEntry('inboxes.listLabels'),
	'inboxes.listThreadEmails': schemaEntry('inboxes.listThreadEmails'),
	'inboxes.listThreads': schemaEntry('inboxes.listThreads'),
	'inboxes.removeThreadLabel': schemaEntry('inboxes.removeThreadLabel'),
	'inboxes.replyToThreadEmail': schemaEntry('inboxes.replyToThreadEmail'),
	'inboxes.searchThreads': schemaEntry('inboxes.searchThreads'),
	'inboxes.sendDraft': schemaEntry('inboxes.sendDraft'),
	'inboxes.setThreadLabels': schemaEntry('inboxes.setThreadLabels'),
	'inboxes.trashThread': schemaEntry('inboxes.trashThread'),
	'inboxes.update': schemaEntry('inboxes.update'),
	'inboxes.updateAgent': schemaEntry('inboxes.updateAgent'),
	'inboxes.updateDraft': schemaEntry('inboxes.updateDraft'),
	'inboxes.updateLabel': schemaEntry('inboxes.updateLabel'),
	'inboxes.updateThread': schemaEntry('inboxes.updateThread'),
	'logs.get': schemaEntry('logs.get'),
	'logs.list': schemaEntry('logs.list'),
	'oauthGrants.list': schemaEntry('oauthGrants.list'),
	'oauthGrants.revoke': schemaEntry('oauthGrants.revoke'),
	'receivedEmails.get': schemaEntry('receivedEmails.get'),
	'receivedEmails.getAttachment': schemaEntry('receivedEmails.getAttachment'),
	'receivedEmails.list': schemaEntry('receivedEmails.list'),
	'receivedEmails.listAttachments': schemaEntry(
		'receivedEmails.listAttachments',
	),
	'segments.create': schemaEntry('segments.create'),
	'segments.delete': schemaEntry('segments.delete'),
	'segments.get': schemaEntry('segments.get'),
	'segments.list': schemaEntry('segments.list'),
	'segments.listContacts': schemaEntry('segments.listContacts'),
	'segments.update': schemaEntry('segments.update'),
	'suppressions.add': schemaEntry('suppressions.add'),
	'suppressions.batchAdd': schemaEntry('suppressions.batchAdd'),
	'suppressions.batchRemove': schemaEntry('suppressions.batchRemove'),
	'suppressions.get': schemaEntry('suppressions.get'),
	'suppressions.list': schemaEntry('suppressions.list'),
	'suppressions.remove': schemaEntry('suppressions.remove'),
	'templates.create': schemaEntry('templates.create'),
	'templates.delete': schemaEntry('templates.delete'),
	'templates.duplicate': schemaEntry('templates.duplicate'),
	'templates.get': schemaEntry('templates.get'),
	'templates.list': schemaEntry('templates.list'),
	'templates.publish': schemaEntry('templates.publish'),
	'templates.update': schemaEntry('templates.update'),
	'topics.create': schemaEntry('topics.create'),
	'topics.delete': schemaEntry('topics.delete'),
	'topics.get': schemaEntry('topics.get'),
	'topics.list': schemaEntry('topics.list'),
	'topics.update': schemaEntry('topics.update'),
	'usage.get': schemaEntry('usage.get'),
	'webhooks.create': schemaEntry('webhooks.create'),
	'webhooks.delete': schemaEntry('webhooks.delete'),
	'webhooks.get': schemaEntry('webhooks.get'),
	'webhooks.getEvent': schemaEntry('webhooks.getEvent'),
	'webhooks.list': schemaEntry('webhooks.list'),
	'webhooks.listEventAttempts': schemaEntry('webhooks.listEventAttempts'),
	'webhooks.listEvents': schemaEntry('webhooks.listEvents'),
	'webhooks.replayEvent': schemaEntry('webhooks.replayEvent'),
	'webhooks.rotateSigningSecret': schemaEntry('webhooks.rotateSigningSecret'),
	'webhooks.update': schemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof resendGeneratedEndpointsNested
>;
export const resendGeneratedEndpointMeta = {
	'apiKeys.create': {
		description:
			'Create an API key: full_access, or sending_access (send only, optionally from one domain_id). The response holds the token.',
		riskLevel: 'destructive',
	},
	'apiKeys.delete': {
		description: 'Remove an existing API key',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apiKeys.list': {
		description: 'Retrieve a list of API keys',
		riskLevel: 'read',
	},
	'apiKeys.update': {
		description: 'Update an existing API key',
		riskLevel: 'destructive',
	},
	'automations.cancelRun': {
		description:
			'Stops a running automation run. Steps that have not started yet are skipped. Returns 422 if the run has already finished.',
		riskLevel: 'write',
	},
	'automations.create': {
		description: 'Create an automation',
		riskLevel: 'write',
	},
	'automations.delete': {
		description: 'Delete an automation',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'automations.duplicate': {
		description: 'Duplicate an automation',
		riskLevel: 'write',
	},
	'automations.get': {
		description: 'Retrieve a single automation',
		riskLevel: 'read',
	},
	'automations.getRun': {
		description: 'Retrieve a single automation run',
		riskLevel: 'read',
	},
	'automations.list': {
		description: 'Retrieve a list of automations',
		riskLevel: 'read',
	},
	'automations.listRuns': {
		description: 'Retrieve a list of automation runs',
		riskLevel: 'read',
	},
	'automations.stop': { description: 'Stop an automation', riskLevel: 'write' },
	'automations.update': {
		description: 'Update an automation',
		riskLevel: 'write',
	},
	'broadcasts.cancel': {
		description:
			'Cancels a broadcast that is queued or scheduled. Canceling a queued broadcast stops it mid-send; emails already sent are not affected, but no further emails will go out.',
		riskLevel: 'write',
	},
	'broadcasts.create': {
		description:
			'Create a broadcast for a segment: sender, subject, html or text, optional topic. With send true it goes out to the whole segment right away (or at scheduled_at); without it, it stays a draft until broadcasts.send.',
		riskLevel: 'destructive',
	},
	'broadcasts.delete': {
		description: 'Remove an existing broadcast that is in the draft status',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'broadcasts.duplicate': {
		description:
			'Creates a new draft broadcast with the same segment, topic, sender, subject, reply-to, preview text, and content as the source. The copy is named after the source with " (copy)" appended, truncated to 70 characters.',
		riskLevel: 'write',
	},
	'broadcasts.get': {
		description: 'Retrieve a single broadcast',
		riskLevel: 'read',
	},
	'broadcasts.list': {
		description: 'Retrieve a list of broadcasts',
		riskLevel: 'read',
	},
	'broadcasts.listClickedLinks': {
		description: "Retrieve a broadcast's clicked links",
		riskLevel: 'read',
	},
	'broadcasts.listRecipients': {
		description:
			'Retrieve the recipients of a broadcast for a given event type, such as who opened, clicked, or bounced.',
		riskLevel: 'read',
	},
	'broadcasts.send': {
		description:
			'Send a broadcast to every contact in its segment now, or at scheduled_at. Sent emails cannot be recalled; broadcasts.cancel stops what has not gone out yet.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'broadcasts.update': {
		description: 'Update an existing broadcast',
		riskLevel: 'write',
	},
	'contactProperties.create': {
		description: 'Create a new contact property',
		riskLevel: 'write',
	},
	'contactProperties.delete': {
		description: 'Remove an existing contact property',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'contactProperties.get': {
		description: 'Retrieve a single contact property',
		riskLevel: 'read',
	},
	'contactProperties.list': {
		description: 'Retrieve a list of contact properties',
		riskLevel: 'read',
	},
	'contactProperties.update': {
		description: 'Update an existing contact property',
		riskLevel: 'write',
	},
	'contacts.addToSegment': {
		description: 'Add a contact (by id or email) to a segment.',
		riskLevel: 'write',
	},
	'contacts.createImport': {
		description:
			"Import contacts from a CSV file (up to 50 MB). column_map, segments and topics are JSON strings, as Resend's form takes them.",
		riskLevel: 'write',
	},
	'contacts.getImport': {
		description: 'Retrieve a single contact import',
		riskLevel: 'read',
	},
	'contacts.listImports': {
		description: 'Retrieve a list of contact imports',
		riskLevel: 'read',
	},
	'contacts.listSegments': {
		description: 'Retrieve a list of segments for a contact',
		riskLevel: 'read',
	},
	'contacts.listTopics': {
		description: 'Retrieve topics for a contact',
		riskLevel: 'read',
	},
	'contacts.removeFromSegment': {
		description:
			'Take a contact (by id or email) out of a segment. The contact is kept.',
		riskLevel: 'write',
	},
	'contacts.updateTopics': {
		description:
			"Set a contact's subscription (opt_in or opt_out) for one or more topics.",
		riskLevel: 'write',
	},
	'domains.createClaim': {
		description:
			"Start a claim for a domain that another Resend account has already verified. The domain is recreated under your account with fresh DKIM keys, so the previous account's DNS records cannot be reused. Returns a TXT record to add to your DNS to prove ownership. Uses the same request body as creating a domain.",
		riskLevel: 'destructive',
	},
	'domains.enableForge': {
		description:
			'Start moving a domain onto Resend Forge. The response holds the DNS changes Forge needs: a Forge record to add, and for a domain that receives email a new receiving MX value that replaces the current MX record (a receive-only domain gets only the MX). Make the changes, run domains.verify with scope ["forge"], and poll domains.get until the new records show verified; sending keeps using the current records meanwhile. Read resend.com/docs/forge before replacing the MX record: it lists what must be true first (such as DKIM verified, so inbound mail is not discarded, and tracking settings). Resend answers forge_unavailable for a domain that cannot use Forge.',
		riskLevel: 'destructive',
	},
	'domains.getClaim': {
		description:
			'Retrieve the latest claim for the placeholder domain created by the claim.',
		riskLevel: 'read',
	},
	'domains.getConnectLink': {
		description:
			"Returns a Domain Connect link for a domain. The link opens the domain's DNS provider, where the domain owner signs in and approves the records Resend needs. When Domain Connect can't set up the domain at its DNS provider, the response has `supported: false` and no links.",
		riskLevel: 'read',
	},
	'domains.update': {
		description: 'Update an existing domain',
		riskLevel: 'write',
	},
	'domains.verifyClaim': {
		description:
			'Trigger asynchronous DNS verification and ownership transfer for a domain claim. The claim stays `pending` while verification runs; poll the retrieve endpoint for status. Once `completed`, the transferred domain has new DKIM records that must be added to DNS and verified via the standard domain verify endpoint.',
		riskLevel: 'destructive',
	},
	'emails.getAttachment': {
		description: 'One attachment of a sent email, with a signed download_url.',
		riskLevel: 'read',
	},
	'emails.listAttachments': {
		description:
			'The attachments of a sent email, each with a signed download_url.',
		riskLevel: 'read',
	},
	'emails.metrics': {
		description:
			'Account-level email metrics over a date range, optionally broken down by period, domain, email or broadcast.',
		riskLevel: 'read',
	},
	'emails.share': {
		description:
			'Create a link to a sent or received email that anyone holding it can open, for expires_in (default and most 48 hours).',
		riskLevel: 'destructive',
	},
	'emails.update': {
		description:
			'Change when a scheduled email goes out (scheduled_at, ISO 8601).',
		riskLevel: 'write',
	},
	'events.create': { description: 'Create an event', riskLevel: 'write' },
	'events.delete': {
		description: 'Delete an event',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.get': { description: 'Retrieve a single event', riskLevel: 'read' },
	'events.list': {
		description: 'Retrieve a list of events',
		riskLevel: 'read',
	},
	'events.send': {
		description:
			'Send an event for a contact (by email or contact id) to start the automations listening for it. Those automations can email the contact.',
		riskLevel: 'destructive',
	},
	'events.update': { description: 'Update an event', riskLevel: 'write' },
	'inboxes.addThreadLabels': {
		description:
			'Applies one or more labels to the thread. Labels already on the thread stay on it. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`. To replace the labels of the thread, use the set thread labels endpoint.',
		riskLevel: 'write',
	},
	'inboxes.create': {
		description:
			'Creates an inbox that sends and receives email at an address on one of your domains. The domain must belong to the team. Without `forwarding`, the domain must have receiving enabled, with DKIM and SPF verified and the inbound MX record verified or pending. With `forwarding` set to `true`, the domain only needs DKIM and SPF verified for sending, and Resend generates a `receiving_address` on the team inbound domain, and a team without an inbound domain gets a 422. A domain that does not meet these rules returns a 422 validation_error. An address or receiving address that is already in use returns a 409. A team that has reached the inbox limit of its plan returns a 403 validation_error. A blocked account returns a 451.',
		riskLevel: 'write',
	},
	'inboxes.createDraft': {
		description:
			"Creates an unsent draft on the inbox. Omit `thread_id` and `reply_to_email_id` for a draft that starts a new thread. Pass both together for a reply draft in an existing thread. A reply draft without `to` is addressed to the sender of the email it replies to, or to its Reply-To when set. For an email the inbox sent, it defaults to that email's `to` recipients. Send `to: []` to leave it empty. At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. Attachments are stored on the draft, so a `path` file is downloaded when the request is made. Returns 201 for a new draft. Only one unsent reply draft can target an email, so a reply draft request for an email that already has one returns 200 with the ID of the existing draft.",
		riskLevel: 'write',
	},
	'inboxes.createLabel': {
		description:
			'A label is a named, colored tag that belongs to one inbox. An inbox can have at most 100 labels. Label names are unique per inbox, compared without case. A duplicate name or a full inbox returns a 422 validation_error.',
		riskLevel: 'write',
	},
	'inboxes.delete': {
		description:
			'Removes the inbox. An inbox that does not exist or was already removed returns a 404 not_found.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'inboxes.deleteDraft': {
		description:
			'Discards an unsent draft. A draft that was already sent, or that changed during the request, returns a 409.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'inboxes.deleteLabel': {
		description:
			'Deletes the label and removes it from every thread that carries it.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'inboxes.forwardThreadEmail': {
		description:
			'Forward an email from an inbox thread to new recipients, sent right away (no draft).',
		riskLevel: 'destructive',
	},
	'inboxes.get': {
		description: 'Retrieve a single inbox by ID or email address',
		riskLevel: 'read',
	},
	'inboxes.getAgent': {
		description:
			'Returns the agent settings of the inbox. An inbox without a configured agent returns empty settings: `instructions` and `tone` are null and `actions` is an empty array.',
		riskLevel: 'read',
	},
	'inboxes.getDraft': {
		description: 'Retrieve a single draft',
		riskLevel: 'read',
	},
	'inboxes.getThread': {
		description:
			'Returns the thread summary. The emails in the thread are listed with the list thread emails endpoint.',
		riskLevel: 'read',
	},
	'inboxes.getThreadEmail': {
		description: 'Retrieve a single thread email',
		riskLevel: 'read',
	},
	'inboxes.list': {
		description:
			'Returns the inboxes of the team, newest first. The list items carry fewer fields than a single inbox. Retrieve an inbox to get all its fields. The `after` and `before` cursors take an inbox ID, and only one of them can be passed, or the request returns a 422. A value that is not a UUID returns a 422, and an unknown ID returns a 404.',
		riskLevel: 'read',
	},
	'inboxes.listDrafts': {
		description:
			'Returns the unsent drafts on the inbox, most recently updated first. The `after` and `before` cursors take a Draft ID from the current page, and only one of them can be passed. A cursor that is not a UUID, or both cursors together, return a 422. A cursor that is not an unsent draft on this inbox returns a 404.',
		riskLevel: 'read',
	},
	'inboxes.listLabels': {
		description:
			'Returns every label on the inbox, oldest first. The list is not paginated.',
		riskLevel: 'read',
	},
	'inboxes.listThreadEmails': {
		description:
			'Returns the messages of a thread, oldest first. Pass the `id` of the last message as `after` to get the next, newer page. Pass the `id` of the first message as `before` to get the previous, older page. Passing both `after` and `before`, or a cursor that is not a UUID, returns a 422. A cursor that is not a message of the thread returns a 404.',
		riskLevel: 'read',
	},
	'inboxes.listThreads': {
		description:
			'Returns the threads in an inbox, most recently active first. A thread is a conversation made up of one or more emails. The `after` and `before` cursors take a thread ID, and only one of them can be passed. A cursor that is not a UUID, such as a date, returns a 422 validation_error. A cursor thread that is not in the selected folders returns a 404. To find threads by text, sender, recipient, attachment, or date, use the search threads endpoint.',
		riskLevel: 'read',
	},
	'inboxes.removeThreadLabel': {
		description:
			'Takes one label off the thread. The label itself is kept, and stays on every other thread that carries it. To delete the label, use the remove inbox label endpoint. The response lists every label on the thread after the change. A label that is not on the thread returns a 200 with the current labels. A label ID that is not a label of the inbox returns a 404 `Label not found.`. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
		riskLevel: 'write',
	},
	'inboxes.replyToThreadEmail': {
		description:
			'Reply to an email in an inbox thread, sent from the inbox address right away (no draft).',
		riskLevel: 'destructive',
	},
	'inboxes.searchThreads': {
		description:
			'Finds threads by the text of their emails, who sent or received them, whether they have attachments, and their dates. Results are ordered by latest activity, newest first, and paginate like the list threads endpoint, so a cursor that is not a thread ID returns a 422. Search can be up to about a minute behind new emails. Different parameters combine, so a thread must match all of them. `folders`, `labels`, and `read` apply to the thread. `query`, `from`, `to`, `cc`, `bcc`, `has_attachment`, `start_date`, and `end_date` must all match the same email in the thread. When any of these email filters is set, the matching email must itself be in one of `folders`. For `sent`, that means an email the inbox sent. When more than 10,000 threads match, search covers the 10,000 with the newest matching email.',
		riskLevel: 'read',
	},
	'inboxes.sendDraft': {
		description:
			'Send a draft from its inbox address. A reply draft goes into its thread.',
		riskLevel: 'destructive',
	},
	'inboxes.setThreadLabels': {
		description:
			'Replaces every label on the thread with the given labels, in one atomic change. Labels on the thread that are not in the list are taken off it. The labels themselves are kept. An empty array takes every label off the thread. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
		riskLevel: 'write',
	},
	'inboxes.trashThread': {
		description:
			'Move an inbox thread to trash. Resend deletes it after 30 days; until then inboxes.updateThread with folder inbox brings it back.',
		riskLevel: 'write',
	},
	'inboxes.update': {
		description:
			'Updates the internal name of the inbox or the name recipients see when mail is sent from it. At least one of `name` or `from_name` is required.',
		riskLevel: 'write',
	},
	'inboxes.updateAgent': {
		description:
			'Updates the agent settings of the inbox. The agent is created when the inbox has none. Omitted fields keep their current value.',
		riskLevel: 'write',
	},
	'inboxes.updateDraft': {
		description:
			'Updates the content of an unsent draft. Omitted fields are left unchanged. Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Sending `attachments` replaces every attachment on the draft. A request that sets `text` or `html` replaces the whole body. The body part you omit from that request becomes `null`. The merged draft must still contain at least one non-empty field, and its combined recipients cannot exceed 50. A draft that was already sent, or that changed during the request, returns a 409. The response holds only the Draft ID. Retrieve the draft to read its content.',
		riskLevel: 'write',
	},
	'inboxes.updateLabel': {
		description:
			'Renames or recolors a label. Omitted fields keep their current value. A new name must not match another label on the inbox, compared without case, or the request returns a 422 validation_error.',
		riskLevel: 'write',
	},
	'inboxes.updateThread': {
		description:
			'Marks a thread read or unread, or moves it to a folder. At least one of `read` or `folder` is required. To change the labels of a thread, use the add, set, and remove thread labels endpoints. This endpoint ignores the removed `add_label_ids` and `remove_label_ids` fields, so a body with only those fields returns a 422 validation_error. Moving a thread out of `trash` restores it and clears its deletion deadline. The changes apply in this order: `read`, then `folder`. They are not atomic.',
		riskLevel: 'write',
	},
	'logs.get': { description: 'Retrieve a single log', riskLevel: 'read' },
	'logs.list': { description: 'Retrieve a list of logs', riskLevel: 'read' },
	'oauthGrants.list': {
		description: 'Retrieve a list of OAuth grants',
		riskLevel: 'read',
	},
	'oauthGrants.revoke': {
		description: 'Revoke an OAuth grant',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'receivedEmails.get': {
		description: 'Retrieve a single received email',
		riskLevel: 'read',
	},
	'receivedEmails.getAttachment': {
		description:
			'One attachment of a received email, with a signed download_url.',
		riskLevel: 'read',
	},
	'receivedEmails.list': {
		description:
			'Emails Resend received on your receiving domains. Filter by to and a date range; page with after or before.',
		riskLevel: 'read',
	},
	'receivedEmails.listAttachments': {
		description:
			'The attachments of a received email, each with a signed download_url.',
		riskLevel: 'read',
	},
	'segments.create': {
		description: 'Create a new segment',
		riskLevel: 'write',
	},
	'segments.delete': {
		description: 'Remove an existing segment',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'segments.get': {
		description: 'Retrieve a single segment',
		riskLevel: 'read',
	},
	'segments.list': {
		description: 'Retrieve a list of segments',
		riskLevel: 'read',
	},
	'segments.listContacts': {
		description: 'Retrieve a list of contacts in a segment',
		riskLevel: 'read',
	},
	'segments.update': {
		description: 'Update an existing segment',
		riskLevel: 'write',
	},
	'suppressions.add': {
		description: 'Stop all email from this account to an address.',
		riskLevel: 'write',
	},
	'suppressions.batchAdd': {
		description: 'Add up to 100 suppressions at once',
		riskLevel: 'write',
	},
	'suppressions.batchRemove': {
		description: 'Allow email again to up to 100 suppressed addresses.',
		riskLevel: 'destructive',
	},
	'suppressions.get': {
		description: 'Retrieve a single suppression by ID or email',
		riskLevel: 'read',
	},
	'suppressions.list': {
		description: 'Retrieve a list of suppressions',
		riskLevel: 'read',
	},
	'suppressions.remove': {
		description: 'Allow email to a suppressed address again (by id or email).',
		riskLevel: 'destructive',
	},
	'templates.create': { description: 'Create a template', riskLevel: 'write' },
	'templates.delete': {
		description: 'Remove an existing template',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'templates.duplicate': {
		description: 'Duplicate a template',
		riskLevel: 'write',
	},
	'templates.get': {
		description: 'Retrieve a single template',
		riskLevel: 'read',
	},
	'templates.list': {
		description: 'Retrieve a list of templates',
		riskLevel: 'read',
	},
	'templates.publish': {
		description: 'Publish a template',
		riskLevel: 'write',
	},
	'templates.update': {
		description: 'Update an existing template',
		riskLevel: 'write',
	},
	'topics.create': { description: 'Create a new topic', riskLevel: 'write' },
	'topics.delete': {
		description: 'Remove an existing topic',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'topics.get': { description: 'Retrieve a single topic', riskLevel: 'read' },
	'topics.list': {
		description: 'Retrieve a list of topics',
		riskLevel: 'read',
	},
	'topics.update': {
		description: 'Update an existing topic',
		riskLevel: 'write',
	},
	'usage.get': {
		description: "Retrieve your account's current usage and plan limits.",
		riskLevel: 'read',
	},
	'webhooks.create': {
		description:
			'Register an endpoint for Resend events (email.sent, email.delivered, ...). The response holds the signing secret.',
		riskLevel: 'write',
	},
	'webhooks.delete': {
		description: 'Remove an existing webhook',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhooks.get': {
		description: 'Retrieve a single webhook',
		riskLevel: 'read',
	},
	'webhooks.getEvent': {
		description: 'Retrieve a single webhook event',
		riskLevel: 'read',
	},
	'webhooks.list': {
		description: 'Retrieve a list of webhooks',
		riskLevel: 'read',
	},
	'webhooks.listEventAttempts': {
		description: 'Retrieve a list of webhook event attempts',
		riskLevel: 'read',
	},
	'webhooks.listEvents': {
		description: 'Retrieve a list of webhook events',
		riskLevel: 'read',
	},
	'webhooks.replayEvent': {
		description:
			'Queues one more delivery of the event to the webhook. The event must be retrievable through the get event endpoint and the webhook must be enabled; a disabled webhook returns a 422 validation_error. A manual replay does not schedule automatic retries.',
		riskLevel: 'write',
	},
	'webhooks.rotateSigningSecret': {
		description:
			'Make a new signing secret for a webhook and return it. The old one keeps verifying for 24 hours; the receiver must switch before then.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhooks.update': {
		description: 'Update an existing webhook',
		riskLevel: 'write',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof resendGeneratedEndpointsNested
>;
