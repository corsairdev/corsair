// Generated from Reapi's OpenAPI spec (https://api.reapi.ai/openapi.json,
// fetched 2026-12-12); reapi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ReapiJsonValue =
	| null
	| boolean
	| number
	| string
	| ReapiJsonValue[]
	| { [key: string]: ReapiJsonValue | undefined };

export const REAPI_OPERATION_IDS = [
	'audio.generate',
	'chat.complete',
	'gemini.generateContent',
	'images.generate',
	'messages.create',
	'tasks.get',
	'text.detect',
	'text.generateEssay',
	'text.humanize',
	'text.moderate',
	'videos.generate',
] as const;

export type ReapiOperationId = (typeof REAPI_OPERATION_IDS)[number];

export type ReapiOperationInputs = {
	'audio.generate': {
		request: {
			model:
				| 'ai-essay-writer'
				| 'ai-text-detector'
				| 'asr-1.0'
				| 'audio-multistem'
				| 'audio-music-extractor'
				| 'audio-stem-separator'
				| 'audio-voice-change'
				| 'audio-voice-clean'
				| 'doubao-seedance-2.0'
				| 'doubao-seedance-2.0-eco'
				| 'doubao-seedance-2.0-eco-mini'
				| 'doubao-seedance-2.0-face'
				| 'doubao-seedance-2.0-fast'
				| 'doubao-seedance-2.0-fast-face'
				| 'doubao-seedance-2.0-fast-official'
				| 'doubao-seedance-2.0-official'
				| 'doubao-seedance-2.5-eco'
				| 'doubao-seedance-2.5-face'
				| 'doubao-seedream-5-0-flash'
				| 'doubao-seedream-5-0-lite'
				| 'doubao-seedream-5-0-pro'
				| 'doubao-seedream-5-5'
				| 'enhance-video-1.0'
				| 'face-swap'
				| 'flux-2'
				| 'flux-2-flex'
				| 'flux-2-flex-std'
				| 'flux-2-max'
				| 'flux-2-pro'
				| 'flux-3-image'
				| 'flux-3-video'
				| 'flux-kontext-max'
				| 'flux-kontext-pro'
				| 'gemini-2.5-flash-image-preview'
				| 'gemini-2.5-flash-image-preview-official'
				| 'gemini-3-pro-image-preview'
				| 'gemini-3-pro-image-preview-official'
				| 'gemini-3.1-flash-image-preview'
				| 'gemini-3.1-flash-image-preview-official'
				| 'gemini-omni'
				| 'gemini-omni-1-1'
				| 'gemini-omni-1-2'
				| 'gpt-image-2'
				| 'gpt-image-2-adobe'
				| 'gpt-image-2-beta'
				| 'gpt-image-2-official'
				| 'gpt-image-2.5-flare'
				| 'gpt-image-2.5-flare-adobe'
				| 'gpt-image-2.5-flare-official'
				| 'gpt-image-2.5-sunburst'
				| 'gpt-image-2.5-sunburst-adobe'
				| 'gpt-image-2.5-sunburst-official'
				| 'gpt-image-2.6-flare'
				| 'gpt-image-2.6-flare-adobe'
				| 'gpt-image-2.6-flare-official'
				| 'gpt-image-2.6-sunburst'
				| 'gpt-image-2.6-sunburst-adobe'
				| 'gpt-image-2.6-sunburst-official'
				| 'grok-imagine'
				| 'grok-imagine-1.0-video'
				| 'grok-imagine-image-2-0'
				| 'grok-imagine-image-2.0-official'
				| 'grok-imagine-video-1.5-beta'
				| 'grok-imagine-video-1.5-official'
				| 'happyhorse-1-1'
				| 'happyhorse-1.0'
				| 'happyhorse-1.0-official'
				| 'happywan'
				| 'happywan-prime'
				| 'head-swap'
				| 'humanize'
				| 'imagen-4-0'
				| 'kling-3-0'
				| 'kling-3-0-turbo'
				| 'kling-4-0'
				| 'kling-4-0-flash'
				| 'kling-image-4-0'
				| 'kling-image-4-0-long-image'
				| 'kling-v2-6-motion-control'
				| 'kling-v3-motion-control'
				| 'magi-2-image-to-video'
				| 'magi-2-reference-to-video'
				| 'magi-2-text-to-video'
				| 'mai-image-2.6'
				| 'mai-image-2.7'
				| 'mai-image-2.7-flash'
				| 'midjourney'
				| 'midjourney-video'
				| 'minimax-h3'
				| 'minimax-h3-image'
				| 'minimax-h3-image-highspeed'
				| 'minimax-h3-lite'
				| 'minimax-h3-max'
				| 'mj-v7'
				| 'mj-v7-edit'
				| 'mj-v7-enhance'
				| 'mj-v7-inpaint'
				| 'mj-v7-outpaint'
				| 'mj-v7-pan'
				| 'mj-v7-remix'
				| 'mj-v7-remove-bg'
				| 'mj-v7-retexture'
				| 'mj-v7-upload-paint'
				| 'mj-v7-upscale'
				| 'mj-v7-variation'
				| 'mureka-v9-song'
				| 'muse-image'
				| 'muse-video'
				| 'music-video-1-0'
				| 'nano-banana-2-lite'
				| 'nano-banana-2.1'
				| 'nano-banana-2.1-official'
				| 'nano-banana-3'
				| 'nano-banana-3-official'
				| 'omni-moderation-latest'
				| 'pixverse-v6'
				| 'pixverse-v6-max'
				| 'qwen-image-2'
				| 'qwen-image-2.1'
				| 'qwen-image-3.0'
				| 'qwen-image-3.0-pro'
				| 'reapi-video-1'
				| 'seed-audio-1-5-audio-separation'
				| 'seed-audio-1-5-text-to-audio'
				| 'seed-audio-1-5-video-dubbing'
				| 'seed-audio-1-5-video-to-audio'
				| 'seedance-2-5-flash'
				| 'seedance-2.0-beta'
				| 'seedance-2.0-fast-beta'
				| 'seedance-2.0-fast-pr'
				| 'seedance-2.0-mini'
				| 'seedance-2.0-mini-pr'
				| 'seedance-2.0-pr'
				| 'seedance-2.5-flash-pr'
				| 'seedance-2.5-pr'
				| 'speech-2.8-hd'
				| 'speech-2.8-turbo'
				| 'suno-add-instrumental'
				| 'suno-add-vocals'
				| 'suno-cover-image'
				| 'suno-extend'
				| 'suno-lyrics'
				| 'suno-mashup'
				| 'suno-midi'
				| 'suno-music'
				| 'suno-music-video'
				| 'suno-replace-section'
				| 'suno-sounds'
				| 'suno-speech'
				| 'suno-upload-cover'
				| 'suno-upload-extend'
				| 'suno-vocal-separation'
				| 'suno-voice-generate'
				| 'suno-voice-regenerate'
				| 'suno-voice-validate'
				| 'suno-wav'
				| 'topaz-video-upscaler'
				| 'veo3.1-fast'
				| 'veo3.1-fast-official'
				| 'veo3.1-lite'
				| 'veo3.1-quality'
				| 'veo3.1-quality-official'
				| 'viduq3-pro'
				| 'viduq3-turbo'
				| 'viduq4-preview'
				| 'wan2.7-image'
				| 'wan2.7-image-pro'
				| 'wan2.7-video'
				| 'wan2.7-video-official'
				| 'wan3.0-video'
				| 'wan3.0-video-prime'
				| 'z-image'
				| 'z-image-pro';
			prompt?: string;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
	'chat.complete': {
		/** Anthropic protocol version; reAPI supplies this default when omitted for native Claude. */
		anthropicVersion?: string;
		/** Optional beta feature flags. A flag does not guarantee that the selected model route supports the feature. */
		anthropicBeta?: string;
		request: {
			/** Use the base model ID for its configured default, or model:GROUP_ID to select an available group with the same reAPI key. Discover current IDs and prices at GET /api/v1/models/{baseModel}/groups. No custom group header is required. Group access is checked on every request; explicit selection… */
			model:
				| 'gpt-6.3-astra'
				| 'ergo'
				| 'glm-5.4'
				| 'glm-5.3'
				| 'glm-5.2'
				| 'MiniMax-M4'
				| 'gemini-4-neon'
				| 'gemini-4-hydrogen'
				| 'gemini-4-carbon'
				| 'kimi-k3.1-pro'
				| 'gemini-4-argon'
				| 'gemini-3.6-flash'
				| 'gpt-5.5'
				| 'gpt-5.6-luna'
				| 'gpt-5.6-sol'
				| 'gpt-5.6-terra'
				| 'gpt-6-astra'
				| 'gpt-6-sol'
				| 'gpt-6-luna'
				| 'gpt-6.1-terra'
				| 'gpt-6.1-sol'
				| 'gpt-6.2-astra'
				| 'gpt-6.2-sol'
				| 'claude-haiku-5-5'
				| 'claude-sonnet-5-5'
				| 'claude-opus-5-5'
				| 'claude-fable-5-2'
				| 'claude-fable-5-1'
				| 'claude-fable-5'
				| 'claude-opus-5'
				| 'claude-opus-4-7'
				| 'claude-opus-4-8'
				| 'kimi-k3'
				| 'deepseek-v4-flash'
				| 'deepseek-v4-pro'
				| 'deepseek-v4.1-flash'
				| string;
			messages: Array<{
				role: string;
				content?: (string | Array<Record<string, ReapiJsonValue>>) | null;
				tool_calls?: Array<Record<string, ReapiJsonValue>>;
				tool_call_id?: string;
				/** Amazon Ergo, Kimi K3.1 Pro, MiniMax-M4, GLM-5.2, GLM-5.3, and GLM-5.4: preserve the complete returned assistant message, including reasoning_content and tool_calls, across multi-turn tool-calling conversations. */
				reasoning_content?: string;
				/** Kimi K3.1 Pro: mark the final assistant message as a prefix to continue. */
				partial?: boolean;
				/** Kimi dynamic system-message tools are forwarded; current channel acceptance is documented per model. */
				tools?: Array<Record<string, ReapiJsonValue>>;
				/** For the native Claude models, preserve full assistant content returned by reAPI, including thinking signatures and tool blocks. */
				anthropic_content?: Array<Record<string, ReapiJsonValue>>;
				[field: string]: ReapiJsonValue | undefined;
			}>;
			stream?: false;
			/** Optional model-specific output cap. Zero is forwarded for native Claude cache warmup. Kimi K3.1 Pro preserves both supplied cap fields for upstream precedence; other models use the smaller value. See the model documentation for observed cap behavior. */
			max_tokens?: number;
			max_completion_tokens?: number;
			/** Model-specific effort. MiniMax-M4 accepts low, medium, high, xhigh, or max (defaults to max; none is rejected). GLM-5.2 accepts none, minimal, low, medium, high, xhigh, or max (none/minimal skip thinking). GLM-5.3 and GLM-5.4 document low, high, or max (default max; GLM-5.4 rejects other values… */
			reasoning_effort?: string;
			/** MiniMax-M4 output-format flag: true separates thinking into reasoning_content; false is not supported on MiniMax-M4. */
			reasoning_split?: boolean;
			/** GLM-5.2, GLM-5.3, and GLM-5.4 sampling switch (defaults to true). Set false for greedy decoding where temperature and top_p do not apply. */
			do_sample?: boolean;
			/** GLM-5.2, GLM-5.3, and GLM-5.4 streamed function-call arguments switch (defaults to false). Enable alongside stream: true for real-time tool argument deltas. */
			tool_stream?: boolean;
			/** GLM-5.2, GLM-5.3, and GLM-5.4 optional caller-supplied unique request identifier (6–64 characters). */
			request_id?: string;
			/** GLM-5.2, GLM-5.3, and GLM-5.4 optional end-user identifier (6–128 characters). */
			user_id?: string;
			tools?: Array<Record<string, ReapiJsonValue>>;
			tool_choice?: string | Record<string, ReapiJsonValue>;
			parallel_tool_calls?: boolean;
			/** Native Claude maps json_schema to output_config.format without rewriting the schema. Its legacy json_object option remains accepted but does not enforce a JSON schema. */
			response_format?: Record<string, ReapiJsonValue>;
			stop?: (string | Array<string>) | null;
			temperature?: number;
			top_p?: number;
			n?: number;
			logprobs?: boolean;
			/** Kimi K3.1 Pro: 0–20, with logprobs=true. Current channel responses may omit probabilities despite accepting the request. */
			top_logprobs?: number;
			prediction?: Record<string, ReapiJsonValue>;
			prompt_cache_key?: string | null;
			/** Kimi K3.1 Pro: optional mode (implicit) and ttl (5m or 1h), defaulting to implicit/5m. Acceptance does not establish retention. */
			prompt_cache_options?: Record<string, ReapiJsonValue>;
			safety_identifier?: string;
			system?: string | Array<Record<string, ReapiJsonValue>>;
			/** Native effort and structured output. output_config.format.schema is preserved unchanged. Supported effort values depend on the model; see its API documentation. */
			output_config?: Record<string, ReapiJsonValue>;
			/** Official thinking options. Thinking modes depend on the model. Haiku 5.5 supports disabled thinking; Sonnet 5.5 supports between_tools at low, medium or high effort. Beta options pass through. */
			thinking?: Record<string, ReapiJsonValue>;
			stop_sequences?: Array<string>;
			cache_control?: Record<string, ReapiJsonValue> | null;
			top_k?: number;
			metadata?: Record<string, ReapiJsonValue>;
			container?: (string | Record<string, ReapiJsonValue>) | null;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			diagnostics?: Record<string, ReapiJsonValue> | null;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			service_tier?: string;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			inference_geo?: string | null;
			context_management?: Record<string, ReapiJsonValue> | null;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			speed?: string | null;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			fallbacks?: (string | Array<Record<string, ReapiJsonValue>>) | null;
			compaction?: Record<string, ReapiJsonValue> | null;
			output_format?: Record<string, ReapiJsonValue> | null;
			thread?: Record<string, ReapiJsonValue> | null;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
	'gemini.generateContent': {
		/** Use the base model ID for its configured default, or model:GROUP_ID to select an available group with the same reAPI key. Discover current IDs and prices at GET /api/v1/models/{baseModel}/groups. No custom group header is required. Group access is checked on every request; explicit selection… */
		model:
			| 'gemini-4-argon'
			| 'gemini-4-carbon'
			| 'gemini-4-hydrogen'
			| 'gemini-4-neon'
			| string;
		request: {
			/** Conversation contents with user/model roles and native parts. Preserve complete model parts, thought signatures and function calls across turns. Media inputs require public HTTP(S) fileData.fileUri URLs. */
			contents: Array<Record<string, ReapiJsonValue>>;
			/** Native tool declarations and supported built-in tools. Your application executes client functions and supplies functionResponse parts. */
			tools?: Array<Record<string, ReapiJsonValue>>;
			/** Native tool configuration, forwarded without rewriting. */
			toolConfig?: Record<string, ReapiJsonValue>;
			/** Per-category safety settings; omitted categories retain model defaults. */
			safetySettings?: Array<Record<string, ReapiJsonValue>>;
			/** Opaque token from a previous candidate. Continue with the original contents unchanged. reAPI never starts another request automatically. */
			continuationToken?: string;
			/** String-valued request labels, forwarded unchanged. */
			labels?: Record<string, ReapiJsonValue>;
			/** Top-level system instructions as a native Content object. */
			systemInstruction?: Record<string, ReapiJsonValue>;
			/** Native generation options, including maxOutputTokens, thinkingConfig, stopSequences and output schemas. Unknown nested fields pass through unchanged. */
			generationConfig?: {
				/** Thinking plus output budget. JSON hop default: 65,536 for Hydrogen and Neon, 32,768 for Carbon/Argon. SSE hop default: 65,536. Larger total budgets can require explicit continuation within the shared context. */
				maxOutputTokens?: number;
				/** Hydrogen and Neon: low, medium, high (default), xhigh. Carbon/Argon: low, medium (default), high. Thinking cannot be disabled; includeThoughts requests available summaries. Native fields pass through. */
				thinkingConfig?: Record<string, ReapiJsonValue>;
				/** Up to five stop sequences in the Google reference; matched text is excluded from output. */
				stopSequences?: Array<string>;
				/** Requested text MIME type; text/plain is the default. Use application/json with a JSON output schema. */
				responseMimeType?: string;
				/** JSON Schema output constraint. The schema is forwarded unchanged; supported keywords are determined by Google. */
				responseJsonSchema?: ReapiJsonValue;
				/** Legacy schema format; deprecated in the current Google reference. Do not combine it with responseJsonSchema. */
				responseSchema?: Record<string, ReapiJsonValue>;
				/** Deprecated compatibility field in the Google reference; use the documented public output format fields. */
				_responseJsonSchema?: ReapiJsonValue;
				/** Per-modality response format configuration from the current Google reference; model support varies. */
				responseFormat?: Record<string, ReapiJsonValue>;
				/** Requested output modalities. Argon produces text; an omitted or empty list requests text. */
				responseModalities?: Array<string>;
				/** Number of response candidates; Google reference default is 1. Model-specific behavior is determined upstream. */
				candidateCount?: number;
				/** The current Google reference says this setting is ignored on Gemini 3.6 Flash and newer models. Passed through unchanged. */
				temperature?: number;
				/** The current Google reference says this setting is ignored on Gemini 3.6 Flash and newer models. Passed through unchanged. */
				topP?: number;
				/** The current Google reference says this setting is ignored on Gemini 3.6 Flash and newer models. Passed through unchanged. */
				topK?: number;
				/** Optional decoding seed; omission leaves seed selection to the model service. */
				seed?: number;
				/** Native presence penalty; availability and behavior are model-dependent. */
				presencePenalty?: number;
				/** Native frequency penalty; availability and behavior are model-dependent. */
				frequencyPenalty?: number;
				/** Requests candidate log probabilities when supported. */
				responseLogprobs?: boolean;
				/** Number of log-probability alternatives; Google reference range 0–20, with responseLogprobs enabled. */
				logprobs?: number;
				/** MEDIA_RESOLUTION_UNSPECIFIED, MEDIA_RESOLUTION_LOW, MEDIA_RESOLUTION_MEDIUM or MEDIA_RESOLUTION_HIGH. Support depends on input type and model. */
				mediaResolution?: string;
				/** Generic Google API option; availability is model-dependent. */
				enableEnhancedCivicAnswers?: boolean;
				/** Generic speech output configuration. Argon is a text-output model; this is not a claim of audio generation support. */
				speechConfig?: Record<string, ReapiJsonValue>;
				/** Generic image output configuration. Argon is a text-output model; this is not a claim of image generation support. */
				imageConfig?: Record<string, ReapiJsonValue>;
				/** Generic Google API option; availability is model-dependent. */
				enableAffectiveDialog?: boolean;
				/** Generic Google API translation configuration; availability is model-dependent. */
				translationConfig?: Record<string, ReapiJsonValue>;
				/** Generic Google API speech recognition configuration; availability is model-dependent. */
				audioTranscriptionConfig?: Record<string, ReapiJsonValue>;
				[field: string]: ReapiJsonValue | undefined;
			};
			/** Explicit cached-content resource. Google documents explicit caching as unsupported on Gemini 4 Argon; the field is still forwarded for the model to handle. */
			cachedContent?: string;
			/** Google service tier: unspecified (standard by default), standard, flex or priority. Availability is determined by the model service. */
			serviceTier?: string;
			/** Optional request logging control in the Google API. No default is imposed by reAPI. */
			store?: boolean;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
	'images.generate': {
		request: {
			model:
				| 'ai-essay-writer'
				| 'ai-text-detector'
				| 'asr-1.0'
				| 'audio-multistem'
				| 'audio-music-extractor'
				| 'audio-stem-separator'
				| 'audio-voice-change'
				| 'audio-voice-clean'
				| 'doubao-seedance-2.0'
				| 'doubao-seedance-2.0-eco'
				| 'doubao-seedance-2.0-eco-mini'
				| 'doubao-seedance-2.0-face'
				| 'doubao-seedance-2.0-fast'
				| 'doubao-seedance-2.0-fast-face'
				| 'doubao-seedance-2.0-fast-official'
				| 'doubao-seedance-2.0-official'
				| 'doubao-seedance-2.5-eco'
				| 'doubao-seedance-2.5-face'
				| 'doubao-seedream-5-0-flash'
				| 'doubao-seedream-5-0-lite'
				| 'doubao-seedream-5-0-pro'
				| 'doubao-seedream-5-5'
				| 'enhance-video-1.0'
				| 'face-swap'
				| 'flux-2'
				| 'flux-2-flex'
				| 'flux-2-flex-std'
				| 'flux-2-max'
				| 'flux-2-pro'
				| 'flux-3-image'
				| 'flux-3-video'
				| 'flux-kontext-max'
				| 'flux-kontext-pro'
				| 'gemini-2.5-flash-image-preview'
				| 'gemini-2.5-flash-image-preview-official'
				| 'gemini-3-pro-image-preview'
				| 'gemini-3-pro-image-preview-official'
				| 'gemini-3.1-flash-image-preview'
				| 'gemini-3.1-flash-image-preview-official'
				| 'gemini-omni'
				| 'gemini-omni-1-1'
				| 'gemini-omni-1-2'
				| 'gpt-image-2'
				| 'gpt-image-2-adobe'
				| 'gpt-image-2-beta'
				| 'gpt-image-2-official'
				| 'gpt-image-2.5-flare'
				| 'gpt-image-2.5-flare-adobe'
				| 'gpt-image-2.5-flare-official'
				| 'gpt-image-2.5-sunburst'
				| 'gpt-image-2.5-sunburst-adobe'
				| 'gpt-image-2.5-sunburst-official'
				| 'gpt-image-2.6-flare'
				| 'gpt-image-2.6-flare-adobe'
				| 'gpt-image-2.6-flare-official'
				| 'gpt-image-2.6-sunburst'
				| 'gpt-image-2.6-sunburst-adobe'
				| 'gpt-image-2.6-sunburst-official'
				| 'grok-imagine'
				| 'grok-imagine-1.0-video'
				| 'grok-imagine-image-2-0'
				| 'grok-imagine-image-2.0-official'
				| 'grok-imagine-video-1.5-beta'
				| 'grok-imagine-video-1.5-official'
				| 'happyhorse-1-1'
				| 'happyhorse-1.0'
				| 'happyhorse-1.0-official'
				| 'happywan'
				| 'happywan-prime'
				| 'head-swap'
				| 'humanize'
				| 'imagen-4-0'
				| 'kling-3-0'
				| 'kling-3-0-turbo'
				| 'kling-4-0'
				| 'kling-4-0-flash'
				| 'kling-image-4-0'
				| 'kling-image-4-0-long-image'
				| 'kling-v2-6-motion-control'
				| 'kling-v3-motion-control'
				| 'magi-2-image-to-video'
				| 'magi-2-reference-to-video'
				| 'magi-2-text-to-video'
				| 'mai-image-2.6'
				| 'mai-image-2.7'
				| 'mai-image-2.7-flash'
				| 'midjourney'
				| 'midjourney-video'
				| 'minimax-h3'
				| 'minimax-h3-image'
				| 'minimax-h3-image-highspeed'
				| 'minimax-h3-lite'
				| 'minimax-h3-max'
				| 'mj-v7'
				| 'mj-v7-edit'
				| 'mj-v7-enhance'
				| 'mj-v7-inpaint'
				| 'mj-v7-outpaint'
				| 'mj-v7-pan'
				| 'mj-v7-remix'
				| 'mj-v7-remove-bg'
				| 'mj-v7-retexture'
				| 'mj-v7-upload-paint'
				| 'mj-v7-upscale'
				| 'mj-v7-variation'
				| 'mureka-v9-song'
				| 'muse-image'
				| 'muse-video'
				| 'music-video-1-0'
				| 'nano-banana-2-lite'
				| 'nano-banana-2.1'
				| 'nano-banana-2.1-official'
				| 'nano-banana-3'
				| 'nano-banana-3-official'
				| 'omni-moderation-latest'
				| 'pixverse-v6'
				| 'pixverse-v6-max'
				| 'qwen-image-2'
				| 'qwen-image-2.1'
				| 'qwen-image-3.0'
				| 'qwen-image-3.0-pro'
				| 'reapi-video-1'
				| 'seed-audio-1-5-audio-separation'
				| 'seed-audio-1-5-text-to-audio'
				| 'seed-audio-1-5-video-dubbing'
				| 'seed-audio-1-5-video-to-audio'
				| 'seedance-2-5-flash'
				| 'seedance-2.0-beta'
				| 'seedance-2.0-fast-beta'
				| 'seedance-2.0-fast-pr'
				| 'seedance-2.0-mini'
				| 'seedance-2.0-mini-pr'
				| 'seedance-2.0-pr'
				| 'seedance-2.5-flash-pr'
				| 'seedance-2.5-pr'
				| 'speech-2.8-hd'
				| 'speech-2.8-turbo'
				| 'suno-add-instrumental'
				| 'suno-add-vocals'
				| 'suno-cover-image'
				| 'suno-extend'
				| 'suno-lyrics'
				| 'suno-mashup'
				| 'suno-midi'
				| 'suno-music'
				| 'suno-music-video'
				| 'suno-replace-section'
				| 'suno-sounds'
				| 'suno-speech'
				| 'suno-upload-cover'
				| 'suno-upload-extend'
				| 'suno-vocal-separation'
				| 'suno-voice-generate'
				| 'suno-voice-regenerate'
				| 'suno-voice-validate'
				| 'suno-wav'
				| 'topaz-video-upscaler'
				| 'veo3.1-fast'
				| 'veo3.1-fast-official'
				| 'veo3.1-lite'
				| 'veo3.1-quality'
				| 'veo3.1-quality-official'
				| 'viduq3-pro'
				| 'viduq3-turbo'
				| 'viduq4-preview'
				| 'wan2.7-image'
				| 'wan2.7-image-pro'
				| 'wan2.7-video'
				| 'wan2.7-video-official'
				| 'wan3.0-video'
				| 'wan3.0-video-prime'
				| 'z-image'
				| 'z-image-pro';
			prompt?: string;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
	'messages.create': {
		/** Anthropic protocol version; reAPI supplies this default when omitted for native Claude. */
		anthropicVersion?: string;
		/** Optional beta feature flags. A flag does not guarantee that the selected model route supports the feature. */
		anthropicBeta?: string;
		request: {
			/** Use the base model ID for its configured default, or model:GROUP_ID to select an available group with the same reAPI key. Discover current IDs and prices at GET /api/v1/models/{baseModel}/groups. No custom group header is required. Group access is checked on every request; explicit selection… */
			model:
				| 'claude-haiku-5-5'
				| 'claude-sonnet-5-5'
				| 'claude-opus-4-7'
				| 'claude-opus-5'
				| 'claude-opus-5-5'
				| 'claude-fable-5'
				| 'claude-fable-5-1'
				| 'claude-fable-5-2'
				| 'gpt-6.3-astra'
				| 'ergo'
				| 'glm-5.4'
				| 'glm-5.3'
				| 'glm-5.2'
				| 'MiniMax-M4'
				| string;
			/** Native content blocks, including tool results and signed thinking. Preserve full assistant content across turns. Media inputs require public HTTP(S) URLs; base64 and data URIs are not accepted. */
			messages: Array<{
				role: 'user' | 'assistant';
				content: string | Array<Record<string, ReapiJsonValue>>;
				[field: string]: ReapiJsonValue | undefined;
			}>;
			/** Required output ceiling, including thinking tokens. Zero is forwarded for cache warmup; availability and behavior are determined upstream. */
			max_tokens: number;
			system?: string | Array<Record<string, ReapiJsonValue>>;
			stream?: false;
			/** Native effort and structured output. output_config.format.schema is preserved unchanged. Supported effort values depend on the model; see its API documentation. */
			output_config?: Record<string, ReapiJsonValue>;
			/** Official thinking options. Thinking modes depend on the model. Haiku 5.5 supports disabled thinking; Sonnet 5.5 supports between_tools at low, medium or high effort. Beta options pass through. */
			thinking?: Record<string, ReapiJsonValue>;
			tools?: Array<Record<string, ReapiJsonValue>>;
			tool_choice?: Record<string, ReapiJsonValue>;
			stop_sequences?: Array<string>;
			cache_control?: Record<string, ReapiJsonValue> | null;
			temperature?: number;
			top_p?: number;
			top_k?: number;
			metadata?: Record<string, ReapiJsonValue>;
			container?: (string | Record<string, ReapiJsonValue>) | null;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			diagnostics?: Record<string, ReapiJsonValue> | null;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			service_tier?: string;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			inference_geo?: string | null;
			context_management?: Record<string, ReapiJsonValue> | null;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			speed?: string | null;
			/** Forwarded unchanged. Availability and parameter behavior are determined upstream; acceptance alone does not verify an effect. */
			fallbacks?: (string | Array<Record<string, ReapiJsonValue>>) | null;
			compaction?: Record<string, ReapiJsonValue> | null;
			output_format?: Record<string, ReapiJsonValue> | null;
			thread?: Record<string, ReapiJsonValue> | null;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
	'tasks.get': {
		id: string;
		/** Opt-in extras, comma-separated. billing = GPT Image settlement evidence; webhook = the webhook delivery record. Omit it for the legacy response shape. */
		include?: Array<'billing' | 'webhook'>;
	};
	'text.detect': {
		request: {
			model:
				| 'ai-essay-writer'
				| 'ai-text-detector'
				| 'asr-1.0'
				| 'audio-multistem'
				| 'audio-music-extractor'
				| 'audio-stem-separator'
				| 'audio-voice-change'
				| 'audio-voice-clean'
				| 'doubao-seedance-2.0'
				| 'doubao-seedance-2.0-eco'
				| 'doubao-seedance-2.0-eco-mini'
				| 'doubao-seedance-2.0-face'
				| 'doubao-seedance-2.0-fast'
				| 'doubao-seedance-2.0-fast-face'
				| 'doubao-seedance-2.0-fast-official'
				| 'doubao-seedance-2.0-official'
				| 'doubao-seedance-2.5-eco'
				| 'doubao-seedance-2.5-face'
				| 'doubao-seedream-5-0-flash'
				| 'doubao-seedream-5-0-lite'
				| 'doubao-seedream-5-0-pro'
				| 'doubao-seedream-5-5'
				| 'enhance-video-1.0'
				| 'face-swap'
				| 'flux-2'
				| 'flux-2-flex'
				| 'flux-2-flex-std'
				| 'flux-2-max'
				| 'flux-2-pro'
				| 'flux-3-image'
				| 'flux-3-video'
				| 'flux-kontext-max'
				| 'flux-kontext-pro'
				| 'gemini-2.5-flash-image-preview'
				| 'gemini-2.5-flash-image-preview-official'
				| 'gemini-3-pro-image-preview'
				| 'gemini-3-pro-image-preview-official'
				| 'gemini-3.1-flash-image-preview'
				| 'gemini-3.1-flash-image-preview-official'
				| 'gemini-omni'
				| 'gemini-omni-1-1'
				| 'gemini-omni-1-2'
				| 'gpt-image-2'
				| 'gpt-image-2-adobe'
				| 'gpt-image-2-beta'
				| 'gpt-image-2-official'
				| 'gpt-image-2.5-flare'
				| 'gpt-image-2.5-flare-adobe'
				| 'gpt-image-2.5-flare-official'
				| 'gpt-image-2.5-sunburst'
				| 'gpt-image-2.5-sunburst-adobe'
				| 'gpt-image-2.5-sunburst-official'
				| 'gpt-image-2.6-flare'
				| 'gpt-image-2.6-flare-adobe'
				| 'gpt-image-2.6-flare-official'
				| 'gpt-image-2.6-sunburst'
				| 'gpt-image-2.6-sunburst-adobe'
				| 'gpt-image-2.6-sunburst-official'
				| 'grok-imagine'
				| 'grok-imagine-1.0-video'
				| 'grok-imagine-image-2-0'
				| 'grok-imagine-image-2.0-official'
				| 'grok-imagine-video-1.5-beta'
				| 'grok-imagine-video-1.5-official'
				| 'happyhorse-1-1'
				| 'happyhorse-1.0'
				| 'happyhorse-1.0-official'
				| 'happywan'
				| 'happywan-prime'
				| 'head-swap'
				| 'humanize'
				| 'imagen-4-0'
				| 'kling-3-0'
				| 'kling-3-0-turbo'
				| 'kling-4-0'
				| 'kling-4-0-flash'
				| 'kling-image-4-0'
				| 'kling-image-4-0-long-image'
				| 'kling-v2-6-motion-control'
				| 'kling-v3-motion-control'
				| 'magi-2-image-to-video'
				| 'magi-2-reference-to-video'
				| 'magi-2-text-to-video'
				| 'mai-image-2.6'
				| 'mai-image-2.7'
				| 'mai-image-2.7-flash'
				| 'midjourney'
				| 'midjourney-video'
				| 'minimax-h3'
				| 'minimax-h3-image'
				| 'minimax-h3-image-highspeed'
				| 'minimax-h3-lite'
				| 'minimax-h3-max'
				| 'mj-v7'
				| 'mj-v7-edit'
				| 'mj-v7-enhance'
				| 'mj-v7-inpaint'
				| 'mj-v7-outpaint'
				| 'mj-v7-pan'
				| 'mj-v7-remix'
				| 'mj-v7-remove-bg'
				| 'mj-v7-retexture'
				| 'mj-v7-upload-paint'
				| 'mj-v7-upscale'
				| 'mj-v7-variation'
				| 'mureka-v9-song'
				| 'muse-image'
				| 'muse-video'
				| 'music-video-1-0'
				| 'nano-banana-2-lite'
				| 'nano-banana-2.1'
				| 'nano-banana-2.1-official'
				| 'nano-banana-3'
				| 'nano-banana-3-official'
				| 'omni-moderation-latest'
				| 'pixverse-v6'
				| 'pixverse-v6-max'
				| 'qwen-image-2'
				| 'qwen-image-2.1'
				| 'qwen-image-3.0'
				| 'qwen-image-3.0-pro'
				| 'reapi-video-1'
				| 'seed-audio-1-5-audio-separation'
				| 'seed-audio-1-5-text-to-audio'
				| 'seed-audio-1-5-video-dubbing'
				| 'seed-audio-1-5-video-to-audio'
				| 'seedance-2-5-flash'
				| 'seedance-2.0-beta'
				| 'seedance-2.0-fast-beta'
				| 'seedance-2.0-fast-pr'
				| 'seedance-2.0-mini'
				| 'seedance-2.0-mini-pr'
				| 'seedance-2.0-pr'
				| 'seedance-2.5-flash-pr'
				| 'seedance-2.5-pr'
				| 'speech-2.8-hd'
				| 'speech-2.8-turbo'
				| 'suno-add-instrumental'
				| 'suno-add-vocals'
				| 'suno-cover-image'
				| 'suno-extend'
				| 'suno-lyrics'
				| 'suno-mashup'
				| 'suno-midi'
				| 'suno-music'
				| 'suno-music-video'
				| 'suno-replace-section'
				| 'suno-sounds'
				| 'suno-speech'
				| 'suno-upload-cover'
				| 'suno-upload-extend'
				| 'suno-vocal-separation'
				| 'suno-voice-generate'
				| 'suno-voice-regenerate'
				| 'suno-voice-validate'
				| 'suno-wav'
				| 'topaz-video-upscaler'
				| 'veo3.1-fast'
				| 'veo3.1-fast-official'
				| 'veo3.1-lite'
				| 'veo3.1-quality'
				| 'veo3.1-quality-official'
				| 'viduq3-pro'
				| 'viduq3-turbo'
				| 'viduq4-preview'
				| 'wan2.7-image'
				| 'wan2.7-image-pro'
				| 'wan2.7-video'
				| 'wan2.7-video-official'
				| 'wan3.0-video'
				| 'wan3.0-video-prime'
				| 'z-image'
				| 'z-image-pro';
			prompt?: string;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
	'text.generateEssay': {
		request: {
			model:
				| 'ai-essay-writer'
				| 'ai-text-detector'
				| 'asr-1.0'
				| 'audio-multistem'
				| 'audio-music-extractor'
				| 'audio-stem-separator'
				| 'audio-voice-change'
				| 'audio-voice-clean'
				| 'doubao-seedance-2.0'
				| 'doubao-seedance-2.0-eco'
				| 'doubao-seedance-2.0-eco-mini'
				| 'doubao-seedance-2.0-face'
				| 'doubao-seedance-2.0-fast'
				| 'doubao-seedance-2.0-fast-face'
				| 'doubao-seedance-2.0-fast-official'
				| 'doubao-seedance-2.0-official'
				| 'doubao-seedance-2.5-eco'
				| 'doubao-seedance-2.5-face'
				| 'doubao-seedream-5-0-flash'
				| 'doubao-seedream-5-0-lite'
				| 'doubao-seedream-5-0-pro'
				| 'doubao-seedream-5-5'
				| 'enhance-video-1.0'
				| 'face-swap'
				| 'flux-2'
				| 'flux-2-flex'
				| 'flux-2-flex-std'
				| 'flux-2-max'
				| 'flux-2-pro'
				| 'flux-3-image'
				| 'flux-3-video'
				| 'flux-kontext-max'
				| 'flux-kontext-pro'
				| 'gemini-2.5-flash-image-preview'
				| 'gemini-2.5-flash-image-preview-official'
				| 'gemini-3-pro-image-preview'
				| 'gemini-3-pro-image-preview-official'
				| 'gemini-3.1-flash-image-preview'
				| 'gemini-3.1-flash-image-preview-official'
				| 'gemini-omni'
				| 'gemini-omni-1-1'
				| 'gemini-omni-1-2'
				| 'gpt-image-2'
				| 'gpt-image-2-adobe'
				| 'gpt-image-2-beta'
				| 'gpt-image-2-official'
				| 'gpt-image-2.5-flare'
				| 'gpt-image-2.5-flare-adobe'
				| 'gpt-image-2.5-flare-official'
				| 'gpt-image-2.5-sunburst'
				| 'gpt-image-2.5-sunburst-adobe'
				| 'gpt-image-2.5-sunburst-official'
				| 'gpt-image-2.6-flare'
				| 'gpt-image-2.6-flare-adobe'
				| 'gpt-image-2.6-flare-official'
				| 'gpt-image-2.6-sunburst'
				| 'gpt-image-2.6-sunburst-adobe'
				| 'gpt-image-2.6-sunburst-official'
				| 'grok-imagine'
				| 'grok-imagine-1.0-video'
				| 'grok-imagine-image-2-0'
				| 'grok-imagine-image-2.0-official'
				| 'grok-imagine-video-1.5-beta'
				| 'grok-imagine-video-1.5-official'
				| 'happyhorse-1-1'
				| 'happyhorse-1.0'
				| 'happyhorse-1.0-official'
				| 'happywan'
				| 'happywan-prime'
				| 'head-swap'
				| 'humanize'
				| 'imagen-4-0'
				| 'kling-3-0'
				| 'kling-3-0-turbo'
				| 'kling-4-0'
				| 'kling-4-0-flash'
				| 'kling-image-4-0'
				| 'kling-image-4-0-long-image'
				| 'kling-v2-6-motion-control'
				| 'kling-v3-motion-control'
				| 'magi-2-image-to-video'
				| 'magi-2-reference-to-video'
				| 'magi-2-text-to-video'
				| 'mai-image-2.6'
				| 'mai-image-2.7'
				| 'mai-image-2.7-flash'
				| 'midjourney'
				| 'midjourney-video'
				| 'minimax-h3'
				| 'minimax-h3-image'
				| 'minimax-h3-image-highspeed'
				| 'minimax-h3-lite'
				| 'minimax-h3-max'
				| 'mj-v7'
				| 'mj-v7-edit'
				| 'mj-v7-enhance'
				| 'mj-v7-inpaint'
				| 'mj-v7-outpaint'
				| 'mj-v7-pan'
				| 'mj-v7-remix'
				| 'mj-v7-remove-bg'
				| 'mj-v7-retexture'
				| 'mj-v7-upload-paint'
				| 'mj-v7-upscale'
				| 'mj-v7-variation'
				| 'mureka-v9-song'
				| 'muse-image'
				| 'muse-video'
				| 'music-video-1-0'
				| 'nano-banana-2-lite'
				| 'nano-banana-2.1'
				| 'nano-banana-2.1-official'
				| 'nano-banana-3'
				| 'nano-banana-3-official'
				| 'omni-moderation-latest'
				| 'pixverse-v6'
				| 'pixverse-v6-max'
				| 'qwen-image-2'
				| 'qwen-image-2.1'
				| 'qwen-image-3.0'
				| 'qwen-image-3.0-pro'
				| 'reapi-video-1'
				| 'seed-audio-1-5-audio-separation'
				| 'seed-audio-1-5-text-to-audio'
				| 'seed-audio-1-5-video-dubbing'
				| 'seed-audio-1-5-video-to-audio'
				| 'seedance-2-5-flash'
				| 'seedance-2.0-beta'
				| 'seedance-2.0-fast-beta'
				| 'seedance-2.0-fast-pr'
				| 'seedance-2.0-mini'
				| 'seedance-2.0-mini-pr'
				| 'seedance-2.0-pr'
				| 'seedance-2.5-flash-pr'
				| 'seedance-2.5-pr'
				| 'speech-2.8-hd'
				| 'speech-2.8-turbo'
				| 'suno-add-instrumental'
				| 'suno-add-vocals'
				| 'suno-cover-image'
				| 'suno-extend'
				| 'suno-lyrics'
				| 'suno-mashup'
				| 'suno-midi'
				| 'suno-music'
				| 'suno-music-video'
				| 'suno-replace-section'
				| 'suno-sounds'
				| 'suno-speech'
				| 'suno-upload-cover'
				| 'suno-upload-extend'
				| 'suno-vocal-separation'
				| 'suno-voice-generate'
				| 'suno-voice-regenerate'
				| 'suno-voice-validate'
				| 'suno-wav'
				| 'topaz-video-upscaler'
				| 'veo3.1-fast'
				| 'veo3.1-fast-official'
				| 'veo3.1-lite'
				| 'veo3.1-quality'
				| 'veo3.1-quality-official'
				| 'viduq3-pro'
				| 'viduq3-turbo'
				| 'viduq4-preview'
				| 'wan2.7-image'
				| 'wan2.7-image-pro'
				| 'wan2.7-video'
				| 'wan2.7-video-official'
				| 'wan3.0-video'
				| 'wan3.0-video-prime'
				| 'z-image'
				| 'z-image-pro';
			prompt?: string;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
	'text.humanize': {
		request: {
			model:
				| 'ai-essay-writer'
				| 'ai-text-detector'
				| 'asr-1.0'
				| 'audio-multistem'
				| 'audio-music-extractor'
				| 'audio-stem-separator'
				| 'audio-voice-change'
				| 'audio-voice-clean'
				| 'doubao-seedance-2.0'
				| 'doubao-seedance-2.0-eco'
				| 'doubao-seedance-2.0-eco-mini'
				| 'doubao-seedance-2.0-face'
				| 'doubao-seedance-2.0-fast'
				| 'doubao-seedance-2.0-fast-face'
				| 'doubao-seedance-2.0-fast-official'
				| 'doubao-seedance-2.0-official'
				| 'doubao-seedance-2.5-eco'
				| 'doubao-seedance-2.5-face'
				| 'doubao-seedream-5-0-flash'
				| 'doubao-seedream-5-0-lite'
				| 'doubao-seedream-5-0-pro'
				| 'doubao-seedream-5-5'
				| 'enhance-video-1.0'
				| 'face-swap'
				| 'flux-2'
				| 'flux-2-flex'
				| 'flux-2-flex-std'
				| 'flux-2-max'
				| 'flux-2-pro'
				| 'flux-3-image'
				| 'flux-3-video'
				| 'flux-kontext-max'
				| 'flux-kontext-pro'
				| 'gemini-2.5-flash-image-preview'
				| 'gemini-2.5-flash-image-preview-official'
				| 'gemini-3-pro-image-preview'
				| 'gemini-3-pro-image-preview-official'
				| 'gemini-3.1-flash-image-preview'
				| 'gemini-3.1-flash-image-preview-official'
				| 'gemini-omni'
				| 'gemini-omni-1-1'
				| 'gemini-omni-1-2'
				| 'gpt-image-2'
				| 'gpt-image-2-adobe'
				| 'gpt-image-2-beta'
				| 'gpt-image-2-official'
				| 'gpt-image-2.5-flare'
				| 'gpt-image-2.5-flare-adobe'
				| 'gpt-image-2.5-flare-official'
				| 'gpt-image-2.5-sunburst'
				| 'gpt-image-2.5-sunburst-adobe'
				| 'gpt-image-2.5-sunburst-official'
				| 'gpt-image-2.6-flare'
				| 'gpt-image-2.6-flare-adobe'
				| 'gpt-image-2.6-flare-official'
				| 'gpt-image-2.6-sunburst'
				| 'gpt-image-2.6-sunburst-adobe'
				| 'gpt-image-2.6-sunburst-official'
				| 'grok-imagine'
				| 'grok-imagine-1.0-video'
				| 'grok-imagine-image-2-0'
				| 'grok-imagine-image-2.0-official'
				| 'grok-imagine-video-1.5-beta'
				| 'grok-imagine-video-1.5-official'
				| 'happyhorse-1-1'
				| 'happyhorse-1.0'
				| 'happyhorse-1.0-official'
				| 'happywan'
				| 'happywan-prime'
				| 'head-swap'
				| 'humanize'
				| 'imagen-4-0'
				| 'kling-3-0'
				| 'kling-3-0-turbo'
				| 'kling-4-0'
				| 'kling-4-0-flash'
				| 'kling-image-4-0'
				| 'kling-image-4-0-long-image'
				| 'kling-v2-6-motion-control'
				| 'kling-v3-motion-control'
				| 'magi-2-image-to-video'
				| 'magi-2-reference-to-video'
				| 'magi-2-text-to-video'
				| 'mai-image-2.6'
				| 'mai-image-2.7'
				| 'mai-image-2.7-flash'
				| 'midjourney'
				| 'midjourney-video'
				| 'minimax-h3'
				| 'minimax-h3-image'
				| 'minimax-h3-image-highspeed'
				| 'minimax-h3-lite'
				| 'minimax-h3-max'
				| 'mj-v7'
				| 'mj-v7-edit'
				| 'mj-v7-enhance'
				| 'mj-v7-inpaint'
				| 'mj-v7-outpaint'
				| 'mj-v7-pan'
				| 'mj-v7-remix'
				| 'mj-v7-remove-bg'
				| 'mj-v7-retexture'
				| 'mj-v7-upload-paint'
				| 'mj-v7-upscale'
				| 'mj-v7-variation'
				| 'mureka-v9-song'
				| 'muse-image'
				| 'muse-video'
				| 'music-video-1-0'
				| 'nano-banana-2-lite'
				| 'nano-banana-2.1'
				| 'nano-banana-2.1-official'
				| 'nano-banana-3'
				| 'nano-banana-3-official'
				| 'omni-moderation-latest'
				| 'pixverse-v6'
				| 'pixverse-v6-max'
				| 'qwen-image-2'
				| 'qwen-image-2.1'
				| 'qwen-image-3.0'
				| 'qwen-image-3.0-pro'
				| 'reapi-video-1'
				| 'seed-audio-1-5-audio-separation'
				| 'seed-audio-1-5-text-to-audio'
				| 'seed-audio-1-5-video-dubbing'
				| 'seed-audio-1-5-video-to-audio'
				| 'seedance-2-5-flash'
				| 'seedance-2.0-beta'
				| 'seedance-2.0-fast-beta'
				| 'seedance-2.0-fast-pr'
				| 'seedance-2.0-mini'
				| 'seedance-2.0-mini-pr'
				| 'seedance-2.0-pr'
				| 'seedance-2.5-flash-pr'
				| 'seedance-2.5-pr'
				| 'speech-2.8-hd'
				| 'speech-2.8-turbo'
				| 'suno-add-instrumental'
				| 'suno-add-vocals'
				| 'suno-cover-image'
				| 'suno-extend'
				| 'suno-lyrics'
				| 'suno-mashup'
				| 'suno-midi'
				| 'suno-music'
				| 'suno-music-video'
				| 'suno-replace-section'
				| 'suno-sounds'
				| 'suno-speech'
				| 'suno-upload-cover'
				| 'suno-upload-extend'
				| 'suno-vocal-separation'
				| 'suno-voice-generate'
				| 'suno-voice-regenerate'
				| 'suno-voice-validate'
				| 'suno-wav'
				| 'topaz-video-upscaler'
				| 'veo3.1-fast'
				| 'veo3.1-fast-official'
				| 'veo3.1-lite'
				| 'veo3.1-quality'
				| 'veo3.1-quality-official'
				| 'viduq3-pro'
				| 'viduq3-turbo'
				| 'viduq4-preview'
				| 'wan2.7-image'
				| 'wan2.7-image-pro'
				| 'wan2.7-video'
				| 'wan2.7-video-official'
				| 'wan3.0-video'
				| 'wan3.0-video-prime'
				| 'z-image'
				| 'z-image-pro';
			prompt?: string;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
	'text.moderate': {
		request: {
			model: 'omni-moderation-latest';
			input:
				| string
				| Array<string>
				| Array<
						| {
								type: 'text';
								text: string;
						  }
						| {
								type: 'image_url';
								image_url: {
									url: string;
								};
						  }
				  >;
			stream?: false;
		};
	};
	'videos.generate': {
		request: {
			model:
				| 'ai-essay-writer'
				| 'ai-text-detector'
				| 'asr-1.0'
				| 'audio-multistem'
				| 'audio-music-extractor'
				| 'audio-stem-separator'
				| 'audio-voice-change'
				| 'audio-voice-clean'
				| 'doubao-seedance-2.0'
				| 'doubao-seedance-2.0-eco'
				| 'doubao-seedance-2.0-eco-mini'
				| 'doubao-seedance-2.0-face'
				| 'doubao-seedance-2.0-fast'
				| 'doubao-seedance-2.0-fast-face'
				| 'doubao-seedance-2.0-fast-official'
				| 'doubao-seedance-2.0-official'
				| 'doubao-seedance-2.5-eco'
				| 'doubao-seedance-2.5-face'
				| 'doubao-seedream-5-0-flash'
				| 'doubao-seedream-5-0-lite'
				| 'doubao-seedream-5-0-pro'
				| 'doubao-seedream-5-5'
				| 'enhance-video-1.0'
				| 'face-swap'
				| 'flux-2'
				| 'flux-2-flex'
				| 'flux-2-flex-std'
				| 'flux-2-max'
				| 'flux-2-pro'
				| 'flux-3-image'
				| 'flux-3-video'
				| 'flux-kontext-max'
				| 'flux-kontext-pro'
				| 'gemini-2.5-flash-image-preview'
				| 'gemini-2.5-flash-image-preview-official'
				| 'gemini-3-pro-image-preview'
				| 'gemini-3-pro-image-preview-official'
				| 'gemini-3.1-flash-image-preview'
				| 'gemini-3.1-flash-image-preview-official'
				| 'gemini-omni'
				| 'gemini-omni-1-1'
				| 'gemini-omni-1-2'
				| 'gpt-image-2'
				| 'gpt-image-2-adobe'
				| 'gpt-image-2-beta'
				| 'gpt-image-2-official'
				| 'gpt-image-2.5-flare'
				| 'gpt-image-2.5-flare-adobe'
				| 'gpt-image-2.5-flare-official'
				| 'gpt-image-2.5-sunburst'
				| 'gpt-image-2.5-sunburst-adobe'
				| 'gpt-image-2.5-sunburst-official'
				| 'gpt-image-2.6-flare'
				| 'gpt-image-2.6-flare-adobe'
				| 'gpt-image-2.6-flare-official'
				| 'gpt-image-2.6-sunburst'
				| 'gpt-image-2.6-sunburst-adobe'
				| 'gpt-image-2.6-sunburst-official'
				| 'grok-imagine'
				| 'grok-imagine-1.0-video'
				| 'grok-imagine-image-2-0'
				| 'grok-imagine-image-2.0-official'
				| 'grok-imagine-video-1.5-beta'
				| 'grok-imagine-video-1.5-official'
				| 'happyhorse-1-1'
				| 'happyhorse-1.0'
				| 'happyhorse-1.0-official'
				| 'happywan'
				| 'happywan-prime'
				| 'head-swap'
				| 'humanize'
				| 'imagen-4-0'
				| 'kling-3-0'
				| 'kling-3-0-turbo'
				| 'kling-4-0'
				| 'kling-4-0-flash'
				| 'kling-image-4-0'
				| 'kling-image-4-0-long-image'
				| 'kling-v2-6-motion-control'
				| 'kling-v3-motion-control'
				| 'magi-2-image-to-video'
				| 'magi-2-reference-to-video'
				| 'magi-2-text-to-video'
				| 'mai-image-2.6'
				| 'mai-image-2.7'
				| 'mai-image-2.7-flash'
				| 'midjourney'
				| 'midjourney-video'
				| 'minimax-h3'
				| 'minimax-h3-image'
				| 'minimax-h3-image-highspeed'
				| 'minimax-h3-lite'
				| 'minimax-h3-max'
				| 'mj-v7'
				| 'mj-v7-edit'
				| 'mj-v7-enhance'
				| 'mj-v7-inpaint'
				| 'mj-v7-outpaint'
				| 'mj-v7-pan'
				| 'mj-v7-remix'
				| 'mj-v7-remove-bg'
				| 'mj-v7-retexture'
				| 'mj-v7-upload-paint'
				| 'mj-v7-upscale'
				| 'mj-v7-variation'
				| 'mureka-v9-song'
				| 'muse-image'
				| 'muse-video'
				| 'music-video-1-0'
				| 'nano-banana-2-lite'
				| 'nano-banana-2.1'
				| 'nano-banana-2.1-official'
				| 'nano-banana-3'
				| 'nano-banana-3-official'
				| 'omni-moderation-latest'
				| 'pixverse-v6'
				| 'pixverse-v6-max'
				| 'qwen-image-2'
				| 'qwen-image-2.1'
				| 'qwen-image-3.0'
				| 'qwen-image-3.0-pro'
				| 'reapi-video-1'
				| 'seed-audio-1-5-audio-separation'
				| 'seed-audio-1-5-text-to-audio'
				| 'seed-audio-1-5-video-dubbing'
				| 'seed-audio-1-5-video-to-audio'
				| 'seedance-2-5-flash'
				| 'seedance-2.0-beta'
				| 'seedance-2.0-fast-beta'
				| 'seedance-2.0-fast-pr'
				| 'seedance-2.0-mini'
				| 'seedance-2.0-mini-pr'
				| 'seedance-2.0-pr'
				| 'seedance-2.5-flash-pr'
				| 'seedance-2.5-pr'
				| 'speech-2.8-hd'
				| 'speech-2.8-turbo'
				| 'suno-add-instrumental'
				| 'suno-add-vocals'
				| 'suno-cover-image'
				| 'suno-extend'
				| 'suno-lyrics'
				| 'suno-mashup'
				| 'suno-midi'
				| 'suno-music'
				| 'suno-music-video'
				| 'suno-replace-section'
				| 'suno-sounds'
				| 'suno-speech'
				| 'suno-upload-cover'
				| 'suno-upload-extend'
				| 'suno-vocal-separation'
				| 'suno-voice-generate'
				| 'suno-voice-regenerate'
				| 'suno-voice-validate'
				| 'suno-wav'
				| 'topaz-video-upscaler'
				| 'veo3.1-fast'
				| 'veo3.1-fast-official'
				| 'veo3.1-lite'
				| 'veo3.1-quality'
				| 'veo3.1-quality-official'
				| 'viduq3-pro'
				| 'viduq3-turbo'
				| 'viduq4-preview'
				| 'wan2.7-image'
				| 'wan2.7-image-pro'
				| 'wan2.7-video'
				| 'wan2.7-video-official'
				| 'wan3.0-video'
				| 'wan3.0-video-prime'
				| 'z-image'
				| 'z-image-pro';
			prompt?: string;
			/** Seedance 2.0, Fast, Mini and 2.5 only, all channels. reAPI output processing: default or omission preserves original bytes without re-encoding; standard compresses for smaller files; high applies lighter compression to retain more detail than standard, not to enhance the source. If encoding… */
			bitrate_mode?: 'default' | 'standard' | 'high' | boolean;
			[field: string]: ReapiJsonValue | undefined;
		};
	};
};

export type ReapiOperationOutputs = {
	'audio.generate':
		| {
				id?: string | null;
				model?: string | null;
				status?: string | null;
				created_at?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'chat.complete':
		| {
				id?: string | null;
				object?: string | null;
				model?: string | null;
				choices?: Array<Record<string, ReapiJsonValue>> | null;
				usage?: Record<string, ReapiJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'gemini.generateContent':
		| {
				candidates?: Array<{
					content?: Record<string, ReapiJsonValue> | null;
					finishReason?: string | null;
					continuationToken?: string | null;
					groundingMetadata?: Record<string, ReapiJsonValue> | null;
					citationMetadata?: Record<string, ReapiJsonValue> | null;
				}> | null;
				usageMetadata?: Record<string, ReapiJsonValue> | null;
				promptFeedback?: Record<string, ReapiJsonValue> | null;
				modelVersion?: string | null;
				responseId?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'images.generate':
		| {
				id?: string | null;
				model?: string | null;
				status?: string | null;
				created_at?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'messages.create':
		| {
				id?: string | null;
				type?: string | null;
				role?: string | null;
				model?: string | null;
				content?: Array<Record<string, ReapiJsonValue>> | null;
				stop_reason?: string | null;
				usage?: Record<string, ReapiJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.get': {
		id?: string | null;
		model?: string | null;
		status?: string | null;
		/** Midjourney only: Unix deadline for submitting modal parameters to the same task. */
		modal_expires_at?: number | null;
		created_at?: number | null;
		output?: Record<string, ReapiJsonValue> | null;
		usage?: {
			/** Backward-compatible whole-credit settlement summary. Exact token-metered amounts are reported in the optional top-level billing object. */
			credits?: number | null;
		} | null;
		/** GPT Image settlement evidence. Returned only when GET /tasks/{id} uses include=billing. source=openai_token_usage is exact; source=reservation_estimate means successful output was charged at the admission reservation because trustworthy token meters were unavailable. */
		billing?: {
			/** Evidence used for the final charge. */
			source?: string | null;
			/** Full formula-derived amount in credits, retained to micro-USD precision. */
			credits_exact?: number | null;
			/** Full formula-derived amount in USD. In a balance shortfall this is the actual amount, not only the amount collected. */
			cost_usd?: number | null;
			/** Final whole-credit reservation charge when source is reservation_estimate. */
			credits_charged?: number | null;
			/** Final reservation charge in USD when source is reservation_estimate. */
			cost_usd_charged?: number | null;
			/** Actual text-input tokens reported by the model. */
			text_input_tokens?: number | null;
			/** Actual image-input tokens reported by the model. */
			image_input_tokens?: number | null;
			/** Actual image-output tokens reported by the model. */
			image_output_tokens?: number | null;
			/** Optional cached input reported by the model. It is retained as usage metadata; the sell formula applies the configured standard rates to the reported text/image input totals and does not apply a separate cache discount. */
			cached_tokens?: number | null;
		} | null;
		error?: Record<string, ReapiJsonValue> | null;
		/** Webhook delivery record. Returned only when GET /tasks/{id} uses include=webhook; null when the task was submitted without webhook_url. Never included in the webhook payload itself. */
		webhook?: {
			/** pending = task not finished yet; in_progress = an attempt is running; delivered = a 2xx was recorded; failed = the last attempt failed (retries stop after the third). */
			status?: string | null;
			attempts?: number | null;
			claimed_at?: string | null;
			/** HTTP status your endpoint returned on the last attempt. */
			response_status?: number | null;
			/** http_<status> | timeout | connect_failed | dns_failed | tls_error | blocked_private_address | request_failed | render_timeout | render_failed | stale_claim | attempt_lost */
			last_error?: string | null;
			last_attempt_at?: string | null;
			delivered_at?: string | null;
		} | null;
	};
	'text.detect':
		| {
				id?: string | null;
				model?: string | null;
				status?: string | null;
				created_at?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'text.generateEssay':
		| {
				id?: string | null;
				model?: string | null;
				status?: string | null;
				created_at?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'text.humanize':
		| {
				id?: string | null;
				model?: string | null;
				status?: string | null;
				created_at?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'text.moderate':
		| {
				id?: string | null;
				model?: string | null;
				status?: string | null;
				created_at?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'videos.generate':
		| {
				id?: string | null;
				model?: string | null;
				status?: string | null;
				created_at?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
