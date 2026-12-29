// Generated from AssemblyAI's OpenAPI spec (https://www.assemblyai.com/docs/openapi.yaml,
// fetched 2026-12-08); assemblyai-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type AssemblyAIJsonValue =
	| null
	| boolean
	| number
	| string
	| AssemblyAIJsonValue[]
	| { [key: string]: AssemblyAIJsonValue | undefined };

export const ASSEMBLYAI_OPERATION_IDS = [
	'dictation.transcribeRecording',
	'dictation.warm',
	'gateway.createChatCompletion',
	'gateway.createDecision',
	'gateway.createSavedPrompt',
	'gateway.createSpeechUnderstanding',
	'gateway.deleteSavedPrompt',
	'gateway.getSavedPrompt',
	'gateway.listAvailableModels',
	'gateway.updateSavedPrompt',
	'speech.generate',
	'speech.generateOpenAi',
	'speech.getWordTimings',
	'speech.listOpenAiModels',
	'speech.listOpenRouterModels',
	'sync.transcribe',
	'sync.warm',
	'tokens.create',
	'transcripts.create',
	'transcripts.delete',
	'transcripts.get',
	'transcripts.getRedactedAudio',
	'transcripts.getSubtitles',
	'transcripts.list',
	'transcripts.listParagraphs',
	'transcripts.listSentences',
	'transcripts.searchWords',
	'transcripts.upload',
] as const;

export type AssemblyAIOperationId = (typeof ASSEMBLYAI_OPERATION_IDS)[number];

/** Request body for [Action Items](https://www.assemblyai.com/docs/speech-understanding/action-items). */
export type AssemblyAIActionItemsRequestBodyInput = {
	action_items: {
		/** Option to include decision making in action items. */
		include_decisions?: AssemblyAIJsonValue;
		effort?: 'low' | 'medium';
	};
};

/** Request body for [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting). */
export type AssemblyAICustomFormattingRequestBodyInput = {
	custom_formatting: {
		/** Date format pattern (e.g., `"mm/dd/yyyy"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		date?: string;
		/** Phone number format pattern (e.g., `"(xxx)xxx-xxxx"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		phone_number?: string;
		/** Email format pattern (e.g., `"username@domain.com"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		email?: string;
	};
};

/** Your own LLM Gateway [chat completions request](https://www.assemblyai.com/docs/llm-gateway/chat-completions) for the rewrite, used instead of `llm_instruction`. Send `llm` or `llm_instruction`, not both, or the request is rejected with `400`. Put the transcript in the request in one of two… */
export type AssemblyAIDictationDictationLlmRequestInput = {
	/** Model that runs the rewrite. In the EU region, use `qwen3.5-4b-32k-fast` or `gemini-3.5-flash-lite`. Any other model is rejected with `400`. Without `model`, `rewrite_mode` picks one. */
	model?: 'qwen3.5-4b-32k-fast' | 'gemma-4-31b' | 'gemini-3.5-flash-lite';
	/** Chat messages, as in an LLM Gateway chat completions request. Dictation renders each message as a Jinja2 template and fills `{{turn}}` with the transcript. */
	messages?: Array<Record<string, AssemblyAIJsonValue>>;
	/** A single prompt, as in an LLM Gateway chat completions request. Dictation renders it as a Jinja2 template and fills `{{turn}}` with the transcript. */
	prompt?: string;
	/** Sampling temperature. `0` unless you set it. */
	temperature?: number;
	/** Nucleus sampling, as in LLM Gateway. */
	top_p?: number;
	/** Top-k sampling, as in LLM Gateway. */
	top_k?: number;
	/** Maximum output tokens, at most 8192. If you leave it out, Dictation sizes it from the transcript, so a prompt that expands the text may need a larger value. A rewrite that runs out of tokens returns `llm_error: "truncated"`. */
	max_tokens?: number;
	/** Maximum completion tokens, at most 8192. */
	max_completion_tokens?: number;
	/** Response format, as in LLM Gateway. */
	response_format?: Record<string, AssemblyAIJsonValue>;
	/** Reasoning effort, as in LLM Gateway. */
	reasoning_effort?: string;
	/** Dictation sets this to `true` on every LLM Gateway request, including ones that use `aai_prompt`, and you can't turn it off. */
	zero_data_retention?: boolean;
	/** Name of a [saved prompt](https://www.assemblyai.com/docs/llm-gateway/saved-prompts) in your account. Dictation passes the transcript as the `text` replacement, so put `{{ text }}` in the saved prompt. The model, `max_tokens` and every other setting come from the saved prompt, and the model and… */
	aai_prompt?: string;
	/** Values for your own `{{ tag }}` placeholders in the saved prompt. Requires `aai_prompt`. Setting `text` or `transcript` is rejected with `400`: Dictation fills `text`, and LLM Gateway reserves `transcript`. */
	prompt_replacements?: Record<string, string>;
};

/** Request body for [Action Items](https://www.assemblyai.com/docs/speech-understanding/action-items). */
export type AssemblyAIGatewayActionItemsRequestBodyInput = {
	action_items: {
		/** Option to include decision making in action items. */
		include_decisions?: AssemblyAIJsonValue;
		effort?: 'low' | 'medium';
	};
};

/** Currently only supports text content parts. */
export type AssemblyAIGatewayContentPartInput =
	AssemblyAIGatewayTextContentInput;

/** Request body for [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting). */
export type AssemblyAIGatewayCustomFormattingRequestBodyInput = {
	custom_formatting: {
		/** Date format pattern (e.g., `"mm/dd/yyyy"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		date?: string;
		/** Phone number format pattern (e.g., `"(xxx)xxx-xxxx"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		phone_number?: string;
		/** Email format pattern (e.g., `"username@domain.com"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		email?: string;
	};
};

export type AssemblyAIGatewayDecisionChoiceInput = {
	/** The value returned when this option is chosen. */
	value: string;
	/** What this option means. */
	description?: string;
};

/** A fallback for a decisions request. `input` and `questions` are inherited from the main request when omitted. Nested fallbacks aren't supported. */
export type AssemblyAIGatewayDecisionFallbackInput = {
	model: 'gpt-6-luna' | 'jev-1.13.0';
	/** Overrides the main request's `input`. */
	input?: string | Array<Record<string, AssemblyAIJsonValue>>;
	/** Overrides the main request's `questions`. */
	questions?: Array<AssemblyAIGatewayDecisionQuestionInput>;
	/** Overrides the main request's `model_region`. */
	model_region?: 'global';
};

export type AssemblyAIGatewayDecisionLevelInput = {
	/** The level's name. */
	label: string;
	/** What this level means. */
	description?: string;
};

export type AssemblyAIGatewayDecisionQuestionInput = {
	/** `predicate` asks whether something is true, `choice` picks one of `choices`, and `score` places the input on the scale given by `levels`. */
	type: 'predicate' | 'choice' | 'score';
	/** A name for the question, unique within the request. The answer carries the same name. */
	name: string;
	/** The question. A string, or an array of `input_text` parts (and `input_image` parts on `gpt-6-luna`). */
	instructions: string | Array<Record<string, AssemblyAIJsonValue>>;
	/** Required for `choice` questions, and not allowed for other types. Values must be unique. */
	choices?: Array<AssemblyAIGatewayDecisionChoiceInput>;
	/** Required for `score` questions, and not allowed for other types. Ordered from lowest to highest. */
	levels?: Array<AssemblyAIGatewayDecisionLevelInput>;
};

/** Configuration for fallback behavior. See [Specify fallback models](https://www.assemblyai.com/docs/llm-gateway/fallback) for more details. */
export type AssemblyAIGatewayFallbackConfigInput = {
	/** Whether to automatically retry the request once after 500ms on failure. Defaults to `true`. */
	retry?: boolean;
	/** The maximum number of fallbacks to traverse. Defaults to `1`, with a maximum of `2`. */
	depth?: number;
};

/** A fallback model configuration. Each object must include a `model` and can optionally override any field from the original request. Fields not specified in the fallback inherit the values from the original request. See [Specify fallback… */
export type AssemblyAIGatewayFallbackObjectInput = {
	/** The fallback model to use. See [LLM Gateway Overview](https://www.assemblyai.com/docs/llm-gateway/quickstart#available-models) for available models. */
	model: string;
	/** Override the messages for the fallback request. */
	messages?: Array<AssemblyAIGatewayMessageInput>;
	/** Override the maximum number of tokens to generate in the fallback completion. */
	max_tokens?: number;
	/** Override the temperature for the fallback request. */
	temperature?: number;
};

export type AssemblyAIGatewayFunctionDescriptionInput = {
	/** The name of the function to be called. */
	name: string;
	/** A description of what the function does. */
	description?: string;
	/** A JSON Schema object describing the parameters the function accepts. */
	parameters: Record<string, AssemblyAIJsonValue>;
};

/** Configuration for JSON schema-based structured outputs. */
export type AssemblyAIGatewayJsonSchemaConfigInput = {
	/** A name for the schema. Used for identification purposes. */
	name: string;
	/** A valid JSON Schema object that defines the structure of the expected response. */
	schema: Record<string, AssemblyAIJsonValue>;
	/** When `true`, the model will strictly adhere to the schema. Recommended for reliable parsing. */
	strict?: boolean;
};

export type AssemblyAIGatewayMessageInput =
	| AssemblyAIGatewayUserAssistantSystemMessageInput
	| AssemblyAIGatewayToolMessageInput;

/** A single post-processing operation to apply to the model's response. */
export type AssemblyAIGatewayPostProcessingStepInput = {
	/** The type of post-processing to apply. Currently `json-repair` is supported. */
	type: 'json-repair';
};

/** Specifies the format of the model's response. Use `json_schema` type to constrain the model to output valid JSON matching a schema. */
export type AssemblyAIGatewayResponseFormatInput = {
	/** The type of response format. Use `json_schema` for structured outputs. */
	type: 'json_schema';
	/** The JSON schema configuration object. */
	json_schema: AssemblyAIGatewayJsonSchemaConfigInput;
};

/** Request body for [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification). */
export type AssemblyAIGatewaySpeakerIdentificationRequestBodyInput = {
	speaker_identification: {
		/** Type of speaker identification. See [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification) for details on each type. */
		speaker_type: 'role' | 'name';
		/** Required if speaker_type is "role". Each value must be 35 characters or less. */
		known_values?: Array<string>;
		/** An array of speaker objects with metadata to improve identification accuracy. Each object should include a `role` or `name` (depending on `speaker_type`) and an optional `description` to help the model identify the speaker. You can also include any additional custom properties (e.g., `company`,… */
		speakers?: Array<{
			/** The role of the speaker. Required when `speaker_type` is "role". */
			role?: string;
			/** The name of the speaker. Required when `speaker_type` is "name". */
			name?: string;
			/** A description of the speaker to help the model identify them based on conversational context. */
			description?: string;
		}>;
	};
};

/** Request body for [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization). */
export type AssemblyAIGatewaySummarizationRequestBodyInput = {
	summarization: {
		/** Type of summary. Bullets returns short bullet point style summaries, paragraph is generally more verbose and detailed. */
		summary_type: 'paragraph' | 'bullets';
		effort?: 'low' | 'medium';
	};
};

export type AssemblyAIGatewayTextContentInput = {
	type: 'text';
	text: string;
};

export type AssemblyAIGatewayToolInput = {
	type: 'function';
	function: AssemblyAIGatewayFunctionDescriptionInput;
};

/** Controls which (if any) function is called by the model. */
export type AssemblyAIGatewayToolChoiceInput =
	| 'none'
	| 'auto'
	| {
			type: 'function';
			function: {
				name: string;
			};
	  };

export type AssemblyAIGatewayToolMessageInput = {
	role: 'tool';
	/** The result of the tool call. */
	content: string;
	/** The ID of the tool call that this message is responding to. */
	tool_call_id: string;
};

/** Request body for [Translation](https://www.assemblyai.com/docs/speech-understanding/translation). */
export type AssemblyAIGatewayTranslationRequestBodyInput = {
	translation: {
		/** List of target language codes (e.g., `["es", "de"]`). See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for supported languages. */
		target_languages: Array<string>;
		/** Use formal language style. See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for more details. */
		formal?: boolean;
		/** When enabled with Speaker Labels, returns translated text in the utterances array. Each utterance will include a `translated_texts` key containing translations for each target language. */
		match_original_utterance?: boolean;
	};
};

export type AssemblyAIGatewayUserAssistantSystemMessageInput = {
	role: 'user' | 'assistant' | 'system';
	/** The content of the message. Can be a string or an array of content parts (for user messages). */
	content: string | Array<AssemblyAIGatewayContentPartInput>;
	/** An optional name for the participant. */
	name?: string;
};

/** The type of PII to redact */
export type AssemblyAIPiiPolicyInput =
	| 'account_number'
	| 'banking_information'
	| 'blood_type'
	| 'credit_card_cvv'
	| 'credit_card_expiration'
	| 'credit_card_number'
	| 'date'
	| 'date_interval'
	| 'date_of_birth'
	| 'drivers_license'
	| 'drug'
	| 'duration'
	| 'email_address'
	| 'event'
	| 'filename'
	| 'gender'
	| 'gender_sexuality'
	| 'healthcare_number'
	| 'injury'
	| 'ip_address'
	| 'language'
	| 'location'
	| 'location_address'
	| 'location_address_street'
	| 'location_city'
	| 'location_coordinate'
	| 'location_country'
	| 'location_state'
	| 'location_zip'
	| 'marital_status'
	| 'medical_condition'
	| 'medical_process'
	| 'money_amount'
	| 'nationality'
	| 'number_sequence'
	| 'occupation'
	| 'organization'
	| 'organization_medical_facility'
	| 'passport_number'
	| 'password'
	| 'person_age'
	| 'person_name'
	| 'phone_number'
	| 'physical_attribute'
	| 'political_affiliation'
	| 'religion'
	| 'sexuality'
	| 'statistics'
	| 'time'
	| 'url'
	| 'us_social_security_number'
	| 'username'
	| 'vehicle_id'
	| 'zodiac_sign';

/** Controls the filetype of the audio created by redact_pii_audio. Currently supports mp3 (default) and wav. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more details. */
export type AssemblyAIRedactPiiAudioQualityInput = 'mp3' | 'wav';

/** Request body for [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification). */
export type AssemblyAISpeakerIdentificationRequestBodyInput = {
	speaker_identification: {
		/** Type of speaker identification. See [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification) for details on each type. */
		speaker_type: 'role' | 'name';
		/** Required if speaker_type is "role". Each value must be 35 characters or less. */
		known_values?: Array<string>;
		/** An array of speaker objects with metadata to improve identification accuracy. Each object should include a `role` or `name` (depending on `speaker_type`) and an optional `description` to help the model identify the speaker. You can also include any additional custom properties (e.g., `company`,… */
		speakers?: Array<{
			/** The role of the speaker. Required when `speaker_type` is "role". */
			role?: string;
			/** The name of the speaker. Required when `speaker_type` is "name". */
			name?: string;
			/** A description of the speaker to help the model identify them based on conversational context. */
			description?: string;
		}>;
	};
};

export type AssemblyAISpeechModelInput = 'assemblyai-stt-3-7' | 'universal-2';

/** The replacement logic for detected PII, can be `entity_name` or `hash`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
export type AssemblyAISubstitutionPolicyInput = 'entity_name' | 'hash';

/** Format of the subtitles */
export type AssemblyAISubtitleFormatInput = 'srt' | 'vtt';

/** Request body for [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization). */
export type AssemblyAISummarizationRequestBodyInput = {
	summarization: {
		/** Type of summary. Bullets returns short bullet point style summaries, paragraph is generally more verbose and detailed. */
		summary_type: 'paragraph' | 'bullets';
		effort?: 'low' | 'medium';
	};
};

/** The model to summarize the transcript */
export type AssemblyAISummaryModelInput =
	| 'informative'
	| 'conversational'
	| 'catchy';

/** The type of summary */
export type AssemblyAISummaryTypeInput =
	| 'bullets'
	| 'bullets_verbose'
	| 'gist'
	| 'headline'
	| 'paragraph';

/** Limits for one LLM Gateway model. Unset limits use the defaults in the Temporary tokens tutorial. */
export type AssemblyAITokensModelLimitInput = {
	/** Requests per minute made with this token. Unset, the model gets 10. */
	rpm?: number;
	/** Tokens per minute made with this token. Unset, it is derived from `rpm`. */
	tpm?: number;
	/** The largest `max_tokens` a request may set. */
	max_tokens?: number;
	/** The longest prompt, in characters. Unset, 5000. */
	max_prompt_size?: number;
};

/** Settings for one product in the token's `access`. */
export type AssemblyAITokensProductAccessInput = {
	/** Set to `false` to stop the token from opening this product. */
	enabled?: boolean;
	/** Limits per model id. Only `llm_gateway` takes `models`. */
	models?: Record<string, AssemblyAITokensModelLimitInput>;
};

/** Object containing words or phrases to replace, and the word or phrase to replace with */
export type AssemblyAITranscriptCustomSpellingInput = {
	/** Words or phrases to replace */
	from: Array<string>;
	/** Word to replace with */
	to: string;
};

/** The language of your audio file. Possible values are found in [Supported Languages](https://www.assemblyai.com/docs/pre-recorded-audio/supported-languages). */
export type AssemblyAITranscriptLanguageCodeInput =
	| 'en'
	| 'en_au'
	| 'en_uk'
	| 'en_us'
	| 'es'
	| 'fr'
	| 'de'
	| 'it'
	| 'pt'
	| 'nl'
	| 'af'
	| 'sq'
	| 'am'
	| 'ar'
	| 'hy'
	| 'as'
	| 'az'
	| 'ba'
	| 'eu'
	| 'be'
	| 'bn'
	| 'bs'
	| 'br'
	| 'bg'
	| 'my'
	| 'ca'
	| 'zh'
	| 'yue'
	| 'hr'
	| 'cs'
	| 'da'
	| 'et'
	| 'fo'
	| 'fi'
	| 'gl'
	| 'ka'
	| 'el'
	| 'gu'
	| 'ht'
	| 'ha'
	| 'haw'
	| 'he'
	| 'hi'
	| 'hu'
	| 'is'
	| 'id'
	| 'ja'
	| 'jw'
	| 'kn'
	| 'kk'
	| 'km'
	| 'ko'
	| 'lo'
	| 'la'
	| 'lv'
	| 'ln'
	| 'lt'
	| 'lb'
	| 'mk'
	| 'mg'
	| 'ms'
	| 'ml'
	| 'mt'
	| 'mi'
	| 'mr'
	| 'mn'
	| 'ne'
	| 'no'
	| 'nn'
	| 'oc'
	| 'pa'
	| 'ps'
	| 'fa'
	| 'pl'
	| 'ro'
	| 'ru'
	| 'sa'
	| 'sr'
	| 'sn'
	| 'sd'
	| 'si'
	| 'sk'
	| 'sl'
	| 'so'
	| 'su'
	| 'sw'
	| 'sv'
	| 'tl'
	| 'tg'
	| 'ta'
	| 'tt'
	| 'te'
	| 'th'
	| 'bo'
	| 'tr'
	| 'tk'
	| 'uk'
	| 'ur'
	| 'uz'
	| 'vi'
	| 'cy'
	| 'yi'
	| 'yo'
	| 'xh'
	| 'zu';

/** The status of your transcript. Possible values are queued, processing, completed, or error. */
export type AssemblyAITranscriptStatusInput =
	| 'queued'
	| 'processing'
	| 'completed'
	| 'error';

/** Request body for [Translation](https://www.assemblyai.com/docs/speech-understanding/translation). */
export type AssemblyAITranslationRequestBodyInput = {
	translation: {
		/** List of target language codes (e.g., `["es", "de"]`). See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for supported languages. */
		target_languages: Array<string>;
		/** Use formal language style. See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for more details. */
		formal?: boolean;
		/** When enabled with Speaker Labels, returns translated text in the utterances array. Each utterance will include a `translated_texts` key containing translations for each target language. */
		match_original_utterance?: boolean;
	};
};

/** Request body for [Action Items](https://www.assemblyai.com/docs/speech-understanding/action-items). */
export type AssemblyAIActionItemsRequestBody = {
	action_items?: {
		/** Option to include decision making in action items. */
		include_decisions?: AssemblyAIJsonValue | null;
		effort?: string | null;
	} | null;
};

export type AssemblyAIActionItemsResponse = {
	action_items?: {
		/** Array of action items. */
		items?: Array<Record<string, AssemblyAIJsonValue>> | null;
		status?: string | null;
	} | null;
};

/** Either success, or unavailable in the rare case that the model failed */
export type AssemblyAIAudioIntelligenceModelStatus = string;

export type AssemblyAIAutoHighlightResult = {
	/** The total number of times the key phrase appears in the audio file */
	count?: number | null;
	/** The total relevancy to the overall audio file of this key phrase - a greater number means more relevant */
	rank?: number | null;
	/** The text itself of the key phrase */
	text?: string | null;
	/** The timestamp of the of the key phrase */
	timestamps?: Array<AssemblyAITimestamp> | null;
};

/** An array of results for the Key Phrases model, if it is enabled. See [Key phrases](https://www.assemblyai.com/docs/speech-understanding/key-phrases) for more information. */
export type AssemblyAIAutoHighlightsResult = {
	/** The status of the Key Phrases model. Either success, or unavailable in the rare case that the model failed. */
	status?: AssemblyAIAudioIntelligenceModelStatus | null;
	/** A temporally-sequential array of Key Phrases */
	results?: Array<AssemblyAIAutoHighlightResult> | null;
};

/** Chapter of the audio file */
export type AssemblyAIChapter = {
	/** An ultra-short summary (just a few words) of the content spoken in the chapter */
	gist?: string | null;
	/** A single sentence summary of the content spoken during the chapter */
	headline?: string | null;
	/** A one paragraph summary of the content spoken during the chapter */
	summary?: string | null;
	/** The starting time, in milliseconds, for the chapter */
	start?: number | null;
	/** The starting time, in milliseconds, for the chapter */
	end?: number | null;
};

export type AssemblyAIContentSafetyLabel = {
	/** The label of the sensitive topic */
	label?: string | null;
	/** The confidence score for the topic being discussed, from 0 to 1 */
	confidence?: number | null;
	/** How severely the topic is discussed in the section, from 0 to 1 */
	severity?: number | null;
};

export type AssemblyAIContentSafetyLabelResult = {
	/** The transcript of the section flagged by the Content Moderation model */
	text?: string | null;
	/** An array of safety labels, one per sensitive topic that was detected in the section */
	labels?: Array<AssemblyAIContentSafetyLabel> | null;
	/** The sentence index at which the section begins */
	sentences_idx_start?: number | null;
	/** The sentence index at which the section ends */
	sentences_idx_end?: number | null;
	/** Timestamp information for the section */
	timestamp?: AssemblyAITimestamp | null;
};

/** An array of results for the Content Moderation model, if it is enabled. See [Content moderation](https://www.assemblyai.com/docs/content-moderation) for more information. */
export type AssemblyAIContentSafetyLabelsResult = {
	/** The status of the Content Moderation model. Either success, or unavailable in the rare case that the model failed. */
	status?: AssemblyAIAudioIntelligenceModelStatus | null;
	/** An array of results for the Content Moderation model */
	results?: Array<AssemblyAIContentSafetyLabelResult> | null;
	/** A summary of the Content Moderation confidence results for the entire audio file */
	summary?: Record<string, number> | null;
	/** A summary of the Content Moderation severity results for the entire audio file */
	severity_score_summary?: Record<
		string,
		AssemblyAISeverityScoreSummary
	> | null;
};

/** Request body for [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting). */
export type AssemblyAICustomFormattingRequestBody = {
	custom_formatting?: {
		/** Date format pattern (e.g., `"mm/dd/yyyy"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		date?: string | null;
		/** Phone number format pattern (e.g., `"(xxx)xxx-xxxx"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		phone_number?: string | null;
		/** Email format pattern (e.g., `"username@domain.com"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		email?: string | null;
	} | null;
};

export type AssemblyAICustomFormattingResponse = {
	custom_formatting?: {
		mapping?: Record<string, string> | null;
		formatted_text?: string | null;
	} | null;
};

export type AssemblyAIDictationDictationResponse = {
	/** The verbatim transcript. Never altered by the LLM. */
	text?: string | null;
	/** Per-word transcript objects. */
	words?: Array<AssemblyAIDictationWord> | null;
	/** Overall transcription confidence (0–1). */
	confidence?: number | null;
	/** The rewritten text, or `null` when the rewrite failed. Fall back to `text` when it is `null`. */
	llm_response?: string | null;
	/** Set when the rewrite failed, and `null` on success. The transcription is still returned in `text`. `timeout`: the rewrite ran past its deadline. `error`: the model returned nothing usable, or an unexpected failure. `truncated`: the output hit `max_tokens` before finishing. `prompt_not_found`:… */
	llm_error?: string | null;
	/** Duration of the submitted audio in milliseconds. */
	audio_duration_ms?: number | null;
	/** Server-generated request identifier. Include it when reporting problems. */
	session_id?: string | null;
	/** Total server-side processing time in milliseconds. */
	request_time_ms?: number | null;
	/** Time in milliseconds spent authenticating the request, included in `request_time_ms`. */
	auth_time_ms?: number | null;
	/** The transcription portion of `request_time_ms`, in milliseconds. */
	sync_time_ms?: number | null;
};

export type AssemblyAIDictationWord = {
	text?: string | null;
	confidence?: number | null;
};

/** A detected entity */
export type AssemblyAIEntity = {
	/** The type of entity for the detected entity */
	entity_type?: AssemblyAIEntityType | null;
	/** The text for the detected entity */
	text?: string | null;
	/** The starting time, in milliseconds, at which the detected entity appears in the audio file */
	start?: number | null;
	/** The ending time, in milliseconds, for the detected entity in the audio file */
	end?: number | null;
};

/** The type of entity for the detected entity. Entity Detection returns every location reference under the single `location` value; granular location subtypes (`location_address`, `location_city`, etc.) are supported only by PII redaction. */
export type AssemblyAIEntityType = string;

export type AssemblyAIGatewayChoice = {
	message?: AssemblyAIGatewayResponseMessage | null;
	/** The reason the model stopped generating tokens. */
	finish_reason?: string | null;
};

/** Request body for [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting). */
export type AssemblyAIGatewayCustomFormattingRequestBody = {
	custom_formatting?: {
		/** Date format pattern (e.g., `"mm/dd/yyyy"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		date?: string | null;
		/** Phone number format pattern (e.g., `"(xxx)xxx-xxxx"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		phone_number?: string | null;
		/** Email format pattern (e.g., `"username@domain.com"`). See [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting) for more details. */
		email?: string | null;
	} | null;
};

export type AssemblyAIGatewayDecisionAnswer = {
	type?: string | null;
	/** The question's name. */
	name?: string | null;
	/** `predicate` only. The probability that the statement is true. */
	probability?: number | null;
	/** `choice` only. The most likely option's value. */
	choice?: string | null;
	/** `score` only. The expected level index, weighted by probability. */
	score?: number | null;
	/** `choice` and `score` only. The probability of each option or level, in request order. */
	probabilities?: Array<AssemblyAIGatewayDecisionProbability> | null;
	/** `choice` and `score` only. How concentrated the probabilities are, from 0 to 1. */
	confidence?: number | null;
};

export type AssemblyAIGatewayDecisionProbability = {
	/** The option's value for `choice` questions, or the level's index for `score` questions. */
	value?: (string | number) | null;
	/** `score` only. The level's label. */
	label?: string | null;
	probability?: number | null;
};

export type AssemblyAIGatewayDecisionResponse = {
	request_id?: string | null;
	/** The model that answered. */
	model?: string | null;
	/** One answer per question, in request order. */
	answers?: Array<AssemblyAIGatewayDecisionAnswer> | null;
	usage?: AssemblyAIGatewayDecisionUsage | null;
};

export type AssemblyAIGatewayDecisionUsage = {
	input_tokens?: number | null;
	input_tokens_details?: {
		cached_tokens?: number | null;
		cache_write_tokens?: number | null;
	} | null;
	output_tokens?: number | null;
	output_tokens_details?: {
		reasoning_tokens?: number | null;
	} | null;
	total_tokens?: number | null;
};

/** Default parameter values applied to requests for this model. A `null` value means no default is set. */
export type AssemblyAIGatewayDefaultParameters = {
	/** The default temperature for this model, if any. */
	temperature?: number | null;
	/** The default top_p for this model, if any. */
	top_p?: number | null;
	/** The default frequency penalty for this model, if any. */
	frequency_penalty?: number | null;
};

export type AssemblyAIGatewayFunctionCall = {
	name?: string | null;
	/** The arguments to call the function with, as a JSON-formatted string. */
	arguments?: string | null;
};

export type AssemblyAIGatewayFunctionDescription = {
	/** The name of the function to be called. */
	name?: string | null;
	/** A description of what the function does. */
	description?: string | null;
	/** A JSON Schema object describing the parameters the function accepts. */
	parameters?: Record<string, AssemblyAIJsonValue> | null;
};

export type AssemblyAIGatewayFunctionToolCall = {
	id?: string | null;
	type?: string | null;
	function?: AssemblyAIGatewayFunctionCall | null;
};

export type AssemblyAIGatewayLLMGatewayCustomFormattingResponse = {
	speech_understanding?: {
		request?: AssemblyAIGatewayCustomFormattingRequestBody | null;
		response?: {
			custom_formatting?: {
				mapping?: Record<string, string> | null;
				formatted_text?: string | null;
				/** Array of formatted utterances. Only included when utterances exist and formatting was applied. */
				formatted_utterances?: Array<
					Record<string, AssemblyAIJsonValue>
				> | null;
				status?: string | null;
			} | null;
		} | null;
	} | null;
	utterances?: Array<Record<string, AssemblyAIJsonValue>> | null;
};

export type AssemblyAIGatewayLLMGatewaySpeakerIdentificationResponse = {
	speech_understanding?: {
		request?: AssemblyAIGatewaySpeakerIdentificationRequestBody | null;
		response?: {
			speaker_identification?: {
				/** A mapping of the original generic speaker labels (e.g., "A", "B") to the identified speaker names or roles. */
				mapping?: Record<string, string> | null;
				status?: string | null;
			} | null;
		} | null;
	} | null;
	utterances?: Array<Record<string, AssemblyAIJsonValue>> | null;
	words?: Array<Record<string, AssemblyAIJsonValue>> | null;
};

export type AssemblyAIGatewayLLMGatewaySummarizationResponse = {
	speech_understanding?: {
		request?: AssemblyAIGatewaySummarizationRequestBody | null;
		response?: {
			summarization?: {
				/** Array of summaries. */
				summary?: Array<Record<string, AssemblyAIJsonValue>> | null;
				status?: string | null;
			} | null;
		} | null;
	} | null;
};

export type AssemblyAIGatewayLLMGatewayTranslationResponse = {
	speech_understanding?: {
		request?: AssemblyAIGatewayTranslationRequestBody | null;
		response?: {
			translation?: {
				status?: string | null;
			} | null;
		} | null;
	} | null;
	/** Translated text keyed by language code (e.g., `{"es": "Texto traducido"}`) */
	translated_texts?: Record<string, string> | null;
	/** Array of utterances with translations (when `match_original_utterance` is true) */
	utterances?: Array<{
		/** Translations keyed by language code (e.g., `{"es": "Texto traducido", "de": "Übersetzter Text"}`). Only present when `match_original_utterance` is enabled. */
		translated_texts?: Record<string, string> | null;
	}> | null;
	words?: Array<Record<string, AssemblyAIJsonValue>> | null;
};

/** The response returned by the models endpoint. */
export type AssemblyAIGatewayListAvailableModelsResponse = {
	/** The list of models available through LLM Gateway. */
	data?: Array<AssemblyAIGatewayModelDetails> | null;
};

/** Details about a model available through LLM Gateway. */
export type AssemblyAIGatewayModelDetails = {
	/** The model ID. Use this value in the `model` field of a chat completion request. */
	id?: string | null;
	/** The human-readable name of the model. */
	name?: string | null;
	/** A description of the model. */
	description?: string | null;
	/** The creator of the model. */
	creator?: string | null;
	/** The maximum context length of the model, in tokens. */
	context_length?: number | null;
	/** The request parameters and features supported by the model (e.g., `max_tokens`, `temperature`, `tools`, `tool_choice`, `response_format`, `stream`). */
	supported_parameters?: Array<string> | null;
	/** Default parameter values applied to requests for this model. A `null` value means no default is set. */
	default_parameters?: AssemblyAIGatewayDefaultParameters | null;
	/** Information about the best provider for this model. Not yet supported. */
	top_provider?: AssemblyAIGatewayTopProvider | null;
	/** Pricing details for the model, in USD per 1 million tokens. */
	pricing?: AssemblyAIGatewayModelPricing | null;
	/** The Unix timestamp of the model's retirement date. `0` if no retirement date is set. */
	retirement_date?: number | null;
	/** The regions where the model is available (`us`, `eu`, and/or `global`). See [Cloud endpoints & data residency](https://www.assemblyai.com/docs/llm-gateway/cloud-endpoints-and-data-residency) for more details. */
	available_regions?: Array<string> | null;
	/** The providers that can serve the model. See [Providers](https://www.assemblyai.com/docs/llm-gateway/providers) for more details. */
	providers?: Array<AssemblyAIGatewayModelProvider> | null;
	/** The provider that serves requests for this model by default. */
	default_provider?: AssemblyAIGatewayModelProvider | null;
	/** The faster tiers the default provider offers for this model. Omitted when it serves `default` only. See [Service tiers](https://www.assemblyai.com/docs/llm-gateway/service-tiers). */
	service_tiers?: Array<AssemblyAIGatewayModelServiceTier> | null;
	/** The date the model was added. `null` for older models. */
	date_added?: string | null;
	/** Benchmark results for the model on voice post-processing tasks. See [Choose a model](https://www.assemblyai.com/docs/llm-gateway/choose-a-model). */
	performance?: AssemblyAIGatewayModelPerformance | null;
};

/** Benchmark results for a model on voice post-processing tasks, produced by [Voice Standard Bench](https://github.com/AssemblyAI/voice-standard-bench). `data` has one entry per audio length bucket and reasoning effort the model was measured with. */
export type AssemblyAIGatewayModelPerformance = {
	/** The maturity of the performance data. Currently `beta`, which means field names and values can change. */
	status?: string | null;
	/** The benchmark results, one entry per bucket and reasoning effort. */
	data?: Array<AssemblyAIGatewayModelPerformanceData> | null;
};

/** Benchmark results for one model at one audio length bucket and reasoning effort. Scores are on a 1 to 100 scale, where higher is better. A score of `0` means the benchmark has no data for it, not that the model scored poorly. */
export type AssemblyAIGatewayModelPerformanceData = {
	/** The model ID the result is for. */
	model?: string | null;
	/** The `reasoning_effort` the model was measured with. `default` means the benchmark didn't set the parameter. Other values, such as `none`, `low`, and `high`, are separate configurations with their own results. */
	reasoning_effort?: string | null;
	/** The audio length of the transcripts the result is for. */
	bucket?: string | null;
	/** The combined quality score. It is the equal-weight average of the tasks that have data. */
	quality_score?: number | null;
	/** The total cost in USD of the benchmark samples behind the score. */
	total_cost_usd?: number | null;
	/** The mean cost of one benchmark sample, in cents, divided by `quality_score`. Lower is more cost-efficient. */
	cost_per_quality?: number | null;
	/** The mean prompt tokens for one hour of audio, used to estimate `cost_per_hour_usd`. */
	hourly_prompt_tokens?: number | null;
	/** The mean completion tokens for one hour of audio, used to estimate `cost_per_hour_usd`. */
	hourly_completion_tokens?: number | null;
	/** The estimated cost in USD to process one hour of audio. It is based on average tokens per hour, so actual cost varies with how fast speakers talk. */
	cost_per_hour_usd?: number | null;
	/** Request latency in seconds. */
	latency?: AssemblyAIGatewayModelPerformanceStats | null;
	/** The output speed, in completion tokens per second. */
	tokens_per_second?: number | null;
	/** Time to first token in seconds, measured in a separate streaming run. Values of `0` mean it wasn't measured. */
	ttft?: AssemblyAIGatewayModelPerformanceStats | null;
	/** The quality score for each task. */
	task_quality?: AssemblyAIGatewayModelPerformanceTaskQuality | null;
	/** The total cost in USD of the benchmark samples for each task. */
	task_cost_usd?: AssemblyAIGatewayModelPerformanceTaskCost | null;
	/** The `cost_per_quality` value for each task. */
	task_cost_per_quality?: AssemblyAIGatewayModelPerformanceTaskCost | null;
	/** The estimated cost in USD to process one hour of audio for each task. */
	task_cost_per_hour_usd?: AssemblyAIGatewayModelPerformanceTaskCost | null;
};

/** Summary statistics for a measurement, in seconds. */
export type AssemblyAIGatewayModelPerformanceStats = {
	/** The number of samples. */
	n?: number | null;
	/** The minimum value. */
	min?: number | null;
	/** The maximum value. */
	max?: number | null;
	/** The mean value. */
	mean?: number | null;
	/** The median value. */
	p50?: number | null;
	/** The 95th percentile value. */
	p95?: number | null;
};

/** A cost measurement for each task. `0` means the task wasn't measured for this bucket. */
export type AssemblyAIGatewayModelPerformanceTaskCost = {
	/** The value for the dictation task. */
	dictation?: number | null;
	/** The value for the information extraction task. */
	information_extraction?: number | null;
	/** The value for the summarization task. */
	summarization?: number | null;
	/** The value for the text correction task. */
	text_correction?: number | null;
};

/** A quality score, from 1 to 100, for each task. `0` means the task wasn't measured for this bucket. For example, dictation isn't measured on the `900s` and `3600s` buckets. */
export type AssemblyAIGatewayModelPerformanceTaskQuality = {
	/** Applying spoken dictation commands such as "comma" and "new paragraph". Scored mechanically against an answer key. */
	dictation?: number | null;
	/** Extracting participants, action items, decisions, and entities from a transcript as JSON. Scored by an LLM judge. */
	information_extraction?: number | null;
	/** Summarizing a call transcript. Scored by an LLM judge. */
	summarization?: number | null;
	/** Cleaning up disfluencies and errors in a transcript without changing its meaning. Scored by an LLM judge. */
	text_correction?: number | null;
};

/** Pricing details for the model, in USD per 1 million tokens. */
export type AssemblyAIGatewayModelPricing = {
	/** Pricing for global processing. See [Global routing](https://www.assemblyai.com/docs/llm-gateway/cloud-endpoints-and-data-residency#global-routing) for more details. */
	global?: AssemblyAIGatewayModelPricingData | null;
	/** US-specific pricing. Only present when the model has pricing distinct from global pricing in the US region. */
	us?: AssemblyAIGatewayModelPricingData | null;
	/** EU-specific pricing. Only present when the model has pricing distinct from global pricing in the EU region. */
	eu?: AssemblyAIGatewayModelPricingData | null;
	/** The fractional price increase applied to in-region (US or EU) processing relative to global pricing (e.g., `0.1` means 10%). */
	regional_increase_percent?: number | null;
};

/** Prices in USD per 1 million tokens. */
export type AssemblyAIGatewayModelPricingData = {
	/** The price per 1 million input (prompt) tokens. */
	prompt?: number | null;
	/** The price per 1 million output (completion) tokens. */
	completions?: number | null;
	/** The price per 1 million cached input tokens read. Only present for models that support prompt caching. */
	input_cache_read?: number | null;
	/** The price per 1 million input tokens written to the cache. Only present for models that support prompt caching. */
	input_cache_write?: number | null;
	/** The price per 1 million input tokens written to the cache with a 1-hour TTL. Only present for models that support prompt caching. */
	input_cache_write_1h?: number | null;
};

/** A provider that serves a model. */
export type AssemblyAIGatewayModelProvider = {
	/** The provider ID. */
	id?: string | null;
	/** The human-readable name of the provider. */
	name?: string | null;
	/** The faster tiers this provider offers for the model. Omitted when it serves `default` only. */
	service_tiers?: Array<AssemblyAIGatewayModelServiceTier> | null;
};

/** A faster tier a provider offers for a model. */
export type AssemblyAIGatewayModelServiceTier = {
	/** The tier name. */
	tier?: string | null;
	/** Pricing for this tier, in USD per 1 million tokens. */
	pricing?: AssemblyAIGatewayModelPricing | null;
	/** The endpoints the tier is available on. */
	endpoints?: Array<string> | null;
};

export type AssemblyAIGatewayResponse = {
	request_id?: string | null;
	choices?: Array<AssemblyAIGatewayChoice> | null;
	/** A copy of the original request, excluding `prompt` and `messages`. */
	request?: {
		model?: string | null;
		max_tokens?: number | null;
		temperature?: number | null;
		tools?: Array<AssemblyAIGatewayTool> | null;
		tool_choice?: AssemblyAIGatewayToolChoice | null;
	} | null;
	usage?: AssemblyAIGatewayUsage | null;
	/** The HTTP status code of the response */
	http_status_code?: number | null;
	/** The tier that served the request, and the tier it's billed at. Echoes your value when it was served as requested. Omitted when the request didn't set `service_tier`. */
	service_tier?: string | null;
	/** The response time in nanoseconds */
	response_time?: number | null;
	/** The status code from the LLM provider */
	llm_status_code?: number | null;
};

export type AssemblyAIGatewayResponseMessage = {
	role?: string | null;
	/** The text content of the model's response. Null or empty when the model is only emitting tool_calls. */
	content?: string | null;
	tool_calls?: Array<AssemblyAIGatewayFunctionToolCall> | null;
};

export type AssemblyAIGatewaySavedPrompt = {
	/** The name of the prompt. */
	name?: string | null;
	/** The prompt, as a JSON string of a chat completions request body. */
	prompt?: string | null;
	/** When the prompt was created. */
	created_at?: string | null;
	/** When the prompt was last updated. */
	updated_at?: string | null;
};

/** Request body for [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification). */
export type AssemblyAIGatewaySpeakerIdentificationRequestBody = {
	speaker_identification?: {
		/** Type of speaker identification. See [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification) for details on each type. */
		speaker_type?: string | null;
		/** Required if speaker_type is "role". Each value must be 35 characters or less. */
		known_values?: Array<string> | null;
		/** An array of speaker objects with metadata to improve identification accuracy. Each object should include a `role` or `name` (depending on `speaker_type`) and an optional `description` to help the model identify the speaker. You can also include any additional custom properties (e.g., `company`,… */
		speakers?: Array<{
			/** The role of the speaker. Required when `speaker_type` is "role". */
			role?: string | null;
			/** The name of the speaker. Required when `speaker_type` is "name". */
			name?: string | null;
			/** A description of the speaker to help the model identify them based on conversational context. */
			description?: string | null;
		}> | null;
	} | null;
};

/** Request body for [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization). */
export type AssemblyAIGatewaySummarizationRequestBody = {
	summarization?: {
		/** Type of summary. Bullets returns short bullet point style summaries, paragraph is generally more verbose and detailed. */
		summary_type?: string | null;
		effort?: string | null;
	} | null;
};

export type AssemblyAIGatewayTool = {
	type?: string | null;
	function?: AssemblyAIGatewayFunctionDescription | null;
};

/** Controls which (if any) function is called by the model. */
export type AssemblyAIGatewayToolChoice =
	| string
	| {
			type?: string | null;
			function?: {
				name?: string | null;
			} | null;
	  };

/** Information about the best provider for this model. Not yet supported. */
export type AssemblyAIGatewayTopProvider = {
	/** Whether the provider moderates requests. */
	is_moderated?: boolean | null;
	/** The maximum context length supported by the provider, in tokens. */
	context_length?: number | null;
	/** The maximum number of completion tokens supported by the provider. */
	max_completion_tokens?: number | null;
};

/** Request body for [Translation](https://www.assemblyai.com/docs/speech-understanding/translation). */
export type AssemblyAIGatewayTranslationRequestBody = {
	translation?: {
		/** List of target language codes (e.g., `["es", "de"]`). See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for supported languages. */
		target_languages?: Array<string> | null;
		/** Use formal language style. See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for more details. */
		formal?: boolean | null;
		/** When enabled with Speaker Labels, returns translated text in the utterances array. Each utterance will include a `translated_texts` key containing translations for each target language. */
		match_original_utterance?: boolean | null;
	} | null;
};

export type AssemblyAIGatewayUsage = {
	input_tokens?: number | null;
	output_tokens?: number | null;
	total_tokens?: number | null;
};

/** Details of the transcript page. Transcripts are sorted from newest to oldest. The previous URL always points to a page with older transcripts. */
export type AssemblyAIPageDetails = {
	/** The number of results this page is limited to */
	limit?: number | null;
	/** The actual number of results in the page */
	result_count?: number | null;
	/** The URL used to retrieve the current page of transcripts */
	current_url?: string | null;
	/** The URL to the next page of transcripts. The previous URL always points to a page with older transcripts. */
	prev_url?: string | null;
	/** The URL to the next page of transcripts. The next URL always points to a page with newer transcripts. */
	next_url?: string | null;
};

export type AssemblyAIParagraphsResponse = {
	/** The unique identifier of your transcript */
	id?: string | null;
	/** The confidence score for the transcript */
	confidence?: number | null;
	/** The duration of the audio file in seconds */
	audio_duration?: number | null;
	/** An array of paragraphs in the transcript */
	paragraphs?: Array<AssemblyAITranscriptParagraph> | null;
};

/** The type of PII to redact */
export type AssemblyAIPiiPolicy = string;

/** Controls the filetype of the audio created by redact_pii_audio. Currently supports mp3 (default) and wav. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more details. */
export type AssemblyAIRedactPiiAudioQuality = string;

export type AssemblyAIRedactedAudioResponse = {
	/** The status of the redacted audio */
	status?: AssemblyAIRedactedAudioStatus | null;
	/** The URL of the redacted audio file */
	redacted_audio_url?: string | null;
};

/** The status of the redacted audio */
export type AssemblyAIRedactedAudioStatus = string;

export type AssemblyAISentencesResponse = {
	/** The unique identifier for the transcript */
	id?: string | null;
	/** The confidence score for the transcript */
	confidence?: number | null;
	/** The duration of the audio file in seconds */
	audio_duration?: number | null;
	/** An array of sentences in the transcript */
	sentences?: Array<AssemblyAITranscriptSentence> | null;
};

export type AssemblyAISentiment = string;

/** The result of the Sentiment Analysis model */
export type AssemblyAISentimentAnalysisResult = {
	/** The transcript of the sentence */
	text?: string | null;
	/** The starting time, in milliseconds, of the sentence */
	start?: number | null;
	/** The ending time, in milliseconds, of the sentence */
	end?: number | null;
	/** The detected sentiment for the sentence, one of POSITIVE, NEUTRAL, NEGATIVE */
	sentiment?: AssemblyAISentiment | null;
	/** The confidence score for the detected sentiment of the sentence, from 0 to 1 */
	confidence?: number | null;
	/** The channel of this utterance. The left and right channels are channels 1 and 2. Additional channels increment the channel number sequentially. */
	channel?: string | null;
	/** The speaker of the sentence if [Speaker Diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) is enabled, else null */
	speaker?: string | null;
};

export type AssemblyAISeverityScoreSummary = {
	low?: number | null;
	medium?: number | null;
	high?: number | null;
};

/** Request body for [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification). */
export type AssemblyAISpeakerIdentificationRequestBody = {
	speaker_identification?: {
		/** Type of speaker identification. See [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification) for details on each type. */
		speaker_type?: string | null;
		/** Required if speaker_type is "role". Each value must be 35 characters or less. */
		known_values?: Array<string> | null;
		/** An array of speaker objects with metadata to improve identification accuracy. Each object should include a `role` or `name` (depending on `speaker_type`) and an optional `description` to help the model identify the speaker. You can also include any additional custom properties (e.g., `company`,… */
		speakers?: Array<{
			/** The role of the speaker. Required when `speaker_type` is "role". */
			role?: string | null;
			/** The name of the speaker. Required when `speaker_type` is "name". */
			name?: string | null;
			/** A description of the speaker to help the model identify them based on conversational context. */
			description?: string | null;
		}> | null;
	} | null;
};

export type AssemblyAISpeakerIdentificationResponse = {
	speaker_identification?: {
		/** A mapping of the original generic speaker labels (e.g., "A", "B") to the identified speaker names or roles. */
		mapping?: Record<string, string> | null;
		status?: string | null;
	} | null;
};

export type AssemblyAISpeechModel = string;

export type AssemblyAISpeechOpenAIModel = {
	/** A value for the `model` field, the model name of a language a model of the region speaks. */
	id?: string | null;
	object?: string | null;
	/** Unix seconds. */
	created?: number | null;
	owned_by?: string | null;
};

export type AssemblyAISpeechOpenAIModelList = {
	object?: string | null;
	data?: Array<AssemblyAISpeechOpenAIModel> | null;
};

/** One language's entry, in OpenRouter's provider document format. */
export type AssemblyAISpeechOpenRouterModel = {
	schema_version?: string | null;
	/** `assemblyai-tts-<language code>`, a name the `model` field accepts. */
	id?: string | null;
	name?: string | null;
	created?: number | null;
	description?: string | null;
	/** The text input, with its length limit (5,000 characters). */
	input_modalities?: Array<Record<string, AssemblyAIJsonValue>> | null;
	/** The speech output, with its voices, output formats, pricing and capacity. */
	output_modalities?: Array<Record<string, AssemblyAIJsonValue>> | null;
	datacenters?: Array<Record<string, AssemblyAIJsonValue>> | null;
	deployment_region?: string | null;
	is_ready?: boolean | null;
};

export type AssemblyAISpeechOpenRouterModelList = {
	data?: Array<AssemblyAISpeechOpenRouterModel> | null;
};

/** The replacement logic for detected PII, can be `entity_name` or `hash`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
export type AssemblyAISubstitutionPolicy = string;

/** Request body for [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization). */
export type AssemblyAISummarizationRequestBody = {
	summarization?: {
		/** Type of summary. Bullets returns short bullet point style summaries, paragraph is generally more verbose and detailed. */
		summary_type?: string | null;
		effort?: string | null;
	} | null;
};

export type AssemblyAISummarizationResponse = {
	summarization?: {
		/** Array of summaries. */
		summary?: Array<Record<string, AssemblyAIJsonValue>> | null;
		status?: string | null;
	} | null;
};

export type AssemblyAISyncSyncTranscriptResponse = {
	/** Full transcript of the audio. */
	text?: string | null;
	/** Per-word confidence scores, plus `start`/`end` timestamps when the request sets `timestamps` to `true`. */
	words?: Array<AssemblyAISyncWord> | null;
	/** Overall transcript confidence (0–1). */
	confidence?: number | null;
	/** Duration of the submitted audio in milliseconds. */
	audio_duration_ms?: number | null;
	/** Server-generated request identifier. Include this in support requests. */
	session_id?: string | null;
	/** End-to-end server-side processing time for the request in milliseconds, covering queue wait, decoding, and inference. */
	request_time_ms?: number | null;
	/** `/v1/transcribe/live` only: milliseconds from the last audio byte the server received to the finished transcript, the wait after the caller stops sending. `request_time_ms` on that endpoint includes the upload, so compare latency across the two endpoints with this field. Omitted on `/v1/transcribe`. */
	post_speech_ms?: number | null;
};

export type AssemblyAISyncWord = {
	text?: string | null;
	/** Word start time in milliseconds. Present only when the request sets `timestamps` to `true` and the word could be aligned; omitted otherwise. */
	start?: number | null;
	/** Word end time in milliseconds. Present only when the request sets `timestamps` to `true` and the word could be aligned; omitted otherwise. */
	end?: number | null;
	confidence?: number | null;
};

/** Timestamp containing a start and end property in milliseconds */
export type AssemblyAITimestamp = {
	/** The start time in milliseconds */
	start?: number | null;
	/** The end time in milliseconds */
	end?: number | null;
};

/** The result of the Topic Detection model, if it is enabled. See [Topic Detection](https://www.assemblyai.com/docs/speech-understanding/topic-detection) for more information. */
export type AssemblyAITopicDetectionModelResult = {
	/** The status of the Topic Detection model. Either success, or unavailable in the rare case that the model failed. */
	status?: AssemblyAIAudioIntelligenceModelStatus | null;
	/** An array of results for the Topic Detection model */
	results?: Array<AssemblyAITopicDetectionResult> | null;
	/** The overall relevance of topic to the entire audio file */
	summary?: Record<string, number> | null;
};

/** The result of the topic detection model */
export type AssemblyAITopicDetectionResult = {
	/** The text in the transcript in which a detected topic occurs */
	text?: string | null;
	/** An array of detected topics in the text */
	labels?: Array<{
		/** How relevant the detected topic is of a detected topic */
		relevance?: number | null;
		/** The IAB taxonomical label for the label of the detected topic, where > denotes supertopic/subtopic relationship */
		label?: string | null;
	}> | null;
	timestamp?: AssemblyAITimestamp | null;
};

/** A transcript object */
export type AssemblyAITranscript = {
	/** The number of audio channels in the audio file. This is only present when [multichannel](https://www.assemblyai.com/docs/pre-recorded-audio/transcribe-multiple-audio-channels) is enabled. */
	audio_channels?: number | null;
	/** The duration of this transcript object's media file, in seconds */
	audio_duration?: number | null;
	/** The point in time, in milliseconds, in the file at which the transcription was terminated. See [Set the start and end of the transcript](https://www.assemblyai.com/docs/pre-recorded-audio/set-the-start-and-end-of-the-transcript) for more details. */
	audio_end_at?: number | null;
	/** The point in time, in milliseconds, in the file at which the transcription was started. See [Set the start and end of the transcript](https://www.assemblyai.com/docs/pre-recorded-audio/set-the-start-and-end-of-the-transcript) for more details. */
	audio_start_from?: number | null;
	/** The URL of the media that was transcribed */
	audio_url?: string | null;
	/** Whether [Auto Chapters](https://www.assemblyai.com/docs/speech-understanding/auto-chapters) is enabled, can be true or false. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible chapter summaries. See the [updated Auto Chapters… */
	auto_chapters?: boolean | null;
	/** Whether [Key Phrases](https://www.assemblyai.com/docs/speech-understanding/key-phrases) is enabled, either true or false */
	auto_highlights?: boolean | null;
	/** An array of results for the Key Phrases model, if it is enabled. See [Key Phrases](https://www.assemblyai.com/docs/speech-understanding/key-phrases) for more information. */
	auto_highlights_result?: AssemblyAIAutoHighlightsResult | null;
	/** An array of temporally sequential chapters for the audio file. See [Auto Chapters](https://www.assemblyai.com/docs/speech-understanding/auto-chapters) for more information. */
	chapters?: Array<AssemblyAIChapter> | null;
	/** The confidence score for the transcript, between 0.0 (low confidence) and 1.0 (high confidence) */
	confidence?: number | null;
	/** Whether [Content Moderation](https://www.assemblyai.com/docs/content-moderation) is enabled, can be true or false */
	content_safety?: boolean | null;
	/** An array of results for the Content Moderation model, if it is enabled. See [Content moderation](https://www.assemblyai.com/docs/content-moderation) for more information. */
	content_safety_labels?: AssemblyAIContentSafetyLabelsResult | null;
	/** Customize how words are spelled and formatted using to and from values. Each `to` value must be a single word, and each `from` phrase can contain at most 5 words. See [Custom Spelling](https://www.assemblyai.com/docs/pre-recorded-audio/correct-spelling-of-terms) for more details. */
	custom_spelling?: Array<AssemblyAITranscriptCustomSpelling> | null;
	/** Whether [Filler Words](https://www.assemblyai.com/docs/pre-recorded-audio/include-filler-words), like "umm", are transcribed; either true or false. This is the value that was applied to the transcript, which is the value from the request or, when the request did not set it, the request's default… */
	disfluencies?: boolean | null;
	/** The domain-specific model applied to the transcript. When set to `"medical-v1"`, [Medical Mode](https://www.assemblyai.com/docs/pre-recorded-audio/medical-mode) was used to improve accuracy for medication names. When set to `"veterinary-v1"`, [Veterinary… */
	domain?: string | null;
	/** An array of results for the Entity Detection model, if it is enabled. See [Entity detection](https://www.assemblyai.com/docs/speech-understanding/entity-detection) for more information. */
	entities?: Array<AssemblyAIEntity> | null;
	/** Whether [Entity Detection](https://www.assemblyai.com/docs/speech-understanding/entity-detection) is enabled, can be true or false */
	entity_detection?: boolean | null;
	/** Error message of why the transcript failed */
	error?: string | null;
	/** Whether [Profanity Filtering](https://www.assemblyai.com/docs/profanity-filtering) is enabled, either true or false */
	filter_profanity?: boolean | null;
	/** Whether [Text Formatting](https://www.assemblyai.com/docs/pre-recorded-audio) is enabled, either true or false */
	format_text?: boolean | null;
	/** Whether [Topic Detection](https://www.assemblyai.com/docs/speech-understanding/topic-detection) is enabled, can be true or false */
	iab_categories?: boolean | null;
	/** The result of the Topic Detection model, if it is enabled. See [Topic Detection](https://www.assemblyai.com/docs/speech-understanding/topic-detection) for more information. */
	iab_categories_result?: AssemblyAITopicDetectionModelResult | null;
	/** The unique identifier of your transcript */
	id?: string | null;
	/** Improve accuracy with up to 200 (for Universal-2) or 1000 (for AssemblyAI-STT-3.7) domain-specific words or phrases (maximum 6 words per phrase). See [Keyterms Prompting](https://www.assemblyai.com/docs/pre-recorded-audio/prompting#keyterms-prompting) for more details. */
	keyterms_prompt?: Array<string> | null;
	/** The language of your audio file. Possible values are found in [Supported Languages](https://www.assemblyai.com/docs/pre-recorded-audio/supported-languages). */
	language_code?: (AssemblyAITranscriptLanguageCode | string) | null;
	/** The language codes of your audio file. Used for [Code switching](https://www.assemblyai.com/docs/pre-recorded-audio/code-switching). On AssemblyAI-STT-3.7, accepts any number of supported languages, and English isn't required. On Universal-2, accepts at most two languages, and one of them must… */
	language_codes?: Array<AssemblyAITranscriptLanguageCode> | null;
	/** The confidence score for the detected language, between 0.0 (low confidence) and 1.0 (high confidence). See [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) for more details. */
	language_confidence?: number | null;
	/** The confidence threshold for the automatically detected language. An error will be returned if the language confidence is below this threshold. See [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) for more details. */
	language_confidence_threshold?: number | null;
	/** Whether [Automatic language detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) is enabled, either true or false */
	language_detection?: boolean | null;
	/** Specify options for [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection). */
	language_detection_options?: {
		/** List of languages expected in the audio file. Defaults to `["all"]` when unspecified. See [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) for more details. */
		expected_languages?: Array<string> | null;
		/** If the detected language of the audio file is not in the list of expected languages, the `fallback_language` is used. Specify `"auto"` to let our model choose the fallback language from `expected_languages` with the highest confidence score. See [Automatic Language… */
		fallback_language?: string | null;
		/** Whether [code switching](https://www.assemblyai.com/docs/pre-recorded-audio/code-switching) should be detected. Only supported on Universal-2. AssemblyAI-STT-3.7 code-switches natively, so this option doesn't apply to it. */
		code_switching?: boolean | null;
		/** The confidence threshold for [code switching](https://www.assemblyai.com/docs/pre-recorded-audio/code-switching) detection. If the code switching confidence is below this threshold, the transcript will be processed in the language with the highest `language_detection_confidence` score. */
		code_switching_confidence_threshold?: number | null;
		/** Render the transcript in a regional variant of the detected language. Supported values are `en_au` (Australian English) and `en_uk` (British English) — only English is supported today, and you can specify at most one locale per base language. Base or default-region codes such as `en` and `en_us`… */
		localization?: Array<string> | null;
		/** Controls what happens when no speech is detected in the audio. With `error` (the default), the transcript fails and the reason is returned in `error`. With `fallback`, the transcript completes with an empty `text`, `language_code` is set to the `fallback_language`, and an explanatory warning is… */
		on_no_speech_detected?: string | null;
	} | null;
	/** Additional information about the transcript, including any warnings raised while processing the request. */
	metadata?: {
		/** Warnings raised while processing the request, for example when [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) was skipped because the audio contained no speech. */
		warnings?: Array<{
			/** A human-readable description of the warning. */
			message?: string | null;
		}> | null;
	} | null;
	/** Whether [Multichannel transcription](https://www.assemblyai.com/docs/pre-recorded-audio/transcribe-multiple-audio-channels) was enabled in the transcription request, either true or false */
	multichannel?: boolean | null;
	/** Provide natural language prompting of up to 1,500 words of contextual information to the model. See the [Prompting Guide](https://www.assemblyai.com/docs/pre-recorded-audio/prompting) for best practices. Note: This parameter is only supported for the AssemblyAI-STT-3.7 model. */
	prompt?: string | null;
	/** Whether [Automatic Punctuation](https://www.assemblyai.com/docs/pre-recorded-audio) is enabled, either true or false */
	punctuate?: boolean | null;
	/** Whether [PII Redaction](https://www.assemblyai.com/docs/pii-redaction) is enabled, either true or false */
	redact_pii?: boolean | null;
	/** Whether a redacted version of the audio file was generated, either true or false. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more information. */
	redact_pii_audio?: boolean | null;
	/** The options for PII-redacted audio, if redact_pii_audio is enabled. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more information. */
	redact_pii_audio_options?: {
		/** By default, audio redaction provides redacted audio URLs only when speech is detected. However, if your use-case specifically requires redacted audio files even for silent audio files without any dialogue, you can opt to receive these URLs by setting this parameter to `true`. Requires… */
		return_redacted_no_speech_audio?: boolean | null;
		/** Specify the method used to redact audio. By default, redacted audio uses a beep sound. Set to `silence` to replace PII with silence instead of a beep. */
		override_audio_redaction_method?: string | null;
	} | null;
	/** The audio quality of the PII-redacted audio file, if redact_pii_audio is enabled. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more information. */
	redact_pii_audio_quality?: AssemblyAIRedactPiiAudioQuality | null;
	/** The list of PII Redaction policies that were enabled, if PII Redaction is enabled. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more information. */
	redact_pii_policies?: Array<AssemblyAIPiiPolicy> | null;
	/** The replacement logic for detected PII, can be `entity_name` or `hash`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
	redact_pii_sub?: AssemblyAISubstitutionPolicy | null;
	/** Whether the original unredacted transcript was also returned alongside the redacted one. When `true`, the response includes `unredacted_text`, `unredacted_words`, and `unredacted_utterances`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more information. */
	redact_pii_return_unredacted?: boolean | null;
	/** Whether [Sentiment Analysis](https://www.assemblyai.com/docs/speech-understanding/sentiment-analysis) is enabled, can be true or false */
	sentiment_analysis?: boolean | null;
	/** An array of results for the Sentiment Analysis model, if it is enabled. See [Sentiment Analysis](https://www.assemblyai.com/docs/speech-understanding/sentiment-analysis) for more information. */
	sentiment_analysis_results?: Array<AssemblyAISentimentAnalysisResult> | null;
	/** Whether [Speaker diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) is enabled, can be true or false */
	speaker_labels?: boolean | null;
	/** Tell the speaker label model how many speakers it should attempt to identify. See [Set number of speakers expected](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers#set-number-of-speakers-expected) for more details. */
	speakers_expected?: number | null;
	/** The speech model that was actually used for the transcription. See [Model Selection](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model) for available models. */
	speech_model_used?: AssemblyAISpeechModel | null;
	/** List of speech models from the request that were considered to transcribe the audio. For new accounts created on or after November 17, 2026, if not specified in the request, this defaults to `["assemblyai-stt-3-7"]`. See [Model… */
	speech_models?: Array<AssemblyAISpeechModel> | null;
	/** Defaults to null. Reject audio files that contain less than this fraction of speech. Valid values are in the range [0, 1] inclusive. See [Speech Threshold](https://www.assemblyai.com/docs/speech-threshold) for more details. */
	speech_threshold?: number | null;
	/** Speech understanding tasks like [Translation](https://www.assemblyai.com/docs/speech-understanding/translation), [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification), and [Custom… */
	speech_understanding?: {
		request?:
			| (
					| AssemblyAITranslationRequestBody
					| AssemblyAISpeakerIdentificationRequestBody
					| AssemblyAICustomFormattingRequestBody
					| AssemblyAISummarizationRequestBody
					| AssemblyAIActionItemsRequestBody
			  )
			| null;
		response?:
			| (
					| AssemblyAITranslationResponse
					| AssemblyAISpeakerIdentificationResponse
					| AssemblyAICustomFormattingResponse
					| AssemblyAISummarizationResponse
					| AssemblyAIActionItemsResponse
			  )
			| null;
	} | null;
	/** The status of your transcript. Possible values are queued, processing, completed, or error. */
	status?: AssemblyAITranscriptStatus | null;
	/** Whether [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization) is enabled, either true or false. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization… */
	summarization?: boolean | null;
	/** The generated summary of the media file, if [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization) is enabled. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization… */
	summary?: string | null;
	/** The Summarization model used to generate the summary, if [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization) is enabled. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated… */
	summary_model?: string | null;
	/** The type of summary generated, if [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization) is enabled. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization… */
	summary_type?: string | null;
	/** AssemblyAI-STT-3.7 generates rich transcripts that can include inline annotations such as audio event markers and speaker cues. Set to `"all"` to remove all inline annotations, or `"speaker"` to remove only speaker cues while keeping other annotations. By default, all inline annotations are… */
	remove_audio_tags?: string | null;
	/** The temperature that was used for the model's response. See the [Prompting Guide](https://www.assemblyai.com/docs/pre-recorded-audio/prompting) for more details. Note: This parameter only takes effect on the AssemblyAI-STT-3.7 model. */
	temperature?: number | null;
	/** The textual transcript of your media file */
	text?: string | null;
	/** The original textual transcript of your media file before PII redaction was applied. Only returned when `redact_pii_return_unredacted` was set to `true` on the transcription request, otherwise this field is omitted and the `text` field remains fully redacted. See [PII… */
	unredacted_text?: string | null;
	/** True while a request is throttled and false when a request is no longer throttled */
	throttled?: boolean | null;
	/** When multichannel or speaker_labels is enabled, a list of turn-by-turn utterance objects. See [Speaker diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) and [Multichannel… */
	utterances?: Array<AssemblyAITranscriptUtterance> | null;
	/** The original turn-by-turn utterance objects before PII redaction was applied. Same shape as `utterances`. Only returned when `redact_pii_return_unredacted` was set to `true` on the transcription request, otherwise this field is omitted and the `utterances` field remains fully redacted. See [PII… */
	unredacted_utterances?: Array<AssemblyAITranscriptUtterance> | null;
	/** Whether [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) authentication details were provided */
	webhook_auth?: boolean | null;
	/** The header name to be sent with the transcript completed or failed [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests. Must be 1-1000 characters and contain only ASCII letters, numbers, hyphens, and underscores. Requires `webhook_auth_header_value` and… */
	webhook_auth_header_name?: string | null;
	/** The status code we received from your server when delivering the transcript completed or failed [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) request, if a webhook URL was provided */
	webhook_status_code?: number | null;
	/** The URL to which we send [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests. */
	webhook_url?: string | null;
	/** An array of temporally-sequential word objects, one for each word in the transcript. */
	words?: Array<AssemblyAITranscriptWord> | null;
	/** The original temporally-sequential word objects before PII redaction was applied. Same shape as `words`. Only returned when `redact_pii_return_unredacted` was set to `true` on the transcription request, otherwise this field is omitted and the `words` field remains fully redacted. See [PII… */
	unredacted_words?: Array<AssemblyAITranscriptWord> | null;
	/** This parameter does not currently have any functionality attached to it. */
	acoustic_model?: string | null;
	/** This parameter does not currently have any functionality attached to it. */
	custom_topics?: boolean | null;
	/** This parameter does not currently have any functionality attached to it. */
	language_model?: string | null;
	/** This parameter has been replaced with the `speech_models` parameter, learn more about the `speech_models` parameter [here](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model). */
	speech_model?: string | null;
	/** This parameter does not currently have any functionality attached to it. */
	speed_boost?: boolean | null;
	/** This parameter does not currently have any functionality attached to it. */
	topics?: Array<string> | null;
	/** Translated text keyed by language code. See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for more details. */
	translated_texts?: {
		/** Translated text for this language code */
		language_code?: string | null;
	} | null;
};

/** Object containing words or phrases to replace, and the word or phrase to replace with */
export type AssemblyAITranscriptCustomSpelling = {
	/** Words or phrases to replace */
	from?: Array<string> | null;
	/** Word to replace with */
	to?: string | null;
};

/** The language of your audio file. Possible values are found in [Supported Languages](https://www.assemblyai.com/docs/pre-recorded-audio/supported-languages). */
export type AssemblyAITranscriptLanguageCode = string;

/** A list of transcripts. Transcripts are sorted from newest to oldest. The previous URL always points to a page with older transcripts. */
export type AssemblyAITranscriptList = {
	/** Details of the transcript page */
	page_details?: AssemblyAIPageDetails | null;
	/** An array of transcripts */
	transcripts?: Array<AssemblyAITranscriptListItem> | null;
};

export type AssemblyAITranscriptListItem = {
	/** The unique identifier for the transcript */
	id?: string | null;
	/** The URL to retrieve the transcript */
	resource_url?: string | null;
	/** The status of the transcript */
	status?: AssemblyAITranscriptStatus | null;
	/** The date and time the transcript was created */
	created?: string | null;
	/** The date and time the transcript was completed */
	completed?: string | null;
	/** The URL to the audio file */
	audio_url?: string | null;
	/** Error message of why the transcript failed */
	error?: string | null;
};

export type AssemblyAITranscriptParagraph = {
	/** The transcript of the paragraph */
	text?: string | null;
	/** The starting time, in milliseconds, of the paragraph */
	start?: number | null;
	/** The ending time, in milliseconds, of the paragraph */
	end?: number | null;
	/** The confidence score for the transcript of this paragraph */
	confidence?: number | null;
	/** An array of words in the paragraph */
	words?: Array<AssemblyAITranscriptWord> | null;
};

export type AssemblyAITranscriptSentence = {
	/** The transcript of the sentence */
	text?: string | null;
	/** The starting time, in milliseconds, for the sentence */
	start?: number | null;
	/** The ending time, in milliseconds, for the sentence */
	end?: number | null;
	/** The confidence score for the transcript of this sentence */
	confidence?: number | null;
	/** An array of words in the sentence */
	words?: Array<AssemblyAITranscriptWord> | null;
	/** The channel of the sentence. The left and right channels are channels 1 and 2. Additional channels increment the channel number sequentially. */
	channel?: string | null;
	/** The speaker of the sentence if [Speaker Diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) is enabled, else null */
	speaker?: string | null;
};

/** The status of your transcript. Possible values are queued, processing, completed, or error. */
export type AssemblyAITranscriptStatus = string;

export type AssemblyAITranscriptUtterance = {
	/** The confidence score for the transcript of this utterance */
	confidence?: number | null;
	/** The starting time, in milliseconds, of the utterance in the audio file */
	start?: number | null;
	/** The ending time, in milliseconds, of the utterance in the audio file */
	end?: number | null;
	/** The text for this utterance */
	text?: string | null;
	/** The words in the utterance. */
	words?: Array<AssemblyAITranscriptWord> | null;
	/** The channel of this utterance. The left and right channels are channels 1 and 2. Additional channels increment the channel number sequentially. */
	channel?: string | null;
	/** The speaker of this utterance, where each speaker is assigned a sequential capital letter - e.g. "A" for Speaker A, "B" for Speaker B, etc. */
	speaker?: string | null;
	/** The confidence score for the speaker label of this utterance, between 0 and 1. Only present when `speaker_options.include_speaker_confidence` is `true`. */
	speaker_confidence?: number | null;
	/** Translations keyed by language code (e.g., `{"es": "Texto traducido", "de": "Übersetzter Text"}`). Only present when `match_original_utterance` is enabled with translation. */
	translated_texts?: Record<string, string> | null;
};

export type AssemblyAITranscriptWord = {
	/** The confidence score for the transcript of this word */
	confidence?: number | null;
	/** The starting time, in milliseconds, for the word */
	start?: number | null;
	/** The ending time, in milliseconds, for the word */
	end?: number | null;
	/** The text of the word */
	text?: string | null;
	/** The channel of the word. The left and right channels are channels 1 and 2. Additional channels increment the channel number sequentially. */
	channel?: string | null;
	/** The speaker of the word if [Speaker Diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) is enabled, else null */
	speaker?: string | null;
	/** The confidence score for the speaker label of this word, between 0 and 1. Only present when `speaker_options.include_speaker_confidence` is `true`. */
	speaker_confidence?: number | null;
};

/** Request body for [Translation](https://www.assemblyai.com/docs/speech-understanding/translation). */
export type AssemblyAITranslationRequestBody = {
	translation?: {
		/** List of target language codes (e.g., `["es", "de"]`). See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for supported languages. */
		target_languages?: Array<string> | null;
		/** Use formal language style. See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for more details. */
		formal?: boolean | null;
		/** When enabled with Speaker Labels, returns translated text in the utterances array. Each utterance will include a `translated_texts` key containing translations for each target language. */
		match_original_utterance?: boolean | null;
	} | null;
};

export type AssemblyAITranslationResponse = {
	translation?: {
		status?: string | null;
	} | null;
};

export type AssemblyAIUploadedFile = {
	/** A URL that points to your audio file, accessible only by AssemblyAI's servers */
	upload_url?: string | null;
};

export type AssemblyAIWordSearchMatch = {
	/** The matched word */
	text?: string | null;
	/** The total amount of times the word is in the transcript */
	count?: number | null;
	/** An array of timestamps */
	timestamps?: Array<AssemblyAIWordSearchTimestamp> | null;
	/** An array of all index locations for that word within the `words` array of the completed transcript */
	indexes?: Array<number> | null;
};

export type AssemblyAIWordSearchResponse = {
	/** The ID of the transcript */
	id?: string | null;
	/** The total count of all matched instances. For e.g., word 1 matched 2 times, and word 2 matched 3 times, `total_count` will equal 5. */
	total_count?: number | null;
	/** The matches of the search */
	matches?: Array<AssemblyAIWordSearchMatch> | null;
};

/** An array of timestamps structured as [`start_time`, `end_time`] in milliseconds */
export type AssemblyAIWordSearchTimestamp = Array<number>;

export type AssemblyAIOperationInputs = {
	'dictation.transcribeRecording': {
		/** Transcription and rewrite configuration. Optional; when omitted, the audio is transcribed with defaults, including the default rewrite. Only the fields below are accepted. An unknown field is rejected with a `400`. */
		config?: {
			/** Source sample rate in Hz, for example `16000`. Required when `audio` is `audio/pcm`. Not needed for WAV or compressed formats, which carry it in the file. */
			sample_rate?: number;
			/** Number of audio channels. Required when `audio` is `audio/pcm`. Not needed for WAV or compressed formats. */
			channels?: number;
			/** Language or languages of the audio, as ISO language codes. A code outside this set is rejected with a `400`. When omitted, no language steering is applied. */
			language_codes?: Array<
				| 'en'
				| 'es'
				| 'de'
				| 'fr'
				| 'it'
				| 'pt'
				| 'tr'
				| 'nl'
				| 'sv'
				| 'no'
				| 'da'
				| 'fi'
				| 'hi'
				| 'vi'
				| 'ar'
				| 'he'
				| 'ja'
				| 'ur'
				| 'zh'
				| 'ko'
				| 'ca'
				| 'gl'
				| 'ru'
				| 'ro'
				| 'et'
				| 'fa'
				| 'yue'
				| 'af'
				| 'mr'
				| 'zu'
				| 'xh'
				| 'nn'
			>;
			/** Context for the transcription: a description of what the audio is about, such as "A doctor dictating a patient visit note." It describes the situation rather than instructing the model, and is prepended to the base transcription prompt, which always applies. Also accepted as `prompt`; send one… */
			stt_prompt?: string;
			/** Terms to bias transcription toward, such as names or jargon. Maximum 100 terms and 8000 characters in total. The legacy names `keyterms` and `word_boost` are also accepted; send only one of the three, or the request is rejected with `400`. */
			keyterms_prompt?: Array<string>;
			/** Plain-English description of the shape you want the text in, which replaces the default cleanup task. Describe only the transformation: rules about output format, refusing to answer the text, and handling clean input are enforced automatically. Omitting the field, or setting it to `null`, keeps… */
			llm_instruction?: string | null;
			/** Model tier that runs the rewrite. `smart`, the default, resolves self-corrections consistently and follows `llm_instruction` more reliably. `fast` gives a lighter cleanup at the lowest latency. Any other value is rejected with `400`. */
			rewrite_mode?: 'fast' | 'smart';
			llm?: AssemblyAIDictationDictationLlmRequestInput;
		};
		/** Audio bytes, between 80 ms and 20 minutes and at most 256 MB. Set the part's Content-Type to the format: `audio/wav`, `audio/pcm` (raw 16-bit PCM), `audio/aac`, `audio/mpeg` (MP3), `audio/mp4` (M4A), `audio/ogg` (Ogg/Opus), `audio/flac`, or `audio/webm`. */
		audio: FileInput;
	};
	'dictation.warm': Record<string, never>;
	'gateway.createChatCompletion': {
		/** A list of messages comprising the conversation so far. */
		messages?: Array<AssemblyAIGatewayMessageInput>;
		/** A simple string prompt. The API will automatically convert this into a user message. */
		prompt?: string;
		/** Optional. The ID of an AssemblyAI transcript whose text replaces the first `{{ transcript }}` tag in the prompt. See [Inject a transcript by ID](https://www.assemblyai.com/docs/llm-gateway/chat-completions#inject-a-transcript-by-id) for substitution rules and edge cases. */
		transcript_id?: string;
		/** Optional. The name of one of your account's saved prompts. The stored prompt replaces this request, so the other request fields are ignored, except `transcript_id` and `prompt_replacements`. Returns `404` if your account has no prompt with this name. See [Saved… */
		aai_prompt?: string;
		/** Optional. Requires `aai_prompt`. Replaces each `{{ key }}` tag in the stored prompt with its value. The key `transcript` is reserved: it's filled from `transcript_id`, and sending it returns `400`. See [Saved prompts](https://www.assemblyai.com/docs/llm-gateway/saved-prompts#fill-in-tags). */
		prompt_replacements?: Record<string, string>;
		/** The ID of the model to use for this request. Required unless `aai_prompt` is set, in which case the model comes from the saved prompt. See [LLM Gateway Overview](https://www.assemblyai.com/docs/llm-gateway/quickstart#available-models) for available models. */
		model?: string;
		/** Optional. Routes the request to the provider's global (non-region) endpoints for lower-cost processing. The only accepted value is `global`; omit this field for default in-region processing. Currently live for Anthropic Claude models, with Google Gemini 3 series coming soon. */
		model_region?: 'global';
		/** The maximum number of tokens to generate in the completion. Default is 1000. */
		max_tokens?: number;
		/** Controls randomness. Lower values produce more deterministic results. */
		temperature?: number;
		/** Optional. How much the model reasons before it answers, for models that support it, for example `none`, `low` or `high`. A lower setting is usually faster and cheaper. See [Choose a model](https://www.assemblyai.com/docs/llm-gateway/choose-a-model#reasoning-effort) for the settings each model… */
		reasoning_effort?: string;
		/** A list of tools the model may call. */
		tools?: Array<AssemblyAIGatewayToolInput>;
		tool_choice?: AssemblyAIGatewayToolChoiceInput;
		/** Specifies the format of the model's response. Use this to constrain the model to output valid JSON matching a schema. Supported by OpenAI (GPT-4.1, GPT-5.x), Gemini, and Claude models. Not supported by gpt-oss models. */
		response_format?: AssemblyAIGatewayResponseFormatInput;
		/** An array of fallback objects. Each object must include a `model` and can optionally override any field from the original request. If the primary model fails, the LLM Gateway tries each fallback in order until one succeeds. See [Specify fallback… */
		fallbacks?: Array<AssemblyAIGatewayFallbackObjectInput>;
		/** Configuration for fallback behavior, including retry and depth settings. See [Specify fallback models](https://www.assemblyai.com/docs/llm-gateway/fallback) for more details. */
		fallback_config?: AssemblyAIGatewayFallbackConfigInput;
		/** The processing tier to request. `auto` is the same as `default`, and `priority` the same as `fast`. If the model doesn't offer the tier, the request steps down to the fastest tier it does offer. Fallbacks use this value and can't set their own. See [Service… */
		service_tier?: 'auto' | 'default' | 'priority' | 'fast' | 'ultrafast';
		/** An ordered list of post-processing steps to apply to the model's response after generation. Currently supports `json-repair`, which automatically fixes malformed JSON in LLM Gateway content responses. See… */
		post_processing_steps?: Array<AssemblyAIGatewayPostProcessingStepInput>;
	};
	'gateway.createDecision': {
		/** The model to use. `jev-1.13.0` requires accepting the Jev opt-in on the [Data Controls](https://www.assemblyai.com/dashboard/settings/data-controls) page. */
		model: 'gpt-6-luna' | 'jev-1.13.0';
		/** The evidence every question is asked about. A string, or an array of user messages made of `input_text` parts. */
		input: string | Array<Record<string, AssemblyAIJsonValue>>;
		/** The questions to answer. Names must be unique. */
		questions: Array<AssemblyAIGatewayDecisionQuestionInput>;
		/** Optional. Set to `global` for global routing. Supported on `gpt-6-luna` only. */
		model_region?: 'global';
		/** Optional. Requests with the same key share a prompt cache. */
		prompt_cache_key?: string;
		/** Models to try in order if the main request fails. See [Specify fallback models](https://www.assemblyai.com/docs/llm-gateway/fallback). */
		fallbacks?: Array<AssemblyAIGatewayDecisionFallbackInput>;
		fallback_config?: AssemblyAIGatewayFallbackConfigInput;
	};
	'gateway.createSavedPrompt': {
		/** A name for the prompt, unique within your account. Up to 128 characters, starting with a letter or number and containing only letters, numbers, `.`, `_` and `-`. */
		name: string;
		/** The prompt, as a JSON string of a chat completions request body. It's validated the way a chat completions request is, and can be up to 50 KiB. Use `{{ tag }}` placeholders in message content to fill in values per request with `prompt_replacements`. */
		prompt: string;
	};
	'gateway.createSpeechUnderstanding': {
		/** The ID of the transcript to process. */
		transcript_id: string;
		/** The speech understanding task to perform. Supports [Translation](https://www.assemblyai.com/docs/speech-understanding/translation), [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification), and [Custom… */
		speech_understanding: {
			request:
				| AssemblyAIGatewayTranslationRequestBodyInput
				| AssemblyAIGatewaySpeakerIdentificationRequestBodyInput
				| AssemblyAIGatewayCustomFormattingRequestBodyInput
				| AssemblyAIGatewaySummarizationRequestBodyInput
				| AssemblyAIGatewayActionItemsRequestBodyInput;
		};
	};
	'gateway.deleteSavedPrompt': {
		/** The name of the saved prompt. */
		name: string;
	};
	'gateway.getSavedPrompt': {
		/** The name of the saved prompt. */
		name: string;
	};
	'gateway.listAvailableModels': Record<string, never>;
	'gateway.updateSavedPrompt': {
		/** The name of the saved prompt. */
		name: string;
		/** The new prompt, as a JSON string of a chat completions request body. It's validated the way a chat completions request is, and can be up to 50 KiB. */
		prompt: string;
	};
	'speech.generate': {
		/** Your own id for the request, 1 to 512 printable ASCII characters. It is echoed in the response and kept with the request's records. It need not be unique; `X-Request-Id` is the unique key. An invalid value is ignored and not echoed. */
		'X-Client-Request-Id'?: string;
		/** The text to speak, 1 to 5,000 Unicode code points. It may not be blank or hold U+0000 or an unpaired surrogate. It is not trimmed. It is read as on the WebSocket API, so the server writes out common forms such as amounts, phone numbers and dates with a year in words, and drops markup and emoji,… */
		text: string;
		/** The voice. The library slug of an [AssemblyAI voice](https://www.assemblyai.com/docs/tts/voices), such as `aai-kyla`; a voice's ID, a UUID in any letter case; or the slug of one of your account's voices, such as a [cloned voice](https://www.assemblyai.com/docs/tts/cloned-voices#speak-with-it). A… */
		voice_id?: string;
		/** The name of the model to speak with, `assemblyai-tts-1` or `assemblyai-tts-1-1`, in lowercase. Left out, the default model of the language, `assemblyai-tts-1-1` in every language; see [Select the model](https://www.assemblyai.com/docs/tts/getting-started/select-the-model). The voice in… */
		model_id?: string;
		/** `true` renews the biometric consent of the cloned voice in `voice_id`, and attests renewed consent on behalf of the account that owns the voice; see [Renew consent](https://www.assemblyai.com/docs/tts/cloned-voices#renew-consent). Only the voice's owner may set it: on another account's voice it… */
		extend_biometric_consent?: boolean;
		/** The language to speak, as its full name, case-insensitive. Left out, English, or with `voice_id` the voice's own language. A supported language no model of the region speaks is refused with `422 invalid_request`, and a value outside the supported set with `422 invalid_parameter`; see… */
		language?:
			| 'english'
			| 'spanish'
			| 'german'
			| 'italian'
			| 'portuguese'
			| 'french'
			| 'japanese'
			| 'vietnamese'
			| 'chinese'
			| 'swedish'
			| 'dutch'
			| 'russian'
			| 'danish'
			| 'hindi'
			| 'arabic'
			| 'norwegian'
			| 'romanian'
			| 'finnish'
			| 'korean'
			| 'urdu'
			| 'catalan'
			| 'hebrew'
			| 'turkish'
			| 'cantonese'
			| 'afrikaans';
		/** The sample rate of the audio in Hz. */
		sample_rate?: 8000 | 16000 | 22050 | 24000 | 44100 | 48000;
		/** The audio encoding, case-insensitive. `mulaw` and `alaw` are aliases, reported in canonical form. `opus`, `aac` and `flac` are refused. */
		encoding?:
			| 'pcm_s16le'
			| 'pcm_mulaw'
			| 'pcm_alaw'
			| 'mulaw'
			| 'alaw'
			| 'mp3';
		/** `raw` sends the encoded samples alone; `wav` puts them in a WAV file. `wav` needs a `pcm_*` encoding, and MP3 has no container. Case-insensitive. */
		container?: 'raw' | 'wav';
		/** The MP3 bit rate in bits per second. MP3 only, and at most `64000` at 8 kHz. */
		bit_rate?: 32000 | 48000 | 64000 | 96000 | 128000;
		/** `false` returns the whole clip at once, with `Content-Length`, instead of streaming it. */
		stream?: boolean;
		/** `true` is refused on this route: word timings come from [Stream speech with word timings](https://www.assemblyai.com/docs/tts/api-reference/http-api/stream-speech-events). */
		word_boundaries?: boolean;
		/** Accepted when it equals `1`; any other value is refused. */
		speed?: number;
	};
	'speech.generateOpenAi': {
		/** Your own id for the request, 1 to 512 printable ASCII characters, echoed in the response. An invalid value is refused with `400`, code `invalid_parameter`. */
		'X-Client-Request-Id'?: string;
		/** The model's name, `assemblyai-tts-1-1` or `assemblyai-tts-1`, optionally prefixed `assemblyai/`. Case-insensitive. The name sets no language. A name that is not an AssemblyAI model name, OpenAI's model names such as `tts-1` included, is refused with `model_not_found`, and so is a model name the… */
		model: string;
		/** The text to speak, 1 to 5,000 Unicode code points, not blank. An array is refused. */
		input: string;
		/** The library slug of an AssemblyAI voice, such as `aai-kyla`, a voice's UUID, or an OpenAI voice name such as `alloy`, `ash`, `ballad`, `cedar`, `coral`, `echo`, `fable`, `marin`, `nova`, `onyx`, `sage`, `shimmer` or `verse`. Every OpenAI voice name speaks with the [default… */
		voice?:
			| string
			| {
					/** The ID or slug of a voice, such as a cloned voice. */
					id: string;
			  };
		/** `mp3` (24 kHz, 64 kbps), `pcm` (raw 16-bit little-endian), `wav` (16-bit PCM in a WAV file), `mulaw` or `alaw` (raw G.711), case-insensitive. The sample rate is 24 kHz unless `sample_rate` says otherwise. `opus`, `aac` and `flac` are refused. */
		response_format?: 'mp3' | 'pcm' | 'wav' | 'mulaw' | 'alaw';
		/** Accepted when it equals `1`; any other value is refused. */
		speed?: number;
		/** Extension: the language of the text, as a name (`english`) or its code (`en`; `yue` for Cantonese). Left out, the own language of a voice named by its slug or ID, else English. */
		language?: string;
		/** Extension: the sample rate of the audio in Hz. */
		sample_rate?: 8000 | 16000 | 22050 | 24000 | 44100 | 48000;
		/** Extension: the ID or slug of a voice, such as a cloned voice, for clients that cannot send `voice` as an object. Leave `voice` out. Next to a `voice`, it must repeat the same ID or slug (a UUID in any letter case): next to an OpenAI voice name such as `alloy`, or next to the same voice under its… */
		voice_id?: string;
		/** Extension: `true` renews the biometric consent of a cloned voice, and attests renewed consent on behalf of the account that owns the voice; see [Renew consent](https://www.assemblyai.com/docs/tts/cloned-voices#renew-consent). Only the voice's owner may set it. The voice must be named as `{"id":… */
		extend_biometric_consent?: boolean;
		/** Must be `false` or left out; word timings come from `POST /v1/speech/events`. */
		word_boundaries?: boolean;
	};
	'speech.getWordTimings': {
		/** Your own id for the request, 1 to 512 printable ASCII characters. It is echoed in the response and kept with the request's records. It need not be unique; `X-Request-Id` is the unique key. An invalid value is ignored and not echoed. */
		'X-Client-Request-Id'?: string;
		/** The text to speak, 1 to 5,000 Unicode code points; see `SpeechRequest`. */
		text: string;
		/** The voice, by its library slug such as `aai-kyla`, its ID or the slug of one of your account's voices; see `SpeechRequest`. */
		voice_id?: string;
		/** The name of the model to speak with; see `SpeechRequest`. */
		model_id?: string;
		/** `true` renews the biometric consent of the cloned voice in `voice_id`, by the voice's owner only; see `SpeechRequest`. The `Termination` event carries the expiry after the renewal. */
		extend_biometric_consent?: boolean;
		/** The language of the text, as its full name, case-insensitive; see `SpeechRequest`. */
		language?:
			| 'english'
			| 'spanish'
			| 'german'
			| 'italian'
			| 'portuguese'
			| 'french'
			| 'japanese'
			| 'vietnamese'
			| 'chinese'
			| 'swedish'
			| 'dutch'
			| 'russian'
			| 'danish'
			| 'hindi'
			| 'arabic'
			| 'norwegian'
			| 'romanian'
			| 'finnish'
			| 'korean'
			| 'urdu'
			| 'catalan'
			| 'hebrew'
			| 'turkish'
			| 'cantonese'
			| 'afrikaans';
		/** The sample rate of the audio in Hz. */
		sample_rate?: 8000 | 16000 | 22050 | 24000 | 44100 | 48000;
		/** The encoding of the audio in the `Audio` events, case-insensitive. */
		encoding?: 'pcm_s16le' | 'pcm_mulaw' | 'pcm_alaw' | 'mulaw' | 'alaw';
		/** `raw` only, case-insensitive: the events carry raw samples, and `wav` is refused. */
		container?: 'raw';
		/** `false` leaves out the `WordBoundaries` event; `Termination.word_boundaries_status` is then `disabled`. */
		word_boundaries?: boolean;
		/** Accepted when it equals `1`; any other value is refused. */
		speed?: number;
	};
	'speech.listOpenAiModels': Record<string, never>;
	'speech.listOpenRouterModels': Record<string, never>;
	'sync.transcribe': {
		/** Model identifier used for request routing. Use `universal-3-6-pro`. `universal-3-5-pro` is retired: requests that set it, or its legacy aliases `u3-sync-pro` and `u3-pro`, are routed to `universal-3-6-pro`. See [Speech model versions and… */
		'X-AAI-Model'?: 'universal-3-6-pro' | 'universal-3-5-pro';
		/** API key alternative for clients that cannot set the `Authorization` header. The header wins when both are present. */
		token?: string;
		/** Raw audio bytes. Set the part's Content-Type to `audio/wav` for WAV files or `audio/pcm` for raw S16LE little-endian PCM. Compressed audio is also accepted: `audio/aac`, `audio/mpeg` (MP3), `audio/mp4` (M4A), `audio/ogg` (Ogg/Opus), `audio/flac`, or `audio/webm`. */
		audio: FileInput;
		/** Optional transcription configuration. */
		config?: {
			/** Source sample rate in Hz. Required when `audio` is `audio/pcm`. WAV reads the rate from its header. */
			sample_rate?: 8000 | 16000 | 22050 | 24000 | 32000 | 44100 | 48000;
			/** Number of audio channels. Required when `audio` is `audio/pcm`. Stereo is down-mixed to mono internally. */
			channels?: 1 | 2;
			/** Custom transcription instruction prepended to the model's system prompt. When omitted, a default prompt is applied. */
			prompt?: string;
			/** Keyterms that bias the decoder toward specific tokens. Maximum 100 terms and 8000 characters total across all terms. Also accepted as `keyterms` or `word_boost` — provide only one of the three. */
			keyterms_prompt?: Array<string>;
			/** Prior turns from the same conversation, in chronological order (oldest first, most recent last). Supplies the preceding dialogue as context so the model transcribes the current clip with greater continuity across a multi-turn conversation (for example, a human speaking with a voice agent).… */
			conversation_context?: string | Array<string>;
			/** Language of the audio as an ISO language code, or a list of codes for multilingual audio. Steers the default transcription prompt toward the named language(s). Applies alongside a custom `prompt`. When omitted, no language steering is applied. A code outside this set is rejected with a `400`… */
			language_codes?:
				| 'en'
				| 'es'
				| 'de'
				| 'fr'
				| 'it'
				| 'pt'
				| 'tr'
				| 'nl'
				| 'sv'
				| 'no'
				| 'da'
				| 'fi'
				| 'hi'
				| 'vi'
				| 'ar'
				| 'he'
				| 'ja'
				| 'ur'
				| 'zh'
				| 'ko'
				| 'ca'
				| 'gl'
				| 'ru'
				| 'ro'
				| 'et'
				| 'fa'
				| 'yue'
				| 'af'
				| 'mr'
				| 'zu'
				| 'xh'
				| 'nn'
				| 'en_au'
				| 'en_uk'
				| Array<
						| 'en'
						| 'es'
						| 'de'
						| 'fr'
						| 'it'
						| 'pt'
						| 'tr'
						| 'nl'
						| 'sv'
						| 'no'
						| 'da'
						| 'fi'
						| 'hi'
						| 'vi'
						| 'ar'
						| 'he'
						| 'ja'
						| 'ur'
						| 'zh'
						| 'ko'
						| 'ca'
						| 'gl'
						| 'ru'
						| 'ro'
						| 'et'
						| 'fa'
						| 'yue'
						| 'af'
						| 'mr'
						| 'zu'
						| 'xh'
						| 'nn'
						| 'en_au'
						| 'en_uk'
				  >;
			/** Whether to compute per-word `start`/`end` timestamps. When `false` (default), no timestamps are computed and `start`/`end` are omitted from the `words` objects. When `true`, exact timings are computed for each word, at an additional latency cost. Words that can't be aligned have `start`/`end`… */
			timestamps?: boolean;
		};
	};
	'sync.warm': {
		/** Model identifier used for request routing. Use the same value as your `/v1/transcribe` request so the warmed connection matches the path the transcription will take. */
		'X-AAI-Model'?: 'universal-3-6-pro' | 'universal-3-5-pro';
	};
	'tokens.create': {
		/** The product the token is minted for. Use `streaming` for Real-time STT. */
		product: string;
		/** Token redemption window, in seconds. The token must be used to open a WebSocket connection within this window. If the window has elapsed when the WebSocket is opened, the server rejects the session on the first frame. This does NOT cap the duration of the resulting streaming session — once the… */
		expires_in_seconds: number;
		/** Maximum duration of the streaming session started with this token, in seconds. When the limit is reached, the session closes after the current turn ends, or up to 60 seconds later, and this extra time is billed. If you need to finalize work before the session ends, run a client-side timer using… */
		max_session_duration_seconds?: number;
		/** Optional per-product settings that narrow what the token can open, keyed by product name. Products you leave out are not restricted. See [Temporary tokens](https://www.assemblyai.com/docs/temporary-tokens) for a tutorial. */
		access?: Record<string, AssemblyAITokensProductAccessInput>;
	};
	'transcripts.create': {
		/** The URL of the audio or video file to transcribe. */
		audio_url: string;
		/** The point in time, in milliseconds, to stop transcribing in your media file. See [Set the start and end of the transcript](https://www.assemblyai.com/docs/pre-recorded-audio/set-the-start-and-end-of-the-transcript) for more details. */
		audio_end_at?: number;
		/** The point in time, in milliseconds, to begin transcribing in your media file. See [Set the start and end of the transcript](https://www.assemblyai.com/docs/pre-recorded-audio/set-the-start-and-end-of-the-transcript) for more details. */
		audio_start_from?: number;
		/** Enable [Auto Chapters](https://www.assemblyai.com/docs/speech-understanding/auto-chapters), can be true or false. Requires `punctuate` to be `true`, and cannot be enabled together with `summarization`. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead… */
		auto_chapters?: boolean;
		/** Enable [Key Phrases](https://www.assemblyai.com/docs/speech-understanding/key-phrases), either true or false */
		auto_highlights?: boolean;
		/** Enable [Content Moderation](https://www.assemblyai.com/docs/content-moderation), can be true or false */
		content_safety?: boolean;
		/** The confidence threshold for the [Content Moderation](https://www.assemblyai.com/docs/content-moderation) model. Values must be between 25 and 100. Requires `content_safety` to be enabled; otherwise it's ignored. */
		content_safety_confidence?: number;
		/** Customize how words are spelled and formatted using to and from values. Each `to` value must be a single word, and each `from` phrase can contain at most 5 words. See [Custom Spelling](https://www.assemblyai.com/docs/pre-recorded-audio/correct-spelling-of-terms) for more details. */
		custom_spelling?: Array<AssemblyAITranscriptCustomSpellingInput>;
		/** Transcribe [Filler Words](https://www.assemblyai.com/docs/pre-recorded-audio/include-filler-words), like "umm", in your media file; can be true or false. Supported on AssemblyAI-STT-3.7 and Universal-2. Defaults to true when `speech_models` includes `assemblyai-stt-3-7` in any position, or is… */
		disfluencies?: boolean;
		/** Enable domain-specific transcription models to improve accuracy for specialized terminology. Set to `"medical-v1"` to enable [Medical Mode](https://www.assemblyai.com/docs/pre-recorded-audio/medical-mode) for improved accuracy of medication names, both generic and brand-name. Set to… */
		domain?: 'medical-v1' | 'veterinary-v1' | null;
		/** Enable [Entity Detection](https://www.assemblyai.com/docs/speech-understanding/entity-detection), can be true or false */
		entity_detection?: boolean;
		/** Filter profanity from the transcribed text, can be true or false. See [Profanity Filtering](https://www.assemblyai.com/docs/profanity-filtering) for more details. */
		filter_profanity?: boolean;
		/** Enable [Text Formatting](https://www.assemblyai.com/docs/pre-recorded-audio/formatting), can be true or false */
		format_text?: boolean;
		/** Enable [Topic Detection](https://www.assemblyai.com/docs/speech-understanding/topic-detection), can be true or false */
		iab_categories?: boolean;
		/** Improve accuracy with up to 200 (for Universal-2) or 1000 (for AssemblyAI-STT-3.7) domain-specific words or phrases (maximum 6 words per phrase). See [Keyterms Prompting](https://www.assemblyai.com/docs/pre-recorded-audio/prompting#keyterms-prompting) for more details. */
		keyterms_prompt?: Array<string>;
		/** The language of your audio file. Possible values are found in [Supported Languages](https://www.assemblyai.com/docs/pre-recorded-audio/supported-languages). If you don't specify a language, it's detected automatically. Can be used with `language_detection` set to `false`, but not with… */
		language_code?: (AssemblyAITranscriptLanguageCodeInput | string) | null;
		/** The language codes of your audio file. Used for [Code switching](https://www.assemblyai.com/docs/pre-recorded-audio/code-switching). On AssemblyAI-STT-3.7, accepts any number of supported languages, and English isn't required. On Universal-2, accepts at most two languages, and one of them must… */
		language_codes?: Array<AssemblyAITranscriptLanguageCodeInput> | null;
		/** The confidence threshold for the automatically detected language. An error will be returned if the language confidence is below this threshold. Defaults to 0. Can only be set when `language_detection` is enabled. See [Automatic Language… */
		language_confidence_threshold?: number;
		/** [Automatic language detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) identifies the spoken language. See [Model selection](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model#transcribe-all-99-languages-by-combining-speech-models) for how… */
		language_detection?: boolean;
		/** Specify options for [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection). */
		language_detection_options?: {
			/** List of languages expected in the audio file. Defaults to `["all"]` when unspecified. See [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) for more details. */
			expected_languages?: Array<string>;
			/** If the detected language of the audio file is not in the list of expected languages, the `fallback_language` is used. Specify `"auto"` to let our model choose the fallback language from `expected_languages` with the highest confidence score. See [Automatic Language… */
			fallback_language?: string;
			/** Whether [code switching](https://www.assemblyai.com/docs/pre-recorded-audio/code-switching) should be detected. Only supported on Universal-2. AssemblyAI-STT-3.7 code-switches natively, so this option doesn't apply to it. */
			code_switching?: boolean;
			/** The confidence threshold for [code switching](https://www.assemblyai.com/docs/pre-recorded-audio/code-switching) detection. If the code switching confidence is below this threshold, the transcript will be processed in the language with the highest `language_detection_confidence` score. */
			code_switching_confidence_threshold?: number;
			/** Render the transcript in a regional variant of the detected language. Supported values are `en_au` (Australian English) and `en_uk` (British English) — only English is supported today, and you can specify at most one locale per base language. Base or default-region codes such as `en` and `en_us`… */
			localization?: Array<string>;
			/** Controls what happens when no speech is detected in the audio. With `error` (the default), the transcript fails and the reason is returned in `error`. With `fallback`, the transcript completes with an empty `text`, `language_code` is set to the `fallback_language`, and an explanatory warning is… */
			on_no_speech_detected?: 'error' | 'fallback';
		};
		/** Enable [Multichannel](https://www.assemblyai.com/docs/pre-recorded-audio/transcribe-multiple-audio-channels) transcription, can be true or false. */
		multichannel?: boolean;
		/** Provide natural language prompting of up to 1,500 words of contextual information to the model. See the [Prompting Guide](https://www.assemblyai.com/docs/pre-recorded-audio/prompting) for best practices. Note: This parameter is only supported for the AssemblyAI-STT-3.7 model. */
		prompt?: string;
		/** Enable [Automatic Punctuation](https://www.assemblyai.com/docs/pre-recorded-audio/formatting), can be true or false */
		punctuate?: boolean;
		/** Redact PII from the transcribed text using the Redact PII model, can be true or false. Requires `format_text` to be `true`. See [PII Redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
		redact_pii?: boolean;
		/** Generate a copy of the original media file with spoken PII "beeped" out, can be true or false. Requires `redact_pii` to be `true`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more details. */
		redact_pii_audio?: boolean;
		/** Specify options for [PII redacted audio](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) files. */
		redact_pii_audio_options?: {
			/** By default, audio redaction provides redacted audio URLs only when speech is detected. However, if your use-case specifically requires redacted audio files even for silent audio files without any dialogue, you can opt to receive these URLs by setting this parameter to `true`. Requires… */
			return_redacted_no_speech_audio?: boolean;
			/** Specify the method used to redact audio. By default, redacted audio uses a beep sound. Set to `silence` to replace PII with silence instead of a beep. */
			override_audio_redaction_method?: 'silence';
		};
		/** Controls the filetype of the audio created by redact_pii_audio. Currently supports mp3 (default) and wav. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more details. */
		redact_pii_audio_quality?: AssemblyAIRedactPiiAudioQualityInput;
		/** The list of PII Redaction policies to enable. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
		redact_pii_policies?: Array<AssemblyAIPiiPolicyInput>;
		/** The replacement logic for detected PII, can be `entity_name` or `hash`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
		redact_pii_sub?: AssemblyAISubstitutionPolicyInput | null;
		/** When set to `true`, returns the original unredacted transcript alongside the redacted one in the same response. Requires `redact_pii` to be `true`, otherwise a 400 error is returned. When enabled, the response includes the additional fields `unredacted_text`, `unredacted_words`, and… */
		redact_pii_return_unredacted?: boolean;
		/** A map of user-defined terms to redact, where each key is a redaction label and each value is a list of exact terms to match (e.g. `{ "INTERNAL_TOOL": ["Acmebot", "Acmedesk"] }`). Each matching term in the transcript is redacted using the `redact_pii_sub` substitution, on top of standard PII… */
		redact_static_entities?: Record<string, Array<string>>;
		/** Enable [Sentiment Analysis](https://www.assemblyai.com/docs/speech-understanding/sentiment-analysis), can be true or false. Requires `punctuate` to be `true`. */
		sentiment_analysis?: boolean;
		/** Enable [Speaker diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers), can be true or false. Requires `punctuate` to be `true`. */
		speaker_labels?: boolean;
		/** Specify options for [Speaker diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers#set-a-range-of-possible-speakers). Use this to set a range of possible speakers. Requires `speaker_labels` to be `true`, and cannot be used together with `speakers_expected`. When both… */
		speaker_options?: {
			/** A hard lower limit on the number of speaker labels — the model won't return fewer speakers than this. See [Set a range of possible speakers](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers#set-a-range-of-possible-speakers) for more details. */
			min_speakers_expected?: number;
			/** <Warning>Setting this parameter too high may hurt model accuracy</Warning> A hard upper limit on the number of speaker labels. If more people speak than this value, the additional speakers are merged into existing labels. Setting it higher than the true number of speakers can cause the model to… */
			max_speakers_expected?: number;
			/** When `true`, includes a `speaker_confidence` field per word and per utterance in the response. See [Speaker Diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers#configuration) for more details. */
			include_speaker_confidence?: boolean;
		};
		/** Tells the speaker label model how many speakers it should attempt to identify. Requires `speaker_labels` to be `true` and must be a positive integer; cannot be used together with `speaker_options`. See [Set number of speakers… */
		speakers_expected?: number | null;
		/** Optional. List one or more speech models. For new accounts created on or after November 17, 2026, if omitted, defaults to `["assemblyai-stt-3-7"]`. See [Model Selection](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model) for available models and routing behavior. */
		speech_models?: Array<AssemblyAISpeechModelInput>;
		/** Reject audio files that contain less than this fraction of speech. Valid values are in the range [0, 1] inclusive. See [Speech Threshold](https://www.assemblyai.com/docs/speech-threshold) for more details. */
		speech_threshold?: number | null;
		/** Enable speech understanding tasks like [Translation](https://www.assemblyai.com/docs/speech-understanding/translation), [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification), and [Custom… */
		speech_understanding?: {
			request:
				| AssemblyAITranslationRequestBodyInput
				| AssemblyAISpeakerIdentificationRequestBodyInput
				| AssemblyAICustomFormattingRequestBodyInput
				| AssemblyAISummarizationRequestBodyInput
				| AssemblyAIActionItemsRequestBodyInput;
		};
		/** Enable [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization), can be true or false. Requires both `punctuate` and `format_text` to be `true`, and cannot be enabled together with `auto_chapters`. Deprecated - use [LLM… */
		summarization?: boolean;
		/** The model to summarize the transcript. Must be set together with `summary_type`. Compatibility - `catchy` supports `gist` and `headline`; `informative` and `conversational` support `headline`, `paragraph`, `bullets`, and `bullets_verbose`. Deprecated - use [LLM… */
		summary_model?: AssemblyAISummaryModelInput;
		/** The type of summary. Must be set together with `summary_model`; see `summary_model` for the supported model and type combinations. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization… */
		summary_type?: AssemblyAISummaryTypeInput;
		/** AssemblyAI-STT-3.7 generates rich transcripts that can include inline annotations such as audio event markers and speaker cues. Set to `"all"` to remove all inline annotations, or `"speaker"` to remove only speaker cues while keeping other annotations. By default, all inline annotations are… */
		remove_audio_tags?: 'all' | 'speaker' | null;
		/** Control the amount of randomness injected into the model's response. See the [Prompting Guide](https://www.assemblyai.com/docs/pre-recorded-audio/prompting) for more details. Note: This parameter only takes effect on the AssemblyAI-STT-3.7 model. */
		temperature?: number;
		/** The header name to be sent with the transcript completed or failed [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests. Must be 1-1000 characters and contain only ASCII letters, numbers, hyphens, and underscores. Requires `webhook_auth_header_value` and… */
		webhook_auth_header_name?: string | null;
		/** The header value to send back with the transcript completed or failed [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests for added security. Must be 1-1000 characters and must not contain carriage returns or newlines. Requires… */
		webhook_auth_header_value?: string | null;
		/** The URL to which we send [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests. */
		webhook_url?: string;
		/** This parameter does not currently have any functionality attached to it. */
		custom_topics?: boolean;
		/** This parameter has been replaced with the `speech_models` parameter, learn more about the `speech_models` parameter [here](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model). */
		speech_model?: string | null;
		/** This parameter does not currently have any functionality attached to it. */
		topics?: Array<string>;
	};
	'transcripts.delete': {
		/** ID of the transcript */
		transcript_id: string;
	};
	'transcripts.get': {
		/** ID of the transcript */
		transcript_id: string;
	};
	'transcripts.getRedactedAudio': {
		/** ID of the transcript */
		transcript_id: string;
	};
	'transcripts.getSubtitles': {
		/** ID of the transcript */
		transcript_id: string;
		/** The format of the captions */
		subtitle_format: AssemblyAISubtitleFormatInput;
		/** The maximum number of characters per caption */
		chars_per_caption?: number;
	};
	'transcripts.list': {
		/** Maximum amount of transcripts to retrieve */
		limit?: number;
		/** Filter by transcript status */
		status?: AssemblyAITranscriptStatusInput;
		/** Only get transcripts created on this date */
		created_on?: string;
		/** Get transcripts that were created before this transcript ID */
		before_id?: string;
		/** Get transcripts that were created after this transcript ID */
		after_id?: string;
		/** Only get throttled transcripts, overrides the status filter */
		throttled_only?: boolean;
	};
	'transcripts.listParagraphs': {
		/** ID of the transcript */
		transcript_id: string;
	};
	'transcripts.listSentences': {
		/** ID of the transcript */
		transcript_id: string;
	};
	'transcripts.searchWords': {
		/** ID of the transcript */
		transcript_id: string;
		/** Keywords to search for */
		words: Array<string>;
	};
	'transcripts.upload': {
		/** The file to upload. */
		file: FileInput;
	};
};

export type AssemblyAIOperationOutputs = {
	'dictation.transcribeRecording': AssemblyAIDictationDictationResponse;
	'dictation.warm': {
		warm?: string | null;
	};
	'gateway.createChatCompletion': AssemblyAIGatewayResponse;
	'gateway.createDecision': AssemblyAIGatewayDecisionResponse;
	'gateway.createSavedPrompt': AssemblyAIGatewaySavedPrompt;
	'gateway.createSpeechUnderstanding':
		| AssemblyAIGatewayLLMGatewayTranslationResponse
		| AssemblyAIGatewayLLMGatewaySpeakerIdentificationResponse
		| AssemblyAIGatewayLLMGatewayCustomFormattingResponse
		| AssemblyAIGatewayLLMGatewaySummarizationResponse;
	'gateway.deleteSavedPrompt': {
		/** AssemblyAI accepted the call; it answered with no body. */
		success: true;
	};
	'gateway.getSavedPrompt': AssemblyAIGatewaySavedPrompt;
	'gateway.listAvailableModels': AssemblyAIGatewayListAvailableModelsResponse;
	'gateway.updateSavedPrompt': AssemblyAIGatewaySavedPrompt;
	'speech.generate': FileOutput;
	'speech.generateOpenAi': FileOutput;
	'speech.getWordTimings': {
		/** The response body as text. */
		text: string;
		/** The content type AssemblyAI answered with. */
		contentType: string | null;
	};
	'speech.listOpenAiModels': AssemblyAISpeechOpenAIModelList;
	'speech.listOpenRouterModels': AssemblyAISpeechOpenRouterModelList;
	'sync.transcribe': AssemblyAISyncSyncTranscriptResponse;
	'sync.warm': {
		warm?: string | null;
	};
	'tokens.create': {
		/** The temporary authentication token */
		token?: string | null;
		/** The token redemption window in seconds — the time the client has to use this token to open a WebSocket before it expires unused. This is not the session duration; see `max_session_duration_seconds` for that. */
		expires_in_seconds?: number | null;
	};
	'transcripts.create': AssemblyAITranscript;
	'transcripts.delete': AssemblyAITranscript;
	'transcripts.get': AssemblyAITranscript;
	'transcripts.getRedactedAudio': AssemblyAIRedactedAudioResponse;
	'transcripts.getSubtitles': {
		/** The response body as text. */
		text: string;
		/** The content type AssemblyAI answered with. */
		contentType: string | null;
	};
	'transcripts.list': AssemblyAITranscriptList;
	'transcripts.listParagraphs': AssemblyAIParagraphsResponse;
	'transcripts.listSentences': AssemblyAISentencesResponse;
	'transcripts.searchWords': AssemblyAIWordSearchResponse;
	'transcripts.upload': AssemblyAIUploadedFile;
};
