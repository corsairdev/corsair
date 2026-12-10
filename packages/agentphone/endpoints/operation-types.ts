// Generated from AgentPhone's OpenAPI spec (https://docs.agentphone.ai/openapi.json,
// fetched 2026-11-29); agentphone-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type AgentPhoneJsonValue =
	| null
	| boolean
	| number
	| string
	| AgentPhoneJsonValue[]
	| { [key: string]: AgentPhoneJsonValue | undefined };

export const AGENTPHONE_OPERATION_IDS = [
	'agentWebhooks.delete',
	'agentWebhooks.get',
	'agentWebhooks.listDeliveries',
	'agentWebhooks.test',
	'agentWebhooks.upsert',
	'agents.attachNumber',
	'agents.create',
	'agents.delete',
	'agents.detachNumber',
	'agents.get',
	'agents.list',
	'agents.listCalls',
	'agents.listConversations',
	'agents.listVoices',
	'agents.update',
	'callerName.get',
	'callerName.upsert',
	'calls.createOutbound',
	'calls.createWeb',
	'calls.end',
	'calls.get',
	'calls.getRecording',
	'calls.getTranscript',
	'calls.list',
	'calls.listForNumber',
	'calls.pushTranscript',
	'calls.streamTranscript',
	'contactCards.delete',
	'contactCards.get',
	'contactCards.upsert',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.getCapabilities',
	'contacts.list',
	'contacts.update',
	'conversations.get',
	'conversations.list',
	'conversations.listMessages',
	'conversations.removeBackground',
	'conversations.sendTypingIndicator',
	'conversations.setBackground',
	'conversations.update',
	'feedback.submit',
	'location.get',
	'location.refresh',
	'messages.send',
	'messages.sendReaction',
	'numbers.create',
	'numbers.get',
	'numbers.list',
	'numbers.listAvailable',
	'numbers.listMessages',
	'numbers.lookup',
	'numbers.release',
	'numbers.update',
	'numbers.updateInboundCalls',
	'numbers.updateVoiceRouting',
	'registration.getDetails',
	'registration.getStatus',
	'registration.register',
	'registration.update',
	'sipTrunks.create',
	'sipTrunks.delete',
	'sipTrunks.get',
	'sipTrunks.list',
	'sipTrunks.update',
	'subAccounts.create',
	'subAccounts.delete',
	'subAccounts.list',
	'subAccounts.update',
	'usage.get',
	'usage.getByAgent',
	'usage.getByNumber',
	'usage.getDaily',
	'usage.getMonthly',
	'verification.check',
	'verification.send',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.getAllTimeStats',
	'webhooks.getDeliveryStats',
	'webhooks.listDeliveries',
	'webhooks.test',
	'webhooks.upsert',
	'whatsapp.connect',
	'whatsapp.connectNumber',
	'whatsapp.createTemplate',
	'whatsapp.deleteTemplate',
	'whatsapp.disconnect',
	'whatsapp.getStatus',
	'whatsapp.listAvailableNumbers',
	'whatsapp.listTemplates',
] as const;

export type AgentPhoneOperationId = (typeof AGENTPHONE_OPERATION_IDS)[number];

export type AgentPhoneCampaignIncludeInput =
	| 'links'
	| 'phone_numbers'
	| 'age_gated'
	| 'direct_lending';

export type AgentPhoneContactTitleInput =
	| 'ceo'
	| 'cfo'
	| 'cto'
	| 'coo'
	| 'vp'
	| 'gm'
	| 'director'
	| 'other';

/** Background ambience to mask synthetic silence between turns. 'none' disables; 'office', 'coffee-shop', 'outdoor' enable a quiet bed. */
export type AgentPhoneCreateAgentRequestAmbientSoundInput =
	| 'none'
	| 'office'
	| 'coffee-shop'
	| 'outdoor';

/** Audio denoising. 'noise-cancellation' (default) handles general noise. 'noise-and-background-speech-cancellation' is more aggressive for callers in cars, cafes, or near TVs. */
export type AgentPhoneCreateAgentRequestDenoisingModeInput =
	| 'noise-cancellation'
	| 'noise-and-background-speech-cancellation';

/** BCP-47 locale that drives the agent's speech recognition and pronunciation. Defaults to 'en-US'. See the enum for the full set of supported codes. */
export type AgentPhoneCreateAgentRequestLanguageInput =
	| 'af-ZA'
	| 'ar-SA'
	| 'az-AZ'
	| 'bg-BG'
	| 'bs-BA'
	| 'ca-ES'
	| 'cs-CZ'
	| 'cy-GB'
	| 'da-DK'
	| 'de-DE'
	| 'el-GR'
	| 'en-AU'
	| 'en-GB'
	| 'en-IN'
	| 'en-NZ'
	| 'en-US'
	| 'es-419'
	| 'es-ES'
	| 'fa-IR'
	| 'fi-FI'
	| 'fil-PH'
	| 'fr-CA'
	| 'fr-FR'
	| 'gl-ES'
	| 'he-IL'
	| 'hi-IN'
	| 'hr-HR'
	| 'hu-HU'
	| 'hy-AM'
	| 'id-ID'
	| 'is-IS'
	| 'it-IT'
	| 'ja-JP'
	| 'kk-KZ'
	| 'kn-IN'
	| 'ko-KR'
	| 'lt-LT'
	| 'lv-LV'
	| 'mk-MK'
	| 'mr-IN'
	| 'ms-MY'
	| 'ne-NP'
	| 'nl-BE'
	| 'nl-NL'
	| 'no-NO'
	| 'pl-PL'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro-RO'
	| 'ru-RU'
	| 'sk-SK'
	| 'sl-SI'
	| 'sr-RS'
	| 'sv-SE'
	| 'sw-KE'
	| 'ta-IN'
	| 'th-TH'
	| 'tr-TR'
	| 'uk-UA'
	| 'ur-IN'
	| 'vi-VN'
	| 'yue-CN'
	| 'zh-CN';

export type AgentPhoneCreateAgentRequestModelTierInput =
	| 'turbo'
	| 'balanced'
	| 'max'
	| 'realtime'
	| 'live';

/** Speech-to-text mode. 'fast' optimizes for latency, 'accurate' optimizes for transcription accuracy (~200ms additional latency). */
export type AgentPhoneCreateAgentRequestSttModeInput = 'fast' | 'accurate';

export type AgentPhoneCreateAgentRequestVoiceModeInput = 'webhook' | 'hosted';

export type AgentPhoneCreateNumberRequestImessageTypeInput =
	| 'inbound'
	| 'outbound';

export type AgentPhoneCreateNumberRequestTypeInput = 'sms' | 'imessage';

/** Optional model tier override for this call's built-in conversation. Only applies when ``systemPrompt`` is provided; defaults to the agent's configured modelTier. */
export type AgentPhoneCreateOutboundCallRequestModelTierInput =
	| 'turbo'
	| 'balanced'
	| 'max'
	| 'realtime'
	| 'live';

/** Optional metadata to attach to the call */
export type AgentPhoneCreateWebCallRequestMetadataInput = Record<
	string,
	AgentPhoneJsonValue
>;

export type AgentPhoneCustomToolParamInput = {
	/** Function name the agent calls. Letters, numbers, underscores, hyphens; max 64 chars. Must be unique and not a reserved built-in name. */
	name: string;
	/** What the tool does and when to use it. The agent relies on this to decide when to call it. */
	description: string;
	/** HTTPS endpoint the voice provider calls when the agent invokes this tool. */
	url: string;
	/** HTTP method. Defaults to POST. */
	method?: AgentPhoneCustomToolParamMethodInput;
	/** Optional HTTP headers sent with the request (e.g. an Authorization token for your endpoint). */
	headers?: Record<string, string> | null;
	/** JSON Schema object describing the arguments the agent fills in. Omit for a no-argument tool. */
	parameters?: AgentPhoneCustomToolParamParametersInput | null;
	/** How long to wait for your endpoint before giving up. Range 1000-120000 ms. */
	timeoutMs?: number | null;
	/** When true, the agent speaks executionMessage while the tool runs. */
	speakDuringExecution?: boolean | null;
	/** What the agent says while the tool runs (used when speakDuringExecution is true). */
	executionMessage?: string | null;
};

/** HTTP method. Defaults to POST. */
export type AgentPhoneCustomToolParamMethodInput = 'GET' | 'POST';

/** JSON Schema object describing the arguments the agent fills in. Omit for a no-argument tool. */
export type AgentPhoneCustomToolParamParametersInput = Record<
	string,
	AgentPhoneJsonValue
>;

export type AgentPhoneOrganizationTypeInput =
	| 'sole_proprietor'
	| 'private_corporation'
	| 'public_corporation'
	| 'llc'
	| 'partnership'
	| 'non_profit'
	| 'co_op'
	| 'government';

/** `sole_proprietor` (\$25) for individuals without an EIN, `standard_brand` (\$25) for EIN businesses with lighter volume, or `high_volume` (\$70) for EIN businesses sending at scale with third-party brand vetting. */
export type AgentPhoneRegistrationRequestRegistrationTypeInput =
	| 'sole_proprietor'
	| 'standard_brand'
	| 'high_volume';

/** Optional transport override for numbers connected to multiple channels. Pass "whatsapp" to send via the number's WhatsApp connection instead of its default SMS/iMessage transport. WhatsApp-only numbers use WhatsApp automatically. */
export type AgentPhoneSendMessageRequestChannelInput = 'whatsapp';

/** WhatsApp only: a single tappable link button on an ordinary message. {"display_text": "Track order", "url": "https://example.com/t/123", "footer": "Tap to see live status"} — `footer` is optional. The url must be absolute and https. Unlike a URL button on a template this needs no Meta review,… */
export type AgentPhoneSendMessageRequestCtaInput = Record<
	string,
	AgentPhoneJsonValue
>;

/** WhatsApp only: a tap-to-open list menu. {"button": "View options", "options": ["Small", "Medium", "Large"]} (max 10 options, 24 chars each), or full form with sections: {"button": str, "sections": [{"title": str, "rows": [{"id": str, "title": str, "description": str}]}]}. */
export type AgentPhoneSendMessageRequestListInput = Record<
	string,
	AgentPhoneJsonValue
>;

/** Optional iMessage expressive effect. Only valid on iMessage-capable numbers. Supported values: celebration, fireworks, lasers, love, confetti, balloons, spotlight, echo, invisible, gentle, loud, slam. */
export type AgentPhoneSendMessageRequestSendStyleInput =
	| 'celebration'
	| 'fireworks'
	| 'lasers'
	| 'love'
	| 'confetti'
	| 'balloons'
	| 'spotlight'
	| 'echo'
	| 'invisible'
	| 'gentle'
	| 'loud'
	| 'slam';

/** WhatsApp only: send a Meta-approved message template. This is the only way to reach someone outside the 24h customer service window. {"name": "order_shipped", "language": "en_US", "variables": ["1234"]} — `variables` fill the template body, and `header_variables` does the same for a text header.… */
export type AgentPhoneSendMessageRequestTemplateInput = Record<
	string,
	AgentPhoneJsonValue
>;

/** Kind of issue: `bug`, `docs_mismatch`, `friction`, `feature_gap`, `quality_degradation` or `other`. */
export type AgentPhoneSubmitFeedbackRequestCategoryInput =
	| 'bug'
	| 'docs_mismatch'
	| 'friction'
	| 'feature_gap'
	| 'quality_degradation'
	| 'other';

/** Optional overrides for the synthetic agent.message a test delivery carries. Everything is optional and defaults to the historical sample values, so a bare POST behaves exactly as before. Overrides let a handler that routes on `to` / `from` (one webhook serving many sub-accounts) exercise its… */
export type AgentPhoneTestWebhookRequestInput = {
	/** Sender number, E.164 */
	from?: string | null;
	/** Recipient number, E.164 */
	to?: string | null;
	/** Message text */
	message?: string | null;
	/** Channel to report in the payload (default sms) */
	channel?: AgentPhoneTestWebhookRequestChannelInput | null;
};

/** Channel to report in the payload (default sms) */
export type AgentPhoneTestWebhookRequestChannelInput =
	| 'sms'
	| 'imessage'
	| 'mms'
	| 'whatsapp'
	| 'rcs';

export type AgentPhoneTranscriptTurnInput = {
	role: AgentPhoneTranscriptTurnRoleInput;
	content: string;
};

export type AgentPhoneTranscriptTurnRoleInput = 'user' | 'agent';

/** Background ambience to mask synthetic silence between turns. 'none' disables; 'office', 'coffee-shop', 'outdoor' enable a quiet bed. */
export type AgentPhoneUpdateAgentRequestAmbientSoundInput =
	| 'none'
	| 'office'
	| 'coffee-shop'
	| 'outdoor';

/** Audio denoising. 'noise-cancellation' (default) handles general noise. 'noise-and-background-speech-cancellation' is more aggressive for callers in cars, cafes, or near TVs. */
export type AgentPhoneUpdateAgentRequestDenoisingModeInput =
	| 'noise-cancellation'
	| 'noise-and-background-speech-cancellation';

/** BCP-47 locale that drives the agent's speech recognition and pronunciation. See the enum for the full set of supported codes. */
export type AgentPhoneUpdateAgentRequestLanguageInput =
	| 'af-ZA'
	| 'ar-SA'
	| 'az-AZ'
	| 'bg-BG'
	| 'bs-BA'
	| 'ca-ES'
	| 'cs-CZ'
	| 'cy-GB'
	| 'da-DK'
	| 'de-DE'
	| 'el-GR'
	| 'en-AU'
	| 'en-GB'
	| 'en-IN'
	| 'en-NZ'
	| 'en-US'
	| 'es-419'
	| 'es-ES'
	| 'fa-IR'
	| 'fi-FI'
	| 'fil-PH'
	| 'fr-CA'
	| 'fr-FR'
	| 'gl-ES'
	| 'he-IL'
	| 'hi-IN'
	| 'hr-HR'
	| 'hu-HU'
	| 'hy-AM'
	| 'id-ID'
	| 'is-IS'
	| 'it-IT'
	| 'ja-JP'
	| 'kk-KZ'
	| 'kn-IN'
	| 'ko-KR'
	| 'lt-LT'
	| 'lv-LV'
	| 'mk-MK'
	| 'mr-IN'
	| 'ms-MY'
	| 'ne-NP'
	| 'nl-BE'
	| 'nl-NL'
	| 'no-NO'
	| 'pl-PL'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro-RO'
	| 'ru-RU'
	| 'sk-SK'
	| 'sl-SI'
	| 'sr-RS'
	| 'sv-SE'
	| 'sw-KE'
	| 'ta-IN'
	| 'th-TH'
	| 'tr-TR'
	| 'uk-UA'
	| 'ur-IN'
	| 'vi-VN'
	| 'yue-CN'
	| 'zh-CN';

export type AgentPhoneUpdateAgentRequestModelTierInput =
	| 'turbo'
	| 'balanced'
	| 'max'
	| 'realtime'
	| 'live';

/** Speech-to-text mode. 'fast' optimizes for latency, 'accurate' optimizes for transcription accuracy (~200ms additional latency). */
export type AgentPhoneUpdateAgentRequestSttModeInput = 'fast' | 'accurate';

export type AgentPhoneUpdateAgentRequestVoiceModeInput = 'webhook' | 'hosted';

export type AgentPhoneUpdateConversationRequestMetadataInput = Record<
	string,
	AgentPhoneJsonValue
>;

export type AgentPhoneUseCaseInput =
	| 'account_notification'
	| 'customer_care'
	| 'delivery_notification'
	| 'fraud_alert'
	| 'higher_education'
	| 'marketing'
	| 'polling_voting'
	| 'public_service_announcement'
	| 'security_alert'
	| 'two_factor_authentication';

/** Where inbound calls to this number go. */
export type AgentPhoneV1NumbersNumberIdVoiceRoutingPatchRequestBodyContentApplicationJsonSchemaMethodInput =
	| 'sip_trunk'
	| 'agent'
	| 'ignore';

/** Where inbound calls to this trunk are delivered. Can also be set later via PATCH. iMessage-number trunks accept at most one URI. */
export type AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaOriginationInput =
	{
		uris?: Array<AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaOriginationUrisItemsInput> | null;
	};

export type AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaOriginationUrisItemsInput =
	{
		/** Label for this destination. */
		name: string;
		/** Destination SIP URI, e.g. sip:host.example.com or sips:host;transport=tls. */
		sip_uri: string;
		priority?: number | null;
		weight?: number | null;
	};

/** Alias of "transfer_caller_id"; send one or the other. */
export type AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaTransferCallerIdInput =
	| 'transferee'
	| 'transferor';

/** Which transfers the trunk allows. */
export type AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaTransfersInput =
	| 'all'
	| 'sip'
	| 'none';

/** Where inbound calls to this trunk are delivered. */
export type AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaOriginationInput =
	{
		/** Empty or omitted clears the origination URIs (only allowed when no numbers are attached). */
		uris?: Array<AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaOriginationUrisItemsInput>;
	};

export type AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaOriginationUrisItemsInput =
	{
		/** Destination SIP URI, e.g. sip:host.example.com or sip:host;transport=tls. */
		sip_uri: string;
		/** Optional label. */
		name?: string;
		priority?: number | null;
		weight?: number | null;
	};

/** Alias of "transfer_caller_id"; send one or the other. */
export type AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaTransferCallerIdInput =
	| 'transferee'
	| 'transferor';

/** Which transfers the trunk allows. */
export type AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaTransfersInput =
	| 'all'
	| 'sip'
	| 'none';

export type AgentPhoneV1UsageByAgentGetParametersPeriodInput =
	| 'week'
	| 'month'
	| 'year';

export type AgentPhoneVolumeInput = 'low' | 'high';

export type AgentPhoneWhatsAppTemplateCreateRequestComponentsItemsInput =
	Record<string, AgentPhoneJsonValue>;

/** Library templates only: toggles the optional body lines a library entry offers. {"add_contact_number", "add_learn_more_link", "add_security_recommendation", "add_track_package_link", "code_expiration_minutes"}. */
export type AgentPhoneWhatsAppTemplateCreateRequestLibraryTemplateBodyInputsInput =
	Record<string, AgentPhoneJsonValue>;

export type AgentPhoneWhatsAppTemplateCreateRequestLibraryTemplateButtonInputsItemsInput =
	Record<string, AgentPhoneJsonValue>;

export type AgentPhoneAgentListResponse = {
	data?: Array<AgentPhoneAgentResponse> | null;
	total?: number | null;
};

export type AgentPhoneAgentNumberResponse = {
	id?: string | null;
	phoneNumber?: string | null;
	status?: string | null;
	type?: string | null;
};

export type AgentPhoneAgentResponse = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	voiceMode?: AgentPhoneAgentResponseVoiceMode | null;
	enableMessaging?: boolean | null;
	modelTier?: AgentPhoneAgentResponseModelTier | null;
	systemPrompt?: string | null;
	voicePrompt?: string | null;
	beginMessage?: string | null;
	voice?: string | null;
	transferNumber?: string | null;
	customTools?: Array<AgentPhoneAgentResponseCustomToolsItems> | null;
	voicemailMessage?: string | null;
	callScreeningIdentity?: string | null;
	callScreeningPurpose?: string | null;
	/** Speech-to-text mode. 'fast' optimizes for latency, 'accurate' optimizes for transcription accuracy (~200ms additional latency). */
	sttMode?: AgentPhoneAgentResponseSttMode | null;
	/** Background ambience to mask synthetic silence between turns. 'none' disables; 'office', 'coffee-shop', 'outdoor' enable a quiet bed. */
	ambientSound?: AgentPhoneAgentResponseAmbientSound | null;
	/** Audio denoising. 'noise-cancellation' (default) handles general noise. 'noise-and-background-speech-cancellation' is more aggressive for callers in cars, cafes, or near TVs. */
	denoisingMode?: AgentPhoneAgentResponseDenoisingMode | null;
	/** Hang up the call after this many milliseconds of caller silence. Range 10000 (10s) to 3600000 (1 hour). Default 600000 (10 min). */
	maxSilenceMs?: number | null;
	/** Voice speed multiplier. Range 0.5 to 2.0. Default 1.0. */
	voiceSpeed?: number | null;
	/** How easily callers can interrupt the agent. Range 0.0 to 1.0. Default 0.8. */
	interruptionSensitivity?: number | null;
	/** When true, the agent interjects short filler words like 'uh-huh' or 'mhmm' during longer caller utterances. Defaults to true. */
	enableBackchannel?: boolean | null;
	/** BCP-47 locale that drives the agent's speech recognition and pronunciation. Defaults to 'en-US'. */
	language?: string | null;
	createdAt?: string | null;
	numbers?: Array<AgentPhoneAgentNumberResponse> | null;
};

/** Background ambience to mask synthetic silence between turns. 'none' disables; 'office', 'coffee-shop', 'outdoor' enable a quiet bed. */
export type AgentPhoneAgentResponseAmbientSound = string;

export type AgentPhoneAgentResponseCustomToolsItems = Record<
	string,
	AgentPhoneJsonValue
>;

/** Audio denoising. 'noise-cancellation' (default) handles general noise. 'noise-and-background-speech-cancellation' is more aggressive for callers in cars, cafes, or near TVs. */
export type AgentPhoneAgentResponseDenoisingMode = string;

export type AgentPhoneAgentResponseModelTier = string;

/** Speech-to-text mode. 'fast' optimizes for latency, 'accurate' optimizes for transcription accuracy (~200ms additional latency). */
export type AgentPhoneAgentResponseSttMode = string;

export type AgentPhoneAgentResponseVoiceMode = string;

export type AgentPhoneAgentUsageItem = {
	agentId?: string | null;
	agentName?: string | null;
	messages?: number | null;
	calls?: number | null;
	totalSeconds?: number | null;
	isOrphan?: boolean | null;
};

export type AgentPhoneAgentUsageResponse = {
	reportGeneratedAt?: string | null;
	data?: Array<AgentPhoneAgentUsageItem> | null;
	period?: string | null;
	periodStart?: string | null;
	periodEnd?: string | null;
};

export type AgentPhoneAllTimeStatsResponse = {
	total?: number | null;
	success?: number | null;
	failed?: number | null;
	successRate?: number | null;
};

export type AgentPhoneAllowedIp = {
	name?: string | null;
	cidr?: string | null;
};

export type AgentPhoneAppRoutesConversationsConversationSummaryMetadata =
	Record<string, AgentPhoneJsonValue>;

export type AgentPhoneAttachNumberResponse = {
	agentId?: string | null;
	number?: AgentPhoneAgentNumberResponse | null;
};

/** One purchasable number from GET /v1/numbers/available. Geography is best-effort: `city`, `state` and `rateCenter` are null when the inventory source doesn't return per-number detail. Only `phoneNumber` is guaranteed, and it is the field to pass back to POST /v1/numbers. */
export type AgentPhoneAvailableNumber = {
	phoneNumber?: string | null;
	city?: string | null;
	state?: string | null;
	rateCenter?: string | null;
	areaCode?: string | null;
};

export type AgentPhoneAvailableNumberListResponse = {
	data?: Array<AgentPhoneAvailableNumber> | null;
	widened?: boolean | null;
};

export type AgentPhoneCallListResponse = {
	data?: Array<AgentPhoneCallSummary> | null;
	hasMore?: boolean | null;
	total?: number | null;
};

export type AgentPhoneCallSummary = {
	id?: string | null;
	agentId?: string | null;
	phoneNumberId?: string | null;
	phoneNumber?: string | null;
	fromNumber?: string | null;
	toNumber?: string | null;
	direction?: string | null;
	status?: string | null;
	startedAt?: string | null;
	endedAt?: string | null;
	durationSeconds?: number | null;
	lastTranscriptSnippet?: string | null;
};

export type AgentPhoneCallerNameResponse = {
	supported?: boolean | null;
	name?: string | null;
	status?: AgentPhoneCallerNameResponseStatus | null;
	error?: string | null;
	updatedAt?: string | null;
	monthlyPriceCents?: number | null;
	nextBillingAt?: string | null;
};

export type AgentPhoneCallerNameResponseStatus = string;

export type AgentPhoneCampaignStatusResponse = {
	campaign_status?: string | null;
	message?: string | null;
	stage?: string | null;
	/** Set when `stage` is `action_required`: the reason and what to change. For a registration under review, resubmitting with PATCH /v1/register clears it. A registration that failed carrier review (`campaign_status` back to `none`) is resubmitted with POST /v1/register; a suspended one needs support. */
	issue?: AgentPhoneRegistrationIssue | null;
	/** Set when the registration lives on a sub-account of the calling account (the default for POST /v1/register). Pass it as the X-Sub-Account-Id header to address that sub-account directly. */
	sub_account_id?: string | null;
};

export type AgentPhoneCheckVerificationResponse = {
	/** One of `ok`, `incorrect`, `exhausted`, `expired`, or `already_verified`. */
	result?: string | null;
	/** Checks left before the verification is exhausted. 0 once it reaches a final state. */
	attempts_remaining?: number | null;
};

export type AgentPhoneContactCapabilitiesResponse = {
	phoneNumber?: string | null;
	capabilities?: AgentPhoneContactCapabilityFlags | null;
	checkedAt?: string | null;
};

export type AgentPhoneContactCapabilityFlags = {
	imessage?: boolean | null;
	sms?: boolean | null;
	rcs?: boolean | null;
};

export type AgentPhoneContactCardResponse = {
	firstName?: string | null;
	lastName?: string | null;
	displayName?: string | null;
	hasAvatar?: boolean | null;
};

export type AgentPhoneContactListResponse = {
	data?: Array<AgentPhoneContactResponse> | null;
	hasMore?: boolean | null;
	total?: number | null;
};

export type AgentPhoneContactResponse = {
	id?: string | null;
	phoneNumber?: string | null;
	name?: string | null;
	email?: string | null;
	notes?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** What the caller can do in this conversation, derived from its number's provider and compliance state. Drives the dashboard composer/reaction UI. */
export type AgentPhoneConversationCapabilities = {
	canSendMessages?: boolean | null;
	sendDisabledReason?: string | null;
	sendChannel?: string | null;
	availableChannels?: Array<string> | null;
	mediaChannels?: Array<string> | null;
	whatsappWindowExpiresAt?: string | null;
	media?: boolean | null;
	reactions?: boolean | null;
	emojiReactions?: boolean | null;
};

export type AgentPhoneConversationDetail = {
	id?: string | null;
	agentId?: string | null;
	phoneNumberId?: string | null;
	phoneNumber?: string | null;
	participant?: string | null;
	channel?: string | null;
	isGroup?: boolean | null;
	groupId?: string | null;
	groupName?: string | null;
	groupIconUrl?: string | null;
	participants?: Array<AgentPhoneGroupParticipant> | null;
	lastMessageAt?: string | null;
	messageCount?: number | null;
	metadata?: AgentPhoneConversationDetailMetadata | null;
	createdAt?: string | null;
	messages?: Array<AgentPhoneMessageInConversation> | null;
	capabilities?: AgentPhoneConversationCapabilities | null;
};

export type AgentPhoneConversationDetailMetadata = Record<
	string,
	AgentPhoneJsonValue
>;

export type AgentPhoneDailyNewContactsUsage = {
	used?: number | null;
	limit?: number | null;
};

export type AgentPhoneDailyUsagePoint = {
	date?: string | null;
	messages?: number | null;
	calls?: number | null;
	webhooks?: number | null;
};

export type AgentPhoneDailyUsageResponse = {
	reportGeneratedAt?: string | null;
	data?: Array<AgentPhoneDailyUsagePoint> | null;
	days?: number | null;
};

export type AgentPhoneDeleteAgentResponse = {
	success?: boolean | null;
	id?: string | null;
	name?: string | null;
};

/** A member of a group chat, mirrored from Conversation.participants. */
export type AgentPhoneGroupParticipant = {
	identifier?: string | null;
	name?: string | null;
};

export type AgentPhoneInboundCallsResponse = {
	success?: boolean | null;
	inboundCallsEnabled?: boolean | null;
};

export type AgentPhoneLocationRefreshResponse = {
	success?: boolean | null;
	pollAfterSeconds?: number | null;
};

export type AgentPhoneLocationResponse = {
	phoneNumber?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	status?: string | null;
	lastUpdated?: number | null;
};

export type AgentPhoneMessageInConversation = {
	id?: string | null;
	body?: string | null;
	fromNumber?: string | null;
	toNumber?: string | null;
	direction?: string | null;
	senderIdentifier?: string | null;
	channel?: string | null;
	status?: string | null;
	failureReason?: string | null;
	errorCode?: string | null;
	deliveredAt?: string | null;
	deliveredChannel?: string | null;
	readAt?: string | null;
	mediaUrl?: string | null;
	mediaUrls?: Array<string> | null;
	receivedAt?: string | null;
	content?: AgentPhoneMessageInConversationContent | null;
	reactions?: Array<AgentPhoneReactionInConversation> | null;
	replyTo?: AgentPhoneReplyToInConversation | null;
};

export type AgentPhoneMessageInConversationContent = Record<
	string,
	AgentPhoneJsonValue
>;

export type AgentPhoneMessageListResponse = {
	data?: Array<AgentPhoneMessageResponse> | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
};

export type AgentPhoneMessageResponse = {
	id?: string | null;
	from_?: string | null;
	to?: string | null;
	body?: string | null;
	direction?: string | null;
	channel?: string | null;
	status?: string | null;
	failureReason?: string | null;
	receivedAt?: string | null;
};

export type AgentPhoneMessagesListResponse = {
	data?: Array<AgentPhoneMessageInConversation> | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
};

export type AgentPhoneMonthlyUsagePoint = {
	month?: string | null;
	messages?: number | null;
	calls?: number | null;
	webhooks?: number | null;
};

export type AgentPhoneMonthlyUsageResponse = {
	reportGeneratedAt?: string | null;
	data?: Array<AgentPhoneMonthlyUsagePoint> | null;
	months?: number | null;
};

export type AgentPhoneNumberLimits = {
	used?: number | null;
	limit?: number | null;
	remaining?: number | null;
};

export type AgentPhoneNumberLookupEntry = {
	phoneNumber?: string | null;
	lineType?: string | null;
	country?: string | null;
	rcsEnabled?: boolean | null;
};

export type AgentPhoneNumberLookupResponse = {
	data?: Array<AgentPhoneNumberLookupEntry> | null;
};

export type AgentPhoneNumberUsageItem = {
	numberId?: string | null;
	phoneNumber?: string | null;
	country?: string | null;
	status?: string | null;
	agentId?: string | null;
	agentName?: string | null;
	messages?: number | null;
	calls?: number | null;
};

export type AgentPhoneNumberUsageResponse = {
	reportGeneratedAt?: string | null;
	data?: Array<AgentPhoneNumberUsageItem> | null;
};

export type AgentPhoneOriginationUri = {
	name?: string | null;
	sip_uri?: string | null;
	priority?: number | null;
	weight?: number | null;
};

export type AgentPhonePaginatedDeliveriesResponse = {
	items?: Array<AgentPhoneWebhookDeliveryResponse> | null;
	total?: number | null;
	offset?: number | null;
	limit?: number | null;
};

export type AgentPhonePhoneNumberListResponse = {
	data?: Array<AgentPhonePhoneNumberResponse> | null;
	hasMore?: boolean | null;
	total?: number | null;
};

export type AgentPhonePhoneNumberResponse = {
	id?: string | null;
	phoneNumber?: string | null;
	country?: string | null;
	status?: string | null;
	type?: string | null;
	agentId?: string | null;
	/** Outbound SMS readiness for this exact number: activating means campaign attachment is in progress; enabled means confirmed; registration_required means registration or attachment is still needed. Check the number and registration in the same account/sub-account scope. See /sms-registration. */
	outboundSms?: AgentPhonePhoneNumberResponseOutboundSms | null;
	/** Where this number's inbound calls go. Set it with PATCH /v1/numbers/{number_id}/voice-routing. */
	voiceRouting?: AgentPhonePhoneNumberResponseVoiceRouting | null;
	/** True when this number can be routed to a SIP trunk via PATCH /v1/numbers/{number_id}/voice-routing. */
	sipTrunkingEligible?: boolean | null;
	inboundCallsEnabled?: boolean | null;
	readReceiptsEnabled?: boolean | null;
	whatsappEnabled?: boolean | null;
	dailyNewContacts?: AgentPhoneDailyNewContactsUsage | null;
	externalId?: string | null;
	rcsFallbackForAlias?: string | null;
	expiresAt?: string | null;
	createdAt?: string | null;
	purchasedAt?: string | null;
	/** Scheduled renewal of this number's monthly fee, ISO 8601 UTC. Null when no renewal is scheduled or its date is not known. */
	renewsAt?: string | null;
};

/** Outbound SMS readiness for this exact number: activating means campaign attachment is in progress; enabled means confirmed; registration_required means registration or attachment is still needed. Check the number and registration in the same account/sub-account scope. See /sms-registration. */
export type AgentPhonePhoneNumberResponseOutboundSms = string;

/** Where this number's inbound calls go. Set it with PATCH /v1/numbers/{number_id}/voice-routing. */
export type AgentPhonePhoneNumberResponseVoiceRouting = {
	method?: AgentPhonePhoneNumberResponseVoiceRoutingMethod | null;
	/** Present when method is "sip_trunk". */
	sipTrunkId?: string | null;
	sipTrunkName?: string | null;
	/** iMessage numbers only: present while a routing change is converging ("pending") or stuck ("error"); absent once applied. */
	routingState?: AgentPhonePhoneNumberResponseVoiceRoutingRoutingState | null;
	/** Why the last routing change failed (with routingState "error"). */
	routingError?: string | null;
};

export type AgentPhonePhoneNumberResponseVoiceRoutingMethod = string;

/** iMessage numbers only: present while a routing change is converging ("pending") or stuck ("error"); absent once applied. */
export type AgentPhonePhoneNumberResponseVoiceRoutingRoutingState = string;

export type AgentPhoneReactionInConversation = {
	id?: string | null;
	reactionType?: string | null;
	fromNumber?: string | null;
	direction?: string | null;
	createdAt?: string | null;
};

export type AgentPhoneRegistrationBrandDetail = {
	business_name?: string | null;
	website_url?: string | null;
	industry?: string | null;
	entity_type?: string | null;
	/** The EIN / Tax ID as submitted. */
	ein?: string | null;
	email?: string | null;
	phone?: string | null;
	contact_name?: string | null;
	street_address?: string | null;
	street_address_2?: string | null;
	city?: string | null;
	state?: string | null;
	zip_code?: string | null;
	country?: string | null;
};

export type AgentPhoneRegistrationCampaignDetail = {
	use_case?: string | null;
	description?: string | null;
	message_samples?: Array<string> | null;
	consent_flow?: string | null;
	opt_in_image_url?: string | null;
	/** Content types detected in the submitted samples, e.g. 'links', 'phone_numbers'. */
	includes?: Array<string> | null;
};

export type AgentPhoneRegistrationDetailResponse = {
	campaign_status?: string | null;
	stage?: string | null;
	/** Set when `stage` is `action_required`: the reason and what to change. */
	issue?: AgentPhoneRegistrationIssue | null;
	/** Set when the registration lives on a sub-account of the calling account. */
	sub_account_id?: string | null;
	brand?: AgentPhoneRegistrationBrandDetail | null;
	campaign?: AgentPhoneRegistrationCampaignDetail | null;
};

export type AgentPhoneRegistrationIssue = {
	/** Why the registration needs attention. One of `brand_name_ein_mismatch`, `opt_in_evidence_required`, `campaign_rejected`, `campaign_suspended`, `other`. */
	code?: string | null;
	/** What to fix, in plain language. */
	message?: string | null;
	/** When the issue was raised (ISO 8601). */
	since?: string | null;
};

export type AgentPhoneRegistrationResponse = {
	ok?: boolean | null;
	message?: string | null;
	campaign_status?: string | null;
	sub_account_id?: string | null;
	fee_cents?: number | null;
};

export type AgentPhoneRegistrationUpdateResponse = {
	ok?: boolean | null;
	message?: string | null;
	campaign_status?: string | null;
	updated_fields?: Array<string> | null;
	/** Set when the update was applied to a registration on a sub-account of the calling account (the default for POST /v1/register). */
	sub_account_id?: string | null;
};

export type AgentPhoneReplyToInConversation = {
	messageId?: string | null;
	message?: string | null;
	mediaUrls?: Array<string> | null;
};

export type AgentPhoneSendMessageResponse = {
	id?: string | null;
	status?: string | null;
	channel?: string | null;
	from_number?: string | null;
	to_number?: string | null;
	conversation_id?: string | null;
	media_urls?: Array<string> | null;
	reply_to_message_id?: string | null;
	reply_parent_unresolved?: boolean | null;
};

export type AgentPhoneSendReactionResponse = {
	id?: string | null;
	reaction_type?: string | null;
	message_id?: string | null;
	channel?: string | null;
};

export type AgentPhoneSendTypingResponse = {
	conversationId?: string | null;
	channel?: string | null;
	status?: string | null;
};

export type AgentPhoneSendVerificationResponse = {
	/** Pass this to POST /v1/verify/check along with the code the user entered. */
	verification_id?: string | null;
	/** Verification status. `pending` until the code is checked. */
	status?: string | null;
};

export type AgentPhoneSetBackgroundResponse = {
	conversationId?: string | null;
	channel?: string | null;
	hasBackground?: boolean | null;
	backgroundId?: string | null;
	backgroundVersion?: number | null;
	changed?: boolean | null;
};

export type AgentPhoneSipTrunkCredential = {
	username?: string | null;
	password?: string | null;
	passwordLast4?: string | null;
	credentialListName?: string | null;
};

export type AgentPhoneSipTrunkDeleteResponse = {
	status?: string | null;
	id?: string | null;
};

export type AgentPhoneSipTrunkListResponse = {
	data?: Array<AgentPhoneSipTrunkResponse> | null;
};

export type AgentPhoneSipTrunkResponse = {
	id?: string | null;
	name?: string | null;
	provider?: string | null;
	encrypted?: boolean | null;
	transport?: string | null;
	mediaEncryption?: string | null;
	transfers?: string | null;
	transferCallerId?: string | null;
	terminationSipUri?: string | null;
	originationUris?: Array<AgentPhoneOriginationUri> | null;
	allowedIps?: Array<AgentPhoneAllowedIp> | null;
	proxyIps?: Array<string> | null;
	createdAt?: string | null;
	credentials?: Array<AgentPhoneSipTrunkCredential> | null;
};

export type AgentPhoneSubmitFeedbackResponse = {
	/** ID of the stored feedback. */
	feedback_id?: string | null;
	/** True when feedback for this `request_id` was already recorded; the original `feedback_id` is returned. */
	already_submitted?: boolean | null;
	/** Unique ID of this request, also in the `X-Request-Id` header. Include it when contacting support. */
	request_id?: string | null;
};

export type AgentPhoneUsageResponse = {
	reportGeneratedAt?: string | null;
	numbers?: AgentPhoneNumberLimits | null;
	stats?: AgentPhoneUsageStats | null;
	periodStart?: string | null;
	periodEnd?: string | null;
};

export type AgentPhoneUsageStats = {
	totalMessages?: number | null;
	messagesLast24h?: number | null;
	messagesLast7d?: number | null;
	messagesLast30d?: number | null;
	smsSegmentsLast30d?: number | null;
	totalCalls?: number | null;
	callsLast24h?: number | null;
	callsLast7d?: number | null;
	callsLast30d?: number | null;
	totalWebhookDeliveries?: number | null;
	successfulWebhookDeliveries?: number | null;
	failedWebhookDeliveries?: number | null;
};

export type AgentPhoneVoiceRoutingInfo = {
	method?: string | null;
	sipTrunkId?: string | null;
	sipTrunkName?: string | null;
	routingState?: string | null;
	routingError?: string | null;
};

export type AgentPhoneVoiceRoutingResponse = {
	success?: boolean | null;
	voiceRouting?: AgentPhoneVoiceRoutingInfo | null;
};

export type AgentPhoneWebhookDeliveryResponse = {
	id?: string | null;
	messageId?: string | null;
	eventType?: string | null;
	channel?: string | null;
	status?: string | null;
	httpStatus?: number | null;
	errorMessage?: string | null;
	responseBody?: string | null;
	attemptCount?: number | null;
	lastAttemptAt?: string | null;
	nextRetryAt?: string | null;
	createdAt?: string | null;
};

export type AgentPhoneWebhookDeliveryStatsResponse = {
	total?: number | null;
	success?: number | null;
	failed?: number | null;
	pending?: number | null;
	successRate?: number | null;
	byEventType?: Record<string, Record<string, number>> | null;
	byHour?: Array<AgentPhoneWebhookDeliveryStatsResponseByHourItems> | null;
};

export type AgentPhoneWebhookDeliveryStatsResponseByHourItems = Record<
	string,
	AgentPhoneJsonValue
>;

export type AgentPhoneWebhookResponse = {
	id?: string | null;
	url?: string | null;
	secret?: string | null;
	status?: string | null;
	contextLimit?: number | null;
	timeout?: number | null;
	createdAt?: string | null;
};

export type AgentPhoneAppRoutesAgentsConversationListResponse = {
	data?: Array<AgentPhoneAppRoutesAgentsConversationSummary> | null;
	hasMore?: boolean | null;
	total?: number | null;
};

export type AgentPhoneAppRoutesAgentsConversationSummary = {
	id?: string | null;
	agentId?: string | null;
	phoneNumberId?: string | null;
	phoneNumber?: string | null;
	participant?: string | null;
	lastMessageAt?: string | null;
	lastMessagePreview?: string | null;
	messageCount?: number | null;
	createdAt?: string | null;
};

export type AgentPhoneAppRoutesConversationsConversationListResponse = {
	data?: Array<AgentPhoneAppRoutesConversationsConversationSummary> | null;
	hasMore?: boolean | null;
	/** Total conversations for this account; may be up to a few minutes old (cached per account, default five minutes). Use hasMore for pagination. */
	total?: number | null;
};

export type AgentPhoneAppRoutesConversationsConversationSummary = {
	id?: string | null;
	agentId?: string | null;
	phoneNumberId?: string | null;
	phoneNumber?: string | null;
	participant?: string | null;
	channel?: string | null;
	isGroup?: boolean | null;
	groupId?: string | null;
	groupName?: string | null;
	groupIconUrl?: string | null;
	participants?: Array<AgentPhoneGroupParticipant> | null;
	lastMessageAt?: string | null;
	lastMessagePreview?: string | null;
	messageCount?: number | null;
	metadata?: AgentPhoneAppRoutesConversationsConversationSummaryMetadata | null;
	createdAt?: string | null;
};

export type AgentPhoneOperationInputs = {
	'agentWebhooks.delete': {
		agentId: string;
		subAccountId?: string;
	};
	'agentWebhooks.get': {
		agentId: string;
		subAccountId?: string;
	};
	'agentWebhooks.listDeliveries': {
		agentId: string;
		limit?: number;
		subAccountId?: string;
	};
	'agentWebhooks.test': {
		agentId: string;
		subAccountId?: string;
		payload?: AgentPhoneTestWebhookRequestInput | null;
	};
	'agentWebhooks.upsert': {
		agentId: string;
		subAccountId?: string;
		url: string;
		contextLimit?: number | null;
		timeout?: number | null;
	};
	'agents.attachNumber': {
		agentId: string;
		subAccountId?: string;
		numberId: string;
	};
	'agents.create': {
		subAccountId?: string;
		name: string;
		description?: string | null;
		voiceMode?: AgentPhoneCreateAgentRequestVoiceModeInput;
		/** When true, hosted-mode agents can send and read SMS/iMessage during calls. Defaults to true. */
		enableMessaging?: boolean | null;
		modelTier?: AgentPhoneCreateAgentRequestModelTierInput;
		systemPrompt?: string | null;
		/** Live only: speaking identity, public call purpose (who you represent and why you call), style, and verbal rules. The voice model only knows what is written here; it delegates everything else. Required with modelTier live. Business instructions stay in systemPrompt. Omit on PATCH to preserve;… */
		voicePrompt?: string | null;
		beginMessage?: string | null;
		voice?: string | null;
		transferNumber?: string | null;
		/** Hosted-mode only. User-defined function tools the agent can call during a call (look up a record, save call notes, etc.). Each points at your HTTPS endpoint; the voice provider invokes it and feeds the JSON response back to the agent. Ignored in webhook mode. Maximum 20 tools. */
		customTools?: Array<AgentPhoneCustomToolParamInput> | null;
		voicemailMessage?: string | null;
		callScreeningIdentity?: string | null;
		callScreeningPurpose?: string | null;
		/** Speech-to-text mode. 'fast' optimizes for latency, 'accurate' optimizes for transcription accuracy (~200ms additional latency). */
		sttMode?: AgentPhoneCreateAgentRequestSttModeInput;
		/** Background ambience to mask synthetic silence between turns. 'none' disables; 'office', 'coffee-shop', 'outdoor' enable a quiet bed. */
		ambientSound?: AgentPhoneCreateAgentRequestAmbientSoundInput;
		/** Audio denoising. 'noise-cancellation' (default) handles general noise. 'noise-and-background-speech-cancellation' is more aggressive for callers in cars, cafes, or near TVs. */
		denoisingMode?: AgentPhoneCreateAgentRequestDenoisingModeInput;
		/** Hang up the call after this many milliseconds of caller silence. Default 600000 (10 min). Raise for IVR/hold-music workflows; lower to fail fast on dead lines. Range 10000 (10s) to 3600000 (1 hour). */
		maxSilenceMs?: number | null;
		/** Voice speed multiplier. 1.0 is normal pace; lower values slow speech (0.5 is half speed), higher values speed it up (2.0 is double). Range 0.5 to 2.0. */
		voiceSpeed?: number | null;
		/** How easily callers can interrupt the agent. 0 means the agent is never interrupted, 1 means the agent stops at the first sound. Default 0.8. Range 0.0 to 1.0. */
		interruptionSensitivity?: number | null;
		/** When true, the agent interjects short filler words like 'uh-huh' or 'mhmm' during longer caller utterances. Set false to keep the agent silent while the caller is speaking. Defaults to true. */
		enableBackchannel?: boolean | null;
		/** BCP-47 locale that drives the agent's speech recognition and pronunciation. Defaults to 'en-US'. See the enum for the full set of supported codes. */
		language?: AgentPhoneCreateAgentRequestLanguageInput;
	};
	'agents.delete': {
		agentId: string;
		subAccountId?: string;
	};
	'agents.detachNumber': {
		agentId: string;
		numberId: string;
		subAccountId?: string;
	};
	'agents.get': {
		agentId: string;
		subAccountId?: string;
	};
	'agents.list': {
		limit?: number;
		offset?: number;
		subAccountId?: string;
	};
	'agents.listCalls': {
		agentId: string;
		limit?: number;
		offset?: number;
		subAccountId?: string;
	};
	'agents.listConversations': {
		agentId: string;
		limit?: number;
		offset?: number;
		subAccountId?: string;
	};
	'agents.listVoices': {
		subAccountId?: string;
	};
	'agents.update': {
		agentId: string;
		subAccountId?: string;
		name?: string | null;
		description?: string | null;
		voiceMode?: AgentPhoneUpdateAgentRequestVoiceModeInput;
		/** When true, hosted-mode agents can send and read SMS/iMessage during calls. */
		enableMessaging?: boolean | null;
		modelTier?: AgentPhoneUpdateAgentRequestModelTierInput;
		systemPrompt?: string | null;
		/** Live only: speaking identity, public call purpose (who you represent and why you call), style, and verbal rules. The voice model only knows what is written here; it delegates everything else. Required with modelTier live. Business instructions stay in systemPrompt. Omit on PATCH to preserve;… */
		voicePrompt?: string | null;
		beginMessage?: string | null;
		voice?: string | null;
		transferNumber?: string | null;
		/** Hosted-mode only. User-defined function tools the agent can call during a call. Replaces the full set on each update; send [] to clear all tools, or omit to leave unchanged. Ignored in webhook mode. Maximum 20 tools. */
		customTools?: Array<AgentPhoneCustomToolParamInput> | null;
		voicemailMessage?: string | null;
		callScreeningIdentity?: string | null;
		callScreeningPurpose?: string | null;
		/** Speech-to-text mode. 'fast' optimizes for latency, 'accurate' optimizes for transcription accuracy (~200ms additional latency). */
		sttMode?: AgentPhoneUpdateAgentRequestSttModeInput;
		/** Background ambience to mask synthetic silence between turns. 'none' disables; 'office', 'coffee-shop', 'outdoor' enable a quiet bed. */
		ambientSound?: AgentPhoneUpdateAgentRequestAmbientSoundInput;
		/** Audio denoising. 'noise-cancellation' (default) handles general noise. 'noise-and-background-speech-cancellation' is more aggressive for callers in cars, cafes, or near TVs. */
		denoisingMode?: AgentPhoneUpdateAgentRequestDenoisingModeInput;
		/** Hang up the call after this many milliseconds of caller silence. Default 600000 (10 min). Raise for IVR/hold-music workflows; lower to fail fast on dead lines. Range 10000 (10s) to 3600000 (1 hour). */
		maxSilenceMs?: number | null;
		/** Voice speed multiplier. 1.0 is normal pace; lower slows speech (0.5 is half speed), higher speeds it up (2.0 is double). Range 0.5 to 2.0. */
		voiceSpeed?: number | null;
		/** How easily callers can interrupt the agent. 0 means the agent is never interrupted, 1 means the agent stops at the first sound. Default 0.8. Range 0.0 to 1.0. */
		interruptionSensitivity?: number | null;
		/** When true, the agent interjects short filler words like 'uh-huh' or 'mhmm' during longer caller utterances. Set false to keep the agent silent while the caller is speaking. */
		enableBackchannel?: boolean | null;
		/** BCP-47 locale that drives the agent's speech recognition and pronunciation. See the enum for the full set of supported codes. */
		language?: AgentPhoneUpdateAgentRequestLanguageInput;
	};
	'callerName.get': {
		numberId: string;
		subAccountId?: string;
	};
	'callerName.upsert': {
		numberId: string;
		subAccountId?: string;
		name: string;
	};
	'calls.createOutbound': {
		subAccountId?: string;
		/** Agent ID to make the call from */
		agentId: string;
		/** Phone number to call (E.164 format) */
		toNumber: string;
		/** Optional phone number ID to use as caller ID. Must belong to the agent. If omitted, the agent's first assigned number is used. */
		fromNumberId?: string | null;
		/** Optional initial greeting to speak when recipient answers. Pass an empty string to have the agent stay silent and wait for the recipient to speak first. */
		initialGreeting?: string | null;
		/** Voice ID override for this call (uses agent's configured voice if omitted) */
		voice?: string | null;
		/** Optional ring timeout in whole seconds (5–90) for this call, including transfer ringing. If omitted or null, uses the engine's default of 30 seconds. */
		ringTimeoutSeconds?: number | null;
		/** When provided, uses a built-in LLM for the conversation instead of forwarding to a webhook. The prompt defines the AI's personality and conversation topic. */
		systemPrompt?: string | null;
		/** Optional model tier override for this call's built-in conversation. Only applies when ``systemPrompt`` is provided; defaults to the agent's configured modelTier. */
		modelTier?: AgentPhoneCreateOutboundCallRequestModelTierInput;
		/** Optional per-call dynamic variables. Values are substituted into ``{{var_name}}`` placeholders in the agent's system prompt and initial greeting at call time. Requires either ``systemPrompt`` or a hosted-mode agent. */
		variables?: Record<string, string> | null;
		/** For outbound calls that hit an automated call screener (e.g. iOS 26 Call Screening or Android Call Screen): the identity the agent gives when asked who is calling. Overrides the agent's stored default for this call. Both identity and purpose are required to enable screening; if only a purpose is… */
		callScreeningIdentity?: string | null;
		/** For outbound calls that hit an automated call screener: the purpose the agent gives when asked why it is calling. Overrides the agent's stored default for this call. */
		callScreeningPurpose?: string | null;
		/** When true, no audio recording is stored for this call. The transcript is still captured and available via the transcript endpoints and the agent.call_ended webhook. Useful for calls where a party has not consented to being recorded (e.g. two-party consent states). */
		disableRecording?: boolean;
	};
	'calls.createWeb': {
		subAccountId?: string;
		/** Agent ID to start the web call with */
		agentId: string;
		/** Optional metadata to attach to the call */
		metadata?: AgentPhoneCreateWebCallRequestMetadataInput | null;
		/** Optional per-call dynamic variables. Values are substituted into ``{{var_name}}`` placeholders in the agent's system prompt and begin message at call time. Requires a hosted-mode agent. */
		variables?: Record<string, string> | null;
	};
	'calls.end': {
		callId: string;
		subAccountId?: string;
	};
	'calls.get': {
		callId: string;
		subAccountId?: string;
	};
	'calls.getRecording': {
		callId: string;
		subAccountId?: string;
	};
	'calls.getTranscript': {
		callId: string;
		subAccountId?: string;
	};
	'calls.list': {
		limit?: number;
		offset?: number;
		/** Filter by status: completed, in-progress, failed */
		status?: string | null;
		/** Filter by direction: inbound, outbound */
		direction?: string | null;
		/** Filter by type: pstn, web */
		type?: string | null;
		/** Search fromNumber or toNumber (contains) */
		search?: string | null;
		subAccountId?: string;
	};
	'calls.listForNumber': {
		numberId: string;
		limit?: number;
		offset?: number;
		subAccountId?: string;
	};
	'calls.pushTranscript': {
		callId: string;
		subAccountId?: string;
		turns: Array<AgentPhoneTranscriptTurnInput>;
	};
	'calls.streamTranscript': {
		callId: string;
		subAccountId?: string;
	};
	'contactCards.delete': {
		numberId: string;
		subAccountId?: string;
	};
	'contactCards.get': {
		numberId: string;
		subAccountId?: string;
	};
	'contactCards.upsert': {
		numberId: string;
		subAccountId?: string;
		firstName?: string | null;
		lastName?: string | null;
		displayName?: string | null;
		avatarUrl?: string | null;
	};
	'contacts.create': {
		subAccountId?: string;
		phoneNumber: string;
		name: string;
		email?: string | null;
		notes?: string | null;
	};
	'contacts.delete': {
		contactId: string;
		subAccountId?: string;
	};
	'contacts.get': {
		contactId: string;
		subAccountId?: string;
	};
	'contacts.getCapabilities': {
		/** Phone number in plain E.164 format, for example +12025550101. */
		phone_number: string;
		subAccountId?: string;
	};
	'contacts.list': {
		search?: string | null;
		limit?: number;
		offset?: number;
		subAccountId?: string;
	};
	'contacts.update': {
		contactId: string;
		subAccountId?: string;
		phoneNumber?: string | null;
		name?: string | null;
		email?: string | null;
		notes?: string | null;
	};
	'conversations.get': {
		conversationId: string;
		message_limit?: number;
		subAccountId?: string;
	};
	'conversations.list': {
		limit?: number;
		offset?: number;
		subAccountId?: string;
	};
	'conversations.listMessages': {
		conversationId: string;
		limit?: number;
		before?: string | null;
		after?: string | null;
		/** Opaque cursor from a previous response's nextCursor. Takes precedence over before/after. */
		cursor?: string | null;
		subAccountId?: string;
	};
	'conversations.removeBackground': {
		conversationId: string;
		subAccountId?: string;
	};
	'conversations.sendTypingIndicator': {
		conversationId: string;
		subAccountId?: string;
	};
	'conversations.setBackground': {
		conversationId: string;
		subAccountId?: string;
		/** HTTPS URL of the background image. JPEG/PNG/GIF/WebP/HEIC, max 10MB. Recipients on iOS < 18 see the default background; no error is raised. */
		image_url: string;
	};
	'conversations.update': {
		conversationId: string;
		subAccountId?: string;
		metadata?: AgentPhoneUpdateConversationRequestMetadataInput | null;
		/** New display name for a group conversation. iMessage groups only; also renames the underlying iMessage thread. Ignored (omit) for 1:1 chats. */
		group_name?: string | null;
	};
	'feedback.submit': {
		subAccountId?: string;
		/** Kind of issue: `bug`, `docs_mismatch`, `friction`, `feature_gap`, `quality_degradation` or `other`. */
		category: AgentPhoneSubmitFeedbackRequestCategoryInput;
		/** What went wrong and what you expected instead. 1 to 4000 characters. */
		note: string;
		/** The `request_id` of the API call the feedback is about, from the `X-Request-Id` response header or the error body. Feedback is stored once per request id. */
		request_id?: string | null;
		/** The page the feedback is about, such as a docs page. http(s) only, up to 2048 characters. */
		url?: string | null;
		/** Labels for filtering, up to 20, each 1 to 50 characters. */
		tags?: Array<string> | null;
	};
	'location.get': {
		phoneNumber: string;
		subAccountId?: string;
	};
	'location.refresh': {
		subAccountId?: string;
	};
	'messages.send': {
		subAccountId?: string;
		/** The ID of the agent sending the message. Determines which phone number and provider to use. */
		agent_id?: string | null;
		/** Recipient phone/address or an existing group identifier. Preserve group identifiers returned by the API. Supply to_number or recipients, not both. */
		to_number?: string | null;
		/** Create a new group on a supported number. Use 2–32 distinct recipients on eligible iMessage lines, or 2–10 phone numbers on supported carrier MMS lines. Mutually exclusive with to_number; response to_number is the group address for later sends. Group sends accept at most one attachment. WhatsApp… */
		recipients?: Array<string> | null;
		/** Message text. Use an empty string for media-only sends. Text plus media is transport-dependent: voice memos, some iMessage carousels, and branded RCS media messages cannot include body text. */
		body?: string | null;
		/** Single public HTTPS attachment URL. Prefer media_urls and do not supply both fields. */
		media_url?: string | null;
		/** Public HTTPS attachments, 1–20 on eligible transports. WhatsApp and groups accept one. Some iMessage lines reject text alongside multiple images. Native iMessage voice memos require one audio file and an empty body. Branded RCS media sends accept one file and no body text; see [RCS rich… */
		media_urls?: Array<string> | null;
		/** Select an attached sending number explicitly. When omitted, an eligible number is chosen automatically; attachment order is not a default-number guarantee. */
		number_id?: string | null;
		from_number?: string | null;
		/** Optional transport override for numbers connected to multiple channels. Pass "whatsapp" to send via the number's WhatsApp connection instead of its default SMS/iMessage transport. WhatsApp-only numbers use WhatsApp automatically. */
		channel?: AgentPhoneSendMessageRequestChannelInput;
		/** Optional iMessage expressive effect. Only valid on iMessage-capable numbers. Supported values: celebration, fireworks, lasers, love, confetti, balloons, spotlight, echo, invisible, gentle, loud, slam. */
		send_style?: AgentPhoneSendMessageRequestSendStyleInput;
		/** Optional parent message ID (AgentPhone Message.id) to send this message as an inline reply. Supported on iMessage and WhatsApp; the parent must be in the same chat and sent from the same number. */
		reply_to_message_id?: string | null;
		/** WhatsApp only: up to 3 tappable reply buttons (each max 20 chars). The tapped button's text arrives as a normal inbound message. Pass media_urls alongside buttons to render that image, video, or document as a header above the text, in the same bubble as the buttons (audio has no header form and… */
		buttons?: Array<string> | null;
		/** WhatsApp only: a tap-to-open list menu. {"button": "View options", "options": ["Small", "Medium", "Large"]} (max 10 options, 24 chars each), or full form with sections: {"button": str, "sections": [{"title": str, "rows": [{"id": str, "title": str, "description": str}]}]}. */
		list?: AgentPhoneSendMessageRequestListInput | null;
		/** WhatsApp only: a single tappable link button on an ordinary message. {"display_text": "Track order", "url": "https://example.com/t/123", "footer": "Tap to see live status"} — `footer` is optional. The url must be absolute and https. Unlike a URL button on a template this needs no Meta review,… */
		cta?: AgentPhoneSendMessageRequestCtaInput | null;
		/** WhatsApp only: send a Meta-approved message template. This is the only way to reach someone outside the 24h customer service window. {"name": "order_shipped", "language": "en_US", "variables": ["1234"]} — `variables` fill the template body, and `header_variables` does the same for a text header.… */
		template?: AgentPhoneSendMessageRequestTemplateInput | null;
	};
	'messages.sendReaction': {
		messageId: string;
		subAccountId?: string;
		/** iMessage reaction to send. Classic tapbacks (love, like, dislike, laugh, emphasize, question) are supported on every iMessage line. Custom emoji reactions (e.g. "🔥", "😂", "👍") are supported on newer lines only; lines that don't support them return a 400 with upgrade instructions. Custom emoji… */
		reaction: string;
	};
	'numbers.create': {
		subAccountId?: string;
		country?: string;
		areaCode?: string | null;
		agentId?: string | null;
		externalId?: string | null;
		type?: AgentPhoneCreateNumberRequestTypeInput | null;
		imessageType?: AgentPhoneCreateNumberRequestImessageTypeInput | null;
		expiresAt?: string | null;
	};
	'numbers.get': {
		numberId: string;
		subAccountId?: string;
	};
	'numbers.list': {
		limit?: number;
		offset?: number;
		/** Only the number tagged with this externalId */
		externalId?: string | null;
		subAccountId?: string;
	};
	'numbers.listAvailable': {
		/** 3-digit area code, e.g. "415". The most broadly supported filter. */
		areaCode?: string | null;
		/** City name. Pair with state. Support varies by account. */
		city?: string | null;
		/** 2-letter state code, e.g. "CA". Pair with city for consistent results; standalone support varies by account. */
		state?: string | null;
		/** 5-digit ZIP. Support varies by account. */
		zip?: string | null;
		/** "US", "CA", or "UK" ("GB" is accepted as an alias). United Kingdom availability varies by account. */
		country?: string;
		/** Max results, 1-30. */
		limit?: number;
		subAccountId?: string;
	};
	'numbers.listMessages': {
		numberId: string;
		limit?: number;
		before?: string | null;
		after?: string | null;
		/** Opaque cursor from a previous response's nextCursor. Takes precedence over before/after. */
		cursor?: string | null;
		subAccountId?: string;
	};
	'numbers.lookup': {
		/** Comma-separated E.164 numbers, up to 25 */
		phoneNumbers: string;
		subAccountId?: string;
	};
	'numbers.release': {
		numberId: string;
		subAccountId?: string;
	};
	'numbers.update': {
		numberId: string;
		subAccountId?: string;
		externalId?: string | null;
		expiresAt?: string | null;
	};
	'numbers.updateInboundCalls': {
		numberId: string;
		subAccountId?: string;
		/** false rejects inbound calls on this number; true answers them again. */
		enabled: boolean;
	};
	'numbers.updateVoiceRouting': {
		numberId: string;
		subAccountId?: string;
		/** Where inbound calls to this number go. */
		method: AgentPhoneV1NumbersNumberIdVoiceRoutingPatchRequestBodyContentApplicationJsonSchemaMethodInput;
		/** Trunk to deliver calls to; required when method is "sip_trunk". */
		sipTrunkId?: string;
	};
	'registration.getDetails': {
		subAccountId?: string;
	};
	'registration.getStatus': {
		subAccountId?: string;
	};
	'registration.register': {
		subAccountId?: string;
		/** `sole_proprietor` (\$25) for individuals without an EIN, `standard_brand` (\$25) for EIN businesses with lighter volume, or `high_volume` (\$70) for EIN businesses sending at scale with third-party brand vetting. */
		registration_type: AgentPhoneRegistrationRequestRegistrationTypeInput;
		/** Your first name (or business contact's first name). */
		first_name: string;
		/** Your last name (or business contact's last name). */
		last_name: string;
		/** Contact email address. */
		email: string;
		/** Contact phone number in E.164 format (e.g. `+15551234567`). */
		phone_number: string;
		/** Legal/registered business name. Required for `standard_brand` and `high_volume`. */
		business_name?: string | null;
		/** Public-facing brand name if different from `business_name`. */
		brand_name?: string | null;
		/** Business structure: `sole_proprietor`, `private_corporation`, `public_corporation`, `llc`, `partnership`, `non_profit`, `co_op`, `government`. Required for `standard_brand` and `high_volume`. */
		organization_type?: AgentPhoneOrganizationTypeInput | null;
		/** Your role: `ceo`, `cfo`, `cto`, `coo`, `vp`, `gm`, `director`, `other`. Required for `standard_brand` and `high_volume`. */
		contact_title?: AgentPhoneContactTitleInput | null;
		/** Custom title when `contact_title` is `other`. */
		contact_title_other?: string | null;
		/** EIN / Tax ID number. Required for `standard_brand` and `high_volume`. */
		ein?: string | null;
		/** Business website URL. */
		website_url?: string | null;
		/** Industry category (e.g. `technology`, `real_estate`, `retail`, `healthcare`). */
		industry?: string | null;
		/** Regions where the business operates. Defaults to `["usa_and_canada"]`. */
		business_regions?: Array<string>;
		/** Street address of the individual or business. */
		street_address: string;
		street_address_2?: string | null;
		/** City of the individual or business. */
		city: string;
		/** US state abbreviation (e.g. `CA`, `NY`). */
		state: string;
		/** ZIP code (e.g. `94105`). */
		zip_code: string;
		/** Country code for the registration address. See the request schema and registration form for accepted values. */
		country?: string;
		/** Number of phone numbers you plan to use. Defaults to `1`. `sole_proprietor` campaigns are limited to 1 number. */
		planned_numbers?: number;
		/** What your business does, who you message, and what types of messages you send. 40-4096 characters. */
		description: string;
		/** 1-5 specific use cases: `customer_care`, `account_notification`, `delivery_notification`, `fraud_alert`, `higher_education`, `marketing`, `polling_voting`, `public_service_announcement`, `security_alert`, `two_factor_authentication`. */
		use_cases: Array<AgentPhoneUseCaseInput>;
		/** Expected message volume: `low` (default) or `high`. */
		volume?: AgentPhoneVolumeInput;
		/** 2-5 example messages you would send. Each 20-1024 chars, include your brand name. Include opt-out language like 'Reply STOP to unsubscribe' in at least one. */
		message_samples: Array<string>;
		/** How users opt in to receive messages. 40-4096 characters. */
		consent_flow: string;
		/** URL to your privacy policy. Required for `standard_brand` and `high_volume`. */
		privacy_policy_url?: string | null;
		/** URL to your terms of service. Required for `standard_brand` and `high_volume`. */
		terms_of_service_url?: string | null;
		/** Publicly accessible HTTPS URL to a screenshot of your opt-in flow (PNG, JPG, WEBP, or GIF, max 2MB). Google Drive sharing links are supported. */
		opt_in_image_url: string;
		/** Content types in messages: `links`, `phone_numbers`, `age_gated`, `direct_lending`. Defaults to `[]`. */
		includes?: Array<AgentPhoneCampaignIncludeInput>;
		/** Example URL if messages contain links. Max 255 characters. */
		link_sample?: string | null;
		/** Create a dedicated sub-account for this campaign. Defaults to `true`. Set `false` to register on your main account. */
		create_sub_account?: boolean;
	};
	'registration.update': {
		subAccountId?: string;
		/** Contact first name. */
		first_name?: string | null;
		/** Contact last name. */
		last_name?: string | null;
		/** Contact email address. */
		email?: string | null;
		/** E.164 format, e.g. +15551234567 */
		phone_number?: string | null;
		/** Legal/registered business name. */
		business_name?: string | null;
		/** Public-facing brand name if different from business_name. */
		brand_name?: string | null;
		/** Organization type. */
		organization_type?: AgentPhoneOrganizationTypeInput | null;
		/** Your role. */
		contact_title?: AgentPhoneContactTitleInput | null;
		/** Custom title when contact_title is 'other'. */
		contact_title_other?: string | null;
		/** EIN / Tax ID. */
		ein?: string | null;
		website_url?: string | null;
		/** e.g. technology, real_estate, retail, healthcare */
		industry?: string | null;
		/** e.g. ['usa_and_canada'] */
		business_regions?: Array<string> | null;
		/** Street address line 1. */
		street_address?: string | null;
		/** Street address line 2 (suite, unit, etc.). */
		street_address_2?: string | null;
		/** City. */
		city?: string | null;
		/** State/region code. */
		state?: string | null;
		/** Postal/ZIP code. */
		zip_code?: string | null;
		/** Country code, e.g. US. */
		country?: string | null;
		/** What your business does, who you message, and what types of messages you send. Min 40 chars. */
		description?: string | null;
		/** 1-5 specific use cases for your SMS campaign. */
		use_cases?: Array<AgentPhoneUseCaseInput> | null;
		/** Expected message volume. */
		volume?: AgentPhoneVolumeInput | null;
		/** 2-5 example messages. Each must be 20-1024 chars and include your brand name. */
		message_samples?: Array<string> | null;
		/** How users opt in to receive messages. Min 40 chars. */
		consent_flow?: string | null;
		privacy_policy_url?: string | null;
		terms_of_service_url?: string | null;
		/** Publicly accessible URL to a screenshot of your opt-in flow (PNG, JPG, WEBP, or GIF, max 2MB) */
		opt_in_image_url?: string | null;
		/** Content types included in messages. */
		includes?: Array<AgentPhoneCampaignIncludeInput> | null;
		/** Example URL if messages contain links. */
		link_sample?: string | null;
	};
	'sipTrunks.create': {
		subAccountId?: string;
		/** Display name. */
		name: string;
		/** Omit for a standard trunk; the account's telephony configuration determines the backing carrier. Send "imessage" to create a trunk for iMessage numbers instead (requires enablement). */
		provider?: string;
		/** TLS signaling + SRTP media. Disabling it is supported only on some account configurations; iMessage-number trunks are always encrypted. */
		encrypted?: boolean;
		/** Which transfers the trunk allows. */
		transfers?: AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaTransfersInput;
		/** Caller ID presented on a transferred leg. "transferCallerId" is accepted as an alias. */
		transfer_caller_id?: AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaTransferCallerIdInput;
		/** Alias of "transfer_caller_id"; send one or the other. */
		transferCallerId?: AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaTransferCallerIdInput;
		/** Where inbound calls to this trunk are delivered. Can also be set later via PATCH. iMessage-number trunks accept at most one URI. */
		origination?: AgentPhoneV1SipTrunksPostRequestBodyContentApplicationJsonSchemaOriginationInput | null;
	};
	'sipTrunks.delete': {
		trunkId: string;
		subAccountId?: string;
	};
	'sipTrunks.get': {
		trunkId: string;
		subAccountId?: string;
	};
	'sipTrunks.list': {
		subAccountId?: string;
	};
	'sipTrunks.update': {
		trunkId: string;
		subAccountId?: string;
		/** Display name. */
		name?: string;
		/** Which transfers the trunk allows. */
		transfers?: AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaTransfersInput;
		/** Caller ID presented on a transferred leg. "transferCallerId" is accepted as an alias. */
		transfer_caller_id?: AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaTransferCallerIdInput;
		/** Alias of "transfer_caller_id"; send one or the other. */
		transferCallerId?: AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaTransferCallerIdInput;
		/** Where inbound calls to this trunk are delivered. */
		origination?: AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaOriginationInput;
		/** Alias of "origination.uris" matching the shape responses use, so the list a GET returns can be sent back as-is. Send either this or "origination", not both. iMessage-number trunks accept at most one URI. */
		originationUris?: Array<AgentPhoneV1SipTrunksTrunkIdPatchRequestBodyContentApplicationJsonSchemaOriginationUrisItemsInput>;
	};
	'subAccounts.create': {
		subAccountId?: string;
		name: string;
	};
	'subAccounts.delete': {
		sub_account_id: string;
		subAccountId?: string;
	};
	'subAccounts.list': {
		limit?: number | null;
		offset?: number;
		stats_days?: number | null;
		subAccountId?: string;
	};
	'subAccounts.update': {
		sub_account_id: string;
		subAccountId?: string;
		name: string;
	};
	'usage.get': {
		subAccountId?: string;
	};
	'usage.getByAgent': {
		period: AgentPhoneV1UsageByAgentGetParametersPeriodInput;
		/** IANA timezone, e.g. America/New_York */
		tz?: string | null;
		subAccountId?: string;
	};
	'usage.getByNumber': {
		subAccountId?: string;
	};
	'usage.getDaily': {
		days?: number;
		subAccountId?: string;
	};
	'usage.getMonthly': {
		months?: number;
		subAccountId?: string;
	};
	'verification.check': {
		subAccountId?: string;
		/** Verification ID returned from /v1/verify/send */
		verification_id: string;
		/** 6-digit verification code */
		code: string;
	};
	'verification.send': {
		subAccountId?: string;
		/** Phone number in E.164 format (e.g. +639277372243) */
		phone_number: string;
	};
	'webhooks.delete': {
		subAccountId?: string;
	};
	'webhooks.get': {
		subAccountId?: string;
	};
	'webhooks.getAllTimeStats': {
		subAccountId?: string;
	};
	'webhooks.getDeliveryStats': {
		hours?: number;
		subAccountId?: string;
	};
	'webhooks.listDeliveries': {
		limit?: number;
		offset?: number;
		hours?: number | null;
		subAccountId?: string;
	};
	'webhooks.test': {
		/** Agent ID to include in the test payload */
		agentId?: string | null;
		subAccountId?: string;
		payload?: AgentPhoneTestWebhookRequestInput | null;
	};
	'webhooks.upsert': {
		subAccountId?: string;
		url: string;
		contextLimit?: number | null;
		timeout?: number | null;
	};
	'whatsapp.connect': {
		subAccountId?: string;
		/** Exchangeable token code from Embedded Signup */
		code: string;
		/** Customer WABA ID from the ES message event. Optional: when the browser handoff is blocked we discover it from the exchanged token. */
		waba_id?: string | null;
		/** Customer business phone number ID (absent for WABA-only signups) */
		phone_number_id?: string | null;
		/** Customer business portfolio ID */
		business_id?: string | null;
		/** Optional agent to attach the number to */
		agent_id?: string | null;
	};
	'whatsapp.connectNumber': {
		connectionId: string;
		subAccountId?: string;
		/** Meta phone_number_id of a number on this WABA */
		phone_number_id: string;
		/** Optional agent to attach the number to */
		agentId?: string | null;
	};
	'whatsapp.createTemplate': {
		connectionId: string;
		subAccountId?: string;
		/** Template name. Meta requires lowercase letters, digits and underscores, and it must be unique on the WABA. */
		name: string;
		/** Meta language code, e.g. en_US or es_MX. */
		language?: string;
		/** MARKETING, UTILITY, or AUTHENTICATION. Meta may recategorize based on the content. */
		category: string;
		/** How the body's placeholders are written: POSITIONAL for {{1}}, {{2}} or NAMED for {{first_name}}. Omit for Meta's default, POSITIONAL. A template's format also dictates the shape you must send: positional templates take an array of variables, named templates take an object keyed by parameter name. */
		parameter_format?: string | null;
		/** Meta's component array, passed through as given. Must include a BODY. Required unless `library_template_name` is set, which supplies its own. Positional: [{"type": "BODY", "text": "Your order {{1}} has shipped.", "example": {"body_text": [["1234"]]}}]. Named: [{"type": "BODY", "text": "Thanks… */
		components?: Array<AgentPhoneWhatsAppTemplateCreateRequestComponentsItemsInput> | null;
		/** Build from Meta's Template Library instead of authoring one. Use the library entry's slug, e.g. "appointment_confirmation_1" (visible under each card in WhatsApp Manager > Template library). A library template used unchanged skips Meta's review and is usable immediately, so this is the fastest… */
		library_template_name?: string | null;
		/** Library templates only: fills in the buttons the library entry ships with. Each entry takes {"type", "phone_number", "url", "otp_type", "zero_tap_terms_accepted", "supported_apps"} as the button requires — a URL button needs your url, a CALL button your phone number. */
		library_template_button_inputs?: Array<AgentPhoneWhatsAppTemplateCreateRequestLibraryTemplateButtonInputsItemsInput> | null;
		/** Library templates only: toggles the optional body lines a library entry offers. {"add_contact_number", "add_learn_more_link", "add_security_recommendation", "add_track_package_link", "code_expiration_minutes"}. */
		library_template_body_inputs?: AgentPhoneWhatsAppTemplateCreateRequestLibraryTemplateBodyInputsInput | null;
	};
	'whatsapp.deleteTemplate': {
		connectionId: string;
		/** Template name to delete. */
		name: string;
		/** Optional template id. Narrows the delete to that single language version instead of every variant under the name. Meta requires `name` alongside it. */
		hsm_id?: string | null;
		subAccountId?: string;
	};
	'whatsapp.disconnect': {
		connectionId: string;
		subAccountId?: string;
	};
	'whatsapp.getStatus': {
		subAccountId?: string;
	};
	'whatsapp.listAvailableNumbers': {
		connectionId: string;
		subAccountId?: string;
	};
	'whatsapp.listTemplates': {
		connectionId: string;
		/** Filter to one template name (all of its language variants). */
		name?: string | null;
		/** Filter by approval status, e.g. APPROVED or PENDING. */
		status?: string | null;
		/** Filter by category: MARKETING, UTILITY, or AUTHENTICATION. */
		category?: string | null;
		/** Filter by language code, e.g. en_US. */
		language?: string | null;
		subAccountId?: string;
	};
};

export type AgentPhoneOperationOutputs = {
	'agentWebhooks.delete': AgentPhoneJsonValue;
	'agentWebhooks.get': AgentPhoneWebhookResponse | null;
	'agentWebhooks.listDeliveries': Array<AgentPhoneWebhookDeliveryResponse>;
	'agentWebhooks.test': AgentPhoneJsonValue;
	'agentWebhooks.upsert': AgentPhoneWebhookResponse;
	'agents.attachNumber': AgentPhoneAttachNumberResponse;
	'agents.create': AgentPhoneAgentResponse;
	'agents.delete': AgentPhoneDeleteAgentResponse;
	'agents.detachNumber': AgentPhoneJsonValue;
	'agents.get': AgentPhoneAgentResponse;
	'agents.list': AgentPhoneAgentListResponse;
	'agents.listCalls': AgentPhoneCallListResponse;
	'agents.listConversations': AgentPhoneAppRoutesAgentsConversationListResponse;
	'agents.listVoices': AgentPhoneJsonValue;
	'agents.update': AgentPhoneAgentResponse;
	'callerName.get': AgentPhoneCallerNameResponse;
	'callerName.upsert': AgentPhoneCallerNameResponse;
	'calls.createOutbound': AgentPhoneJsonValue;
	'calls.createWeb': AgentPhoneJsonValue;
	'calls.end': AgentPhoneJsonValue;
	'calls.get': AgentPhoneJsonValue;
	'calls.getRecording': FileOutput;
	'calls.getTranscript': AgentPhoneJsonValue;
	'calls.list': AgentPhoneJsonValue;
	'calls.listForNumber': AgentPhoneJsonValue;
	'calls.pushTranscript': AgentPhoneJsonValue;
	'calls.streamTranscript': {
		/** The response body as text. */
		text: string;
		/** The content type AgentPhone answered with. */
		contentType: string | null;
	};
	'contactCards.delete': {
		/** AgentPhone accepted the call; it answered with no body. */
		success: true;
	};
	'contactCards.get': AgentPhoneContactCardResponse;
	'contactCards.upsert': AgentPhoneContactCardResponse;
	'contacts.create': AgentPhoneContactResponse;
	'contacts.delete': {
		/** AgentPhone accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': AgentPhoneContactResponse;
	'contacts.getCapabilities': AgentPhoneContactCapabilitiesResponse;
	'contacts.list': AgentPhoneContactListResponse;
	'contacts.update': AgentPhoneContactResponse;
	'conversations.get': AgentPhoneConversationDetail;
	'conversations.list': AgentPhoneAppRoutesConversationsConversationListResponse;
	'conversations.listMessages': AgentPhoneMessagesListResponse;
	'conversations.removeBackground': {
		/** AgentPhone accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.sendTypingIndicator': AgentPhoneSendTypingResponse;
	'conversations.setBackground': AgentPhoneSetBackgroundResponse;
	'conversations.update': AgentPhoneConversationDetail;
	'feedback.submit': AgentPhoneSubmitFeedbackResponse;
	'location.get': AgentPhoneLocationResponse;
	'location.refresh': AgentPhoneLocationRefreshResponse;
	'messages.send': AgentPhoneSendMessageResponse;
	'messages.sendReaction': AgentPhoneSendReactionResponse;
	'numbers.create': AgentPhonePhoneNumberResponse;
	'numbers.get': AgentPhonePhoneNumberResponse;
	'numbers.list': AgentPhonePhoneNumberListResponse;
	'numbers.listAvailable': AgentPhoneAvailableNumberListResponse;
	'numbers.listMessages': AgentPhoneMessageListResponse;
	'numbers.lookup': AgentPhoneNumberLookupResponse;
	'numbers.release': AgentPhoneJsonValue;
	'numbers.update': AgentPhonePhoneNumberResponse;
	'numbers.updateInboundCalls': AgentPhoneInboundCallsResponse;
	'numbers.updateVoiceRouting': AgentPhoneVoiceRoutingResponse;
	'registration.getDetails': AgentPhoneRegistrationDetailResponse;
	'registration.getStatus': AgentPhoneCampaignStatusResponse;
	'registration.register': AgentPhoneRegistrationResponse;
	'registration.update': AgentPhoneRegistrationUpdateResponse;
	'sipTrunks.create': AgentPhoneSipTrunkResponse;
	'sipTrunks.delete': AgentPhoneSipTrunkDeleteResponse;
	'sipTrunks.get': AgentPhoneSipTrunkResponse;
	'sipTrunks.list': AgentPhoneSipTrunkListResponse;
	'sipTrunks.update': AgentPhoneSipTrunkResponse;
	'subAccounts.create': AgentPhoneJsonValue;
	'subAccounts.delete': AgentPhoneJsonValue;
	'subAccounts.list': AgentPhoneJsonValue;
	'subAccounts.update': AgentPhoneJsonValue;
	'usage.get': AgentPhoneUsageResponse;
	'usage.getByAgent': AgentPhoneAgentUsageResponse;
	'usage.getByNumber': AgentPhoneNumberUsageResponse;
	'usage.getDaily': AgentPhoneDailyUsageResponse;
	'usage.getMonthly': AgentPhoneMonthlyUsageResponse;
	'verification.check': AgentPhoneCheckVerificationResponse;
	'verification.send': AgentPhoneSendVerificationResponse;
	'webhooks.delete': AgentPhoneJsonValue;
	'webhooks.get': AgentPhoneWebhookResponse | null;
	'webhooks.getAllTimeStats': AgentPhoneAllTimeStatsResponse;
	'webhooks.getDeliveryStats': AgentPhoneWebhookDeliveryStatsResponse;
	'webhooks.listDeliveries': AgentPhonePaginatedDeliveriesResponse;
	'webhooks.test': AgentPhoneJsonValue;
	'webhooks.upsert': AgentPhoneWebhookResponse;
	'whatsapp.connect': AgentPhoneJsonValue;
	'whatsapp.connectNumber': AgentPhoneJsonValue;
	'whatsapp.createTemplate': AgentPhoneJsonValue;
	'whatsapp.deleteTemplate': AgentPhoneJsonValue;
	'whatsapp.disconnect': AgentPhoneJsonValue;
	'whatsapp.getStatus': AgentPhoneJsonValue;
	'whatsapp.listAvailableNumbers': AgentPhoneJsonValue;
	'whatsapp.listTemplates': AgentPhoneJsonValue;
};
