// Generated with endpoints/operation-types.ts from Hail's OpenAPI spec:
// one entry per operation in hail-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { hailSchemaEntry } from './openapi-schema';
import { createHailOperation as op } from './operations';

export const hailEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	agents: {
		create: op('agents.create'),
		delete: op('agents.delete'),
		get: op('agents.get'),
		list: op('agents.list'),
		update: op('agents.update'),
	},
	callFlows: {
		delete: op('callFlows.delete'),
		get: op('callFlows.get'),
		replace: op('callFlows.replace'),
	},
	calls: {
		create: op('calls.create'),
		downloadRecording: op('calls.downloadRecording'),
		get: op('calls.get'),
		list: op('calls.list'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	emailAttachments: {
		download: op('emailAttachments.download'),
		upload: op('emailAttachments.upload'),
	},
	emailDomains: {
		checkDns: op('emailDomains.checkDns'),
		checkDomain: op('emailDomains.checkDomain'),
		create: op('emailDomains.create'),
		delete: op('emailDomains.delete'),
		get: op('emailDomains.get'),
		list: op('emailDomains.list'),
		update: op('emailDomains.update'),
		verify: op('emailDomains.verify'),
	},
	emailSuppressions: {
		delete: op('emailSuppressions.delete'),
		list: op('emailSuppressions.list'),
	},
	emails: {
		downloadRaw: op('emails.downloadRaw'),
		get: op('emails.get'),
		getStats: op('emails.getStats'),
		list: op('emails.list'),
		listEvents: op('emails.listEvents'),
		send: op('emails.send'),
	},
	events: {
		list: op('events.list'),
	},
	forwardTargets: {
		list: op('forwardTargets.list'),
		resendConfirmation: op('forwardTargets.resendConfirmation'),
	},
	integrations: {
		disconnect: op('integrations.disconnect'),
		listConnections: op('integrations.listConnections'),
		search: op('integrations.search'),
	},
	knowledgeDocuments: {
		create: op('knowledgeDocuments.create'),
		delete: op('knowledgeDocuments.delete'),
		download: op('knowledgeDocuments.download'),
		findTags: op('knowledgeDocuments.findTags'),
		get: op('knowledgeDocuments.get'),
		list: op('knowledgeDocuments.list'),
		search: op('knowledgeDocuments.search'),
		updateTags: op('knowledgeDocuments.updateTags'),
	},
	memberPhones: {
		delete: op('memberPhones.delete'),
		set: op('memberPhones.set'),
	},
	numbers: {
		acquire: op('numbers.acquire'),
		enableSms: op('numbers.enableSms'),
		findPlaces: op('numbers.findPlaces'),
		get: op('numbers.get'),
		list: op('numbers.list'),
		listOptions: op('numbers.listOptions'),
		listRegions: op('numbers.listRegions'),
		quote: op('numbers.quote'),
		release: op('numbers.release'),
		update: op('numbers.update'),
	},
	phoneChecks: {
		confirm: op('phoneChecks.confirm'),
		list: op('phoneChecks.list'),
		start: op('phoneChecks.start'),
		stop: op('phoneChecks.stop'),
	},
	providers: {
		activate: op('providers.activate'),
		delete: op('providers.delete'),
		list: op('providers.list'),
		upsert: op('providers.upsert'),
		validate: op('providers.validate'),
	},
	sipConnections: {
		addNumber: op('sipConnections.addNumber'),
		delete: op('sipConnections.delete'),
		get: op('sipConnections.get'),
		list: op('sipConnections.list'),
		removeNumber: op('sipConnections.removeNumber'),
		update: op('sipConnections.update'),
		verifyNumber: op('sipConnections.verifyNumber'),
	},
	sms: {
		get: op('sms.get'),
		list: op('sms.list'),
		send: op('sms.send'),
	},
	smsSenderIds: {
		get: op('smsSenderIds.get'),
		update: op('smsSenderIds.update'),
	},
	smsSuppressions: {
		delete: op('smsSuppressions.delete'),
		list: op('smsSuppressions.list'),
	},
	smsTrials: {
		confirmPhone: op('smsTrials.confirmPhone'),
		get: op('smsTrials.get'),
		startPhoneCheck: op('smsTrials.startPhoneCheck'),
	},
	verifications: {
		cancel: op('verifications.cancel'),
		get: op('verifications.get'),
		getRequirements: op('verifications.getRequirements'),
		list: op('verifications.list'),
		previewSms: op('verifications.previewSms'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		listDeliveries: op('webhooks.listDeliveries'),
		listEventTypes: op('webhooks.listEventTypes'),
		redeliver: op('webhooks.redeliver'),
		test: op('webhooks.test'),
		update: op('webhooks.update'),
	},
} as const;

export const hailEndpointSchemas = {
	'account.get': hailSchemaEntry('account.get'),
	'agents.create': hailSchemaEntry('agents.create'),
	'agents.delete': hailSchemaEntry('agents.delete'),
	'agents.get': hailSchemaEntry('agents.get'),
	'agents.list': hailSchemaEntry('agents.list'),
	'agents.update': hailSchemaEntry('agents.update'),
	'callFlows.delete': hailSchemaEntry('callFlows.delete'),
	'callFlows.get': hailSchemaEntry('callFlows.get'),
	'callFlows.replace': hailSchemaEntry('callFlows.replace'),
	'calls.create': hailSchemaEntry('calls.create'),
	'calls.downloadRecording': hailSchemaEntry('calls.downloadRecording'),
	'calls.get': hailSchemaEntry('calls.get'),
	'calls.list': hailSchemaEntry('calls.list'),
	'contacts.create': hailSchemaEntry('contacts.create'),
	'contacts.delete': hailSchemaEntry('contacts.delete'),
	'contacts.list': hailSchemaEntry('contacts.list'),
	'contacts.update': hailSchemaEntry('contacts.update'),
	'emailAttachments.download': hailSchemaEntry('emailAttachments.download'),
	'emailAttachments.upload': hailSchemaEntry('emailAttachments.upload'),
	'emailDomains.checkDns': hailSchemaEntry('emailDomains.checkDns'),
	'emailDomains.checkDomain': hailSchemaEntry('emailDomains.checkDomain'),
	'emailDomains.create': hailSchemaEntry('emailDomains.create'),
	'emailDomains.delete': hailSchemaEntry('emailDomains.delete'),
	'emailDomains.get': hailSchemaEntry('emailDomains.get'),
	'emailDomains.list': hailSchemaEntry('emailDomains.list'),
	'emailDomains.update': hailSchemaEntry('emailDomains.update'),
	'emailDomains.verify': hailSchemaEntry('emailDomains.verify'),
	'emailSuppressions.delete': hailSchemaEntry('emailSuppressions.delete'),
	'emailSuppressions.list': hailSchemaEntry('emailSuppressions.list'),
	'emails.downloadRaw': hailSchemaEntry('emails.downloadRaw'),
	'emails.get': hailSchemaEntry('emails.get'),
	'emails.getStats': hailSchemaEntry('emails.getStats'),
	'emails.list': hailSchemaEntry('emails.list'),
	'emails.listEvents': hailSchemaEntry('emails.listEvents'),
	'emails.send': hailSchemaEntry('emails.send'),
	'events.list': hailSchemaEntry('events.list'),
	'forwardTargets.list': hailSchemaEntry('forwardTargets.list'),
	'forwardTargets.resendConfirmation': hailSchemaEntry(
		'forwardTargets.resendConfirmation',
	),
	'integrations.disconnect': hailSchemaEntry('integrations.disconnect'),
	'integrations.listConnections': hailSchemaEntry(
		'integrations.listConnections',
	),
	'integrations.search': hailSchemaEntry('integrations.search'),
	'knowledgeDocuments.create': hailSchemaEntry('knowledgeDocuments.create'),
	'knowledgeDocuments.delete': hailSchemaEntry('knowledgeDocuments.delete'),
	'knowledgeDocuments.download': hailSchemaEntry('knowledgeDocuments.download'),
	'knowledgeDocuments.findTags': hailSchemaEntry('knowledgeDocuments.findTags'),
	'knowledgeDocuments.get': hailSchemaEntry('knowledgeDocuments.get'),
	'knowledgeDocuments.list': hailSchemaEntry('knowledgeDocuments.list'),
	'knowledgeDocuments.search': hailSchemaEntry('knowledgeDocuments.search'),
	'knowledgeDocuments.updateTags': hailSchemaEntry(
		'knowledgeDocuments.updateTags',
	),
	'memberPhones.delete': hailSchemaEntry('memberPhones.delete'),
	'memberPhones.set': hailSchemaEntry('memberPhones.set'),
	'numbers.acquire': hailSchemaEntry('numbers.acquire'),
	'numbers.enableSms': hailSchemaEntry('numbers.enableSms'),
	'numbers.findPlaces': hailSchemaEntry('numbers.findPlaces'),
	'numbers.get': hailSchemaEntry('numbers.get'),
	'numbers.list': hailSchemaEntry('numbers.list'),
	'numbers.listOptions': hailSchemaEntry('numbers.listOptions'),
	'numbers.listRegions': hailSchemaEntry('numbers.listRegions'),
	'numbers.quote': hailSchemaEntry('numbers.quote'),
	'numbers.release': hailSchemaEntry('numbers.release'),
	'numbers.update': hailSchemaEntry('numbers.update'),
	'phoneChecks.confirm': hailSchemaEntry('phoneChecks.confirm'),
	'phoneChecks.list': hailSchemaEntry('phoneChecks.list'),
	'phoneChecks.start': hailSchemaEntry('phoneChecks.start'),
	'phoneChecks.stop': hailSchemaEntry('phoneChecks.stop'),
	'providers.activate': hailSchemaEntry('providers.activate'),
	'providers.delete': hailSchemaEntry('providers.delete'),
	'providers.list': hailSchemaEntry('providers.list'),
	'providers.upsert': hailSchemaEntry('providers.upsert'),
	'providers.validate': hailSchemaEntry('providers.validate'),
	'sipConnections.addNumber': hailSchemaEntry('sipConnections.addNumber'),
	'sipConnections.delete': hailSchemaEntry('sipConnections.delete'),
	'sipConnections.get': hailSchemaEntry('sipConnections.get'),
	'sipConnections.list': hailSchemaEntry('sipConnections.list'),
	'sipConnections.removeNumber': hailSchemaEntry('sipConnections.removeNumber'),
	'sipConnections.update': hailSchemaEntry('sipConnections.update'),
	'sipConnections.verifyNumber': hailSchemaEntry('sipConnections.verifyNumber'),
	'sms.get': hailSchemaEntry('sms.get'),
	'sms.list': hailSchemaEntry('sms.list'),
	'sms.send': hailSchemaEntry('sms.send'),
	'smsSenderIds.get': hailSchemaEntry('smsSenderIds.get'),
	'smsSenderIds.update': hailSchemaEntry('smsSenderIds.update'),
	'smsSuppressions.delete': hailSchemaEntry('smsSuppressions.delete'),
	'smsSuppressions.list': hailSchemaEntry('smsSuppressions.list'),
	'smsTrials.confirmPhone': hailSchemaEntry('smsTrials.confirmPhone'),
	'smsTrials.get': hailSchemaEntry('smsTrials.get'),
	'smsTrials.startPhoneCheck': hailSchemaEntry('smsTrials.startPhoneCheck'),
	'verifications.cancel': hailSchemaEntry('verifications.cancel'),
	'verifications.get': hailSchemaEntry('verifications.get'),
	'verifications.getRequirements': hailSchemaEntry(
		'verifications.getRequirements',
	),
	'verifications.list': hailSchemaEntry('verifications.list'),
	'verifications.previewSms': hailSchemaEntry('verifications.previewSms'),
	'webhooks.delete': hailSchemaEntry('webhooks.delete'),
	'webhooks.get': hailSchemaEntry('webhooks.get'),
	'webhooks.list': hailSchemaEntry('webhooks.list'),
	'webhooks.listDeliveries': hailSchemaEntry('webhooks.listDeliveries'),
	'webhooks.listEventTypes': hailSchemaEntry('webhooks.listEventTypes'),
	'webhooks.redeliver': hailSchemaEntry('webhooks.redeliver'),
	'webhooks.test': hailSchemaEntry('webhooks.test'),
	'webhooks.update': hailSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof hailEndpointsNested>;

export const hailEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			"Identify the caller: auth kind, organization, and (if resolvable) user. Useful for an agent that needs the human's address to put in Reply-To, since the bearer token itself only carries an organization. user_id/email/name come back null for a shared-key (HAIL_API_KEY) call, which has no individual user behind it.",
	},
	'agents.create': {
		riskLevel: 'destructive',
		description:
			'Create an agent. Route numbers to it with PATCH /numbers/{id}, or place calls with it via agent_id on POST /calls.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an agent. Its steps in call flows lose their agent, and a number whose call flow can no longer answer is unregistered for inbound calls first and rings out again. Numbers that routed texts to it go back to webhooks only. Addresses it answered stop getting replies.',
	},
	'agents.get': {
		riskLevel: 'read',
		description:
			'Fetch one agent by id, including its instructions and voice settings.',
	},
	'agents.list': {
		riskLevel: 'read',
		description: "List the organization's agents, newest first.",
	},
	'agents.update': {
		riskLevel: 'destructive',
		description:
			'Change some fields. Fields left out keep their value; null clears first_message, ai_disclosure_line, tools, max_duration_seconds or handover_max_duration_seconds. Live calls keep the settings they started with. handover_contacts replaces the list; [] clears it and null leaves it.',
	},
	'callFlows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove the number's call flow. The number is unregistered for inbound calls and loses its voice_agent_id. A number with no flow and no agent returns 204 and is not changed.",
	},
	'callFlows.get': {
		riskLevel: 'read',
		description:
			"The number's call flow: its steps, arrows, people to ring, layout, settings and version. Send the version back with your next save.",
	},
	'callFlows.replace': {
		riskLevel: 'destructive',
		description:
			"Replace the number's whole call flow. Send version as you last read it, or leave it out to create the first flow. A 422 lists every broken rule at once, each with the step's key. Saving registers the number for inbound calls while the flow can answer, and unregisters it when it cannot. The agent of the start -> agent arrow becomes the number's voice_agent_id.",
	},
	'calls.create': {
		riskLevel: 'destructive',
		description:
			'Queue an outbound AI voice call. Hail bills by the minute and requires recipient_consent=true. Set message_type to marketing for promotional calls. Use calls.get for final status and the transcript. The call lifecycle webhook reports event metadata.',
	},
	'calls.downloadRecording': {
		riskLevel: 'read',
		description:
			'Download the file through Hail. The plugin returns the file bytes without exposing a presigned storage URL.',
	},
	'calls.get': {
		riskLevel: 'read',
		description:
			'Fetch one call by id, including its current status, end reason and transcript. Org-scoped: returns 404 for a call belonging to a different organization (not 403, to avoid confirming the id exists). Use this to poll for the final outcome of a call placed with POST /v1/calls. The transcript grows while the call runs.',
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			"List calls for the caller's organization, newest first. Cursor-paginated: pass the returned next_cursor to fetch the next page; a null next_cursor means there are no more results. Filter by status or destination number (to) to narrow the list.",
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Create a manual contact with a phone, an email or an extension. Requires at least one of phone_e164, email or extension (an extension on your connected phone system, for handover). Fails with 409 if a contact with the same phone or email already exists in this organization.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently remove a manual contact. Manual contacts only — a member: id returns 422; org members are removed via the membership APIs, not this route. Irreversible.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts for the caller\'s organization, newest first. Merges two sources into one list: org members (kind="member", ids prefixed "member:", managed via membership — not editable here) and manually-created contacts (kind="manual", editable via PATCH/DELETE /contacts/{contact_id}). Cursor-paginated; q does a substring search over name/phone/email.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			"Update a manual contact's fields. Only fields present in the body change. Manual contacts only — a member: id (org members synced from membership) returns 422; edit those via the membership APIs instead. The contact must still have at least one of phone_e164, email or extension after the update. Fails with 409 on a duplicate phone/email.",
	},
	'emailAttachments.download': {
		riskLevel: 'read',
		description:
			'Download the file through Hail. The plugin returns the file bytes without exposing a presigned storage URL.',
	},
	'emailAttachments.upload': {
		riskLevel: 'write',
		description:
			"Upload a file and get back a reusable attachment id. The returned id can be referenced from attachment_ids on many later POST /v1/emails calls until it is garbage-collected for being unused; it is not deleted immediately after first use. Uploads are size-limited and scoped to the caller's organization.",
	},
	'emailDomains.checkDns': {
		riskLevel: 'read',
		description:
			"Guided DNS check: detect the tenant's DNS host and confirm published records. Read-only — runs live lookups against public DNS (no resolver dependency) and never touches verification_status; SES stays the authority for that (see POST /{domain_id}/verify). Org-scoped: returns 404 for a domain belonging to a different organization. kind='hail_mail' rows do no DNS lookups at all — the shared hail-mail domain has nothing for the tenant to publish.",
	},
	'emailDomains.checkDomain': {
		riskLevel: 'read',
		description:
			'Does this domain already receive mail? Drives apex-vs-prefix onboarding.',
	},
	'emailDomains.create': {
		riskLevel: 'destructive',
		description:
			'Register a sender identity to send outbound email through. kind="hail_mail" mints an address on the shared hail-mail domain and is immediately verified — no DNS work needed. kind="custom" registers your own domain with SES and returns DKIM records; the domain stays unverified (POST /v1/email-domains/{domain_id}/verify) until you publish those DNS records and Hail confirms them.',
	},
	'emailDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently remove a sender domain/identity. Irreversible — for a custom domain, also deletes the SES identity, so the domain can no longer send until re-registered and re-verified. Fails with 409 if any Email rows still reference this domain; delete or wait for those to age out first.',
	},
	'emailDomains.get': {
		riskLevel: 'read',
		description:
			'Fetch one sender domain/identity by id, including its DNS records. Org-scoped: returns 404 for a domain belonging to a different organization. For a pending custom domain, dns_records lists the DKIM records still to publish.',
	},
	'emailDomains.list': {
		riskLevel: 'read',
		description:
			"List sender domains/identities for the caller's organization. Cursor-paginated, newest first. The response also includes default_from — the address a from-less POST /v1/emails would use right now given the org's current verified senders.",
	},
	'emailDomains.update': {
		riskLevel: 'destructive',
		description:
			'Edit hail-mail prefixes, the send switch, and/or inbound action. Four modes, mutually compatible: * **Prefix edit** (local_prefix_workspace / local_prefix_name): hail_mail rows only. The managed-cloud console writes here when an org admin changes the visible hail-mail address. * **Send switch** (sends_enabled): custom rows only. false stops the domain from sending at all — it is skipped by sender selection and a send that names it explicitly is refused with 422. * **Inbound action edit** (inbound_enabled / forward_to / forward_rate_per_hour): any row kind. * **Agent route** (email_agent_id / email_agent_scope): any row kind. The agent must be in the organization and live; its first address turns on its Email.',
	},
	'emailDomains.verify': {
		riskLevel: 'destructive',
		description:
			"Re-poll the email provider for the current verification status. On-demand only — there is no background poller in v1. Operators / tenants hit this after publishing DNS to flip the row to verified. Hail-mail rows are no-ops (they're already verified by construction).",
	},
	'emailSuppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove one address from the email suppression list, re-allowing sends to it. The address match ignores case. Does not itself constitute renewed consent: the caller is responsible for having a lawful basis (e.g. a fresh opt-in) before sending again. Returns 404 if the address was not suppressed.',
	},
	'emailSuppressions.list': {
		riskLevel: 'read',
		description:
			'List email addresses suppressed from receiving mail, newest first. Cursor-paginated. A suppressed address blocks POST /v1/emails sends to it with a 403 until removed via DELETE /v1/emails/suppressions/{address}.',
	},
	'emails.downloadRaw': {
		riskLevel: 'read',
		description:
			'Download the file through Hail. The plugin returns the file bytes without exposing a presigned storage URL.',
	},
	'emails.get': {
		riskLevel: 'read',
		description:
			'Fetch one email by id, including attachments and last event time. Org-scoped: returns 404 for an email belonging to a different organization. For an inbound email with a stored raw MIME, raw_url points at GET /v1/emails/{email_id}/raw.',
	},
	'emails.getStats': {
		riskLevel: 'read',
		description:
			'Aggregate send/delivery/open/click/bounce counts and rates over a range. Defaults to the last 7 days, bucketed by day. bucket=hour is limited to an 8-day range; any bucket size is limited to a 92-day range. Registered above GET /v1/emails/{email_id} so "stats" is not swallowed by the id path param.',
	},
	'emails.list': {
		riskLevel: 'read',
		description:
			"List emails for the caller's organization, newest first. Cursor-paginated: pass the returned next_cursor to fetch the next page; a null next_cursor means there are no more results. Filter by status or direction (outbound/inbound). List entries omit body_text/body_html — fetch GET /v1/emails/{email_id} for the full body.",
	},
	'emails.listEvents': {
		riskLevel: 'read',
		description:
			'Chronological lifecycle events for one email (org-scoped). Cursor-paginated with the same forward-walk shape as GET /events: strictly-greater on (occurred_at, id), ascending.',
	},
	'emails.send': {
		riskLevel: 'destructive',
		description:
			"Send an outbound email through SES. Sends synchronously. A 201 means SES accepted the message and the response status is 'sent'; no separate poll is needed for the happy path, though a bounce or complaint can still arrive later as a webhook or GET /v1/emails/{email_id}/events entry. If the send fails, the response is 502 'email send failed' with no email body; the email is kept with status 'failed' (GET /v1/emails?status=failed) and an email.send_failed event is emitted. Requires recipient_consent=true on the request body; Hail does not verify lawful basis to contact the recipient, the caller warrants it. Hail charges for outgoing email.",
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Cursor-paginated forward stream of call, email, and SMS events. Scoped to the caller\'s organization. Pass id (typed "<type>:<uuid>", e.g. "call:<uuid>") to narrow to one resource\'s events, or kind to narrow to one event kind. Walks forward in time — pass the returned next_cursor to continue tailing where you left off.',
	},
	'forwardTargets.list': {
		riskLevel: 'read',
		description:
			"List every forward address of the organization with its status. An address appears here once it was ever put in a domain's forward_to. Only verified addresses receive forwards.",
	},
	'forwardTargets.resendConfirmation': {
		riskLevel: 'destructive',
		description:
			'Send a new confirm link to a pending or stopped forward address. Use this when the first mail got lost, or to restart forwarding after a spam complaint stopped it. One link per address every 10 minutes.',
	},
	'integrations.disconnect': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Disconnect: the stored sign-in is deleted and agents stop using the tool's tools.",
	},
	'integrations.listConnections': {
		riskLevel: 'read',
		description: "The workspace's connections, newest first.",
	},
	'integrations.search': {
		riskLevel: 'read',
		description:
			'Integrations whose name starts with q (at least 2 characters).',
	},
	'knowledgeDocuments.create': {
		riskLevel: 'destructive',
		description:
			'Add an uploaded file to the knowledge base. Send the bytes using a knowledge_document upload (POST /v1/uploads) before calling this endpoint. Hail reads PDFs with text, DOCX, TXT, Markdown, CSV and XLSX in the background (a table is cut into pieces of up to 25 rows, each with its column names). Poll GET /v1/knowledge/documents/{id} until status is ready or failed (error says why).',
	},
	'knowledgeDocuments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a document: its file in storage, then its pieces. Agents stop using it for new calls and messages at once. Works while the knowledge base is off too, so a workspace can always remove its files.',
	},
	'knowledgeDocuments.download': {
		riskLevel: 'read',
		description:
			'Download the file through Hail. The plugin returns the file bytes without exposing a presigned storage URL.',
	},
	'knowledgeDocuments.findTags': {
		riskLevel: 'write',
		description:
			'Find tags in the whole file: Hail reads every part of the document, not only its start, and replaces its automatic tags with what it finds. For very large files, such as spreadsheets with codes all the way to the end. Types a person set on the document stay as they are. A column with a different value on almost every row (such as unit serial numbers) still gives no tags. Hail reads in the background: poll GET /v1/knowledge/documents/{id}.',
	},
	'knowledgeDocuments.get': {
		riskLevel: 'read',
		description:
			'One knowledge document and its reading status. Works while the knowledge base is off too.',
	},
	'knowledgeDocuments.list': {
		riskLevel: 'read',
		description:
			"List the workspace's knowledge documents, newest first. Works while the knowledge base is off too, so a workspace can see and remove its files. Send tag_type and tag_value to list only the documents with that tag.",
	},
	'knowledgeDocuments.search': {
		riskLevel: 'write',
		description:
			"Search the workspace's indexed content by meaning and by words, the same way its agents do. A multilingual model matches across languages. Keyword search matches IDs and part numbers across spacing and dashes. Returns the best pieces after merging the ranks.",
	},
	'knowledgeDocuments.updateTags': {
		riskLevel: 'write',
		description:
			'Set every value of one tag type on a document, without changing its other types. An empty list clears the type. From then on Hail never changes that type on this document by itself.',
	},
	'memberPhones.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Clear an org member's phone number. Pass user_id=\"me\" to clear your own, or a member's user id — clearing another member's phone requires the caller to be an org owner or admin. Returns 404 if the target is not a member of this organization.",
	},
	'memberPhones.set': {
		riskLevel: 'destructive',
		description:
			"Set an org member's phone number. Pass user_id=\"me\" to set your own, or a member's user id — setting another member's phone requires the caller to be an org owner or admin. Returns 404 if the target is not a member of this organization.",
	},
	'numbers.acquire': {
		riskLevel: 'destructive',
		description:
			"Buy a dedicated phone number for the caller's organization. This purchases a real number at the carrier and starts a recurring monthly fee immediately — it is not a reservation. quote_id is required: request live offers from POST /numbers/quotes first, then buy one. The number is usable for voice, SMS, or both, as the quote lists. A number that needs verification is bought with one of your approved verifications. With one, it is used. With more than one (several people or companies), pass verification_id: the id of one of the quote's verifications, which carry the person's or company's name.",
	},
	'numbers.enableSms': {
		riskLevel: 'destructive',
		description:
			"Set up a dedicated number for SMS at its carrier. Hail does this itself when an sms-capable number becomes active and when a texts agent is assigned, so this call is only needed to repair a number whose setup failed, or an older one whose service lacks the inbound text settings. Idempotent — an already-enabled number gets those settings set again and returns its current state. A US long code is also put on the org's approved US SMS registration. Fails with 422 for a released number or one that lacks sms capability.",
	},
	'numbers.findPlaces': {
		riskLevel: 'read',
		description:
			'Places that match what a person typed and have local numbers in stock. Turns a city, a nickname (NYC) or a part of a city (Brooklyn) into up to 5 places, best match first, each with a local number that has capabilities (default voice and SMS) in stock now. Only local numbers belong to a city. Send a place\'s city and region to POST /numbers/quotes with number_type: local and the same capabilities. When the place lookup names the city a part of a city belongs to, the place comes back with that city (city "New York" for Brooklyn), and label still names the part. In the US and Canada a place has a region when its numbers name one. When none of the matching places has stock, the text as typed is checked as an exact city name too, since a carrier can list a city under another spelling. No match is an empty places list, not an error. incomplete: true means the place lookup or a carrier did not answer, so the list may be short: try again in a moment. Answers are kept for 10 minutes. Too many searches in a short time return 429: wait a moment, then try again.',
	},
	'numbers.get': {
		riskLevel: 'read',
		description:
			'Fetch one dedicated number by id, including its capabilities and state. Org-scoped: returns 404 for a number belonging to a different organization. Read-only: a pending order is advanced by the background reconciler, never by this request.',
	},
	'numbers.list': {
		riskLevel: 'read',
		description:
			"List dedicated numbers owned by the caller's organization. Cursor-paginated, newest first. Only org-owned numbers are listed — shared pool numbers used for outbound calls never appear here. Failed orders that were dismissed (DELETE) are not listed.",
	},
	'numbers.listOptions': {
		riskLevel: 'read',
		description:
			'The number types sold in a country, one row each. For a person and for a business it gives the best option: price, capabilities, the papers needed, and whether this organization already has them verified. Reads the bundled catalog and your verifications. It calls no carrier, so prices are catalog prices and the live quote may differ slightly.',
	},
	'numbers.listRegions': {
		riskLevel: 'read',
		description:
			'US states and Canadian provinces for the region field of POST /numbers/quotes. In the US and Canada a city search needs one: city names repeat across states.',
	},
	'numbers.quote': {
		riskLevel: 'write',
		description:
			"Compare live, org-specific offers. Prices include setup + monthly rent. Recommends a ready offer with the lowest monthly rent, then setup cost. Blocked offers sort by verification effort. SMS capability does not waive messaging registration requirements. provider is ignored: Hail compares every carrier. A US or Canada toll_free search that asks for sms returns only carriers whose toll-free numbers Hail can register for texting. A number support orders by hand comes back as an offer with by_request: true and no e164, after the offers you can buy. It is never recommended and POST /numbers refuses it: ask support. Its quote_id works for GET /verifications/requirements and POST /verifications. Only without area_code, city, contains, ends_with and e164. Search by digits with contains (such as 777) or ends_with (such as 2026): every offer has those digits after the country code. A search (digits, area_code, city or one number_type) returns a longer list than a plain look. No match is an empty offers list, not an error. Send e164 to quote one exact number again, for example after its quote expired, with the same capabilities and number_type as before. The answer holds its offer while it is still free, or no offers once it is no longer available. Each offer lists subject_types (who may verify for it: a person, a business, or both) and the verifications you can buy it with, each with the name of its person or company (subject_name), approved first: yours of an accepted subject type that are under review, and the approved ones the carrier still accepts for this offer. Pass an approved one's id as verification_id to POST /numbers. An offer that needs verification is ready when one of them is approved. Send subject_type (person or business) to get offers for that subject only: offers that do not accept it are left out, the rest come best first in the same order as GET /numbers/options, and each lists the paperwork that subject must give. Without it, nothing changes.",
	},
	'numbers.release': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Release a dedicated number. The monthly fee stops accruing after the release month; months already accrued stay owed (the rater bills late, never forgives). A number that answered calls is taken off the inbound trunk first.',
	},
	'numbers.update': {
		riskLevel: 'destructive',
		description:
			'Choose which agent answers this number. Setting voice_agent_id saves the call flow "the agent answers" and registers the number for inbound calls; null deletes the call flow and unregisters the number. A number whose call flow is anything other than one agent answering gets 409 (unless voice_agent_id is the value the number already shows, which changes nothing): change it with PUT /numbers/{number_id}/call-flow. sms_agent_id needs the sms capability and sets the number up for SMS at the carrier if that has not happened yet. A field left out keeps its value.',
	},
	'phoneChecks.confirm': {
		riskLevel: 'destructive',
		description:
			'Confirm a phone with the code it received. The phone is then verified: Hail may forward or hand calls to it.',
	},
	'phoneChecks.list': {
		riskLevel: 'read',
		description:
			"List the workspace's phone checks, newest first. Cursor-paginated: pass the returned next_cursor to fetch the next page; a null next_cursor means there are no more results.",
	},
	'phoneChecks.start': {
		riskLevel: 'destructive',
		description:
			'Send a 6-digit code to a phone the workspace wants to forward or hand calls to. sms texts the code. call places a short call that reads the code twice, in language, for phones that cannot get texts. It returns before the phone rings. If the call fails before the phone can ring, and no one has tried the new code yet, the new code is cancelled and this send does not count. Any earlier code keeps working. The code expires in 10 minutes. A new code replaces the old one. Code texts and calls are free, but the workspace needs credits or a plan to send one. Confirm the code with POST /v1/phone-checks/{id}/confirm. last_send is unconfirmed when the carrier did not answer in time: the code may still arrive. Show the code screen as usual, and offer a new code if none comes.',
	},
	'phoneChecks.stop': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stop a phone: call flows do not ring it until a new code is confirmed. Any open code ends. A number whose call flow can no longer answer without this phone stops taking calls.',
	},
	'providers.activate': {
		riskLevel: 'destructive',
		description:
			'Switch which saved provider is active for layer. 404 when that provider has no saved config.',
	},
	'providers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete one provider row. Deleting the active row promotes the most-recently-updated sibling. Idempotent: deleting a row that isn't there is a 204 too. 404 on an unknown layer.",
	},
	'providers.list': {
		riskLevel: 'read',
		description:
			"Every saved provider row for the caller's organization, all layers.",
	},
	'providers.upsert': {
		riskLevel: 'destructive',
		description:
			"Save a provider for layer and make it the active one. A partial write: anything you omit keeps its saved value. Omitting api_key keeps the stored key, params keys you don't send are preserved, and omitting fallback_enabled leaves the flag alone (false on a new row). The merged result — not the partial input — is validated against the layer's schema (422 on a mismatch). 404 on an unknown layer.",
	},
	'providers.validate': {
		riskLevel: 'write',
		description:
			"Probe a provider key against the real provider. Empty body tests the layer's active provider with its stored key; send provider to test a specific saved row, or api_key (plus provider/params) to test a key before saving it.",
	},
	'sipConnections.addNumber': {
		riskLevel: 'destructive',
		description:
			'Add a number your phone system holds. It starts unverified: send its incoming calls to Hail, then run the ownership check (verify) soon: until it passes, someone else can buy or connect the number, and Hail removes numbers left unchecked.',
	},
	'sipConnections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connected phone system. Remove its numbers first.',
	},
	'sipConnections.get': {
		riskLevel: 'read',
		description: 'Read one connected phone system.',
	},
	'sipConnections.list': {
		riskLevel: 'read',
		description:
			'List your connected phone systems, newest first. Passwords show only their last 4 characters.',
	},
	'sipConnections.removeNumber': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a number from Hail. It stays with your phone system and your provider; calls stop reaching Hail agents.',
	},
	'sipConnections.update': {
		riskLevel: 'destructive',
		description:
			'Change the label, or where and how Hail dials your phone system. Fields left out stay as they are. pbx_host: null stops calls out and handover through it; calls in keep working.',
	},
	'sipConnections.verifyNumber': {
		riskLevel: 'destructive',
		description:
			'Prove you own the number: Hail calls it over the phone network, and the call must come back through this connection with a code sent as key presses. Takes up to 2 minutes. Billed as a normal outbound call. A failed check is a 200 with state: unverified and a reason.',
	},
	'sms.get': {
		riskLevel: 'read',
		description:
			'Fetch one SMS by id, including its current status. Org-scoped: returns 404 for an SMS belonging to a different organization.',
	},
	'sms.list': {
		riskLevel: 'read',
		description:
			"List SMS messages for the caller's organization, newest first. Cursor-paginated: pass the returned next_cursor to fetch the next page; a null next_cursor means there are no more results. Filter by status or destination number (to) to narrow the list.",
	},
	'sms.send': {
		riskLevel: 'destructive',
		description:
			'Send a text with the specified consent, recipient and message. Hail bills per SMS segment and returns the send status. Hail reports carrier delivery separately through webhook events and sms.get.',
	},
	'smsSenderIds.get': {
		riskLevel: 'read',
		description:
			"Get the org's custom alphanumeric SMS sender ID, if any is set. effective_default is the platform sender id used for alphanumeric-eligible corridors when custom_sender_id is null.",
	},
	'smsSenderIds.update': {
		riskLevel: 'destructive',
		description:
			"Set or clear the org's custom alphanumeric SMS sender ID. Pass custom_sender_id=null to clear it and fall back to the platform default sender id. Only affects alphanumeric-eligible corridors — a corridor requiring a dedicated number is unaffected.",
	},
	'smsSuppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove one number from the SMS suppression list, re-allowing sends to it. Does not itself constitute renewed consent — the caller is responsible for having a lawful basis (e.g. a fresh opt-in) before sending again. Returns 404 if the number was not suppressed.',
	},
	'smsSuppressions.list': {
		riskLevel: 'read',
		description:
			'List SMS numbers suppressed from receiving messages, newest first. Cursor-paginated. A suppressed number blocks POST /v1/sms sends to it with a 403 until removed via DELETE /v1/sms/suppressions/{number}.',
	},
	'smsTrials.confirmPhone': {
		riskLevel: 'destructive',
		description:
			"Confirm the workspace's trial phone with the texted code. On success the phone receives trial texts. Each code allows 5 tries. A phone can be the trial phone of only one workspace. Console sessions only.",
	},
	'smsTrials.get': {
		riskLevel: 'read',
		description:
			"Read the workspace's US trial texting status. Shows whether trial texting is set up and can send now, the workspace's trial phone and its status, and how many trial texts are left.",
	},
	'smsTrials.startPhoneCheck': {
		riskLevel: 'destructive',
		description:
			"Text a 6-digit code to the workspace's own US mobile. The code expires in 10 minutes. A new code replaces the old one. A verified phone keeps getting trial texts until the new phone is confirmed; until then the new phone shows as pending_phone. Asking again for the verified phone drops the waiting new phone. A workspace or a phone gets at most 5 codes in 24 hours. Code texts are free and do not count as trial texts. Console sessions only.",
	},
	'verifications.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Withdraw a verification that has not been sent for review, or dismiss a rejected one. The draft is discarded either way, except a person's confirmed brand on a rejected US SMS registration: it stays at the carrier for the next filing. One that is under review cannot be cancelled: wait for the result; if it is rejected, dismiss it. A US SMS registration that waits for your answers before its campaign is filed (step: needs_information) can be cancelled. So can a toll-free registration that waits for your answers. An accepted campaign waiting on runtime setup can be cancelled, as can an approved US SMS registration (purpose=sms): its numbers leave the campaign, the campaign is deleted at the carrier, and US-to-US texts from those numbers get 422 again. Its monthly fee is charged through the month of the cancellation, then stops. Some carriers bill a minimum number of monthly fees from approval: a registration cancelled sooner is still charged for that many months (prices: see the console). When the carrier is down or rate-limits the delete, the call answers 503 and changes nothing: try again later. When the carrier refuses the delete, the verification is cancelled in Hail all the same and Hail's fees stop as above.",
	},
	'verifications.get': {
		riskLevel: 'read',
		description:
			'One verification of your organization. Once submitted, its state is updated from the carrier each time you read it.',
	},
	'verifications.getRequirements': {
		riskLevel: 'read',
		description:
			"What the carrier needs from you: the fields, the documents, and whether an address is needed. purpose=number (default) is for buying a number; it requires the offer's quote_id (422 without it) and returns the form for that offer. purpose=sms is for registering to send SMS in the US; it uses the carrier of your US numbers, or of the number passed as number_id. Build your form from it. provider is ignored.",
	},
	'verifications.list': {
		riskLevel: 'read',
		description:
			"Your organization's verifications, newest first. Pass purpose (number or sms) to list only that kind.",
	},
	'verifications.previewSms': {
		riskLevel: 'write',
		description:
			'Compile the exact campaign text without creating or charging a filing. Checks answers locally. This does not establish policy accessibility, carrier acceptance, identity ownership or runtime messaging readiness.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently remove a webhook subscription. Irreversible — no further events are delivered to it, and its delivery history is deleted with it.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Fetch one webhook subscription by id. The signing secret is omitted.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			"List webhook subscriptions for the caller's organization. Cursor-paginated, newest first. The signing secret is never included — only POST /v1/webhooks and POST /v1/webhooks/{sub_id}/rotate-secret return it.",
	},
	'webhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			'List delivery attempts for one webhook subscription, newest first. Cursor-paginated. Each entry shows the attempt count, response status, and response body Hail recorded — use POST /v1/webhooks/{sub_id}/ deliveries/{delivery_id}/redeliver to retry a failed one.',
	},
	'webhooks.listEventTypes': {
		riskLevel: 'read',
		description:
			'List event names, labels, and channels accepted by subscriptions. This public catalog contains no organization data. It uses the same registry as create and patch validation.',
	},
	'webhooks.redeliver': {
		riskLevel: 'destructive',
		description:
			'Retry one webhook delivery attempt. Resets it to pending with a fresh attempt counter — the delivery worker picks it up and re-sends the same event payload to target_url shortly after. Useful after fixing an endpoint that was returning errors.',
	},
	'webhooks.test': {
		riskLevel: 'destructive',
		description:
			'Send a signed test delivery to the configured receiver. The receiver may act on the test payload.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Change a saved webhook delivery destination, event filters or enabled state. Changing the destination changes where Hail sends future events.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hailEndpointsNested>;
