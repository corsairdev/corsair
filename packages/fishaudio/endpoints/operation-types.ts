// Generated from Fishaudio's OpenAPI spec (https://docs.fish.audio/api-reference/openapi.json,
// fetched 2026-12-08); fishaudio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type FishaudioJsonValue =
	| null
	| boolean
	| number
	| string
	| FishaudioJsonValue[]
	| { [key: string]: FishaudioJsonValue | undefined };

export const FISHAUDIO_OPERATION_IDS = [
	'agents.clone',
	'agents.create',
	'agents.delete',
	'agents.deployments.list',
	'agents.get',
	'agents.getConfig',
	'agents.getWidget',
	'agents.list',
	'agents.publish',
	'agents.testBatches.cancel',
	'agents.testBatches.get',
	'agents.testBatches.list',
	'agents.testBatches.update',
	'agents.testLlm',
	'agents.tests.delete',
	'agents.tests.replace',
	'agents.tests.run',
	'agents.tools.list',
	'agents.update',
	'agents.updateConfig',
	'agents.versions.get',
	'agents.versions.list',
	'agents.versions.rollback',
	'agents.versions.update',
	'apiKeys.get',
	'auditLogs.list',
	'availablePhoneNumbers.list',
	'backgroundSounds.create',
	'backgroundSounds.delete',
	'backgroundSounds.list',
	'knowledgeFolders.create',
	'knowledgeFolders.delete',
	'knowledgeFolders.list',
	'knowledgeFolders.update',
	'knowledgeSources.create',
	'knowledgeSources.delete',
	'knowledgeSources.get',
	'knowledgeSources.list',
	'knowledgeSources.listAgents',
	'knowledgeSources.update',
	'llmModels.list',
	'phoneCalls.place',
	'phoneNumbers.create',
	'phoneNumbers.delete',
	'phoneNumbers.get',
	'phoneNumbers.list',
	'phoneNumbers.update',
	'phoneNumbers.updateSip',
	'pronunciationDictionaries.create',
	'pronunciationDictionaries.delete',
	'pronunciationDictionaries.get',
	'pronunciationDictionaries.list',
	'pronunciationDictionaries.update',
	'pronunciationDictionaries.versions.compare',
	'pronunciationDictionaries.versions.delete',
	'pronunciationDictionaries.versions.get',
	'pronunciationDictionaries.versions.list',
	'pronunciationDictionaries.versions.publish',
	'sessions.create',
	'sessions.end',
	'sessions.get',
	'sessions.getRecording',
	'sessions.list',
	'sessions.listen',
	'sessions.rerunAnalysis',
	'speech.infill',
	'speech.synthesize',
	'speech.synthesizeWithTimestamps',
	'speech.transcribe',
	'testFolders.create',
	'testFolders.delete',
	'testFolders.list',
	'testFolders.update',
	'testRuns.get',
	'testRuns.list',
	'testSettings.get',
	'testSettings.update',
	'tests.create',
	'tests.delete',
	'tests.get',
	'tests.list',
	'tests.update',
	'tokens.mint',
	'tools.create',
	'tools.delete',
	'tools.deletePreviousSecret',
	'tools.deleteSigningSecret',
	'tools.get',
	'tools.list',
	'tools.listAgents',
	'tools.rotateSigningSecret',
	'tools.test',
	'tools.update',
	'voices.create',
	'voices.delete',
	'voices.design',
	'voices.get',
	'voices.list',
	'voices.update',
	'wallet.getCredits',
	'wallet.getPackage',
	'whatsappAccounts.create',
	'whatsappAccounts.delete',
	'whatsappAccounts.get',
	'whatsappAccounts.list',
] as const;

export type FishaudioOperationId = (typeof FISHAUDIO_OPERATION_IDS)[number];

export type FishaudioAgentBackchannelPatchInput = {
	/** Whether the agent backchannels. Default true. false turns them off: the agent may still add one now and then, and the first sound after the caller stops can come a little later. */
	enabled?: boolean | null;
	/** How readily the agent backchannels, a whole number from 1 (rarely) to 10 (at nearly every pause). null (default): the speech engine's own setting, 6 on live3. Send null to go back to it. Not used while enabled is false. */
	strength?: number | null;
};

/** Write shape: replaces voice.background_sound as a whole (AgentVoicePatch null resets to the default). Strict, unlike the read model: a bad pairing 422s instead of silently falling back. */
export type FishaudioAgentBackgroundSoundPayloadInput = {
	preset?:
		| 'off'
		| 'office'
		| 'call_center'
		| 'restaurant'
		| 'cafe'
		| 'city_street'
		| 'phone_line'
		| 'phone_line_digital'
		| 'custom';
	volume?: number;
	custom_asset_id?: string | null;
};

export type FishaudioAgentEchoGuardPatchInput = {
	/** Voice calls in a browser or app (web widget, SDK, test calls). Null uses the default (on). */
	web_voice?: boolean | null;
	/** Inbound phone calls. Null uses the default (on). */
	phone_inbound?: boolean | null;
	/** Outbound phone calls. Null uses the default (off). */
	phone_outbound?: boolean | null;
};

export type FishaudioAgentImageAvatarInput = {
	type: 'image';
	/** HTTPS image URL displayed in place of the default avatar (`https://` only, no embedded credentials or whitespace, up to 2,048 characters). */
	url: string;
};

export type FishaudioAgentKeypadInputPatchInput = {
	enabled?: boolean;
	terminator?: '#' | '*' | 'none';
	inter_digit_timeout_seconds?: number;
};

export type FishaudioAgentKeypadMenuOptionPatchInput = {
	key: string;
	value: string;
};

export type FishaudioAgentKeypadMenuPatchInput = {
	enabled?: boolean;
	prompt?: string;
	options?: Array<FishaudioAgentKeypadMenuOptionPatchInput>;
	accept_speech?: boolean;
	variable?: string;
	no_input_timeout_seconds?: number;
	max_attempts?: number;
	retry_message?: string;
	fallback_value?: string;
};

/** Write model: full base_url policy + caps; stored values come only from here. */
export type FishaudioAgentLLMCustomPayloadInput = {
	base_url: string;
	model: string;
	/** Sent to your endpoint as the Authorization bearer token; write-only, reads return null. Required when introducing `custom`; omit to keep the stored key when updating. */
	api_key?: string | null;
	/** Extra headers sent on every request to your endpoint, such as `x-vercel-protection-bypass`. Reads return the stored map. Omit to keep the stored headers, `{}` clears them. */
	headers?: Record<string, string> | null;
};

/** One fallback, write model: `model` or `custom`, under the same rules as llm.model / llm.custom. */
export type FishaudioAgentLLMFallbackModelPayloadInput = {
	model?:
		| 'google/gemini-3.5-flash-lite'
		| 'google/gemini-3.6-flash'
		| 'google/gemini-3.8-flash'
		| 'google/gemini-3.6-flash-priority'
		| 'google/gemini-3.8-flash-priority'
		| 'google/gemini-3.5-flash-lite-priority'
		| 'google/gemini-4-hydrogen'
		| 'google/gemini-4-neon'
		| 'google/gemini-4-hydrogen-priority'
		| 'google/gemini-4-neon-priority'
		| 'google/gemini-2.5-flash'
		| 'google/gemma-4-26b-a4b-it'
		| 'anthropic/claude-haiku-4.5'
		| 'anthropic/claude-sonnet-4.6'
		| 'anthropic/claude-sonnet-5.5'
		| 'anthropic/claude-opus-5.5'
		| 'anthropic/claude-fable-5.1'
		| 'anthropic/claude-fable-5.2'
		| 'openai/gpt-5.6-luna'
		| 'openai/gpt-6-luna'
		| 'openai/gpt-5'
		| 'openai/gpt-6.1-sol'
		| 'openai/gpt-6.1-terra'
		| 'openai/gpt-6-astra'
		| 'openai/gpt-6.2-sol'
		| 'openai/gpt-4o'
		| 'openai/gpt-4.1'
		| 'openai/gpt-5.6-luna-fast'
		| 'openai/gpt-6-luna-fast'
		| 'openai/gpt-6.1-terra-fast'
		| 'openai/gpt-6.1-sol-fast'
		| 'openai/gpt-6-astra-fast'
		| 'openai/gpt-6.2-sol-fast'
		| 'openai/gpt-4o-fast'
		| 'openai/gpt-4.1-fast'
		| null;
	/** A customer endpoint, with the same rules as `llm.custom`. Omit `api_key` to keep the stored key of the fallback with the same `base_url` and `model`. */
	custom?: FishaudioAgentLLMCustomPayloadInput | null;
	/** Milliseconds the model gets to start its reply (first text or tool call). Past it, the reply moves to the next fallback model. Not set: defaults to 5000 ms (5 seconds). */
	ttft_timeout_ms?: number | null;
	/** Milliseconds the model gets to finish its reply. Past it, a reply nothing of which was spoken yet moves to the next fallback model; one already being spoken fails like any failed reply. At least `ttft_timeout_ms` when both are set. Not set: no limit. */
	total_timeout_ms?: number | null;
	/** First entry only: request this model together with the agent's own model. Both requests bill their tokens. */
	parallel?: FishaudioAgentLLMParallelPayloadInput | null;
};

/** Replaces the whole fallback: `mode` and `models` travel together. */
export type FishaudioAgentLLMFallbackPayloadInput = {
	mode: 'platform' | 'manual' | 'off';
	/** Fallback models in order, 1 to 3. Only with mode `manual`. */
	models?: Array<FishaudioAgentLLMFallbackModelPayloadInput> | null;
	/** The agent's own model's timeouts. Only with mode `manual`. */
	primary?: FishaudioAgentLLMTimeoutsPayloadInput | null;
};

export type FishaudioAgentLLMParallelPayloadInput = {
	/** The agent's own model keeps the reply if its first token comes within this many milliseconds; past it, this fallback's reply is used. The other request is cancelled. */
	kick_in_ms?: number;
};

/** The agent's own model's timeouts, write model. Unset ttft_timeout_ms = 5000 ms (5 seconds); unset total_timeout_ms = no limit. The two are compared only when both are set. */
export type FishaudioAgentLLMTimeoutsPayloadInput = {
	/** Milliseconds the model gets to start its reply (first text or tool call). Past it, the reply moves to the next fallback model. Not set: defaults to 5000 ms (5 seconds). */
	ttft_timeout_ms?: number | null;
	/** Milliseconds the model gets to finish its reply. Past it, a reply nothing of which was spoken yet moves to the next fallback model; one already being spoken fails like any failed reply. At least `ttft_timeout_ms` when both are set. Not set: no limit. */
	total_timeout_ms?: number | null;
};

export type FishaudioAgentOrbAvatarInput = {
	type: 'orb';
	/** Primary orb gradient color as a 6-digit hex value (e.g. `#7cc4ff`). */
	color_1: string;
	/** Secondary orb gradient color as a 6-digit hex value (e.g. `#0a3f8f`). */
	color_2: string;
};

export type FishaudioAgentOutboundPatchInput = {
	amd_enabled?: boolean;
	voicemail?: FishaudioAgentOutboundVoicemailPatchInput | null;
	/** Voicemail detection on outbound phone calls. When it is on and the call reaches a voicemail greeting, the agent does what `action` says. A call screener, a phone menu or a hold queue is not voicemail and does not trigger it. Inbound calls and web and API sessions ignore it. Fields you leave out… */
	voicemail_detection?: FishaudioAgentVoicemailDetectionPatchInput | null;
};

export type FishaudioAgentOutboundVoicemailPatchInput = {
	action?: 'hangup' | 'leave_message' | 'leave_prompt_message';
	message?: string;
};

export type FishaudioAgentReengagePatchInput = {
	/** Whether the agent follows up when the caller stays silent (default false). `steps` sets when and what it says. Turning this off keeps the steps. */
	enabled?: boolean | null;
	/** The follow-ups the agent makes while the caller stays silent, in order, 1 to 10 steps. Used only while `enabled` is true. A new agent starts with two steps, after 8 and 10 seconds. When the caller speaks, the sequence starts over from the first step. Agents created before these settings existed… */
	steps?: Array<FishaudioAgentReengageStepPatchInput> | null;
	/** What happens when the last follow-up goes unanswered. `wait` (what a new agent starts with): the agent stays quiet until hangup_after_seconds ends the call. `hangup`: the agent hangs up after `exhausted_after_seconds` more seconds of silence. hangup_farewell_mode applies to either hangup. Agents… */
	exhausted_action?: 'wait' | 'hangup' | null;
	/** Seconds of silence after the last follow-up before the agent hangs up, 3 to 600 seconds (default 10). Used only when `exhausted_action` is `hangup`. */
	exhausted_after_seconds?: number | null;
	/** Shorthand for evenly spaced follow-ups, accepted on writes only and never returned. It replaces `steps` with `count` steps (the first after `first_seconds`, each later one after `interval_seconds`) and sets `exhausted_after_seconds` to `interval_seconds` unless the same request sets it.… */
	schedule?: FishaudioAgentReengageSchedulePatchInput | null;
};

/** Evenly spaced follow-ups, expanded into reengage.steps on write. */
export type FishaudioAgentReengageSchedulePatchInput = {
	/** Seconds of silence, counted from the end of what the agent last said, before the first follow-up, 3 to 600 seconds. */
	first_seconds: number;
	/** Seconds of silence after one follow-up before the next, 3 to 600 seconds. */
	interval_seconds: number;
	/** How many follow-ups, 1 to 10. */
	count: number;
	/** Texts the agent says word for word, one per follow-up in order, at most `count` items, each with the limits of a step's message. With fewer items than `count` the last one repeats. Omit it and the agent words every follow-up itself. */
	messages?: Array<string> | null;
};

export type FishaudioAgentReengageStepPatchInput = {
	/** Seconds of silence, counted from the end of what the agent last said, before this follow-up, 3 to 600 seconds. */
	after_seconds: number;
	/** Text the agent says word for word as this follow-up, at most 500 characters. `{{variable}}` placeholders are filled in for each session. "" (default) lets the agent word the follow-up itself. */
	message?: string;
};

/** Per-session subset of the agent config's asr section, same field names. */
export type FishaudioAgentSessionAsrOverridesPayloadInput = {
	/** Speech recognition model for this session, same values as the agent's `asr.model`. */
	model?:
		| 'deepgram:nova-3'
		| 'elevenlabs:scribe_v2_realtime'
		| 'elevenlabs:scribe_v2_medical'
		| 'fish_audio:transcribe-stream-1'
		| 'fish_audio:transcribe-stream-2'
		| 'fish_audio:transcribe-stream-1-dev'
		| null;
};

/** Per-session overrides of the agent's context switches (the config's `context` section). A switch left out follows the agent. */
export type FishaudioAgentSessionContextPayloadInput = {
	/** Whether the agent knows the current date and time in this session. Omit it to follow the agent's `context.current_time`. `false` withholds both from this session, `true` injects them even when the agent has them off. */
	current_time?: boolean | null;
};

/** Per-session subset of the agent config's llm section, same field names. */
export type FishaudioAgentSessionLlmOverridesPayloadInput = {
	/** Replaces the agent's `llm.fallback` for this session, same shape and rules. Each `custom` entry needs its `api_key`. */
	fallback?: FishaudioAgentLLMFallbackPayloadInput | null;
};

/** Wire twin of @fishaudio/agent-protocol `SessionOverrides` (session.ts). Every field must be allow-listed in Agent.overrides_allowed; unauthorized fields fail session creation loudly rather than being silently dropped. */
export type FishaudioAgentSessionOverridesPayloadInput = {
	first_message?: string | null;
	first_message_prompt?: string | null;
	/** When the opener plays in this session instead of the agent's `prompt.first_message_start`: `agent_first` or `wait_for_caller`. Rides the same `first_message` override switch. `wait_for_caller` is rejected with 422 when the agent's opener is off and the session brings no `first_message` or… */
	first_message_start?: 'agent_first' | 'wait_for_caller' | null;
	/** Milliseconds (1000-5000) a `wait_for_caller` session waits before it speaks anyway, instead of the agent's `prompt.first_message_max_wait_ms`. */
	first_message_max_wait_ms?: number | null;
	/** Whether the caller can cut the opener off in this session, instead of the agent's `prompt.first_message_interruptible`. `false` protects it: it always plays to the end and what the caller says meanwhile is dropped. Omit it or send `null` to keep the agent's value. */
	first_message_interruptible?: boolean | null;
	/** Limited to 64000 tokens (o200k_base), 32000 when `llm.model` is `google/gemma-4-26b-a4b-it` (the agent's), same budget as the configured prompt it replaces. */
	system_prompt?: string | null;
	/** The voice this session speaks instead of the agent's: a Voice Library voice or one of your clones by id, or one of the live3 speech model's own voices by its lowercase name (clara, nora, ...). A name on a session that runs on Fish TTS speaks the Voice Library counterpart of that voice. */
	voice_id?: string | null;
	language?:
		| 'en'
		| 'ja'
		| 'zh'
		| 'ko'
		| 'es'
		| 'fr'
		| 'de'
		| 'pt'
		| 'it'
		| 'nl'
		| 'ar'
		| 'hi'
		| 'id'
		| 'tr'
		| 'ru'
		| 'bg'
		| 'sr'
		| 'hr'
		| 'cs'
		| 'sk'
		| 'pl'
		| 'uk'
		| 'ro'
		| 'hu'
		| 'el'
		| 'sv'
		| 'da'
		| 'no'
		| 'fi'
		| 'et'
		| 'lv'
		| 'lt'
		| 'ca'
		| 'he'
		| 'fa'
		| 'ur'
		| 'kk'
		| 'ka'
		| 'hy'
		| 'bn'
		| 'ta'
		| 'te'
		| 'kn'
		| 'mr'
		| 'gu'
		| 'pa'
		| 'ne'
		| 'th'
		| 'vi'
		| 'ms'
		| 'tl'
		| 'af'
		| null;
	asr?: FishaudioAgentSessionAsrOverridesPayloadInput | null;
	llm?: FishaudioAgentSessionLlmOverridesPayloadInput | null;
};

/** The model that judges a `next_reply` or `simulation` test, and how much it reasons before its verdict. */
export type FishaudioAgentTestJudgeInput = {
	/** One of the models `GET /v1/agent/llm-models` lists with `test_judge`. */
	model: string;
	/** One of the levels `test_judge.reasoning_levels` lists for the model. Null reasons at the model's default level. */
	reasoning_level?: 'off' | 'low' | 'medium' | 'high' | 'very_high' | null;
};

export type FishaudioAgentTestMessagePayloadInput = {
	role: 'agent' | 'user';
	text: string;
};

/** How one tool argument is compared: exact string equality, a regular expression searched in the value, or mere presence. Regexes are JavaScript without flags, mock conditions run in the runtime as written and assertions are translated to Python for scoring. */
export type FishaudioAgentTestParamMatcherInput = {
	type?: 'exact' | 'regex' | 'any';
	value?: string | null;
};

/** Tool the runner should (or should not) observe on the next turn. A webhook or client tool is referenced by its library id, an integration tool by "<provider_key>:<tool_name>" (for example "google_calendar:create_event"), a system tool by its tool name (for example "_end_call"). `name` may be… */
export type FishaudioAgentTestReferencedToolInput = {
	id: string;
	name: string;
	type?: 'webhook' | 'client' | 'integration' | 'system';
	description?: string;
};

/** Deterministic checks run before the judge, no LLM involved. */
export type FishaudioAgentTestSimulationAssertionsInput = {
	tool_calls?: Array<FishaudioAgentTestToolCallAssertionInput>;
	forbidden_tools?: Array<FishaudioAgentTestReferencedToolInput>;
	ended_by?: 'agent' | 'user' | 'transfer' | 'any' | null;
};

export type FishaudioAgentTestSimulationConfigInput = {
	scenario: string;
	max_turns?: number;
	success_conditions: Array<FishaudioAgentTestSuccessConditionInput>;
	assertions?: FishaudioAgentTestSimulationAssertionsInput;
	tool_mocks?: FishaudioAgentTestToolMocksInput;
	simulated_user_model?: string | null;
	repeat_count?: number;
	channel?: 'web_voice' | 'phone_inbound' | 'phone_outbound' | null;
	context?: FishaudioAgentTestSimulationContextInput;
};

/** The run's platform context switches, the agent config's `context` section for a test. Off so a date pinned in the prompt holds. */
export type FishaudioAgentTestSimulationContextInput = {
	current_time?: boolean;
};

/** One natural-language criterion the judge scores on the whole conversation. */
export type FishaudioAgentTestSuccessConditionInput = {
	name: string;
	description: string;
};

/** The agent must have called this tool, optionally with matching arguments, between min_calls and max_calls times (calls that match). */
export type FishaudioAgentTestToolCallAssertionInput = {
	tool: FishaudioAgentTestReferencedToolInput;
	params?: Record<string, FishaudioAgentTestParamMatcherInput>;
	min_calls?: number;
	max_calls?: number | null;
};

/** A canned result for one library or integration tool, optionally gated on the call arguments. A system tool takes no mock. */
export type FishaudioAgentTestToolMockInput = {
	tool: FishaudioAgentTestReferencedToolInput;
	result?: FishaudioVendorJsonValueInput;
	status?: number | null;
	when?: Record<string, FishaudioAgentTestParamMatcherInput> | null;
	error?: boolean;
};

/** all: every tool answers from a mock, except real_tools, which run for real. selected: only the listed tools do, the rest follow fallback. none: every tool hits its real endpoint. */
export type FishaudioAgentTestToolMocksInput = {
	strategy?: 'all' | 'selected' | 'none';
	fallback?: 'error' | 'real';
	tools?: Array<FishaudioAgentTestToolMockInput>;
	real_tools?: Array<FishaudioAgentTestReferencedToolInput>;
};

export type FishaudioAgentTestToolParameterInput = {
	name: string;
	value: string | number | boolean;
	type?: 'string' | 'number' | 'boolean' | null;
};

export type FishaudioAgentToolPreToolSpeechInput = {
	mode: 'auto' | 'off' | 'static';
	/** What to say. Required, and only used, when `mode` is `static`. */
	message?: string;
};

export type FishaudioAgentTransferDestinationPatchInput = {
	type?: 'phone' | 'sip';
	label?: string;
	/** Destination in E.164, for type `phone`. Calls through a number bought on the platform can only be transferred to the supported countries. A number in another country is dialed by your own carrier, so it needs an imported SIP number: any imported number for a cold transfer, one with termination… */
	phone_number?: string | null;
	/** Destination for type `sip`: the SIP address to transfer the call to, written `sip:user@host[:port][;transport=udp|tcp|tls]`, for example `sip:support@pbx.example.com`. The host must be a public domain name or IP address, and a `sips:` URI uses TLS. The URI holds only the address, in at most 512… */
	sip_uri?: string | null;
	/** SIP destinations only: custom SIP headers sent with the transferred call, as an object of header names and values, up to 20. A name starts with `X-` followed by letters, digits and hyphens, at most 64 characters in all, or is `User-to-User`. Names are not case-sensitive and `X-Fish-` names are… */
	headers?: Record<string, string>;
	description?: string;
	mode?: 'cold' | 'warm';
	warm_connect?: 'confirm' | 'briefing' | 'direct';
	warm_briefing_instructions?: string;
	warm_briefing_speed?: number | null;
	warm_ring_timeout_seconds?: number;
	warm_confirm_timeout_seconds?: number;
	/** Applies to warm transfers whose warm_connect is `confirm` or `briefing`, and is ignored for cold transfers and `direct`. When true, once the destination answers, the agent stays silent until the other side speaks, then classifies the pickup. A person is briefed as usual. Voicemail or an IVR… */
	warm_human_detection?: boolean;
	/** Beta. Key presses on the call in which the agent reaches this destination, for a number that an automated phone menu answers before a person does. Applies to warm transfers whose warm_connect is `confirm` or `briefing`, and is ignored for cold transfers and `direct`. It has no effect while… */
	warm_press_keys?: FishaudioAgentTransferPressKeysPatchInput;
	/** Compatibility option for warm transfers whose warm_connect is `confirm` or `briefing`, ignored for cold transfers and `direct`. Absent or true (recommended): on the call in which the agent briefs the destination, the agent uses the same turn-taking (response timing: `eagerness`,… */
	warm_consult_uses_agent_settings?: boolean;
	on_failure?: FishaudioAgentTransferOnFailurePatchInput;
	announcement_mode?: 'generated' | 'fixed' | 'off';
	announcement_message?: string;
	/** SIP destinations in `warm` mode only: the digest username the destination's SIP server asks for. The agent places the call to a warm destination itself and answers the server's 401 or 407 challenge with this username and the stored password. A response that carries it means a password is stored.… */
	auth_username?: string | null;
	/** Write-only digest password that goes with `auth_username`. It is stored encrypted and no response ever returns it. Omit it, or send an empty string, to keep the password already stored for a destination with the same SIP host and port and the same `auth_username`. It is required when the… */
	auth_password?: string | null;
};

export type FishaudioAgentTransferOnFailurePatchInput = {
	action?: 'return_to_agent' | 'end_call';
	message?: string;
};

export type FishaudioAgentTransferPressKeysPatchInput = {
	/** When true, on the call to this destination the agent can press phone keys to get through the menu (`_press_keys`), and stay silent while the menu or a hold message plays (`_skip_turn`), before it briefs the person who answers. It works the same whether the caller's own call is inbound or… */
	enabled?: boolean;
	/** How to get through this number's phone menu, written for the agent, such as `Press 2 for billing, then enter extension 204.` Optional, at most 500 characters. `{{variable}}` placeholders are filled in for each session. Without it the agent picks keys from the destination's label and description… */
	instructions?: string;
};

export type FishaudioAgentTurnDetectorPatchInput = {
	/** The model that judges the end of the caller's turn. `fish` is Fish Audio's turn detection model. It waits for the end of the caller's thought, so a caller who pauses between two sentences or between groups of digits is less often answered in the middle. `legacy` is the earlier model. It answers… */
	model?: 'fish' | 'legacy' | null;
};

export type FishaudioAgentVoicemailDetectionPatchInput = {
	/** Whether the agent detects voicemail on outbound phone calls. Default false. */
	enabled?: boolean | null;
	/** What the agent does when the call reaches voicemail. `hang_up` (default) ends the call without leaving a message. `leave_message` waits for the greeting to finish, leaves a message and then ends the call. `message_mode` sets how the message is made. */
	action?: 'hang_up' | 'leave_message' | null;
	/** How the voicemail message is made. It only matters when `action` is `leave_message`. With `generated` the agent's model writes a short message when the voicemail is recognized, and follows what the system prompt says to leave on a voicemail if it says anything. With `fixed` the agent says… */
	message_mode?: 'generated' | 'fixed' | null;
	/** The message the agent says word for word in the `fixed` message_mode, at most 2000 characters. A `message` sent without `message_mode: "fixed"` is stored but not said. `{{variable}}` placeholders are filled in for each call. On a call where one of them has no value, or where the text is blank… */
	message?: string | null;
};

export type FishaudioAgentWebhookArgumentPayloadInput = {
	name: string;
	description?: string;
};

export type FishaudioAgentWebhookHeaderPayloadInput = {
	name: string;
	value: string;
	kind?: 'custom' | 'authorization_bearer' | 'authorization_basic';
};

export type FishaudioAgentWebhookMockResponsePayloadInput = {
	name?: string;
	status_code?: number;
	content_type?: string;
	body?: string;
};

/** Inline literal pronunciation dictionary. The server forwards the entries directly to the inference engine without contacting the platform. */
export type FishaudioPronunciationDictionaryInlineInput = {
	/** Replacement entries for this dictionary. See the top-level `pronunciation_dictionary` field description for replacement semantics. */
	items: Array<FishaudioPronunciationItemInput>;
};

export type FishaudioPronunciationDictionaryItemPayloadInput = {
	/** Substring to match in the request text (1-256 characters). Alias rules may not start or end with whitespace and may not contain control characters, `<`, `>`, `(`, `)`, `[` or `]`. */
	key: string;
	/** Replacement text (1-1024 characters). For phoneme rules this is the phonetic form without the `<|phoneme_start|>` / `<|phoneme_end|>` markers; for alias rules it is plain text. Neither may contain `<|` or `|>`. */
	value: string;
	/** Replacement mode: `phoneme` (default, and also the meaning of an omitted or null value) speaks the value as a phonetic form; `alias` substitutes the literal text. Other values return 422. */
	type?: 'phoneme' | 'alias';
	/** When true, matching is case-sensitive; when false, ASCII case folding is applied. */
	case_sensitive?: boolean;
};

/** Reference to a server-managed pronunciation dictionary. The server resolves contents via the platform pronunciation-dictionaries API and forwards the full merged dictionary to the inference engine, which performs the substitution. */
export type FishaudioPronunciationDictionaryRefInput = {
	/** Dictionary identifier as registered on the platform. */
	id: string;
	/** Immutable version identifier for the dictionary. Version is required — there is no implicit `latest`. */
	version: string;
};

/** A single key/value entry in a pronunciation dictionary. The inference engine replaces every occurrence of `key` in the request text with `value` during synthesis. With the default `type: "phoneme"` the value is spoken as a phonetic form; with `type: "alias"` it is substituted as plain text. */
export type FishaudioPronunciationItemInput = {
	/** Source substring to match. Pure substring match — no tokenization, no regex. Overlapping matches resolve leftmost-longest. For CJK text include enough context to disambiguate. For `type: "alias"` the key must not start or end with whitespace and must not contain control characters, `<`, `>`,… */
	key: string;
	/** Replacement for the key during synthesis. For `type: "phoneme"` this is a phonetic representation; dictionary authors should NOT include the `<|phoneme_start|>` / `<|phoneme_end|>` markers themselves, because the inference engine wraps the value with those markers internally so the body is… */
	value: string;
	/** How `value` replaces `key`. `phoneme` (default) speaks the value as a phonetic form. `alias` substitutes the literal text, which then goes through the same text normalization as the rest of the request. Omitted or `null` means `phoneme`, so existing dictionaries and clients keep their behaviour.… */
	type?: 'phoneme' | 'alias';
	/** When true the match is case-sensitive; when false ASCII case folding is applied. */
	case_sensitive?: boolean;
};

/** Controls for adjusting the prosody (rhythm and intonation) of generated speech. */
export type FishaudioProsodyControlInput = {
	/** Speaking rate multiplier. Valid range: 0.5 to 2.0. 1.0 = normal speed, 0.5 = half speed, 2.0 = double speed. Useful for adjusting pacing without regenerating audio. */
	speed?: number;
	/** Volume adjustment in decibels (dB). 0 = no change, positive values = louder, negative values = quieter. */
	volume?: number;
	/** Normalize output loudness for more consistent perceived volume. Applies to the S2 family (`s2-pro`, `s2.1-pro`, `s2.1-pro-free`); on `s1` it is accepted but has no effect. */
	normalize_loudness?: boolean;
};

export type FishaudioPublicAgentAnalysisCriterionInput = {
	name: string;
	description?: string;
};

export type FishaudioPublicAgentAnalysisDataFieldInput = {
	name: string;
	type?: 'boolean' | 'text' | 'number' | 'enum';
	description?: string;
	enum_options?: Array<string> | null;
};

export type FishaudioPublicAgentAnalysisPatchInput = {
	summary?: FishaudioPublicAgentAnalysisSummaryPatchInput | null;
	data_fields?: Array<FishaudioPublicAgentAnalysisDataFieldInput> | null;
	criteria?: Array<FishaudioPublicAgentAnalysisCriterionInput> | null;
};

export type FishaudioPublicAgentAnalysisSummaryPatchInput = {
	enabled?: boolean;
	prompt?: string | null;
	language?:
		| 'en'
		| 'ja'
		| 'zh'
		| 'ko'
		| 'es'
		| 'fr'
		| 'de'
		| 'pt'
		| 'it'
		| 'nl'
		| 'ar'
		| 'hi'
		| 'id'
		| 'tr'
		| 'ru'
		| 'bg'
		| 'sr'
		| 'hr'
		| 'cs'
		| 'sk'
		| 'pl'
		| 'uk'
		| 'ro'
		| 'hu'
		| 'el'
		| 'sv'
		| 'da'
		| 'no'
		| 'fi'
		| 'et'
		| 'lv'
		| 'lt'
		| 'ca'
		| 'he'
		| 'fa'
		| 'ur'
		| 'kk'
		| 'ka'
		| 'hy'
		| 'bn'
		| 'ta'
		| 'te'
		| 'kn'
		| 'mr'
		| 'gu'
		| 'pa'
		| 'ne'
		| 'th'
		| 'vi'
		| 'ms'
		| 'tl'
		| 'af';
};

export type FishaudioPublicAgentAsrPatchInput = {
	model?:
		| 'deepgram:nova-3'
		| 'elevenlabs:scribe_v2_realtime'
		| 'elevenlabs:scribe_v2_medical'
		| 'fish_audio:transcribe-stream-1'
		| 'fish_audio:transcribe-stream-2'
		| 'fish_audio:transcribe-stream-1-dev'
		| null;
	multilingual?: boolean | null;
	/** Enforces voice.speaking_language whatever multilingual says: speech recognized as another language reaches the agent as [unintelligible speech]. Language is detected per utterance, so a short or heavily accented phrase in the speaking language can occasionally be detected as another language and… */
	strict_language?: boolean | null;
	keyterms?: Array<string> | null;
};

export type FishaudioPublicAgentConfigPatchPayloadInput = {
	prompt?: FishaudioPublicAgentPromptPatchInput | null;
	voice?: FishaudioPublicAgentVoicePatchInput | null;
	asr?: FishaudioPublicAgentAsrPatchInput | null;
	conversation?: FishaudioPublicAgentConversationPatchInput | null;
	tools?: FishaudioPublicAgentToolsPatchInput | null;
	webhooks?: FishaudioPublicAgentWebhooksPatchInput | null;
	knowledge_base?: FishaudioPublicAgentKnowledgeBasePatchInput | null;
	analysis?: FishaudioPublicAgentAnalysisPatchInput | null;
	guardrails?: FishaudioPublicAgentGuardrailsPatchInput | null;
	context?: FishaudioPublicAgentContextPatchInput | null;
	llm?: FishaudioPublicAgentLLMPatchInput | null;
	/** Default values for the {{placeholders}} in the configured text, used when the session supplies none (the map replaces as a whole), and on_missing for a placeholder with neither: keep leaves it as written (default), empty renders it as empty text, reject refuses the session. */
	variables?: FishaudioPublicAgentVariablesPatchInput | null;
};

export type FishaudioPublicAgentContextPatchInput = {
	current_time?: boolean | null;
};

export type FishaudioPublicAgentConversationPatchInput = {
	max_duration_seconds?: number | null;
	response_wait_ms?: number | null;
	eagerness?: 'relaxed' | 'balanced' | 'eager' | null;
	response_max_wait_ms?: number | null;
	interruptible?: boolean | null;
	/** How much caller speech counts as an interruption while the agent speaks. With `low` the agent stops only for a firm, worded interjection and talks through background noise and short acknowledgements. `balanced` (default) interrupts on normal speech. With `high` the agent stops on the caller's… */
	interruption_sensitivity?: 'low' | 'balanced' | 'high' | 'immediate' | null;
	interruption_ignore_phrases?: Array<string> | null;
	/** The agent's backchannels: a short "mm-hmm" or "okay" when the caller pauses. Applies to speech engines that backchannel, which is live3 today, and is ignored on the others. Fields you leave out keep their value. */
	backchannel?: FishaudioAgentBackchannelPatchInput | null;
	speculative_response?: boolean | null;
	/** Silence follow-ups: whether the agent speaks up while the caller stays silent, when, what it says, and what happens after the last follow-up. Fields you send replace the stored value, fields you leave out are kept. */
	reengage?: FishaudioAgentReengagePatchInput | null;
	hangup_after_seconds?: number | null;
	/** What the agent says before a silence hangup. `off` (default) hangs up without a word, `generated` says a short goodbye, `fixed` says hangup_farewell_message. A `fixed` mode with an empty message falls back to `generated`. If the caller speaks during the goodbye, the call goes on. */
	hangup_farewell_mode?: 'generated' | 'fixed' | 'off' | null;
	/** The goodbye said verbatim in the `fixed` hangup_farewell_mode, at most 500 characters. `{{variable}}` placeholders are filled in for each session. "" clears it. */
	hangup_farewell_message?: string | null;
	record_audio?: boolean | null;
	timezone?: string | null;
	transfer_destinations?: Array<FishaudioAgentTransferDestinationPatchInput> | null;
	transfer_refuse_questions?: boolean | null;
	outbound?: FishaudioAgentOutboundPatchInput | null;
	keypad_menu?: FishaudioAgentKeypadMenuPatchInput | null;
	keypad_input?: FishaudioAgentKeypadInputPatchInput | null;
	/** Echo guard. For the first 3 seconds after the agent first starts talking in a call, the caller cannot interrupt it and anything the caller says while the agent is talking is not heard. This stops the agent's own voice, echoing back from a speakerphone or laptop, from cutting it off. Per channel:… */
	echo_guard?: FishaudioAgentEchoGuardPatchInput | null;
	/** Turn detector: how the agent decides the caller has finished speaking, so it can answer. Applies to agents whose `voice.engine` is `fish_tts`. It has no effect when `asr.model` is a Fish realtime model (`fish_audio:transcribe-stream-1` or `fish_audio:transcribe-stream-2`), which detects the end… */
	turn_detector?: FishaudioAgentTurnDetectorPatchInput | null;
};

export type FishaudioPublicAgentGuardrailsPatchInput = {
	focus?: boolean | null;
	manipulation?: boolean | null;
	pre_tool_speech?: boolean | null;
};

export type FishaudioPublicAgentKnowledgeBasePatchInput = {
	/** Whether the agent retrieves from its attached sources. Defaults to true when omitted alongside a non-empty knowledge_source_ids; send false explicitly to attach sources without using them yet. */
	enabled?: boolean | null;
	/** Replaces the attached knowledge sources wholesale. Every id must be an existing knowledge source visible to the agent, else 422. */
	knowledge_source_ids?: Array<string> | null;
};

export type FishaudioPublicAgentLLMCustomConfigInput = {
	base_url: string;
	model: string;
	/** Sent to your endpoint as the Authorization bearer token; write-only, reads return null. Required when introducing `custom`; omit to keep the stored key when updating. */
	api_key?: string | null;
	/** Extra headers sent on every request to your endpoint, such as `x-vercel-protection-bypass`. Reads return the stored map. Omit to keep the stored headers, `{}` clears them. */
	headers?: Record<string, string> | null;
};

export type FishaudioPublicAgentLLMFallbackInput = {
	mode: 'platform' | 'manual' | 'off';
	/** Fallback models in order, 1 to 3. Only with mode `manual`. */
	models?: Array<FishaudioPublicAgentLLMFallbackModelInput> | null;
	/** The agent's own model's timeouts. Only with mode `manual`. */
	primary?: FishaudioAgentLLMTimeoutsPayloadInput | null;
};

export type FishaudioPublicAgentLLMFallbackModelInput = {
	model?:
		| 'google/gemini-3.5-flash-lite'
		| 'google/gemini-3.6-flash'
		| 'google/gemini-3.8-flash'
		| 'google/gemini-3.6-flash-priority'
		| 'google/gemini-3.8-flash-priority'
		| 'google/gemini-3.5-flash-lite-priority'
		| 'google/gemini-4-hydrogen'
		| 'google/gemini-4-neon'
		| 'google/gemini-4-hydrogen-priority'
		| 'google/gemini-4-neon-priority'
		| 'google/gemini-2.5-flash'
		| 'google/gemma-4-26b-a4b-it'
		| 'anthropic/claude-haiku-4.5'
		| 'anthropic/claude-sonnet-4.6'
		| 'anthropic/claude-sonnet-5.5'
		| 'anthropic/claude-opus-5.5'
		| 'anthropic/claude-fable-5.1'
		| 'anthropic/claude-fable-5.2'
		| 'openai/gpt-5.6-luna'
		| 'openai/gpt-6-luna'
		| 'openai/gpt-5'
		| 'openai/gpt-6.1-sol'
		| 'openai/gpt-6.1-terra'
		| 'openai/gpt-6-astra'
		| 'openai/gpt-6.2-sol'
		| 'openai/gpt-4o'
		| 'openai/gpt-4.1'
		| 'openai/gpt-5.6-luna-fast'
		| 'openai/gpt-6-luna-fast'
		| 'openai/gpt-6.1-terra-fast'
		| 'openai/gpt-6.1-sol-fast'
		| 'openai/gpt-6-astra-fast'
		| 'openai/gpt-6.2-sol-fast'
		| 'openai/gpt-4o-fast'
		| 'openai/gpt-4.1-fast'
		| null;
	/** A customer endpoint, with the same rules as `llm.custom`. Omit `api_key` to keep the stored key of the fallback with the same `base_url` and `model`. */
	custom?: FishaudioPublicAgentLLMCustomConfigInput | null;
	/** Milliseconds the model gets to start its reply (first text or tool call). Past it, the reply moves to the next fallback model. Not set: defaults to 5000 ms (5 seconds). */
	ttft_timeout_ms?: number | null;
	/** Milliseconds the model gets to finish its reply. Past it, a reply nothing of which was spoken yet moves to the next fallback model; one already being spoken fails like any failed reply. At least `ttft_timeout_ms` when both are set. Not set: no limit. */
	total_timeout_ms?: number | null;
	/** First entry only: request this model together with the agent's own model. Both requests bill their tokens. */
	parallel?: FishaudioAgentLLMParallelPayloadInput | null;
};

export type FishaudioPublicAgentLLMPatchInput = {
	model?:
		| 'google/gemini-3.5-flash-lite'
		| 'google/gemini-3.6-flash'
		| 'google/gemini-3.8-flash'
		| 'google/gemini-3.6-flash-priority'
		| 'google/gemini-3.8-flash-priority'
		| 'google/gemini-3.5-flash-lite-priority'
		| 'google/gemini-4-hydrogen'
		| 'google/gemini-4-neon'
		| 'google/gemini-4-hydrogen-priority'
		| 'google/gemini-4-neon-priority'
		| 'google/gemini-2.5-flash'
		| 'google/gemma-4-26b-a4b-it'
		| 'anthropic/claude-haiku-4.5'
		| 'anthropic/claude-sonnet-4.6'
		| 'anthropic/claude-sonnet-5.5'
		| 'anthropic/claude-opus-5.5'
		| 'anthropic/claude-fable-5.1'
		| 'anthropic/claude-fable-5.2'
		| 'openai/gpt-5.6-luna'
		| 'openai/gpt-6-luna'
		| 'openai/gpt-5'
		| 'openai/gpt-6.1-sol'
		| 'openai/gpt-6.1-terra'
		| 'openai/gpt-6-astra'
		| 'openai/gpt-6.2-sol'
		| 'openai/gpt-4o'
		| 'openai/gpt-4.1'
		| 'openai/gpt-5.6-luna-fast'
		| 'openai/gpt-6-luna-fast'
		| 'openai/gpt-6.1-terra-fast'
		| 'openai/gpt-6.1-sol-fast'
		| 'openai/gpt-6-astra-fast'
		| 'openai/gpt-6.2-sol-fast'
		| 'openai/gpt-4o-fast'
		| 'openai/gpt-4.1-fast'
		| null;
	/** Your own OpenAI-compatible endpoint; mutually exclusive with `model`, explicit null reverts to the platform model. */
	custom?: FishaudioPublicAgentLLMCustomConfigInput | null;
	/** What the agent tries after its model fails. `platform` (default): the platform's built-in fallback for platform models, none for `custom`. `manual`: `models` in order. `off`: no other model. Replaces the whole fallback; null means `platform`. */
	fallback?: FishaudioPublicAgentLLMFallbackInput | null;
};

export type FishaudioPublicAgentPromptPatchInput = {
	/** Limited to 64000 tokens (o200k_base), 32000 when `llm.model` is `google/gemma-4-26b-a4b-it`; keeping it under 2000 tokens is recommended for latency and cost. */
	system_prompt?: string | null;
	first_message_mode?: 'off' | 'fixed' | 'prompt' | null;
	first_message?: string | null;
	first_message_prompt?: string | null;
	/** When the opener plays. `agent_first` (default): the agent speaks as soon as the call connects. `wait_for_caller`: the agent waits for the caller to speak first and plays the opener anyway once `first_message_max_wait_ms` has passed. `wait_for_caller` needs a `fixed` or `prompt` opener: with… */
	first_message_start?: 'agent_first' | 'wait_for_caller' | null;
	/** Milliseconds (1000-5000, default 3000) a `wait_for_caller` agent waits before it speaks anyway. Stored but has no effect while `first_message_start` is `agent_first`. */
	first_message_max_wait_ms?: number | null;
	/** Whether the caller can cut the opener off. `true`: interruptible. `false`: protected, the opener always plays to the end and what the caller says meanwhile is dropped, not answered afterwards. `null` or omitted (default): interruptible, the same as `true`. It does not follow… */
	first_message_interruptible?: boolean | null;
};

export type FishaudioPublicAgentToolsPatchInput = {
	enabled?: boolean | null;
	/** Replaces the attached tool set wholesale. Every id must be an existing tool in the agent's workspace, else 422. */
	tool_ids?: Array<string> | null;
	system_tools?: FishaudioPublicSystemToolsPatchInput | null;
};

export type FishaudioPublicAgentVariablesPatchInput = {
	defaults?: Record<string, string | number | boolean> | null;
	on_missing?: 'keep' | 'empty' | 'reject' | null;
};

export type FishaudioPublicAgentVoicePatchInput = {
	/** The agent's voice: a Voice Library voice or one of your clones by id, or with engine live3 one of the speech model's own voices by its lowercase name (clara, nora, owen, marco, milo, jonah, harper, patricia, and for the DT situation maddie, ethan, tyler, brianna). A name is rejected while the… */
	voice_id?: string | null;
	speaking_language?:
		| 'en'
		| 'ja'
		| 'zh'
		| 'ko'
		| 'es'
		| 'fr'
		| 'de'
		| 'pt'
		| 'it'
		| 'nl'
		| 'ar'
		| 'hi'
		| 'id'
		| 'tr'
		| 'ru'
		| 'bg'
		| 'sr'
		| 'hr'
		| 'cs'
		| 'sk'
		| 'pl'
		| 'uk'
		| 'ro'
		| 'hu'
		| 'el'
		| 'sv'
		| 'da'
		| 'no'
		| 'fi'
		| 'et'
		| 'lv'
		| 'lt'
		| 'ca'
		| 'he'
		| 'fa'
		| 'ur'
		| 'kk'
		| 'ka'
		| 'hy'
		| 'bn'
		| 'ta'
		| 'te'
		| 'kn'
		| 'mr'
		| 'gu'
		| 'pa'
		| 'ne'
		| 'th'
		| 'vi'
		| 'ms'
		| 'tl'
		| 'af'
		| null;
	expressive?: boolean | null;
	speed?: number | null;
	tts_model?: 's2.1-pro' | 'drama-3' | 's3-pro' | null;
	/** Speech engine. live3 (the default for new agents) puts the Fish full-duplex speech model on the call: it listens while it speaks and takes turns on its own. It speaks English, and in a Voice Library voice or a clone also Japanese, Chinese, Korean, Spanish, French, German and Portuguese (ja, zh,… */
	engine?: 'fish_tts' | 'live3' | null;
	/** live3 only. The situation the speech model speaks in: P2 (phone support), DT (drive-thru) or AIR (airline). Empty: the default. Ignored on fish_tts. */
	live3_prompt?: string | null;
	/** How the agent's voice sounds on web calls (the console test call, the widget, the SDK). none (default): the clean voice. phone: a handset line, the 300 to 3400 Hz band with the codec's grain. intercom: a small overdriven speaker, as at a drive-thru order post or a door intercom. Phone and… */
	effect?: 'none' | 'phone' | 'intercom' | null;
	pronunciation_dictionary_ids?: Array<string> | null;
	/** A looping ambience the worker mixes under the agent's voice. volume is the ambience's gain relative to the agent's voice, 0–1 (default 0.15). custom_asset_id names an uploaded clip (POST /agent/background-sounds) and is required with preset "custom", refused otherwise. Replaces the whole object;… */
	background_sound?: FishaudioAgentBackgroundSoundPayloadInput | null;
};

export type FishaudioPublicAgentWebhooksPatchInput = {
	/** Pre-call webhook for inbound phone calls: called while the call is being set up; the response's dynamic_variables render into the published prompt before the agent speaks. An explicit null removes it. Takes effect after the next publish. */
	conversation_init?: FishaudioPublicConversationInitWebhookPayloadInput | null;
	/** Up to 5 endpoints, each receiving every post-call event. Replaces the configured list wholesale; a single object is still accepted and is stored as a one-element list, and null (or an empty list) clears every endpoint. URLs must be unique. */
	post_call?: Array<FishaudioPublicPostCallWebhookPayloadInput> | null;
};

export type FishaudioPublicConversationInitWebhookPayloadInput = {
	url: string;
	/** Optional HMAC-SHA256 signing secret (X-Fish-Webhook-Signature). Write-only: reads report `has_secret` instead of the value. Omit it (or send null) to keep the secret already stored for the same url; send an empty string to remove it. */
	secret?: string | null;
	/** Secret rotation. When `secret` replaces the stored secret, the replaced one keeps signing as a second `v1` for this many seconds (at most 7 days), so your endpoint can switch without dropping a delivery. Omit it to switch at once. With the secret kept, 0 ends an open rotation window and any… */
	keep_previous_secret_for_seconds?: number | null;
	/** How long the platform waits for the endpoint before connecting the call without variables. */
	timeout_seconds?: number;
};

export type FishaudioPublicPostCallWebhookPayloadInput = {
	url: string;
	/** Optional HMAC-SHA256 signing secret (X-Fish-Webhook-Signature). Write-only: reads report `has_secret` instead of the value. Omit it (or send null) to keep the secret already stored for the same url; send an empty string to remove it. */
	secret?: string | null;
	/** Secret rotation. When `secret` replaces the stored secret, the replaced one keeps signing as a second `v1` for this many seconds (at most 7 days), so your endpoint can switch without dropping a delivery. Omit it to switch at once. With the secret kept, 0 ends an open rotation window and any… */
	keep_previous_secret_for_seconds?: number | null;
};

export type FishaudioPublicPressKeysPatchInput = {
	/** When true, the agent gets two tools on outbound phone calls. `_press_keys` presses phone keys to get through an automated phone menu, and `_skip_turn` stays silent for a turn while a menu or a hold message plays. An agent test on the `phone_outbound` channel has them as well. Inbound calls and… */
	enabled?: boolean | null;
};

export type FishaudioPublicSystemToolsPatchInput = {
	hang_up_call?: boolean | null;
	hang_up_call_farewell_mode?: 'generated' | 'fixed' | 'off' | null;
	hang_up_call_farewell_message?: string | null;
	hang_up_call_refuse_questions?: boolean | null;
	/** Beta. Key presses on outbound phone calls, for calls that reach an automated phone menu before a person. The fields sent are written, the others stay as they are. */
	press_keys?: FishaudioPublicPressKeysPatchInput | null;
};

/** A header on the PATCH request: same as the create payload except that `value` may be null. */
export type FishaudioPublicToolHeaderInputInput = {
	name: string;
	/** Header value, always present. A string sets the value (up to 4000 characters, may contain `{{variables}}`); an empty string clears it; null keeps the value already stored for the header with the same name (case-insensitive) and kind, so a header read back from Get Tool with `value: null` can be… */
	value: string | null;
	kind?: 'custom' | 'authorization_bearer' | 'authorization_basic';
};

/** Partial update of a WhatsApp number's switches: a key you send changes, a key you omit (or send as `null`) keeps its value. */
export type FishaudioPublicWhatsAppSettingsPayloadInput = {
	/** Turn calling on or off. Also applied at Meta, so it can fail with 502 or 503, and returns 409 while the WhatsApp account is not `active`. */
	calling_enabled?: boolean | null;
	/** Turn text-message replies on or off. */
	messaging_enabled?: boolean | null;
	/** Reply with voice notes (`true`) or text (`false`). */
	audio_reply_enabled?: boolean | null;
	/** Show or hide the typing indicator. */
	typing_indicator_enabled?: boolean | null;
};

/** A voice sample with its transcript, used for zero-shot voice cloning. The model will attempt to match the voice characteristics from the audio sample. */
export type FishaudioReferenceAudioInput = {
	/** Raw audio bytes of the voice sample. Supported formats: WAV, MP3, FLAC. For best results, use 10-30 seconds of clear speech with minimal background noise. */
	audio: FileInput;
	/** The exact transcript of what is spoken in the audio sample. Accuracy is important for voice cloning quality. */
	text: string;
};

export type FishaudioVendorJsonValueInput = FishaudioJsonValue;

export type FishaudioASRSegment = {
	text?: string | null;
	start?: number | null;
	end?: number | null;
};

export type FishaudioAgentAnalysisConfig = {
	summary?: FishaudioAgentAnalysisSummaryConfig | null;
	data_fields?: Array<FishaudioAgentAnalysisDataField> | null;
	criteria?: Array<FishaudioAgentAnalysisCriterion> | null;
};

export type FishaudioAgentAnalysisCriterion = {
	name?: string | null;
	description?: string | null;
};

export type FishaudioAgentAnalysisDataField = {
	name?: string | null;
	type?: string | null;
	description?: string | null;
	enum_options?: Array<string> | null;
};

export type FishaudioAgentAnalysisSummaryConfig = {
	enabled?: boolean | null;
	prompt?: string | null;
	language?: string | null;
};

/** The agent's own backchannels, on a speech engine that makes them. Named for what the agent does, not for the engine, so the next engine that backchannels reads the same object. */
export type FishaudioAgentBackchannelConfig = {
	/** Whether the agent backchannels. Default true. false turns them off: the agent may still add one now and then, and the first sound after the caller stops can come a little later. */
	enabled?: boolean | null;
	/** How readily the agent backchannels, a whole number from 1 (rarely) to 10 (at nearly every pause). null (default): the speech engine's own setting, 6 on live3. Send null to go back to it. Not used while enabled is false. */
	strength?: number | null;
};

/** Stored/read shape. Lenient like the rest of voice: a broken shape (a pairing a later write could never produce) reads as off rather than raising, so a row never fails to load. An asset later soft-deleted is not a broken shape — the session build drops it and logs a warning, this config keeps… */
export type FishaudioAgentBackgroundSoundConfig = {
	preset?: string | null;
	volume?: number | null;
	custom_asset_id?: string | null;
};

export type FishaudioAgentBackgroundSoundEntity = {
	_id?: string | null;
	name?: string | null;
	duration_seconds?: number | null;
	size_bytes?: number | null;
	created_at?: string | null;
};

/** Facts the platform tells the agent on its own, one switch per fact. The same mechanism as a guardrail with the opposite sign: a guardrail is a prompt addition that constrains, a context switch is one that informs. */
export type FishaudioAgentContextConfig = {
	current_time?: boolean | null;
};

export type FishaudioAgentConversationConfig = {
	max_duration_seconds?: number | null;
	response_wait_ms?: number | null;
	eagerness?: string | null;
	response_max_wait_ms?: number | null;
	interruptible?: boolean | null;
	/** How much caller speech counts as an interruption while the agent speaks. With `low` the agent stops only for a firm, worded interjection and talks through background noise and short acknowledgements. `balanced` (default) interrupts on normal speech. With `high` the agent stops on the caller's… */
	interruption_sensitivity?: string | null;
	interruption_ignore_phrases?: Array<string> | null;
	/** The agent's backchannels: a short "mm-hmm" or "okay" when the caller pauses. Applies to speech engines that backchannel, which is live3 today, and is ignored on the others. */
	backchannel?: FishaudioAgentBackchannelConfig | null;
	speculative_response?: boolean | null;
	/** Silence follow-ups: whether the agent speaks up while the caller stays silent, when, what it says, and what happens after the last follow-up. */
	reengage?: FishaudioAgentReengageConfig | null;
	hangup_after_seconds?: number | null;
	/** What the agent says before a silence hangup. `off` (default) hangs up without a word, `generated` says a short goodbye, `fixed` says hangup_farewell_message. A `fixed` mode with an empty message falls back to `generated`. If the caller speaks during the goodbye, the call goes on. */
	hangup_farewell_mode?: string | null;
	/** The goodbye said verbatim in the `fixed` hangup_farewell_mode, at most 500 characters. `{{variable}}` placeholders are filled in for each session. "" clears it. */
	hangup_farewell_message?: string | null;
	record_audio?: boolean | null;
	timezone?: string | null;
	transfer_destinations?: Array<FishaudioAgentTransferDestination> | null;
	transfer_refuse_questions?: boolean | null;
	outbound?: FishaudioAgentOutboundConfig | null;
	keypad_menu?: FishaudioAgentKeypadMenu | null;
	keypad_input?: FishaudioAgentKeypadInput | null;
	/** Echo guard. For the first 3 seconds after the agent first starts talking in a call, the caller cannot interrupt it and anything the caller says while the agent is talking is not heard. This stops the agent's own voice, echoing back from a speakerphone or laptop, from cutting it off. Per channel:… */
	echo_guard?: FishaudioAgentEchoGuard | null;
	/** Turn detector: how the agent decides the caller has finished speaking, so it can answer. Applies to agents whose `voice.engine` is `fish_tts`. It has no effect when `asr.model` is a Fish realtime model (`fish_audio:transcribe-stream-1` or `fish_audio:transcribe-stream-2`), which detects the end… */
	turn_detector?: FishaudioAgentTurnDetector | null;
};

/** Echo guard per call channel: true on, false off, null uses the default. */
export type FishaudioAgentEchoGuard = {
	/** Voice calls in a browser or app (web widget, SDK, test calls). Null uses the default (on). */
	web_voice?: boolean | null;
	/** Inbound phone calls. Null uses the default (on). */
	phone_inbound?: boolean | null;
	/** Outbound phone calls. Null uses the default (off). */
	phone_outbound?: boolean | null;
};

export type FishaudioAgentGuardrailsConfig = {
	focus?: boolean | null;
	manipulation?: boolean | null;
	pre_tool_speech?: boolean | null;
};

export type FishaudioAgentImageAvatar = {
	type?: string | null;
	/** HTTPS image URL displayed in place of the default avatar (`https://` only, no embedded credentials or whitespace, up to 2,048 characters). */
	url?: string | null;
};

/** Keypad input for phone calls: digits the caller types during the conversation reach the agent as one user turn, ended by `terminator` or by a pause of `inter_digit_timeout_seconds` (`none`: the pause only). */
export type FishaudioAgentKeypadInput = {
	enabled?: boolean | null;
	terminator?: string | null;
	inter_digit_timeout_seconds?: number | null;
};

/** Keypad menu for inbound phone calls. Before the agent's first turn it speaks `prompt` in the agent's voice, collects one key press (or, with `accept_speech`, the option's value said aloud) and stores the chosen option's `value` in the dynamic variable named by `variable`. The system prompt,… */
export type FishaudioAgentKeypadMenu = {
	enabled?: boolean | null;
	prompt?: string | null;
	options?: Array<FishaudioAgentKeypadMenuOption> | null;
	accept_speech?: boolean | null;
	variable?: string | null;
	no_input_timeout_seconds?: number | null;
	max_attempts?: number | null;
	retry_message?: string | null;
	fallback_value?: string | null;
};

export type FishaudioAgentKeypadMenuOption = {
	key?: string | null;
	value?: string | null;
};

export type FishaudioAgentLLMConfigRedacted = {
	model?: string | null;
	custom?: FishaudioAgentLLMCustomConfigRedacted | null;
	fallback?: FishaudioAgentLLMFallbackRedacted | null;
};

/** Read entity: the stored api_key never leaves the collection. The headers read back as stored, like the non-credential headers of a webhook tool. */
export type FishaudioAgentLLMCustomConfigRedacted = {
	base_url?: string | null;
	model?: string | null;
	api_key?: null;
	headers?: Record<string, string> | null;
};

export type FishaudioAgentLLMFallbackModelRedacted = {
	model?: string | null;
	custom?: FishaudioAgentLLMCustomConfigRedacted | null;
	ttft_timeout_ms?: number | null;
	total_timeout_ms?: number | null;
	parallel?: FishaudioAgentLLMParallel | null;
};

export type FishaudioAgentLLMFallbackRedacted = {
	mode?: string | null;
	models?: Array<FishaudioAgentLLMFallbackModelRedacted> | null;
	primary?: FishaudioAgentLLMTimeouts | null;
};

export type FishaudioAgentLLMParallel = {
	kick_in_ms?: number | null;
};

/** How long one model gets per reply (manual only), read model. */
export type FishaudioAgentLLMTimeouts = {
	ttft_timeout_ms?: number | null;
	total_timeout_ms?: number | null;
};

export type FishaudioAgentOrbAvatar = {
	type?: string | null;
	/** Primary orb gradient color as a 6-digit hex value (e.g. `#7cc4ff`). */
	color_1?: string | null;
	/** Secondary orb gradient color as a 6-digit hex value (e.g. `#0a3f8f`). */
	color_2?: string | null;
};

/** Settings for outbound phone calls. `voicemail_detection` is the one in use. `amd_enabled` and `voicemail` are deprecated (2026-09-07), kept for compatibility only, and no longer change call behavior. */
export type FishaudioAgentOutboundConfig = {
	amd_enabled?: boolean | null;
	voicemail?: FishaudioAgentOutboundVoicemailConfig | null;
	/** Voicemail detection on outbound phone calls. When it is on and the call reaches a voicemail greeting, the agent does what `action` says. A call screener, a phone menu or a hold queue is not voicemail and does not trigger it. Inbound calls and web and API sessions ignore it. */
	voicemail_detection?: FishaudioAgentVoicemailDetectionConfig | null;
};

/** Deprecated (2026-09-07): answering-machine detection was removed from the call runtime, so voicemail actions never fire. The node is still accepted and stored so existing configs and API callers keep working; the worker no longer receives it. */
export type FishaudioAgentOutboundVoicemailConfig = {
	action?: string | null;
	message?: string | null;
};

export type FishaudioAgentPressKeysConfig = {
	/** When true, the agent gets two tools on outbound phone calls. `_press_keys` presses phone keys to get through an automated phone menu, and `_skip_turn` stays silent for a turn while a menu or a hold message plays. An agent test on the `phone_outbound` channel has them as well. Inbound calls and… */
	enabled?: boolean | null;
};

/** The prompt section as a read returns it: the opener's interruption choice is always `true` or `false`. Nothing is stored for it (a stored `null` and a row from before the field both read `true`), so a write and the config hash are untouched. */
export type FishaudioAgentPromptConfigView = {
	system_prompt?: string | null;
	first_message_mode?: string | null;
	first_message?: string | null;
	first_message_prompt?: string | null;
	/** When the opener plays. `agent_first` (default): the agent speaks as soon as the call connects. `wait_for_caller`: the agent waits for the caller to speak first and plays the opener anyway once `first_message_max_wait_ms` has passed. `wait_for_caller` needs a `fixed` or `prompt` opener: with… */
	first_message_start?: string | null;
	/** Milliseconds (1000-5000, default 3000) a `wait_for_caller` agent waits before it speaks anyway. Stored but has no effect while `first_message_start` is `agent_first`. */
	first_message_max_wait_ms?: number | null;
	/** Whether the caller can cut the opener off. `true`: interruptible. `false`: protected, the opener always plays to the end and what the caller says meanwhile is dropped, not answered afterwards. `null` or omitted (default): interruptible, the same as `true`. It does not follow… */
	first_message_interruptible?: boolean | null;
};

/** Silence follow-ups. The defaults are the legacy values, what the runtime did before the object existed, so a stored config without it keeps that behavior. New agents are created with NEW_AGENT_REENGAGE. The default factories keep the legacy values out of the public schema. */
export type FishaudioAgentReengageConfig = {
	/** Whether the agent follows up when the caller stays silent (default false). `steps` sets when and what it says. Turning this off keeps the steps. */
	enabled?: boolean | null;
	/** The follow-ups the agent makes while the caller stays silent, in order, 1 to 10 steps. Used only while `enabled` is true. A new agent starts with two steps, after 8 and 10 seconds. When the caller speaks, the sequence starts over from the first step. Agents created before these settings existed… */
	steps?: Array<FishaudioAgentReengageStep> | null;
	/** What happens when the last follow-up goes unanswered. `wait` (what a new agent starts with): the agent stays quiet until hangup_after_seconds ends the call. `hangup`: the agent hangs up after `exhausted_after_seconds` more seconds of silence. hangup_farewell_mode applies to either hangup. Agents… */
	exhausted_action?: string | null;
	/** Seconds of silence after the last follow-up before the agent hangs up, 3 to 600 seconds (default 10). Used only when `exhausted_action` is `hangup`. */
	exhausted_after_seconds?: number | null;
};

/** One follow-up while the caller stays silent. */
export type FishaudioAgentReengageStep = {
	/** Seconds of silence, counted from the end of what the agent last said, before this follow-up, 3 to 600 seconds. */
	after_seconds?: number | null;
	/** Text the agent says word for word as this follow-up, at most 500 characters. `{{variable}}` placeholders are filled in for each session. "" (default) lets the agent word the follow-up itself. */
	message?: string | null;
};

export type FishaudioAgentSessionAnalysisCriterionResult = {
	name?: string | null;
	result?: string | null;
	rationale?: string | null;
};

export type FishaudioAgentSessionAnalysisDataValue = {
	name?: string | null;
	type?: string | null;
	value?: (boolean | number | string) | null;
	rationale?: string | null;
};

/** The post-call analysis of the session. */
export type FishaudioAgentSessionAnalysisResult = {
	status?: string | null;
	summary?: string | null;
	data?: Array<FishaudioAgentSessionAnalysisDataValue> | null;
	criteria_results?: Array<FishaudioAgentSessionAnalysisCriterionResult> | null;
	/** error: why the analysis failed. Null for every other status. */
	error?: string | null;
	/** True when the transcript still looked cut short after the analysis waited for it, so the summary, data and criteria may rest on an incomplete conversation. Can be true for completed and skipped. */
	transcript_incomplete?: boolean | null;
	/** When the analysis finished, as an RFC 3339 timestamp in UTC, for example `2026-07-20T06:05:07.250000Z`. Null while it has not finished. */
	finished_at?: string | null;
};

/** One time the session did not speak with the speech engine or the voice its agent is set up with. `from` is what it was set up with, `to` is what spoke instead. - unsupported_language: the speech engine does not speak the session's language in the agent's voice, so the whole session was spoken by… */
export type FishaudioAgentSessionEngineFallback = {
	occurred_at?: string | null;
	from?: FishaudioAgentSessionEngineRef | null;
	to?: FishaudioAgentSessionEngineRef | null;
	reason?: string | null;
	detail?: string | null;
	message?: string | null;
};

/** What a session speaks with, in the terms of the agent's `voice` settings. */
export type FishaudioAgentSessionEngineRef = {
	engine?: string | null;
	tts_model?: string | null;
	voice_id?: string | null;
};

/** How the keypad menu of an inbound phone call ended. `outcome` is `selected` when the caller chose an option, `no_input` or `no_match` when no attempt got a valid choice (the last one had no input, or input matching no option), and `skipped` when the menu could not run (a resumed conversation or… */
export type FishaudioAgentSessionKeypadMenu = {
	outcome?: string | null;
	variable?: string | null;
	value?: string | null;
	key?: string | null;
	input?: string | null;
	attempts?: number | null;
	completed_at?: string | null;
};

/** First-response latency of one turn, in whole milliseconds; null when it could not be measured. */
export type FishaudioAgentSessionLatencySummary = {
	/** Delay of the end-of-utterance decision. */
	eou_ms?: number | null;
	/** LLM time to first token. */
	llm_ms?: number | null;
	/** Speech synthesis time to first audio byte. */
	tts_ms?: number | null;
	/** From the caller finishing speaking to the first agent audio. */
	voice_to_voice_ms?: number | null;
};

export type FishaudioAgentSessionLlmCustomRef = {
	base_url?: string | null;
	model?: string | null;
};

/** One failed reply from the customer's own LLM endpoint, after the platform's single retry within the request, or one reply the model's provider refused (a platform model's included). - http_error: the endpoint answered with a non-2xx status. - timeout: no response within the request timeout. -… */
export type FishaudioAgentSessionLlmEndpointError = {
	occurred_at?: string | null;
	turn_id?: number | null;
	type?: string | null;
	reason?: string | null;
	status_code?: number | null;
	response_body?: string | null;
	duration_ms?: number | null;
	consecutive_failures?: number | null;
};

/** One move of a reply to another model. - error: the model failed the request. - timeout: no reply within the platform's own time limit (outside manual; in manual every model has a first-token limit, 5 seconds when not set). - ttft_timeout: no first token within the model's `ttft_timeout_ms`. -… */
export type FishaudioAgentSessionLlmFallback = {
	occurred_at?: string | null;
	turn_id?: number | null;
	from?: FishaudioAgentSessionLlmModelRef | null;
	to?: FishaudioAgentSessionLlmModelRef | null;
	reason?: string | null;
};

/** A model as the agent config names it: a platform model id in `model`, or a customer endpoint in `custom` (never its key). */
export type FishaudioAgentSessionLlmModelRef = {
	model?: string | null;
	custom?: FishaudioAgentSessionLlmCustomRef | null;
};

/** One transcript message; system messages never surface here. */
export type FishaudioAgentSessionMessageItem = {
	id?: string | null;
	runtime_message_id?: string | null;
	message_generation_id?: string | null;
	llm_usage?: FishaudioLLMMessageUsage | null;
	type?: string | null;
	role?: string | null;
	content?: string | null;
	input_medium?: string | null;
	fallback_reason?: string | null;
	answered_by_model?: FishaudioAgentSessionLlmModelRef | null;
	turn_id?: number | null;
	/** When the message was written to the session record, which is the order of the items. It is not when the message was said. An agent message is written once the agent has finished saying it, and a user message about a second after the user stopped speaking, once the platform has decided that their… */
	created_at?: string | null;
	/** When the message started to be said. Agent messages: the moment the platform began to play its first audio (for a reply sent as text, the moment its first text was sent). User messages: the first sound the platform heard in the user's turn. That can be several seconds before the words of the… */
	started_at?: string | null;
	/** When the message stopped being said. Agent messages: the end of its audio, which includes the short silence the voice leaves at the end (about half a second, up to a second after a very long reply), or the moment its sound stopped when the message was interrupted. On a session whose… */
	ended_at?: string | null;
	/** True when this assistant reply was cut off before it finished; `content` is then roughly the part that was spoken and may run a few words past the point where playback stopped. Null on complete replies, on user messages and on messages from before the field existed (it is never false). */
	interrupted?: boolean | null;
	/** What cut the reply off, set together with `interrupted`: `user_speech` (the caller talked over it), `user_message` (the user typed a message), `keypad` (a key press), `client` (your client sent an interrupt), `session_end` (the session ended mid-reply, for example the caller hung up). New values… */
	interrupted_by?: string | null;
};

export type FishaudioAgentSessionRecordingTrackEntity = {
	role?: string | null;
	status?: string | null;
	url?: string | null;
	expires_at?: string | null;
	duration_ms?: number | null;
	started_at?: string | null;
	ended_at?: string | null;
	error?: string | null;
	error_code?: string | null;
};

/** One stretch of a session that was billed at the silence rate. */
export type FishaudioAgentSessionSilenceWindow = {
	/** When the discount began, as an RFC 3339 timestamp in UTC: the moment neither side had spoken for 10 seconds, or the start of the billed seconds when the silence was already running. */
	started_at?: string | null;
	/** When it ended, as an RFC 3339 timestamp in UTC: the moment either side spoke again, or the end of the seconds billed at the agent rate (the end of the session, the agent leaving, or the moment a transfer connected the caller to a person). */
	ended_at?: string | null;
};

/** One list row: lifecycle facts only — the conversation timeline lives on the detail endpoint (Retell-style thin list). */
export type FishaudioAgentSessionSummary = {
	session_id?: string | null;
	agent_id?: string | null;
	agent_name?: string | null;
	name?: string | null;
	end_user_id?: string | null;
	status?: string | null;
	end_reason?: string | null;
	/** How the conversation went, derived from `status` and `end_reason`. Current values: `active` is still going; `resolved` ended normally, which does not mean the caller's problem was solved; `escalated` was transferred to a person; `missed` is a call nobody connected to, or one the caller left… */
	conversation_status?: string | null;
	/** Why an inbound phone call was refused before entering a session (when end_reason is call_rejected). Null on all other sessions. */
	rejection_reason?: string | null;
	/** Human-readable detail for rejection_reason when extra context is available, such as missing dynamic variable names or phone number status. Null when no extra context applies. Intended for display, wording is not guaranteed to stay stable. */
	rejection_detail?: string | null;
	source?: string | null;
	direction?: string | null;
	dial_status?: string | null;
	/** busy, no_answer and failed: the final SIP response code the carrier or your SIP trunk gave to the outbound dial. Null on an answered call and when it gave none. */
	dial_sip_status?: number | null;
	/** The reason text the carrier or your SIP trunk sent with dial_sip_status, verbatim, for example `Busy here`. Null when it sent none. */
	dial_sip_reason?: string | null;
	answered_by?: string | null;
	caller_number?: string | null;
	caller_id_withheld?: boolean | null;
	dialed_number?: string | null;
	sip_call_id?: string | null;
	call_sid?: string | null;
	timezone?: string | null;
	created_at?: string | null;
	started_at?: string | null;
	ended_at?: string | null;
	duration_seconds?: number | null;
	/** Seconds of the session that were billed at the silence rate: of every stretch in which neither side spoke, the part past its first 10 seconds. They are part of the billed agent seconds. Null when none were: the session had no such silence, is not billed yet, or is priced by an Enterprise… */
	silence_duration_seconds?: number | null;
	/** What the silence rate took off the session's bill, in USD as a decimal string with six decimals, for example `0.066500`: the price of silence_duration_seconds at the session's own agent minute, less what they were billed. Null whenever silence_duration_seconds is null. */
	silence_saved_amount?: string | null;
	participant_identity?: string | null;
	agent_participant_identity?: string | null;
	agent_joined_at?: string | null;
	metadata?: Record<string, FishaudioVendorJsonValue> | null;
	content_purged_at?: string | null;
	keypad_menu?: FishaudioAgentSessionKeypadMenu | null;
};

/** Tool invocation, mirroring the realtime `tool.started` event; `call_id` matches the SDK event's callId, so live UIs and history line up. */
export type FishaudioAgentSessionToolCallItem = {
	type?: string | null;
	call_id?: string | null;
	tool_name?: string | null;
	tool_source?: string | null;
	input?: string | null;
	/** Set when the agent made this tool call on a warm transfer's consult call, the call to the transfer destination while the caller is on hold. It is the `call_id` of that transfer item. Null for a tool call made in the conversation with the caller. */
	transfer_id?: string | null;
	turn_id?: number | null;
	created_at?: string | null;
};

/** A failed tool call's structured reason, beside the `error` string. Only `_transfer_call` fills it so far: `status_code` is then why the transfer did not connect (not_placed, busy, no_answer, declined, voicemail, ivr, hung_up, merge_failed or caller_hangup, the last when the caller hung up during… */
export type FishaudioAgentSessionToolErrorDetail = {
	status_code?: string | null;
	sip_status?: number | null;
	status_message?: string | null;
};

/** Tool outcome (`tool.completed`/`tool.failed` twin). A call that never resolved (session died mid-flight) has no result item. */
export type FishaudioAgentSessionToolResultItem = {
	type?: string | null;
	call_id?: string | null;
	tool_name?: string | null;
	tool_source?: string | null;
	status?: string | null;
	output?: string | null;
	output_truncated?: boolean | null;
	error?: string | null;
	error_detail?: FishaudioAgentSessionToolErrorDetail | null;
	rejected_by?: string | null;
	/** Set when the agent made this tool call on a warm transfer's consult call, the call to the transfer destination while the caller is on hold. It is the `call_id` of that transfer item. Null for a tool call made in the conversation with the caller. */
	transfer_id?: string | null;
	latency_ms?: number | null;
	turn_id?: number | null;
	created_at?: string | null;
};

/** One transfer attempt. `call_id` matches its `_transfer_call` tool_call item. A warm transfer's consult call (the caller on hold meanwhile) is in `messages`, never in the caller's message items. `merged` and `referred` succeeded, and `outcome` is null while the attempt runs. */
export type FishaudioAgentSessionTransferItem = {
	type?: string | null;
	call_id?: string | null;
	destination?: string | null;
	destination_type?: string | null;
	target?: string | null;
	mode?: string | null;
	warm_connect?: string | null;
	outcome?: string | null;
	/** dial_failed and refer_failed: the final SIP response code the carrier gave. Null when it gave none. */
	sip_status?: number | null;
	/** dial_failed and refer_failed: the reason text the carrier or SIP server sent with sip_status, verbatim, for example `Proxy Authentication Required`. Null when it sent none. */
	sip_reason?: string | null;
	/** dial_failed and refer_failed: why the transfer target could not be reached, classified from sip_status the same way as an outbound call's dial_status. */
	dial_status?: string | null;
	/** declined: the agent's summary of why the transfer target declined. Null when none was given. What they actually said is in messages. */
	decline_reason?: string | null;
	/** consult_closed: how the consult call ended before the caller was connected. Null when it cannot be told. */
	consult_end_reason?: string | null;
	hold_started_at?: string | null;
	hold_ended_at?: string | null;
	dial_started_at?: string | null;
	answered_at?: string | null;
	ended_at?: string | null;
	/** merged and referred: when the call between the caller and the transfer target ended. Null while it is still on. A cold transfer waits for the carrier's call record (up to about an hour) and stays null on imported SIP numbers. */
	transferred_call_ended_at?: string | null;
	/** merged and referred: how long the caller talked with the transfer target. Warm: from ended_at to transferred_call_ended_at. Cold: the carrier's call record, 0 when the target never really answered. */
	transferred_call_duration_seconds?: number | null;
	/** merged: how the call between the caller and the transfer target ended. caller_hangup: the caller hung up (on an outbound call, the person the agent called). transfer_target_hangup: the transfer target hung up. conversation_timeout: the call reached the agent's maximum call duration, counted from… */
	transferred_call_end_reason?: string | null;
	messages?: Array<FishaudioAgentSessionTransferMessage> | null;
	created_at?: string | null;
};

/** One line of a warm transfer's private consult call: `assistant` is the agent briefing, `transfer_target` the person it dialed. */
export type FishaudioAgentSessionTransferMessage = {
	role?: string | null;
	content?: string | null;
	/** When the line was written to the session record. An `assistant` line is written once the agent has finished saying it, so this is after the end of its speech: `started_at` is when the agent started to speak. */
	created_at?: string | null;
	/** `assistant` lines: when the agent started to say it on the consult call, the moment the platform began to play its first audio. Measure the wait between the transfer's `answered_at` and the agent's briefing to this time, not to `created_at`. Null on `transfer_target` lines and on sessions… */
	started_at?: string | null;
	/** `assistant` lines: when the agent stopped saying it, the end of its audio, which includes the short silence the voice leaves at the end (about half a second), or the moment its sound stopped when it was interrupted. Null in the same cases as `started_at`. */
	ended_at?: string | null;
};

/** A warm transfer's consult call, recorded apart from the caller, who was on hold meanwhile. `transfer_id` is the transfer item's `call_id`. */
export type FishaudioAgentSessionTransferRecordingEntity = {
	transfer_id?: string | null;
	status?: string | null;
	tracks?: Array<FishaudioAgentSessionRecordingTrackEntity> | null;
};

/** What the platform measured for one conversation turn. The turn's messages are in `items`, matched by `turn_id`. */
export type FishaudioAgentSessionTurn = {
	turn_id?: number | null;
	latency_summary?: FishaudioAgentSessionLatencySummary | null;
};

export type FishaudioAgentSystemToolsConfig = {
	hang_up_call?: boolean | null;
	hang_up_call_farewell_mode?: string | null;
	hang_up_call_farewell_message?: string | null;
	hang_up_call_refuse_questions?: boolean | null;
	/** Beta. Key presses on outbound phone calls, for calls that reach an automated phone menu before a person. */
	press_keys?: FishaudioAgentPressKeysConfig | null;
};

export type FishaudioAgentTestAssertionResult = {
	kind?: string | null;
	target?: string | null;
	tool_id?: string | null;
	tool_type?: string | null;
	passed?: boolean | null;
	detail?: string | null;
};

export type FishaudioAgentTestConditionResult = {
	name?: string | null;
	result?: string | null;
	rationale?: string | null;
};

/** The model that judges a `next_reply` or `simulation` test, and how much it reasons before its verdict. */
export type FishaudioAgentTestJudge = {
	/** One of the models `GET /v1/agent/llm-models` lists with `test_judge`. */
	model?: string | null;
	/** One of the levels `test_judge.reasoning_levels` lists for the model. Null reasons at the model's default level. */
	reasoning_level?: string | null;
};

/** Calls of one tool the test prepared no answer for. A run with a gap never passes cleanly: it fails with needs_review. */
export type FishaudioAgentTestMockGap = {
	tool_name?: string | null;
	tool_id?: string | null;
	tool_type?: string | null;
	source?: string | null;
	calls?: number | null;
};

/** How one tool argument is compared: exact string equality, a regular expression searched in the value, or mere presence. Regexes are JavaScript without flags, mock conditions run in the runtime as written and assertions are translated to Python for scoring. */
export type FishaudioAgentTestParamMatcher = {
	type?: string | null;
	value?: string | null;
};

/** Tool the runner should (or should not) observe on the next turn. A webhook or client tool is referenced by its library id, an integration tool by "<provider_key>:<tool_name>" (for example "google_calendar:create_event"), a system tool by its tool name (for example "_end_call"). `name` may be… */
export type FishaudioAgentTestReferencedTool = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	description?: string | null;
};

/** Deterministic checks run before the judge, no LLM involved. */
export type FishaudioAgentTestSimulationAssertions = {
	tool_calls?: Array<FishaudioAgentTestToolCallAssertion> | null;
	forbidden_tools?: Array<FishaudioAgentTestReferencedTool> | null;
	ended_by?: string | null;
};

export type FishaudioAgentTestSimulationConfig = {
	scenario?: string | null;
	max_turns?: number | null;
	success_conditions?: Array<FishaudioAgentTestSuccessCondition> | null;
	assertions?: FishaudioAgentTestSimulationAssertions | null;
	tool_mocks?: FishaudioAgentTestToolMocks | null;
	simulated_user_model?: string | null;
	repeat_count?: number | null;
	channel?: string | null;
	context?: FishaudioAgentTestSimulationContext | null;
};

/** The run's platform context switches, the agent config's `context` section for a test. Off so a date pinned in the prompt holds. */
export type FishaudioAgentTestSimulationContext = {
	current_time?: boolean | null;
};

/** The simulation run's result: what was said, what the agent called, the deterministic assertions and the judge's per-condition verdicts. */
export type FishaudioAgentTestSimulationResult = {
	transcript?: Array<FishaudioAgentTestTranscriptMessage> | null;
	tool_calls?: Array<FishaudioAgentTestToolCallRecord> | null;
	assertions?: Array<FishaudioAgentTestAssertionResult> | null;
	conditions?: Array<FishaudioAgentTestConditionResult> | null;
	summary?: string | null;
	passed?: boolean | null;
	llm_endpoint_errors?: Array<FishaudioAgentSessionLlmEndpointError> | null;
	llm_fallbacks?: Array<FishaudioAgentSessionLlmFallback> | null;
};

/** One natural-language criterion the judge scores on the whole conversation. */
export type FishaudioAgentTestSuccessCondition = {
	name?: string | null;
	description?: string | null;
};

/** The agent must have called this tool, optionally with matching arguments, between min_calls and max_calls times (calls that match). */
export type FishaudioAgentTestToolCallAssertion = {
	tool?: FishaudioAgentTestReferencedTool | null;
	params?: Record<string, FishaudioAgentTestParamMatcher> | null;
	min_calls?: number | null;
	max_calls?: number | null;
};

/** One tool the agent invoked during the simulation, as the runtime ledger recorded it. */
export type FishaudioAgentTestToolCallRecord = {
	id?: string | null;
	tool_name?: string | null;
	tool_source?: string | null;
	input?: Record<string, FishaudioVendorJsonValue> | null;
	status?: string | null;
	output?: string | null;
	error?: string | null;
	mocked?: boolean | null;
	mock_source?: string | null;
	node_id?: string | null;
	turn_id?: number | null;
	created_at?: string | null;
	seq?: number | null;
};

/** A canned result for one library or integration tool, optionally gated on the call arguments. A system tool takes no mock. */
export type FishaudioAgentTestToolMock = {
	tool?: FishaudioAgentTestReferencedTool | null;
	result?: FishaudioVendorJsonValue | null;
	status?: number | null;
	when?: Record<string, FishaudioAgentTestParamMatcher> | null;
	error?: boolean | null;
};

/** all: every tool answers from a mock, except real_tools, which run for real. selected: only the listed tools do, the rest follow fallback. none: every tool hits its real endpoint. */
export type FishaudioAgentTestToolMocks = {
	strategy?: string | null;
	fallback?: string | null;
	tools?: Array<FishaudioAgentTestToolMock> | null;
	real_tools?: Array<FishaudioAgentTestReferencedTool> | null;
};

export type FishaudioAgentTestToolParameter = {
	name?: string | null;
	value?: (string | number | boolean) | null;
	type?: string | null;
};

export type FishaudioAgentTestTranscriptMessage = {
	role?: string | null;
	text?: string | null;
	turn_id?: number | null;
	node_id?: string | null;
	created_at?: string | null;
	seq?: number | null;
	answered_by_model?: FishaudioAgentSessionLlmModelRef | null;
};

export type FishaudioAgentToolPreToolSpeech = {
	mode?: string | null;
	/** What to say. Required, and only used, when `mode` is `static`. */
	message?: string | null;
};

export type FishaudioAgentTransferDestination = {
	type?: string | null;
	label?: string | null;
	/** Destination in E.164, for type `phone`. Calls through a number bought on the platform can only be transferred to the supported countries. A number in another country is dialed by your own carrier, so it needs an imported SIP number: any imported number for a cold transfer, one with termination… */
	phone_number?: string | null;
	/** Destination for type `sip`: the SIP address to transfer the call to, written `sip:user@host[:port][;transport=udp|tcp|tls]`, for example `sip:support@pbx.example.com`. The host must be a public domain name or IP address, and a `sips:` URI uses TLS. The URI holds only the address, in at most 512… */
	sip_uri?: string | null;
	/** SIP destinations only: custom SIP headers sent with the transferred call, as an object of header names and values, up to 20. A name starts with `X-` followed by letters, digits and hyphens, at most 64 characters in all, or is `User-to-User`. Names are not case-sensitive and `X-Fish-` names are… */
	headers?: Record<string, string> | null;
	description?: string | null;
	mode?: string | null;
	warm_connect?: string | null;
	warm_briefing_instructions?: string | null;
	warm_briefing_speed?: number | null;
	warm_ring_timeout_seconds?: number | null;
	warm_confirm_timeout_seconds?: number | null;
	/** Applies to warm transfers whose warm_connect is `confirm` or `briefing`, and is ignored for cold transfers and `direct`. When true, once the destination answers, the agent stays silent until the other side speaks, then classifies the pickup. A person is briefed as usual. Voicemail or an IVR… */
	warm_human_detection?: boolean | null;
	/** Beta. Key presses on the call in which the agent reaches this destination, for a number that an automated phone menu answers before a person does. Applies to warm transfers whose warm_connect is `confirm` or `briefing`, and is ignored for cold transfers and `direct`. It has no effect while… */
	warm_press_keys?: FishaudioAgentTransferPressKeys | null;
	/** Compatibility option for warm transfers whose warm_connect is `confirm` or `briefing`, ignored for cold transfers and `direct`. Absent or true (recommended): on the call in which the agent briefs the destination, the agent uses the same turn-taking (response timing: `eagerness`,… */
	warm_consult_uses_agent_settings?: boolean | null;
	on_failure?: FishaudioAgentTransferOnFailure | null;
	announcement_mode?: string | null;
	announcement_message?: string | null;
	/** SIP destinations in `warm` mode only: the digest username the destination's SIP server asks for. The agent places the call to a warm destination itself and answers the server's 401 or 407 challenge with this username and the stored password. A response that carries it means a password is stored.… */
	auth_username?: string | null;
};

export type FishaudioAgentTransferOnFailure = {
	action?: string | null;
	message?: string | null;
};

export type FishaudioAgentTransferPressKeys = {
	/** When true, on the call to this destination the agent can press phone keys to get through the menu (`_press_keys`), and stay silent while the menu or a hold message plays (`_skip_turn`), before it briefs the person who answers. It works the same whether the caller's own call is inbound or… */
	enabled?: boolean | null;
	/** How to get through this number's phone menu, written for the agent, such as `Press 2 for billing, then enter extension 204.` Optional, at most 500 characters. `{{variable}}` placeholders are filled in for each session. Without it the agent picks keys from the destination's label and description… */
	instructions?: string | null;
};

export type FishaudioAgentTurnDetector = {
	/** The model that judges the end of the caller's turn. `fish` is Fish Audio's turn detection model. It waits for the end of the caller's thought, so a caller who pauses between two sentences or between groups of digits is less often answered in the middle. `legacy` is the earlier model. It answers… */
	model?: string | null;
};

/** Defaults for `{{name}}` placeholders and what a placeholder without a value does. */
export type FishaudioAgentVariablesConfig = {
	defaults?: Record<string, string | number | boolean> | null;
	on_missing?: string | null;
};

/** Voicemail detection on outbound phone calls, off by default. */
export type FishaudioAgentVoicemailDetectionConfig = {
	/** Whether the agent detects voicemail on outbound phone calls. Default false. */
	enabled?: boolean | null;
	/** What the agent does when the call reaches voicemail. `hang_up` (default) ends the call without leaving a message. `leave_message` waits for the greeting to finish, leaves a message and then ends the call. `message_mode` sets how the message is made. */
	action?: string | null;
	/** How the voicemail message is made. It only matters when `action` is `leave_message`. With `generated` the agent's model writes a short message when the voicemail is recognized, and follows what the system prompt says to leave on a voicemail if it says anything. With `fixed` the agent says… */
	message_mode?: string | null;
	/** The message the agent says word for word in the `fixed` message_mode, at most 2000 characters. A `message` sent without `message_mode: "fixed"` is stored but not said. `{{variable}}` placeholders are filled in for each call. On a call where one of them has no value, or where the text is blank… */
	message?: string | null;
};

export type FishaudioAgentWebhookArgumentPayload = {
	name?: string | null;
	description?: string | null;
};

export type FishaudioAgentWebhookMockResponsePayload = {
	name?: string | null;
	status_code?: number | null;
	content_type?: string | null;
	body?: string | null;
};

/** Request signing state of a webhook tool. Secret values never appear in reads: the rotate call returns the new secret once. */
export type FishaudioAgentWebhookToolSigningStatus = {
	/** Whether requests carry `X-Fish-Webhook-Signature` (HMAC-SHA256 over `{t}.{body}`, the post-call webhook scheme). */
	enabled?: boolean | null;
	secret_created_at?: string | null;
	/** Set while the rotated-out secret still signs as a second `v1`; null once it expired or was revoked. */
	previous_secret_expires_at?: string | null;
};

export type FishaudioAuditLogV1Actor = {
	/** user, api_key, deploy_token, system or anonymous. */
	type?: string | null;
	/** The user, API key or deploy token ID. Never a secret. */
	id?: string | null;
	/** Human-readable actor, such as an email. */
	label?: string | null;
	/** The user behind an API key or deploy token. */
	user_id?: string | null;
};

/** One audit event. Delivery is at least once: dedupe on ``id``. */
export type FishaudioAuditLogV1Event = {
	/** Version of this event's shape. */
	schema_version?: string | null;
	/** Unique, immutable event ID. Dedupe on it. */
	id?: string | null;
	team_id?: string | null;
	/** When the action happened (UTC). */
	occurred_at?: string | null;
	/** When the event entered the log pipeline (UTC); the order events are served in. */
	published_at?: string | null;
	/** auth, api_key, voice_model, team, ... */
	category?: string | null;
	/** Dot-delimited event name, e.g. auth.sign_in. */
	action?: string | null;
	outcome?: string | null;
	error_code?: string | null;
	http_status?: number | null;
	actor?: FishaudioAuditLogV1Actor | null;
	target?: FishaudioAuditLogV1Target | null;
	source_ip?: string | null;
	user_agent?: string | null;
	/** ISO 3166-1 alpha-2, from the edge. */
	country?: string | null;
	request_id?: string | null;
	/** Event-specific, redacted context. */
	metadata?: Record<string, FishaudioJsonValue> | null;
};

export type FishaudioAuditLogV1Target = {
	/** Affected resource type. */
	type?: string | null;
	/** Affected resource ID. */
	id?: string | null;
	/** Human-readable resource. */
	label?: string | null;
};

export type FishaudioAuthorEntity = {
	_id?: string | null;
	nickname?: string | null;
	avatar?: string | null;
};

export type FishaudioLLMMessageTokenCost = {
	model?: string | null;
	rate_version?: string | null;
	category?: string | null;
	tokens?: number | null;
	rate_per_million?: string | null;
	cost_usd?: string | null;
	occurred_at?: string | null;
};

export type FishaudioLLMMessageUsage = {
	message_generation_id?: string | null;
	turn_id?: number | null;
	status?: string | null;
	billing_mode?: string | null;
	call_count?: number | null;
	unbilled_call_count?: number | null;
	usage_complete?: boolean | null;
	call_ids?: Array<string> | null;
	cost_usd?: string | null;
	billable_cost_usd?: string | null;
	known_cost_usd?: string | null;
	tokens?: Array<FishaudioLLMMessageTokenCost> | null;
};

export type FishaudioModelAudioQualityEntity = {
	filename?: string | null;
	duration_ms?: number | null;
	language?: string | null;
	quality?: Record<string, number> | null;
	quality_passed?: boolean | null;
	quality_reason?: string | null;
};

export type FishaudioModelEntity = {
	_id?: string | null;
	type?: string | null;
	title?: string | null;
	description?: string | null;
	cover_image?: string | null;
	train_mode?: string | null;
	state?: string | null;
	tags?: Array<string> | null;
	samples?: Array<FishaudioSampleEntity> | null;
	created_at?: string | null;
	updated_at?: string | null;
	languages?: Array<string> | null;
	visibility?: string | null;
	lock_visibility?: boolean | null;
	dmca_taken_down?: boolean | null;
	takedown_category?: string | null;
	default_text?: string | null;
	source?: string | null;
	licensed?: boolean | null;
	pvc_release_state?: string | null;
	pvc_notice_period_months?: number | null;
	pvc_released_at?: string | null;
	pvc_retire_requested_at?: string | null;
	pvc_retire_effective_at?: string | null;
	quality?: FishaudioModelQualityEntity | null;
	like_count?: number | null;
	mark_count?: number | null;
	shared_count?: number | null;
	task_count?: number | null;
	unliked?: boolean | null;
	liked?: boolean | null;
	marked?: boolean | null;
	author?: FishaudioAuthorEntity | null;
};

export type FishaudioModelQualityEntity = {
	audios?: Array<FishaudioModelAudioQualityEntity> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** One rule row in a version comparison. */
export type FishaudioPronunciationDictionaryV1CompareRow = {
	/** Key in the target version. */
	key?: string | null;
	/** Value in the target version. */
	value?: string | null;
	/** Replacement type in the target version. */
	type?: string | null;
	/** Case sensitivity in the target version. */
	case_sensitive?: boolean | null;
	/** Position in the target version; null for a removed row (the rule only exists in the base version). */
	order?: number | null;
	/** Change relative to the base version: `added` only in target, `removed` only in base, `changed` with different content, `moved` with identical content but a different position, `unchanged`. */
	status?: string | null;
	/** Key in the base version; only for changed, moved or removed rows. */
	base_key?: string | null;
	/** Value in the base version; only for changed, moved or removed rows. */
	base_value?: string | null;
	/** Replacement type in the base version; only for changed, moved or removed rows. */
	base_type?: string | null;
	/** Case sensitivity in the base version; only for changed, moved or removed rows. */
	base_case_sensitive?: boolean | null;
	/** Position in the base version; only for changed, moved or removed rows. */
	base_order?: number | null;
};

/** A pronunciation dictionary owned by the caller's team. */
export type FishaudioPronunciationDictionaryV1Entity = {
	/** Stable dictionary identifier. */
	id?: string | null;
	/** Display name for the dictionary. */
	name?: string | null;
	/** Free-form description shown in the web app. */
	description?: string | null;
	/** Identifier of the latest published version, or null when the dictionary has never been published. */
	latest_version_id?: string | null;
	/** Number of rules in the latest published version. */
	item_count?: number | null;
	/** Voice model last used by the dictionary's preview player, or null when it was never previewed. */
	preview_voice_id?: string | null;
	/** TTS model last used by the dictionary's preview player, or null when it was never previewed. */
	preview_model?: string | null;
	/** Creation time (UTC). */
	created_at?: string | null;
	/** Last content or metadata update time (UTC). */
	updated_at?: string | null;
};

/** One key/value rule in a published version. */
export type FishaudioPronunciationDictionaryV1Item = {
	/** Substring to match in the request text. 1-256 characters. Alias rules may not start or end with whitespace and may not contain control characters, `<`, `>`, `(`, `)`, `[` or `]`. */
	key?: string | null;
	/** Replacement text. 1-1024 characters. For phoneme rules it is the phonetic form (without the `<|phoneme_start|>` / `<|phoneme_end|>` markers); for alias rules it is plain text. Neither type may contain `<|` or `|>`. */
	value?: string | null;
	/** How the key is replaced: `phoneme` (default) speaks the value as a phonetic form; `alias` substitutes the literal text, which is then read like the rest of the request. */
	type?: string | null;
	/** When true, matching is case-sensitive; when false, ASCII case folding is applied. */
	case_sensitive?: boolean | null;
};

/** A published, immutable snapshot of a dictionary. */
export type FishaudioPronunciationDictionaryV1VersionEntity = {
	/** Stable version identifier. */
	id?: string | null;
	/** Dictionary this version belongs to. */
	dictionary_id?: string | null;
	/** Version note entered when publishing. */
	description?: string | null;
	/** Monotonic version number within the dictionary. Null only for versions published before version numbers existed. */
	version_number?: number | null;
	/** Rules added relative to the previous version. */
	added_count?: number | null;
	/** Rules removed relative to the previous version. */
	removed_count?: number | null;
	/** Rules whose key, value, type or case sensitivity changed. */
	changed_count?: number | null;
	/** Total number of rules in this version. */
	item_count?: number | null;
	/** Publish time (UTC). */
	created_at?: string | null;
};

/** The asr section as the public API reads it: without the console-only noise cancellation and speaker label switches. */
export type FishaudioPublicAgentAsrConfig = {
	model?: string | null;
	multilingual?: boolean | null;
	/** Enforces voice.speaking_language whatever multilingual says: speech recognized as another language reaches the agent as [unintelligible speech]. Language is detected per utterance, so a short or heavily accented phrase in the speaking language can occasionally be detected as another language and… */
	strict_language?: boolean | null;
	keyterms?: Array<string> | null;
};

export type FishaudioPublicAgentConfigEntity = {
	agent_id?: string | null;
	/** Opaque content hash of this configuration as stored. On a draft it is the config_hash the next publish gives the version, so it equals the live version's config_hash when nothing is unpublished. Pass it to Publish Agent as expected_config_hash. */
	config_hash?: string | null;
	prompt?: FishaudioAgentPromptConfigView | null;
	voice?: FishaudioPublicAgentVoiceConfig | null;
	asr?: FishaudioPublicAgentAsrConfig | null;
	conversation?: FishaudioAgentConversationConfig | null;
	tools?: FishaudioPublicAgentToolsConfig | null;
	webhooks?: FishaudioPublicAgentWebhooksConfig | null;
	knowledge_base?: FishaudioPublicAgentKnowledgeBaseConfig | null;
	analysis?: FishaudioAgentAnalysisConfig | null;
	guardrails?: FishaudioAgentGuardrailsConfig | null;
	context?: FishaudioAgentContextConfig | null;
	llm?: FishaudioAgentLLMConfigRedacted | null;
	variables?: FishaudioAgentVariablesConfig | null;
	updated_at?: string | null;
};

/** One change of the live version. */
export type FishaudioPublicAgentDeployment = {
	deployment_id?: string | null;
	/** `publish`: a published draft became a new version and went live. `rollback`: the live version moved to an existing version. */
	action?: string | null;
	/** The version that went live. */
	version_number?: number | null;
	/** The version that was live before; null on the first publish. */
	previous_version_number?: number | null;
	/** Where the change was made. `unknown` marks changes from before deployments were recorded. */
	source?: string | null;
	/** The `reason` given on a rollback; null otherwise. */
	reason?: string | null;
	created_at?: string | null;
};

export type FishaudioPublicAgentEntity = {
	agent_id?: string | null;
	workspace_id?: string | null;
	name?: string | null;
	description?: string | null;
	status?: string | null;
	/** `live` once at least one version is published; `draft` agents cannot take sessions yet. */
	publication_state?: string | null;
	public_enabled?: boolean | null;
	allowed_origins?: Array<string> | null;
	/** Whether public access is limited to `allowed_origins`. When false, any origin can start a public session. */
	restrict_origins?: boolean | null;
	overrides_allowed?: Array<string> | null;
	/** Custom avatar for the agent: either a two-color gradient orb or an HTTPS image URL. Null when using the built-in default avatar. */
	avatar?: (FishaudioAgentOrbAvatar | FishaudioAgentImageAvatar) | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FishaudioPublicAgentKnowledgeBaseConfig = {
	enabled?: boolean | null;
	knowledge_source_ids?: Array<string> | null;
};

export type FishaudioPublicAgentTestBatchSummary = {
	batch_id?: string | null;
	agent_id?: string | null;
	/** The name of the batch, null when it has none. */
	name?: string | null;
	/** running until every run has finished. */
	status?: string | null;
	completed?: boolean | null;
	/** Every run of the batch, one per test and repeat. It is `queued` + `running` + `passed` + `failed` + `errors` + `cancelled`. */
	run_count?: number | null;
	/** Runs that have not started. */
	queued?: number | null;
	/** Runs in progress. */
	running?: number | null;
	passed?: number | null;
	failed?: number | null;
	/** Runs in status `error`, which finished without a verdict. */
	errors?: number | null;
	/** Runs in status `cancelled`. They are not counted in `errors`. */
	cancelled?: number | null;
	/** passed / (passed + failed), null until a run passed or failed. Runs without a verdict (`error`, `cancelled`) never judged the agent and are left out. */
	pass_rate?: number | null;
	/** When the batch was first cancelled, null if it never was. */
	cancelled_at?: string | null;
	/** Where the batch was started: the console or the API. */
	trigger_source?: string | null;
	/** When the first run was created. */
	created_at?: string | null;
	/** When the last run finished, null until the batch completed. */
	finished_at?: string | null;
};

export type FishaudioPublicAgentTestMessage = {
	role?: string | null;
	text?: string | null;
};

export type FishaudioPublicAgentTestRun = {
	run_id?: string | null;
	test_id?: string | null;
	agent_id?: string | null;
	batch_id?: string | null;
	test_type?: string | null;
	/** Which repeat of the test in its batch this run is. */
	repeat_index?: number | null;
	status?: string | null;
	/** The judge could not decide, or a tool call had no mock answer. */
	needs_review?: boolean | null;
	error?: string | null;
	/** The model that judged the run and the reasoning level it judged at. Null on a `tool` test, which has no judge, on a run that ended before its judge was asked, and on `next_reply` runs from before the field existed. Simulation runs from before the judge could be chosen have a null level. */
	judge?: FishaudioAgentTestJudge | null;
	usage?: FishaudioPublicAgentTestRunUsage | null;
	created_at?: string | null;
	started_at?: string | null;
	finished_at?: string | null;
	/** The reply a scripted test judged. */
	agent_reply?: string | null;
	judge_reasoning?: string | null;
	/** The agent draft's config hash the run tested. */
	config_hash?: string | null;
	latency_ms?: number | null;
	simulation_result?: FishaudioAgentTestSimulationResult | null;
	/** The channel the run played. */
	channel?: string | null;
	turns_used?: number | null;
	ended_by?: string | null;
	mock_gaps?: Array<FishaudioAgentTestMockGap> | null;
};

export type FishaudioPublicAgentTestRunLLMCharge = {
	/** Whose tokens: the agent, the simulated user, or the judge. */
	participant?: string | null;
	model?: string | null;
	/** What these tokens charged, in USD. */
	amount_usd?: string | null;
	input?: FishaudioPublicAgentTestRunTokenCharge | null;
	cache_read?: FishaudioPublicAgentTestRunTokenCharge | null;
	cache_write_5m?: FishaudioPublicAgentTestRunTokenCharge | null;
	cache_write_1h?: FishaudioPublicAgentTestRunTokenCharge | null;
	output?: FishaudioPublicAgentTestRunTokenCharge | null;
};

export type FishaudioPublicAgentTestRunPlatformFee = {
	/** USD per agent reply. */
	rate_usd?: string | null;
	/** `agent_replies` times `rate_usd`. */
	amount_usd?: string | null;
};

export type FishaudioPublicAgentTestRunSummary = {
	run_id?: string | null;
	test_id?: string | null;
	agent_id?: string | null;
	batch_id?: string | null;
	test_type?: string | null;
	/** Which repeat of the test in its batch this run is. */
	repeat_index?: number | null;
	status?: string | null;
	/** The judge could not decide, or a tool call had no mock answer. */
	needs_review?: boolean | null;
	error?: string | null;
	/** The model that judged the run and the reasoning level it judged at. Null on a `tool` test, which has no judge, on a run that ended before its judge was asked, and on `next_reply` runs from before the field existed. Simulation runs from before the judge could be chosen have a null level. */
	judge?: FishaudioAgentTestJudge | null;
	usage?: FishaudioPublicAgentTestRunUsage | null;
	created_at?: string | null;
	started_at?: string | null;
	finished_at?: string | null;
};

export type FishaudioPublicAgentTestRunTokenCharge = {
	tokens?: number | null;
	amount_usd?: string | null;
};

export type FishaudioPublicAgentTestRunUsage = {
	agent_replies?: number | null;
	/** What the run was charged in USD. `0` on a finished run that is not charged. Null until the run's charge is settled. */
	cost_usd?: string | null;
	/** The fee per agent reply. Null unless charged. */
	platform_fee?: FishaudioPublicAgentTestRunPlatformFee | null;
	/** LLM tokens, one entry per participant and model, by token category. With `platform_fee` they add up to `cost_usd`. Empty unless charged. */
	llm?: Array<FishaudioPublicAgentTestRunLLMCharge> | null;
};

export type FishaudioPublicAgentTestSummary = {
	test_id?: string | null;
	workspace_id?: string | null;
	name?: string | null;
	test_type?: string | null;
	/** The test folder the test is in (`/v1/agent/test-folders`), null outside any folder. */
	folder_id?: string | null;
	/** Agents this test is attached to. */
	agent_ids?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FishaudioPublicAgentTestTool = {
	/** The id to reference in tests. Webhook and client tools use their tool id, integration tools use <provider_key>:<tool_name>, system tools use their tool name, such as _end_call. */
	id?: string | null;
	name?: string | null;
	type?: string | null;
	description?: string | null;
	/** The integration provider, integration tools only. */
	provider_key?: string | null;
	/** An integration tool that changes data. It cannot run for real in a test. */
	writes?: boolean | null;
	/** The tool answers from its own mock when a simulation mocks every tool and the test has no entry for it. Always true for a system tool, which never takes a mock. */
	has_own_mock?: boolean | null;
	/** False for a client tool that does not wait for an answer, which cannot be mocked. */
	expects_response?: boolean | null;
	/** False for client tools, which need a client and never run on phone calls. */
	available_on_phone?: boolean | null;
	/** The channels the agent has the tool on. Client tools are on web_voice only, _transfer_call on the two phone channels, _press_keys and _skip_turn on phone_outbound. */
	channels?: Array<string> | null;
};

export type FishaudioPublicAgentToolSummary = {
	tool_id?: string | null;
	workspace_id?: string | null;
	name?: string | null;
	description?: string | null;
	tool_type?: string | null;
	method?: string | null;
	url?: string | null;
	/** How many agents reference this tool in their draft configuration. */
	used_by?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FishaudioPublicAgentToolWarning = {
	/** `parameters_not_sent`: the tool sends a request body but has no `body_template`, and these parameters appear in neither `url` nor `headers`, so they never reach the endpoint. */
	code?: string | null;
	/** Names of the parameters the endpoint will not receive. */
	parameters?: Array<string> | null;
	message?: string | null;
};

export type FishaudioPublicAgentToolsConfig = {
	enabled?: boolean | null;
	tool_ids?: Array<string> | null;
	system_tools?: FishaudioAgentSystemToolsConfig | null;
};

export type FishaudioPublicAgentVersionSummary = {
	version_number?: number | null;
	version_title?: string | null;
	version_description?: string | null;
	config_hash?: string | null;
	published_at?: string | null;
	/** Whether this is the version new sessions run. Exactly one version of an agent is live, and after a rollback it is not necessarily the highest version_number. */
	is_live?: boolean | null;
};

/** The voice section as the public API reads it: without the console-only sentence buffering switch, live-3 playout and live-3 self-ASR model. */
export type FishaudioPublicAgentVoiceConfig = {
	/** The agent's voice: a Voice Library voice or one of your clones by id, or with engine live3 one of the speech model's own voices by its lowercase name (clara, nora, owen, marco, milo, jonah, harper, patricia, and for the DT situation maddie, ethan, tyler, brianna). A name is rejected while the… */
	voice_id?: string | null;
	speaking_language?: string | null;
	expressive?: boolean | null;
	speed?: number | null;
	tts_model?: string | null;
	/** Speech engine. live3 (the default for new agents) puts the Fish full-duplex speech model on the call: it listens while it speaks and takes turns on its own. It speaks English, and in a Voice Library voice or a clone also Japanese, Chinese, Korean, Spanish, French, German and Portuguese (ja, zh,… */
	engine?: string | null;
	/** live3 only. The situation the speech model speaks in: P2 (phone support), DT (drive-thru) or AIR (airline). Empty: the default. Ignored on fish_tts. */
	live3_prompt?: string | null;
	/** How the agent's voice sounds on web calls (the console test call, the widget, the SDK). none (default): the clean voice. phone: a handset line, the 300 to 3400 Hz band with the codec's grain. intercom: a small overdriven speaker, as at a drive-thru order post or a door intercom. Phone and… */
	effect?: string | null;
	pronunciation_dictionary_ids?: Array<string> | null;
	/** A looping ambience the worker mixes under the agent's voice. volume is the ambience's gain relative to the agent's voice, 0–1 (default 0.15). custom_asset_id names an uploaded clip (POST /agent/background-sounds) and is required with preset "custom", refused otherwise. Replaces the whole object;… */
	background_sound?: FishaudioAgentBackgroundSoundConfig | null;
};

export type FishaudioPublicAgentWebhooksConfig = {
	conversation_init?: FishaudioPublicConversationInitWebhook | null;
	post_call?: Array<FishaudioPublicPostCallWebhook> | null;
};

export type FishaudioPublicConversationInitWebhook = {
	url?: string | null;
	/** Whether a signing secret is configured; the value itself is never returned. */
	has_secret?: boolean | null;
	/** Set while a rotated-out secret still signs as a second `v1`; absent otherwise. */
	previous_secret_expires_at?: string | null;
	timeout_seconds?: number | null;
};

export type FishaudioPublicDependentAgent = {
	agent_id?: string | null;
	name?: string | null;
};

export type FishaudioPublicKnowledgeFolder = {
	folder_id?: string | null;
	workspace_id?: string | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FishaudioPublicKnowledgeSourceSummary = {
	knowledge_source_id?: string | null;
	workspace_id?: string | null;
	name?: string | null;
	description?: string | null;
	/** The knowledge folder this source is in; null at the root. Folders are managed with `/v1/agent/knowledge-folders`. */
	folder_id?: string | null;
	file_name?: string | null;
	size_bytes?: number | null;
	chunk_count?: number | null;
	/** Increments every time the content is replaced. Drafts always use the newest revision; published versions pin the revision current at publish time. */
	revision_number?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FishaudioPublicLLMLongContextRates = {
	/** A request whose prompt is larger than this many tokens bills at these rates. The prompt is its input, cache read and cache write tokens together. */
	over_prompt_tokens?: number | null;
	usd_per_million_tokens?: FishaudioPublicLLMTokenRates | null;
};

export type FishaudioPublicLLMModel = {
	/** The model id, as set in `llm.model` on an agent's config. */
	id?: string | null;
	/** Whether the conversation rate covers this model's tokens. When true, a conversation on the model has no LLM charge, and its rates apply where no conversation rate is charged, such as Simulation tests. */
	included_in_conversation_rate?: boolean | null;
	/** What the model's tokens cost in USD per one million tokens, by token category, as decimal strings. */
	usd_per_million_tokens?: FishaudioPublicLLMTokenRates | null;
	/** Rates that replace `usd_per_million_tokens` on a request with a long prompt. Null when the model has no such tier. */
	long_context?: FishaudioPublicLLMLongContextRates | null;
	/** A reference time to the model's first token on a voice turn, in milliseconds. It is a measured median for comparing models, and the latency of a call varies with its prompt and the time of day. Null when the model has no measurement. */
	reference_latency_ms?: number | null;
	/** The longest `prompt.system_prompt` an agent on this model can save, in o200k_base tokens. A longer one is rejected with 422. */
	max_system_prompt_tokens?: number | null;
	/** How the model judges `next_reply` and `simulation` tests, as the `judge` of a test or of a workspace's Tests settings. Null when it cannot judge them. */
	test_judge?: FishaudioPublicLLMTestJudge | null;
};

export type FishaudioPublicLLMTestJudge = {
	/** The reasoning levels a judge of this model may name. */
	reasoning_levels?: Array<FishaudioPublicLLMTestJudgeLevel> | null;
};

export type FishaudioPublicLLMTestJudgeLevel = {
	level?: string | null;
	/** The level the model judges at when a judge names none. */
	default?: boolean | null;
};

export type FishaudioPublicLLMTokenRates = {
	/** Input tokens neither read from nor written to the prompt cache. */
	input?: string | null;
	/** Input tokens read from the prompt cache. */
	cache_read?: string | null;
	/** Input tokens written to the prompt cache. Null when the model has no cache write charge. */
	cache_write_5m?: string | null;
	/** Output tokens, reasoning tokens included. */
	output?: string | null;
};

export type FishaudioPublicPhoneNumberEntity = {
	phone_number_id?: string | null;
	workspace_id?: string | null;
	/** E.164, e.g. +14155550123. */
	phone_number?: string | null;
	provider?: string | null;
	label?: string | null;
	/** Inbound calls route to this agent; unbound numbers ring busy. */
	agent_id?: string | null;
	/** Managed `twilio` numbers: the caller ID a transfer target sees, on cold and warm transfers alike. `agent_number` shows this number, `original_caller` shows the caller's own number (a warm transfer falls back to this number when the caller withholds theirs). `null` for imported `sip` numbers,… */
	transfer_caller_id?: string | null;
	/** `synced` once the carrier confirmed the policy, `pending` while it is being applied, `error` when the last attempt failed (send `retry_caller_id_sync`), `carrier_managed` for imported `sip` numbers. */
	caller_id_sync_status?: string | null;
	/** Why the last synchronization failed; empty otherwise. */
	caller_id_sync_error?: string | null;
	status?: string | null;
	/** Why the number is in `error`, `null` in every other status. `out_of_credit` means the API credit balance could not pay the number's daily fee, so the number is suspended and refuses calls. Top up API credit and it resumes by itself. A number left unpaid for 30 days is released.… */
	status_reason?: string | null;
	/** What failed when status is `error`; empty otherwise. */
	status_detail?: string | null;
	/** Whether the number can place calls (outbound and warm-transfer consult legs): managed `twilio` always, imported `sip` only when a termination was configured. */
	supports_outbound?: boolean | null;
	/** Imported `sip` numbers: the customer trunk's termination host. */
	termination_uri?: string | null;
	/** Imported `sip` numbers: the inbound digest username. Passwords are never echoed. */
	inbound_auth_username?: string | null;
	/** Imported `sip` numbers: allowed source IPs/CIDRs. */
	inbound_allowed_addresses?: Array<string> | null;
	/** Imported `sip` numbers: termination transport. */
	termination_transport?: string | null;
	/** Imported `sip` numbers: the termination digest username. Passwords are never echoed. */
	termination_auth_username?: string | null;
	/** Imported `sip` numbers: custom SIP headers added to every outbound INVITE through the termination. */
	termination_headers?: Record<string, string> | null;
	/** `whatsapp` numbers: the phone number id at Meta (the one in the Meta app's WhatsApp settings). `null` for every other provider. */
	whatsapp_phone_number_id?: string | null;
	/** `whatsapp` numbers: id of the WhatsApp account (WABA connection) this number belongs to. `null` for every other provider. */
	whatsapp_account_id?: string | null;
	/** `whatsapp` numbers: the four switches, all keys always present (a key never set reads as its default: calling, messaging and typing indicator on, audio reply off). Change them with `PATCH /v1/agent/phone-numbers/{phone_number_id}`. `null` for every other provider. */
	whatsapp_settings?: FishaudioPublicWhatsAppSettings | null;
	/** Imported `sip` numbers: point your trunk's origination (inbound calls) at this address. `null` for other numbers. */
	sip_origination_uri?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FishaudioPublicPostCallWebhook = {
	url?: string | null;
	/** Whether a signing secret is configured; the value itself is never returned. */
	has_secret?: boolean | null;
	/** Set while a rotated-out secret still signs as a second `v1`; absent otherwise. */
	previous_secret_expires_at?: string | null;
};

export type FishaudioPublicTestFolder = {
	folder_id?: string | null;
	workspace_id?: string | null;
	name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FishaudioPublicToolHeader = {
	name?: string | null;
	kind?: string | null;
	/** Header value; null for write-only headers: the credential kinds (authorization_bearer / authorization_basic) and custom headers whose name looks like a credential (containing auth, token, secret, password, cookie, signature, credential, bearer, jwt, api-key or a standalone key). */
	value?: string | null;
	/** Whether a write-only header has a stored value; the value itself is never returned. */
	has_secret?: boolean | null;
};

export type FishaudioPublicWhatsAppAccountEntity = {
	account_id?: string | null;
	workspace_id?: string | null;
	/** Id of the WhatsApp Business Account at Meta. */
	waba_id?: string | null;
	/** Id of the Meta app the account was connected with. */
	meta_app_id?: string | null;
	/** The business's verified name at Meta; empty if Meta has none. */
	display_name?: string | null;
	/** `error` means the credentials stopped working (for example the access token was revoked); `status_detail` says why. Connecting another number of the same WABA with fresh credentials brings it back to `active`. */
	status?: string | null;
	/** Why the account is in `error`; empty otherwise. */
	status_detail?: string | null;
	/** The callback URL to enter in your Meta app's WhatsApp webhook settings. Empty (`""`) when this deployment has no public origin configured. */
	webhook_callback_url?: string | null;
	/** The verify token to enter next to the callback URL in your Meta app's webhook settings. Not a secret of the platform: it is the handshake value Meta sends back. */
	webhook_verify_token?: string | null;
	/** When Meta's webhook handshake last succeeded. `null` until you have entered the callback URL and verify token in Meta and Meta has verified them; calls cannot reach your agent before that. */
	webhook_verified_at?: string | null;
	/** The account's connected numbers, newest first. */
	phone_numbers?: Array<FishaudioPublicPhoneNumberEntity> | null;
	created_at?: string | null;
};

/** The four switches of a WhatsApp number, always all present. */
export type FishaudioPublicWhatsAppSettings = {
	/** Whether the number takes WhatsApp calls. Changing it also turns calling on or off at Meta, and Meta may refuse (Business Verification, messaging limit). */
	calling_enabled?: boolean | null;
	/** Whether the agent replies to WhatsApp messages sent to this number. */
	messaging_enabled?: boolean | null;
	/** Reply to messages with a voice note instead of text. Off by default. */
	audio_reply_enabled?: boolean | null;
	/** Show the typing indicator while the agent prepares a reply. */
	typing_indicator_enabled?: boolean | null;
};

export type FishaudioSampleEntity = {
	title?: string | null;
	text?: string | null;
	task_id?: string | null;
	audio?: string | null;
};

export type FishaudioVendorJsonValue = FishaudioJsonValue;

export type FishaudioVoiceDesignCandidate = {
	/** Stable candidate identifier. */
	id?: string | null;
	/** Candidate index in this response. */
	index?: number | null;
	/** Base64 encoded generated audio. */
	audio_base64?: string | null;
	/** Audio sample rate in Hz. */
	sample_rate?: number | null;
	/** Audio duration in milliseconds. */
	duration_ms?: number | null;
	/** Preview text associated with this generated voice, when available. */
	text?: string | null;
	/** Instruction text associated with this candidate, when available. */
	instruct?: string | null;
	/** Detected or requested candidate language, when available. */
	language?: string | null;
};

export type FishaudioOperationInputs = {
	'agents.clone': {
		agent_id: string;
		/** Name of the copy. Omitted, the copy is named `<source name> copy`. */
		name?: string;
	};
	'agents.create': {
		name: string;
		description?: string;
		/** Optional initial draft configuration, applied atop the platform defaults; one call provisions a fully configured agent. */
		config?: FishaudioPublicAgentConfigPatchPayloadInput | null;
		/** Optional custom avatar for the agent: either a two-color gradient orb or an HTTPS image URL. Omit or send null for the default avatar. */
		avatar?:
			| (FishaudioAgentOrbAvatarInput | FishaudioAgentImageAvatarInput)
			| null;
	};
	'agents.delete': {
		agent_id: string;
	};
	'agents.deployments.list': {
		agent_id: string;
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'agents.get': {
		agent_id: string;
	};
	'agents.getConfig': {
		agent_id: string;
	};
	'agents.getWidget': {
		agent_id: string;
		origin?: string | null;
	};
	'agents.list': {
		/** Case-insensitive match on name and description. */
		search?: string | null;
		include_archived?: boolean;
		/** `live` = has a published version; `draft` = never published. */
		publication_state?: 'all' | 'live' | 'draft';
		cursor?: string | null;
		/** 1-based page number (offset pagination). Returns total; mutually exclusive with cursor. */
		page?: number | null;
		/** Also count the filtered set on the cursor path. */
		include_total?: boolean;
		page_size?: number;
	};
	'agents.publish': {
		agent_id: string;
		/** Optional label shown in the version history. */
		version_title?: string;
		/** Optional longer note for audit and rollback context. */
		version_description?: string;
		/** Publish only while the draft has this config_hash. Otherwise 409 with reason `draft_changed` and nothing is written. */
		expected_config_hash?: string;
		/** Draft changes to apply before publishing, same shape as Update Draft Config. The write and the publish succeed or fail together. */
		config?: FishaudioPublicAgentConfigPatchPayloadInput;
	};
	'agents.testBatches.cancel': {
		agent_id: string;
		batch_id: string;
	};
	'agents.testBatches.get': {
		agent_id: string;
		batch_id: string;
		/** false leaves the runs out. `runs` is then an empty list and the answer is the counts alone, which is all a poll needs. */
		include_runs?: boolean;
	};
	'agents.testBatches.list': {
		agent_id: string;
		cursor?: string | null;
		page_size?: number;
	};
	'agents.testBatches.update': {
		agent_id: string;
		batch_id: string;
		/** The new name. 1 to 120 characters after leading and trailing whitespace is removed, and a blank name is rejected. null removes the name. */
		name: string | null;
	};
	'agents.testLlm': {
		agent_id: string;
	};
	'agents.tests.delete': {
		agent_id: string;
		test_id: string;
	};
	'agents.tests.replace': {
		agent_id: string;
		test_id: string;
	};
	'agents.tests.run': {
		agent_id: string;
		/** Set to `true` to run every test attached to the agent. `false` is not accepted. Cannot be combined with `test_ids` or `folder_id`. */
		all?: true;
		/** Run only these tests, which must be attached to the agent. Cannot be combined with `all` or `folder_id`. */
		test_ids?: Array<string>;
		/** Run only the tests of this test folder that are attached to the agent. Cannot be combined with `all` or `test_ids`. */
		folder_id?: string;
		/** Run every selected test this many times in this batch, in place of each test's own repeat count. */
		repeat_count?: number;
		/** A name for the batch, shown in the run history. 1 to 120 characters after leading and trailing whitespace is removed. Left out or null, the batch has no name. It does not select tests and goes with any of `all`, `test_ids` and `folder_id`. */
		name?: string | null;
	};
	'agents.tools.list': {
		agent_id: string;
	};
	'agents.update': {
		agent_id: string;
		name?: string | null;
		description?: string | null;
		status?: 'active' | 'archived' | null;
		/** Allow keyless session creation from the browser SDK. Any origin can start a session unless restrict_origins is true. */
		public_enabled?: boolean | null;
		/** Origins that may start public sessions while restrict_origins is true. Setting this without restrict_origins on an agent that never chose it turns the restriction on. */
		allowed_origins?: Array<string> | null;
		/** Limit public access to allowed_origins. With an empty list, every public request is rejected. */
		restrict_origins?: boolean | null;
		/** Which session-creation overrides callers may use. An empty list rejects all overrides. */
		overrides_allowed?: Array<
			| 'first_message'
			| 'system_prompt'
			| 'voice_id'
			| 'language'
			| 'asr.model'
			| 'llm.fallback'
		> | null;
		/** Custom avatar for the agent: either a two-color gradient orb or an HTTPS image URL. Omit to keep the current value; send null to reset to the default avatar. */
		avatar?:
			| (FishaudioAgentOrbAvatarInput | FishaudioAgentImageAvatarInput)
			| null;
	};
	'agents.updateConfig': {
		agent_id: string;
		prompt?: FishaudioPublicAgentPromptPatchInput | null;
		voice?: FishaudioPublicAgentVoicePatchInput | null;
		asr?: FishaudioPublicAgentAsrPatchInput | null;
		conversation?: FishaudioPublicAgentConversationPatchInput | null;
		tools?: FishaudioPublicAgentToolsPatchInput | null;
		webhooks?: FishaudioPublicAgentWebhooksPatchInput | null;
		knowledge_base?: FishaudioPublicAgentKnowledgeBasePatchInput | null;
		analysis?: FishaudioPublicAgentAnalysisPatchInput | null;
		guardrails?: FishaudioPublicAgentGuardrailsPatchInput | null;
		context?: FishaudioPublicAgentContextPatchInput | null;
		llm?: FishaudioPublicAgentLLMPatchInput | null;
		/** Default values for the {{placeholders}} in the configured text, used when the session supplies none (the map replaces as a whole), and on_missing for a placeholder with neither: keep leaves it as written (default), empty renders it as empty text, reject refuses the session. */
		variables?: FishaudioPublicAgentVariablesPatchInput | null;
	};
	'agents.versions.get': {
		agent_id: string;
		version_number: number;
	};
	'agents.versions.list': {
		agent_id: string;
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'agents.versions.rollback': {
		agent_id: string;
		version_number: number;
		/** Switch only while this is the live version number. Otherwise 409 with reason `live_changed` and nothing is written. */
		expected_live_version?: number;
		/** Why the live version is moving. Kept on the deployment record. */
		reason?: string;
	};
	'agents.versions.update': {
		agent_id: string;
		version_number: number;
		version_title?: string | null;
		version_description?: string | null;
	};
	'apiKeys.get': Record<string, never>;
	'auditLogs.list': {
		/** The `next_cursor` of the previous call. Omit on the first call; mutually exclusive with `since`. */
		cursor?: string | null;
		/** First call only: ISO-8601 instant to start from (inclusive), at most 90 days ago. Defaults to 24 hours ago. */
		since?: string | null;
		/** Events per page (1-1000). */
		limit?: number;
		/** Comma-separated categories, e.g. `auth,api_key`. */
		category?: string | null;
		/** Comma-separated actions, e.g. `auth.sign_in`. */
		action?: string | null;
		outcome?: 'success' | 'failure' | null;
		/** Optional: the team you expect the key to belong to. A key always reads its own team; a different value is refused. */
		team_id?: string | null;
	};
	'availablePhoneNumbers.list': {
		/** ISO 3166-1 alpha-2 country code; `US` or `CA`. */
		country_code?: string;
		/** Restrict to one area code, e.g. 415. */
		area_code?: string | null;
		/** The managed inventory is US/CA local numbers only; `toll_free` currently returns 400. */
		number_type?: 'local' | 'toll_free';
		/** Inventory to search. Only the managed `twilio` inventory (call-transfer support) is available; the parameter is kept so importing your own numbers can extend it later. */
		provider?: 'twilio' | null;
	};
	'backgroundSounds.create': {
		file: FileInput;
	};
	'backgroundSounds.delete': {
		asset_id: string;
	};
	'backgroundSounds.list': Record<string, never>;
	'knowledgeFolders.create': {
		/** 1-120 characters after leading and trailing whitespace is removed (a blank name is rejected). Unique within the workspace, case-sensitive. */
		name: string;
	};
	'knowledgeFolders.delete': {
		folder_id: string;
	};
	'knowledgeFolders.list': {
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'knowledgeFolders.update': {
		folder_id: string;
		/** 1-120 characters after leading and trailing whitespace is removed (a blank name is rejected). Unique within the workspace, case-sensitive. */
		name: string;
	};
	'knowledgeSources.create': {
		source: FileInput;
		name?: string | null;
		description?: string;
		/** Put the source in this knowledge folder, which must be in the workspace the source is created in (your default workspace). Omit it, or send `root` (or an empty value), to create it outside any folder. 404 if the folder does not exist there. */
		folder_id?: string | null;
	};
	'knowledgeSources.delete': {
		source_id: string;
	};
	'knowledgeSources.get': {
		source_id: string;
	};
	'knowledgeSources.list': {
		/** Case-insensitive match on name and file name. */
		search?: string | null;
		/** Only sources in this knowledge folder. Omit it, or pass `root` (an empty value counts as omitted), to list every source across all workspaces, in a folder or not; sources outside any folder have a null `folder_id`. An unknown or deleted folder id gives an empty list. Combines with `search`. */
		folder_id?: string | null;
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'knowledgeSources.listAgents': {
		source_id: string;
	};
	'knowledgeSources.update': {
		source_id: string;
		source?: FileInput | null;
		name?: string | null;
		description?: string | null;
		/** Move the source into this knowledge folder, which must be in the source's own workspace. `root` (or an empty value) takes it out of its folder; omit to leave it where it is. Moving never creates a new revision. 404 if the folder does not exist there. */
		folder_id?: string | null;
	};
	'llmModels.list': Record<string, never>;
	'phoneCalls.place': {
		/** Retry-safe replay key: the same key with the same body returns the call already placed instead of dialing again (24h window). */
		idempotencyKey?: string | null;
		agent_id: string;
		/** The team-owned number to dial from (twilio provider only). */
		phone_number_id: string;
		/** Destination in E.164, e.g. +14155550123. */
		to_number: string;
		dynamic_variables?: Record<string, string | number | boolean> | null;
		overrides?: FishaudioAgentSessionOverridesPayloadInput | null;
		metadata?: Record<string, FishaudioVendorJsonValueInput> | null;
		llm_extra_body?: Record<string, FishaudioVendorJsonValueInput> | null;
		/** Custom SIP headers for this call's INVITE, imported SIP numbers only. Same rules as the number's termination_headers, and merged over them. */
		sip_headers?: Record<string, string> | null;
	};
	'phoneNumbers.create': {
		/** `twilio` buys from the managed inventory (supports call transfer); `sip` imports a number you already own at your carrier; see the `sip` request variant. */
		provider: 'twilio' | 'sip';
		phone_number: string;
		label?: string;
		agent_id?: string | null;
		inbound_auth_username?: string;
		inbound_auth_password?: string;
		inbound_allowed_addresses?: Array<string>;
		termination_uri?: string;
		termination_transport?: 'auto' | 'udp' | 'tcp' | 'tls';
		termination_auth_username?: string;
		termination_auth_password?: string;
		termination_headers?: Record<string, string>;
	};
	'phoneNumbers.delete': {
		phone_number_id: string;
	};
	'phoneNumbers.get': {
		phone_number_id: string;
	};
	'phoneNumbers.list': {
		/** Exact E.164 match, e.g. +14155550123. */
		phone_number?: string | null;
		/** Only numbers bound to this agent. */
		agent_id?: string | null;
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'phoneNumbers.update': {
		phone_number_id: string;
		label?: string | null;
		/** Agent that answers this number's inbound calls. Explicit null unbinds; omit the field to keep the current binding. */
		agent_id?: string | null;
		/** Managed `twilio` numbers only: the caller ID a transfer target sees, `agent_number` (this number) or `original_caller` (the caller's own number). Applies to cold and warm transfers. It is a number setting, not agent config: no publish is needed and agent rollbacks leave it alone. Warm transfers… */
		transfer_caller_id?: 'agent_number' | 'original_caller' | null;
		/** Re-apply the current caller ID policy after a failed synchronization. */
		retry_caller_id_sync?: boolean;
		/** `whatsapp` numbers only: a partial object of switches (`calling_enabled`, `messaging_enabled`, `audio_reply_enabled`, `typing_indicator_enabled`). Keys you send change, keys you omit or send as `null` stay. Turning calling on or off is also applied at Meta. The field itself cannot be `null`;… */
		whatsapp_settings?: FishaudioPublicWhatsAppSettingsPayloadInput | null;
	};
	'phoneNumbers.updateSip': {
		phone_number_id: string;
		inbound_auth_username?: string;
		inbound_auth_password?: string;
		inbound_allowed_addresses?: Array<string>;
		termination_uri?: string;
		termination_transport?: 'auto' | 'udp' | 'tcp' | 'tls';
		termination_auth_username?: string;
		termination_auth_password?: string;
		termination_headers?: Record<string, string>;
	};
	'pronunciationDictionaries.create': {
		/** Display name for the dictionary (1-128 characters). */
		name: string;
		/** Optional free-form description (up to 1024 characters). */
		description?: string;
	};
	'pronunciationDictionaries.delete': {
		dictionary_id: string;
	};
	'pronunciationDictionaries.get': {
		dictionary_id: string;
	};
	'pronunciationDictionaries.list': {
		/** Opaque cursor from a previous `next_cursor`. */
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		/** Also count the filtered set on the cursor path. */
		include_total?: boolean;
		/** Rows per page (1-100, default 30). */
		page_size?: number;
	};
	'pronunciationDictionaries.update': {
		dictionary_id: string;
		/** New display name; omitted or null leaves it unchanged. */
		name?: string | null;
		/** New description; omitted or null leaves it unchanged. */
		description?: string | null;
	};
	'pronunciationDictionaries.versions.compare': {
		dictionary_id: string;
		version_id: string;
		/** Version to compare the target version against. */
		base_version_id: string;
	};
	'pronunciationDictionaries.versions.delete': {
		dictionary_id: string;
		version_id: string;
	};
	'pronunciationDictionaries.versions.get': {
		dictionary_id: string;
		version_id: string;
	};
	'pronunciationDictionaries.versions.list': {
		dictionary_id: string;
		/** Opaque cursor from a previous `next_cursor`. */
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		/** Also count the filtered set on the cursor path. */
		include_total?: boolean;
		/** Rows per page (1-100, default 30). */
		page_size?: number;
	};
	'pronunciationDictionaries.versions.publish': {
		dictionary_id: string;
		/** Optimistic-concurrency guard: the latest version ID the caller believes is current, or null for the first publish. A mismatch returns 409. */
		expected_latest_version_id?: string | null;
		/** Optional version note (up to 1024 characters). */
		description?: string;
		/** Complete ordered rule list for the new version (up to 5000 rules). Keys must be unique within the version; order is the engine's application order. */
		items?: Array<FishaudioPronunciationDictionaryItemPayloadInput>;
	};
	'sessions.create': {
		origin?: string | null;
		agent_id: string;
		name?: string | null;
		/** IANA timezone (like `Asia/Tokyo`) for the agent's sense of local date and time in this session. Overrides the agent's configured timezone, which defaults to UTC. Invalid names are rejected with 422. */
		timezone?: string | null;
		/** The end user's device timezone as an IANA name (like `Asia/Tokyo`), used as a fallback hint: it applies only when neither `timezone` nor the agent's configured timezone is set, and invalid values are ignored rather than rejected. The Web SDK fills it automatically from the browser for public… */
		client_timezone?: string | null;
		/** Per-session overrides of the agent's context switches (`context.current_time` in the agent config). A switch you leave out follows the agent. */
		context?: FishaudioAgentSessionContextPayloadInput | null;
		overrides?: FishaudioAgentSessionOverridesPayloadInput | null;
		dynamic_variables?: Record<string, string | number | boolean> | null;
		/** Your identifier for the end user, stored verbatim. Returned on session reads and webhooks, and filterable with `GET /v1/agent/sessions?end_user_id=`. */
		end_user_id?: string | null;
		metadata?: Record<string, FishaudioVendorJsonValueInput> | null;
		llm_extra_body?: Record<string, FishaudioVendorJsonValueInput> | null;
		tool_events?: boolean;
		record_audio?: boolean | null;
	};
	'sessions.end': {
		session_id: string;
	};
	'sessions.get': {
		session_id: string;
		/** Comma-separated extra sections to return. Allowed values: `turns` (per-turn latency; without it `turns` is null). Any other value answers 400. */
		include?: string | null;
	};
	'sessions.getRecording': {
		session_id: string;
	};
	'sessions.list': {
		agent_id?: string | null;
		/** Comma-separated status filter (pending/active/completed/failed/unknown). Default: every status. */
		status?: string | null;
		/** Comma-separated end reason filter (user_hangup/api_hangup/agent_hangup/escalated/conversation_timeout/heartbeat_timeout/agent_join_timeout/internal_error/llm_endpoint_failure/room_join_timeout/cancelled/dial_failed/call_rejected/out_of_credit). */
		end_reason?: string | null;
		/** Comma-separated rejection reason filter for call_rejected sessions (missing_dynamic_variables/agent_not_published/number_unassigned/number_not_active/out_of_credit/concurrency_limit_exceeded). */
		rejection_reason?: string | null;
		/** Comma-separated filter on how the conversation went (active/resolved/escalated/missed/error); a session matches when it is any of the listed ones. Combines with the other filters: a session must match all of them. Each row reports its own `conversation_status`. */
		conversation_status?: string | null;
		/** Filter by call direction (inbound/outbound). Sessions predating the field count as inbound. */
		direction?: string | null;
		/** Exact-match caller E.164 (phone sessions only). */
		caller_number?: string | null;
		/** Exact-match SIP Call-ID of the call's INVITE, for looking up the session behind a carrier CDR entry (phone sessions only). */
		sip_call_id?: string | null;
		/** Exact-match end_user_id set at session creation. */
		end_user_id?: string | null;
		/** Exact-match carrier call id (Twilio's CallSid on inbound calls through a Twilio number), the call_sid the conversation_init request carries, for finding the session behind that request. */
		call_sid?: string | null;
		created_after?: string | null;
		created_before?: string | null;
		cursor?: string | null;
		/** 1-based page number (offset pagination). Returns total; mutually exclusive with cursor, which deep scans must use. */
		page?: number | null;
		/** Also count the filtered set on the cursor path. */
		include_total?: boolean;
		page_size?: number;
	};
	'sessions.listen': {
		session_id: string;
	};
	'sessions.rerunAnalysis': {
		session_id: string;
	};
	'speech.infill': {
		/** The model that regenerates the span. Only `drama-3` serves this endpoint. */
		model?: 'drama-3';
		/** The full text of the result: the kept audio before the change, the new span and the kept audio after it, with the edit already applied. Sent to the model as written, without text normalization. */
		transcript: string;
		/** Edit a take: the whole recording to edit. Requires the start of the span (`prefix_frames` or `prefix_seconds`) and its end (`suffix_frames` or `suffix_seconds`). Do not combine with `prefix_audio` / `suffix_audio`. */
		audio?: FileInput | null;
		/** Edit a take: the frame where the regenerated span starts. Everything before it is kept. A whole number of frames at 44100 / 2048 (about 21.53) frames per second; 0 keeps nothing before the span. Give this or `prefix_seconds`, not both. */
		prefix_frames?: number | null;
		/** Edit a take: `prefix_frames` given in seconds from the start of the take, rounded to the nearest frame. Give this or `prefix_frames`, not both. */
		prefix_seconds?: number | null;
		/** Edit a take: the frame where the regenerated span ends and the kept audio resumes. Equal to `prefix_frames` inserts new speech at that point; the take's length keeps nothing after the span. Give this or `suffix_seconds`, not both. */
		suffix_frames?: number | null;
		/** Edit a take: `suffix_frames` given in seconds from the start of the take, rounded to the nearest frame. Give this or `suffix_frames`, not both. */
		suffix_seconds?: number | null;
		/** Join two clips: the clip before the generated speech. Alone, the model continues it. */
		prefix_audio?: FileInput | null;
		/** Join two clips: the clip after the generated speech. Requires `prefix_audio`. */
		suffix_audio?: FileInput | null;
		/** Output audio format. */
		format?: 'wav' | 'pcm' | 'mp3' | 'opus';
		/** Audio sample rate in Hz. When null, uses the format's default (44100 Hz for most formats, 48000 Hz for opus). */
		sample_rate?: number | null;
		/** MP3 bitrate in kbps. Only applies when format is mp3. */
		mp3_bitrate?: 64 | 128 | 192;
		/** Opus bitrate in bps. -1000 for automatic. Only applies when format is opus. */
		opus_bitrate?: -1000 | 24000 | 32000 | 48000 | 64000;
	};
	'speech.synthesize': {
		/** Specify which TTS model to use. Use `s3-pro-free` for the free developer tier. If omitted or set to an unrecognized value, the request falls back to `s3-pro`. */
		model?:
			| 's1'
			| 's2-pro'
			| 's2.1-pro'
			| 's2.1-pro-free'
			| 'drama-3'
			| 's3-pro'
			| 's3-pro-free';
		/** Text to convert to speech. */
		text: string;
		/** Controls expressiveness. Higher is more varied, lower is more consistent. */
		temperature?: number;
		/** Controls diversity via nucleus sampling. */
		top_p?: number;
		/** Inline voice references for zero-shot cloning. Requires MessagePack (not JSON). For single speaker, provide an array of ReferenceAudio objects. For multiple speakers, provide an array of arrays where each inner array contains references for one speaker. **Multi-speaker is available with… */
		references?:
			| (
					| Array<FishaudioReferenceAudioInput>
					| Array<Array<FishaudioReferenceAudioInput>>
			  )
			| null;
		/** Voice model ID(s) from Fish Audio library or your custom models. For single-speaker synthesis, provide a string. For multi-speaker synthesis (dialogue), provide an array of model IDs. **Multi-speaker is available with `s3-pro`, `s3-pro-free`, the S2 family (`s2-pro`, `s2.1-pro`), and `drama-3`,… */
		reference_id?: (string | Array<string>) | null;
		/** Speed and volume adjustments for the output. */
		prosody?: FishaudioProsodyControlInput | null;
		/** Text segment size for processing. */
		chunk_length?: number;
		/** Rewrites numbers, dates, units and symbols as spoken words before synthesis, improving stability. Uses `language` when it is set and otherwise detects the language of each text chunk. */
		normalize?: boolean;
		/** BCP-47 language tag of the text, for example `en`, `es-MX` or `zh-CN`. Case-insensitive, and `_` is read as `-`. Used only by text normalization (how numbers, dates, units and symbols are spelled out before synthesis) and by word-timestamp alignment. It is not passed to the speech model and does… */
		language?: string | null;
		/** Output audio format. */
		format?: 'wav' | 'pcm' | 'mp3' | 'opus';
		/** Audio sample rate in Hz. When null, uses the format's default (44100 Hz for most formats, 48000 Hz for opus). */
		sample_rate?: number | null;
		/** MP3 bitrate in kbps. Only applies when format is mp3. */
		mp3_bitrate?: 64 | 128 | 192;
		/** Opus bitrate in bps. -1000 for automatic. Only applies when format is opus. */
		opus_bitrate?: -1000 | 24000 | 32000 | 48000 | 64000;
		/** Latency-quality trade-off. normal: best quality, balanced: reduced latency, low: lowest latency. */
		latency?: 'low' | 'normal' | 'balanced';
		/** Maximum audio tokens to generate per text chunk. */
		max_new_tokens?: number;
		/** Penalty for repeating audio patterns. Values above 1.0 reduce repetition. */
		repetition_penalty?: number;
		/** Minimum characters before splitting into a new chunk. */
		min_chunk_length?: number;
		/** Use previous audio as context for voice consistency. */
		condition_on_previous_chunks?: boolean;
		/** Early stopping threshold for batch processing. */
		early_stop_threshold?: number;
		/** Optional request-scoped TTS feature flags forwarded verbatim to the inference backend. Use ["quality-guard"] to enable the quality guard for this synthesis request. Feature availability is determined by the inference backend. */
		features?: Array<string>;
		/** Optional list of up to 3 pronunciation dictionaries to apply during synthesis. Provide either references to platform-managed dictionaries OR inline literal dictionaries (the two forms are mutually exclusive in a single request). The server resolves and merges the dictionaries, then forwards the… */
		pronunciation_dictionary?:
			| (
					| Array<FishaudioPronunciationDictionaryRefInput>
					| Array<FishaudioPronunciationDictionaryInlineInput>
			  )
			| null;
	};
	'speech.synthesizeWithTimestamps': {
		/** Specify which TTS model to use. Use `s3-pro-free` for the free developer tier. If omitted or set to an unrecognized value, the request falls back to `s3-pro`. */
		model?:
			| 's1'
			| 's2-pro'
			| 's2.1-pro'
			| 's2.1-pro-free'
			| 'drama-3'
			| 's3-pro'
			| 's3-pro-free';
		/** Text to convert to speech. */
		text: string;
		/** Controls expressiveness. Higher is more varied, lower is more consistent. */
		temperature?: number;
		/** Controls diversity via nucleus sampling. */
		top_p?: number;
		/** Inline voice references for zero-shot cloning. Requires MessagePack (not JSON). For single speaker, provide an array of ReferenceAudio objects. For multiple speakers, provide an array of arrays where each inner array contains references for one speaker. **Multi-speaker is available with… */
		references?:
			| (
					| Array<FishaudioReferenceAudioInput>
					| Array<Array<FishaudioReferenceAudioInput>>
			  )
			| null;
		/** Voice model ID(s) from Fish Audio library or your custom models. For single-speaker synthesis, provide a string. For multi-speaker synthesis (dialogue), provide an array of model IDs. **Multi-speaker is available with `s3-pro`, `s3-pro-free`, the S2 family (`s2-pro`, `s2.1-pro`), and `drama-3`,… */
		reference_id?: (string | Array<string>) | null;
		/** Speed and volume adjustments for the output. */
		prosody?: FishaudioProsodyControlInput | null;
		/** Text segment size for processing. */
		chunk_length?: number;
		/** Rewrites numbers, dates, units and symbols as spoken words before synthesis, improving stability. Uses `language` when it is set and otherwise detects the language of each text chunk. */
		normalize?: boolean;
		/** BCP-47 language tag of the text, for example `en`, `es-MX` or `zh-CN`. Case-insensitive, and `_` is read as `-`. Used only by text normalization (how numbers, dates, units and symbols are spelled out before synthesis) and by word-timestamp alignment. It is not passed to the speech model and does… */
		language?: string | null;
		/** Output audio format. */
		format?: 'wav' | 'pcm' | 'mp3' | 'opus';
		/** Audio sample rate in Hz. When null, uses the format's default (44100 Hz for most formats, 48000 Hz for opus). */
		sample_rate?: number | null;
		/** MP3 bitrate in kbps. Only applies when format is mp3. */
		mp3_bitrate?: 64 | 128 | 192;
		/** Opus bitrate in bps. -1000 for automatic. Only applies when format is opus. */
		opus_bitrate?: -1000 | 24000 | 32000 | 48000 | 64000;
		/** Latency-quality trade-off. normal: best quality, balanced: reduced latency, low: lowest latency. */
		latency?: 'low' | 'normal' | 'balanced';
		/** Maximum audio tokens to generate per text chunk. */
		max_new_tokens?: number;
		/** Penalty for repeating audio patterns. Values above 1.0 reduce repetition. */
		repetition_penalty?: number;
		/** Minimum characters before splitting into a new chunk. */
		min_chunk_length?: number;
		/** Use previous audio as context for voice consistency. */
		condition_on_previous_chunks?: boolean;
		/** Early stopping threshold for batch processing. */
		early_stop_threshold?: number;
		/** Optional request-scoped TTS feature flags forwarded verbatim to the inference backend. Use ["quality-guard"] to enable the quality guard for this synthesis request. Feature availability is determined by the inference backend. */
		features?: Array<string>;
		/** Optional list of up to 3 pronunciation dictionaries to apply during synthesis. Provide either references to platform-managed dictionaries OR inline literal dictionaries (the two forms are mutually exclusive in a single request). The server resolves and merges the dictionaries, then forwards the… */
		pronunciation_dictionary?:
			| (
					| Array<FishaudioPronunciationDictionaryRefInput>
					| Array<FishaudioPronunciationDictionaryInlineInput>
			  )
			| null;
	};
	'speech.transcribe': {
		/** Specify which speech-to-text model to use. */
		model?: 'transcribe-1' | 'transcribe-1-pro' | 'transcribe-2-pro';
		/** Audio file to be converted to text */
		audio: FileInput;
		/** Optional hint. The language is auto-detected regardless; the detected language is returned as `language_code`. */
		language?: string | null;
		/** Whether to return precise timestamps in the text, this will increase the latency in audio shorter than 30 seconds */
		ignore_timestamps?: boolean;
	};
	'testFolders.create': {
		/** 1-120 characters after leading and trailing whitespace is removed (a blank name is rejected). Unique within the workspace, case-sensitive. */
		name: string;
	};
	'testFolders.delete': {
		folder_id: string;
	};
	'testFolders.list': {
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'testFolders.update': {
		folder_id: string;
		/** 1-120 characters after leading and trailing whitespace is removed (a blank name is rejected). Unique within the workspace, case-sensitive. */
		name: string;
	};
	'testRuns.get': {
		run_id: string;
	};
	'testRuns.list': {
		agent_id?: string | null;
		test_id?: string | null;
		batch_id?: string | null;
		status?:
			| 'queued'
			| 'running'
			| 'passed'
			| 'failed'
			| 'error'
			| 'cancelled'
			| null;
		test_type?: 'next_reply' | 'tool' | 'simulation' | null;
		cursor?: string | null;
		/** 1-based page number, mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'testSettings.get': {
		/** The workspace whose settings to use. Required when your team has more than one workspace. */
		workspace_id?: string | null;
	};
	'testSettings.update': {
		/** The workspace whose settings to use. Required when your team has more than one workspace. */
		workspace_id?: string | null;
		/** Null goes back to the platform default. Left out, unchanged. */
		judge?: FishaudioAgentTestJudgeInput | null;
	};
	'tests.create': {
		name: string;
		test_type?: 'next_reply' | 'tool' | 'simulation';
		/** The test folder to put the test in (`/v1/agent/test-folders`). null, an empty value and `root` all mean outside any folder. An id that is not a folder of the workspace the test is created in is ignored, and the test is created outside any folder. */
		folder_id?: string | null;
		conversation?: Array<FishaudioAgentTestMessagePayloadInput>;
		expectation?: string;
		success_examples?: Array<string>;
		failure_examples?: Array<string>;
		referenced_tool?: FishaudioAgentTestReferencedToolInput | null;
		tool_parameters?: Array<FishaudioAgentTestToolParameterInput>;
		verify_absence?: boolean;
		simulation?: FishaudioAgentTestSimulationConfigInput | null;
		/** The channel a `next_reply` or `tool` test plays, `web_voice` when left out. The agent speaks and has the tools as on that channel: client tools on `web_voice` only, `_transfer_call` on the two phone channels, `_press_keys` and `_skip_turn` on `phone_outbound`. A `tool` test cannot reference a… */
		channel?: 'web_voice' | 'phone_inbound' | 'phone_outbound' | null;
		dynamic_variables?: Record<string, string | number | boolean>;
		/** The judge of a `next_reply` or `simulation` test. Null follows the workspace's Tests settings (`GET /v1/agent/test-settings`). A `tool` test has no judge, it is null there. */
		judge?: FishaudioAgentTestJudgeInput | null;
		/** Agents to attach the test to. They must all be in one workspace, and the test is created there. Without agents the test goes into the API key owner's default workspace. */
		agent_ids?: Array<string>;
	};
	'tests.delete': {
		test_id: string;
	};
	'tests.get': {
		test_id: string;
	};
	'tests.list': {
		/** Case-insensitive match on name. */
		search?: string | null;
		/** Only tests attached to this agent. */
		agent_id?: string | null;
		/** Only tests in this test folder. `root` or an empty value does not filter. An id that is not a folder lists nothing. */
		folder_id?: string | null;
		test_type?: 'next_reply' | 'tool' | 'simulation' | null;
		cursor?: string | null;
		/** 1-based page number, mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'tests.update': {
		test_id: string;
		name?: string | null;
		test_type?: 'next_reply' | 'tool' | 'simulation' | null;
		/** The test folder to put the test in (`/v1/agent/test-folders`). null, an empty value and `root` all mean outside any folder. Leave it out to keep the test where it is. A folder that does not exist is a 404. */
		folder_id?: string | null;
		conversation?: Array<FishaudioAgentTestMessagePayloadInput> | null;
		expectation?: string | null;
		success_examples?: Array<string> | null;
		failure_examples?: Array<string> | null;
		referenced_tool?: FishaudioAgentTestReferencedToolInput | null;
		tool_parameters?: Array<FishaudioAgentTestToolParameterInput> | null;
		verify_absence?: boolean | null;
		simulation?: FishaudioAgentTestSimulationConfigInput | null;
		/** The channel a `next_reply` or `tool` test plays. `null` puts it back on `web_voice`. */
		channel?: 'web_voice' | 'phone_inbound' | 'phone_outbound' | null;
		dynamic_variables?: Record<string, string | number | boolean> | null;
		/** The judge of a `next_reply` or `simulation` test. Null follows the workspace's Tests settings (`GET /v1/agent/test-settings`). A `tool` test has no judge, it is null there. Left out, the test keeps its judge. */
		judge?: FishaudioAgentTestJudgeInput | null;
	};
	'tokens.mint': {
		/** Requested ephemeral inference/session scopes. Must be a non-empty subset of both the parent API key's scopes and allowed ephemeral scopes (`tts:write`, `stt:write`, `voice_design:write`, `realtime:write`, `agents:session`). */
		scopes: Array<string>;
		/** Whether the token is consumed atomically on its first connection. Phase 1 requires `true`. */
		single_use?: boolean;
		/** Time-to-live before the token must be redeemed, in seconds (30-900, default 900). */
		ttl_seconds?: number;
		/** Maximum duration of a WebSocket session established with this token, in seconds (60-14400, default 3600). */
		max_session_duration_seconds?: number;
		/** Optional list of allowed browser `Origin` values (e.g. `https://app.example.com`). When set, redemption requires a matching `Origin`. */
		allowed_origins?: Array<string> | null;
		/** Optional customer-supplied end-user identifier for audit and attribution. */
		end_user_id?: string | null;
	};
	'tools.create': {
		name: string;
		description?: string;
		tool_type?: 'webhook' | 'client';
		/** Older shape of `parameters`: each entry becomes a required string parameter. Mutually exclusive with `parameters` in one request. Reads return both, `arguments` being the string parameters of the schema. */
		arguments?: Array<FishaudioAgentWebhookArgumentPayloadInput>;
		/** Call parameters as a JSON Schema object (draft 2020-12): `type: object` (filled in when omitted), `properties`, `required`. Standard meaning throughout: `required` means the key must be present, `type: ["string", "null"]` allows null, `minLength: 1` makes a string non-empty, `enum` and `pattern`… */
		parameters?: Record<string, FishaudioVendorJsonValueInput> | null;
		/** Whether the agent runtime checks each call's arguments against `parameters` before running the tool. `legacy` (the default for tools created with `arguments`, and every tool from before this field existed): no check, the model's arguments run as sent. `strict` (the default for tools created with… */
		parameter_mode?: 'legacy' | 'strict' | null;
		method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
		url?: string;
		content_type?: string;
		/** Request body sent for non-GET calls. `{{argument}}`, `{{system.*}}` and custom session variable placeholders are filled in at call time; a missing or null value becomes empty, except outside a JSON string, as described next. When the body's content type is JSON (the default `application/json`,… */
		body_template?: string;
		headers?: Array<FishaudioAgentWebhookHeaderPayloadInput>;
		timeout_seconds?: number;
		error_handling?: 'passthrough' | 'hide';
		mock_responses?: Array<FishaudioAgentWebhookMockResponsePayloadInput>;
		expects_response?: boolean;
		execution_mode?: 'blocking' | 'fire_and_forget' | 'background';
		/** What the caller hears as this tool starts, when the agent's own reply has not said anything yet. `auto` (the default for a new tool): the platform decides for each call whether a line is worth saying, and the model writes the line when one is said. `static`: the agent says `message` as written… */
		pre_tool_speech?: FishaudioAgentToolPreToolSpeechInput | null;
	};
	'tools.delete': {
		tool_id: string;
	};
	'tools.deletePreviousSecret': {
		tool_id: string;
	};
	'tools.deleteSigningSecret': {
		tool_id: string;
	};
	'tools.get': {
		tool_id: string;
	};
	'tools.list': {
		/** Case-insensitive match on name. */
		search?: string | null;
		/** Only tools attached to this agent's draft config. */
		agent_id?: string | null;
		cursor?: string | null;
		/** 1-based page number; mutually exclusive with cursor. */
		page?: number | null;
		include_total?: boolean;
		page_size?: number;
	};
	'tools.listAgents': {
		tool_id: string;
	};
	'tools.rotateSigningSecret': {
		tool_id: string;
		/** The new signing secret. Omit it to have one generated (`whsec_` plus 256 random bits), which is the recommended way. */
		secret?: string | null;
		/** How long the replaced secret keeps signing next to the new one, as a second `v1`. Default 24 hours, at most 7 days. 0 switches at once. Ignored when signing was off. */
		previous_secret_expires_in_seconds?: number;
	};
	'tools.test': {
		tool_id: string;
		/** Values for the tool's arguments, as the agent would supply them during a call. Omit for none. */
		arguments?: Record<string, FishaudioJsonValue>;
	};
	'tools.update': {
		tool_id: string;
		name?: string | null;
		description?: string | null;
		/** Older shape of `parameters`: each entry becomes a required string parameter. Mutually exclusive with `parameters` in one request. Reads return both, `arguments` being the string parameters of the schema. */
		arguments?: Array<FishaudioAgentWebhookArgumentPayloadInput> | null;
		/** Call parameters as a JSON Schema object (draft 2020-12): `type: object` (filled in when omitted), `properties`, `required`. Standard meaning throughout: `required` means the key must be present, `type: ["string", "null"]` allows null, `minLength: 1` makes a string non-empty, `enum` and `pattern`… */
		parameters?: Record<string, FishaudioVendorJsonValueInput> | null;
		/** Whether the agent runtime checks each call's arguments against `parameters` before running the tool. `legacy` (the default for tools created with `arguments`, and every tool from before this field existed): no check, the model's arguments run as sent. `strict` (the default for tools created with… */
		parameter_mode?: 'legacy' | 'strict' | null;
		method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | null;
		url?: string | null;
		content_type?: string | null;
		/** Request body sent for non-GET calls. `{{argument}}`, `{{system.*}}` and custom session variable placeholders are filled in at call time; a missing or null value becomes empty, except outside a JSON string, as described next. When the body's content type is JSON (the default `application/json`,… */
		body_template?: string | null;
		/** Replaces the whole header list; a header left out is deleted. Send back what Get Tool returned, changed where you want: a write-only header read back with `value: null` keeps its stored value. */
		headers?: Array<FishaudioPublicToolHeaderInputInput> | null;
		timeout_seconds?: number | null;
		error_handling?: 'passthrough' | 'hide' | null;
		mock_responses?: Array<FishaudioAgentWebhookMockResponsePayloadInput> | null;
		expects_response?: boolean | null;
		execution_mode?: 'blocking' | 'fire_and_forget' | 'background' | null;
		/** What the caller hears as this tool starts, when the agent's own reply has not said anything yet. `auto` (the default for a new tool): the platform decides for each call whether a line is worth saying, and the model writes the line when one is said. `static`: the agent says `message` as written… */
		pre_tool_speech?: FishaudioAgentToolPreToolSpeechInput | null;
	};
	'voices.create': {
		/** Model visibility. Public requests are downgraded to private; use the web publish flow to publish publicly. Unlist allows anyone with the link to access, while private is visible only to the creator. */
		visibility?: 'public' | 'unlist' | 'private';
		/** Model type, tts is for text to speech */
		type: 'tts';
		/** Model title or name */
		title: string;
		/** Model description */
		description?: string | null;
		/** Model cover image, this is required if the model is public */
		cover_image?: FileInput | null;
		/** Model train mode, for TTS model, fast means model instantly available after creation */
		train_mode: 'fast';
		/** Upload voices files that will be used to tune the model */
		voices: Array<FileInput> | FileInput;
		/** Texts corresponding to the voices, if unspecified, ASR will be performed on the voices */
		texts?: (Array<string> | string) | null;
		/** Signatures from /v1/voice-design candidates, one per voice in the same order. When every uploaded voice verifies, the model is stamped source=voice_design; an invalid signature rejects the request. */
		voice_design_signatures?: (Array<string> | string) | null;
		/** Model tags */
		tags?: (Array<string> | string) | null;
		/** Enhance audio quality */
		enhance_audio_quality?: boolean;
		/** Generate default text */
		generate_sample?: boolean;
	};
	'voices.delete': {
		id: string;
	};
	'voices.design': {
		/** Specify which voice-design model to use. */
		model?: 'voice-design-1';
		/** Voice design prompt. Must contain 1 to 2000 characters. */
		instruction: string;
		/** Optional text used as reference content for the generated voice. */
		reference_text?: string | null;
		/** Optional BCP-47 language hint, such as `en`, `zh`, or `ja`. */
		language?: string | null;
		/** Number of voice candidates to generate. */
		n?: number;
		/** Speaking speed multiplier for candidate generation. */
		speed?: number;
		/** Number of diffusion steps used by the voice-design model. */
		num_step?: number;
		/** Classifier-free guidance scale. Higher values follow the prompt more strongly. */
		guidance_scale?: number;
		/** Instruction guidance scale for prompt conditioning. */
		instruct_guidance_scale?: number;
		/** Optional deterministic seed for candidate generation. */
		seed?: number | null;
	};
	'voices.get': {
		id: string;
	};
	'voices.list': {
		/** Page size */
		page_size?: number;
		/** Page number */
		page_number?: number;
		/** Search term. Matches the voice title, description and tags; with self, the title only. */
		title?: string | null;
		/** Tag to filter models */
		tag?: (Array<string> | string) | null;
		/** If True, return models owned by the active workspace */
		self?: boolean;
		/** Author ID to filter public models; ignored if self is True */
		author_id?: string | null;
		/** Language to filter models */
		language?: (Array<string> | string) | null;
		/** Title language to filter models */
		title_language?: (Array<string> | string) | null;
		/** Visibility to filter workspace models; ignored unless self is True */
		visibility?: 'public' | 'unlist' | 'private' | null;
		/** If True, only voices licensed by Fish Audio (rights secured from the voice owner) are returned; ignored if self is True */
		licensed?: boolean;
		sort_by?: 'score' | 'task_count' | 'created_at';
	};
	'voices.update': {
		id: string;
		title?: string | null;
		description?: string | null;
		cover_image?: FileInput | null;
		visibility?: 'public' | 'unlist' | 'private' | null;
		tags?: Array<string> | string;
	};
	'wallet.getCredits': {
		check_free_credit?: boolean;
		team_id?: string | null;
		/** User ID or 'self' */
		user_id: string;
	};
	'wallet.getPackage': {
		/** User ID or 'self' */
		user_id: string;
	};
	'whatsappAccounts.create': {
		/** Id of your Meta app (the one whose webhook you will configure). */
		app_id: string;
		/** Secret of your Meta app. Write-only: stored encrypted, used to verify Meta's webhook signatures, never returned. */
		app_secret: string;
		/** Id of the WhatsApp Business Account (WABA) the number belongs to. */
		waba_id: string;
		/** Meta's id of the phone number to connect. */
		phone_number_id: string;
		/** System User access token issued for your Meta app, with the `whatsapp_business_management` and `whatsapp_business_messaging` permissions. Write-only: stored encrypted, never returned. */
		access_token: string;
		/** Label of the number. Defaults to the verified business name. */
		label?: string;
		/** Agent to bind to the number. It must live in your default workspace, where the account is created. */
		agent_id?: string | null;
		/** Six-digit two-step verification PIN. Send it only when the number still needs to be registered for the Cloud API. */
		pin?: string | null;
	};
	'whatsappAccounts.delete': {
		account_id: string;
	};
	'whatsappAccounts.get': {
		account_id: string;
	};
	'whatsappAccounts.list': Record<string, never>;
};

export type FishaudioOperationOutputs = {
	'agents.clone': {
		agent_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		/** `live` once at least one version is published; `draft` agents cannot take sessions yet. */
		publication_state?: string | null;
		public_enabled?: boolean | null;
		allowed_origins?: Array<string> | null;
		/** Whether public access is limited to `allowed_origins`. When false, any origin can start a public session. */
		restrict_origins?: boolean | null;
		overrides_allowed?: Array<string> | null;
		/** Custom avatar for the agent: either a two-color gradient orb or an HTTPS image URL. Null when using the built-in default avatar. */
		avatar?: (FishaudioAgentOrbAvatar | FishaudioAgentImageAvatar) | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'agents.create': {
		agent_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		/** `live` once at least one version is published; `draft` agents cannot take sessions yet. */
		publication_state?: string | null;
		public_enabled?: boolean | null;
		allowed_origins?: Array<string> | null;
		/** Whether public access is limited to `allowed_origins`. When false, any origin can start a public session. */
		restrict_origins?: boolean | null;
		overrides_allowed?: Array<string> | null;
		/** Custom avatar for the agent: either a two-color gradient orb or an HTTPS image URL. Null when using the built-in default avatar. */
		avatar?: (FishaudioAgentOrbAvatar | FishaudioAgentImageAvatar) | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'agents.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'agents.deployments.list': {
		deployments?: Array<FishaudioPublicAgentDeployment> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'agents.get': {
		agent_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		/** `live` once at least one version is published; `draft` agents cannot take sessions yet. */
		publication_state?: string | null;
		public_enabled?: boolean | null;
		allowed_origins?: Array<string> | null;
		/** Whether public access is limited to `allowed_origins`. When false, any origin can start a public session. */
		restrict_origins?: boolean | null;
		overrides_allowed?: Array<string> | null;
		/** Custom avatar for the agent: either a two-color gradient orb or an HTTPS image URL. Null when using the built-in default avatar. */
		avatar?: (FishaudioAgentOrbAvatar | FishaudioAgentImageAvatar) | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'agents.getConfig': {
		agent_id?: string | null;
		/** Opaque content hash of this configuration as stored. On a draft it is the config_hash the next publish gives the version, so it equals the live version's config_hash when nothing is unpublished. Pass it to Publish Agent as expected_config_hash. */
		config_hash?: string | null;
		prompt?: FishaudioAgentPromptConfigView | null;
		voice?: FishaudioPublicAgentVoiceConfig | null;
		asr?: FishaudioPublicAgentAsrConfig | null;
		conversation?: FishaudioAgentConversationConfig | null;
		tools?: FishaudioPublicAgentToolsConfig | null;
		webhooks?: FishaudioPublicAgentWebhooksConfig | null;
		knowledge_base?: FishaudioPublicAgentKnowledgeBaseConfig | null;
		analysis?: FishaudioAgentAnalysisConfig | null;
		guardrails?: FishaudioAgentGuardrailsConfig | null;
		context?: FishaudioAgentContextConfig | null;
		llm?: FishaudioAgentLLMConfigRedacted | null;
		variables?: FishaudioAgentVariablesConfig | null;
		updated_at?: string | null;
	};
	'agents.getWidget': {
		agent_name?: string | null;
		/** Custom avatar for the widget: either a two-color gradient orb or an HTTPS image URL. Null when the widget uses its built-in default orb. */
		avatar?: (FishaudioAgentOrbAvatar | FishaudioAgentImageAvatar) | null;
	};
	'agents.list': {
		agents?: Array<FishaudioPublicAgentEntity> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'agents.publish': {
		version_number?: number | null;
		version_title?: string | null;
		version_description?: string | null;
		config_hash?: string | null;
		published_at?: string | null;
		/** Whether this is the version new sessions run. Exactly one version of an agent is live, and after a rollback it is not necessarily the highest version_number. */
		is_live?: boolean | null;
		/** The immutable configuration snapshot this version pinned at publish time. */
		config?: FishaudioPublicAgentConfigEntity | null;
		/** Whether this call created a new version. False when the draft already matched the live version, which is returned unchanged. */
		created?: boolean | null;
	};
	'agents.testBatches.cancel': {
		batch_id?: string | null;
		agent_id?: string | null;
		/** The name of the batch, null when it has none. */
		name?: string | null;
		/** running until every run has finished. */
		status?: string | null;
		completed?: boolean | null;
		/** Every run of the batch, one per test and repeat. It is `queued` + `running` + `passed` + `failed` + `errors` + `cancelled`. */
		run_count?: number | null;
		/** Runs that have not started. */
		queued?: number | null;
		/** Runs in progress. */
		running?: number | null;
		passed?: number | null;
		failed?: number | null;
		/** Runs in status `error`, which finished without a verdict. */
		errors?: number | null;
		/** Runs in status `cancelled`. They are not counted in `errors`. */
		cancelled?: number | null;
		/** passed / (passed + failed), null until a run passed or failed. Runs without a verdict (`error`, `cancelled`) never judged the agent and are left out. */
		pass_rate?: number | null;
		/** When the batch was first cancelled, null if it never was. */
		cancelled_at?: string | null;
		/** Where the batch was started: the console or the API. */
		trigger_source?: string | null;
		/** When the first run was created. */
		created_at?: string | null;
		/** When the last run finished, null until the batch completed. */
		finished_at?: string | null;
		/** The runs of the batch. The list is empty where the runs are left out, with `include_runs=false` and in the answers to a cancel and to an update. */
		runs?: Array<FishaudioPublicAgentTestRun> | null;
	};
	'agents.testBatches.get': {
		batch_id?: string | null;
		agent_id?: string | null;
		/** The name of the batch, null when it has none. */
		name?: string | null;
		/** running until every run has finished. */
		status?: string | null;
		completed?: boolean | null;
		/** Every run of the batch, one per test and repeat. It is `queued` + `running` + `passed` + `failed` + `errors` + `cancelled`. */
		run_count?: number | null;
		/** Runs that have not started. */
		queued?: number | null;
		/** Runs in progress. */
		running?: number | null;
		passed?: number | null;
		failed?: number | null;
		/** Runs in status `error`, which finished without a verdict. */
		errors?: number | null;
		/** Runs in status `cancelled`. They are not counted in `errors`. */
		cancelled?: number | null;
		/** passed / (passed + failed), null until a run passed or failed. Runs without a verdict (`error`, `cancelled`) never judged the agent and are left out. */
		pass_rate?: number | null;
		/** When the batch was first cancelled, null if it never was. */
		cancelled_at?: string | null;
		/** Where the batch was started: the console or the API. */
		trigger_source?: string | null;
		/** When the first run was created. */
		created_at?: string | null;
		/** When the last run finished, null until the batch completed. */
		finished_at?: string | null;
		/** The runs of the batch. The list is empty where the runs are left out, with `include_runs=false` and in the answers to a cancel and to an update. */
		runs?: Array<FishaudioPublicAgentTestRun> | null;
	};
	'agents.testBatches.list': {
		batches?: Array<FishaudioPublicAgentTestBatchSummary> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
	};
	'agents.testBatches.update': {
		batch_id?: string | null;
		agent_id?: string | null;
		/** The name of the batch, null when it has none. */
		name?: string | null;
		/** running until every run has finished. */
		status?: string | null;
		completed?: boolean | null;
		/** Every run of the batch, one per test and repeat. It is `queued` + `running` + `passed` + `failed` + `errors` + `cancelled`. */
		run_count?: number | null;
		/** Runs that have not started. */
		queued?: number | null;
		/** Runs in progress. */
		running?: number | null;
		passed?: number | null;
		failed?: number | null;
		/** Runs in status `error`, which finished without a verdict. */
		errors?: number | null;
		/** Runs in status `cancelled`. They are not counted in `errors`. */
		cancelled?: number | null;
		/** passed / (passed + failed), null until a run passed or failed. Runs without a verdict (`error`, `cancelled`) never judged the agent and are left out. */
		pass_rate?: number | null;
		/** When the batch was first cancelled, null if it never was. */
		cancelled_at?: string | null;
		/** Where the batch was started: the console or the API. */
		trigger_source?: string | null;
		/** When the first run was created. */
		created_at?: string | null;
		/** When the last run finished, null until the batch completed. */
		finished_at?: string | null;
		/** The runs of the batch. The list is empty where the runs are left out, with `include_runs=false` and in the answers to a cancel and to an update. */
		runs?: Array<FishaudioPublicAgentTestRun> | null;
	};
	'agents.testLlm': {
		/** HTTP status your endpoint returned; null when it was never reached. */
		status_code?: number | null;
		/** True when your endpoint streamed at least one chunk with text or a tool call. */
		streams_content?: boolean | null;
		/** Number of the agent's tools included in the request, in OpenAI function format. */
		tools_sent?: number | null;
		/** Number of distinct tool calls your endpoint streamed back. */
		tool_calls_returned?: number | null;
		/** Milliseconds from sending the request to the first chunk with text or a tool call; null when none arrived. */
		ttft_ms?: number | null;
		/** Total test time in milliseconds. */
		latency_ms?: number | null;
		/** Readable explanation when the test failed; null on success. It is written for people and may change, so branch on `type` and `reason` instead. */
		error?: string | null;
		/** Kind of failure, with the same values as `type` in a session's `llm_endpoint_errors`: `http_error` (your endpoint answered with a non-2xx status), `timeout`, `connection_error` (no answer) or `invalid_response` (a 2xx reply that was not usable). Null when the test succeeded. */
		type?: string | null;
		/** Detail for `connection_error` and `invalid_response`, with the same values as `reason` in `llm_endpoint_errors`. For `connection_error`: `dns_failed`, `connection_refused`, `connection_reset`, `tls_failed`, `address_not_allowed` (an address Fish does not call) or `unknown`. For… */
		reason?: string | null;
	};
	'agents.tests.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'agents.tests.replace': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'agents.tests.run': {
		batch_id?: string | null;
		agent_id?: string | null;
		/** The name of the batch, null when it has none. */
		name?: string | null;
		/** running until every run has finished. */
		status?: string | null;
		completed?: boolean | null;
		/** Every run of the batch, one per test and repeat. It is `queued` + `running` + `passed` + `failed` + `errors` + `cancelled`. */
		run_count?: number | null;
		/** Runs that have not started. */
		queued?: number | null;
		/** Runs in progress. */
		running?: number | null;
		passed?: number | null;
		failed?: number | null;
		/** Runs in status `error`, which finished without a verdict. */
		errors?: number | null;
		/** Runs in status `cancelled`. They are not counted in `errors`. */
		cancelled?: number | null;
		/** passed / (passed + failed), null until a run passed or failed. Runs without a verdict (`error`, `cancelled`) never judged the agent and are left out. */
		pass_rate?: number | null;
		/** When the batch was first cancelled, null if it never was. */
		cancelled_at?: string | null;
		/** Where the batch was started: the console or the API. */
		trigger_source?: string | null;
		/** When the first run was created. */
		created_at?: string | null;
		/** When the last run finished, null until the batch completed. */
		finished_at?: string | null;
		/** The runs of the batch. The list is empty where the runs are left out, with `include_runs=false` and in the answers to a cancel and to an update. */
		runs?: Array<FishaudioPublicAgentTestRun> | null;
	};
	'agents.tools.list': {
		tools?: Array<FishaudioPublicAgentTestTool> | null;
	};
	'agents.update': {
		agent_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		status?: string | null;
		/** `live` once at least one version is published; `draft` agents cannot take sessions yet. */
		publication_state?: string | null;
		public_enabled?: boolean | null;
		allowed_origins?: Array<string> | null;
		/** Whether public access is limited to `allowed_origins`. When false, any origin can start a public session. */
		restrict_origins?: boolean | null;
		overrides_allowed?: Array<string> | null;
		/** Custom avatar for the agent: either a two-color gradient orb or an HTTPS image URL. Null when using the built-in default avatar. */
		avatar?: (FishaudioAgentOrbAvatar | FishaudioAgentImageAvatar) | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'agents.updateConfig': {
		agent_id?: string | null;
		/** Opaque content hash of this configuration as stored. On a draft it is the config_hash the next publish gives the version, so it equals the live version's config_hash when nothing is unpublished. Pass it to Publish Agent as expected_config_hash. */
		config_hash?: string | null;
		prompt?: FishaudioAgentPromptConfigView | null;
		voice?: FishaudioPublicAgentVoiceConfig | null;
		asr?: FishaudioPublicAgentAsrConfig | null;
		conversation?: FishaudioAgentConversationConfig | null;
		tools?: FishaudioPublicAgentToolsConfig | null;
		webhooks?: FishaudioPublicAgentWebhooksConfig | null;
		knowledge_base?: FishaudioPublicAgentKnowledgeBaseConfig | null;
		analysis?: FishaudioAgentAnalysisConfig | null;
		guardrails?: FishaudioAgentGuardrailsConfig | null;
		context?: FishaudioAgentContextConfig | null;
		llm?: FishaudioAgentLLMConfigRedacted | null;
		variables?: FishaudioAgentVariablesConfig | null;
		updated_at?: string | null;
	};
	'agents.versions.get': {
		version_number?: number | null;
		version_title?: string | null;
		version_description?: string | null;
		config_hash?: string | null;
		published_at?: string | null;
		/** Whether this is the version new sessions run. Exactly one version of an agent is live, and after a rollback it is not necessarily the highest version_number. */
		is_live?: boolean | null;
		/** The immutable configuration snapshot this version pinned at publish time. */
		config?: FishaudioPublicAgentConfigEntity | null;
	};
	'agents.versions.list': {
		versions?: Array<FishaudioPublicAgentVersionSummary> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'agents.versions.rollback': {
		/** The version that is live now (`is_live: true`). */
		version?: FishaudioPublicAgentVersionSummary | null;
		/** The version that was live before the call. */
		previous_version_number?: number | null;
		/** Whether the live version moved. False when the target was already live; nothing is written then. */
		changed?: boolean | null;
	};
	'agents.versions.update': {
		version_number?: number | null;
		version_title?: string | null;
		version_description?: string | null;
		config_hash?: string | null;
		published_at?: string | null;
		/** Whether this is the version new sessions run. Exactly one version of an agent is live, and after a rollback it is not necessarily the highest version_number. */
		is_live?: boolean | null;
	};
	'apiKeys.get': {
		_id?: string | null;
		name?: string | null;
		masked_key?: string | null;
		team_id?: string | null;
		key_type?: string | null;
		/** Explicit scopes stored on the key (empty for classic keys). */
		scopes?: Array<string> | null;
		/** Effective capabilities of this key: explicit `scopes` for scoped keys, or the implicit classic capability set for classic keys. */
		effective_scopes?: Array<string> | null;
		created_at?: string | null;
		expires_at?: string | null;
		spend_limit_usd?: string | null;
		spend_limit_reset?: string | null;
		spend_current_usd?: string | null;
		spend_remaining_usd?: string | null;
		spend_resets_at?: string | null;
		spend_limit_exceeded?: boolean | null;
	};
	'auditLogs.list': {
		schema_version?: string | null;
		events?: Array<FishaudioAuditLogV1Event> | null;
		/** More events are ready now: call again with `next_cursor`. */
		has_more?: boolean | null;
		/** Always set. Store it and pass it as `cursor` on the next call, even when this page is empty. */
		next_cursor?: string | null;
	};
	'availablePhoneNumbers.list': {
		/** Inventory entries forwarded from the provider (number, region, pricing). */
		available_phone_numbers?: Array<Record<string, FishaudioJsonValue>> | null;
	};
	'backgroundSounds.create': {
		_id?: string | null;
		name?: string | null;
		duration_seconds?: number | null;
		size_bytes?: number | null;
		created_at?: string | null;
	};
	'backgroundSounds.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'backgroundSounds.list': {
		background_sounds?: Array<FishaudioAgentBackgroundSoundEntity> | null;
		total?: number | null;
	};
	'knowledgeFolders.create': {
		folder_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'knowledgeFolders.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeFolders.list': {
		folders?: Array<FishaudioPublicKnowledgeFolder> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'knowledgeFolders.update': {
		folder_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'knowledgeSources.create': {
		knowledge_source_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		/** The knowledge folder this source is in; null at the root. Folders are managed with `/v1/agent/knowledge-folders`. */
		folder_id?: string | null;
		file_name?: string | null;
		size_bytes?: number | null;
		chunk_count?: number | null;
		/** Increments every time the content is replaced. Drafts always use the newest revision; published versions pin the revision current at publish time. */
		revision_number?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The full current text content. */
		content?: string | null;
	};
	'knowledgeSources.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeSources.get': {
		knowledge_source_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		/** The knowledge folder this source is in; null at the root. Folders are managed with `/v1/agent/knowledge-folders`. */
		folder_id?: string | null;
		file_name?: string | null;
		size_bytes?: number | null;
		chunk_count?: number | null;
		/** Increments every time the content is replaced. Drafts always use the newest revision; published versions pin the revision current at publish time. */
		revision_number?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The full current text content. */
		content?: string | null;
	};
	'knowledgeSources.list': {
		knowledge_sources?: Array<FishaudioPublicKnowledgeSourceSummary> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'knowledgeSources.listAgents': {
		/** Agents that reference this resource in their configuration. */
		agents?: Array<FishaudioPublicDependentAgent> | null;
		total?: number | null;
	};
	'knowledgeSources.update': {
		knowledge_source_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		/** The knowledge folder this source is in; null at the root. Folders are managed with `/v1/agent/knowledge-folders`. */
		folder_id?: string | null;
		file_name?: string | null;
		size_bytes?: number | null;
		chunk_count?: number | null;
		/** Increments every time the content is replaced. Drafts always use the newest revision; published versions pin the revision current at publish time. */
		revision_number?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** The full current text content. */
		content?: string | null;
	};
	'llmModels.list': {
		llm_models?: Array<FishaudioPublicLLMModel> | null;
	};
	'phoneCalls.place': {
		session_id?: string | null;
		status?: string | null;
	};
	'phoneNumbers.create': {
		phone_number_id?: string | null;
		workspace_id?: string | null;
		/** E.164, e.g. +14155550123. */
		phone_number?: string | null;
		provider?: string | null;
		label?: string | null;
		/** Inbound calls route to this agent; unbound numbers ring busy. */
		agent_id?: string | null;
		/** Managed `twilio` numbers: the caller ID a transfer target sees, on cold and warm transfers alike. `agent_number` shows this number, `original_caller` shows the caller's own number (a warm transfer falls back to this number when the caller withholds theirs). `null` for imported `sip` numbers,… */
		transfer_caller_id?: string | null;
		/** Deprecated, read `transfer_caller_id`. True when it is `original_caller`. */
		cold_transfer_use_original_caller?: boolean | null;
		/** Deprecated, read `caller_id_sync_status`. Whether the carrier has confirmed the original caller policy for cold transfers, `null` while unknown. */
		cold_transfer_use_original_caller_effective?: boolean | null;
		/** `synced` once the carrier confirmed the policy, `pending` while it is being applied, `error` when the last attempt failed (send `retry_caller_id_sync`), `carrier_managed` for imported `sip` numbers. */
		caller_id_sync_status?: string | null;
		/** Why the last synchronization failed; empty otherwise. */
		caller_id_sync_error?: string | null;
		status?: string | null;
		/** Why the number is in `error`, `null` in every other status. `out_of_credit` means the API credit balance could not pay the number's daily fee, so the number is suspended and refuses calls. Top up API credit and it resumes by itself. A number left unpaid for 30 days is released.… */
		status_reason?: string | null;
		/** What failed when status is `error`; empty otherwise. */
		status_detail?: string | null;
		/** Whether the number can place calls (outbound and warm-transfer consult legs): managed `twilio` always, imported `sip` only when a termination was configured. */
		supports_outbound?: boolean | null;
		/** Imported `sip` numbers: the customer trunk's termination host. */
		termination_uri?: string | null;
		/** Imported `sip` numbers: the inbound digest username. Passwords are never echoed. */
		inbound_auth_username?: string | null;
		/** Imported `sip` numbers: allowed source IPs/CIDRs. */
		inbound_allowed_addresses?: Array<string> | null;
		/** Imported `sip` numbers: termination transport. */
		termination_transport?: string | null;
		/** Imported `sip` numbers: the termination digest username. Passwords are never echoed. */
		termination_auth_username?: string | null;
		/** Imported `sip` numbers: custom SIP headers added to every outbound INVITE through the termination. */
		termination_headers?: Record<string, string> | null;
		/** `whatsapp` numbers: the phone number id at Meta (the one in the Meta app's WhatsApp settings). `null` for every other provider. */
		whatsapp_phone_number_id?: string | null;
		/** `whatsapp` numbers: id of the WhatsApp account (WABA connection) this number belongs to. `null` for every other provider. */
		whatsapp_account_id?: string | null;
		/** `whatsapp` numbers: the four switches, all keys always present (a key never set reads as its default: calling, messaging and typing indicator on, audio reply off). Change them with `PATCH /v1/agent/phone-numbers/{phone_number_id}`. `null` for every other provider. */
		whatsapp_settings?: FishaudioPublicWhatsAppSettings | null;
		/** Imported `sip` numbers: point your trunk's origination (inbound calls) at this address. `null` for other numbers. */
		sip_origination_uri?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'phoneNumbers.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'phoneNumbers.get': {
		phone_number_id?: string | null;
		workspace_id?: string | null;
		/** E.164, e.g. +14155550123. */
		phone_number?: string | null;
		provider?: string | null;
		label?: string | null;
		/** Inbound calls route to this agent; unbound numbers ring busy. */
		agent_id?: string | null;
		/** Managed `twilio` numbers: the caller ID a transfer target sees, on cold and warm transfers alike. `agent_number` shows this number, `original_caller` shows the caller's own number (a warm transfer falls back to this number when the caller withholds theirs). `null` for imported `sip` numbers,… */
		transfer_caller_id?: string | null;
		/** Deprecated, read `transfer_caller_id`. True when it is `original_caller`. */
		cold_transfer_use_original_caller?: boolean | null;
		/** Deprecated, read `caller_id_sync_status`. Whether the carrier has confirmed the original caller policy for cold transfers, `null` while unknown. */
		cold_transfer_use_original_caller_effective?: boolean | null;
		/** `synced` once the carrier confirmed the policy, `pending` while it is being applied, `error` when the last attempt failed (send `retry_caller_id_sync`), `carrier_managed` for imported `sip` numbers. */
		caller_id_sync_status?: string | null;
		/** Why the last synchronization failed; empty otherwise. */
		caller_id_sync_error?: string | null;
		status?: string | null;
		/** Why the number is in `error`, `null` in every other status. `out_of_credit` means the API credit balance could not pay the number's daily fee, so the number is suspended and refuses calls. Top up API credit and it resumes by itself. A number left unpaid for 30 days is released.… */
		status_reason?: string | null;
		/** What failed when status is `error`; empty otherwise. */
		status_detail?: string | null;
		/** Whether the number can place calls (outbound and warm-transfer consult legs): managed `twilio` always, imported `sip` only when a termination was configured. */
		supports_outbound?: boolean | null;
		/** Imported `sip` numbers: the customer trunk's termination host. */
		termination_uri?: string | null;
		/** Imported `sip` numbers: the inbound digest username. Passwords are never echoed. */
		inbound_auth_username?: string | null;
		/** Imported `sip` numbers: allowed source IPs/CIDRs. */
		inbound_allowed_addresses?: Array<string> | null;
		/** Imported `sip` numbers: termination transport. */
		termination_transport?: string | null;
		/** Imported `sip` numbers: the termination digest username. Passwords are never echoed. */
		termination_auth_username?: string | null;
		/** Imported `sip` numbers: custom SIP headers added to every outbound INVITE through the termination. */
		termination_headers?: Record<string, string> | null;
		/** `whatsapp` numbers: the phone number id at Meta (the one in the Meta app's WhatsApp settings). `null` for every other provider. */
		whatsapp_phone_number_id?: string | null;
		/** `whatsapp` numbers: id of the WhatsApp account (WABA connection) this number belongs to. `null` for every other provider. */
		whatsapp_account_id?: string | null;
		/** `whatsapp` numbers: the four switches, all keys always present (a key never set reads as its default: calling, messaging and typing indicator on, audio reply off). Change them with `PATCH /v1/agent/phone-numbers/{phone_number_id}`. `null` for every other provider. */
		whatsapp_settings?: FishaudioPublicWhatsAppSettings | null;
		/** Imported `sip` numbers: point your trunk's origination (inbound calls) at this address. `null` for other numbers. */
		sip_origination_uri?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'phoneNumbers.list': {
		phone_numbers?: Array<FishaudioPublicPhoneNumberEntity> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'phoneNumbers.update': {
		phone_number_id?: string | null;
		workspace_id?: string | null;
		/** E.164, e.g. +14155550123. */
		phone_number?: string | null;
		provider?: string | null;
		label?: string | null;
		/** Inbound calls route to this agent; unbound numbers ring busy. */
		agent_id?: string | null;
		/** Managed `twilio` numbers: the caller ID a transfer target sees, on cold and warm transfers alike. `agent_number` shows this number, `original_caller` shows the caller's own number (a warm transfer falls back to this number when the caller withholds theirs). `null` for imported `sip` numbers,… */
		transfer_caller_id?: string | null;
		/** Deprecated, read `transfer_caller_id`. True when it is `original_caller`. */
		cold_transfer_use_original_caller?: boolean | null;
		/** Deprecated, read `caller_id_sync_status`. Whether the carrier has confirmed the original caller policy for cold transfers, `null` while unknown. */
		cold_transfer_use_original_caller_effective?: boolean | null;
		/** `synced` once the carrier confirmed the policy, `pending` while it is being applied, `error` when the last attempt failed (send `retry_caller_id_sync`), `carrier_managed` for imported `sip` numbers. */
		caller_id_sync_status?: string | null;
		/** Why the last synchronization failed; empty otherwise. */
		caller_id_sync_error?: string | null;
		status?: string | null;
		/** Why the number is in `error`, `null` in every other status. `out_of_credit` means the API credit balance could not pay the number's daily fee, so the number is suspended and refuses calls. Top up API credit and it resumes by itself. A number left unpaid for 30 days is released.… */
		status_reason?: string | null;
		/** What failed when status is `error`; empty otherwise. */
		status_detail?: string | null;
		/** Whether the number can place calls (outbound and warm-transfer consult legs): managed `twilio` always, imported `sip` only when a termination was configured. */
		supports_outbound?: boolean | null;
		/** Imported `sip` numbers: the customer trunk's termination host. */
		termination_uri?: string | null;
		/** Imported `sip` numbers: the inbound digest username. Passwords are never echoed. */
		inbound_auth_username?: string | null;
		/** Imported `sip` numbers: allowed source IPs/CIDRs. */
		inbound_allowed_addresses?: Array<string> | null;
		/** Imported `sip` numbers: termination transport. */
		termination_transport?: string | null;
		/** Imported `sip` numbers: the termination digest username. Passwords are never echoed. */
		termination_auth_username?: string | null;
		/** Imported `sip` numbers: custom SIP headers added to every outbound INVITE through the termination. */
		termination_headers?: Record<string, string> | null;
		/** `whatsapp` numbers: the phone number id at Meta (the one in the Meta app's WhatsApp settings). `null` for every other provider. */
		whatsapp_phone_number_id?: string | null;
		/** `whatsapp` numbers: id of the WhatsApp account (WABA connection) this number belongs to. `null` for every other provider. */
		whatsapp_account_id?: string | null;
		/** `whatsapp` numbers: the four switches, all keys always present (a key never set reads as its default: calling, messaging and typing indicator on, audio reply off). Change them with `PATCH /v1/agent/phone-numbers/{phone_number_id}`. `null` for every other provider. */
		whatsapp_settings?: FishaudioPublicWhatsAppSettings | null;
		/** Imported `sip` numbers: point your trunk's origination (inbound calls) at this address. `null` for other numbers. */
		sip_origination_uri?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'phoneNumbers.updateSip': {
		phone_number_id?: string | null;
		workspace_id?: string | null;
		/** E.164, e.g. +14155550123. */
		phone_number?: string | null;
		provider?: string | null;
		label?: string | null;
		/** Inbound calls route to this agent; unbound numbers ring busy. */
		agent_id?: string | null;
		/** Managed `twilio` numbers: the caller ID a transfer target sees, on cold and warm transfers alike. `agent_number` shows this number, `original_caller` shows the caller's own number (a warm transfer falls back to this number when the caller withholds theirs). `null` for imported `sip` numbers,… */
		transfer_caller_id?: string | null;
		/** Deprecated, read `transfer_caller_id`. True when it is `original_caller`. */
		cold_transfer_use_original_caller?: boolean | null;
		/** Deprecated, read `caller_id_sync_status`. Whether the carrier has confirmed the original caller policy for cold transfers, `null` while unknown. */
		cold_transfer_use_original_caller_effective?: boolean | null;
		/** `synced` once the carrier confirmed the policy, `pending` while it is being applied, `error` when the last attempt failed (send `retry_caller_id_sync`), `carrier_managed` for imported `sip` numbers. */
		caller_id_sync_status?: string | null;
		/** Why the last synchronization failed; empty otherwise. */
		caller_id_sync_error?: string | null;
		status?: string | null;
		/** Why the number is in `error`, `null` in every other status. `out_of_credit` means the API credit balance could not pay the number's daily fee, so the number is suspended and refuses calls. Top up API credit and it resumes by itself. A number left unpaid for 30 days is released.… */
		status_reason?: string | null;
		/** What failed when status is `error`; empty otherwise. */
		status_detail?: string | null;
		/** Whether the number can place calls (outbound and warm-transfer consult legs): managed `twilio` always, imported `sip` only when a termination was configured. */
		supports_outbound?: boolean | null;
		/** Imported `sip` numbers: the customer trunk's termination host. */
		termination_uri?: string | null;
		/** Imported `sip` numbers: the inbound digest username. Passwords are never echoed. */
		inbound_auth_username?: string | null;
		/** Imported `sip` numbers: allowed source IPs/CIDRs. */
		inbound_allowed_addresses?: Array<string> | null;
		/** Imported `sip` numbers: termination transport. */
		termination_transport?: string | null;
		/** Imported `sip` numbers: the termination digest username. Passwords are never echoed. */
		termination_auth_username?: string | null;
		/** Imported `sip` numbers: custom SIP headers added to every outbound INVITE through the termination. */
		termination_headers?: Record<string, string> | null;
		/** `whatsapp` numbers: the phone number id at Meta (the one in the Meta app's WhatsApp settings). `null` for every other provider. */
		whatsapp_phone_number_id?: string | null;
		/** `whatsapp` numbers: id of the WhatsApp account (WABA connection) this number belongs to. `null` for every other provider. */
		whatsapp_account_id?: string | null;
		/** `whatsapp` numbers: the four switches, all keys always present (a key never set reads as its default: calling, messaging and typing indicator on, audio reply off). Change them with `PATCH /v1/agent/phone-numbers/{phone_number_id}`. `null` for every other provider. */
		whatsapp_settings?: FishaudioPublicWhatsAppSettings | null;
		/** Imported `sip` numbers: point your trunk's origination (inbound calls) at this address. `null` for other numbers. */
		sip_origination_uri?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'pronunciationDictionaries.create': {
		/** Stable dictionary identifier. */
		id?: string | null;
		/** Display name for the dictionary. */
		name?: string | null;
		/** Free-form description shown in the web app. */
		description?: string | null;
		/** Identifier of the latest published version, or null when the dictionary has never been published. */
		latest_version_id?: string | null;
		/** Number of rules in the latest published version. */
		item_count?: number | null;
		/** Voice model last used by the dictionary's preview player, or null when it was never previewed. */
		preview_voice_id?: string | null;
		/** TTS model last used by the dictionary's preview player, or null when it was never previewed. */
		preview_model?: string | null;
		/** Creation time (UTC). */
		created_at?: string | null;
		/** Last content or metadata update time (UTC). */
		updated_at?: string | null;
	};
	'pronunciationDictionaries.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'pronunciationDictionaries.get': {
		/** Stable dictionary identifier. */
		id?: string | null;
		/** Display name for the dictionary. */
		name?: string | null;
		/** Free-form description shown in the web app. */
		description?: string | null;
		/** Identifier of the latest published version, or null when the dictionary has never been published. */
		latest_version_id?: string | null;
		/** Number of rules in the latest published version. */
		item_count?: number | null;
		/** Voice model last used by the dictionary's preview player, or null when it was never previewed. */
		preview_voice_id?: string | null;
		/** TTS model last used by the dictionary's preview player, or null when it was never previewed. */
		preview_model?: string | null;
		/** Creation time (UTC). */
		created_at?: string | null;
		/** Last content or metadata update time (UTC). */
		updated_at?: string | null;
	};
	'pronunciationDictionaries.list': {
		/** Dictionaries in this page, newest updated first. */
		dictionaries?: Array<FishaudioPronunciationDictionaryV1Entity> | null;
		/** Whether another page exists after this one. */
		has_more?: boolean | null;
		/** Opaque cursor for the next page; pass it as `cursor`. Null when there is no next page. */
		next_cursor?: string | null;
		/** Rows matching the filters across all pages. Always set in page mode; set on the cursor path only with `include_total=true`. */
		total?: number | null;
	};
	'pronunciationDictionaries.update': {
		/** Stable dictionary identifier. */
		id?: string | null;
		/** Display name for the dictionary. */
		name?: string | null;
		/** Free-form description shown in the web app. */
		description?: string | null;
		/** Identifier of the latest published version, or null when the dictionary has never been published. */
		latest_version_id?: string | null;
		/** Number of rules in the latest published version. */
		item_count?: number | null;
		/** Voice model last used by the dictionary's preview player, or null when it was never previewed. */
		preview_voice_id?: string | null;
		/** TTS model last used by the dictionary's preview player, or null when it was never previewed. */
		preview_model?: string | null;
		/** Creation time (UTC). */
		created_at?: string | null;
		/** Last content or metadata update time (UTC). */
		updated_at?: string | null;
	};
	'pronunciationDictionaries.versions.compare': {
		/** Target (viewed) version. */
		version_id?: string | null;
		/** Base version the target is compared against. */
		base_version_id?: string | null;
		/** Number of added rows. */
		added?: number | null;
		/** Number of removed rows. */
		removed?: number | null;
		/** Number of changed rows. */
		changed?: number | null;
		/** Per-rule diff rows in target order, with removed rows last. */
		rows?: Array<FishaudioPronunciationDictionaryV1CompareRow> | null;
	};
	'pronunciationDictionaries.versions.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'pronunciationDictionaries.versions.get': {
		/** Stable version identifier. */
		id?: string | null;
		/** Dictionary this version belongs to. */
		dictionary_id?: string | null;
		/** Version note entered when publishing. */
		description?: string | null;
		/** Monotonic version number within the dictionary. Null only for versions published before version numbers existed. */
		version_number?: number | null;
		/** Rules added relative to the previous version. */
		added_count?: number | null;
		/** Rules removed relative to the previous version. */
		removed_count?: number | null;
		/** Rules whose key, value, type or case sensitivity changed. */
		changed_count?: number | null;
		/** Total number of rules in this version. */
		item_count?: number | null;
		/** Publish time (UTC). */
		created_at?: string | null;
		/** Rules in application order. */
		items?: Array<FishaudioPronunciationDictionaryV1Item> | null;
	};
	'pronunciationDictionaries.versions.list': {
		/** Versions in this page, newest published first. */
		versions?: Array<FishaudioPronunciationDictionaryV1VersionEntity> | null;
		/** Whether another page exists after this one. */
		has_more?: boolean | null;
		/** Opaque cursor for the next page; pass it as `cursor`. Null when there is no next page. */
		next_cursor?: string | null;
		/** Rows matching the filters across all pages. Always set in page mode; set on the cursor path only with `include_total=true`. */
		total?: number | null;
	};
	'pronunciationDictionaries.versions.publish': {
		/** Stable version identifier. */
		id?: string | null;
		/** Dictionary this version belongs to. */
		dictionary_id?: string | null;
		/** Version note entered when publishing. */
		description?: string | null;
		/** Monotonic version number within the dictionary. Null only for versions published before version numbers existed. */
		version_number?: number | null;
		/** Rules added relative to the previous version. */
		added_count?: number | null;
		/** Rules removed relative to the previous version. */
		removed_count?: number | null;
		/** Rules whose key, value, type or case sensitivity changed. */
		changed_count?: number | null;
		/** Total number of rules in this version. */
		item_count?: number | null;
		/** Publish time (UTC). */
		created_at?: string | null;
		/** Rules in application order. */
		items?: Array<FishaudioPronunciationDictionaryV1Item> | null;
	};
	'sessions.create': {
		session_id?: string | null;
		expires_at?: string | null;
		max_duration_seconds?: number | null;
		transport?: string | null;
		livekit_url?: string | null;
		token?: string | null;
	};
	'sessions.end': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'sessions.get': {
		session_id?: string | null;
		agent_id?: string | null;
		agent_name?: string | null;
		name?: string | null;
		end_user_id?: string | null;
		status?: string | null;
		end_reason?: string | null;
		/** How the conversation went, derived from `status` and `end_reason`. Current values: `active` is still going; `resolved` ended normally, which does not mean the caller's problem was solved; `escalated` was transferred to a person; `missed` is a call nobody connected to, or one the caller left… */
		conversation_status?: string | null;
		/** Why an inbound phone call was refused before entering a session (when end_reason is call_rejected). Null on all other sessions. */
		rejection_reason?: string | null;
		/** Human-readable detail for rejection_reason when extra context is available, such as missing dynamic variable names or phone number status. Null when no extra context applies. Intended for display, wording is not guaranteed to stay stable. */
		rejection_detail?: string | null;
		source?: string | null;
		direction?: string | null;
		dial_status?: string | null;
		/** busy, no_answer and failed: the final SIP response code the carrier or your SIP trunk gave to the outbound dial. Null on an answered call and when it gave none. */
		dial_sip_status?: number | null;
		/** The reason text the carrier or your SIP trunk sent with dial_sip_status, verbatim, for example `Busy here`. Null when it sent none. */
		dial_sip_reason?: string | null;
		answered_by?: string | null;
		caller_number?: string | null;
		caller_id_withheld?: boolean | null;
		dialed_number?: string | null;
		sip_call_id?: string | null;
		call_sid?: string | null;
		timezone?: string | null;
		created_at?: string | null;
		started_at?: string | null;
		ended_at?: string | null;
		duration_seconds?: number | null;
		/** Seconds of the session that were billed at the silence rate: of every stretch in which neither side spoke, the part past its first 10 seconds. They are part of the billed agent seconds. Null when none were: the session had no such silence, is not billed yet, or is priced by an Enterprise… */
		silence_duration_seconds?: number | null;
		/** What the silence rate took off the session's bill, in USD as a decimal string with six decimals, for example `0.066500`: the price of silence_duration_seconds at the session's own agent minute, less what they were billed. Null whenever silence_duration_seconds is null. */
		silence_saved_amount?: string | null;
		participant_identity?: string | null;
		agent_participant_identity?: string | null;
		agent_joined_at?: string | null;
		metadata?: Record<string, FishaudioVendorJsonValue> | null;
		content_purged_at?: string | null;
		keypad_menu?: FishaudioAgentSessionKeypadMenu | null;
		/** The stretches of the session that were billed at the silence rate, oldest first, never overlapping. Each lies inside the seconds billed at the agent rate. Their time adds up to silence_duration_seconds in whole seconds, except for a silence whose position was not recorded, which has no window.… */
		silence_windows?: Array<FishaudioAgentSessionSilenceWindow> | null;
		unattributed_llm_usage?: Array<FishaudioLLMMessageUsage> | null;
		items?: Array<
			| FishaudioAgentSessionMessageItem
			| FishaudioAgentSessionToolCallItem
			| FishaudioAgentSessionTransferItem
			| FishaudioAgentSessionToolResultItem
		> | null;
		analysis?: FishaudioAgentSessionAnalysisResult | null;
		llm_endpoint_errors?: Array<FishaudioAgentSessionLlmEndpointError> | null;
		llm_fallbacks?: Array<FishaudioAgentSessionLlmFallback> | null;
		engine_fallbacks?: Array<FishaudioAgentSessionEngineFallback> | null;
		/** Per-turn latency, ascending by `turn_id`. Only returned when `include=turns` is set; null otherwise. A turn's messages and tool calls are in `items` with the same `turn_id`. */
		turns?: Array<FishaudioAgentSessionTurn> | null;
	};
	'sessions.getRecording': {
		session_id?: string | null;
		status?: string | null;
		tracks?: Array<FishaudioAgentSessionRecordingTrackEntity> | null;
		transfers?: Array<FishaudioAgentSessionTransferRecordingEntity> | null;
		error?: string | null;
		error_code?: string | null;
		error_message?: string | null;
	};
	'sessions.list': {
		sessions?: Array<FishaudioAgentSessionSummary> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'sessions.listen': {
		session_id?: string | null;
		expires_at?: string | null;
		transport?: string | null;
		livekit_url?: string | null;
		token?: string | null;
	};
	'sessions.rerunAnalysis': {
		status?: string | null;
		summary?: string | null;
		data?: Array<FishaudioAgentSessionAnalysisDataValue> | null;
		criteria_results?: Array<FishaudioAgentSessionAnalysisCriterionResult> | null;
		/** error: why the analysis failed. Null for every other status. */
		error?: string | null;
		/** True when the transcript still looked cut short after the analysis waited for it, so the summary, data and criteria may rest on an incomplete conversation. Can be true for completed and skipped. */
		transcript_incomplete?: boolean | null;
		/** When the analysis finished, as an RFC 3339 timestamp in UTC, for example `2026-07-20T06:05:07.250000Z`. Null while it has not finished. */
		finished_at?: string | null;
	};
	'speech.infill': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'speech.synthesize': FileOutput;
	'speech.synthesizeWithTimestamps': {
		/** The response body as text. */
		text: string;
		/** The content type Fishaudio answered with. */
		contentType: string | null;
	};
	'speech.transcribe': {
		text?: string | null;
		/** Duration of the audio in seconds */
		duration?: number | null;
		segments?: Array<FishaudioASRSegment> | null;
		/** Detected language as an ISO 639-1 code (e.g. `en`, `ja`). Omitted if no language is detected. */
		language_code?: string | null;
		/** Detected language name (e.g. `English`). For display only; use `language_code` in code. */
		language?: string | null;
	};
	'testFolders.create': {
		folder_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'testFolders.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'testFolders.list': {
		folders?: Array<FishaudioPublicTestFolder> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'testFolders.update': {
		folder_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'testRuns.get': {
		run_id?: string | null;
		test_id?: string | null;
		agent_id?: string | null;
		batch_id?: string | null;
		test_type?: string | null;
		/** Which repeat of the test in its batch this run is. */
		repeat_index?: number | null;
		status?: string | null;
		/** The judge could not decide, or a tool call had no mock answer. */
		needs_review?: boolean | null;
		error?: string | null;
		/** The model that judged the run and the reasoning level it judged at. Null on a `tool` test, which has no judge, on a run that ended before its judge was asked, and on `next_reply` runs from before the field existed. Simulation runs from before the judge could be chosen have a null level. */
		judge?: FishaudioAgentTestJudge | null;
		usage?: FishaudioPublicAgentTestRunUsage | null;
		created_at?: string | null;
		started_at?: string | null;
		finished_at?: string | null;
		/** The reply a scripted test judged. */
		agent_reply?: string | null;
		judge_reasoning?: string | null;
		/** The agent draft's config hash the run tested. */
		config_hash?: string | null;
		latency_ms?: number | null;
		simulation_result?: FishaudioAgentTestSimulationResult | null;
		/** The channel the run played. */
		channel?: string | null;
		turns_used?: number | null;
		ended_by?: string | null;
		mock_gaps?: Array<FishaudioAgentTestMockGap> | null;
	};
	'testRuns.list': {
		runs?: Array<FishaudioPublicAgentTestRunSummary> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'testSettings.get': {
		/** The workspace these settings belong to. */
		workspace_id?: string | null;
		/** The judge of a Single Turn or Simulation test that names no `judge` of its own, with the reasoning level it judges at. Always the judge such a test is judged by. */
		judge?: FishaudioAgentTestJudge | null;
		/** True while the workspace has not set `judge` and reads the platform default. */
		judge_is_default?: boolean | null;
	};
	'testSettings.update': {
		/** The workspace these settings belong to. */
		workspace_id?: string | null;
		/** The judge of a Single Turn or Simulation test that names no `judge` of its own, with the reasoning level it judges at. Always the judge such a test is judged by. */
		judge?: FishaudioAgentTestJudge | null;
		/** True while the workspace has not set `judge` and reads the platform default. */
		judge_is_default?: boolean | null;
	};
	'tests.create': {
		test_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		test_type?: string | null;
		/** The test folder the test is in (`/v1/agent/test-folders`), null outside any folder. */
		folder_id?: string | null;
		/** Agents this test is attached to. */
		agent_ids?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
		conversation?: Array<FishaudioPublicAgentTestMessage> | null;
		expectation?: string | null;
		success_examples?: Array<string> | null;
		failure_examples?: Array<string> | null;
		referenced_tool?: FishaudioAgentTestReferencedTool | null;
		tool_parameters?: Array<FishaudioAgentTestToolParameter> | null;
		verify_absence?: boolean | null;
		simulation?: FishaudioAgentTestSimulationConfig | null;
		/** The channel a Single Turn or Tool test plays. null is web_voice. A Simulation test has its own in simulation.channel. */
		channel?: string | null;
		dynamic_variables?: Record<string, string | number | boolean> | null;
		/** The judge of a `next_reply` or `simulation` test. Null follows the workspace's Tests settings (`GET /v1/agent/test-settings`). A `tool` test has no judge, it is null there. */
		judge?: FishaudioAgentTestJudge | null;
	};
	'tests.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'tests.get': {
		test_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		test_type?: string | null;
		/** The test folder the test is in (`/v1/agent/test-folders`), null outside any folder. */
		folder_id?: string | null;
		/** Agents this test is attached to. */
		agent_ids?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
		conversation?: Array<FishaudioPublicAgentTestMessage> | null;
		expectation?: string | null;
		success_examples?: Array<string> | null;
		failure_examples?: Array<string> | null;
		referenced_tool?: FishaudioAgentTestReferencedTool | null;
		tool_parameters?: Array<FishaudioAgentTestToolParameter> | null;
		verify_absence?: boolean | null;
		simulation?: FishaudioAgentTestSimulationConfig | null;
		/** The channel a Single Turn or Tool test plays. null is web_voice. A Simulation test has its own in simulation.channel. */
		channel?: string | null;
		dynamic_variables?: Record<string, string | number | boolean> | null;
		/** The judge of a `next_reply` or `simulation` test. Null follows the workspace's Tests settings (`GET /v1/agent/test-settings`). A `tool` test has no judge, it is null there. */
		judge?: FishaudioAgentTestJudge | null;
	};
	'tests.list': {
		tests?: Array<FishaudioPublicAgentTestSummary> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'tests.update': {
		test_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		test_type?: string | null;
		/** The test folder the test is in (`/v1/agent/test-folders`), null outside any folder. */
		folder_id?: string | null;
		/** Agents this test is attached to. */
		agent_ids?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
		conversation?: Array<FishaudioPublicAgentTestMessage> | null;
		expectation?: string | null;
		success_examples?: Array<string> | null;
		failure_examples?: Array<string> | null;
		referenced_tool?: FishaudioAgentTestReferencedTool | null;
		tool_parameters?: Array<FishaudioAgentTestToolParameter> | null;
		verify_absence?: boolean | null;
		simulation?: FishaudioAgentTestSimulationConfig | null;
		/** The channel a Single Turn or Tool test plays. null is web_voice. A Simulation test has its own in simulation.channel. */
		channel?: string | null;
		dynamic_variables?: Record<string, string | number | boolean> | null;
		/** The judge of a `next_reply` or `simulation` test. Null follows the workspace's Tests settings (`GET /v1/agent/test-settings`). A `tool` test has no judge, it is null there. */
		judge?: FishaudioAgentTestJudge | null;
	};
	'tokens.mint': {
		/** Single-use ephemeral token plaintext (`ek-fish-...`). Returned once. */
		token?: string | null;
		/** Stable non-secret identifier (`etk_...`). */
		token_id?: string | null;
		/** UTC timestamp after which this token can no longer be redeemed. */
		expires_at?: string | null;
		/** Remaining lifetime in seconds at issuance. */
		expires_in?: number | null;
		/** Granted scopes for this ephemeral token. */
		scopes?: Array<string> | null;
		/** Whether this token is single-use. */
		single_use?: boolean | null;
		/** Maximum session duration in seconds once connected. */
		max_session_duration_seconds?: number | null;
	};
	'tools.create': {
		tool_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		tool_type?: string | null;
		method?: string | null;
		url?: string | null;
		/** How many agents reference this tool in their draft configuration. */
		used_by?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Older shape of `parameters`: each entry becomes a required string parameter. Mutually exclusive with `parameters` in one request. Reads return both, `arguments` being the string parameters of the schema. */
		arguments?: Array<FishaudioAgentWebhookArgumentPayload> | null;
		/** Call parameters as a JSON Schema object (draft 2020-12): `type: object` (filled in when omitted), `properties`, `required`. Standard meaning throughout: `required` means the key must be present, `type: ["string", "null"]` allows null, `minLength: 1` makes a string non-empty, `enum` and `pattern`… */
		parameters?: Record<string, FishaudioVendorJsonValue> | null;
		/** Whether the agent runtime checks each call's arguments against `parameters` before running the tool. `legacy` (the default for tools created with `arguments`, and every tool from before this field existed): no check, the model's arguments run as sent. `strict` (the default for tools created with… */
		parameter_mode?: string | null;
		content_type?: string | null;
		body_template?: string | null;
		headers?: Array<FishaudioPublicToolHeader> | null;
		timeout_seconds?: number | null;
		error_handling?: string | null;
		mock_responses?: Array<FishaudioAgentWebhookMockResponsePayload> | null;
		expects_response?: boolean | null;
		execution_mode?: string | null;
		/** What the caller hears as this tool starts, when the agent's own reply has not said anything yet. `auto` (the default for a new tool): the platform decides for each call whether a line is worth saying, and the model writes the line when one is said. `static`: the agent says `message` as written… */
		pre_tool_speech?: FishaudioAgentToolPreToolSpeech | null;
		/** Request signing state. Secrets are write-only: rotate returns the new one once. */
		signing?: FishaudioAgentWebhookToolSigningStatus | null;
		/** Problems with a saved tool that do not stop it from being saved. Empty when there are none. */
		warnings?: Array<FishaudioPublicAgentToolWarning> | null;
	};
	'tools.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'tools.deletePreviousSecret': {
		/** Whether requests carry `X-Fish-Webhook-Signature` (HMAC-SHA256 over `{t}.{body}`, the post-call webhook scheme). */
		enabled?: boolean | null;
		secret_created_at?: string | null;
		/** Set while the rotated-out secret still signs as a second `v1`; null once it expired or was revoked. */
		previous_secret_expires_at?: string | null;
	};
	'tools.deleteSigningSecret': {
		/** Whether requests carry `X-Fish-Webhook-Signature` (HMAC-SHA256 over `{t}.{body}`, the post-call webhook scheme). */
		enabled?: boolean | null;
		secret_created_at?: string | null;
		/** Set while the rotated-out secret still signs as a second `v1`; null once it expired or was revoked. */
		previous_secret_expires_at?: string | null;
	};
	'tools.get': {
		tool_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		tool_type?: string | null;
		method?: string | null;
		url?: string | null;
		/** How many agents reference this tool in their draft configuration. */
		used_by?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Older shape of `parameters`: each entry becomes a required string parameter. Mutually exclusive with `parameters` in one request. Reads return both, `arguments` being the string parameters of the schema. */
		arguments?: Array<FishaudioAgentWebhookArgumentPayload> | null;
		/** Call parameters as a JSON Schema object (draft 2020-12): `type: object` (filled in when omitted), `properties`, `required`. Standard meaning throughout: `required` means the key must be present, `type: ["string", "null"]` allows null, `minLength: 1` makes a string non-empty, `enum` and `pattern`… */
		parameters?: Record<string, FishaudioVendorJsonValue> | null;
		/** Whether the agent runtime checks each call's arguments against `parameters` before running the tool. `legacy` (the default for tools created with `arguments`, and every tool from before this field existed): no check, the model's arguments run as sent. `strict` (the default for tools created with… */
		parameter_mode?: string | null;
		content_type?: string | null;
		body_template?: string | null;
		headers?: Array<FishaudioPublicToolHeader> | null;
		timeout_seconds?: number | null;
		error_handling?: string | null;
		mock_responses?: Array<FishaudioAgentWebhookMockResponsePayload> | null;
		expects_response?: boolean | null;
		execution_mode?: string | null;
		/** What the caller hears as this tool starts, when the agent's own reply has not said anything yet. `auto` (the default for a new tool): the platform decides for each call whether a line is worth saying, and the model writes the line when one is said. `static`: the agent says `message` as written… */
		pre_tool_speech?: FishaudioAgentToolPreToolSpeech | null;
		/** Request signing state. Secrets are write-only: rotate returns the new one once. */
		signing?: FishaudioAgentWebhookToolSigningStatus | null;
		/** Problems with a saved tool that do not stop it from being saved. Empty when there are none. */
		warnings?: Array<FishaudioPublicAgentToolWarning> | null;
	};
	'tools.list': {
		tools?: Array<FishaudioPublicAgentToolSummary> | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		total?: number | null;
	};
	'tools.listAgents': {
		/** Agents that reference this resource in their configuration. */
		agents?: Array<FishaudioPublicDependentAgent> | null;
		total?: number | null;
	};
	'tools.rotateSigningSecret': {
		/** The new signing secret. Store it now: it is never returned again. */
		secret?: string | null;
		signing?: FishaudioAgentWebhookToolSigningStatus | null;
	};
	'tools.test': {
		/** HTTP status your endpoint returned; null when it was never reached. */
		status_code?: number | null;
		/** Reason phrase that came with the status, if any. */
		status_text?: string | null;
		/** Time from sending the request to the response, in milliseconds. */
		latency_ms?: number | null;
		/** Response body as text, cut to a size limit (see `response_truncated`). */
		response_body?: string | null;
		/** Response headers from your endpoint. */
		response_headers?: Record<string, string> | null;
		/** True when `response_body` was cut because the response was larger than the limit. */
		response_truncated?: boolean | null;
		/** Short reason when the request could not be completed; null when your endpoint answered. */
		error?: string | null;
	};
	'tools.update': {
		tool_id?: string | null;
		workspace_id?: string | null;
		name?: string | null;
		description?: string | null;
		tool_type?: string | null;
		method?: string | null;
		url?: string | null;
		/** How many agents reference this tool in their draft configuration. */
		used_by?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		/** Older shape of `parameters`: each entry becomes a required string parameter. Mutually exclusive with `parameters` in one request. Reads return both, `arguments` being the string parameters of the schema. */
		arguments?: Array<FishaudioAgentWebhookArgumentPayload> | null;
		/** Call parameters as a JSON Schema object (draft 2020-12): `type: object` (filled in when omitted), `properties`, `required`. Standard meaning throughout: `required` means the key must be present, `type: ["string", "null"]` allows null, `minLength: 1` makes a string non-empty, `enum` and `pattern`… */
		parameters?: Record<string, FishaudioVendorJsonValue> | null;
		/** Whether the agent runtime checks each call's arguments against `parameters` before running the tool. `legacy` (the default for tools created with `arguments`, and every tool from before this field existed): no check, the model's arguments run as sent. `strict` (the default for tools created with… */
		parameter_mode?: string | null;
		content_type?: string | null;
		body_template?: string | null;
		headers?: Array<FishaudioPublicToolHeader> | null;
		timeout_seconds?: number | null;
		error_handling?: string | null;
		mock_responses?: Array<FishaudioAgentWebhookMockResponsePayload> | null;
		expects_response?: boolean | null;
		execution_mode?: string | null;
		/** What the caller hears as this tool starts, when the agent's own reply has not said anything yet. `auto` (the default for a new tool): the platform decides for each call whether a line is worth saying, and the model writes the line when one is said. `static`: the agent says `message` as written… */
		pre_tool_speech?: FishaudioAgentToolPreToolSpeech | null;
		/** Request signing state. Secrets are write-only: rotate returns the new one once. */
		signing?: FishaudioAgentWebhookToolSigningStatus | null;
		/** Problems with a saved tool that do not stop it from being saved. Empty when there are none. */
		warnings?: Array<FishaudioPublicAgentToolWarning> | null;
	};
	'voices.create': {
		_id?: string | null;
		type?: string | null;
		title?: string | null;
		description?: string | null;
		cover_image?: string | null;
		train_mode?: string | null;
		state?: string | null;
		tags?: Array<string> | null;
		samples?: Array<FishaudioSampleEntity> | null;
		created_at?: string | null;
		updated_at?: string | null;
		languages?: Array<string> | null;
		visibility?: string | null;
		lock_visibility?: boolean | null;
		dmca_taken_down?: boolean | null;
		takedown_category?: string | null;
		default_text?: string | null;
		source?: string | null;
		licensed?: boolean | null;
		pvc_release_state?: string | null;
		pvc_notice_period_months?: number | null;
		pvc_released_at?: string | null;
		pvc_retire_requested_at?: string | null;
		pvc_retire_effective_at?: string | null;
		quality?: FishaudioModelQualityEntity | null;
		like_count?: number | null;
		mark_count?: number | null;
		shared_count?: number | null;
		task_count?: number | null;
		unliked?: boolean | null;
		liked?: boolean | null;
		marked?: boolean | null;
		author?: FishaudioAuthorEntity | null;
	};
	'voices.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'voices.design': {
		/** Generated voice candidates. */
		candidates?: Array<FishaudioVoiceDesignCandidate> | null;
	};
	'voices.get': {
		_id?: string | null;
		type?: string | null;
		title?: string | null;
		description?: string | null;
		cover_image?: string | null;
		train_mode?: string | null;
		state?: string | null;
		tags?: Array<string> | null;
		samples?: Array<FishaudioSampleEntity> | null;
		created_at?: string | null;
		updated_at?: string | null;
		languages?: Array<string> | null;
		visibility?: string | null;
		lock_visibility?: boolean | null;
		dmca_taken_down?: boolean | null;
		takedown_category?: string | null;
		default_text?: string | null;
		source?: string | null;
		licensed?: boolean | null;
		pvc_release_state?: string | null;
		pvc_notice_period_months?: number | null;
		pvc_released_at?: string | null;
		pvc_retire_requested_at?: string | null;
		pvc_retire_effective_at?: string | null;
		quality?: FishaudioModelQualityEntity | null;
		like_count?: number | null;
		mark_count?: number | null;
		shared_count?: number | null;
		task_count?: number | null;
		unliked?: boolean | null;
		liked?: boolean | null;
		marked?: boolean | null;
		author?: FishaudioAuthorEntity | null;
	};
	'voices.list': {
		max_offset?: number | null;
		accessible_upper_bound?: number | null;
		window_limited?: boolean | null;
		total_is_exact?: boolean | null;
		total?: number | null;
		items?: Array<FishaudioModelEntity> | null;
		has_more?: boolean | null;
	};
	'voices.update': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'wallet.getCredits': {
		has_billing_history?: boolean | null;
		balance_status?: string | null;
		package_credit?: string | null;
		reserved_credit?: string | null;
		available_credit?: string | null;
		has_credit?: boolean | null;
		_id?: string | null;
		user_id?: string | null;
		credit?: string | null;
		cumulative_top_up?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		has_phone_sha256?: boolean | null;
		has_free_credit?: boolean | null;
	};
	'wallet.getPackage': {
		subscription_source?: string | null;
		user_id?: string | null;
		type?: string | null;
		total?: number | null;
		balance?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		finished_at?: string | null;
		/** UTC day of month used for credit refreshes; clamp to the month's last day. Missing/null falls back to updated_at's UTC day. */
		anchor_day?: number | null;
		stripe_subscription_id?: string | null;
		stripe_price_id?: string | null;
		billing_period?: string | null;
		current_period_end?: string | null;
		cancel_at_period_end?: boolean | null;
		cancel_at?: string | null;
		scheduled_change?: Record<string, FishaudioJsonValue> | null;
		last_synced_at?: string | null;
		subscription_currency?: string | null;
		subscription_status?: string | null;
		extra_balance?: number | null;
		has_used_trial?: boolean | null;
	};
	'whatsappAccounts.create': {
		account_id?: string | null;
		workspace_id?: string | null;
		/** Id of the WhatsApp Business Account at Meta. */
		waba_id?: string | null;
		/** Id of the Meta app the account was connected with. */
		meta_app_id?: string | null;
		/** The business's verified name at Meta; empty if Meta has none. */
		display_name?: string | null;
		/** `error` means the credentials stopped working (for example the access token was revoked); `status_detail` says why. Connecting another number of the same WABA with fresh credentials brings it back to `active`. */
		status?: string | null;
		/** Why the account is in `error`; empty otherwise. */
		status_detail?: string | null;
		/** The callback URL to enter in your Meta app's WhatsApp webhook settings. Empty (`""`) when this deployment has no public origin configured. */
		webhook_callback_url?: string | null;
		/** The verify token to enter next to the callback URL in your Meta app's webhook settings. Not a secret of the platform: it is the handshake value Meta sends back. */
		webhook_verify_token?: string | null;
		/** When Meta's webhook handshake last succeeded. `null` until you have entered the callback URL and verify token in Meta and Meta has verified them; calls cannot reach your agent before that. */
		webhook_verified_at?: string | null;
		/** The account's connected numbers, newest first. */
		phone_numbers?: Array<FishaudioPublicPhoneNumberEntity> | null;
		created_at?: string | null;
	};
	'whatsappAccounts.delete': {
		/** Fishaudio accepted the call; it answered with no body. */
		success: true;
	};
	'whatsappAccounts.get': {
		account_id?: string | null;
		workspace_id?: string | null;
		/** Id of the WhatsApp Business Account at Meta. */
		waba_id?: string | null;
		/** Id of the Meta app the account was connected with. */
		meta_app_id?: string | null;
		/** The business's verified name at Meta; empty if Meta has none. */
		display_name?: string | null;
		/** `error` means the credentials stopped working (for example the access token was revoked); `status_detail` says why. Connecting another number of the same WABA with fresh credentials brings it back to `active`. */
		status?: string | null;
		/** Why the account is in `error`; empty otherwise. */
		status_detail?: string | null;
		/** The callback URL to enter in your Meta app's WhatsApp webhook settings. Empty (`""`) when this deployment has no public origin configured. */
		webhook_callback_url?: string | null;
		/** The verify token to enter next to the callback URL in your Meta app's webhook settings. Not a secret of the platform: it is the handshake value Meta sends back. */
		webhook_verify_token?: string | null;
		/** When Meta's webhook handshake last succeeded. `null` until you have entered the callback URL and verify token in Meta and Meta has verified them; calls cannot reach your agent before that. */
		webhook_verified_at?: string | null;
		/** The account's connected numbers, newest first. */
		phone_numbers?: Array<FishaudioPublicPhoneNumberEntity> | null;
		created_at?: string | null;
	};
	'whatsappAccounts.list': {
		accounts?: Array<FishaudioPublicWhatsAppAccountEntity> | null;
		/** The callback URL to enter in your Meta app's webhook settings; the same value as on each account. Empty (`""`) when this deployment has no public origin configured. */
		webhook_callback_url?: string | null;
	};
};
