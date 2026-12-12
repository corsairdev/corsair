// Generated from Hail's OpenAPI spec (https://api.hail.so/openapi.json,
// fetched 2026-12-12); hail-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type HailJsonValue =
	| null
	| boolean
	| number
	| string
	| HailJsonValue[]
	| { [key: string]: HailJsonValue | undefined };

export const HAIL_OPERATION_IDS = [
	'account.get',
	'agents.create',
	'agents.delete',
	'agents.get',
	'agents.list',
	'agents.update',
	'callFlows.delete',
	'callFlows.get',
	'callFlows.replace',
	'calls.create',
	'calls.downloadRecording',
	'calls.get',
	'calls.list',
	'contacts.create',
	'contacts.delete',
	'contacts.list',
	'contacts.update',
	'emailAttachments.download',
	'emailAttachments.upload',
	'emailDomains.checkDns',
	'emailDomains.checkDomain',
	'emailDomains.create',
	'emailDomains.delete',
	'emailDomains.get',
	'emailDomains.list',
	'emailDomains.update',
	'emailDomains.verify',
	'emailSuppressions.delete',
	'emailSuppressions.list',
	'emails.downloadRaw',
	'emails.get',
	'emails.getStats',
	'emails.list',
	'emails.listEvents',
	'emails.send',
	'events.list',
	'forwardTargets.list',
	'forwardTargets.resendConfirmation',
	'integrations.disconnect',
	'integrations.listConnections',
	'integrations.search',
	'knowledgeDocuments.create',
	'knowledgeDocuments.delete',
	'knowledgeDocuments.download',
	'knowledgeDocuments.findTags',
	'knowledgeDocuments.get',
	'knowledgeDocuments.list',
	'knowledgeDocuments.search',
	'knowledgeDocuments.updateTags',
	'memberPhones.delete',
	'memberPhones.set',
	'numbers.acquire',
	'numbers.enableSms',
	'numbers.findPlaces',
	'numbers.get',
	'numbers.list',
	'numbers.listOptions',
	'numbers.listRegions',
	'numbers.quote',
	'numbers.release',
	'numbers.update',
	'phoneChecks.confirm',
	'phoneChecks.list',
	'phoneChecks.start',
	'phoneChecks.stop',
	'providers.activate',
	'providers.delete',
	'providers.list',
	'providers.upsert',
	'providers.validate',
	'sipConnections.addNumber',
	'sipConnections.delete',
	'sipConnections.get',
	'sipConnections.list',
	'sipConnections.removeNumber',
	'sipConnections.update',
	'sipConnections.verifyNumber',
	'sms.get',
	'sms.list',
	'sms.send',
	'smsSenderIds.get',
	'smsSenderIds.update',
	'smsSuppressions.delete',
	'smsSuppressions.list',
	'smsTrials.confirmPhone',
	'smsTrials.get',
	'smsTrials.startPhoneCheck',
	'verifications.cancel',
	'verifications.get',
	'verifications.getRequirements',
	'verifications.list',
	'verifications.previewSms',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.listDeliveries',
	'webhooks.listEventTypes',
	'webhooks.redeliver',
	'webhooks.test',
	'webhooks.update',
] as const;

export type HailOperationId = (typeof HAIL_OPERATION_IDS)[number];

export type HailAddressInput = {
	/** Name associated with the address. */
	customer_name: string;
	/** Street address. */
	street: string;
	/** City or town of the street address, as written on mail sent there. */
	city: string;
	/** State, province or region. */
	region: string;
	/** Postal or ZIP code of the street address, such as `94103`. */
	postal_code: string;
	/** ISO alpha-2 address country. */
	country_code: string;
};

export type HailFlowEdgeInInput = {
	/** The step this arrow leaves. */
	from_key: string;
	/** The step this arrow leads to. */
	to_key: string;
	/** When the call takes this arrow. `next` leaves `start`. `handover` leaves an `agent` to a `ring` the agent may hand over to. `no_answer` and `failed` leave a ring that forwards the call. */
	kind: 'next' | 'handover' | 'no_answer' | 'failed';
};

export type HailFlowNodeInInput = {
	/** Name of this step. Unique in the flow. Edges and errors refer to it. */
	key: string;
	/** What the step does. `start` is where a call enters. `agent` hands the call to a voice agent. `ring` rings phones. `end` hangs up. */
	kind: 'start' | 'agent' | 'ring' | 'end';
	/** The voice agent that answers. Required on `agent` steps, not allowed on others. */
	agent_id?: string | null;
	/** How long the phones ring before the call counts as not answered. Only on `ring` steps. */
	ring_seconds?: number | null;
	/** How Hail knows a person picked up, not a voicemail box. `press_1` asks the person to press 1. Only on `ring` steps. Defaults to `press_1`. `detect` is not available yet: a save with it is refused. */
	answer_check?: 'press_1' | 'detect' | null;
	/** Who to ring. Each is a contact id, or `member:<id>` for a workspace member. Only on `ring` steps, which need at least one. A ring that forwards the call rings one person; a ring an agent hands over to can list several, and the agent calls one of them at a time. A ring that forwards the call… */
	targets?: Array<string>;
};

export type HailHandoverContactInInput = {
	/** A person with a phone number, as GET /contacts returns it: a contact's id, or `member:<user id>` for a team member. */
	contact_id: string;
	/** When the agent should hand over to this person, e.g. 'billing questions'. Read by the agent. */
	note: string;
};

/** One customer API the agent may call during a call, text or email. */
export type HailHttpToolInInput = {
	/** Function name the model calls: a letter, then letters, digits or _ (up to 64). Unique per agent; built-in tool names are not allowed. */
	name: string;
	/** What the tool does and when to use it. Read by the model. */
	description: string;
	/** HTTPS endpoint Hail POSTs to. It must resolve to a public address; private, loopback and link-local addresses are refused. */
	url: string;
	/** JSON Schema (type object) of the arguments the model fills in. Supported keywords: type (one of string, number, integer, boolean, array, object), description, enum (strings), items, properties, required, minimum, maximum, minLength, maxLength, minItems, maxItems. */
	parameters?: Record<string, HailJsonValue>;
	/** Static headers sent with every request, e.g. an Authorization token (up to 10). Stored encrypted; responses show only the names. On PATCH, null or left out keeps the saved values of the tool with the same name while its url keeps the same scheme, host and port; a url on a new host needs the… */
	headers?: Record<string, string> | null;
	/** Seconds to wait for the answer (1..10). Default 5. */
	timeout_seconds?: number;
	/** Sentence the agent says on a call while it waits, e.g. 'One moment, let me check.' Not used for texts and email. */
	wait_message?: string | null;
};

export type HailLLMConfigInput = {
	/** Public HTTPS base URL of the BYO LLM endpoint the call runs on. Must resolve to a public address — private/internal hosts are rejected. */
	base_url: string;
	/** API key sent to the BYO LLM endpoint. Write-only — never echoed back. */
	api_key: string;
	/** Model name to request from the BYO LLM endpoint. */
	model: string;
};

export type HailVoiceConfigInput = {
	/** Text-to-speech provider. Currently only 'cartesia'. */
	tts?: 'cartesia';
	/** Voice-activity-detection engine. Currently only 'silero'. */
	vad?: 'silero';
	/** Turn-detection engine. Currently only 'livekit'. */
	turn_detection?: 'livekit';
	/** Per-call TTS voice override, applied to whichever TTS provider serves the call. Use one of Hail's voices, or a voice from the provider of the workspace's own speech key; any other voice returns 422. Omitted: the organization's or environment's default voice. */
	voice_id?: string | null;
	/** Spoken language for the call as a lowercase ISO 639-1 code (e.g. 'da'). One of the 39 supported codes — see docs/languages.md. Applied to STT, TTS, and turn detection. Omitted: the providers' defaults (English). */
	language?:
		| 'ar'
		| 'bg'
		| 'bn'
		| 'cs'
		| 'da'
		| 'de'
		| 'el'
		| 'en'
		| 'es'
		| 'fi'
		| 'fr'
		| 'gu'
		| 'he'
		| 'hi'
		| 'hr'
		| 'hu'
		| 'id'
		| 'it'
		| 'ja'
		| 'kn'
		| 'ko'
		| 'mr'
		| 'ms'
		| 'nl'
		| 'no'
		| 'pl'
		| 'pt'
		| 'ro'
		| 'ru'
		| 'sk'
		| 'sv'
		| 'ta'
		| 'te'
		| 'th'
		| 'tl'
		| 'tr'
		| 'uk'
		| 'vi'
		| 'zh'
		| null;
	/** Text-to-speech provider that owns voice_id. Omitted: Hail finds it when the voice is saved, from the provider's voice list. */
	voice_provider?:
		| 'cartesia'
		| 'elevenlabs'
		| 'gemini'
		| 'xai'
		| 'assemblyai'
		| null;
};

export type HailWebhookEventTypeInput =
	| 'email.received'
	| 'email.delivered'
	| 'email.delivery_delayed'
	| 'email.bounced'
	| 'email.complained'
	| 'email.opened'
	| 'email.clicked'
	| 'email.received.suppressed'
	| 'email.send_failed'
	| 'sms.received'
	| 'sms.delivered'
	| 'sms.undelivered'
	| 'sms.failed'
	| 'call.received'
	| 'call.answered'
	| 'call.completed'
	| 'call.failed'
	| 'call.busy'
	| 'call.no_answer'
	| 'call.transferred'
	| 'call.forwarded'
	| 'call.summarized';

export type HailAgentListResponse = {
	/** Agents, newest first. */
	items?: Array<HailAgentResponse> | null;
};

export type HailAgentResponse = {
	/** Unique identifier for this agent. */
	id?: string | null;
	/** Organization that owns this agent. */
	organization_id?: string | null;
	/** Display name, unique per organization. */
	name?: string | null;
	/** Task instructions. */
	system_prompt?: string | null;
	/** Opening line, or null to wait. */
	first_message?: string | null;
	/** Null inherits the workspace recording choice; true or false sets recording for this agent's calls, whatever the workspace setting. */
	recording_enabled?: boolean | null;
	/** Whether the AI line is spoken first. */
	ai_disclosure?: boolean | null;
	/** This agent's AI line template, or null for the workspace line. */
	ai_disclosure_line?: string | null;
	/** TTS voice and language settings. */
	voice_config?: Record<string, HailJsonValue> | null;
	/** Allowed tools; null means all. */
	tools?: Array<string> | null;
	/** Soft cap per call; null means the workspace limit. The agent can add time with the extend_call tool when a task needs it. */
	max_duration_seconds?: number | null;
	/** Call limit after a handover contact answers; null means 1800 (30 minutes). */
	handover_max_duration_seconds?: number | null;
	/** Whether the agent answers calls. */
	voice_enabled?: boolean | null;
	/** Whether the agent answers texts. */
	sms_enabled?: boolean | null;
	/** Whether the agent answers email. */
	email_enabled?: boolean | null;
	/** Whether the agent answers from the workspace's knowledge base. */
	knowledge?: boolean | null;
	/** Integration tools turned on for this agent. */
	integration_tools?: Array<string> | null;
	/** 'live' or 'paused'. */
	status?: string | null;
	/** People the agent may hand a live call to. */
	handover_contacts?: Array<HailHandoverContactOut> | null;
	/** Your APIs the agent may call. */
	http_tools?: Array<HailHttpToolOut> | null;
	/** Secret that signs this agent's HTTP tool requests (X-Hail-Signature). Returned only when Hail creates it (the first save with HTTP tools) or rotates it (POST /agents/{id}/rotate-tool-secret). Store it then. */
	http_tool_secret?: string | null;
	/** ISO 8601 timestamp. */
	created_at?: string | null;
	/** ISO 8601 timestamp. */
	updated_at?: string | null;
};

export type HailCallListResponse = {
	/** Calls in this page, newest first. */
	items?: Array<HailCallResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

export type HailCallResponse = {
	/** Unique identifier for this call. */
	id?: string | null;
	/** Organization that placed or received this call. */
	organization_id?: string | null;
	/** Caller-id phone number used, E.164 format. */
	from_e164?: string | null;
	/** Recipient phone number, E.164 format. */
	to_e164?: string | null;
	/** Why Hail recorded an inbound caller as 'anonymous'. 'phone_system_sent_own_number': the connected phone system sent one of your own numbers as the caller, not the real caller's number. Set your phone system to pass the caller's number. Null when Hail kept the caller as sent, including a caller… */
	caller_hidden_reason?: string | null;
	/** 'outbound' for calls Hail placed, 'inbound' for calls received. */
	direction?: string | null;
	/** Agent that answered (inbound) or placed (outbound) this call. Null when the call was placed with an inline system_prompt. */
	agent_id?: string | null;
	/** Current call-progress state: 'queued', 'dialing', 'ringing', 'in_progress', or one of the terminal states 'completed', 'failed', 'busy', 'no_answer', 'canceled'. */
	status?: string | null;
	/** Machine-readable reason the call reached a terminal status (e.g. 'normal_hangup', 'user_rejected', 'sip_trunk_failure'). Null while the call is still in progress. */
	end_reason?: string | null;
	/** The telephony provider's identifier for this call leg, if assigned. */
	provider_call_sid?: string | null;
	/** Name of the media room for this call, if one was created. */
	livekit_room?: string | null;
	/** The system_prompt this call was created with, if any. */
	initial_prompt?: string | null;
	/** Whether recording was enabled for this call. See recording_status for the capture outcome. */
	recording_enabled?: boolean | null;
	/** disabled, requested, starting, recording, processing, ready, unavailable, failed, or erased. */
	recording_status?: string | null;
	/** Duration of captured audio, independent of billed call duration. */
	recording_duration_ms?: number | null;
	/** Internal storage key for the call recording. Not a directly fetchable URL. */
	recording_s3_key?: string | null;
	/** When the call was requested, ISO 8601 timestamp. */
	requested_at?: string | null;
	/** When dialing began, ISO 8601 timestamp. Null until the call starts. */
	started_at?: string | null;
	/** When the callee answered, ISO 8601 timestamp. Null if never answered. */
	answered_at?: string | null;
	/** When the call ended, ISO 8601 timestamp. Null while still in progress. */
	ended_at?: string | null;
	/** Human-readable explanation for a failed call. Null for other statuses. */
	failure_message?: string | null;
	/** What was said on the call, in the order it was said. Set only by GET /v1/calls/{call_id}: an empty list until someone speaks. Null in POST /v1/calls and GET /v1/calls responses. */
	transcript?: Array<HailCallTranscriptTurn> | null;
};

export type HailCallTranscriptTurn = {
	/** 'assistant' is the Hail agent. 'user' is the person (or answering machine) on the other end of the line. */
	role?: string | null;
	/** What was said in this turn. */
	text?: string | null;
	/** When the speaker started this turn, ISO 8601. When that is not known, when Hail recorded the turn. */
	at?: string | null;
};

export type HailConnectedNumberCheck = {
	/** 'active': the number passed and can be routed to an agent. */
	state?: string | null;
	/** Why the check failed. 'no_call_arrived': no call reached this connection; check the trunk and its username and password, and that a routing rule sends this number to Hail with + and the country code. 'not_authenticated': the call came in on another connection's trunk, for example with another… */
	reason?: string | null;
	/** The check call, billed as an outbound call. */
	call_id?: string | null;
};

/** One row in the computed contacts union — an org member or a manual contact. ``id`` is ``member:<user_id>`` for members, the contact row's UUID (as str) for manual rows. */
export type HailContactEntry = {
	/** 'member:<user_id>' for an org member, or the contact row's UUID (as a string) for a manual contact. */
	id?: string | null;
	/** 'member' if this row is a member of the organization, 'manual' if it was added as a contact. */
	kind?: string | null;
	/** Display name. */
	name?: string | null;
	/** Phone number, E.164 format. Null if none on file. */
	phone_e164?: string | null;
	/** Email address. Null if none on file. */
	email?: string | null;
	/** Extension on your connected phone system. Null if none on file. */
	extension?: string | null;
	/** Organization role (e.g. 'owner', 'admin', 'member') for kind='member'. Always null for kind='manual'. */
	role?: string | null;
};

export type HailContactListResponse = {
	/** Contacts in this page. */
	items?: Array<HailContactEntry> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

/** Whether a DMARC record covers the domain. */
export type HailDmarcCheck = {
	/** True if a DMARC TXT record exists at _dmarc.<domain> or at _dmarc.<organizational domain> — the two names a receiver checks (RFC 7489 section 6.6.3). The organizational domain is one label under the public suffix: acme.co.uk for mail.acme.co.uk. */
	present?: boolean | null;
	/** A minimal DMARC record to publish, named _dmarc.<zone>. Null when present is true. */
	suggested?: HailDnsRecordSchema | null;
};

/** A DNS host detected from a domain's nameservers, with its records UI. */
export type HailDnsProviderSchema = {
	/** Short identifier for the detected DNS host (e.g. 'cloudflare'). */
	id?: string | null;
	/** Human-readable name of the detected DNS host. */
	name?: string | null;
	/** URL to the DNS host's records-management UI. */
	dns_url?: string | null;
	/** Host-specific tip for publishing records correctly. Null when there is none. */
	note?: string | null;
};

/** One DNS record the tenant must publish for a sending domain. Covers DKIM CNAMEs, MAIL FROM MX, and SPF TXT records. */
export type HailDnsRecordSchema = {
	/** DNS record name/host to publish (e.g. a CNAME's subdomain). */
	name?: string | null;
	/** DNS record value to publish (e.g. a CNAME target or TXT content). */
	value?: string | null;
	/** DNS record type: 'CNAME' (DKIM), 'MX' (MAIL FROM), or 'TXT' (SPF). */
	type?: string | null;
	/** MX priority. Only present for type='MX'; null otherwise. */
	priority?: number | null;
};

/** One accepted way to fill a document slot (e.g. passport or ID card). */
export type HailDocumentOption = {
	/** Value to send as `option` for this document type. */
	key?: string | null;
	/** Label to show the customer, e.g. 'Passport'. */
	label?: string | null;
	/** True when the customer must upload a file for this option. */
	file_required?: boolean | null;
	/** Extra values this document needs. Send them in the slot's `fields`. */
	fields?: Array<HailFieldSpec> | null;
	/** Names of the customer's own fields copied onto this document automatically. */
	copies?: Array<string> | null;
	/** True when this document refers to the address the customer gave. */
	needs_address?: boolean | null;
};

/** A required proof (identity, address, registration) with its options. */
export type HailDocumentSlot = {
	/** Key for this slot in `documents` and in the `file.<name>` part. */
	name?: string | null;
	/** Label to show the customer, e.g. 'Proof of identity'. */
	label?: string | null;
	/** Help text from the carrier. */
	help?: string | null;
	/** The accepted ways to fill this slot. The customer picks one. */
	options?: Array<HailDocumentOption> | null;
	/** False when there is nothing to ask: one option, no file, no extra values. The UI hides such a slot; the plug-in still fills it. */
	needs_input?: boolean | null;
};

export type HailDomainCheckResponse = {
	/** The apex domain that was checked, lowercased. */
	domain?: string | null;
	/** True if the domain already has MX records — it receives mail elsewhere. */
	in_use?: boolean | null;
	/** MX hostnames currently published for the domain. Empty when in_use is false. */
	existing_mx?: Array<string> | null;
	/** Domain to use for a custom sending identity: the apex domain if it is not already receiving mail, or an 'inbox.' subdomain if it is (so setup doesn't collide with existing mail). */
	suggested_domain?: string | null;
};

/** One inbound MIME attachment as exposed to API consumers. ``url`` is the stable Hail API endpoint that 302-redirects to a presigned S3 URL on access — see GET /emails/{id}/attachments/{aid}. */
export type HailEmailAttachmentResponse = {
	/** Unique identifier for this attachment. */
	id?: string | null;
	/** Original filename of the attachment. */
	filename?: string | null;
	/** MIME type of the attachment. */
	content_type?: string | null;
	/** Size of the attachment in bytes. */
	size_bytes?: number | null;
	/** MIME Content-ID, present when this attachment is referenced inline (cid:) from the HTML body. Null otherwise. */
	content_id?: string | null;
	/** API endpoint that 302-redirects to a presigned download URL for this attachment. */
	url?: string | null;
};

/** Returned by POST /email-attachments. ``id`` is reusable across many ``POST /emails`` calls via ``EmailCreate.attachment_ids`` until Hail garbage-collects it (24h if never referenced by a send). */
export type HailEmailAttachmentUploadResponse = {
	/** Reusable attachment id — pass it in EmailCreate.attachment_ids to attach it to a send. */
	id?: string | null;
	/** Original filename of the uploaded file. */
	filename?: string | null;
	/** MIME type of the uploaded file. */
	content_type?: string | null;
	/** Size of the uploaded file in bytes. */
	size_bytes?: number | null;
};

/** Response for GET /email-domains/{id}/dns-check. */
export type HailEmailDomainDnsCheck = {
	/** The domain's kind. 'hail_mail' rows run no lookups: the domain is Hail's, so there is nothing for the customer to publish. */
	kind?: string | null;
	/** The DNS host detected from the domain's nameservers. Null when no known host matched, when the domain's zone could not be resolved, or for kind='hail_mail' rows. */
	dns_provider?: HailDnsProviderSchema | null;
	/** The DNS zone apex found for this domain: the nearest name at or above it with NS records, never above the organizational domain (a public suffix such as co.uk is never returned). Null when it could not be resolved, or for kind='hail_mail' rows. */
	zone?: string | null;
	/** The domain's dns_records, each annotated with whether Hail currently observes it in public DNS. Empty for kind='hail_mail' rows. */
	records?: Array<HailObservedDnsRecord> | null;
	/** Whether DMARC is published for this domain, and a suggested record if not. */
	dmarc?: HailDmarcCheck | null;
	/** False when the zone or DMARC lookup failed or the check timed out — then dns_provider and zone are null, every record's observed is null, and dmarc is not reliable; none of it means the records are missing, so retry later instead of telling the customer to republish anything. True otherwise,… */
	lookup_ok?: boolean | null;
};

export type HailEmailDomainListResponse = {
	/** Email domains in this page. */
	items?: Array<HailEmailDomainResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
	/** The From address used when a send omits 'from'. A verified custom domain wins over the hail-mail address. Null when no such default can be resolved (e.g. multiple verified custom domains, or none that can send yet). Computed across the whole organization, not just this page. */
	default_from?: string | null;
};

/** Read view for an email domain. The inbound-action fields (``inbound_enabled``, ``forward_to``, ``forward_rate_per_hour``) surface what the row has configured for incoming mail. */
export type HailEmailDomainResponse = {
	/** Unique identifier for this email domain. */
	id?: string | null;
	/** Organization that owns this domain. */
	organization_id?: string | null;
	/** 'hail_mail' (Hail-hosted address) or 'custom' (your own domain). */
	kind?: string | null;
	/** The DNS domain mail is sent from. */
	domain?: string | null;
	/** Workspace prefix of a hail_mail address: the part before the '+'. It names the workspace, and one workspace only may hold it. Null for kind='custom'. */
	local_prefix_workspace?: string | null;
	/** Name prefix of a hail_mail address: the part after the '+'. An optional free name inside the workspace, such as a person or team. Without one the address is <workspace>@<base>. Null for kind='custom' and for a hail_mail address without a name. */
	local_prefix_name?: string | null;
	/** 'pending' (not yet verified), 'verified' (ready to send), or 'failed'. */
	verification_status?: string | null;
	/** DNS records (DKIM, MAIL FROM MX, SPF) the tenant must publish to verify this domain. */
	dns_records?: Array<HailDnsRecordSchema> | null;
	/** Custom MAIL FROM domain, if configured. Null when using the provider default. */
	mail_from_domain?: string | null;
	/** Verification status of the custom MAIL FROM domain, if one is configured. Secondary to verification_status. */
	mail_from_status?: string | null;
	/** Email sending provider for this domain (currently always 'ses'). */
	provider?: string | null;
	/** When the domain became verified, ISO 8601 timestamp. Null until it is. */
	verified_at?: string | null;
	/** Whether this domain accepts and forwards inbound mail. */
	inbound_enabled?: boolean | null;
	/** Send switch for kind='custom' rows. False stops the domain from sending at all: it is skipped by default sender selection and a send that names it explicitly returns 422. Always true for hail_mail rows. */
	sends_enabled?: boolean | null;
	/** Email addresses inbound mail is forwarded to, if inbound is enabled. */
	forward_to?: Array<string> | null;
	/** Configured cap on forwarded messages per hour, if set. */
	forward_rate_per_hour?: number | null;
	/** The agent that answers mail to this address. Null when none does. */
	email_agent_id?: string | null;
	/** Who the agent answers: 'members' (members, and a caller answering the email their call sent them, who gets the same tools the agent has on calls) or 'anyone'. */
	email_agent_scope?: string | null;
	/** When this domain was added, ISO 8601 timestamp. */
	created_at?: string | null;
	/** When this domain was last modified, ISO 8601 timestamp. */
	updated_at?: string | null;
	/** True when the domain's published MX points at Hail's inbound host. Only populated by POST /{id}/verify on custom domains; null everywhere else. */
	receive_ready?: boolean | null;
	/** Deprecated: use local_prefix_workspace. Same value. */
	local_prefix_user?: string | null;
	/** Deprecated: use local_prefix_name. Same value. */
	local_prefix_org?: string | null;
};

export type HailEmailEventListResponse = {
	/** Events for this email, oldest first. */
	items?: Array<HailEmailEventResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

export type HailEmailEventResponse = {
	/** Unique identifier for this event. */
	id?: string | null;
	/** The email this event belongs to. */
	email_id?: string | null;
	/** Event kind: 'sent', 'delivered', 'delivery_delayed', 'bounced', 'complained', 'rejected', 'opened', or 'clicked'. 'opened' and 'clicked' only occur for emails sent with an HTML body; plain-text-only emails never produce them. */
	kind?: string | null;
	/** Event-kind-specific detail, as a free-form JSON object. */
	payload?: Record<string, HailJsonValue> | null;
	/** When this event occurred, ISO 8601 timestamp. */
	occurred_at?: string | null;
};

export type HailEmailListResponse = {
	/** Emails in this page, newest first. */
	items?: Array<HailEmailSummary> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

export type HailEmailResponse = {
	/** Unique identifier for this email. */
	id?: string | null;
	/** Organization that sent or received this email. */
	organization_id?: string | null;
	/** The sending domain used, if from_address belongs to one of the org's configured domains. */
	email_domain_id?: string | null;
	/** 'outbound' for emails Hail sent, 'inbound' for emails received. */
	direction?: string | null;
	/** Sender email address. */
	from_address?: string | null;
	/** Display name used on the From: header, when the sender supplied one. Always null on inbound rows. */
	from_name?: string | null;
	/** Recipient email addresses. */
	to_addresses?: Array<string> | null;
	/** CC recipient email addresses, if any. */
	cc_addresses?: Array<string> | null;
	/** BCC recipient email addresses, if any. */
	bcc_addresses?: Array<string> | null;
	/** Reply-To email address, if set. */
	reply_to?: string | null;
	/** Email subject line. */
	subject?: string | null;
	/** Delivery status: 'queued', 'sent', 'delivered', 'failed', 'bounced', 'complained', or 'received' (inbound emails). */
	status?: string | null;
	/** Reason delivery failed or bounced, if applicable. Null on success or while pending. */
	end_reason?: string | null;
	/** The email provider's identifier for this message, if assigned. */
	provider_message_id?: string | null;
	/** When the send was requested, ISO 8601 timestamp. */
	requested_at?: string | null;
	/** When the message was handed to the provider, ISO 8601 timestamp. Null until sent. */
	sent_at?: string | null;
	/** When the send failed, ISO 8601 timestamp. Null unless it failed. */
	failed_at?: string | null;
	/** Free-form JSON object attached to the email, as sent on create. Not interpreted by Hail. */
	metadata?: Record<string, HailJsonValue> | null;
	/** Plain-text body, if any. */
	body_text?: string | null;
	/** HTML body, if any. */
	body_html?: string | null;
	/** RFC 5322 Message-ID header. Inbound emails only; null on outbound rows. */
	message_id?: string | null;
	/** RFC 5322 In-Reply-To header. Set on inbound emails and agent replies; null on other outbound rows. */
	in_reply_to?: string | null;
	/** RFC 5322 References header, split into ids. Set on inbound emails and agent replies; null on other outbound rows. */
	references_ids?: Array<string> | null;
	/** The agent this email belongs to: the address's agent on inbound rows, the writer on outbound rows. */
	agent_id?: string | null;
	/** Inbound rows routed to an agent: 'pending', 'processing', 'done', 'skipped', or 'failed'. A skipped row names why in metadata.agent_skip_reason. */
	agent_reply_state?: string | null;
	/** Provider spam-scan verdict (e.g. 'PASS'/'FAIL'). Inbound emails only; null on outbound rows. */
	spam_verdict?: string | null;
	/** Provider virus-scan verdict (e.g. 'PASS'/'FAIL'). Inbound emails only; null on outbound rows. */
	virus_verdict?: string | null;
	/** Provider DKIM-authentication verdict (e.g. 'PASS'/'FAIL'). Inbound emails only; null on outbound rows. */
	dkim_verdict?: string | null;
	/** Provider SPF-authentication verdict (e.g. 'PASS'/'FAIL'). Inbound emails only; null on outbound rows. */
	spf_verdict?: string | null;
	/** Provider DMARC-authentication verdict (e.g. 'PASS'/'FAIL'). Inbound emails only; null on outbound rows. */
	dmarc_verdict?: string | null;
	/** When the provider received this email, ISO 8601 timestamp. Inbound emails only. */
	provider_received_at?: string | null;
	/** API endpoint that redirects to the original MIME blob. Inbound emails only; null on outbound rows. */
	raw_url?: string | null;
	/** Inbound MIME attachments on this email. Empty on outbound rows. */
	attachments?: Array<HailEmailAttachmentResponse> | null;
	/** When the most recent delivery event for this email occurred, ISO 8601 timestamp. */
	last_event_at?: string | null;
};

export type HailEmailStatsBucket = {
	/** Emails sent in the window. */
	sent?: number | null;
	/** Emails confirmed delivered in the window. */
	delivered?: number | null;
	/** Emails with a delivery-delayed event in the window. */
	delivery_delayed?: number | null;
	/** Emails bounced (soft or hard) in the window. */
	bounced?: number | null;
	/** Emails hard-bounced in the window. Subset of bounced. */
	bounced_hard?: number | null;
	/** Emails that received a spam complaint in the window. */
	complained?: number | null;
	/** Emails rejected by the provider before sending, in the window. */
	rejected?: number | null;
	/** Total open events in the window, including repeat opens by the same recipient. HTML emails only; plain-text-only emails are never tracked for opens. */
	opened?: number | null;
	/** Total click events in the window, including repeat clicks by the same recipient. HTML emails only; plain-text-only emails are never tracked for clicks. */
	clicked?: number | null;
	/** Distinct emails opened at least once in the window (HTML emails only). */
	unique_opened?: number | null;
	/** Distinct emails clicked at least once in the window (HTML emails only). */
	unique_clicked?: number | null;
	/** Start of this bucket, ISO 8601 timestamp. */
	bucket_start?: string | null;
};

export type HailEmailStatsCounts = {
	/** Emails sent in the window. */
	sent?: number | null;
	/** Emails confirmed delivered in the window. */
	delivered?: number | null;
	/** Emails with a delivery-delayed event in the window. */
	delivery_delayed?: number | null;
	/** Emails bounced (soft or hard) in the window. */
	bounced?: number | null;
	/** Emails hard-bounced in the window. Subset of bounced. */
	bounced_hard?: number | null;
	/** Emails that received a spam complaint in the window. */
	complained?: number | null;
	/** Emails rejected by the provider before sending, in the window. */
	rejected?: number | null;
	/** Total open events in the window, including repeat opens by the same recipient. HTML emails only; plain-text-only emails are never tracked for opens. */
	opened?: number | null;
	/** Total click events in the window, including repeat clicks by the same recipient. HTML emails only; plain-text-only emails are never tracked for clicks. */
	clicked?: number | null;
	/** Distinct emails opened at least once in the window (HTML emails only). */
	unique_opened?: number | null;
	/** Distinct emails clicked at least once in the window (HTML emails only). */
	unique_clicked?: number | null;
};

/** All None when sent == 0 in the window. */
export type HailEmailStatsRates = {
	/** delivered / sent for the window. Null when sent == 0. */
	delivery?: number | null;
	/** bounced_hard / sent for the window. Null when sent == 0. */
	bounce?: number | null;
	/** complained / sent for the window. Null when sent == 0. */
	complaint?: number | null;
	/** unique_opened / sent for the window. Null when sent == 0. Only HTML emails can be opened-tracked, so plain-text sends lower this rate. */
	open?: number | null;
	/** unique_clicked / sent for the window. Null when sent == 0. Only HTML emails can be click-tracked, so plain-text sends lower this rate. */
	click?: number | null;
};

export type HailEmailStatsResponse = {
	/** Start of the queried window, ISO 8601 timestamp (inclusive). */
	from?: string | null;
	/** End of the queried window, ISO 8601 timestamp (exclusive). */
	to?: string | null;
	/** Time-bucket size used for the series. */
	bucket?: string | null;
	/** Event counts summed across the whole window. */
	totals?: HailEmailStatsCounts | null;
	/** Derived rates (delivery, bounce, complaint, open, click) for the whole window. Each individual rate is null when sent == 0. */
	rates?: HailEmailStatsRates | null;
	/** Per-bucket event counts across the window, in chronological order. */
	series?: Array<HailEmailStatsBucket> | null;
};

/** Trimmed view for list endpoints — drops the message bodies. Bodies can be large and contain PII; paging through a year of mail shouldn't return every byte of every message just to render a list. Use ``EmailResponse`` (via ``GET /emails/{id}``) for the full row. */
export type HailEmailSummary = {
	/** Unique identifier for this email. */
	id?: string | null;
	/** Organization that sent or received this email. */
	organization_id?: string | null;
	/** The sending domain used, if from_address belongs to one of the org's configured domains. */
	email_domain_id?: string | null;
	/** 'outbound' for emails Hail sent, 'inbound' for emails received. */
	direction?: string | null;
	/** Sender email address. */
	from_address?: string | null;
	/** Display name used on the From: header, when the sender supplied one. Always null on inbound rows. */
	from_name?: string | null;
	/** Recipient email addresses. */
	to_addresses?: Array<string> | null;
	/** CC recipient email addresses, if any. */
	cc_addresses?: Array<string> | null;
	/** BCC recipient email addresses, if any. */
	bcc_addresses?: Array<string> | null;
	/** Reply-To email address, if set. */
	reply_to?: string | null;
	/** Email subject line. */
	subject?: string | null;
	/** Delivery status: 'queued', 'sent', 'delivered', 'failed', 'bounced', 'complained', or 'received' (inbound emails). */
	status?: string | null;
	/** Reason delivery failed or bounced, if applicable. Null on success or while pending. */
	end_reason?: string | null;
	/** The email provider's identifier for this message, if assigned. */
	provider_message_id?: string | null;
	/** When the send was requested, ISO 8601 timestamp. */
	requested_at?: string | null;
	/** When the message was handed to the provider, ISO 8601 timestamp. Null until sent. */
	sent_at?: string | null;
	/** When the send failed, ISO 8601 timestamp. Null unless it failed. */
	failed_at?: string | null;
	/** Free-form JSON object attached to the email, as sent on create. Not interpreted by Hail. */
	metadata?: Record<string, HailJsonValue> | null;
};

/** One event on the unified GET /events stream (call, email, or SMS). */
export type HailEventResponse = {
	/** Unique identifier for this event. */
	id?: string | null;
	/** Which channel this event belongs to: 'call', 'email', or 'sms'. */
	source?: string | null;
	/** The call this event belongs to. Set only when source='call'. */
	call_id?: string | null;
	/** The email this event belongs to. Set only when source='email'. */
	email_id?: string | null;
	/** The message this event belongs to. Set only when source='sms'. */
	sms_id?: string | null;
	/** Event kind within the source (e.g. 'queued', 'delivered', 'bounced'). Vocabulary differs per source. */
	kind?: string | null;
	/** Event-kind-specific detail, as a free-form JSON object. */
	payload?: Record<string, HailJsonValue> | null;
	/** When this event occurred, ISO 8601 timestamp. */
	occurred_at?: string | null;
};

export type HailEventStreamResponse = {
	/** Events in this page, oldest first. */
	items?: Array<HailEventResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
	/** Current status of the call named by the id filter (e.g. id=call:<uuid>). Null for org-wide tails and non-call filters, since there is no single call to report a status for. */
	call_status?: string | null;
};

/** One allowed value for a field with a fixed set of answers. */
export type HailFieldOption = {
	/** Value to send. */
	key?: string | null;
	/** Label to show the customer. */
	label?: string | null;
};

/** One value the customer types in. */
export type HailFieldSpec = {
	/** Key to send this value under in `fields`. */
	name?: string | null;
	/** Label to show the customer. */
	label?: string | null;
	/** Input kind: 'text', 'email', 'phone', 'url', or 'choices' (pick several of `options`; send their keys joined by commas). */
	kind?: string | null;
	/** Help text from the carrier. */
	help?: string | null;
	/** Regular expression the value must match, when the carrier gives one. */
	pattern?: string | null;
	/** Allowed values, when the field is a choice. Show a select, not a text box. */
	options?: Array<HailFieldOption> | null;
	/** False when the field is optional. */
	required?: boolean | null;
	/** For kind 'choices': the fewest options to pick. */
	min_choices?: number | null;
	/** For kind 'choices': the most options to pick. */
	max_choices?: number | null;
	/** The most characters the value may hold, when known, counted in UTF-16 code units (an emoji counts as 2). Enforced: a longer value gets 422. A form can show a field allowed more than about 100 characters as a box that wraps. */
	max_length?: number | null;
};

export type HailFlowEdgeIn = {
	/** The step this arrow leaves. */
	from_key?: string | null;
	/** The step this arrow leads to. */
	to_key?: string | null;
	/** When the call takes this arrow. `next` leaves `start`. `handover` leaves an `agent` to a `ring` the agent may hand over to. `no_answer` and `failed` leave a ring that forwards the call. */
	kind?: string | null;
};

export type HailFlowNodeOut = {
	/** Name of this step. Unique in the flow. Edges and errors refer to it. */
	key?: string | null;
	/** What the step does. `start` is where a call enters. `agent` hands the call to a voice agent. `ring` rings phones. `end` hangs up. */
	kind?: string | null;
	/** The voice agent that answers. Required on `agent` steps, not allowed on others. */
	agent_id?: string | null;
	/** How long the phones ring before the call counts as not answered. Only on `ring` steps. */
	ring_seconds?: number | null;
	/** How Hail knows a person picked up, not a voicemail box. `press_1` asks the person to press 1. Only on `ring` steps. Defaults to `press_1`. `detect` is not available yet: a save with it is refused. */
	answer_check?: string | null;
	/** Who to ring. Each is a contact id, or `member:<id>` for a workspace member. Only on `ring` steps, which need at least one. A ring that forwards the call rings one person; a ring an agent hands over to can list several, and the agent calls one of them at a time. A ring that forwards the call… */
	targets?: Array<string> | null;
	/** True on a `ring` step with no one Hail can ring: each person left the workspace, or their phone is not checked. Add or check a person. */
	needs_targets?: boolean | null;
};

export type HailFlowOut = {
	/** The steps of the flow. */
	nodes?: Array<HailFlowNodeOut> | null;
	/** The arrows between steps. */
	edges?: Array<HailFlowEdgeIn> | null;
	/** Where the console draws each step. Hail does not read it. */
	layout?: Record<string, HailJsonValue> | null;
	/** Show the caller's number on the phones that ring, not the Hail number. When the caller's number cannot be shown (a hidden caller, or the number's carrier does not pass it on), the phones show the Hail number. */
	show_caller_number?: boolean | null;
	/** Record the whole call, whatever each agent's own recording choice. The caller and each person who picks up hear a notice first. */
	recording_enabled?: boolean | null;
	/** The language of the lines the flow speaks itself, such as the answer check. */
	language?: string | null;
	/** The flow's version. Send it back with your next save. */
	version?: number | null;
};

export type HailForwardTargetListResponse = {
	/** Every forward address ever configured for this organization. */
	items?: Array<HailForwardTargetResponse> | null;
};

/** One forward address of the organization and whether it may receive forwards. Rows come from ``email_forward_targets``; see ``hailhq.core.forward_targets``. */
export type HailForwardTargetResponse = {
	/** Normalized (lower-cased) email address. */
	address?: string | null;
	/** 'verified' receives forwards. 'pending' was sent a confirm link that is not yet clicked. 'stopped' got a spam complaint and needs a new confirm link (POST /forward-targets/{address}/resend). */
	status?: string | null;
	/** Why a 'pending' address is not live. 'confirm_link': a confirm mail was sent and not yet clicked. 'account_unverified': the address is a member's login email whose account email is not verified yet; it goes live on the account verify click, no confirm mail. Null otherwise. */
	pending_reason?: string | null;
	/** When the address was verified, ISO 8601. */
	verified_at?: string | null;
	/** When the latest confirm link was sent, ISO 8601. Null once verified. */
	token_sent_at?: string | null;
	/** When forwarding was stopped, ISO 8601. */
	stopped_at?: string | null;
	/** Why forwarding was stopped, e.g. 'complaint'. */
	stopped_reason?: string | null;
};

export type HailHandoverContactOut = {
	/** The person: a contact's id, or `member:<user id>` for a team member. */
	contact_id?: string | null;
	/** Name, as the agent says it. */
	name?: string | null;
	/** Number Hail dials. Null when the contact lost its number; it is then skipped. */
	phone_e164?: string | null;
	/** When the agent hands over to this person. */
	note?: string | null;
};

export type HailHttpToolOut = {
	/** Function name the model calls. */
	name?: string | null;
	/** What the tool does. Read by the model. */
	description?: string | null;
	/** HTTPS endpoint Hail POSTs to. */
	url?: string | null;
	/** JSON Schema of the arguments. */
	parameters?: Record<string, HailJsonValue> | null;
	/** Names of the saved static headers. Values are never returned. */
	header_names?: Array<string> | null;
	/** Seconds Hail waits for the answer. */
	timeout_seconds?: number | null;
	/** Sentence said on a call while waiting, or null. */
	wait_message?: string | null;
};

export type HailIntegrationCatalogItem = {
	/** Integration id, used in the other /integrations routes. */
	id?: string | null;
	/** Name of the tool. */
	name?: string | null;
	/** Kind of tool, for example 'Help desk'. */
	category?: string | null;
	/** What your agents can do with it. */
	description?: string | null;
	/** True when this workspace is connected. */
	connected?: boolean | null;
};

export type HailIntegrationCatalogResponse = {
	/** Integrations whose name starts with the search text. */
	items?: Array<HailIntegrationCatalogItem> | null;
};

export type HailIntegrationConnectionListResponse = {
	/** The workspace's connections, newest first. */
	items?: Array<HailIntegrationConnectionResponse> | null;
};

export type HailIntegrationConnectionResponse = {
	/** Unique identifier for this connection. */
	id?: string | null;
	/** Integration id, for example 'zendesk'. */
	provider?: string | null;
	/** Name of the tool. */
	provider_name?: string | null;
	/** 'oauth': signed in with the tool. 'api_token': an API token. */
	auth_method?: string | null;
	/** The tool's account, for example the Zendesk subdomain. */
	account?: string | null;
	/** Agent tool names this integration adds. Turn them on per agent in the agent's integration_tools list. */
	tools?: Array<string> | null;
	/** When the workspace connected. */
	created_at?: string | null;
};

export type HailKnowledgeDocumentListResponse = {
	/** Documents in this page, newest first. */
	items?: Array<HailKnowledgeDocumentResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

/** One knowledge base document and how far its reading got. */
export type HailKnowledgeDocumentResponse = {
	/** The document's id. */
	id?: string | null;
	/** Display name. */
	name?: string | null;
	/** The file's MIME type. */
	content_type?: string | null;
	/** The file's size in bytes. */
	size_bytes?: number | null;
	/** `pending`: waiting to be read. `processing`: being read and indexed. `ready`: available to open, and searchable if indexed. `failed`: see `error`. */
	status?: string | null;
	/** Why the document failed, in plain words. Null otherwise. */
	error?: string | null;
	/** Searchable pieces made from the file (0 until indexed). */
	piece_count?: number | null;
	/** ISO 8601 timestamp. */
	created_at?: string | null;
	/** ISO 8601 timestamp. */
	updated_at?: string | null;
	/** Assigned tags, ordered by type, then value. A document can have several values of one type. */
	tags?: Array<HailKnowledgeDocumentTagResponse> | null;
};

export type HailKnowledgeDocumentTagResponse = {
	/** Type of tag: `brand` or `serial_id`. */
	type?: string | null;
	/** The workspace's display spelling of the tag. */
	value?: string | null;
	/** `auto`: found by Hail. `manual`: this type was set in the console or through the API. Hail never changes a type set that way. */
	source?: string | null;
};

export type HailKnowledgeSearchResponse = {
	/** The best pieces, best first. Empty when nothing matches well. */
	results?: Array<HailKnowledgeSearchResult> | null;
};

export type HailKnowledgeSearchResult = {
	/** The document the piece comes from. */
	document_id?: string | null;
	/** That document's name. */
	document_name?: string | null;
	/** The piece's text. */
	text?: string | null;
	/** The PDF page it starts on, or null. */
	page?: number | null;
	/** Where the piece starts in a CSV or Excel table (a row number), or null. */
	row?: number | null;
	/** Fused rank score; higher is better. Compare within one response only. */
	score?: number | null;
};

/** Answer of ``POST /knowledge/documents/{id}/tags/find``. */
export type HailKnowledgeTagFindResponse = {
	/** The document Hail is reading. */
	document_id?: string | null;
	/** How many parts of the file Hail reads. When it is done, the document's automatic tags are replaced: poll `GET /v1/knowledge/documents/{id}` to see them. */
	parts?: number | null;
};

export type HailNumberOptionsResponse = {
	/** ISO alpha-2 country code. */
	country_code?: string | null;
	/** False when no type needs papers for anyone. */
	needs_paperwork?: boolean | null;
	/** One row per number type. */
	types?: Array<HailTypeOptions> | null;
};

export type HailNumberPlace = {
	/** City name the carriers list numbers under. For a part of a city, such as Brooklyn, this is the city it belongs to (New York). Send it as city to POST /numbers/quotes. */
	city?: string | null;
	/** US state or Canadian province code, such as NY, or null. Send it as region to POST /numbers/quotes. */
	region?: string | null;
	/** The place in words, to show a person, such as Brooklyn, New York, NY, USA. */
	label?: string | null;
};

export type HailNumberPlacesResponse = {
	/** Up to 5 places with local numbers in stock, best match first. Empty when none has stock. */
	places?: Array<HailNumberPlace> | null;
	/** True when the place lookup or a carrier did not answer, or a place could not be checked in time: the list may be short. Try again in a moment. */
	incomplete?: boolean | null;
};

export type HailNumberQuotesResponse = {
	/** Live offers ordered by readiness, remaining verification effort, monthly price and setup price. */
	offers?: Array<HailQuoteOffer> | null;
	/** Recommended ready offer, or null if none qualifies. */
	recommended_quote_id?: string | null;
	/** True when some carriers did not answer, so the offers may not be complete. Search again later for a full comparison. */
	incomplete?: boolean | null;
	/** UTC expiry of these persisted quotes; request fresh offers afterward. */
	expires_at?: string | null;
};

export type HailNumberRegion = {
	/** ISO alpha-2 country code: US or CA. */
	country_code?: string | null;
	/** Two-letter state or province code, such as AZ. Send it as region. */
	code?: string | null;
	/** State or province name, such as Arizona. */
	name?: string | null;
};

export type HailNumberRegionsResponse = {
	/** Every state and province the number search accepts as region. */
	regions?: Array<HailNumberRegion> | null;
};

/** One record from EmailDomainResponse.dns_records, with a live DNS observation. */
export type HailObservedDnsRecord = {
	/** DNS record name/host to publish (e.g. a CNAME's subdomain). */
	name?: string | null;
	/** DNS record value to publish (e.g. a CNAME target or TXT content). */
	value?: string | null;
	/** DNS record type: 'CNAME' (DKIM), 'MX' (MAIL FROM), or 'TXT' (SPF). */
	type?: string | null;
	/** MX priority. Only present for type='MX'; null otherwise. */
	priority?: number | null;
	/** True if Hail saw this record in public DNS, false if it looked and did not. Null when the lookup for this record failed or lookup_ok is false — null means 'could not check', never 'not published'. This does not change verification_status on the domain — SES stays the authority for that. */
	observed?: boolean | null;
};

export type HailOfferVerification = {
	/** Hail verification id. Read it with GET /v1/verifications/{verification_id}. */
	id?: string | null;
	/** State of that verification, such as draft, submitted or approved. */
	state?: string | null;
	/** Who that verification is for: 'person' (you) or 'business' (your company). */
	subject_type?: string | null;
	/** Name of the person or company that verification is for, as typed in the verification form. Null when unknown. */
	subject_name?: string | null;
	/** Credit, in USD cents, set aside from your balance for this verification: setup and the first month of the offer it was started for. A purchase with this verification counts it toward the price. 0 when nothing is set aside. */
	held_cents?: number | null;
};

export type HailOptionVerification = {
	/** Hail verification id. */
	id?: string | null;
	/** Who that verification is for. A by-request option can be ready through the other subject's verification, so this can differ from the subject of the option. */
	subject_type?: string | null;
	/** Name of the person or company, when known. */
	subject_name?: string | null;
	/** State of that verification. */
	state?: string | null;
};

export type HailPaperworkItem = {
	/** Fixed paper category key, such as id_document. */
	key?: string | null;
	/** Short text to show for that category. */
	label?: string | null;
};

export type HailPhoneCheckListResponse = {
	/** The workspace's phone checks in this page, newest first. */
	items?: Array<HailPhoneCheckResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

export type HailPhoneCheckResponse = {
	/** The phone check's id. */
	id?: string | null;
	/** The checked phone in E.164. */
	phone_e164?: string | null;
	/** How the last code was sent. 'existing': the phone was a handover contact before phone checks, so it needed no code. */
	method?: string | null;
	/** 'verified': Hail may forward or hand calls to the phone. 'pending': waiting for the code. 'stopped': call flows do not ring the phone until a new code is confirmed. */
	status?: string | null;
	/** When the phone was last verified. Null until then. */
	verified_at?: string | null;
	/** The last code send. 'sent': the carrier took the text, or the call was placed. 'unconfirmed': the carrier did not answer in time, so the code may still arrive; offer a new code if none comes. Null when no code send is on record (method 'existing'). */
	last_send?: string | null;
	/** When the first code was sent. */
	created_at?: string | null;
};

export type HailPhoneNumberListResponse = {
	/** Numbers in this page. */
	items?: Array<HailPhoneNumberResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

export type HailPhoneNumberResponse = {
	/** Unique identifier for this number. */
	id?: string | null;
	/** The phone number, E.164 format. */
	e164?: string | null;
	/** ISO alpha-2 country code this number belongs to. */
	country_code?: string | null;
	/** Kind of number: 'local', 'mobile', 'toll_free', or 'national'. */
	number_type?: string | null;
	/** Channels this number supports, e.g. ['voice'], ['sms'], or both. */
	capabilities?: Array<string> | null;
	/** 'pending', 'active', 'failed', or 'released'. A connected number is 'unverified' until it passes its ownership check (POST /sip-connections/{id}/numbers/{number_id}/verify). */
	provisioning_state?: string | null;
	/** 'purchased': bought through Hail. 'connected': a number on your own phone system, connected with POST /sip-connections/{id}/numbers. Removing a connected number takes it off Hail only; it stays with your phone system and provider. */
	source?: string | null;
	/** The phone system connection of a connected number. Null for a purchased number. */
	sip_connection_id?: string | null;
	/** True if this number is owned by the organization. False for shared-pool numbers. */
	is_dedicated?: boolean | null;
	/** Agent that answers calls to this number. Null: calls ring out. */
	voice_agent_id?: string | null;
	/** Agent that answers texts to this number. Null: texts only reach your webhooks. */
	sms_agent_id?: string | null;
	/** True while the number is set up to take incoming calls: while its call flow can answer a call. */
	inbound_registered?: boolean | null;
	/** Who the verification used to buy this number is for: 'person' or 'business'. Null when no verification was used. */
	subject_type?: string | null;
	/** Hail id of the verification used to buy this number. Null when no verification was used. */
	verification_id?: string | null;
	/** Name of the person or company the verification used to buy this number is for. Null when no verification was used or the name is unknown. */
	subject_name?: string | null;
};

/** One saved provider row. Write-only key: ``key_last4`` and ``key_set_at`` are the only key-derived fields that leave the API. Every field is required (``key_last4``/``key_set_at`` nullable): the serializer always emits all of them, and required response fields generate plain values instead of… */
export type HailProviderConfigEntry = {
	/** Voice-pipeline layer this config applies to. */
	layer?: string | null;
	/** Provider name (e.g. 'openai', 'cartesia'). */
	provider?: string | null;
	/** Last 4 characters of the saved API key, for display. Null if no key is saved. */
	key_last4?: string | null;
	/** When the API key was last set, ISO 8601 timestamp. Null if no key is saved. */
	key_set_at?: string | null;
	/** Saved provider-specific config for this row. */
	params?: Record<string, HailJsonValue> | null;
	/** Whether Hail's default provider is used as a fallback if this one fails. */
	fallback_enabled?: boolean | null;
	/** True if this is the row currently used by calls on this layer. */
	is_active?: boolean | null;
};

export type HailProviderConfigListResponse = {
	/** Every saved provider row for the organization, across all layers. */
	providers?: Array<HailProviderConfigEntry> | null;
};

/** Outcome of a live provider-key probe. */
export type HailProviderValidateResult = {
	/** Probe outcome: 'valid', 'invalid', or 'indeterminate' (the provider could not be reached). */
	status?: string | null;
	/** Human-readable detail about the outcome. 'ok' on success, an error description otherwise. */
	message?: string | null;
};

/** One number offer as the public API shows it. It never names the carrier or carries a carrier-issued id: Hail picks the carrier. */
export type HailQuoteOffer = {
	/** Available phone number in E.164 format. Null for a by-request offer: support picks the number when it orders it. */
	e164?: string | null;
	/** ISO alpha-2 country code of the number. */
	country_code?: string | null;
	/** Local, mobile, national, or toll-free number type. */
	number_type?: string | null;
	/** Voice/SMS capabilities reported by live carrier inventory; SMS registration may still be required. */
	capabilities?: Array<string> | null;
	/** Monthly number rental in USD cents, charged from organization credits. */
	monthly_cents?: number | null;
	/** One-time setup charge in USD cents, payable with the first month. */
	setup_cents?: number | null;
	/** Currency of the quoted rental and setup amounts. */
	currency?: string | null;
	/** Whether regulatory preflight permits purchase for this organization; rechecked at purchase. */
	readiness?: string | null;
	/** Remaining verification effort derived from live requirements: none, information/address entry, document uploads, or unknown. This does not establish legal eligibility. */
	regulatory_friction?: string | null;
	/** Carrier regulatory requirement labels associated with this offer. */
	requirements?: Array<string> | null;
	/** City or area the carrier lists for this number, such as Phoenix or London; null when unknown. */
	locality?: string | null;
	/** State, province or region the carrier lists, such as AZ or England; null when unknown. */
	region?: string | null;
	/** Organization-bound quote identifier to pass to POST /numbers before expiry. */
	quote_id?: string | null;
	/** Who can verify for this number: 'person' (you), 'business' (your company), or both. Empty when no verification is needed. */
	subject_types?: Array<string> | null;
	/** The verifications you can buy this offer with, approved first, then newest first: yours of a subject type in `subject_types` that are under review, and the approved ones the carrier still accepts for this offer. Once one is approved, pass its `id` as `verification_id` to POST /numbers to buy… */
	verifications?: Array<HailOfferVerification> | null;
	/** Deprecated: read `verifications`. The verification a purchase without verification_id would use: the one approved verification in `verifications`, else the newest one there; null when there is none. */
	verification?: HailOfferVerification | null;
	/** True when support orders this number by hand: it cannot be bought with POST /numbers. Ask support for it. Its quote_id still works for verification. */
	by_request?: boolean | null;
	/** The papers the chosen `subject_type` must give for this offer, from the catalog. Null when the request had no `subject_type`. An empty list means no papers are needed. */
	paperwork?: Array<HailPaperworkItem> | null;
};

export type HailSenderIdResponse = {
	/** The organization's configured alphanumeric sender id. Null if none is set. */
	custom_sender_id?: string | null;
	/** The platform's alphanumeric sender id, used on eligible corridors when custom_sender_id is null. */
	effective_default?: string | null;
};

export type HailSipConnectionListResponse = {
	/** Connections in this page, newest first. */
	items?: Array<HailSipConnectionResponse> | null;
	/** Pass as cursor for the next page. Null at the end. */
	next_cursor?: string | null;
};

export type HailSipConnectionResponse = {
	/** Unique identifier for this connection. */
	id?: string | null;
	/** Name of the connection. */
	label?: string | null;
	/** Optional country of the phone system, tried first to read callers (see create). Null for most connections. */
	default_region?: string | null;
	/** SIP server your phone system sends calls to (the trunk's host). When sip_host_masked is true it shows only its first characters, followed by '•' characters that are not part of the host. */
	sip_host?: string | null;
	/** True: sip_host shows only its first characters. Support sends you the full address. */
	sip_host_masked?: boolean | null;
	/** Username your phone system sends to Hail. */
	username?: string | null;
	/** Last 4 characters of the password. Read the full one with GET /sip-connections/{id}/password. */
	password_last4?: string | null;
	/** Where Hail dials your phone system. Null: Hail only answers calls. */
	pbx_host?: string | null;
	/** SIP port of your phone system. */
	pbx_port?: number | null;
	/** 'auto', 'udp', 'tcp' or 'tls'. */
	pbx_transport?: string | null;
	/** Username Hail sends to your phone system. Null: none. */
	pbx_username?: string | null;
	/** True when Hail has a password to send to your phone system. */
	pbx_password_set?: boolean | null;
	/** When the connection was created. */
	created_at?: string | null;
};

export type HailSmsListResponse = {
	/** Messages in this page, newest first. */
	items?: Array<HailSmsResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

export type HailSmsResponse = {
	/** Unique identifier for this message. */
	id?: string | null;
	/** Organization that sent or received this message. */
	organization_id?: string | null;
	/** Sender phone number, E.164 format. */
	from_e164?: string | null;
	/** Recipient phone number, E.164 format. */
	to_e164?: string | null;
	/** 'outbound' for messages Hail sent, 'inbound' for messages received. */
	direction?: string | null;
	/** The agent this text belongs to: the number's text agent on inbound texts, the agent that wrote it on outbound texts. Null when no agent is involved. */
	agent_id?: string | null;
	/** Delivery status: 'queued', 'sent', 'delivered', 'failed', 'undelivered', or 'received' (inbound messages). */
	status?: string | null;
	/** Message text. */
	body?: string | null;
	/** The carrier/provider's identifier for this message, if assigned. */
	provider_message_sid?: string | null;
	/** Number of carrier SMS segments the body was split into. */
	segment_count?: number | null;
	/** Carrier error code if delivery failed. Null on success or while pending. */
	error_code?: string | null;
	/** When the send was requested, ISO 8601 timestamp. */
	requested_at?: string | null;
	/** When the message was handed to the carrier, ISO 8601 timestamp. Null until sent. */
	sent_at?: string | null;
};

export type HailSmsTrialResponse = {
	/** True when this Hail deployment has a trial number set up. */
	configured?: boolean | null;
	/** True when trial texts can be sent now. False while the trial number waits for carrier approval. */
	available?: boolean | null;
	/** The workspace's trial phone: 'none' (no phone yet), 'pending' (code sent, not confirmed) or 'verified' (receives trial texts). */
	status?: string | null;
	/** The trial phone in E.164. Null when status is 'none'. */
	phone?: string | null;
	/** A new phone in E.164 that got a code and is not confirmed yet. Until it is, the verified phone keeps getting trial texts. Null when no new phone waits. */
	pending_phone?: string | null;
	/** When the open code expires, for pending_phone when set, else for phone. Null when no code is open. */
	code_expires_at?: string | null;
	/** Trial texts this workspace has sent. */
	texts_used?: number | null;
	/** All the trial texts the workspace gets. */
	texts_limit?: number | null;
	/** Trial texts this workspace can still send. */
	texts_left?: number | null;
};

/** The best way for one subject (person or business) to get one type. */
export type HailSubjectOption = {
	/** False when no option lets this subject have this number type. The other fields then describe the other subject's best option. */
	allowed?: boolean | null;
	/** Why allowed is false, else null. */
	reason?: string | null;
	/** 'buy' in the console, or 'by_request' (support orders it). */
	how?: string | null;
	/** Catalog monthly price in USD cents. */
	monthly_cents?: number | null;
	/** Catalog one-time setup price in USD cents. */
	setup_cents?: number | null;
	/** What this option can do. */
	capabilities?: Array<string> | null;
	/** Paper categories this subject needs. Empty when none, or when unknown. */
	paperwork?: Array<HailPaperworkItem> | null;
	/** False when the list is not known yet. The list is then empty. */
	paperwork_known?: boolean | null;
	/** ready: no papers needed, or a verification covers it. in_review: a verification is under review. needs_check: papers are needed. */
	status?: string | null;
	/** The verification behind ready or in_review, else null. */
	verification?: HailOptionVerification | null;
	/** How many other options this subject has for this type. */
	more_options?: number | null;
};

export type HailSuppressionListResponse = {
	/** Suppressed recipients in this page. */
	items?: Array<HailSuppressionResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

export type HailSuppressionResponse = {
	/** Unique identifier for this suppression entry. */
	id?: string | null;
	/** The suppressed recipient — E.164 phone number for voice/sms, lowercased email address for email. */
	recipient?: string | null;
	/** Channel this entry blocks sends on: 'voice', 'email', 'sms', or 'all' (every channel). */
	channel?: string | null;
	/** Why the recipient was suppressed (e.g. an unsubscribe or a bounce). */
	reason?: string | null;
	/** How this entry was created: 'unsubscribe_link' (email unsubscribe link), 'stop_keyword' (recipient replied STOP by SMS) or 'trial_stop_keyword' (your trial phone replied STOP to Hail's trial number). 'manual' (operator action) and 'bounce' (bounce handler) are reserved; nothing writes them yet. */
	source?: string | null;
	/** When this entry was created, ISO 8601 timestamp. */
	created_at?: string | null;
};

export type HailTypeOptions = {
	/** local, mobile, national or toll_free. */
	number_type?: string | null;
	/** The best option for each subject. */
	for?: Record<string, HailSubjectOption> | null;
};

/** What the carrier needs for one (country, number type, subject type), as the public API shows it: without the carrier's name. */
export type HailVerificationRequirements = {
	/** ISO alpha-2 country code. */
	country_code?: string | null;
	/** 'local', 'mobile', 'toll_free', or 'national'. */
	number_type?: string | null;
	/** 'person' or 'business'. */
	subject_type?: string | null;
	/** False when the carrier needs no verification for this combination. */
	required?: boolean | null;
	/** Values to collect about the person or business. */
	fields?: Array<HailFieldSpec> | null;
	/** Documents to collect. Skip slots with `needs_input` false. */
	documents?: Array<HailDocumentSlot> | null;
	/** True when an address must be collected. */
	address_required?: boolean | null;
	/** Subject types the carrier accepts here, so you can offer the choice. */
	subject_types?: Array<string> | null;
};

/** A carrier verification: its state and the name of the person or company it is for. No other personal data. */
export type HailVerificationResponse = {
	/** Unique identifier for this verification. */
	id?: string | null;
	/** The owned number covered by toll-free SMS verification. Null for organization-wide registrations. */
	number_id?: string | null;
	/** ISO alpha-2 country code. */
	country_code?: string | null;
	/** Kind of number: 'local', 'mobile', 'toll_free', or 'national'. */
	number_type?: string | null;
	/** 'person' or 'business'. */
	subject_type?: string | null;
	/** Name of the person or company this verification is for, taken from the form (for example the business name, or the first and last name). Null when unknown. */
	subject_name?: string | null;
	/** 'number': permission to buy a number in this country. 'sms': US local texting registration or per-number US/Canada toll-free texting verification. */
	purpose?: string | null;
	/** 'awaiting_review', 'submitting', 'submitted', 'approved', 'rejected', or 'cancelled'. */
	state?: string | null;
	/** Why it was rejected. Null unless rejected. */
	rejection_reason?: string | null;
	/** When the verification was created. */
	created_at?: string | null;
	/** When it last changed. */
	updated_at?: string | null;
	/** When it was submitted to the carrier. */
	submitted_at?: string | null;
	/** When the carrier approved it. */
	approved_at?: string | null;
	/** For a person's US texting registration: 'code' when you must enter the code the carrier texted (POST /verifications/{id}/confirm), 'reply' when you must answer the carrier's text, null when nothing is pending. */
	confirmation?: string | null;
	/** For a US texting registration that is not yet approved or rejected: 'confirm_identity' while the person must confirm (see `confirmation`), 'filing' while Hail files the details with the carriers, 'carrier_review' once the carriers are reviewing them (1 to 7 business days), or runtime_setup when… */
	step?: string | null;
	/** The carrier accepted the SMS campaign; this alone does not mean a number is ready to send. */
	campaign_accepted?: boolean | null;
	/** True when required runtime configuration was verified, false while setup retries, null when not independently tracked. */
	runtime_ready?: boolean | null;
	/** True when `DELETE /v1/verifications/{id}` accepts this verification now. */
	cancellable?: boolean | null;
	/** For a number registration: when Hail deletes the answers and files it keeps so the filing can be fixed and sent again (30 days after submit). They go sooner when it is approved or cancelled, or the account closes. Null when nothing is kept. */
	kept_until?: string | null;
	/** True when `POST /v1/verifications/{id}/resubmit` accepts this verification now: a rejected number registration whose answers are still kept (`kept_until`). */
	resubmittable?: boolean | null;
	/** True on a person's newest US texting registration when it is cancelled, or rejected and not yet dismissed, and the person stays confirmed: the next filing with the same first name, last name, email and mobile needs no code and has no submission fee. Dismiss a rejected registration first. Ignore… */
	identity_confirmed?: boolean | null;
	/** True when a US texting registration waits for credit: its next step, filing the campaign, has a carrier fee your balance does not cover. Nothing is filed until it does. Add credit; Hail goes on at its next check. */
	waiting_for_credit?: boolean | null;
	/** The credit this registration still needs before Hail files its campaign, in US cents; null when `waiting_for_credit` is false. Per registration, not a running total: the first waiting registration shows the carrier's campaign fee less the credit left after the registrations already covered (more… */
	credit_needed_cents?: number | null;
};

export type HailWebhookDeliveryListResponse = {
	/** Delivery attempts in this page. */
	items?: Array<HailWebhookDeliveryResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

export type HailWebhookDeliveryResponse = {
	/** Unique identifier for this delivery attempt. */
	id?: string | null;
	/** Subscription this delivery belongs to. */
	subscription_id?: string | null;
	/** Email domain the triggering event relates to, if any. Informational only (surfaced as the X-Hail-Email-Domain header) — not a routing target. */
	email_domain_id?: string | null;
	/** The event type being delivered (e.g. 'call.completed'). */
	event_type?: string | null;
	/** Identifier of the underlying event that triggered this delivery. */
	event_id?: string | null;
	/** Number of delivery attempts made so far for this event, starting at 0. */
	attempt?: number | null;
	/** 'pending' (queued/retrying), 'succeeded', 'failed' (will retry), or 'dead' (retries exhausted). */
	status?: string | null;
	/** HTTP status code returned by the target URL on the last attempt. Null before any attempt. */
	response_status?: number | null;
	/** Response body returned by the target URL on the last attempt, if any. Null before any attempt. */
	response_body?: string | null;
	/** When the next delivery attempt is scheduled, ISO 8601 timestamp. */
	next_attempt_at?: string | null;
	/** When this delivery succeeded, ISO 8601 timestamp. Null until it does. */
	succeeded_at?: string | null;
	/** When this delivery was queued, ISO 8601 timestamp. */
	created_at?: string | null;
};

export type HailWebhookEventCatalogResponse = {
	/** Supported webhook events. */
	items?: Array<HailWebhookEventDefinition> | null;
};

export type HailWebhookEventDefinition = {
	/** Event identifier used in subscriptions. */
	type?: HailWebhookEventType | null;
	/** Short display label for this event. */
	label?: string | null;
	/** Display group, such as Email, Calls, or SMS. */
	channel?: string | null;
};

export type HailWebhookEventType = string;

export type HailWebhookSubscriptionListResponse = {
	/** Subscriptions in this page. */
	items?: Array<HailWebhookSubscriptionResponse> | null;
	/** Opaque cursor for the next page. Null when there are no more results. */
	next_cursor?: string | null;
};

/** Subscription as returned by the API. ``secret`` is populated **only** by create + rotate-secret responses; later GETs return ``None`` so the plaintext never round-trips. */
export type HailWebhookSubscriptionResponse = {
	/** Unique identifier for this subscription. */
	id?: string | null;
	/** Whether an Authorization header is saved. Its value is never returned. */
	has_authorization?: boolean | null;
	/** Organization that owns this subscription. */
	organization_id?: string | null;
	/** HTTPS URL event payloads are POSTed to. */
	target_url?: string | null;
	/** Event types this subscription receives. */
	event_types?: Array<string> | null;
	/** 'active' (delivering) or 'disabled' (paused). */
	status?: string | null;
	/** Consecutive failed delivery attempts since the last success. Resets to 0 on success. */
	consecutive_failures?: number | null;
	/** When a delivery last succeeded, ISO 8601 timestamp. Null if never. */
	last_success_at?: string | null;
	/** When a delivery last failed, ISO 8601 timestamp. Null if never. */
	last_failure_at?: string | null;
	/** When this subscription was created, ISO 8601 timestamp. */
	created_at?: string | null;
	/** When this subscription was last modified, ISO 8601 timestamp. */
	updated_at?: string | null;
	/** Plaintext signing secret for verifying delivery payloads. Only present in the create and rotate-secret responses; every later read returns null. */
	secret?: string | null;
};

/** Result of one test POST. Nothing is stored or retried. */
export type HailWebhookTestResponse = {
	/** True when the receiver answered with a 2xx status. */
	ok?: boolean | null;
	/** HTTP status the receiver answered with. Null when no answer came. */
	status_code?: number | null;
	/** Time from sending to the answer or error. */
	duration_ms?: number | null;
	/** Start of the receiver's answer (at most 4096 characters), with the Authorization header removed. */
	response_body?: string | null;
	/** Why no answer came (timeout, connection refused). */
	error?: string | null;
	/** Whether the test carried an X-Hail-Signature header. */
	signed?: boolean | null;
};

/** Who the caller is — the answer ``GET /whoami`` gives. ``user_id``/``email``/``name`` are ``None`` for shared-key (``HAIL_API_KEY``) callers: that key carries no human identity. An agent that wants to put the operator's address in ``Reply-To`` reads ``email`` and skips the header when it is ``None``. */
export type HailWhoamiResponse = {
	/** How the caller authenticated: 'apikey' (org API key), 'jwt' (logged-in user session), or 'shared' (the shared HAIL_API_KEY, which carries no human identity). */
	auth_kind?: string | null;
	/** Organization the caller belongs to. */
	organization_id?: string | null;
	/** The authenticated user's id. Null for 'shared' callers. */
	user_id?: string | null;
	/** The authenticated user's email. Null for 'shared' callers. */
	email?: string | null;
	/** The authenticated user's display name. Null for 'shared' callers. */
	name?: string | null;
	/** True for a Hail staff console session acting on this organization. */
	superadmin?: boolean | null;
};

export type HailOperationInputs = {
	'account.get': Record<string, never>;
	'agents.create': {
		/** Display name, unique per organization. */
		name: string;
		/** Task instructions, sent as the agent's leading system message. */
		system_prompt: string;
		/** Opening line spoken after the AI line. It is said as written, except that a hello the AI line already said is usually left out (not on your own model). On inbound calls with the default AI line, that line goes after its first sentence. Omitted, empty or only spaces: the agent waits for the other… */
		first_message?: string | null;
		/** Null inherits the workspace recording choice; true or false sets recording for this agent's calls, whatever the workspace setting. */
		recording_enabled?: boolean | null;
		/** Speak the AI line first on every call. Enabled by default. Disable only if you have verified the disclosure is not required (47 CFR 64.1200(b)(1) and several AI bot-disclosure laws). Hail does not verify this for you. */
		ai_disclosure?: boolean;
		/** The AI line this agent speaks. '{org}' is replaced by the organization's name. Omitted, empty or only spaces: the workspace line, else Hail's built-in line for the call's direction. */
		ai_disclosure_line?: string | null;
		/** TTS voice and spoken language, same shape as on POST /calls. */
		voice_config?: HailVoiceConfigInput;
		/** Agent tools to allow. Omitted: every tool the organization's channels support. Empty list: only the tools every call keeps (end_call, extend_call, send_dtmf and wait_for_other_party, plus Hail's settings guide when a workspace member is on the line, and search_knowledge when the agent answers… */
		tools?: Array<string> | null;
		/** Soft cap per call in seconds (60..3600). Omitted: the workspace limit. The agent can add time with the extend_call tool when a task needs it. */
		max_duration_seconds?: number | null;
		/** Call limit in seconds (60..3600) once a handover contact answers, counted from the answer. Omitted: 1800 (30 minutes). */
		handover_max_duration_seconds?: number | null;
		/** Answer calls on numbers that route calls to this agent. */
		voice_enabled?: boolean;
		/** Answer texts on numbers that route texts to this agent. */
		sms_enabled?: boolean;
		/** Answer email on addresses that route email to this agent. */
		email_enabled?: boolean;
		/** Answer from the workspace's knowledge base (POST /v1/knowledge/documents) on calls, texts and email. Needs the knowledge base turned on for the workspace (403 otherwise). */
		knowledge?: boolean;
		/** Tools of the workspace's connected tools to turn on, for example zendesk_find_tickets, zendesk_create_ticket, zendesk_update_ticket. Separate from `tools`, which lists built-in tools only. Each needs the integration connected (GET /v1/integrations/connections); until then the agent answers… */
		integration_tools?: Array<string>;
		/** 'paused' agents do not answer; calls to their numbers fail with end_reason 'no_agent'. */
		status?: 'live' | 'paused';
		/** People the agent may hand a live call to, in order. The agent never sees their numbers. */
		handover_contacts?: Array<HailHandoverContactInInput>;
		/** Your APIs the agent may call during calls, texts and email (up to 10). Each request is signed with the agent's http_tool_secret; see docs/public/agents.md. */
		http_tools?: Array<HailHttpToolInInput>;
	};
	'agents.delete': {
		agent_id: string;
	};
	'agents.get': {
		agent_id: string;
	};
	'agents.list': Record<string, never>;
	'agents.update': {
		agent_id: string;
		/** New display name. */
		name?: string | null;
		/** New task instructions. */
		system_prompt?: string | null;
		/** New opening line; null, empty or only spaces makes the agent wait for the other side. A hello the AI line already said is usually left out (not on your own model). */
		first_message?: string | null;
		/** Null inherits workspace recording; true or false sets it for this agent's calls. */
		recording_enabled?: boolean | null;
		/** Whether the AI line is spoken first. */
		ai_disclosure?: boolean | null;
		/** New AI line template ('{org}' = organization name); null, empty or only spaces returns to the workspace line. */
		ai_disclosure_line?: string | null;
		/** New TTS voice and language settings. */
		voice_config?: HailVoiceConfigInput | null;
		/** New allowed tools; null allows every tool. Calls always keep end_call, extend_call, send_dtmf and wait_for_other_party, plus Hail's settings guide when a workspace member is on the line, and search_knowledge when the agent answers from the knowledge base. */
		tools?: Array<string> | null;
		/** New soft cap per call; null returns to the workspace limit. The agent can add time with the extend_call tool when a task needs it. */
		max_duration_seconds?: number | null;
		/** New call limit after a handover contact answers; null returns to 1800 (30 minutes). */
		handover_max_duration_seconds?: number | null;
		/** Whether the agent answers calls. */
		voice_enabled?: boolean | null;
		/** Whether the agent answers texts. */
		sms_enabled?: boolean | null;
		/** Whether the agent answers email. */
		email_enabled?: boolean | null;
		/** Whether the agent answers from the workspace's knowledge base. Turning it on needs the knowledge base turned on for the workspace (403 otherwise). */
		knowledge?: boolean | null;
		/** Integration tools to turn on (replaces the list; [] turns them all off; null leaves it). See POST /v1/agents. */
		integration_tools?: Array<string> | null;
		/** 'live' or 'paused'. */
		status?: 'live' | 'paused' | null;
		/** New handover list; replaces the old one. [] removes all; null leaves it. */
		handover_contacts?: Array<HailHandoverContactInInput> | null;
		/** New HTTP tool list; replaces the old one. [] removes all; null leaves it. A tool sent without headers keeps the saved headers of the tool with the same name. */
		http_tools?: Array<HailHttpToolInInput> | null;
	};
	'callFlows.delete': {
		number_id: string;
	};
	'callFlows.get': {
		number_id: string;
	};
	'callFlows.replace': {
		number_id: string;
		/** The steps of the flow. */
		nodes: Array<HailFlowNodeInInput>;
		/** The arrows between steps. */
		edges: Array<HailFlowEdgeInInput>;
		/** Where the console draws each step. Hail does not read it. */
		layout?: Record<string, HailJsonValue>;
		/** Show the caller's number on the phones that ring, not the Hail number. When the caller's number cannot be shown (a hidden caller, or the number's carrier does not pass it on), the phones show the Hail number. */
		show_caller_number?: boolean;
		/** Record the whole call, whatever each agent's own recording choice. The caller and each person who picks up hear a notice first. */
		recording_enabled?: boolean;
		/** The language of the lines the flow speaks itself, such as the answer check. */
		language?:
			| 'ar'
			| 'bg'
			| 'bn'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'en'
			| 'es'
			| 'fi'
			| 'fr'
			| 'gu'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'id'
			| 'it'
			| 'ja'
			| 'kn'
			| 'ko'
			| 'mr'
			| 'ms'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sv'
			| 'ta'
			| 'te'
			| 'th'
			| 'tl'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh';
		/** The version you last read. Hail refuses the save if the flow changed since. */
		version?: number | null;
	};
	'calls.create': {
		idempotency_key?: string | null;
		/** Attestation that you have obtained the lawful consent required to contact this recipient. Hail does not verify consent itself — you are responsible for a lawful basis under TCPA/ePrivacy/PECR/CAN-SPAM/GDPR as applicable. Rejected (422) if not true. */
		recipient_consent: boolean;
		/** Where/how consent was obtained (e.g. 'signup form', 'prior customer relationship'). Required (non-empty) when message_type is 'marketing'. */
		consent_source?: string | null;
		/** When consent was obtained, if known. */
		consent_obtained_at?: string | null;
		/** 'marketing' additionally requires a non-empty consent_source. Use 'informational' for transactional/service communications. Hail refuses a call that reads like a sales or promotional message with 403 when it is marked 'informational', or when its content shows the recipient did not agree to hear… */
		message_type?: 'marketing' | 'informational';
		/** Recipient phone number, E.164 format (e.g. +14155551234). */
		to: string;
		/** Caller-id phone number, E.164 format. Must be a number owned by the organization with the voice capability. Omitted: an active org-owned number is used if one exists, else a number is claimed from the shared pool. */
		from?: string | null;
		/** Task instructions for the agent, sent as its leading system message. At least one of system_prompt or llm is required; both together is also valid. */
		system_prompt?: string | null;
		/** BYO LLM endpoint the call runs on instead of Hail's default model. At least one of system_prompt or llm is required; both together is also valid. */
		llm?: HailLLMConfigInput | null;
		/** Opening line the agent speaks first, after the AI line. It is said as written, except that a hello the AI line already said is usually left out (not on your own model). Null, empty or only spaces: the agent waits for the callee to speak first. Omitted: the agent's greeting with agent_id, else… */
		first_message?: string | null;
		/** Best-effort audio recording for this call. True enables recording and false disables it, overriding the agent and workspace. Null inherits the agent, then the workspace. Recording failure never prevents the call. Recording is included in the call price. */
		recording_enabled?: boolean | null;
		/** Speak the AI self-disclosure line ('Hi, this is an AI assistant calling on behalf of ...') as the first thing on the call. Enabled by default. Disable only if you have verified the disclosure is not required for this call — 47 CFR 64.1200(b)(1) requires identifying the initiating business at the… */
		ai_disclosure?: boolean;
		/** TTS voice, VAD, turn-detection, and spoken-language settings for this call. */
		voice_config?: HailVoiceConfigInput;
		/** Free-form JSON object attached to the call and echoed back on reads. Not interpreted by Hail. Keys starting with 'recording_' and the keys 'failure_code', 'caller_hidden_reason' and 'help_desk_email' are reserved and rejected. */
		metadata?: Record<string, HailJsonValue>;
		/** Agent tools to allow on this call. Omitted: every tool the organization's configured channels support (new channels appear automatically). Empty list: only the tools every call keeps (end_call, extend_call, send_dtmf and wait_for_other_party, plus Hail's settings guide when a workspace member is… */
		tools?: Array<string> | null;
		/** Place the call with a saved agent (POST /agents). The agent supplies system_prompt, first_message, ai_disclosure, recording_enabled, voice_config, tools and max duration; any of those given explicitly on this request wins. voice_config merges key by key: a request that keeps the agent's language… */
		agent_id?: string | null;
	};
	'calls.downloadRecording': {
		call_id: string;
	};
	'calls.get': {
		call_id: string;
	};
	'calls.list': {
		cursor?: string | null;
		limit?: number;
		status?:
			| 'queued'
			| 'dialing'
			| 'ringing'
			| 'in_progress'
			| 'completed'
			| 'failed'
			| 'busy'
			| 'no_answer'
			| 'canceled'
			| null;
		to?: string | null;
	};
	'contacts.create': {
		/** Display name for the contact. */
		name: string;
		/** Phone number, E.164 format. At least one of phone_e164, email or extension is required. */
		phone_e164?: string | null;
		/** Email address, stored lowercased. At least one of phone_e164, email or extension is required. */
		email?: string | null;
		/** Extension on your connected phone system (1 to 6 digits, * or #), for handover on calls to a connected number. At least one of phone_e164, email or extension is required. */
		extension?: string | null;
	};
	'contacts.delete': {
		contact_id: string;
	};
	'contacts.list': {
		q?: string | null;
		cursor?: string | null;
		limit?: number;
	};
	'contacts.update': {
		contact_id: string;
		/** New display name. Omit to leave unchanged; cannot be set to null. */
		name?: string | null;
		/** New phone number, E.164 format. Omit to leave unchanged; explicit null clears it. The contact must keep at least one of phone_e164, email or extension. */
		phone_e164?: string | null;
		/** New email address, stored lowercased. Omit to leave unchanged; explicit null clears it. The contact must keep at least one of phone_e164, email or extension. */
		email?: string | null;
		/** New extension on your connected phone system (1 to 6 digits, * or #). Omit to leave unchanged; explicit null clears it. The contact must keep at least one of phone_e164, email or extension. */
		extension?: string | null;
	};
	'emailAttachments.download': {
		email_id: string;
		attachment_id: string;
	};
	'emailAttachments.upload': {
		/** The file to upload, as multipart/form-data. Size-limited; an oversize upload is rejected with 422. */
		file: FileInput;
	};
	'emailDomains.checkDns': {
		domain_id: string;
	};
	'emailDomains.checkDomain': {
		domain: string;
	};
	'emailDomains.create': {
		/** 'hail_mail' for a Hail-hosted address (domain omitted, composed from the prefix fields), or 'custom' to send from your own domain (domain required, prefix fields omitted). */
		kind: 'hail_mail' | 'custom';
		/** DNS domain to send from (e.g. 'acme.com'). Required for kind='custom'; must be omitted for kind='hail_mail'. */
		domain?: string | null;
		/** Workspace prefix of a hail_mail address: the part before the '+'. It names the workspace, and one workspace only may hold it. A taken prefix returns 409. Only valid for kind='hail_mail'. Falls back to HAIL_MAIL_DEFAULT_USER_PREFIX plus a per-organization token if omitted. */
		local_prefix_workspace?: string | null;
		/** Name prefix of a hail_mail address: the part after the '+'. An optional free name inside the workspace, such as a person or team. Without one the address is <workspace>@<base>. Only valid for kind='hail_mail'. Null or empty: no name. Omitted: the name part of HAIL_MAIL_FROM if set, else a prefix… */
		local_prefix_name?: string | null;
		/** Deprecated: use local_prefix_workspace. Same meaning. */
		local_prefix_user?: string | null;
		/** Deprecated: use local_prefix_name. Same meaning. */
		local_prefix_org?: string | null;
	};
	'emailDomains.delete': {
		domain_id: string;
	};
	'emailDomains.get': {
		domain_id: string;
	};
	'emailDomains.list': {
		cursor?: string | null;
		limit?: number;
	};
	'emailDomains.update': {
		domain_id: string;
		/** New workspace prefix: the part before the '+'. It names the workspace, and one workspace only may hold it. A taken prefix returns 409. Only valid on kind='hail_mail' rows. Omit to leave unchanged. */
		local_prefix_workspace?: string | null;
		/** New name prefix: the part after the '+'. An optional free name inside the workspace, such as a person or team. Without one the address is <workspace>@<base>. Only valid on kind='hail_mail' rows. Null or empty removes the name. Omit to leave unchanged. */
		local_prefix_name?: string | null;
		/** Deprecated: use local_prefix_workspace. Same meaning. */
		local_prefix_user?: string | null;
		/** Deprecated: use local_prefix_name. Same meaning. */
		local_prefix_org?: string | null;
		/** Whether to accept inbound mail on this domain. Forward addresses are optional. Omit to leave unchanged. */
		inbound_enabled?: boolean | null;
		/** Email addresses to forward inbound mail to (at most 10). A new address that is not a verified member's login email gets a confirm link and receives nothing until it is clicked — see GET /forward-targets. Omit to leave unchanged. */
		forward_to?: Array<string> | null;
		/** Cap on forwarded messages per hour. Omit to leave unchanged. */
		forward_rate_per_hour?: number | null;
		/** Send switch for kind='custom' rows. False stops the domain from sending at all: skipped by default sender selection and a send naming it explicitly returns 422. Only allowed on custom rows; Omit to leave unchanged. */
		sends_enabled?: boolean | null;
		/** The agent that answers mail to this address. The agent must be live; its first address turns on its email_enabled. A custom domain must be verified with inbound and sending on. Null stops agent replies. Omit to leave unchanged. */
		email_agent_id?: string | null;
		/** Who the agent answers. 'members': verified members of the organization whose mail passes DMARC, and a caller answering the email their call sent them, who gets the same tools the agent has on calls. 'anyone': every sender whose mail passes DMARC and the spam and header rules; such a sender can… */
		email_agent_scope?: 'members' | 'anyone' | null;
	};
	'emailDomains.verify': {
		domain_id: string;
	};
	'emailSuppressions.delete': {
		address: string;
	};
	'emailSuppressions.list': {
		cursor?: string | null;
		limit?: number;
	};
	'emails.downloadRaw': {
		email_id: string;
	};
	'emails.get': {
		email_id: string;
	};
	'emails.getStats': {
		from?: string | null;
		to?: string | null;
		bucket?: 'hour' | 'day';
	};
	'emails.list': {
		cursor?: string | null;
		limit?: number;
		status?:
			| 'queued'
			| 'sent'
			| 'delivered'
			| 'failed'
			| 'bounced'
			| 'complained'
			| 'received'
			| null;
		direction?: 'outbound' | 'inbound' | null;
	};
	'emails.listEvents': {
		email_id: string;
		cursor?: string | null;
		limit?: number;
	};
	'emails.send': {
		idempotency_key?: string | null;
		/** Attestation that you have obtained the lawful consent required to contact this recipient. Hail does not verify consent itself — you are responsible for a lawful basis under TCPA/ePrivacy/PECR/CAN-SPAM/GDPR as applicable. Rejected (422) if not true. */
		recipient_consent: boolean;
		/** Where/how consent was obtained (e.g. 'signup form', 'prior customer relationship'). Required (non-empty) when message_type is 'marketing'. */
		consent_source?: string | null;
		/** When consent was obtained, if known. */
		consent_obtained_at?: string | null;
		/** 'marketing' additionally requires a non-empty consent_source. Use 'informational' for transactional/service communications. */
		message_type?: 'marketing' | 'informational';
		/** Sender email address. Must be a verified identity on the organization's email domains. Omitted: the org's resolved default sending address, if one exists. */
		from?: string | null;
		/** Display name for the From: header (e.g. 'Acme Billing'). Omitted: no display name. */
		from_name?: string | null;
		/** Recipient email addresses. At least one required. */
		to: Array<string>;
		/** CC recipient email addresses. */
		cc?: Array<string> | null;
		/** BCC recipient email addresses. */
		bcc?: Array<string> | null;
		/** Reply-To email address. Omitted: replies go to the From address. */
		reply_to?: string | null;
		/** Email subject line. */
		subject: string;
		/** Plain-text body. Either body_text or body_html (or both) is required. A plain-text-only email cannot be tracked for opens or clicks; include body_html to get those events. */
		body_text?: string | null;
		/** HTML body. Either body_text or body_html (or both) is required. Prefer including body_html: open and click tracking only works for emails with an HTML body. Plain-text-only emails still get sent, delivered, and bounce events, but opens and clicks are never tracked. */
		body_html?: string | null;
		/** Free-form JSON object attached to the email and echoed back on reads. Not interpreted by Hail. The keys 'forwarded_from', 'forward_headers', 'system_kind', 'reply_to_email_id', 'inbound_email_id', 'thread_sender', 'caller_follow_up' and 'spoken_address' are reserved for Hail's own bookkeeping… */
		metadata?: Record<string, HailJsonValue>;
		/** Ids returned by POST /email-attachments to attach to this send. Omitted: no attachments. */
		attachment_ids?: Array<string> | null;
	};
	'events.list': {
		cursor?: string | null;
		limit?: number;
		id?: string | null;
		kind?: string | null;
	};
	'forwardTargets.list': Record<string, never>;
	'forwardTargets.resendConfirmation': {
		address: string;
	};
	'integrations.disconnect': {
		connection_id: string;
	};
	'integrations.listConnections': Record<string, never>;
	'integrations.search': {
		/** Name of the tool. */
		q?: string;
	};
	'knowledgeDocuments.create': {
		/** A `knowledge_document` upload (`POST /v1/uploads`, then the PUT), stored and not yet used by another document. */
		upload_id: string;
		/** Display name. Omitted: the upload's filename. */
		name?: string | null;
	};
	'knowledgeDocuments.delete': {
		document_id: string;
	};
	'knowledgeDocuments.download': {
		document_id: string;
	};
	'knowledgeDocuments.findTags': {
		document_id: string;
	};
	'knowledgeDocuments.get': {
		document_id: string;
	};
	'knowledgeDocuments.list': {
		cursor?: string | null;
		limit?: number;
		/** Only documents with this tag. Send it with `tag_value`. */
		tag_type?: 'brand' | 'serial_id' | null;
		/** The tag's value, for example `Northgate Solar` or `NX-3600`. Matches any spelling of it: a brand regardless of case, a serial ID regardless of case, spaces and separators. */
		tag_value?: string | null;
	};
	'knowledgeDocuments.search': {
		/** A question or keywords, in any supported language. */
		query: string;
		/** How many pieces to return (1 to 10). */
		limit?: number;
	};
	'knowledgeDocuments.updateTags': {
		document_id: string;
		/** Type of tag to set: `brand` (the maker) or `serial_id` (a model or product code, like `NX-3600`). */
		type: 'brand' | 'serial_id';
		/** Every value of this type the document should have. It replaces the document's values of this type. Send an empty list (or null) to clear them: the type then stays empty, and Hail does not add values of it to this document by itself. Existing values reuse the workspace's display spelling: a brand… */
		values?: Array<string> | null;
		/** One value: the same as `values` with just this value. Send null to clear this type. Kept for older clients; prefer `values`. */
		value?: string | null;
	};
	'memberPhones.delete': {
		user_id: string;
	};
	'memberPhones.set': {
		user_id: string;
		/** Phone number to save for the caller, E.164 format. */
		phone_e164: string;
	};
	'numbers.acquire': {
		idempotency_key?: string | null;
		/** Unexpired organization-bound quote from POST /numbers/quotes. Required: without it the request is a 422; get a quote first. */
		quote_id: string;
		/** Deprecated and ignored. Hail buys the quoted number from the carrier it picked. */
		provider?: string | null;
		/** ISO alpha-2 country code to acquire a number in (e.g. 'US'). Case-insensitive. */
		country_code: string;
		/** Kind of number to acquire: 'local', 'mobile', 'toll_free', or 'national'. */
		number_type?: 'local' | 'mobile' | 'toll_free' | 'national';
		/** The total the caller expects to pay now: the quoted monthly price plus the setup price, in cents. When set, the order is refused with 409 if the quoted total differs. */
		expected_total_cents?: number | null;
		/** Buy with an approved verification of this kind only: 'person' (you) or 'business' (your company). With `verification_id` it must match that verification. Ignored when the number needs no verification. */
		subject_type?: 'person' | 'business' | null;
		/** Hail id of the approved verification to buy with, from the quote's `verifications`. Needed when you have more than one approved verification for this number (422 without it); with one it is used. 422 when it is not one of your approved verifications for this number. Ignored when the number needs… */
		verification_id?: string | null;
	};
	'numbers.enableSms': {
		number_id: string;
	};
	'numbers.findPlaces': {
		/** ISO alpha-2 country code, such as US. Case-insensitive. */
		country_code: string;
		/** What the person typed, 2 to 64 characters: a city, a nickname such as NYC, or a part of a city such as Brooklyn. */
		query: string;
		/** Channels the number must support: voice, sms, or both (repeat the parameter). Default both. Send the same capabilities to POST /numbers/quotes. */
		capabilities?: Array<'voice' | 'sms'>;
	};
	'numbers.get': {
		number_id: string;
	};
	'numbers.list': {
		cursor?: string | null;
		limit?: number;
	};
	'numbers.listOptions': {
		/** ISO alpha-2 country code, such as CH. */
		country_code: string;
		/** Optional. Keep only options that do all these jobs, priced and listed for these jobs only, the same as /numbers/quotes. Without it, options are priced for every job they do, and each number type shows its best option in this order: buy now before order by hand, then ready now, then options that… */
		capabilities?: Array<'voice' | 'sms'> | null;
	};
	'numbers.listRegions': Record<string, never>;
	'numbers.quote': {
		/** ISO alpha-2 country code to search. Case-insensitive. */
		country_code: string;
		/** Restrict number type; omit to compare all supported types. */
		number_type?: 'local' | 'mobile' | 'toll_free' | 'national' | null;
		/** Required channels; every returned offer must support all requested capabilities. */
		capabilities: Array<'voice' | 'sms'>;
		/** Deprecated and ignored. Hail compares every carrier by readiness, remaining verification effort, and rental and setup costs. */
		provider?: string | null;
		/** Area code or first digits of the number, as dialed inside the country: 020 or 20 (London), 480 (Arizona). Any country; every returned offer starts with these digits. */
		area_code?: string | null;
		/** City name as the carriers list it, such as London or Phoenix. Each offer's locality and region tell same-named cities apart. For what a person typed (a nickname like NYC, a borough), GET /numbers/places first and send a place's city and region. */
		city?: string | null;
		/** Optional, with city: a US state or Canadian province code, such as AZ. GET /numbers/regions lists the codes. */
		region?: string | null;
		/** One exact number to quote again, E.164 format, such as a number from an earlier quote that has expired. It must be a number of country_code. Send the same capabilities and number_type as the first quote, and no area_code, city, contains or ends_with. The answer holds that number's offer while it… */
		e164?: string | null;
		/** 2 to 10 digits the number has anywhere after the country code, such as 777. Works with city, and in the US and Canada with a 3-digit area_code. Send contains or ends_with, not both. */
		contains?: string | null;
		/** 2 to 10 digits the number ends with, such as 2026. Works with city, and in the US and Canada with a 3-digit area_code. Send contains or ends_with, not both. */
		ends_with?: string | null;
		/** Who the number is for: 'person' (you) or 'business' (your company). Offers that do not accept that subject are left out, the rest are ranked for it, and each offer lists its `paperwork`. Omit to get every offer as before. */
		subject_type?: 'person' | 'business' | null;
	};
	'numbers.release': {
		number_id: string;
	};
	'numbers.update': {
		number_id: string;
		/** Agent that answers calls to this number. Setting it saves the call flow where this agent answers and registers the number for inbound calls; null deletes the call flow and unregisters it. Refused with 409 when the number's call flow is anything else, unless it is the value the number already… */
		voice_agent_id?: string | null;
		/** Agent that answers texts to this number. The number needs the sms capability. Null: texts only reach your webhooks. */
		sms_agent_id?: string | null;
	};
	'phoneChecks.confirm': {
		check_id: string;
		/** The 6-digit code the phone received. */
		code: string;
	};
	'phoneChecks.list': {
		cursor?: string | null;
		limit?: number;
	};
	'phoneChecks.start': {
		/** The phone to check, in E.164 (e.g. +12025550123). Hail sends a 6-digit code to it. */
		phone_e164: string;
		/** How the code arrives: 'sms' texts it, 'call' places a short call that reads it twice (for phones that cannot get texts). */
		method: 'sms' | 'call';
		/** The language the code call speaks. */
		language?:
			| 'ar'
			| 'bg'
			| 'bn'
			| 'cs'
			| 'da'
			| 'de'
			| 'el'
			| 'en'
			| 'es'
			| 'fi'
			| 'fr'
			| 'gu'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'id'
			| 'it'
			| 'ja'
			| 'kn'
			| 'ko'
			| 'mr'
			| 'ms'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pt'
			| 'ro'
			| 'ru'
			| 'sk'
			| 'sv'
			| 'ta'
			| 'te'
			| 'th'
			| 'tl'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh';
	};
	'phoneChecks.stop': {
		check_id: string;
	};
	'providers.activate': {
		layer: string;
		/** Previously saved provider to make active for this layer. */
		provider: string;
	};
	'providers.delete': {
		layer: string;
		provider: string;
	};
	'providers.list': Record<string, never>;
	'providers.upsert': {
		layer: string;
		/** Provider name to save/activate for this layer (e.g. 'openai', 'cartesia'). */
		provider: string;
		/** API key for this provider. Omit to edit params without resending the key. Write-only — never echoed back. */
		api_key?: string | null;
		/** Provider-specific config, validated against the layer's schema (LLMParams/TTSParams/STTParams). Only the keys you send are changed; other saved keys are kept. */
		params?: Record<string, HailJsonValue>;
		/** Whether to fall back to Hail's default provider on failure. Omit to leave unchanged; defaults to false on a new row. */
		fallback_enabled?: boolean | null;
	};
	'providers.validate': {
		layer: string;
		/** Key to test instead of the stored one. Not persisted. */
		api_key?: string | null;
		/** Provider to test. Omitted: the layer's currently active provider. */
		provider?: string | null;
		/** Provider-specific config to test alongside the key. */
		params?: Record<string, HailJsonValue>;
	};
	'sipConnections.addNumber': {
		connection_id: string;
		/** Your number with its country code, such as +14155550100. */
		e164: string;
	};
	'sipConnections.delete': {
		connection_id: string;
	};
	'sipConnections.get': {
		connection_id: string;
	};
	'sipConnections.list': {
		cursor?: string | null;
		limit?: number;
	};
	'sipConnections.removeNumber': {
		connection_id: string;
		number_id: string;
	};
	'sipConnections.update': {
		connection_id: string;
		/** New name. */
		label?: string | null;
		/** New host. Null removes it: Hail then only answers calls. A new host, port or transport needs pbx_password again when a pbx_username is set. */
		pbx_host?: string | null;
		/** New SIP port. */
		pbx_port?: number | null;
		/** New SIP transport. */
		pbx_transport?: 'auto' | 'udp' | 'tcp' | 'tls' | null;
		/** New username Hail sends. Null removes it and the password. */
		pbx_username?: string | null;
		/** New password Hail sends. Stored encrypted. */
		pbx_password?: string | null;
		/** New country of the phone system, tried first to read callers. Null clears it: Hail then uses the country of the number called. */
		default_region?: string | null;
	};
	'sipConnections.verifyNumber': {
		connection_id: string;
		number_id: string;
	};
	'sms.get': {
		sms_id: string;
	};
	'sms.list': {
		cursor?: string | null;
		limit?: number;
		status?:
			| 'queued'
			| 'sent'
			| 'delivered'
			| 'failed'
			| 'undelivered'
			| 'received'
			| null;
		to?: string | null;
	};
	'sms.send': {
		idempotency_key?: string | null;
		/** Attestation that you have obtained the lawful consent required to contact this recipient. Hail does not verify consent itself — you are responsible for a lawful basis under TCPA/ePrivacy/PECR/CAN-SPAM/GDPR as applicable. Rejected (422) if not true. */
		recipient_consent: boolean;
		/** Where/how consent was obtained (e.g. 'signup form', 'prior customer relationship'). Required (non-empty) when message_type is 'marketing'. */
		consent_source?: string | null;
		/** When consent was obtained, if known. */
		consent_obtained_at?: string | null;
		/** 'marketing' additionally requires a non-empty consent_source. Use 'informational' for transactional/service communications. Hail refuses a text that reads like a sales or promotional message with 403 when it is marked 'informational', or when its content shows the recipient did not agree to hear… */
		message_type?: 'marketing' | 'informational';
		/** Recipient phone number, E.164 format (e.g. +14155551234). */
		to: string;
		/** Sender phone number, E.164 format. Must be an active number owned by the organization with the SMS capability. Omitted: destinations where the sender-ID carrier delivers a dynamic alphanumeric sender ID unchanged (about 110 countries: most of Europe, Africa, the Middle East, Asia-Pacific and the… */
		from?: string | null;
		/** Message text. Long bodies are split into multiple carrier segments. */
		body: string;
		/** Free-form JSON object attached to the message and echoed back on reads. Not interpreted by Hail. The key 'sms_trial' is reserved and rejected. */
		metadata?: Record<string, HailJsonValue>;
	};
	'smsSenderIds.get': Record<string, never>;
	'smsSenderIds.update': {
		/** Alphanumeric sender id (2-11 characters, letters/digits only) to use on alphanumeric-eligible corridors instead of a phone number. Explicit null clears it, reverting to the platform default. */
		custom_sender_id?: string | null;
	};
	'smsSuppressions.delete': {
		number: string;
	};
	'smsSuppressions.list': {
		cursor?: string | null;
		limit?: number;
	};
	'smsTrials.confirmPhone': {
		/** The 6-digit code Hail texted to the trial phone. */
		code: string;
	};
	'smsTrials.get': Record<string, never>;
	'smsTrials.startPhoneCheck': {
		/** Your own US mobile in E.164 (e.g. +14155551234). Hail texts a 6-digit code to it. */
		phone: string;
		/** Must be true: the phone's owner agreed to get the code and the trial texts. */
		recipient_consent: true;
		/** Version of the consent wording the person agreed to. */
		consent_version: string;
	};
	'verifications.cancel': {
		verification_id: string;
	};
	'verifications.get': {
		verification_id: string;
	};
	'verifications.getRequirements': {
		country_code: string;
		number_type: string;
		/** Who is verifying: 'person' (you) or 'business' (your company). Required. Ask the user which one. */
		subject_type: 'person' | 'business';
		/** Deprecated and ignored. Hail picks the carrier from quote_id or number_id. */
		provider?: string | null;
		purpose?: string;
		/** Required for purpose=number: quote_id of an offer from POST /numbers/quotes that needs verification. The carrier is read from it. */
		quote_id?: string | null;
		/** For purpose=sms: id of an owned US local or US/Canadian toll-free number. Required for toll-free verification. The carrier is read from it. Needed when your US numbers are with more than one carrier. */
		number_id?: string | null;
	};
	'verifications.list': {
		purpose?: string | null;
	};
	'verifications.previewSms': {
		/** Sender route to preview: person or business. */
		subject_type: 'person' | 'business';
		/** Owned US local or US/Canadian toll-free number. Required for toll-free verification or when the carrier is ambiguous. */
		number_id?: string | null;
		/** Current registration form answers. */
		fields: Record<string, string>;
		/** Sender address required by the registration form. */
		address?: HailAddressInput | null;
	};
	'webhooks.delete': {
		sub_id: string;
	};
	'webhooks.get': {
		sub_id: string;
	};
	'webhooks.list': {
		cursor?: string | null;
		limit?: number;
	};
	'webhooks.listDeliveries': {
		sub_id: string;
		cursor?: string | null;
		limit?: number;
	};
	'webhooks.listEventTypes': Record<string, never>;
	'webhooks.redeliver': {
		sub_id: string;
		delivery_id: string;
	};
	'webhooks.test': {
		/** HTTPS URL to send the test event to. */
		target_url: string;
		/** Saved subscription to test. Its secret signs the test. Without it the test is not signed, because a new subscription has no secret yet. */
		subscription_id?: string | null;
	};
	'webhooks.update': {
		sub_id: string;
		/** New delivery URL. Omit to leave unchanged. */
		target_url?: string | null;
		/** New set of subscribed event types. Omit to leave unchanged. */
		event_types?: Array<HailWebhookEventTypeInput> | null;
		/** Set to 'disabled' to pause deliveries, or 'active' to resume. Omit to leave unchanged. */
		status?: 'active' | 'disabled' | null;
	};
};

export type HailOperationOutputs = {
	'account.get':
		| HailWhoamiResponse
		| { ok: true; status: number; body?: unknown };
	'agents.create':
		| HailAgentResponse
		| { ok: true; status: number; body?: unknown };
	'agents.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'agents.get':
		| HailAgentResponse
		| { ok: true; status: number; body?: unknown };
	'agents.list':
		| HailAgentListResponse
		| { ok: true; status: number; body?: unknown };
	'agents.update':
		| HailAgentResponse
		| { ok: true; status: number; body?: unknown };
	'callFlows.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'callFlows.get': HailFlowOut | { ok: true; status: number; body?: unknown };
	'callFlows.replace':
		| HailFlowOut
		| { ok: true; status: number; body?: unknown };
	'calls.create':
		| HailCallResponse
		| { ok: true; status: number; body?: unknown };
	'calls.downloadRecording': FileOutput;
	'calls.get': HailCallResponse | { ok: true; status: number; body?: unknown };
	'calls.list':
		| HailCallListResponse
		| { ok: true; status: number; body?: unknown };
	'contacts.create':
		| HailContactEntry
		| { ok: true; status: number; body?: unknown };
	'contacts.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'contacts.list':
		| HailContactListResponse
		| { ok: true; status: number; body?: unknown };
	'contacts.update':
		| HailContactEntry
		| { ok: true; status: number; body?: unknown };
	'emailAttachments.download': FileOutput;
	'emailAttachments.upload':
		| HailEmailAttachmentUploadResponse
		| { ok: true; status: number; body?: unknown };
	'emailDomains.checkDns':
		| HailEmailDomainDnsCheck
		| { ok: true; status: number; body?: unknown };
	'emailDomains.checkDomain':
		| HailDomainCheckResponse
		| { ok: true; status: number; body?: unknown };
	'emailDomains.create':
		| HailEmailDomainResponse
		| { ok: true; status: number; body?: unknown };
	'emailDomains.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'emailDomains.get':
		| HailEmailDomainResponse
		| { ok: true; status: number; body?: unknown };
	'emailDomains.list':
		| HailEmailDomainListResponse
		| { ok: true; status: number; body?: unknown };
	'emailDomains.update':
		| HailEmailDomainResponse
		| { ok: true; status: number; body?: unknown };
	'emailDomains.verify':
		| HailEmailDomainResponse
		| { ok: true; status: number; body?: unknown };
	'emailSuppressions.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'emailSuppressions.list':
		| HailSuppressionListResponse
		| { ok: true; status: number; body?: unknown };
	'emails.downloadRaw': FileOutput;
	'emails.get':
		| HailEmailResponse
		| { ok: true; status: number; body?: unknown };
	'emails.getStats':
		| HailEmailStatsResponse
		| { ok: true; status: number; body?: unknown };
	'emails.list':
		| HailEmailListResponse
		| { ok: true; status: number; body?: unknown };
	'emails.listEvents':
		| HailEmailEventListResponse
		| { ok: true; status: number; body?: unknown };
	'emails.send':
		| HailEmailResponse
		| { ok: true; status: number; body?: unknown };
	'events.list':
		| HailEventStreamResponse
		| { ok: true; status: number; body?: unknown };
	'forwardTargets.list':
		| HailForwardTargetListResponse
		| { ok: true; status: number; body?: unknown };
	'forwardTargets.resendConfirmation':
		| HailForwardTargetResponse
		| { ok: true; status: number; body?: unknown };
	'integrations.disconnect': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'integrations.listConnections':
		| HailIntegrationConnectionListResponse
		| { ok: true; status: number; body?: unknown };
	'integrations.search':
		| HailIntegrationCatalogResponse
		| { ok: true; status: number; body?: unknown };
	'knowledgeDocuments.create':
		| HailKnowledgeDocumentResponse
		| { ok: true; status: number; body?: unknown };
	'knowledgeDocuments.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'knowledgeDocuments.download': FileOutput;
	'knowledgeDocuments.findTags':
		| HailKnowledgeTagFindResponse
		| { ok: true; status: number; body?: unknown };
	'knowledgeDocuments.get':
		| HailKnowledgeDocumentResponse
		| { ok: true; status: number; body?: unknown };
	'knowledgeDocuments.list':
		| HailKnowledgeDocumentListResponse
		| { ok: true; status: number; body?: unknown };
	'knowledgeDocuments.search':
		| HailKnowledgeSearchResponse
		| { ok: true; status: number; body?: unknown };
	'knowledgeDocuments.updateTags':
		| HailKnowledgeDocumentResponse
		| { ok: true; status: number; body?: unknown };
	'memberPhones.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'memberPhones.set':
		| Record<string, string>
		| { ok: true; status: number; body?: unknown };
	'numbers.acquire':
		| HailPhoneNumberResponse
		| { ok: true; status: number; body?: unknown };
	'numbers.enableSms':
		| HailPhoneNumberResponse
		| { ok: true; status: number; body?: unknown };
	'numbers.findPlaces':
		| HailNumberPlacesResponse
		| { ok: true; status: number; body?: unknown };
	'numbers.get':
		| HailPhoneNumberResponse
		| { ok: true; status: number; body?: unknown };
	'numbers.list':
		| HailPhoneNumberListResponse
		| { ok: true; status: number; body?: unknown };
	'numbers.listOptions':
		| HailNumberOptionsResponse
		| { ok: true; status: number; body?: unknown };
	'numbers.listRegions':
		| HailNumberRegionsResponse
		| { ok: true; status: number; body?: unknown };
	'numbers.quote':
		| HailNumberQuotesResponse
		| { ok: true; status: number; body?: unknown };
	'numbers.release': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'numbers.update':
		| HailPhoneNumberResponse
		| { ok: true; status: number; body?: unknown };
	'phoneChecks.confirm':
		| HailPhoneCheckResponse
		| { ok: true; status: number; body?: unknown };
	'phoneChecks.list':
		| HailPhoneCheckListResponse
		| { ok: true; status: number; body?: unknown };
	'phoneChecks.start':
		| HailPhoneCheckResponse
		| { ok: true; status: number; body?: unknown };
	'phoneChecks.stop':
		| HailPhoneCheckResponse
		| { ok: true; status: number; body?: unknown };
	'providers.activate':
		| HailProviderConfigEntry
		| { ok: true; status: number; body?: unknown };
	'providers.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'providers.list':
		| HailProviderConfigListResponse
		| { ok: true; status: number; body?: unknown };
	'providers.upsert':
		| HailProviderConfigEntry
		| { ok: true; status: number; body?: unknown };
	'providers.validate':
		| HailProviderValidateResult
		| { ok: true; status: number; body?: unknown };
	'sipConnections.addNumber':
		| HailPhoneNumberResponse
		| { ok: true; status: number; body?: unknown };
	'sipConnections.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'sipConnections.get':
		| HailSipConnectionResponse
		| { ok: true; status: number; body?: unknown };
	'sipConnections.list':
		| HailSipConnectionListResponse
		| { ok: true; status: number; body?: unknown };
	'sipConnections.removeNumber': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'sipConnections.update':
		| HailSipConnectionResponse
		| { ok: true; status: number; body?: unknown };
	'sipConnections.verifyNumber':
		| HailConnectedNumberCheck
		| { ok: true; status: number; body?: unknown };
	'sms.get': HailSmsResponse | { ok: true; status: number; body?: unknown };
	'sms.list':
		| HailSmsListResponse
		| { ok: true; status: number; body?: unknown };
	'sms.send': HailSmsResponse | { ok: true; status: number; body?: unknown };
	'smsSenderIds.get':
		| HailSenderIdResponse
		| { ok: true; status: number; body?: unknown };
	'smsSenderIds.update':
		| HailSenderIdResponse
		| { ok: true; status: number; body?: unknown };
	'smsSuppressions.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'smsSuppressions.list':
		| HailSuppressionListResponse
		| { ok: true; status: number; body?: unknown };
	'smsTrials.confirmPhone':
		| HailSmsTrialResponse
		| { ok: true; status: number; body?: unknown };
	'smsTrials.get':
		| HailSmsTrialResponse
		| { ok: true; status: number; body?: unknown };
	'smsTrials.startPhoneCheck':
		| HailSmsTrialResponse
		| { ok: true; status: number; body?: unknown };
	'verifications.cancel':
		| HailVerificationResponse
		| { ok: true; status: number; body?: unknown };
	'verifications.get':
		| HailVerificationResponse
		| { ok: true; status: number; body?: unknown };
	'verifications.getRequirements':
		| HailVerificationRequirements
		| { ok: true; status: number; body?: unknown };
	'verifications.list':
		| Array<HailVerificationResponse>
		| { ok: true; status: number; body?: unknown };
	'verifications.previewSms':
		| Record<string, HailJsonValue>
		| { ok: true; status: number; body?: unknown };
	'webhooks.delete': {
		/** Hail accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'webhooks.get':
		| HailWebhookSubscriptionResponse
		| { ok: true; status: number; body?: unknown };
	'webhooks.list':
		| HailWebhookSubscriptionListResponse
		| { ok: true; status: number; body?: unknown };
	'webhooks.listDeliveries':
		| HailWebhookDeliveryListResponse
		| { ok: true; status: number; body?: unknown };
	'webhooks.listEventTypes':
		| HailWebhookEventCatalogResponse
		| { ok: true; status: number; body?: unknown };
	'webhooks.redeliver':
		| HailWebhookDeliveryResponse
		| { ok: true; status: number; body?: unknown };
	'webhooks.test':
		| HailWebhookTestResponse
		| { ok: true; status: number; body?: unknown };
	'webhooks.update':
		| HailWebhookSubscriptionResponse
		| { ok: true; status: number; body?: unknown };
};
