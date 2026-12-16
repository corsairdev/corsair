// Generated from CometApi's OpenAPI spec (https://apidoc.cometapi.com/_llms/en/api.txt,
// fetched 2026-12-09); cometapi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type CometApiJsonValue =
	| null
	| boolean
	| number
	| string
	| CometApiJsonValue[]
	| { [key: string]: CometApiJsonValue | undefined };

export const COMETAPI_OPERATION_IDS = [
	'assets.upload',
	'images.editGrok',
	'videos.generateHappyHorse',
	'videos.generateMiniMaxH3',
	'videos.generateOmni',
	'videos.generateOmniJson',
	'videos.generateSeedance',
	'videos.generateVeo',
	'videos.generateVidu',
	'videos.generateWan',
	'assetGroups.create',
	'assetGroups.get',
	'assetGroups.getVerification',
	'assetGroups.list',
	'assetGroups.startVerification',
	'assets.create',
	'assets.get',
	'assets.list',
	'chat.create',
	'embeddings.create',
	'flux.generate',
	'flux.get',
	'gemini.generateContent',
	'grokVideos.edit',
	'grokVideos.generate',
	'grokVideos.get',
	'images.edit',
	'images.generate',
	'images.get',
	'klingAudio.generateFromText',
	'klingAudio.generateFromVideo',
	'klingAudio.synthesize',
	'klingImages.expand',
	'klingImages.generate',
	'klingImages.generateFromImages',
	'klingImages.generateOmni',
	'klingImages.getOmni',
	'klingModelRoutes.controlMotion',
	'klingModelRoutes.generateFromImage',
	'klingModelRoutes.generateFromText',
	'klingModelRoutes.generateOmni',
	'klingModelRoutes.get',
	'klingTasks.get',
	'klingVideos.addSelection',
	'klingVideos.animateAvatar',
	'klingVideos.applyEffects',
	'klingVideos.clearSelection',
	'klingVideos.controlMotion',
	'klingVideos.deleteSelection',
	'klingVideos.editElements',
	'klingVideos.extend',
	'klingVideos.generateFromImage',
	'klingVideos.generateFromImages',
	'klingVideos.generateFromText',
	'klingVideos.generateOmni',
	'klingVideos.getOmni',
	'klingVideos.identifyFace',
	'klingVideos.initializeSelection',
	'klingVideos.previewSelection',
	'klingVideos.recognizeImage',
	'klingVideos.syncLips',
	'messages.create',
	'models.list',
	'moderation.create',
	'replicate.createPrediction',
	'replicate.getPrediction',
	'responses.create',
	'runway.animateCharacter',
	'runway.dubVoice',
	'runway.generateFromImage',
	'runway.generateFromText',
	'runway.generateImage',
	'runway.generateSound',
	'runway.get',
	'runway.isolateVoice',
	'runway.synthesizeSpeech',
	'runway.transformSpeech',
	'runway.transformVideo',
	'runway.upscale',
	'speech.create',
	'transcriptions.create',
	'translations.create',
	'usage.get',
	'videos.download',
	'videos.generate',
	'videos.get',
] as const;

export type CometApiOperationId = (typeof COMETAPI_OPERATION_IDS)[number];

/** Optional task fields exposed by the CometAPI route. */
export type CometApiApiVideoKlingModelRoutesImageToVideoTaskOptionsInput = {
	/** Public URL that receives task updates. */
	callback_url?: string;
	/** Your identifier for matching this task to a record in your application. */
	external_task_id?: string;
	/** Watermark configuration for the generated video. */
	watermark_info?: Record<string, CometApiJsonValue>;
};

/** Video generation settings exposed by the CometAPI route. The model ID in the URL determines which values are accepted. */
export type CometApiApiVideoKlingModelRoutesImageToVideoVideoSettingsInput = {
	/** Output resolution. `4k` is available with `kling-3.0`; the other listed models accept `720p` or `1080p`. */
	resolution?: '720p' | '1080p' | '4k';
	/** Video length in seconds. Use an integer from 3 to 30 for `kling-4.0`, 3 to 15 for the 3.0 models, or 5 or 10 for the 2.x models. If omitted, the request uses 10 seconds for `kling-4.0` and 5 seconds for the other models. Send a JSON number, not a string. A `kling-2.5-turbo` or `kling-2.6`… */
	duration?: number;
	/** For `kling-3.0` only, the official default is `true`. Set `true` for multiple shots or `false` for one shot, and set the value explicitly when you use this field. */
	multi_shot?: boolean;
	/** For `kling-3.0` or `kling-2.6`, use `native` for generated audio or `off` to disable it. Set the value explicitly when you use this field. With `kling-2.6`, `native` requires `1080p`. Omit this field for the Turbo models. */
	audio?: 'native' | 'off';
};

/** Output resolution, reference orientation, and explicitly selected audio behavior. */
export type CometApiApiVideoKlingModelRoutesMotionControlMotionControlSettingsInput =
	{
		/** `image` follows the character orientation in the image and allows a reference video up to 10 seconds. `video` follows the reference video and allows up to 30 seconds. */
		character_orientation: 'image' | 'video';
		/** Output resolution. */
		resolution?: '720p' | '1080p';
		/** Set `original` to retain the reference video's audio or `off` to make a silent output. Set the value explicitly. */
		audio?: 'original' | 'off';
	};

/** Optional task fields exposed by the CometAPI route. */
export type CometApiApiVideoKlingModelRoutesMotionControlTaskOptionsInput = {
	/** HTTPS URL that receives task status callbacks. */
	callback_url?: string;
	/** Your own task identifier, unique within your account. The response still returns the system task ID. */
	external_task_id?: string;
	/** Watermark setting for the generated output. */
	watermark_info?: {
		/** Set to `true` to request a watermarked result. */
		enabled: boolean;
	};
};

/** Content input fields exposed by the CometAPI route. */
export type CometApiApiVideoKlingModelRoutesOmniVideoContentItemInput = {
	/** Input role. Use `prompt` for text, an image role for a frame or image reference, or a video role for a video reference. A last frame requires a first frame. */
	type:
		| 'prompt'
		| 'first_frame'
		| 'middle_frame'
		| 'last_frame'
		| 'refer_image'
		| 'feature_video'
		| 'base_video';
	/** Text prompt, required when `type` is `prompt`. `kling-3.0-omni` accepts up to 3072 characters; `kling-o1` accepts up to 2500 characters. */
	text?: string;
	/** Required for non-prompt items. Image items accept a public URL or Base64 JPG/PNG; video items accept a public MP4/MOV URL. */
	url?: string;
};

/** Output settings exposed by the CometAPI route. Set model-specific fields explicitly for the intended result. */
export type CometApiApiVideoKlingModelRoutesOmniVideoOmniSettingsInput = {
	/** Output resolution. `4k` applies only to `kling-3.0-omni`. */
	resolution?: '720p' | '1080p' | '4k';
	/** Output frame shape. If you omit it, the request uses `16:9`. Set `adaptive` with `kling-4.0` to infer the frame from the prompt and reference inputs; the other models accept only the fixed ratios. */
	aspect_ratio?: 'adaptive' | '16:9' | '9:16' | '1:1';
	/** Requested duration in whole seconds. `kling-4.0` accepts 3 to 30 seconds; `kling-3.0-omni` accepts 3 to 15 seconds; `kling-o1` accepts 3 to 10 seconds. If omitted, the request uses 10 seconds for `kling-4.0` and 5 seconds for the other models. For `kling-o1`, a request with only a `first_frame`… */
	duration?: number;
	/** For `kling-3.0-omni` only, set `true` for multiple shots or `false` for one continuous shot. Omit this field for `kling-o1`; the official default for `kling-3.0-omni` is `true`. */
	multi_shot?: boolean;
	/** `native` creates audio with `kling-3.0-omni`; `original` retains sound from an input video; `off` makes silent output. `kling-o1` accepts only `original` and `off`. */
	audio?: 'native' | 'original' | 'off';
};

/** Optional task fields exposed by the CometAPI route. */
export type CometApiApiVideoKlingModelRoutesOmniVideoTaskOptionsInput = {
	/** HTTPS URL that receives task status callbacks. */
	callback_url?: string;
	/** Your own task identifier, unique within your account. The response still returns the system task ID. */
	external_task_id?: string;
	/** Watermark setting for the generated output. */
	watermark_info?: {
		/** Set to `true` to request a watermarked result. */
		enabled: boolean;
	};
};

/** Optional task fields exposed by the CometAPI route. */
export type CometApiApiVideoKlingModelRoutesTextToVideoTaskOptionsInput = {
	/** Public URL that receives task updates. */
	callback_url?: string;
	/** Your identifier for matching this task to a record in your application. */
	external_task_id?: string;
	/** Watermark configuration for the generated video. */
	watermark_info?: Record<string, CometApiJsonValue>;
};

/** Video generation settings exposed by the CometAPI route. The model ID in the URL determines which values are accepted. */
export type CometApiApiVideoKlingModelRoutesTextToVideoVideoSettingsInput = {
	/** Output resolution. `4k` is available with `kling-3.0`; the other listed models accept `720p` or `1080p`. */
	resolution?: '720p' | '1080p' | '4k';
	/** Output frame aspect ratio. `21:9` is available with `kling-4.0`. */
	aspect_ratio?: '21:9' | '16:9' | '9:16' | '1:1';
	/** Video length in seconds. Use an integer from 3 to 30 for `kling-4.0`, 3 to 15 for the 3.0 models, or 5 or 10 for the 2.x models. If omitted, the request uses 10 seconds for `kling-4.0` and 5 seconds for the other models. Send a JSON number, not a string. */
	duration?: number;
	/** For `kling-3.0` only, the official default is `true`. Set `true` for multiple shots or `false` for one shot, and set the value explicitly when you use this field. */
	multi_shot?: boolean;
	/** For `kling-3.0` or `kling-2.6`, use `native` for generated audio or `off` to disable it. Set the value explicitly when you use this field. With `kling-2.6`, `native` requires `1080p`. Omit this field for the Turbo models. */
	audio?: 'native' | 'off';
};

export type CometApiApiContentModerationCreateModerationCreateModerationResponse =
	{
		/** Moderation request ID. */
		id?: string | null;
		/** Model used for moderation. */
		model?: string | null;
		/** Moderation decisions. For batch text input, this array contains one result per input string. */
		results?: Array<CometApiApiContentModerationCreateModerationModerationResult> | null;
		/** Token usage for the moderation request. */
		usage?: CometApiApiContentModerationCreateModerationModerationUsage | null;
	};

/** Boolean moderation category decisions for one input item. */
export type CometApiApiContentModerationCreateModerationModerationCategories = {
	/** Whether the input matched the harassment moderation category. */
	harassment?: boolean | null;
	/** Whether the input matched the harassment/threatening moderation category. */
	'harassment/threatening'?: boolean | null;
	/** Whether the input matched the hate moderation category. */
	hate?: boolean | null;
	/** Whether the input matched the hate/threatening moderation category. */
	'hate/threatening'?: boolean | null;
	/** Whether the input matched the illicit moderation category. */
	illicit?: boolean | null;
	/** Whether the input matched the illicit/violent moderation category. */
	'illicit/violent'?: boolean | null;
	/** Whether the input matched the self-harm moderation category. */
	'self-harm'?: boolean | null;
	/** Whether the input matched the self-harm/intent moderation category. */
	'self-harm/intent'?: boolean | null;
	/** Whether the input matched the self-harm/instructions moderation category. */
	'self-harm/instructions'?: boolean | null;
	/** Whether the input matched the sexual moderation category. */
	sexual?: boolean | null;
	/** Whether the input matched the sexual/minors moderation category. */
	'sexual/minors'?: boolean | null;
	/** Whether the input matched the violence moderation category. */
	violence?: boolean | null;
	/** Whether the input matched the violence/graphic moderation category. */
	'violence/graphic'?: boolean | null;
};

/** Input part types considered for each moderation category. */
export type CometApiApiContentModerationCreateModerationModerationCategoryAppliedInputTypes =
	{
		/** Input part types that were evaluated for the harassment category. */
		harassment?: Array<string> | null;
		/** Input part types that were evaluated for the harassment/threatening category. */
		'harassment/threatening'?: Array<string> | null;
		/** Input part types that were evaluated for the hate category. */
		hate?: Array<string> | null;
		/** Input part types that were evaluated for the hate/threatening category. */
		'hate/threatening'?: Array<string> | null;
		/** Input part types that were evaluated for the illicit category. */
		illicit?: Array<string> | null;
		/** Input part types that were evaluated for the illicit/violent category. */
		'illicit/violent'?: Array<string> | null;
		/** Input part types that were evaluated for the self-harm category. */
		'self-harm'?: Array<string> | null;
		/** Input part types that were evaluated for the self-harm/intent category. */
		'self-harm/intent'?: Array<string> | null;
		/** Input part types that were evaluated for the self-harm/instructions category. */
		'self-harm/instructions'?: Array<string> | null;
		/** Input part types that were evaluated for the sexual category. */
		sexual?: Array<string> | null;
		/** Input part types that were evaluated for the sexual/minors category. */
		'sexual/minors'?: Array<string> | null;
		/** Input part types that were evaluated for the violence category. */
		violence?: Array<string> | null;
		/** Input part types that were evaluated for the violence/graphic category. */
		'violence/graphic'?: Array<string> | null;
	};

/** Moderation category confidence scores for one input item. */
export type CometApiApiContentModerationCreateModerationModerationCategoryScores =
	{
		/** Confidence score for the harassment moderation category. */
		harassment?: number | null;
		/** Confidence score for the harassment/threatening moderation category. */
		'harassment/threatening'?: number | null;
		/** Confidence score for the hate moderation category. */
		hate?: number | null;
		/** Confidence score for the hate/threatening moderation category. */
		'hate/threatening'?: number | null;
		/** Confidence score for the illicit moderation category. */
		illicit?: number | null;
		/** Confidence score for the illicit/violent moderation category. */
		'illicit/violent'?: number | null;
		/** Confidence score for the self-harm moderation category. */
		'self-harm'?: number | null;
		/** Confidence score for the self-harm/intent moderation category. */
		'self-harm/intent'?: number | null;
		/** Confidence score for the self-harm/instructions moderation category. */
		'self-harm/instructions'?: number | null;
		/** Confidence score for the sexual moderation category. */
		sexual?: number | null;
		/** Confidence score for the sexual/minors moderation category. */
		'sexual/minors'?: number | null;
		/** Confidence score for the violence moderation category. */
		violence?: number | null;
		/** Confidence score for the violence/graphic moderation category. */
		'violence/graphic'?: number | null;
	};

export type CometApiApiContentModerationCreateModerationModerationResult = {
	/** Whether this input item was flagged by any moderation category. */
	flagged?: boolean | null;
	/** Per-category boolean decision flags. */
	categories?: CometApiApiContentModerationCreateModerationModerationCategories | null;
	/** Per-category confidence scores between 0 and 1. */
	category_scores?: CometApiApiContentModerationCreateModerationModerationCategoryScores | null;
	/** For each category, the input types (`text`, `image`) that contributed to the decision. */
	category_applied_input_types?: CometApiApiContentModerationCreateModerationModerationCategoryAppliedInputTypes | null;
};

/** Token usage for the moderation request. Additional provider accounting fields can be present. */
export type CometApiApiContentModerationCreateModerationModerationUsage = {
	/** Input tokens counted for the request. */
	prompt_tokens?: number | null;
	/** Output tokens counted for the request. */
	completion_tokens?: number | null;
	/** Total tokens counted for the request. */
	total_tokens?: number | null;
	/** Input token count when reported separately. */
	input_tokens?: number | null;
	/** Output token count when reported separately. */
	output_tokens?: number | null;
	/** Detailed prompt token accounting when provided. */
	prompt_tokens_details?: Record<string, CometApiJsonValue> | null;
	/** Detailed completion token accounting when provided. */
	completion_tokens_details?: Record<string, CometApiJsonValue> | null;
	/** Detailed input token accounting when provided. */
	input_tokens_details?: Record<string, CometApiJsonValue> | null;
	/** One-hour cache creation tokens when reported by the provider accounting layer. */
	claude_cache_creation_1_h_tokens?: number | null;
	/** Five-minute cache creation tokens when reported by the provider accounting layer. */
	claude_cache_creation_5_m_tokens?: number | null;
};

export type CometApiApiVideoFlux3CreateFlux3VideoTask = {
	/** Task ID. Use this value as task_id in retrieve and content requests. */
	id?: string | null;
	/** Compatibility alias for id. This field can be omitted from retrieve responses. */
	task_id?: string | null;
	/** Object type for the asynchronous video task. */
	object?: string | null;
	/** Model ID that the task uses. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed or failed. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Task completion time as a Unix timestamp in seconds when the task provides one. */
	completed_at?: number | null;
	/** Result expiration time as a Unix timestamp in seconds when the task provides one. */
	expires_at?: number | null;
	/** Video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: {
		/** Human-readable failure description. */
		message?: string | null;
		/** Failure code when the task provides one. */
		code?: string | null;
	} | null;
};

export type CometApiApiVideoFlux3RetrieveFlux3VideoTask = {
	/** Task ID. Use this value as task_id in retrieve and content requests. */
	id?: string | null;
	/** Compatibility alias for id. This field can be omitted from retrieve responses. */
	task_id?: string | null;
	/** Object type for the asynchronous video task. */
	object?: string | null;
	/** Model ID that the task uses. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed or failed. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Task completion time as a Unix timestamp in seconds when the task provides one. */
	completed_at?: number | null;
	/** Result expiration time as a Unix timestamp in seconds when the task provides one. */
	expires_at?: number | null;
	/** Video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: {
		/** Human-readable failure description. */
		message?: string | null;
		/** Failure code when the task provides one. */
		code?: string | null;
	} | null;
};

/** Final balance deduction values, when returned. */
export type CometApiApiVideoKlingIndividualQueriesKlingFinalBalanceDeduction = {
	/** Final quota value. */
	quota?: string | null;
	/** Final list-price value. */
	list_price?: string | null;
};

export type CometApiApiVideoKlingIndividualQueriesKlingTask = {
	/** Kling task ID. */
	task_id?: string | null;
	/** Current task state. Compatible Motion Control tasks use `submitted`, `processing`, `succeed`, or `failed`. */
	task_status?: string | null;
	/** Optional compatibility response status. For a direct legacy Kling task response, synthesized values are `PENDING`, `RUNNING`, `SUCCEEDED`, or `FAILED`; use `task_status` as the canonical task state. */
	status?: string | null;
	/** Failure or status detail when returned. */
	task_status_msg?: string | null;
	/** Additional task metadata. The object can be empty. */
	task_info?: Record<string, CometApiJsonValue> | null;
	/** Absent on an initial submitted task, commonly empty while processing or after failure, and populated when a task succeeds. */
	task_result?: {
		/** Generated videos when the workflow returns video output. */
		videos?: Array<CometApiApiVideoKlingIndividualQueriesKlingTaskVideo> | null;
	} | null;
	/** Watermark information when returned by a compatible workflow. */
	watermark_info?: {
		/** Boolean value returned in `watermark_info`. */
		enabled?: boolean | null;
	} | null;
	/** Task creation timestamp in milliseconds. */
	created_at?: number | null;
	/** Last task update timestamp in milliseconds. */
	updated_at?: number | null;
	/** Final unit deduction value, when returned. */
	final_unit_deduction?: string | null;
	final_balance_deduction?: CometApiApiVideoKlingIndividualQueriesKlingFinalBalanceDeduction | null;
};

export type CometApiApiVideoKlingIndividualQueriesKlingTaskEnvelope = {
	/** Kling response code. 0 indicates that the query was accepted. */
	code?: number | null;
	/** Kling response message. */
	message?: string | null;
	/** Identifier for this query request. */
	request_id?: string | null;
	/** Optional compatibility response status. For legacy Kling responses, synthesized values are `PENDING`, `RUNNING`, `SUCCEEDED`, or `FAILED`; use `data.task_status` as the canonical task state. */
	status?: string | null;
	data?: CometApiApiVideoKlingIndividualQueriesKlingTask | null;
};

export type CometApiApiVideoKlingIndividualQueriesKlingTaskVideo = {
	/** Generated video ID. */
	id?: string | null;
	/** Generated video delivery URL. */
	url?: string | null;
	/** Watermarked video delivery URL when the task returns one. */
	watermark_url?: string | null;
	/** Video duration in seconds. */
	duration?: string | null;
};

export type CometApiApiVideoKlingModelRoutesImageToVideoCreateTaskResponse = {
	/** Request result code. `0` or `success` indicates acceptance. */
	code?: (number | string) | null;
	/** Result message. */
	message?: string | null;
	/** Additional result message when included in the response. */
	msg?: string | null;
	/** Task identifier and submission status. */
	data?: {
		/** Task ID to use in `GET /tasks?task_ids={id}`. */
		id?: string | null;
		/** Task status at submission. */
		status?: string | null;
	} | null;
};

export type CometApiApiVideoKlingModelRoutesMotionControlSubmitResponse = {
	/** Result code. `0` indicates task creation. */
	code?: (number | string) | null;
	/** Result message. */
	message?: string | null;
	/** Additional result message, when included. */
	msg?: string | null;
	/** Task identification and submission status. */
	data?: {
		/** System task ID for a `GET /tasks` query. */
		id?: string | null;
		/** Task status. */
		status?: string | null;
	} | null;
};

export type CometApiApiVideoKlingModelRoutesOmniVideoSubmitResponse = {
	/** Result code. `0` indicates task creation. */
	code?: (number | string) | null;
	/** Result message. */
	message?: string | null;
	/** Additional result message, when included. */
	msg?: string | null;
	/** Task identification and submission status. */
	data?: {
		/** System task ID for a `GET /tasks` query. */
		id?: string | null;
		/** Task status. */
		status?: string | null;
	} | null;
};

/** Canonical task response for the CometAPI route. Read the selected task from `data[0]`; a bare task object is a compatibility form. */
export type CometApiApiVideoKlingModelRoutesTasksTaskEnvelope = {
	/** Response code returned with the task list. */
	code?: (number | string) | null;
	/** Response message returned with the task list. */
	message?: string | null;
	/** Observed Comet compatibility response-level status when returned. Read the selected task state from `data[0].status`. */
	status?: string | null;
	/** Request ID for support when returned. */
	request_id?: string | null;
	/** The task record returned for the requested task. The current CometAPI route returns it as `data[0]`. */
	data?: Array<CometApiApiVideoKlingModelRoutesTasksTaskItem> | null;
};

export type CometApiApiVideoKlingModelRoutesTasksTaskItem = {
	/** Task ID returned when the video task was created. */
	id?: string | null;
	/** Task state, such as `submitted`, `processing`, `succeeded`, or `failed`. */
	status?: string | null;
	/** Task detail when returned. */
	message?: string | null;
	/** Generated media when the task returns outputs. */
	outputs?: Array<{
		/** Generated output ID when returned. */
		id?: string | null;
		/** Output media type, such as `video`. */
		type?: string | null;
		/** URL of the generated media. */
		url?: string | null;
		/** Generated media duration in seconds when returned. */
		duration?: string | null;
	}> | null;
	/** Task creation time in Unix milliseconds when returned. */
	create_time?: number | null;
	/** Last task update time in Unix milliseconds when returned. */
	update_time?: number | null;
};

export type CometApiApiVideoKlingModelRoutesTextToVideoCreateTaskResponse = {
	/** Request result code. `0` or `success` indicates acceptance. */
	code?: (number | string) | null;
	/** Result message. */
	message?: string | null;
	/** Additional result message when included in the response. */
	msg?: string | null;
	/** Task identifier and submission status. */
	data?: {
		/** Task ID to use in `GET /tasks?task_ids={id}`. */
		id?: string | null;
		/** Task status at submission. */
		status?: string | null;
	} | null;
};

export type CometApiApiVideoSeedanceActivateCharacterAssetLivenessSessionRef = {
	/** Verification session reference used by the verification page. */
	session_ref?: string | null;
};

export type CometApiApiVideoSeedanceCreateCharacterAssetGroupGroupView = {
	/** CometAPI group ID. */
	id?: string | null;
	/** Group name. */
	name?: string | null;
	/** Character type. */
	group_type?: string | null;
	/** Group status. */
	status?: string | null;
	/** Creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Present for a pending real-person group. */
	liveness?: {
		/** Signed verification URL. */
		platform_wrapper_url?: string | null;
		/** Whether a verification session is active. */
		activated?: boolean | null;
		/** Optional action hint. */
		hint?: string | null;
	} | null;
};

export type CometApiApiVideoSeedanceGetCharacterAssetGroupGroupView = {
	/** CometAPI group ID. */
	id?: string | null;
	/** Group name. */
	name?: string | null;
	/** Character type. */
	group_type?: string | null;
	/** Group status. */
	status?: string | null;
	/** Creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Present for a pending real-person group. */
	liveness?: {
		/** Signed verification URL. */
		platform_wrapper_url?: string | null;
		/** Whether a verification session is active. */
		activated?: boolean | null;
		/** Optional action hint. */
		hint?: string | null;
	} | null;
};

export type CometApiApiVideoSeedanceGetCharacterAssetLivenessStatusLivenessStatus =
	{
		/** Asset group name. */
		name?: string | null;
		/** Group status. */
		status?: string | null;
		/** Whether the verification session is active. */
		activated?: boolean | null;
	};

export type CometApiApiVideoSeedanceGetCharacterAssetAssetView = {
	/** CometAPI asset ID. */
	id?: string | null;
	/** Owning group ID. */
	group_id?: string | null;
	/** Optional asset name. */
	name?: string | null;
	/** Asset media type. */
	asset_type?: string | null;
	/** Asset processing status. */
	status?: string | null;
	/** Sanitized failure reason when processing fails. */
	fail_reason?: string | null;
	/** Creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
};

export type CometApiApiVideoSeedanceListCharacterAssetGroupsGroupView = {
	/** CometAPI group ID. */
	id?: string | null;
	/** Group name. */
	name?: string | null;
	/** Character type. */
	group_type?: string | null;
	/** Group status. */
	status?: string | null;
	/** Creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Present for a pending real-person group. */
	liveness?: {
		/** Signed verification URL. */
		platform_wrapper_url?: string | null;
		/** Whether a verification session is active. */
		activated?: boolean | null;
		/** Optional action hint. */
		hint?: string | null;
	} | null;
};

export type CometApiApiVideoSeedanceListCharacterAssetsAssetView = {
	/** CometAPI asset ID. */
	id?: string | null;
	/** Owning group ID. */
	group_id?: string | null;
	/** Optional asset name. */
	name?: string | null;
	/** Asset media type. */
	asset_type?: string | null;
	/** Asset processing status. */
	status?: string | null;
	/** Sanitized failure reason when processing fails. */
	fail_reason?: string | null;
	/** Creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
};

export type CometApiApiVideoSeedanceUploadCharacterAssetAssetView = {
	/** CometAPI asset ID. */
	id?: string | null;
	/** Owning group ID. */
	group_id?: string | null;
	/** Optional asset name. */
	name?: string | null;
	/** Asset media type. */
	asset_type?: string | null;
	/** Asset processing status. */
	status?: string | null;
	/** Sanitized failure reason when processing fails. */
	fail_reason?: string | null;
	/** Creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
};

/** Public pricing metadata for a catalog record. Null means no pricing metadata is listed for that price source. */
export type CometApiModelsPricing = {
	/** Pricing unit label, such as `USD / M Tokens`. */
	currency?: string | null;
	/** Input price for the listed unit. Null means input pricing is not listed. */
	input?: number | null;
	/** Output price for the listed unit. Null means output pricing is not listed. */
	output?: number | null;
	/** Per-request price when the model is billed per task or request. Null means per-request pricing is not listed. */
	per_request?: number | null;
	/** Per-second price when the model is billed by generated or processed duration. Null means per-second pricing is not listed. */
	per_second?: number | null;
} | null;

export type CometApiImagesEditGrokImageInputInput =
	| {
			/** A public image URL or a data URI such as `data:image/png;base64,<your-image-base64>`. */
			url: string;
	  }
	| {
			/** A compatibility alias for `url`. Supply a public image URL or a data URI. */
			image_url: string;
	  };

export type CometApiAssetsUploadAssetView = {
	/** CometAPI asset ID. */
	id?: string | null;
	/** Owning group ID. */
	group_id?: string | null;
	/** Optional asset name. */
	name?: string | null;
	/** Asset media type. */
	asset_type?: string | null;
	/** Asset processing status. */
	status?: string | null;
	/** Sanitized failure reason when processing fails. */
	fail_reason?: string | null;
	/** Creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
};

export type CometApiImagesEditGrokImageResponse = {
	/** The edited images. */
	data?: Array<{
		/** A temporary image URL when `response_format` is `url`. */
		url?: string | null;
		/** Base64-encoded image bytes when `response_format` is `b64_json`. */
		b64_json?: string | null;
		/** The media type of the edited image. */
		mime_type?: string | null;
	}> | null;
	/** Usage details for the request. */
	usage?: {
		/** The request cost in USD ticks. */
		cost_in_usd_ticks?: number | null;
	} | null;
};

export type CometApiVideosGenerateHappyHorseHappyHorseVideoTask = {
	/** Task ID. Use this value with retrieve and content endpoints. */
	id?: string | null;
	/** Compatibility alias for id when present. */
	task_id?: string | null;
	/** Object type. Video tasks return video. */
	object?: string | null;
	/** Model ID used for the task. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed, failed, or error. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Task completion time as a Unix timestamp in seconds. This field appears on completed tasks. */
	completed_at?: number | null;
	/** Temporary video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: Record<string, CometApiJsonValue> | null;
};

export type CometApiVideosGenerateMiniMaxH3MiniMaxH3VideoTask = {
	/** Task ID. Use this value as task_id in retrieve and content requests. */
	id?: string | null;
	/** Compatibility alias for id. This field can be omitted from retrieve responses. */
	task_id?: string | null;
	/** Object type for the asynchronous video task. */
	object?: string | null;
	/** Model ID that the task uses. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed or failed. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Unix timestamp returned by the platform. Use status, not this field, to decide when polling can stop. */
	completed_at?: number | null;
	/** Result expiration time as a Unix timestamp in seconds when the task provides one. */
	expires_at?: number | null;
	/** Video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: {
		/** Human-readable failure description. */
		message?: string | null;
		/** Failure code when the task provides one. */
		code?: string | null;
	} | null;
};

export type CometApiVideosGenerateOmniJsonOmniVideoTask = {
	/** Task ID. Use this value with retrieve and content endpoints. */
	id?: string | null;
	/** Compatibility alias for id when present. */
	task_id?: string | null;
	/** Object type. Video tasks return video. */
	object?: string | null;
	/** Model ID used for the task. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed, failed, or error. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Task completion time as a Unix timestamp in seconds. This field appears on completed tasks. */
	completed_at?: number | null;
	/** Temporary video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: {
		/** Provider or CometAPI error code. */
		code?: string | null;
		/** Human-readable failure reason. */
		message?: string | null;
		/** Error category when returned. */
		type?: string | null;
	} | null;
};

export type CometApiVideosGenerateOmniOmniVideoTask = {
	/** Task ID. Use this value with retrieve and content endpoints. */
	id?: string | null;
	/** Compatibility alias for id when present. */
	task_id?: string | null;
	/** Object type. Video tasks return video. */
	object?: string | null;
	/** Model ID used for the task. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed, failed, or error. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Task completion time as a Unix timestamp in seconds. This field appears on completed tasks. */
	completed_at?: number | null;
	/** Temporary video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: {
		/** Provider or CometAPI error code. */
		code?: string | null;
		/** Human-readable failure reason. */
		message?: string | null;
		/** Error category when returned. */
		type?: string | null;
	} | null;
};

export type CometApiVideosGenerateSeedanceCreateVideoResponse = {
	/** Task id. Use it as the path parameter for GET /v1/videos/{id}. */
	id?: string | null;
	/** Alias of id returned for compatibility. The value matches id. */
	task_id?: string | null;
	/** Object type, always video. */
	object?: string | null;
	/** Echo of the requested model id. */
	model?: string | null;
	/** Initial task status. Newly created tasks are returned as queued. */
	status?: string | null;
	/** Completion percentage. 0 at creation. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
};

export type CometApiVideosGenerateVeoVeoVideoTask = {
	/** Task ID. Use this value with retrieve and content endpoints. */
	id?: string | null;
	/** Compatibility alias for id when present. */
	task_id?: string | null;
	/** Object type. Video tasks return video. */
	object?: string | null;
	/** Model ID used for the task. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed, failed, or error. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Task completion time as a Unix timestamp in seconds. This field appears on completed tasks. */
	completed_at?: number | null;
	/** Temporary video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: Record<string, CometApiJsonValue> | null;
};

export type CometApiVideosGenerateViduViduVideoTask = {
	/** Task ID. Use this value with retrieve and content endpoints. */
	id?: string | null;
	/** Compatibility alias for id when present. */
	task_id?: string | null;
	/** Object type. Video tasks return video. */
	object?: string | null;
	/** Model ID used for the task, such as viduq3-turbo or viduq4-preview. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed, failed, or error. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Task completion time as a Unix timestamp in seconds. This field appears on completed tasks. */
	completed_at?: number | null;
	/** Temporary video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: Record<string, CometApiJsonValue> | null;
};

export type CometApiVideosGenerateWanWanVideoTask = {
	/** Task ID. Use this value with retrieve and content endpoints. */
	id?: string | null;
	/** Compatibility alias for id when present. */
	task_id?: string | null;
	/** Object type. Video tasks return video. */
	object?: string | null;
	/** Model ID used for the task. */
	model?: string | null;
	/** Task lifecycle status. Poll until the value is completed, failed, or error. */
	status?: string | null;
	/** Task progress as a coarse percentage. */
	progress?: number | null;
	/** Task creation time as a Unix timestamp in seconds. */
	created_at?: number | null;
	/** Task completion time as a Unix timestamp in seconds. This field appears on completed tasks. */
	completed_at?: number | null;
	/** Temporary video delivery URL. This field appears on completed tasks. */
	video_url?: string | null;
	/** Failure details. This field appears when the task fails. */
	error?: Record<string, CometApiJsonValue> | null;
};

export type CometApiOperationInputs = {
	'assets.upload': {
		/** Active CometAPI group ID. */
		group_id: string;
		/** Asset media type. */
		asset_type: 'image' | 'video' | 'audio';
		/** Optional asset name. */
		name?: string;
		/** Local file source. */
		file?: FileInput;
		/** Public HTTPS source URL. */
		url?: string;
		/** Base64 or data URI source. */
		data?: string;
	};
	'images.editGrok': {
		/** The Grok image model ID. See the [Models page](/overview/models) for available model IDs. */
		model: 'grok-imagine-image' | 'grok-imagine-image-quality';
		/** A text instruction that describes the requested edit. */
		prompt: string;
		/** One source image. Use this field instead of `images`. */
		image?: CometApiImagesEditGrokImageInputInput;
		/** Two or three source images. Use this field instead of `image`. */
		images?: Array<CometApiImagesEditGrokImageInputInput>;
		/** The number of edited images to generate. Use an integer from 1 through 10. */
		n?: number;
		/** The output shape for a multi-image edit. */
		aspect_ratio?:
			| '1:1'
			| '3:4'
			| '4:3'
			| '16:9'
			| '2:3'
			| '3:2'
			| '9:19.5'
			| '19.5:9'
			| '9:20'
			| '20:9'
			| '1:2';
		/** The requested output resolution. */
		resolution?: '1k' | '2k';
		/** The image representation in each response item. Use `url` for a temporary download URL or `b64_json` for Base64-encoded image bytes. */
		response_format?: 'url' | 'b64_json';
	};
	'videos.generateHappyHorse': {
		/** HappyHorse model ID for this endpoint. */
		model: 'happyhorse-1.0' | 'happyhorse-1.1';
		/** Text prompt that describes the video to generate. For image inputs, describe the motion and visual details to preserve. */
		prompt: string;
		/** Requested clip duration in whole seconds. Send an integer from 3 through 15 as a form field. The default is 5. */
		seconds?: number;
		/** Output size as an exact WxH value. Use one of the documented size values for the selected HappyHorse model. For first-frame requests, size selects the resolution tier; the image determines the framing and aspect ratio. */
		size?: string;
		/** Reference images for reference-to-video. Send 1–9 publicly accessible HTTPS image URLs or 1–9 uploaded image files by repeating input_reference once per image. Use only URLs or only files within this field; do not join URLs with commas. Reference images guide subjects and visual details.… */
		input_reference?: string | Array<string> | Array<FileInput>;
		/** Opening-frame image as one publicly accessible HTTPS URL or one image file. Send this field once, using either a URL or a file. Use JPEG, JPG, PNG, or WEBP images up to 20 MB. Do not combine first_frame with input_reference. */
		first_frame?: string | FileInput;
	};
	'videos.generateMiniMaxH3': {
		/** Model ID for the video task. Use minimax-h3 for 768P or 2K, or minimax-h3-max for 480P or 768P. Choose size from the matching model table. */
		model: 'minimax-h3' | 'minimax-h3-max';
		/** Text that describes the scene, motion, camera behavior, and visual details that the video should preserve. */
		prompt: string;
		/** Requested clip duration in whole seconds. Use an integer from 5 through 15. The default is 5. */
		seconds?: number;
		/** Requested size in WxH form. For text and reference-media requests, size selects the resolution tier and framing aspect ratio. With first or last frames, size selects the resolution tier. Use the matching model table: minimax-h3 uses 768P or 2K; minimax-h3-max uses 480P or 768P. For example, use… */
		size?: string;
		/** PNG or JPEG reference images. Repeat input_reference with one publicly accessible HTTPS image URL or uploaded image file per field. Send up to nine reference images, whether you use URLs or uploaded files. Use all URLs or all files within this field. Do not combine URLs into a comma-separated… */
		input_reference?: string | Array<string> | Array<FileInput>;
		/** Reference video inputs. Repeat reference_videos with a direct publicly accessible HTTPS MP4 URL or an uploaded MP4 file. Use only text values or only files within this field. Each uploaded file can be up to 50 MiB. Send no more than three video inputs. A complete data:video/mp4;base64,... URI is… */
		reference_videos?: Array<string | FileInput>;
		/** Reference audio inputs. Repeat reference_audios with a direct publicly accessible HTTPS MP3 URL or an uploaded MP3 file. Use only text values or only files within this field. Each uploaded file can be up to 15 MiB. Send no more than three audio inputs. Pair reference audio with at least one… */
		reference_audios?: Array<string | FileInput>;
		/** Opening frame input as one direct publicly accessible HTTPS PNG URL or one uploaded PNG file at or below 20 MiB (20 x 1024 x 1024 bytes). Do not combine frame fields with reference media fields. */
		first_frame?: string | FileInput;
		/** Optional ending frame input, used with first_frame, as one direct publicly accessible HTTPS PNG URL or one uploaded PNG file at or below 20 MiB (20 x 1024 x 1024 bytes). Do not combine frame fields with reference media fields. */
		last_frame?: string | FileInput;
	};
	'videos.generateOmni': {
		/** Omni model ID for this endpoint. Use omni-fast for text-to-video and image-to-video. */
		model: string;
		/** Text prompt that describes the video to generate. For image-to-video, focus on motion and name the reference content that should be preserved. */
		prompt: string;
		/** One PNG reference image uploaded as a multipart file. Optional for text-to-video and required for image-to-video. This contract does not define URL input, other image formats, multiple references, or a file-size limit. */
		input_reference?: FileInput;
		/** Requested clip duration in seconds. The completed video can use a different duration. */
		seconds?: string;
		/** Output aspect ratio preference. 16:9 and 9:16 are the most predictable; 1:1 can be accepted but may render as landscape. */
		aspect_ratio?: '16:9' | '9:16' | '1:1';
		/** Output resolution preference. Start with 720p. A request for 1080p can render at 720p. */
		resolution?: string;
	};
	'videos.generateOmniJson': {
		/** Omni model ID for video-to-video. Confirm that the model ID is visible to your API key with GET /v1/models. */
		model: string;
		/** Text instructions that describe the requested edit and the source content that the result should preserve. */
		prompt: string;
		/** Reference MP4 as a data URL. Prefix the MP4 file bytes encoded as base64 with data:video/mp4;base64,. This field determines the source video to edit. */
		video: string;
		/** Requested clip duration in seconds. Start with 4 for an inline MP4 edit. */
		seconds?: string;
		/** Output aspect ratio preference. 16:9 and 9:16 are the most predictable; 1:1 can be accepted but may render as landscape. */
		aspect_ratio?: '16:9' | '9:16' | '1:1';
		/** Output resolution preference. Start with 720p. 1080p can be accepted but current production output may normalize to 720p. */
		resolution?: string;
	};
	'videos.generateSeedance': {
		/** Text prompt that describes the video. Required. When using reference images, describe what each image should control, such as the subject from @Image1, the secondary object from @Image2, and the background or style from @Image3. Also state the action, camera motion, visual style, and scene. */
		prompt: string;
		/** Seedance model ID. Use one of the exact values below. Aliases such as seedance-mini are not accepted. */
		model:
			| 'seedance-2-5'
			| 'doubao-seedance-2-0'
			| 'doubao-seedance-2-0-fast'
			| 'doubao-seedance-2-0-mini'
			| 'doubao-seedance-1-5-pro'
			| 'doubao-seedance-1-0-pro';
		/** Video duration in seconds. Seedance 2.5 accepts 4 to 30. Seedance 2.0, Seedance 2.0 Fast, and Seedance 2.0 Mini accept 4 to 15. Seedance 1.5 Pro accepts 4 to 12, and Seedance 1.0 Pro accepts 2 to 10. The default is 5. */
		seconds?: number;
		/** Output size as an exact WxH value. For Seedance 2.5 text-to-video and image-to-video, use 854x480, 752x560, 640x640, 560x752, 480x854, or 992x432 for 480p; use 1280x720, 1112x834, 960x960, 834x1112, 720x1280, or 1470x630 for 720p. For Seedance 2.0 Mini, use 864x496, 752x560, 640x640, 560x752,… */
		size?: string;
		/** Reference images or a CometAPI character asset. Repeat input_reference with one publicly accessible HTTPS image URL, one uploaded image file, or one asset:// reference per field. Use only URLs, asset references, or files within a request. Keep each uploaded image at or below 20 MiB. Seedance… */
		input_reference?: string | Array<string> | Array<FileInput>;
		/** Reference video inputs for Seedance 2.0, Fast, Mini, and 2.5. Repeat reference_videos with a publicly accessible HTTPS MP4 URL or an uploaded MP4 file. Use only URLs or only files within this field. Each file can be up to 50 MiB. Seedance 2.0, Fast, and Mini allow up to three video inputs and 12… */
		reference_videos?: Array<string | FileInput>;
		/** Reference audio inputs for Seedance 2.0, Fast, Mini, and 2.5. Repeat reference_audios with a publicly accessible HTTPS MP3 URL or an uploaded MP3 file. Use only URLs or only files within this field. Each file can be up to 15 MiB. Seedance 2.0, Fast, and Mini allow up to three audio inputs and 12… */
		reference_audios?: Array<string | FileInput>;
	};
	'videos.generateVeo': {
		/** Veo 3.1 model ID. Use veo3.1-fast for the default route or veo3.1 when you specifically need the standard model. */
		model: 'veo3.1-fast' | 'veo3.1';
		/** Text prompt for the video job. */
		prompt: string;
		/** Requested clip duration in whole seconds. Send 4, 6, or 8 as a form field. */
		seconds?: 4 | 6 | 8;
		/** Supported WxH size values: 1280x720, 720x1280, 1920x1080, 3840x2160. Default is 1280x720. */
		size?: string;
		/** One image file that sets the opening frame for image-to-video. Send input_reference once with one file. Use prompt to describe the motion and camera behavior that follow. */
		input_reference?: FileInput;
	};
	'videos.generateVidu': {
		/** Vidu model ID for this route: viduq3 or viduq3-turbo for text-to-video and image-to-video, or viduq4-preview for image-to-video and reference-to-video. Choose an available model from the Models page. */
		model: string;
		/** Text prompt that describes the video to generate. For image-to-video, describe the motion and camera behavior that should animate the reference image. For viduq4-preview reference-to-video, refer to reference images as @1, @2, and so on, in the order of the input_reference fields. Up to 5000… */
		prompt: string;
		/** Requested clip duration in seconds, sent as an integer string. Use 1 through 16 for viduq3 and viduq3-turbo, or 3 through 16 for viduq4-preview. Default is 5. */
		seconds?: string;
		/** Output size as WxH. Supported WxH size values for viduq3 and viduq3-turbo: 960x528, 1280x720, 1920x1080. Supported WxH size values for viduq4-preview: 1280x720, 720x1280, 960x960, 1104x816, 816x1104. Default is 1280x720. For viduq4-preview reference-to-video, size sets the frame shape. For… */
		size?: string;
		/** Reference images. For Q3 image-to-video, upload one image file up to 20 MB. For viduq4-preview image-to-video, send one image file or one publicly accessible HTTPS image URL. For viduq4-preview reference-to-video, send 2-12 publicly accessible HTTPS image URLs by repeating input_reference once… */
		input_reference?: FileInput | string | Array<string>;
		/** Voice references for viduq4-preview reference-to-video. Send up to 3 publicly accessible HTTPS URLs of MP3 clips, each 3-12 seconds long, by repeating reference_audios once per clip. Send at least one input_reference image in the same request. */
		reference_audios?: string | Array<string>;
	};
	'videos.generateWan': {
		/** Wan model ID: wan2.6, wan2.7, wan3.0, or wan3.0-prime. Wan 3.0 and Wan 3.0 Prime use the same public request fields, task flow, and media limits; use the exact model ID wan3.0-prime when targeting Prime. Use wan2.6 for text or reference-video input. Use wan2.7 for text, image/video references,… */
		model: string;
		/** Text prompt that describes the video to generate. Describe the appearance and motion to preserve from references, or the transition between first_frame and last_frame. For wan2.6 video references, use @Video1, @Video2, and @Video3 in input order. */
		prompt: string;
		/** Requested output duration in whole seconds. Send an explicit integer. For wan2.6 reference-to-video, use 5 or 10; text-to-video also accepts 15. For wan2.7 reference-to-video, use 2 through 10; text and frame inputs accept 2 through 15. For wan3.0 and wan3.0-prime, use 2 through 30. Default is 5. */
		seconds?: number;
		/** Supported WxH size values. For wan3.0 and wan3.0-prime, 480p: 832x480, 480x832, 624x624, 704x528, 528x704; 720p: 1280x720, 720x1280, 960x960, 1088x832, 832x1088; 1080p: 1920x1080, 1080x1920, 1440x1440, 1632x1248, 1248x1632. For wan2.6: 1280x720, 720x1280, 1088x832, 832x1088, 1920x1080,… */
		size?: string;
		/** PNG or JPEG reference images for wan2.7, wan3.0, and wan3.0-prime. Repeat input_reference with one publicly accessible HTTPS image URL or uploaded image file per field. Use all URLs or all files within this field. Do not combine URLs into a comma-separated value. A single URL or file uses the… */
		input_reference?: string | Array<string> | Array<FileInput>;
		/** Reference videos for wan2.6, wan2.7, wan3.0, and wan3.0-prime. Repeat reference_videos with publicly accessible HTTPS URLs or uploaded MP4 files with H.264 video. Use one input type within this field: all URLs or all files. For wan2.6, send 1 to 3 clips, each 2 to 30 seconds and up to 30 MB,… */
		reference_videos?: Array<string | FileInput>;
		/** Reference audio for wan3.0 and wan3.0-prime, combined with image or video references. Repeat reference_audios with publicly accessible HTTPS MP3 URLs or uploaded MP3 files. Use one input type within this field: all URLs or all files. Send at most 5 audio references totaling at most 15 seconds,… */
		reference_audios?: Array<string | FileInput>;
		/** Opening frame for wan2.7, wan3.0, and wan3.0-prime, as one publicly accessible HTTPS PNG or JPEG URL or one uploaded PNG or JPEG file. Use first_frame alone or add last_frame to guide the ending. Submit frame inputs in a separate request from input_reference, reference_videos, and… */
		first_frame?: string | FileInput;
		/** Ending frame for wan2.7, wan3.0, and wan3.0-prime, as one publicly accessible HTTPS PNG or JPEG URL or one uploaded PNG or JPEG file. Use with first_frame to guide the ending. Submit frame inputs in a separate request from input_reference, reference_videos, and reference_audios. Omit for wan2.6.… */
		last_frame?: string | FileInput;
	};
	'assetGroups.create': {
		/** Group name. */
		name: string;
		/** Character type. */
		type: 'virtual' | 'real';
	};
	'assetGroups.get': {
		/** CometAPI group ID. */
		id: string;
	};
	'assetGroups.getVerification': {
		/** CometAPI group ID. */
		id: string;
		/** Unix timestamp from the signed verification URL. */
		expires: number;
		/** Signature from the signed verification URL. */
		signature: string;
	};
	'assetGroups.list': {
		/** Filter by group type. */
		type?: 'virtual' | 'real';
		/** Filter by group status. */
		status?: 'pending' | 'active' | 'expired';
	};
	'assetGroups.startVerification': {
		/** CometAPI group ID. */
		id: string;
		/** Unix timestamp from the signed verification URL. */
		expires: number;
		/** Signature from the signed verification URL. */
		signature: string;
	};
	'assets.create': {
		/** Active CometAPI group ID. */
		group_id: string;
		/** Asset media type. */
		asset_type: 'image' | 'video' | 'audio';
		/** Optional asset name. */
		name?: string;
		/** Public HTTPS source URL. */
		url?: string;
		/** Base64 or data URI source. */
		data?: string;
	};
	'assets.get': {
		/** CometAPI asset ID. */
		id: string;
	};
	'assets.list': {
		/** Filter by group ID. */
		group_id?: string;
		/** Filter by asset status. */
		status?: 'processing' | 'active' | 'failed';
	};
	'chat.create': {
		/** Model ID to use for this request. See the [Models page](/overview/models) for current options. */
		model: string;
		/** Conversation messages, including instructions, user input, assistant replies, and tool results. */
		messages: Array<{
			/** Message role. The GPT-6 Astra examples use developer for instructions, user for input, assistant for replies, and tool for function results. */
			role?: 'system' | 'user' | 'assistant' | 'tool' | 'developer';
			/** Message text, multimodal content parts, or null for an assistant message containing tool calls. */
			content?: (string | Array<Record<string, CometApiJsonValue>>) | null;
			/** For a tool result message, the ID of the assistant tool call being answered. */
			tool_call_id?: string;
			/** Tool calls from a previous assistant response. Preserve these when adding tool results to the conversation. */
			tool_calls?: Array<Record<string, CometApiJsonValue>>;
		}>;
		/** Use the default JSON response. */
		stream?: false;
		/** Sampling temperature. Omit this field for GPT-6 Astra. */
		temperature?: number;
		/** Nucleus sampling threshold. Omit this field for GPT-6 Astra. For sampling overrides, adjust either top_p or temperature. */
		top_p?: number;
		/** Number of completion choices to generate for each input message. Defaults to 1. */
		n?: number;
		/** Stop string or list of up to four strings, for models that support stop sequences. */
		stop?: string | Array<string>;
		/** Legacy output-token limit. Use max_completion_tokens for the GPT-6 Astra examples. */
		max_tokens?: number;
		/** Number between -2.0 and 2.0. Positive values penalize tokens based on whether they have already appeared, encouraging the model to explore new topics. */
		presence_penalty?: number;
		/** Number between -2.0 and 2.0. Positive values penalize tokens proportionally to how often they have appeared, reducing verbatim repetition. */
		frequency_penalty?: number;
		/** A JSON object mapping token IDs to bias values from -100 to 100. The bias is added to the model's logits before sampling. Values between -1 and 1 subtly adjust likelihood; -100 or 100 effectively ban or force selection of a token. */
		logit_bias?: Record<string, CometApiJsonValue>;
		/** A unique identifier for your end-user. Helps with abuse detection and monitoring. */
		user?: string;
		/** Maximum generated tokens, including visible output and reasoning. Leave enough room for both, as in the image-input example. */
		max_completion_tokens?: number;
		/** Specifies the output format. Use `{"type": "json_object"}` for JSON mode, or `{"type": "json_schema", "json_schema": {...}}` for strict structured output. */
		response_format?: {
			/** Output format type: `text` (default), `json_object`, or `json_schema`. */
			type?: 'text' | 'json_object' | 'json_schema';
			/** The JSON Schema definition. */
			json_schema?: Record<string, CometApiJsonValue>;
		};
		/** Function definitions for a model that supports tool calling on Chat Completions. The function example uses GPT-5.6 Sol; use Responses for GPT-6 Astra tool calls. */
		tools?: Array<{
			/** Tool type. Use `function`. */
			type?: 'function';
			/** The function definition the model may call. */
			function?: {
				/** Function name. The model repeats it inside `tool_calls` when it calls the tool. */
				name?: string;
				/** What the function does. The model uses this text to decide when to call it. */
				description?: string;
				/** JSON Schema object that describes the function arguments. */
				parameters?: Record<string, CometApiJsonValue>;
				/** If `true`, the model must produce arguments that exactly match the JSON Schema. */
				strict?: boolean;
			};
		}>;
		/** Controls how the model selects tools. `auto` (default): model decides. `none`: no tools. `required`: must call a tool. */
		tool_choice?: string | Record<string, CometApiJsonValue>;
		/** Return token log probabilities. Use gpt-4.1 as shown in the Logprobs example. */
		logprobs?: boolean;
		/** Number of most likely tokens to return at each position (0-20). Requires `logprobs` to be `true`. */
		top_logprobs?: number;
		/** Reasoning effort supported by the selected model. The GPT-6 Astra examples use low; the GPT-5.6 Sol function example uses none. See the model reference for other supported levels. */
		reasoning_effort?: string;
		/** Options for streaming. Only valid when `stream` is `true`. */
		stream_options?: {
			/** If true, includes usage stats in the final streaming chunk. */
			include_usage?: boolean;
		};
		/** Specifies the processing tier. */
		service_tier?: 'auto' | 'default' | 'flex' | 'priority';
	};
	'embeddings.create': {
		/** The embedding model to use. See the [Models page](/overview/models) for current embedding model IDs. */
		model: string;
		/** The text to embed. Can be a single string, an array of strings, or an array of token arrays. Each input must not exceed the model's maximum token limit (8,191 tokens for `text-embedding-3-*` models). */
		input: string | Array<string> | Array<Array<number>>;
		/** The format of the returned embedding vectors. `float` returns an array of floating-point numbers. `base64` returns a base64-encoded string representation, which can reduce response size for large batches. */
		encoding_format?: 'float' | 'base64';
		/** The number of dimensions for the output embedding vector. Only supported by `text-embedding-3-*` models. Reducing dimensions can lower storage costs while maintaining most of the embedding's utility. */
		dimensions?: number;
		/** A unique identifier for your end-user, which can help monitor and detect abuse. */
		user?: string;
	};
	'flux.generate': {
		/** FLUX.2 model ID in the URL path. Check `/v1/models` or the Models page for account availability. */
		model: string;
		/** Text prompt describing the image or reference-image edit. */
		prompt: string;
		/** Controls whether generation returns asynchronously. Set `false` to wait for the finished image and read `result.sample` from the successful response. Set `true` or omit this field to receive a task ID for polling. Use a JSON boolean, not a string. Do not combine `false` with `webhook_url` or… */
		async?: boolean;
		/** Public HTTPS URL of the first reference image. Replace the example URL with a publicly accessible image. This editing field is available for the FLUX.2 models covered by this reference. */
		input_image?: string;
		/** Public HTTPS URL of a second reference image for `flux-2-pro`. Replace the example URL and also send `input_image`. */
		input_image_2?: string;
		/** Optional seed value. A completed result can report the used seed; that field alone does not establish repeatable output. */
		seed?: number;
		/** Requested output width in pixels. Use a dimension supported by the selected model. */
		width?: number;
		/** Requested output height in pixels. Use a dimension supported by the selected model. */
		height?: number;
		/** Requested output image format supported by the selected model. The examples use `png`. */
		output_format?: string;
	};
	'flux.get': {
		/** Top-level task ID returned by the FLUX create endpoint. */
		id: string;
	};
	'gemini.generateContent': {
		/** The Gemini image model to use (for example, `gemini-nano-banana-3`, `gemini-nano-banana-2.1`, `gemini-3.1-flash-lite-image`, `gemini-3.1-flash-image`, or `gemini-3-pro-image`). See the [Models page](/overview/models) for current options. */
		model: string;
		/** Conversation turns. Each item has a `role` ("user" or "model") and `parts` array containing text and/or image data. */
		contents: Array<{
			/** Role of the message sender. */
			role?: 'user' | 'model';
			/** Content blocks — text prompts and/or inline image data. */
			parts?: Array<{
				/** Text content (prompt or instruction). */
				text?: string;
				/** Inline image data for image-to-image or multi-image input. */
				inline_data?: {
					/** MIME type of the image. */
					mime_type?: 'image/jpeg' | 'image/png' | 'image/webp';
					/** Raw Base64-encoded image data. Do not include the `data:image/...;base64,` prefix. */
					data?: string;
				};
			}>;
		}>;
		/** Controls generation behavior — output modalities, image resolution, background transparency, thinking, etc. */
		generationConfig?: {
			/** Output types to return. Use `["TEXT", "IMAGE"]` for mixed output, or `["IMAGE"]` to force image-only output. */
			responseModalities?: Array<'TEXT' | 'IMAGE'>;
			/** Image output configuration. */
			imageConfig?: {
				/** Output aspect ratio. Supported on all models: `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, and `21:9`. `gemini-nano-banana-3`, `gemini-nano-banana-2.1`, and `gemini-3.1-flash-image` also support `1:4`, `4:1`, `1:8`, and `8:1`. */
				aspectRatio?: string;
				/** Output resolution using uppercase `K`. `gemini-nano-banana-3` supports `1K`, `2K`, `4K`, and `8K`. `gemini-3.1-flash-image` and `gemini-3-pro-image` support up to `4K`; `gemini-2.5-flash-image` outputs 1024px. */
				imageSize?: '512px' | '1K' | '2K' | '4K' | '8K';
				/** Background transparency mode for `gemini-nano-banana-3`. Set `TRANSPARENT` to generate an RGBA PNG (`image/png`) with an alpha channel, `OPAQUE` for a solid background, or `AUTO` to let the model decide from the prompt. */
				background?: 'AUTO' | 'OPAQUE' | 'TRANSPARENT';
			};
			/** Controls the Thinking process on Gemini 3 and Nano Banana image models. */
			thinkingConfig?: {
				/** Thinking effort level. `gemini-nano-banana-3` and `gemini-nano-banana-2.1` support `MINIMAL`, `MEDIUM` (default), and `HIGH`. `gemini-3.1-flash-image` and `gemini-3.1-flash-lite-image` support `MINIMAL` (default) and `HIGH`; `gemini-3-pro-image` always uses high thinking. */
				thinkingLevel?: 'MINIMAL' | 'MEDIUM' | 'HIGH';
				/** Whether to include thought parts in the response. */
				includeThoughts?: boolean;
			};
		};
		/** Optional tools. Pass `[{"google_search": {}}]` to enable Google Search grounding for real-time information in generated images. */
		tools?: Array<{
			/** Enables Google Search grounding. */
			google_search?: Record<string, CometApiJsonValue>;
		}>;
	};
	'grokVideos.edit': {
		/** Edit instruction describing the change you want. */
		prompt: string;
		/** xAI video model id. */
		model?: string;
		/** Source video to edit. xAI documents an input limit of about 8.7 seconds. */
		video: {
			/** Reachable source MP4 URL. */
			url: string;
		};
		/** Optional output delivery configuration. */
		output?: Record<string, CometApiJsonValue>;
		/** Optional end-user identifier. */
		user?: string;
	};
	'grokVideos.generate': {
		/** The Grok video model ID. Send this field explicitly so the request uses Grok Imagine Video 1.5. */
		model: 'grok-imagine-video-1.5';
		/** A description of the scene, motion, and audio. Reference-to-video prompts can identify inputs with tags such as `<IMAGE_0>` and `<AUDIO_0>`. */
		prompt: string;
		/** The output duration in seconds. Use an integer from 1 through 15. */
		duration?: number;
		/** The output aspect ratio. Text-to-video uses `16:9` when omitted. Image-to-video uses the source image's aspect ratio when omitted. */
		aspect_ratio?: '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | '3:2' | '2:3';
		/** The output resolution. Reference-to-video requests support `480p` and `720p`; text-to-video and image-to-video also support `1080p`. */
		resolution?: '480p' | '720p' | '1080p';
		/** The source image for image-to-video. Do not combine this field with `reference_images` or `reference_audios`. */
		image?: {
			/** A public image URL or an image data URI such as `data:image/png;base64,<BASE64_IMAGE_DATA>`. */
			url: string;
		};
		/** Visual references for reference-to-video. Each item accepts a public image URL or image data URI. Do not combine this field with `image`. */
		reference_images?: Array<{
			/** A public image URL or an image data URI. */
			url: string;
		}>;
		/** Preset voice references for reference-to-video. Do not combine this field with `image`. */
		reference_audios?: Array<{
			/** The preset voice ID, such as `eve`. */
			voice_id: string;
		}>;
	};
	'grokVideos.get': {
		/** The deferred request ID returned by the create or edit endpoint. */
		request_id: string;
	};
	'images.edit': {
		/** Source image file. Start with one PNG or JPG input for the simplest flow. */
		image: FileInput;
		/** Edit instruction describing the change you want. */
		prompt: string;
		/** The image editing model to use. Choose a supported model from the [Models page](/overview/models). */
		model?: string;
		/** Optional PNG mask. Transparent areas mark the regions to edit. The mask dimensions must match the source image exactly. */
		mask?: FileInput;
		/** Number of edited images to return. */
		n?: string;
		/** Quality setting for models that support it. */
		quality?: 'high' | 'medium' | 'low';
		/** Requested response container when supported by the selected model. GPT image edit models return `data[].b64_json`; use `output_format` to choose the encoded image type. */
		response_format?: 'url' | 'b64_json';
		/** Encoded image type for GPT image edit results returned in `data[].b64_json`. For example, use `jpeg` for a JPEG payload. */
		output_format?: string;
		/** Requested output size when supported by the selected model. */
		size?: string;
	};
	'images.generate': {
		model:
			| string
			| 'grok-imagine-image'
			| 'grok-imagine-image-quality'
			| 'grok-imagine-image-2.0';
		prompt: string;
		n?: number;
		quality?: string | 'low' | 'medium';
		/** Planning effort before rendering for `gpt-image-2.6-sunburst` and `gpt-image-2.6-flare`, independent of `quality`. Defaults to `high` when omitted. Lower values run faster for simpler scenes; higher values help with dense text and complex layouts. */
		complexity?: 'low' | 'medium' | 'high';
		/** Background mode for the generated image. Set `transparent` to generate an isolated subject with no background fill; this requires `output_format` set to `png` or `webp`, and returns an error with `jpeg`. Set `opaque` for a solid background, or `auto` to let the model decide. Supported on… */
		background?: 'transparent' | 'opaque' | 'auto';
		/** Compression level for the output image, from 0 to 100. Applies when `output_format` is `webp` or `jpeg`. Lower values produce smaller files with more compression artifacts. */
		output_compression?: number;
		/** Content moderation level for GPT image models. `low` is less restrictive; `auto` is the default. */
		moderation?: 'low' | 'auto';
		/** Number of partial images to emit while a streaming response is in progress, from 0 to 3. Each partial image arrives as an `image_generation.partial_image` event before the final `image_generation.completed` event. Applies when `stream` is `true`. */
		partial_images?: number;
		size?: string;
		response_format?: 'url' | 'b64_json' | string;
		/** The encoded image type for GPT image model results: `png` (default), `jpeg`, or `webp`. `gpt-image-2.6-sunburst` and `gpt-image-2.6-flare` also support animated `gif` output. See the OpenAI image generation guide for current GPT image output controls. */
		output_format?: 'png' | 'jpeg' | 'webp' | 'gif';
		/** Number of animation frames when `output_format` is `gif` on `gpt-image-2.6-sunburst` and `gpt-image-2.6-flare`, from 2 to 16. Defaults to 9 when omitted. GIF output does not support `stream`, `partial_images`, or `output_compression`. */
		frame_count?: number;
		/** Delay per frame in milliseconds when `output_format` is `gif`, from 20 to 2000 (rounded to 10 ms). Defaults to 200 when omitted. */
		frame_duration_ms?: number;
		/** Use the default JSON response. */
		stream?: false;
		async?: boolean | true;
		/** The output shape. Use `auto` to let the model select the aspect ratio. */
		aspect_ratio?:
			| '1:1'
			| '3:4'
			| '4:3'
			| '9:16'
			| '16:9'
			| '2:3'
			| '3:2'
			| '9:19.5'
			| '19.5:9'
			| '9:20'
			| '20:9'
			| '1:2'
			| '2:1'
			| 'auto';
		/** The requested output resolution. Image 2.0 uses `1k` when this field is omitted. */
		resolution?: '1k' | '2k';
		/** Whether to request a visible watermark on the generated image. */
		watermark?: boolean;
	};
	'images.get': {
		/** Task ID returned in `data.task_id` by the async create request. */
		task_id: string;
	};
	'klingAudio.generateFromText': {
		/** Text prompt describing the audio to generate. Max 200 characters. */
		prompt: string;
		/** Duration of the generated audio in seconds. Range: 3.0–10.0, supports one decimal place. */
		duration: number;
		/** Optional user-defined task ID for your own tracking. Does not replace the system-generated task ID. Must be unique per account. */
		external_task_id?: string;
		/** Webhook URL for task status notifications. The server sends a callback when the task status changes. */
		callback_url?: string;
	};
	'klingAudio.generateFromVideo': {
		/** Optional user-defined task ID for your own tracking. Does not replace the system-generated task ID. Must be unique per account. */
		external_task_id?: string;
		/** Webhook URL for task status notifications. The server sends a callback when the task status changes. */
		callback_url?: string;
		/** ID of a Kling-generated video. Only videos created within the last 30 days with a duration of 3–20 seconds are supported. Mutually exclusive with `video_url` — exactly one must be provided. */
		video_id?: string;
		/** Accessible URL of the source video. Accepted formats: MP4, MOV. Max 100 MB, 720p or 1080p resolution, duration 3–20 seconds. Mutually exclusive with `video_id` — exactly one must be provided. */
		video_url?: string;
	};
	'klingAudio.synthesize': {
		/** Text to synthesize into speech. Max 1000 characters. */
		text: string;
		/** Voice preset ID. Determines the speaker voice used for synthesis. See the Kling documentation for available voice IDs and their supported languages. */
		voice_id: string;
		/** Language of the selected voice. Must match the language supported by the chosen `voice_id`. Values: `zh` (Chinese) or `en` (English). */
		voice_language: 'zh' | 'en';
		/** Speech rate multiplier. Range 0.8–2.0 (one decimal place). Values outside this range are clamped automatically. */
		voice_speed?: number;
	};
	'klingImages.expand': {
		/** Source image to expand. Image URL or raw Base64 string without a `data:` prefix. Supported formats: JPG, JPEG, PNG. Maximum 10 MB, minimum 300x300 px, aspect ratio between 1:2.5 and 2.5:1. */
		image: string;
		/** Upward expansion ratio as a multiple of the original image dimension. Range: 0-2. Send `0` for sides you do not want to expand. */
		up_expansion_ratio: number;
		/** Downward expansion ratio as a multiple of the original image dimension. Range: 0-2. Send `0` for sides you do not want to expand. */
		down_expansion_ratio: number;
		/** Leftward expansion ratio as a multiple of the original image dimension. Range: 0-2. Send `0` for sides you do not want to expand. */
		left_expansion_ratio: number;
		/** Rightward expansion ratio as a multiple of the original image dimension. Range: 0-2. Send `0` for sides you do not want to expand. */
		right_expansion_ratio: number;
		/** Optional text prompt to guide the expanded area content. Maximum 2500 characters. */
		prompt?: string;
		/** Number of expanded images to generate. Range: 1-9. */
		n?: number;
		/** Watermark options. */
		watermark_info?: {
			enabled?: boolean;
		};
		/** Webhook URL for task status notifications. */
		callback_url?: string;
		/** Optional user-defined task ID for your own tracking. Must be unique per account. */
		external_task_id?: string;
	};
	'klingImages.generate': {
		/** Kling image model variant. Use `kling-v3` for new requests. Omitting `model_name` uses the legacy CometAPI route default. */
		model_name?:
			| 'kling-v1'
			| 'kling-v1-5'
			| 'kling-v2'
			| 'kling-v2-1'
			| 'kling-v3';
		/** Text prompt describing the image to generate. Maximum 2500 characters. */
		prompt: string;
		/** Elements to exclude from the image. Maximum 2500 characters. Not supported when `image` is provided. */
		negative_prompt?: string;
		/** Reference image as a raw Base64 string without a `data:` prefix, or a public URL. Accepted formats: JPG, JPEG, PNG. Maximum 10 MB, minimum 300x300 px, aspect ratio between 1:2.5 and 2.5:1. */
		image?: string;
		/** Reference mode for legacy image-to-image requests when `image` is provided. */
		image_reference?: 'subject' | 'face';
		/** How closely the output follows the reference image. Range: 0-1. Used by legacy image-reference models. */
		image_fidelity?: number;
		/** Human-subject fidelity control. Range: 0-1. Used only by legacy subject-reference requests. */
		human_fidelity?: number;
		/** Optional Kling element references. The total count of element references and input images must not exceed 10. */
		element_list?: Array<{
			/** Kling element ID. */
			element_id: number;
		}>;
		/** Output resolution. Defaults to `1k`. */
		resolution?: '1k' | '2k';
		/** Number of images to generate. Range: 1-9. */
		n?: number;
		/** Output aspect ratio (width:height). */
		aspect_ratio?:
			| '16:9'
			| '9:16'
			| '1:1'
			| '4:3'
			| '3:4'
			| '3:2'
			| '2:3'
			| '21:9';
		/** Watermark options. */
		watermark_info?: {
			/** Whether to add the official watermark. */
			enabled?: boolean;
		};
		/** Webhook URL to receive task status updates when the task completes. */
		callback_url?: string;
		/** Optional user-defined task ID for your own tracking. Must be unique per account. */
		external_task_id?: string;
	};
	'klingImages.generateFromImages': {
		/** Model to use for multi-image generation. Use `kling-v2-1` for new requests; omitting the field uses the legacy route default. */
		model_name?: 'kling-v2' | 'kling-v2-1';
		/** Text prompt describing the desired output. Maximum 2500 characters. */
		prompt?: string;
		/** Elements to exclude from the image. Maximum 2500 characters. */
		negative_prompt?: string;
		/** Subject reference images. Minimum 1, maximum 4. */
		subject_image_list: Array<{
			/** Image URL or raw Base64 string without a `data:` prefix. Supported formats: JPG, JPEG, PNG. Maximum 10 MB, minimum 300x300 px, aspect ratio between 1:2.5 and 2.5:1. */
			subject_image: string;
		}>;
		/** Optional scene reference image. Image URL or raw Base64 string without a `data:` prefix. Supported formats: JPG, JPEG, PNG. Maximum 10 MB, minimum 300x300 px, aspect ratio between 1:2.5 and 2.5:1. */
		scene_image?: string;
		/** Optional style reference image. Image URL or raw Base64 string without a `data:` prefix. Supported formats: JPG, JPEG, PNG. Maximum 10 MB, minimum 300x300 px, aspect ratio between 1:2.5 and 2.5:1. */
		style_image?: string;
		/** Number of images to generate. Range: 1-9. */
		n?: number;
		/** Aspect ratio of the generated image. */
		aspect_ratio?:
			| '16:9'
			| '9:16'
			| '1:1'
			| '4:3'
			| '3:4'
			| '3:2'
			| '2:3'
			| '21:9';
		/** Watermark options. */
		watermark_info?: {
			enabled?: boolean;
		};
		/** Webhook URL for task status notifications. */
		callback_url?: string;
		/** Optional user-defined task ID for your own tracking. Must be unique per account. */
		external_task_id?: string;
	};
	'klingImages.generateOmni': {
		/** Optional model ID for this Omni Image request. Omit this field to use the route default. */
		model_name?: string;
		/** Text prompt for the generated image. The prompt can reference images with `<<<image_1>>>`, `<<<image_2>>>`, and matching indexes from `image_list`. Maximum length is 2,500 characters. */
		prompt: string;
		/** Reference images that the prompt can cite with `<<<image_1>>>`, `<<<image_2>>>`, and so on. Keep the total number of reference images within the provider limits for the selected model. */
		image_list?: Array<{
			/** Image URL or Base64 image string. Supported formats are JPG, JPEG, and PNG. The image file must be accessible, no larger than 10 MB, at least 300 px on each side, and between 1:2.5 and 2.5:1 aspect ratio. */
			image: string;
		}>;
		/** Requested output resolution. Use `1k`, `2k`, or `4k`; omitted requests use `1k`. */
		resolution?: '1k' | '2k' | '4k';
		/** Use `single` for a single-image task. */
		result_type?: 'single';
		/** Number of single-image results to generate. Range: 1 to 9. */
		n?: number;
		/** Requested output aspect ratio in width:height format. Use `auto` to let the provider choose from the prompt and references. */
		aspect_ratio?:
			| '16:9'
			| '9:16'
			| '1:1'
			| '4:3'
			| '3:4'
			| '3:2'
			| '2:3'
			| '21:9'
			| 'auto';
		/** Watermark options. When `enabled` is `true`, the task can return watermarked result URLs in addition to the original result URLs. */
		watermark_info?: {
			/** Whether to request watermarked result URLs. */
			enabled?: boolean;
		};
		/** Webhook URL that receives task status notifications when the task status changes. Omit this field to poll manually. */
		callback_url?: string;
		/** User-defined task ID for your own tracking. It does not replace the system-generated `task_id` and must be unique per account. */
		external_task_id?: string;
	};
	'klingImages.getOmni': {
		/** Task ID returned by `POST /kling/v1/images/omni-image`. */
		task_id: string;
	};
	'klingModelRoutes.controlMotion': {
		/** Kling motion-control model ID. */
		model: 'kling-3.0' | 'kling-2.6';
		/** Send a character image and motion reference video. Add a prompt item for scene guidance. */
		contents: Array<{
			type: 'prompt' | 'image' | 'video';
			text?: string;
			url?: string;
		}>;
		settings: CometApiApiVideoKlingModelRoutesMotionControlMotionControlSettingsInput;
		options?: CometApiApiVideoKlingModelRoutesMotionControlTaskOptionsInput;
	};
	'klingModelRoutes.generateFromImage': {
		/** Kling model ID. `kling-4.0` accepts 3-30 second durations and `middle_frame` inputs. `kling-3.0` supports 4k resolution. The 2.x models accept 5- or 10-second duration. */
		model:
			| 'kling-4.0'
			| 'kling-3.0-turbo'
			| 'kling-3.0'
			| 'kling-2.6'
			| 'kling-2.5-turbo';
		/** Image and text inputs exposed by the CometAPI route. Include a `first_frame` image. Add a `prompt` entry or a model-supported `last_frame` image when needed. */
		contents: Array<{
			/** Input role. Use `prompt` for motion text, `first_frame` for the source image, or `last_frame` for the target ending image. `kling-3.0-turbo` accepts `first_frame` only; `kling-2.5-turbo`, `kling-3.0`, and `kling-2.6` also support `last_frame`. For `kling-2.5-turbo` and `kling-2.6`, a… */
			type: 'prompt' | 'first_frame' | 'middle_frame' | 'last_frame';
			/** Motion description for a `prompt` entry. */
			text?: string;
			/** Public image URL or Base64-encoded JPG or PNG data for a frame entry. */
			url?: string;
		}>;
		settings?: CometApiApiVideoKlingModelRoutesImageToVideoVideoSettingsInput;
		options?: CometApiApiVideoKlingModelRoutesImageToVideoTaskOptionsInput;
	};
	'klingModelRoutes.generateFromText': {
		/** Kling model ID. `kling-4.0` accepts 3-30 second durations and the `21:9` ratio. `kling-3.0` supports 4k resolution. The 2.x models accept 5- or 10-second duration. */
		model:
			| 'kling-4.0'
			| 'kling-3.0-turbo'
			| 'kling-3.0'
			| 'kling-2.6'
			| 'kling-2.5-turbo';
		/** Text description of the video to generate. */
		prompt: string;
		settings?: CometApiApiVideoKlingModelRoutesTextToVideoVideoSettingsInput;
		options?: CometApiApiVideoKlingModelRoutesTextToVideoTaskOptionsInput;
	};
	'klingModelRoutes.generateOmni': {
		/** Kling Omni model ID. The selected model controls resolution, duration, and audio choices. `kling-4.0` adds the `adaptive` ratio and the `middle_frame` input role. */
		model: 'kling-4.0' | 'kling-3.0-omni' | 'kling-o1';
		/** Video input items. Send a prompt item for text-only generation. */
		contents: Array<CometApiApiVideoKlingModelRoutesOmniVideoContentItemInput>;
		settings?: CometApiApiVideoKlingModelRoutesOmniVideoOmniSettingsInput;
		options?: CometApiApiVideoKlingModelRoutesOmniVideoTaskOptionsInput;
	};
	'klingModelRoutes.get': {
		/** Task ID from the `data.id` field of a creation response. This CometAPI route documents one `task_ids` value per request. */
		task_ids: string;
	};
	'klingTasks.get': {
		/** Resource type. One of: `images`, `videos`, `audio`. */
		action: 'images' | 'videos' | 'audio';
		/** Sub-action matching the resource type. For `images`: `generations`, `kolors-virtual-try-on`. For `videos`: `text2video`, `image2video`, `motion-control`, `lip-sync`, `effects`, `multi-image2video`, `multi-elements`. For `audio`: `text-to-audio`, `video-to-audio`. */
		action2:
			| 'generations'
			| 'kolors-virtual-try-on'
			| 'text2video'
			| 'image2video'
			| 'motion-control'
			| 'lip-sync'
			| 'effects'
			| 'multi-image2video'
			| 'multi-elements'
			| 'text-to-audio'
			| 'video-to-audio';
		/** Task ID */
		task_id: string;
	};
	'klingVideos.addSelection': {
		/** Selection session id returned by init-selection. Follow-up calls must use the same account and exact session id. */
		session_id: string;
		/** Frame number Supports adding up to 10 marked frames, meaning video selections can be marked based on a maximum of 10 frames. Only 1 frame can be marked at a time. */
		frame_index: number;
		/** Click coordinates, represented by x and y. Value range: [0,1], expressed as a percentage; [0,1] represents the top-left corner of the frame. Supports adding multiple marked points simultaneously, with a maximum of 10 points per frame. */
		points: Array<{
			x?: number;
			y?: number;
		}>;
	};
	'klingVideos.animateAvatar': {
		/** Avatar image URL or base64 image string. Use an image that meets Kling pixel requirements; very small thumbnails are rejected. */
		image: string;
		/** Prompt describing the desired avatar performance. */
		prompt: string;
		/** Audio id from a prior Kling audio task. */
		audio_id?: string;
		/** Public audio URL when you provide your own audio. */
		sound_file?: string;
		/** Optional prior task id associated with the referenced audio asset. */
		task_id?: string;
		/** Generation mode. Use `std` or `pro`; omitted requests use `std`. */
		mode?: 'std' | 'pro';
	};
	'klingVideos.applyEffects': {
		/** Kling preset effect scene. Single-image effects use `input.image`; two-person interaction effects use `input.images` with exactly two images. */
		effect_scene: string;
		/** Effect-specific input payload. Single-image scenes require `image` and `duration`; two-person interaction scenes require exactly two `images` and `duration`. */
		input: {
			/** Model variant for two-person interaction effects. Omit to use the route default. */
			model_name?: string;
			/** Generation mode for effects that support it. Use `std` or `pro`. */
			mode?: 'std' | 'pro';
			/** Image URL or base64 image string for single-image effects. Use an image that meets Kling pixel requirements. */
			image?: string;
			/** Exactly two image URLs or base64 image strings for two-person interaction effects. Each image must meet Kling pixel requirements. */
			images?: Array<string>;
			/** Effect video length in seconds. Use `5` or `10` when the selected scene supports both. */
			duration?: '5' | '10';
		};
		/** Webhook URL for task status notifications. The server sends a callback when the task status changes. */
		callback_url?: string;
		/** Optional user-defined task ID for your own tracking. Does not replace the system-generated task ID. Must be unique per account. */
		external_task_id?: string;
	};
	'klingVideos.clearSelection': {
		/** Session id returned by the video initialization endpoint. */
		session_id: string;
	};
	'klingVideos.controlMotion': {
		/** Model ID for this compatible Motion Control request. Omit this field to use `kling-v2-6`. The `kling-v3` value keeps this compatible request shape; it does not select the separate Kling 3.0 path-version contract. */
		model_name?: 'kling-v2-6' | 'kling-v3';
		/** Character image as a public URL or a raw Base64 string. Send raw Base64 without a `data:image/...;base64,` prefix; data-URI input is outside the compatible contract. Supported formats are JPG, JPEG, and PNG. The image must be 10 MB or smaller. Its width and height must each be from 300 through… */
		image_url: string;
		/** Public reference motion video URL. Use an MP4 or MOV file that is 100 MB or smaller. The short edge must be at least 340 pixels, and the long edge must not exceed 3850 pixels. The video must be at least 3 seconds long. The maximum duration depends on `character_orientation`. */
		video_url: string;
		/** Optional text field in the compatible request structure. Maximum 2500 characters. */
		prompt?: string;
		/** Compatible string enum. Accepted values are `yes` and `no`. Omitted requests use `yes`. */
		keep_original_sound?: 'yes' | 'no';
		/** Required compatible string enum. With `image`, the reference video can be 3 to 10 seconds long. With `video`, the reference video can be 3 to 30 seconds long. */
		character_orientation: 'image' | 'video';
		/** Both compatible models accept `std` and `pro`. Omitted requests use `std`. */
		mode?: 'std' | 'pro';
		/** Optional callback field in the compatible structure. Provide a URI, or omit the field or send an empty string when no callback URI is configured. */
		callback_url?: string | '';
		/** Optional ID for correlation in your application. The value must be unique for your account. Store the returned `task_id` for CometAPI status queries. */
		external_task_id?: string;
		/** Optional compatible Element structure. Provide at most one object, and combine this field only with `character_orientation: video`. */
		element_list?: Array<{
			/** Kling Element ID in the compatible structure. */
			element_id: number;
		}>;
		/** Optional compatible watermark structure. */
		watermark_info?: {
			/** Boolean flag in the compatible watermark structure. */
			enabled: boolean;
		};
	};
	'klingVideos.deleteSelection': {
		/** Selection session id returned by init-selection. Follow-up calls must use the same account and exact session id. */
		session_id: string;
		/** Frame index where the selected point set applies. */
		frame_index: number;
		/** Points to delete from the current selection. */
		points: Array<{
			/** Horizontal coordinate as a 0-1 frame percentage. */
			x: number;
			/** Vertical coordinate as a 0-1 frame percentage. */
			y: number;
		}>;
	};
	'klingVideos.editElements': {
		/** Selection session id returned by init-selection. Follow-up calls must use the same account and exact session id. */
		session_id: string;
		/** Editing operation for the selected video region. Use `addition` to add an element, `swap` to replace a selected element, or `removal` to remove it. */
		edit_mode: 'addition' | 'swap' | 'removal';
		/** Instruction describing the desired edit. Reference the source video as `<<<video_1>>>` and any reference image as `<<<image_1>>>`. */
		prompt: string;
		/** Kling model variant for the final edit task. Omit to use `kling-v1-6`. */
		model_name?: 'kling-v1-6';
		/** Image references used by `addition` and `swap` tasks. Omit this field for `removal` tasks. */
		image_list?: Array<{
			image: string;
		}>;
		/** Elements to avoid in the edited result. */
		negative_prompt?: string;
		/** Generation mode. Use `std` or `pro`. */
		mode?: 'std' | 'pro';
		/** Requested output duration in seconds. */
		duration?: string;
		/** Webhook URL to receive task status updates. */
		callback_url?: string;
		/** Custom task id for your own tracking. Must be unique per account. */
		external_task_id?: string;
	};
	'klingVideos.extend': {
		/** Parent Kling task id for the extension-compatible video being extended. */
		task_id: string;
		/** Video id from a parent task result. The source video must be extension-compatible; unsupported videos return HTTP 400. */
		video_id: string;
		/** Text prompt describing the desired motion for the extended segment. Maximum 500 characters. */
		prompt?: string;
		/** Webhook URL to receive task status updates when the task completes. */
		callback_url?: string;
		/** Elements to avoid in the extension. */
		negative_prompt?: string;
		/** Prompt adherence strength for the extension. Range: 0-1. */
		cfg_scale?: number;
	};
	'klingVideos.generateFromImage': {
		/** Text prompt describing the desired motion. Maximum 500 characters. */
		prompt?: string;
		/** Elements to exclude from the video. Maximum 200 characters. */
		negative_prompt?: string;
		/** Source image URL or base64 image string. Use an image that meets Kling pixel requirements; very small thumbnails are rejected. For base64 input, send the encoded image string as the field value. */
		image: string;
		/** Webhook URL to receive task status updates when the task completes. */
		callback_url?: string;
		/** Generation mode. `std` for standard (faster), `pro` for professional (higher quality). */
		mode?: 'std' | 'pro';
		/** Model ID for this image-to-video request. Use `kling-v3` for new requests. Use Omni model IDs only with the Omni Video endpoint. */
		model_name?:
			| 'kling-v1'
			| 'kling-v1-5'
			| 'kling-v1-6'
			| 'kling-v2-master'
			| 'kling-v2-1'
			| 'kling-v2-1-master'
			| 'kling-v2-5-turbo'
			| 'kling-v2-6'
			| 'kling-v3';
		/** Tail-frame reference image as a Base64 string or public URL. Same format requirements as `image`. Controls the last frame of the generated video. */
		image_tail?: string;
		/** Prompt adherence strength. Higher values follow the prompt more closely. Range: 0–1. */
		cfg_scale?: number;
		/** Output video length in seconds. Use `5` or `10`; omit to use `5`. */
		duration?: '5' | '10';
		/** Static brush mask image as a Base64 string or public URL. White areas are frozen in place during video generation. Must match the aspect ratio and resolution of the input image. */
		static_mask?: string;
		/** Optional motion masks. Each entry contains a mask image and an ordered trajectory list. */
		dynamic_masks?: Array<{
			/** Mask image URL or base64 string for the moving area. */
			mask: string;
			/** Trajectory points for the masked area. */
			trajectories: Array<{
				/** Horizontal coordinate. */
				x: number;
				/** Vertical coordinate. */
				y: number;
			}>;
		}>;
		/** Custom task id for your own tracking. Does not replace the system-generated task id but can be used to query tasks. Must be unique per user. */
		external_task_id?: string;
		/** Optional generated-audio switch for models that support video sound. Use `on` or `off`, or omit the field for the model default. */
		sound?: 'on' | 'off';
	};
	'klingVideos.generateFromImages': {
		/** Kling model variant for multi-image video. Omit to use `kling-v1-6`. */
		model_name?: 'kling-v1-6';
		/** Input image references. Provide 1 to 4 items that meet Kling pixel requirements; very small thumbnails are rejected. */
		image_list: Array<{
			/** Image URL or base64 image string. */
			image: string;
		}>;
		/** Text prompt describing the desired motion and scene. */
		prompt?: string;
		/** Elements to avoid in the generated video. */
		negative_prompt?: string;
		/** Generation mode. Use `std` or `pro`; omitted requests use `std`. */
		mode?: 'std' | 'pro';
		/** Output video length in seconds. Use `5` or `10`; omitted requests use `5`. */
		duration?: '5' | '10';
		/** Requested frame aspect ratio when the model needs an explicit frame shape. */
		aspect_ratio?: '16:9' | '9:16' | '1:1';
		/** Webhook URL to receive task status updates. */
		callback_url?: string;
		/** Custom task id for your own tracking. Must be unique per account. */
		external_task_id?: string;
	};
	'klingVideos.generateFromText': {
		/** Text prompt describing the video to generate. Maximum 500 characters. */
		prompt: string;
		/** Elements to exclude from the video. Maximum 200 characters. */
		negative_prompt?: string;
		/** Aspect ratio request. Typical rendered sizes are 1280x720 for 16:9, 720x1280 for 9:16, and 960x960 for 1:1. This endpoint does not expose an exact size field. */
		aspect_ratio?: '16:9' | '9:16' | '1:1';
		/** Webhook URL to receive task status updates when the task completes. */
		callback_url?: string;
		/** Model ID for this text-to-video request. Use an ordinary Kling video model ID; use Omni model IDs only with the Omni Video endpoint. */
		model_name?:
			| 'kling-v1'
			| 'kling-v1-6'
			| 'kling-v2-master'
			| 'kling-v2-1-master'
			| 'kling-v2-5-turbo'
			| 'kling-v2-6'
			| 'kling-v3';
		/** Prompt adherence strength. Higher values follow the prompt more closely. Range: 0–1. */
		cfg_scale?: number;
		/** Generation mode. `std` for standard (faster), `pro` for professional (higher quality). The default is `std`. */
		mode?: 'std' | 'pro';
		/** Output video length in seconds. Use `5` or `10`; omit to use `5`. */
		duration?: '5' | '10';
		/** Camera motion preset or manual configuration. Omit for automatic camera movement. */
		camera_control?: {
			/** Preset camera motion type. */
			type?:
				| 'simple'
				| 'down_back'
				| 'forward_up'
				| 'right_turn_forward'
				| 'left_turn_forward';
			/** Manual camera movement axes. Each value ranges from -10 to 10. */
			config?: {
				/** Horizontal dolly (truck). Negative = left, positive = right. Range: -10 to 10. */
				horizontal?: number;
				/** Vertical dolly (pedestal). Negative = down, positive = up. Range: -10 to 10. */
				vertical?: number;
				/** Horizontal rotation (pan). Negative = left, positive = right. Range: -10 to 10. */
				pan?: number;
				/** Vertical rotation (tilt). Negative = down, positive = up. Range: -10 to 10. */
				tilt?: number;
				/** Axial rotation (roll). Negative = counter-clockwise, positive = clockwise. Range: -10 to 10. */
				roll?: number;
				/** Zoom. Negative = zoom out, positive = zoom in. Range: -10 to 10. */
				zoom?: number;
			};
		};
		/** Custom task id for your own tracking. Does not replace the system-generated task id but can be used to query tasks. Must be unique per user. */
		external_task_id?: string;
		/** Optional generated-audio switch for models that support video sound. Use `on` or `off`, or omit the field for the model default. */
		sound?: 'on' | 'off';
	};
	'klingVideos.generateOmni': {
		/** Optional model ID for this Kling Omni video request. Omit this field to use the route default. */
		model_name?: string;
		/** Text prompt describing the desired video. Maximum length is 2,500 characters. When you send `image_list`, reference the image with `<<<image_1>>>`. */
		prompt: string;
		/** Optional first-frame image reference for image-referenced Omni generation. */
		image_list?: Array<{
			/** Image URL or Base64 image string. */
			image_url: string;
			/** Reference role for this image. Use `first_frame` for the first video frame. */
			type: 'first_frame';
		}>;
		/** Whether to generate audio with the video. Use `on` or `off`. */
		sound?: 'on' | 'off';
		/** Generation mode. Use `std` for standard generation or `pro` when the selected model supports the higher-quality mode. */
		mode?: 'std' | 'pro';
		/** Aspect ratio request for beta Kling Omni generation. The endpoint does not expose an exact size field; a 16:9 text-to-video request can render as 1920x1080. */
		aspect_ratio?: '16:9' | '9:16' | '1:1';
		/** Requested output length for text-to-video and first-frame image-reference workflows. Use `5` or `10` as a string. */
		duration?: '5' | '10';
		/** Watermark options. When `enabled` is `true`, the task can return watermarked result URLs in addition to original result URLs. */
		watermark_info?: {
			/** Whether to request watermarked result URLs. */
			enabled?: boolean;
		};
		/** Webhook URL for task status notifications. The server sends a callback when the task status changes. */
		callback_url?: string;
		/** Optional user-defined task ID for your own tracking. Does not replace the system-generated task ID. Must be unique per account. */
		external_task_id?: string;
	};
	'klingVideos.getOmni': {
		/** Task id returned by the Omni Video endpoint. */
		task_id: string;
	};
	'klingVideos.identifyFace': {
		/** Kling video id from a completed task. Send either video_id or video_url. */
		video_id?: string;
		/** Public MP4 or MOV URL. Send either video_id or video_url. */
		video_url?: string;
	};
	'klingVideos.initializeSelection': {
		/** Kling video id from a completed task. Send exactly one of video_id or video_url. */
		video_id?: string;
		/** Public MP4 or MOV URL. Send exactly one of video_id or video_url. */
		video_url?: string;
	};
	'klingVideos.previewSelection': {
		/** Session id returned by the video initialization endpoint. */
		session_id: string;
	};
	'klingVideos.recognizeImage': {
		/** Image to analyze. Accepts an image URL or raw Base64 string (no `data:` prefix). Supported formats: JPG, JPEG, PNG. Max 10 MB, minimum 300 px per side, aspect ratio between 1:2.5 and 2.5:1. */
		image: string;
	};
	'klingVideos.syncLips': {
		/** Session id returned by identify-face. */
		session_id: string;
		/** One or more face/audio mappings to synthesize. */
		face_choose: Array<{
			/** Face id returned by identify-face. */
			face_id: string;
			/** Audio id from a prior audio task. */
			audio_id?: string;
			/** Public audio URL when you provide your own audio. */
			sound_file?: string;
			/** Start time within the audio source, in milliseconds. */
			sound_start_time?: string;
			/** End time within the audio source, in milliseconds. The clipped segment must be at least 2000 ms and must not exceed the source audio duration. */
			sound_end_time?: string;
			/** Insertion time in the target video, in milliseconds. */
			sound_insert_time?: string;
			/** Volume for the inserted audio. */
			sound_volume?: number;
			/** Volume for the original video audio. */
			original_sound_volume?: number;
		}>;
		/** Webhook URL to receive task status updates. */
		callback_url?: string;
		/** Custom task id for your own tracking. Must be unique per account. */
		external_task_id?: string;
	};
	'messages.create': {
		/** Comma-separated feature identifiers required by a specific beta API feature. Omit this header for the examples on this page. */
		anthropic_beta?: string;
		/** The Claude model to use. See the [Models page](/overview/models) for available Claude model IDs. */
		model: string;
		/** Conversation history. Use user and assistant messages with text strings or content-block arrays. Return complete assistant content blocks when continuing a tool call. */
		messages: Array<{
			/** The role of the message author. */
			role: 'user' | 'assistant';
			/** The message content. Either a plain string or an array of content blocks for multimodal input. */
			content:
				| string
				| Array<{
						/** The content block type. */
						type?:
							| 'text'
							| 'image'
							| 'document'
							| 'thinking'
							| 'redacted_thinking'
							| 'tool_use'
							| 'tool_result'
							| 'server_tool_use'
							| 'web_fetch_tool_result'
							| 'web_search_tool_result';
						/** Text content (for `text` type blocks). */
						text?: string;
						/** Source data for `image` or `document` blocks. */
						source?: {
							/** Image source type: `url` for a public image URL, or `base64` for inline data. */
							type?: 'base64' | 'url';
							/** Image MIME type for base64 sources, such as `image/jpeg` or `image/png`. */
							media_type?: string;
							/** Base64-encoded image bytes when `type` is `base64`. */
							data?: string;
							/** Public HTTPS URL for the image or document. */
							url?: string;
						};
						/** Cache control for prompt caching. Set `{"type": "ephemeral"}` to cache this content block. */
						cache_control?: {
							/** Cache control type. Use `ephemeral`. */
							type?: 'ephemeral';
							/** Cache lifetime. Use 5m for five minutes or 1h for one hour. The default is 5m. */
							ttl?: '5m' | '1h';
						};
						/** The ID from a returned tool_use block. Preserve this value in assistant history. */
						id?: string;
						/** The function name in a tool_use block. */
						name?: string;
						/** Function arguments in a tool_use block. */
						input?: Record<string, CometApiJsonValue>;
						/** The ID of the tool_use block answered by this tool_result. */
						tool_use_id?: string;
						/** Tool result content: a string, an array of content blocks, or a server-tool result or error object. */
						content?:
							| string
							| Array<Record<string, CometApiJsonValue>>
							| Record<string, CometApiJsonValue>;
						/** Set true when a client tool_result reports a failed tool execution. */
						is_error?: boolean;
						/** Thinking content returned in an assistant block. Preserve it unchanged in conversation history. */
						thinking?: string;
						/** Thinking signature returned by the API. Preserve it unchanged with its thinking block. */
						signature?: string;
				  }>;
		}>;
		/** The maximum number of tokens to generate. The model may stop before reaching this limit. When using `thinking`, the thinking tokens count towards this limit. */
		max_tokens: number;
		/** System prompt providing context and instructions to Claude. Can be a plain string or an array of content blocks (useful for prompt caching). */
		system?:
			| string
			| Array<{
					/** Content block type, `text`. */
					type?: 'text';
					/** System prompt text for this block. */
					text?: string;
					/** Marks this system block as a prompt-cache breakpoint. */
					cache_control?: {
						/** Cache control type. Use `ephemeral`. */
						type?: 'ephemeral';
						/** Cache lifetime. Use 5m for five minutes or 1h for one hour. The default is 5m. */
						ttl?: '5m' | '1h';
					};
			  }>;
		/** Sampling temperature. The examples omit sampling overrides. */
		temperature?: number;
		/** Nucleus sampling threshold. The examples omit sampling overrides. */
		top_p?: number;
		/** Limits sampling to the k most likely tokens. The examples omit sampling overrides. */
		top_k?: number;
		/** Use the default JSON response. */
		stream?: false;
		/** Custom strings that cause the model to stop generating when encountered. The stop sequence is not included in the response. */
		stop_sequences?: Array<string>;
		/** Thinking configuration. The adaptive example uses type adaptive and sets output_config.effort separately. */
		thinking?: {
			/** Thinking mode. Use adaptive for the example on this page. Other values depend on the selected model. */
			type?: 'adaptive' | 'disabled' | 'enabled';
			/** Token budget for models that support manual thinking with type enabled. Omit this field when using type adaptive. */
			budget_tokens?: number;
			/** Controls visible thinking blocks on models that support display selection. `summarized` returns a readable thinking summary; `omitted` returns an empty thinking field with continuity metadata where applicable. */
			display?: 'summarized' | 'omitted';
		};
		/** Client tools define a name and input_schema. Server tools use a versioned type and name, such as the web_fetch and web_search examples on this page. */
		tools?: Array<{
			/** Tool name. The model repeats it in `tool_use` blocks when it calls the tool. */
			name?: string;
			/** A description of what the tool does. */
			description?: string;
			/** JSON Schema defining the tool's input parameters. */
			input_schema?: Record<string, CometApiJsonValue>;
			/** Versioned server tool type. The basic examples use web_fetch_20250910 and web_search_20250305. */
			type?: string;
			/** Maximum uses of this server tool within one request. */
			max_uses?: number;
		}>;
		/** Controls how the model uses tools. */
		tool_choice?: {
			/** The tool choice mode: `auto` (model decides), `any` (must use a tool), `tool` (must use a specific tool), or `none` (no tools). */
			type?: 'auto' | 'any' | 'tool' | 'none';
			/** The specific tool name to use. Required when `type` is `tool`. */
			name?: string;
			/** If `true`, prevent the model from calling multiple tools in parallel. */
			disable_parallel_tool_use?: boolean;
		};
		/** Request metadata for tracking and analytics. */
		metadata?: {
			/** An external identifier for the user making the request. Used for abuse detection. */
			user_id?: string;
		};
		/** Configuration for reasoning effort and structured output. */
		output_config?: {
			/** Reasoning effort. The examples use low for a brief answer and xhigh with adaptive thinking. */
			effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
			/** Structured output configuration for supported models. See the [structured outputs documentation](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) for schema requirements. */
			format?: {
				/** Set json_schema to request output matching the supplied schema. */
				type: 'json_schema';
				/** JSON Schema that describes the requested output. */
				schema: Record<string, CometApiJsonValue>;
			};
		};
		/** The service tier to use. `auto` tries priority capacity first, `standard_only` uses only standard capacity. */
		service_tier?: 'auto' | 'standard_only';
	};
	'models.list': Record<string, never>;
	'moderation.create': {
		/** Required moderation model ID. Use `omni-moderation-latest` for text and image moderation unless you have a specific moderation model requirement. */
		model: string;
		/** Content to check. Use a string for one text input, an array of strings for batch text checks, or OpenAI-style multimodal parts such as text plus `image_url` when the selected model supports it. */
		input:
			| string
			| Array<string>
			| Array<
					| {
							/** Text input part. */
							type: 'text';
							/** Text to classify. */
							text: string;
					  }
					| {
							/** Image input part. */
							type: 'image_url';
							/** Image container for image input. Provide `url` with an HTTPS URL or a base64 data URL. */
							image_url: {
								/** Publicly downloadable image URL or base64 data URL. */
								url: string;
							};
					  }
			  >;
	};
	'replicate.createPrediction': {
		/** Replicate model id, for example `black-forest-labs/flux-schnell` or `black-forest-labs/flux-kontext-pro`. */
		models: string;
		/** Provider-specific model input. Keep all parameters inside this object. */
		input: {
			prompt: string;
			/** Common aspect ratios supported by many FLUX models, for example `1:1`, `16:9`, `9:16`, `3:2`, or `2:3`. */
			aspect_ratio?: string;
			output_format?: 'webp' | 'png' | 'jpg' | 'jpeg';
			output_quality?: number;
			/** Single reference image URL or provider-supported image input for edit or context-aware models such as `flux-kontext-pro`. */
			input_image?: string;
			/** Multiple reference images when the selected Replicate-compatible model supports them. */
			input_images?: Array<string>;
		};
	};
	'replicate.getPrediction': {
		/** Prediction id returned by the create endpoint. */
		id: string;
	};
	'responses.create': {
		/** Model ID to use for this request. See the [Models page](/overview/models) for current options. */
		model: string;
		/** Text, image, or file inputs to the model, used to generate a response. Can be a simple string for text-only input, or an array of input items for multimodal content (images, files) and multi-turn conversations. */
		input: string | Array<Record<string, CometApiJsonValue>>;
		/** A system (or developer) message inserted into the model's context. When used with `previous_response_id`, instructions from the previous response are not carried over — this makes it easy to swap system messages between turns. */
		instructions?: string;
		/** Whether to run the model response in the background. Background responses do not return output directly — you retrieve the result later via the response ID. */
		background?: boolean;
		/** Context management configuration for this request. Controls how the model manages context when the conversation exceeds the context window. */
		context_management?: Array<{
			/** The type of context management. */
			type?: string;
			/** The threshold at which context compaction is triggered. */
			compact_threshold?: number;
		}>;
		/** The conversation this response belongs to. Items from the conversation are prepended to `input` for context. Input and output items are automatically added to the conversation after the response completes. Cannot be used with `previous_response_id`. */
		conversation?: (string | Record<string, CometApiJsonValue>) | null;
		/** Additional output data to include in the response. Use this to request extra information that is not included by default. */
		include?: Array<
			| 'web_search_call.action.sources'
			| 'code_interpreter_call.outputs'
			| 'computer_call_output.output.image_url'
			| 'file_search_call.results'
			| 'message.input_image.image_url'
			| 'message.output_text.logprobs'
			| 'reasoning.encrypted_content'
		>;
		/** An upper bound for the number of tokens that can be generated for a response, including visible output tokens and reasoning tokens. */
		max_output_tokens?: number;
		/** The maximum number of total calls to built-in tools that can be processed in a response. This limit applies across all built-in tool calls, not per individual tool. Any further tool call attempts by the model will be ignored. */
		max_tool_calls?: number;
		/** Set of up to 16 key-value pairs that can be attached to the response. Useful for storing additional information in a structured format. Keys have a maximum length of 64 characters; values have a maximum length of 512 characters. */
		metadata?: Record<string, string>;
		/** Whether to allow the model to run tool calls in parallel. */
		parallel_tool_calls?: boolean;
		/** An ID for a stored response that is accessible to the selected model and request context. Cannot be combined with conversation. The conversation-history example sends prior input and output items explicitly. */
		previous_response_id?: string;
		/** Reference to a prompt template and its variables. */
		prompt?: {
			/** The ID of the prompt template. */
			id?: string;
			/** Key-value pairs for template variables. */
			variables?: Record<string, string>;
			/** The version of the prompt template to use. */
			version?: string;
		};
		/** A key used to cache responses for similar requests, helping optimize cache hit rates. Replaces the deprecated `user` field for caching purposes. */
		prompt_cache_key?: string;
		/** Legacy prompt-cache retention setting. Refer to the selected model documentation for prompt_cache_options and supported retention settings. */
		prompt_cache_retention?: 'in_memory' | '24h';
		/** Reasoning configuration for the selected model. */
		reasoning?: {
			/** Model-dependent reasoning effort. The examples use low for general tasks and high for the reasoning example. See the selected model reference for supported levels. */
			effort?: string;
			/** Deprecated alias. Use summary for a reasoning summary when supported. */
			generate_summary?: 'auto' | 'concise' | 'detailed';
			/** Request a summary of the model reasoning when supported by the selected model. */
			summary?: 'auto' | 'concise' | 'detailed';
		};
		/** A stable identifier for your end-users, used to help detect policy violations. Should be a hashed username or email — do not send identifying information directly. */
		safety_identifier?: string;
		/** Specifies the processing tier for the request. When set, the response will include the actual `service_tier` used. - `auto`: Uses the tier configured in project settings (default behavior). - `default`: Standard pricing and performance. - `flex`: Flexible processing with potential cost savings.… */
		service_tier?: 'auto' | 'default' | 'flex' | 'priority';
		/** Request response storage for later retrieval, when supported by the selected model and request context. */
		store?: boolean;
		/** Use the default JSON response. */
		stream?: false;
		/** Options for streaming responses. Only set this when `stream` is `true`. */
		stream_options?: {
			/** Whether to include obfuscation data in streaming events. */
			include_obfuscation?: boolean;
		};
		/** Sampling temperature. Omit this field for GPT-6 Astra. */
		temperature?: number;
		/** Configuration for text output. Use this to request structured JSON output via JSON mode or JSON Schema. */
		text?: {
			/** The format of the text output. */
			format?: {
				/** The output format type. `text` returns plain text, `json_object` returns valid JSON, `json_schema` returns JSON conforming to a provided schema. */
				type?: 'text' | 'json_object' | 'json_schema';
				/** Name of the output schema when type is json_schema. */
				name?: string;
				/** JSON Schema describing the requested output when type is json_schema. */
				schema?: Record<string, CometApiJsonValue>;
				/** Require the supported JSON Schema to be followed for a completed, non-refusal structured response. */
				strict?: boolean;
			};
			/** Controls the verbosity of the text output. */
			verbosity?: 'low' | 'medium' | 'high';
		};
		/** Controls how the model selects which tool(s) to call. - `auto` (default): The model decides whether and which tools to call. - `none`: The model will not call any tools. - `required`: The model must call at least one tool. - An object specifying a particular tool to use. */
		tool_choice?: string | Record<string, CometApiJsonValue>;
		/** Tools available to the model. This page demonstrates web_search and custom function tools. Other tool types require their own configuration; see the official tool reference. */
		tools?: Array<Record<string, CometApiJsonValue>>;
		/** Number of token alternatives to include for models supporting log probabilities. Requires message.output_text.logprobs in include. Omit for GPT-6 Astra. */
		top_logprobs?: number;
		/** Nucleus sampling threshold. Omit this field for GPT-6 Astra. For sampling overrides, adjust either top_p or temperature. */
		top_p?: number;
		/** The truncation strategy for handling inputs that exceed the model's context window. - `auto`: The model truncates the input by dropping items from the beginning of the conversation to fit. - `disabled` (default): The request fails with a 400 error if the input exceeds the context window. */
		truncation?: 'auto' | 'disabled';
		/** Deprecated. Use `safety_identifier` and `prompt_cache_key` instead. A stable identifier for your end-user. */
		user?: string;
	};
	'runway.animateCharacter': {
		/** Model ID for this request. */
		model: 'act_two';
		/** Character image or video to animate. Keep a recognizable face visible and inside the frame. */
		character:
			| {
					/** Media type of the character asset. */
					type: 'image';
					/** Character asset. Keep a recognizable face visible and inside the frame. Use an accessible HTTPS URL or a Base64 data URI with an encoded size of up to 5 MB. */
					uri: string;
			  }
			| {
					/** Media type of the character asset. */
					type: 'video';
					/** Character asset. Keep a recognizable face visible and inside the frame. Use an accessible HTTPS URL or a Base64 data URI with an encoded size of up to 5 MB. */
					uri: string;
			  };
		/** Reference video containing the performance to apply. The video must be 3 to 30 seconds long. */
		reference: {
			/** Media type of the performance reference. */
			type: 'video';
			/** Performance reference video, 3 to 30 seconds long. Use an accessible HTTPS URL or a Base64 data URI with an encoded size of up to 5 MB. */
			uri: string;
		};
		/** Set true to request body movements and gestures in addition to facial expressions. Omit to leave this option unspecified; false is treated as omission. */
		bodyControl?: boolean;
		/** Expression intensity from 1 through 5. Higher values request stronger expressions. Omit for 3; 0 is treated as omission. */
		expressionIntensity?: number;
		/** Sampling seed. Omit for a random seed; 0 is treated as omission. */
		seed?: number;
		/** Optional requested frame dimensions. */
		ratio?:
			| '1280:720'
			| '720:1280'
			| '960:960'
			| '1104:832'
			| '832:1104'
			| '1584:672';
		/** Content moderation settings. Omit to use the standard settings. */
		contentModeration?: {
			/** Public-figure detection threshold. Use auto for standard detection or low for less restrictive detection. */
			publicFigureThreshold: 'auto' | 'low';
		};
	};
	'runway.dubVoice': {
		/** Model ID for this request. */
		model: 'eleven_voice_dubbing';
		/** Audio input as an accessible HTTPS URL or base64 data URI. */
		audioUri: string;
		/** The target language code to dub the audio to (e.g., "es" for Spanish, "fr" for French). */
		targetLang:
			| 'en'
			| 'hi'
			| 'pt'
			| 'zh'
			| 'es'
			| 'fr'
			| 'de'
			| 'ja'
			| 'ar'
			| 'ru'
			| 'ko'
			| 'id'
			| 'it'
			| 'nl'
			| 'tr'
			| 'pl'
			| 'sv'
			| 'fil'
			| 'ms'
			| 'ro'
			| 'uk'
			| 'el'
			| 'cs'
			| 'da'
			| 'fi'
			| 'bg'
			| 'hr'
			| 'sk'
			| 'ta';
		/** Set true to use a generic voice instead of cloning the source voice. Omit or use false for the model default. */
		disableVoiceCloning?: boolean;
		/** Set true to remove background audio from the dubbed output. Omit or use false for the model default. */
		dropBackgroundAudio?: boolean;
		/** Number of speakers in the source audio. Supply a positive integer or omit it for automatic detection. */
		numSpeakers?: number;
	};
	'runway.generateFromImage': {
		/** Model ID for this request variant. */
		model: 'gen4.5' | 'gen4_turbo';
		promptText?: string;
		/** Image to use as the first frame. Supply a media URI or a one-item array with position set to first. */
		promptImage:
			| string
			| Array<{
					/** Source image as a public HTTPS URL or a Base64 image data URI. */
					uri: string;
					/** Frame position. Only the first frame is supported. */
					position: 'first';
			  }>;
		/** Optional sampling seed. Use a positive integer for an explicit seed. Omission or 0 selects a random seed. */
		seed?: number;
		/** Requested output dimensions, expressed as width:height. Choose a value listed for this model and endpoint. */
		ratio:
			| '1280:720'
			| '720:1280'
			| '1104:832'
			| '960:960'
			| '832:1104'
			| '1584:672';
		/** Requested video duration in whole seconds, from 2 through 10. */
		duration?: number;
		/** Optional content moderation settings. Omit the object to use standard moderation. */
		contentModeration?: {
			/** Use auto for standard moderation or low for less restrictive public-figure filtering. */
			publicFigureThreshold: 'auto' | 'low';
		};
		/** Output encoding. Omit for mp4 (H.264). prores returns MOV; png_sequence returns a PNG ZIP; sdr_rec709_10bit returns 10-bit Rec.709 HEVC. hdr10 and hlg return 10-bit HDR MP4; hdr_pq_12bit_master returns 12-bit HEVC MOV; hdr_prores returns HDR ProRes MOV. The HDR PNG/EXR sequence formats return… */
		outputFormat?:
			| 'mp4'
			| 'prores'
			| 'png_sequence'
			| 'hdr10'
			| 'hlg'
			| 'sdr_rec709_10bit'
			| 'hdr_pq_12bit_master'
			| 'hdr_prores'
			| 'hdr_png_sequence'
			| 'hdr_exr_sequence'
			| 'hdr_exr_acescg_sequence_1_3'
			| 'hdr_exr_acescg_sequence_2_0';
		/** Profile for outputFormat prores or hdr_prores. Omit for 4444 with prores, or 422 HQ with hdr_prores. hdr_prores accepts only 422, 422 HQ, or 4444. Omit this field for other formats. */
		proresProfile?:
			| '422'
			| '4444'
			| '422 Proxy'
			| '422 LT'
			| '422 HQ'
			| '4444 XQ';
	};
	'runway.generateFromText': {
		/** Model ID for this request variant. */
		model: 'gen4.5';
		/** Describe the requested scene or motion in 1 to 1,000 UTF-16 code units. */
		promptText: string;
		/** Requested output dimensions, expressed as width:height. Choose a value listed for this model and endpoint. */
		ratio: '1280:720' | '720:1280';
		/** Requested video duration in whole seconds, from 2 through 10. */
		duration: number;
		/** Optional sampling seed. Use a positive integer for an explicit seed. Omission or 0 selects a random seed. */
		seed?: number;
		/** Optional content moderation settings. Omit the object to use standard moderation. */
		contentModeration?: {
			/** Use auto for standard moderation or low for less restrictive public-figure filtering. */
			publicFigureThreshold: 'auto' | 'low';
		};
		/** Output encoding. Omit for mp4 (H.264). prores returns MOV; png_sequence returns a PNG ZIP; sdr_rec709_10bit returns 10-bit Rec.709 HEVC. hdr10 and hlg return 10-bit HDR MP4; hdr_pq_12bit_master returns 12-bit HEVC MOV; hdr_prores returns HDR ProRes MOV. The HDR PNG/EXR sequence formats return… */
		outputFormat?:
			| 'mp4'
			| 'prores'
			| 'png_sequence'
			| 'hdr10'
			| 'hlg'
			| 'sdr_rec709_10bit'
			| 'hdr_pq_12bit_master'
			| 'hdr_prores'
			| 'hdr_png_sequence'
			| 'hdr_exr_sequence'
			| 'hdr_exr_acescg_sequence_1_3'
			| 'hdr_exr_acescg_sequence_2_0';
		/** Profile for outputFormat prores or hdr_prores. Omit for 4444 with prores, or 422 HQ with hdr_prores. hdr_prores accepts only 422, 422 HQ, or 4444. Omit this field for other formats. */
		proresProfile?:
			| '422'
			| '4444'
			| '422 Proxy'
			| '422 LT'
			| '422 HQ'
			| '4444 XQ';
	};
	'runway.generateImage': {
		/** Model ID for this request variant. */
		model: 'gen4_image' | 'gen4_image_turbo';
		/** Describe the requested scene or motion in 1 to 1,000 UTF-16 code units. */
		promptText: string;
		/** Optional sampling seed. Use a positive integer for an explicit seed. Omission or 0 selects a random seed. */
		seed?: number;
		/** Requested output dimensions, expressed as width:height. Choose a value listed for this model and endpoint. */
		ratio:
			| '1024:1024'
			| '1080:1080'
			| '1168:880'
			| '1360:768'
			| '1440:1080'
			| '1080:1440'
			| '1808:768'
			| '1920:1080'
			| '1080:1920'
			| '2112:912'
			| '1280:720'
			| '720:1280'
			| '720:720'
			| '960:720'
			| '720:960'
			| '1680:720';
		referenceImages?: Array<{
			/** Source image as a public HTTPS URL or a Base64 image data URI. */
			uri: string;
			/** Optional lowercase reference label. Refer to it as @tag in promptText. */
			tag?: string;
		}>;
		/** Optional content moderation settings. Omit the object to use standard moderation. */
		contentModeration?: {
			/** Use auto for standard moderation or low for less restrictive public-figure filtering. */
			publicFigureThreshold: 'auto' | 'low';
		};
	};
	'runway.generateSound': {
		/** Model ID for this request. */
		model: 'eleven_text_to_sound_v2' | 'seed_audio';
		promptText: string;
		/** Sound effect duration in seconds, from 0.5 to 30. Fractional seconds are accepted. Omit this field to choose duration from the prompt. */
		duration?: number;
		/** Set true to request a sound effect that loops seamlessly. Defaults to false. */
		loop?: boolean;
		/** Up to three audio references. Refer to them in promptText as @Audio1, @Audio2, and @Audio3 in array order. */
		referenceAudios?: Array<string>;
		/** Relative speech speed: negative values slow speech, positive values speed it up. Omit or use 0 for normal speed. */
		speechRate?: number;
		/** Relative loudness: negative values reduce volume, positive values increase it. Omit or use 0 for normal loudness. */
		loudnessRate?: number;
		/** Pitch shift in semitones: negative values lower pitch, positive values raise it. Omit or use 0 for unchanged pitch. */
		pitchRate?: number;
		/** Output sample rate in Hz. */
		sampleRate?: 8000 | 16000 | 24000 | 32000 | 44100 | 48000;
		/** Output audio container/format. */
		outputFormat?: 'wav' | 'mp3' | 'ogg_opus';
	};
	'runway.get': {
		/** Task ID returned by a /runwayml/v1 creation request. */
		id: string;
	};
	'runway.isolateVoice': {
		/** Model ID for this request. */
		model: 'eleven_voice_isolation';
		/** Audio input as an accessible HTTPS URL or base64 data URI. */
		audioUri: string;
	};
	'runway.synthesizeSpeech': {
		/** Model ID for this request. */
		model: 'eleven_multilingual_v2' | 'eleven_v3' | 'eleven_v4' | 'seed_audio';
		promptText: string;
		voice?:
			| {
					/** Input type. Use runway-preset. */
					type: 'runway-preset';
					/** The preset voice ID to use for the generated speech. */
					presetId:
						| 'Maya'
						| 'Arjun'
						| 'Serene'
						| 'Bernard'
						| 'Billy'
						| 'Mark'
						| 'Clint'
						| 'Mabel'
						| 'Chad'
						| 'Leslie'
						| 'Eleanor'
						| 'Elias'
						| 'Elliot'
						| 'Grungle'
						| 'Brodie'
						| 'Sandra'
						| 'Kirk'
						| 'Kylie'
						| 'Lara'
						| 'Lisa'
						| 'Malachi'
						| 'Marlene'
						| 'Martin'
						| 'Miriam'
						| 'Monster'
						| 'Paula'
						| 'Pip'
						| 'Rusty'
						| 'Ragnar'
						| 'Xylar'
						| 'Maggie'
						| 'Jack'
						| 'Katie'
						| 'Noah'
						| 'James'
						| 'Rina'
						| 'Ella'
						| 'Mariah'
						| 'Frank'
						| 'Claudia'
						| 'Niki'
						| 'Vincent'
						| 'Kendrick'
						| 'Myrna'
						| 'Tom'
						| 'Wanda'
						| 'Benjamin'
						| 'Kiana'
						| 'Rachel';
			  }
			| {
					/** Input type. Use reference-audio. */
					type: 'reference-audio';
					/** Audio input as an accessible HTTPS URL or base64 data URI. */
					audioUri: string;
			  };
		stability?: number;
		similarityBoost?: number;
		style?: number;
		speed?: number;
		useSpeakerBoost?: boolean;
		languageCode?: string;
		/** How to normalize spoken text, such as reading numbers as words: auto, on, or off. */
		applyTextNormalization?: 'auto' | 'on' | 'off';
		seed?: number;
		/** Text that comes before this request, so speech can continue from an earlier generation. */
		previousText?: string;
		/** Text that comes after this request, so speech can lead into a later generation. */
		nextText?: string;
		/** Relative speech speed: negative values slow speech, positive values speed it up. Omit or use 0 for normal speed. */
		speechRate?: number;
		/** Relative loudness: negative values reduce volume, positive values increase it. Omit or use 0 for normal loudness. */
		loudnessRate?: number;
		/** Pitch shift in semitones: negative values lower pitch, positive values raise it. Omit or use 0 for unchanged pitch. */
		pitchRate?: number;
		/** Output sample rate in Hz. */
		sampleRate?: 8000 | 16000 | 24000 | 32000 | 44100 | 48000;
		/** Output audio container/format. */
		outputFormat?: 'wav' | 'mp3' | 'ogg_opus';
	};
	'runway.transformSpeech': {
		/** Model ID for this request. */
		model: 'eleven_multilingual_sts_v2';
		/** Set true to remove background noise from the generated speech. Omit or use false for the model default. */
		removeBackgroundNoise?: boolean;
		/** Audio or video file containing the dialogue to convert. */
		media:
			| {
					/** Input type. Use audio. */
					type: 'audio';
					/** Audio input as an accessible HTTPS URL or base64 data URI. */
					uri: string;
			  }
			| {
					/** Input type. Use video. */
					type: 'video';
					/** Video input as an accessible HTTPS URL or base64 data URI. */
					uri: string;
			  };
		/** The voice to use for the generated speech. */
		voice: {
			/** Input type. Use runway-preset. */
			type: 'runway-preset';
			/** The preset voice ID to use for the generated speech. */
			presetId:
				| 'Maya'
				| 'Arjun'
				| 'Serene'
				| 'Bernard'
				| 'Billy'
				| 'Mark'
				| 'Clint'
				| 'Mabel'
				| 'Chad'
				| 'Leslie'
				| 'Eleanor'
				| 'Elias'
				| 'Elliot'
				| 'Grungle'
				| 'Brodie'
				| 'Sandra'
				| 'Kirk'
				| 'Kylie'
				| 'Lara'
				| 'Lisa'
				| 'Malachi'
				| 'Marlene'
				| 'Martin'
				| 'Miriam'
				| 'Monster'
				| 'Paula'
				| 'Pip'
				| 'Rusty'
				| 'Ragnar'
				| 'Xylar'
				| 'Maggie'
				| 'Jack'
				| 'Katie'
				| 'Noah'
				| 'James'
				| 'Rina'
				| 'Ella'
				| 'Mariah'
				| 'Frank'
				| 'Claudia'
				| 'Niki'
				| 'Vincent'
				| 'Kendrick'
				| 'Myrna'
				| 'Tom'
				| 'Wanda'
				| 'Benjamin'
				| 'Kiana'
				| 'Rachel';
		};
	};
	'runway.transformVideo': {
		/** Model ID for this request. */
		model: 'aleph2';
		/** Input video to edit, with a maximum duration of 30 seconds. Use an accessible HTTPS URL or a Base64 data URI with an encoded size of up to 5 MB. */
		videoUri: string;
		/** Optional instruction describing the edit, from 1 to 1,000 characters. Can be omitted when using keyframes. */
		promptText?: string;
		/** One to five timed guidance images. Each image uses exactly one of seconds or at. Omit when no guidance images are needed; an empty array or null is treated as omission. */
		keyframes?: Array<
			| {
					/** Guidance image for this point in the video. Use an accessible HTTPS URL or a Base64 data URI with an encoded size of up to 5 MB. */
					uri: string;
					/** Absolute timestamp from the start of the video, in seconds. */
					seconds: number;
					/** Edit window in whole seconds. The keyframe timestamp must be inside this window. Set a range on every keyframe or on none. */
					range?: {
						/** Inclusive start of the edit window, in whole seconds. */
						start_seconds: number;
						/** Exclusive end of the edit window, in whole seconds. Must exceed start_seconds. */
						end_seconds: number;
					};
			  }
			| {
					/** Guidance image for this point in the video. Use an accessible HTTPS URL or a Base64 data URI with an encoded size of up to 5 MB. */
					uri: string;
					/** Position as a fraction of the input video duration, from 0 through 1. */
					at: number;
					/** Edit window in whole seconds. The keyframe timestamp must be inside this window. Set a range on every keyframe or on none. */
					range?: {
						/** Inclusive start of the edit window, in whole seconds. */
						start_seconds: number;
						/** Exclusive end of the edit window, in whole seconds. Must exceed start_seconds. */
						end_seconds: number;
					};
			  }
		> | null;
		/** Target aspect ratio for expansion. The input video and keyframes are letterboxed to this shape before generation. */
		targetAspectRatio?:
			| '16:9'
			| '4:3'
			| '3:2'
			| '1:1'
			| '2:3'
			| '3:4'
			| '9:16'
			| '21:9';
		/** Deprecated aspect-ratio field. Use targetAspectRatio instead. */
		ratio?: string;
		/** Sampling seed. Omit for a random seed; 0 is treated as omission. */
		seed?: number;
		/** Output format: mp4 for H.264 MP4, prores for ProRes MOV, png_sequence for a ZIP of PNG frames, or sdr_rec709_10bit for 10-bit Rec.709 HEVC MP4. Omit for mp4. */
		outputFormat?: 'mp4' | 'prores' | 'png_sequence' | 'sdr_rec709_10bit';
		/** ProRes profile. Include only with outputFormat set to prores; omit for 4444. The 4444 and 4444 XQ profiles have an opaque alpha channel. */
		proresProfile?:
			| '422'
			| '4444'
			| '422 Proxy'
			| '422 LT'
			| '422 HQ'
			| '4444 XQ';
		/** Content moderation settings. Omit to use the standard settings. */
		contentModeration?: {
			/** Public-figure detection threshold. Use auto for standard detection or low for less restrictive detection. */
			publicFigureThreshold: 'auto' | 'low';
		};
	};
	'runway.upscale': {
		/** Model ID for this request. */
		model: 'magnific_video_upscaler_creative';
		/** Video to upscale, with a maximum duration of 30 seconds. Use an accessible HTTPS URL or a Base64 data URI with an encoded size of up to 5 MB. */
		videoUri: string;
		/** Target output resolution. Omit for 2k. */
		resolution?: '720p' | '1k' | '2k' | '4k';
		/** Amount of generated detail to add. Use 1 through 100 for an explicit setting. Omit to use the model default; 0 is treated as omission. */
		creativity?: number;
		/** Sharpness intensity. Use 1 through 100 for an explicit setting. Omit to use the model default; 0 is treated as omission. */
		sharpen?: number;
		/** Grain and texture enhancement intensity. Use 1 through 100 for an explicit setting. Omit to use the model default; 0 is treated as omission. */
		smartGrain?: number;
		/** Processing style: vivid emphasizes color and detail; natural favors faithful reproduction. */
		flavor?: 'vivid' | 'natural';
		/** Set true to request an increased output frame rate. Omit to leave this option unspecified; false is treated as omission. */
		fpsBoost?: boolean;
	};
	'speech.create': {
		/** The TTS model to use. Choose a current speech model from the [Models page](/overview/models). */
		model: string;
		/** The text to generate audio for. Maximum length is 4096 characters. */
		input: string;
		/** The voice to use for speech synthesis. */
		voice:
			| 'alloy'
			| 'ash'
			| 'ballad'
			| 'coral'
			| 'echo'
			| 'fable'
			| 'onyx'
			| 'nova'
			| 'sage'
			| 'shimmer';
		/** The audio output format. */
		response_format?: 'mp3' | 'opus' | 'aac' | 'flac' | 'wav' | 'pcm';
		/** The speed of the generated audio. Select a value between 0.25 and 4.0. */
		speed?: number;
	};
	'transcriptions.create': {
		/** The audio file to transcribe. Supported formats: flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav, webm. */
		file: FileInput;
		/** The speech-to-text model to use. Choose a current speech model from the [Models page](/overview/models). */
		model: string;
		/** The language of the input audio in ISO-639-1 format (e.g., `en`, `zh`, `ja`). Supplying the language improves accuracy and latency. */
		language?: string;
		/** Optional text to guide the model's style or continue a previous audio segment. The prompt should match the audio language. */
		prompt?: string;
		/** The output format for the transcription. */
		response_format?: 'json' | 'text' | 'srt' | 'verbose_json' | 'vtt';
		/** Sampling temperature between 0 and 1. Higher values produce more random output; lower values are more focused. When set to 0, the model auto-adjusts temperature using log probability. */
		temperature?: number;
	};
	'translations.create': {
		/** The audio file to translate. Supported formats: flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav, webm. */
		file: FileInput;
		/** The audio translation model to use. Choose a current speech model from the [Models page](/overview/models). */
		model: string;
		/** Optional text to guide the model's style or continue a previous audio segment. The prompt should be in English. */
		prompt?: string;
		/** The output format for the translation. */
		response_format?: 'json' | 'text' | 'srt' | 'verbose_json' | 'vtt';
		/** Sampling temperature between 0 and 1. Higher values produce more random output; lower values are more focused. When set to 0, the model auto-adjusts temperature using log probability. */
		temperature?: number;
	};
	'usage.get': Record<string, never>;
	'videos.download': {
		/** Task ID returned by POST /v1/videos. */
		task_id: string;
	};
	'videos.generate': {
		/** Model ID for this route. Use flux-3. */
		model: 'flux-3';
		/** Text that describes the scene, motion, camera behavior, and visual details that the video should preserve. */
		prompt: string;
		/** Requested clip duration in whole seconds. Set seconds explicitly to an integer from 5 through 20. */
		seconds?: number;
		/** Resolution preset in exact WxH form. Use 1280x720 for the 720p tier or 1920x1080 for the 1080p tier. Encoded dimensions can be codec-aligned; image-to-video framing can follow the reference image. */
		size?: '1280x720' | '1920x1080';
		/** Reference image URLs. Send one publicly accessible HTTPS image URL per input_reference field. For multiple images, repeat the field in keyframe order, up to 10 URLs. This field accepts URLs only. Keep it separate from first_frame and last_frame. */
		input_reference?: string | Array<string>;
		/** Opening-frame image as one publicly accessible HTTPS URL or one PNG or JPEG file. Keep each file at or below 20 MiB (20 × 1024 × 1024 bytes). Send the field once, using either a URL or a file. Pair with last_frame to set both boundaries. Keep frame inputs separate from input_reference. */
		first_frame?: string | FileInput;
		/** Closing-frame image as one publicly accessible HTTPS URL or one PNG or JPEG file. Keep each file at or below 20 MiB (20 × 1024 × 1024 bytes). Send the field once, using either a URL or a file. To specify the closing image through this endpoint, send last_frame together with first_frame. Keep… */
		last_frame?: string | FileInput;
	};
	'videos.get': {
		/** Task ID returned by POST /v1/videos. */
		task_id: string;
	};
};

export type CometApiOperationOutputs = {
	'assets.upload': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		data?: CometApiAssetsUploadAssetView | null;
	};
	'images.editGrok': CometApiImagesEditGrokImageResponse;
	'videos.generateHappyHorse': CometApiVideosGenerateHappyHorseHappyHorseVideoTask;
	'videos.generateMiniMaxH3': CometApiVideosGenerateMiniMaxH3MiniMaxH3VideoTask;
	'videos.generateOmni': CometApiVideosGenerateOmniOmniVideoTask;
	'videos.generateOmniJson': CometApiVideosGenerateOmniJsonOmniVideoTask;
	'videos.generateSeedance': CometApiVideosGenerateSeedanceCreateVideoResponse;
	'videos.generateVeo': CometApiVideosGenerateVeoVeoVideoTask;
	'videos.generateVidu': CometApiVideosGenerateViduViduVideoTask;
	'videos.generateWan': CometApiVideosGenerateWanWanVideoTask;
	'assetGroups.create': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		data?: CometApiApiVideoSeedanceCreateCharacterAssetGroupGroupView | null;
	};
	'assetGroups.get': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		data?: CometApiApiVideoSeedanceGetCharacterAssetGroupGroupView | null;
	};
	'assetGroups.getVerification': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		data?: CometApiApiVideoSeedanceGetCharacterAssetLivenessStatusLivenessStatus | null;
	};
	'assetGroups.list': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		/** Array of matching records. */
		data?: Array<CometApiApiVideoSeedanceListCharacterAssetGroupsGroupView> | null;
	};
	'assetGroups.startVerification': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		data?: CometApiApiVideoSeedanceActivateCharacterAssetLivenessSessionRef | null;
	};
	'assets.create': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		data?: CometApiApiVideoSeedanceUploadCharacterAssetAssetView | null;
	};
	'assets.get': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		data?: CometApiApiVideoSeedanceGetCharacterAssetAssetView | null;
	};
	'assets.list': {
		/** Whether the request succeeded. */
		success?: boolean | null;
		/** Status or error message. */
		message?: string | null;
		/** Array of matching records. */
		data?: Array<CometApiApiVideoSeedanceListCharacterAssetsAssetView> | null;
	};
	'chat.create': {
		/** Unique completion identifier. */
		id?: string | null;
		/** Object type. Non-streaming responses use `chat.completion`. */
		object?: string | null;
		/** Unix timestamp of creation. */
		created?: number | null;
		/** The model used (may include version suffix). */
		model?: string | null;
		/** Array of completion choices. */
		choices?: Array<{
			/** Index of this choice in the `choices` array. */
			index?: number | null;
			/** The assistant message generated by the model. */
			message?: {
				/** Role of the generated message, `assistant`. */
				role?: string | null;
				/** The generated text. null when the model calls tools. */
				content?: string | null;
				/** Refusal message if the model refused. */
				refusal?: string | null;
				/** Tool calls the model wants to make. */
				tool_calls?: Array<{
					/** Unique ID of the tool call. Send it back as `tool_call_id` with the tool result message. */
					id?: string | null;
					/** Tool call type, `function`. */
					type?: string | null;
					/** The function the model wants to call. */
					function?: {
						/** Name of the function to call. */
						name?: string | null;
						/** Function arguments as a JSON-encoded string. Parse before use; the model can produce invalid JSON. */
						arguments?: string | null;
					} | null;
				}> | null;
				/** Annotations attached to the message content, such as URL citations, when returned. */
				annotations?: Array<Record<string, CometApiJsonValue>> | null;
			} | null;
			/** Log probability details when the request sets `logprobs`; otherwise `null`. */
			logprobs?: Record<string, CometApiJsonValue> | null;
			/** Why generation stopped: `stop`, `length`, `tool_calls`, or `content_filter`. */
			finish_reason?: string | null;
		}> | null;
		/** Token accounting for this request. Billing uses these counts. */
		usage?: {
			/** Tokens in the input messages. */
			prompt_tokens?: number | null;
			/** Tokens generated in the completion, including reasoning tokens for reasoning models. */
			completion_tokens?: number | null;
			/** Sum of prompt and completion tokens. */
			total_tokens?: number | null;
			/** Breakdown of prompt token sources. */
			prompt_tokens_details?: {
				/** Prompt tokens served from the prompt cache. */
				cached_tokens?: number | null;
				/** Prompt tokens that came from audio input. */
				audio_tokens?: number | null;
			} | null;
			/** Breakdown of completion token usage. */
			completion_tokens_details?: {
				/** Tokens the model spent on internal reasoning. Billed as output tokens. */
				reasoning_tokens?: number | null;
				/** Completion tokens used for audio output. */
				audio_tokens?: number | null;
				/** Predicted-output tokens that matched the final output and were accepted. */
				accepted_prediction_tokens?: number | null;
				/** Predicted-output tokens that did not match the final output and were discarded. */
				rejected_prediction_tokens?: number | null;
			} | null;
		} | null;
		/** Service tier that processed the request, when returned. */
		service_tier?: string | null;
		/** Model configuration fingerprint, when returned. */
		system_fingerprint?: string | null;
	};
	'embeddings.create': {
		/** The object type, always `list`. */
		object?: string | null;
		/** An array of embedding objects, one per input text. When multiple inputs are provided, results are returned in the same order as the input. */
		data?: Array<{
			/** The object type, always `embedding`. */
			object?: string | null;
			/** The index of this embedding in the input array (starting from 0). */
			index?: number | null;
			/** The embedding vector as an array of floating-point numbers. The length depends on the model and `dimensions` parameter. */
			embedding?: Array<number> | string | null;
		}> | null;
		/** The model used to generate the embeddings. */
		model?: string | null;
		/** Token usage statistics for this request. */
		usage?: {
			/** The number of tokens in the input text(s). */
			prompt_tokens?: number | null;
			/** The total number of tokens processed (same as `prompt_tokens` for embeddings). */
			total_tokens?: number | null;
		} | null;
	};
	'flux.generate': {
		/** Task ID to pass to `GET /flux/v1/get_result?id=...`. */
		id?: string | null;
		/** Task state. A successful synchronous response returns `Ready`. An asynchronous submission can return `Pending` while generation continues. */
		status?: string | null;
		/** Generation result. A successful synchronous response contains the finished image. An asynchronous submission can return an empty or null result. */
		result?: {
			/** Temporary URL of the generated image when the task is Ready. Download or transfer it promptly. */
			sample?: string | null;
			/** Seed reported for the completed generation when available. */
			seed?: number | null;
		} | null;
		/** Response-supplied convenience URL when returned. Clients should poll the documented CometAPI result route by the top-level `id`. */
		polling_url?: string | null;
		/** Numeric billing coefficient when returned. This field is not documented as a currency or credit amount. */
		cost?: number | null;
		/** Input image megapixels when returned. */
		input_mp?: number | null;
		/** Output image megapixels when returned. */
		output_mp?: number | null;
		/** Task progress when returned. */
		progress?: number | null;
		/** Additional task details when returned. */
		details?: CometApiJsonValue | null;
		/** Task preview data when returned. */
		preview?: CometApiJsonValue | null;
	};
	'flux.get': {
		/** FLUX task ID. */
		id?: string | null;
		/** Task state. `Ready` is successful. Known failure states include `Error`, `Failed`, `Failure`, `Task not found`, `Request Moderated`, and `Content Moderated`. */
		status?: string | null;
		/** Generation result. It can be null or omitted while the task is still running. */
		result?: {
			/** Seed reported for the completed generation when available. */
			seed?: number | null;
			/** Prompt reported for the completed generation when available. */
			prompt?: string | null;
			/** Temporary URL of the generated image. Download or transfer it promptly. */
			sample?: string | null;
			/** Provider task start time when returned. */
			start_time?: number | null;
		} | null;
		/** Task progress when returned. */
		progress?: number | null;
		/** Additional task details when returned. */
		details?: CometApiJsonValue | null;
		/** Task preview data when returned. */
		preview?: CometApiJsonValue | null;
	};
	'gemini.generateContent': {
		candidates?: Array<{
			content?: {
				/** Always `model` for responses. */
				role?: string | null;
				/** Response parts — may contain text, images, intermediate thought parts, or a mix of these. Skip image parts where `thought` is `true` when saving the final output. */
				parts?: Array<{
					/** Text content from the model. */
					text?: string | null;
					/** Generated image data. */
					inlineData?: {
						/** Image MIME type. `gemini-nano-banana-3` returns `image/jpeg` by default for opaque images and `image/png` when `imageConfig.background` is `TRANSPARENT`. */
						mimeType?: string | null;
						/** Base64-encoded image data. */
						data?: string | null;
					} | null;
					/** Whether this part is an intermediate thought part rather than final user-facing output. Skip generated image parts where this value is `true`. */
					thought?: boolean | null;
					/** Signature metadata for thought-related response parts. Do not use this as the primary final-image selector; use `thought !== true` and save the last remaining image part. */
					thoughtSignature?: string | null;
				}> | null;
			} | null;
			/** Reason generation stopped. */
			finishReason?: string | null;
			index?: number | null;
			safetyRatings?: Array<{
				category?: string | null;
				probability?: string | null;
			}> | null;
		}> | null;
		usageMetadata?: {
			promptTokenCount?: number | null;
			candidatesTokenCount?: number | null;
			totalTokenCount?: number | null;
			/** Token count for the thinking process on models that support Thinking. */
			thoughtsTokenCount?: number | null;
		} | null;
	};
	'grokVideos.edit': {
		/** Deferred request id used for polling. */
		request_id?: string | null;
	};
	'grokVideos.generate': {
		/** The deferred request ID used to poll `GET /grok/v1/videos/{request_id}`. */
		request_id?: string | null;
	};
	'grokVideos.get': {
		/** Returned when the request is accepted but result metadata is not ready yet. */
		request_id?: string | null;
		/** The Grok video model ID. */
		model?: string | null;
		/** Generated video metadata. Present when the job has completed. */
		video?: {
			/** Temporary URL for the generated MP4. */
			url?: string | null;
			/** Video duration in seconds. */
			duration?: number | null;
			/** Moderation flag returned with the video. */
			respect_moderation?: boolean | null;
		} | null;
		/** The job state. `done` means the video metadata is ready. */
		status?: string | null;
		/** Completion percentage when returned. */
		progress?: number | null;
		/** Additional usage metadata returned when the job is complete. Its contents can vary by model. */
		usage?: Record<string, CometApiJsonValue> | null;
		/** Error details when the job fails. */
		error?: (string | Record<string, CometApiJsonValue>) | null;
	};
	'images.edit': {
		created?: number | null;
		usage?: {
			prompt_tokens?: number | null;
			completion_tokens?: number | null;
			total_tokens?: number | null;
			prompt_tokens_details?: {
				cached_tokens_details?: Record<string, CometApiJsonValue> | null;
			} | null;
			completion_tokens_details?: Record<string, CometApiJsonValue> | null;
			input_tokens?: number | null;
			output_tokens?: number | null;
			input_tokens_details?: {
				image_tokens?: number | null;
				text_tokens?: number | null;
				cached_tokens_details?: Record<string, CometApiJsonValue> | null;
			} | null;
			claude_cache_creation_5_m_tokens?: number | null;
			claude_cache_creation_1_h_tokens?: number | null;
		} | null;
		data?: Array<{
			/** Base64-encoded image payload. Decode this value to get the edited image bytes. */
			b64_json?: string | null;
			/** Temporary image URL when the selected model supports URL output. */
			url?: string | null;
			/** Provider-rewritten prompt, when available. */
			revised_prompt?: string | null;
		}> | null;
		/** Background mode returned by models that expose it. */
		background?: string | null;
		/** Encoded image type returned by GPT image models. */
		output_format?: string | null;
		/** Quality level returned by models that expose it. */
		quality?: string | null;
		/** Output size returned by models that expose it. */
		size?: string | null;
	};
	'images.generate':
		| {
				/** Unix timestamp for the completed generation. */
				created?: number | null;
				/** Background mode returned by models that expose it. */
				background?: string | null;
				/** Image model ID that fulfilled the request, when returned by the model. */
				model?: string | null;
				/** Encoded image type returned by GPT image models. */
				output_format?: string | null;
				/** Quality level returned by models that expose it. */
				quality?: string | null;
				/** Output size returned by models that expose it. */
				size?: string | null;
				/** Token usage details when returned by the selected model. */
				usage?: {
					input_tokens?: number | null;
					output_tokens?: number | null;
					total_tokens?: number | null;
					input_tokens_details?: {
						image_tokens?: number | null;
						text_tokens?: number | null;
					} | null;
					output_tokens_details?: {
						image_tokens?: number | null;
						text_tokens?: number | null;
					} | null;
				} | null;
				data?: Array<{
					/** Temporary image URL when the selected model supports URL output. */
					url?: string | null;
					/** Base64-encoded image payload for models that return inline content. */
					b64_json?: string | null;
					/** Rewritten prompt used for generation, when returned by the model. */
					revised_prompt?: string | null;
				}> | null;
		  }
		| {
				/** Request status code. A successful async submit returns `success`. */
				code?: string | null;
				/** Optional status message. */
				message?: string | null;
				data?: {
					/** Task ID to pass to `GET /v1/images/generations/{task_id}`. */
					task_id?: string | null;
					/** Task state for the submitted image generation job. */
					status?: string | null;
					/** Empty at submit time. Poll the task endpoint to receive final image data. */
					data?: Array<Record<string, CometApiJsonValue>> | null;
				} | null;
		  };
	'images.get': {
		/** Request status code. Successful task lookups return `success`. */
		code?: string | null;
		/** Optional status message. */
		message?: string | null;
		data?: {
			/** Task ID for this image generation job. */
			task_id?: string | null;
			/** Task state. Poll while the value is `pending`; read `data[]` when the value is `success`. */
			status?: string | null;
			/** Generated image data. The array is empty until the task succeeds. */
			data?: Array<{
				/** Temporary image URL when the selected model supports URL output. */
				url?: string | null;
				/** Base64-encoded image payload for models that return inline content. */
				b64_json?: string | null;
				/** Provider-rewritten prompt, when available. */
				revised_prompt?: string | null;
			}> | null;
			/** Failure reason when the task status is `failure`. */
			fail_reason?: string | null;
		} | null;
	};
	'klingAudio.generateFromText': {
		/** Error code; specific error code definition */
		code?: number | null;
		/** Error message */
		message?: string | null;
		data?: {
			/** Task ID, system-generated */
			task_id?: string | null;
			/** Task status, enum values: submitted, processing, succeed, failed */
			task_status?: string | null;
			/** Task creation time, Unix timestamp, in ms */
			created_at?: number | null;
			/** Task update time, Unix timestamp, in ms */
			updated_at?: number | null;
		} | null;
	};
	'klingAudio.generateFromVideo': {
		/** Error code; specific error code definition */
		code?: number | null;
		/** Error message */
		message?: string | null;
		data?: {
			/** Task ID, system-generated */
			task_id?: string | null;
			/** Task status, enum values: submitted, processing, succeed, failed */
			task_status?: string | null;
			/** Task creation time, Unix timestamp, in ms */
			created_at?: number | null;
			/** Task update time, Unix timestamp, in ms */
			updated_at?: number | null;
		} | null;
	};
	'klingAudio.synthesize': {
		/** Response code. `0` means the task request was accepted. */
		code?: number | null;
		/** Response message. */
		message?: string | null;
		/** Request identifier returned by CometAPI when present. */
		request_id?: string | null;
		data?: {
			/** Task ID generated by the system. */
			task_id?: string | null;
			/** Task status. */
			task_status?: string | null;
			task_info?: Record<string, CometApiJsonValue> | null;
			task_status_msg?: string | null;
			/** Task creation time as a Unix timestamp in milliseconds. */
			created_at?: number | null;
			/** Task update time as a Unix timestamp in milliseconds. */
			updated_at?: number | null;
		} | null;
	};
	'klingImages.expand': {
		/** Response code. `0` means the task request was accepted. */
		code?: (number | string) | null;
		/** Response message. */
		message?: string | null;
		/** Request identifier returned when present. */
		request_id?: string | null;
		data?: {
			/** System-generated task ID. */
			task_id?: string | null;
			/** Task status. */
			task_status?: string | null;
			/** Task status detail when present. */
			task_status_msg?: string | null;
			task_info?: {
				/** Caller-provided external task ID when supplied. */
				external_task_id?: string | null;
			} | null;
			/** Task result payload after the task completes. */
			task_result?: Record<string, CometApiJsonValue> | null;
			/** Task creation time as a Unix timestamp in milliseconds. */
			created_at?: number | null;
			/** Task update time as a Unix timestamp in milliseconds. */
			updated_at?: number | null;
		} | null;
	};
	'klingImages.generate': {
		/** Response code. `0` means the task request was accepted. */
		code?: (number | string) | null;
		/** Response message. */
		message?: string | null;
		/** Request identifier returned when present. */
		request_id?: string | null;
		data?: {
			/** System-generated task ID. */
			task_id?: string | null;
			/** Task status. */
			task_status?: string | null;
			/** Task status detail when present. */
			task_status_msg?: string | null;
			task_info?: {
				/** Caller-provided external task ID when supplied. */
				external_task_id?: string | null;
			} | null;
			/** Task result payload after the task completes. */
			task_result?: Record<string, CometApiJsonValue> | null;
			/** Task creation time as a Unix timestamp in milliseconds. */
			created_at?: number | null;
			/** Task update time as a Unix timestamp in milliseconds. */
			updated_at?: number | null;
		} | null;
	};
	'klingImages.generateFromImages': {
		/** Response code. `0` means the task request was accepted. */
		code?: (number | string) | null;
		/** Response message. */
		message?: string | null;
		/** Request identifier returned when present. */
		request_id?: string | null;
		data?: {
			/** System-generated task ID. */
			task_id?: string | null;
			/** Task status. */
			task_status?: string | null;
			/** Task status detail when present. */
			task_status_msg?: string | null;
			task_info?: {
				/** Caller-provided external task ID when supplied. */
				external_task_id?: string | null;
			} | null;
			/** Task result payload after the task completes. */
			task_result?: Record<string, CometApiJsonValue> | null;
			/** Task creation time as a Unix timestamp in milliseconds. */
			created_at?: number | null;
			/** Task update time as a Unix timestamp in milliseconds. */
			updated_at?: number | null;
		} | null;
	};
	'klingImages.generateOmni': {
		/** Response code. `0` means the task request was accepted. */
		code?: number | null;
		/** Response message. */
		message?: string | null;
		/** Request identifier returned by CometAPI when present. */
		request_id?: string | null;
		data?: {
			/** System-generated Kling task ID. Use it to query `GET /kling/v1/images/omni-image/{task_id}`. */
			task_id?: string | null;
			/** Task state at the time of the response. */
			task_status?: string | null;
			/** Status detail or failure reason when the provider returns one. */
			task_status_msg?: string | null;
			/** Task creation metadata, including `external_task_id` when you provide one. */
			task_info?: {
				/** User-defined task ID from the request, when provided. */
				external_task_id?: string | null;
			} | null;
			/** Result metadata. This field is usually empty or omitted at submission time and is populated after a successful query. */
			task_result?: {
				/** Generated single-image results. */
				images?: Array<{
					/** Result image index. */
					index?: number | null;
					/** Generated image URL. */
					url?: string | null;
					/** Watermarked image URL when watermark output is requested. */
					watermark_url?: string | null;
				}> | null;
			} | null;
			/** Task creation timestamp in milliseconds. */
			created_at?: number | null;
			/** Task update timestamp in milliseconds. */
			updated_at?: number | null;
			/** Final unit deduction after a successful task, when returned. */
			final_unit_deduction?: string | null;
		} | null;
	};
	'klingImages.getOmni': {
		/** Response code. `0` means the task was found and the status payload was returned. */
		code?: number | null;
		/** Response message. */
		message?: string | null;
		/** Request identifier returned by CometAPI when present. */
		request_id?: string | null;
		data?: {
			/** System-generated Kling task ID. */
			task_id?: string | null;
			/** Current task state. */
			task_status?: string | null;
			/** Status detail or failure reason when returned. */
			task_status_msg?: string | null;
			/** Task metadata, including `external_task_id` when you provided one during task creation. */
			task_info?: {
				/** User-defined task ID from the create request, when provided. */
				external_task_id?: string | null;
			} | null;
			/** Generated output metadata. Present when the task succeeds. */
			task_result?: {
				/** Generated image results. */
				images?: Array<{
					/** Result image index. */
					index?: number | null;
					/** Generated image URL. */
					url?: string | null;
					/** Watermarked image URL when watermark output is requested. */
					watermark_url?: string | null;
				}> | null;
			} | null;
			/** Task creation timestamp in milliseconds. */
			created_at?: number | null;
			/** Task update timestamp in milliseconds. */
			updated_at?: number | null;
			/** Final unit deduction after a successful task, when returned. */
			final_unit_deduction?: string | null;
		} | null;
	};
	'klingModelRoutes.controlMotion': CometApiApiVideoKlingModelRoutesMotionControlSubmitResponse;
	'klingModelRoutes.generateFromImage': CometApiApiVideoKlingModelRoutesImageToVideoCreateTaskResponse;
	'klingModelRoutes.generateFromText': CometApiApiVideoKlingModelRoutesTextToVideoCreateTaskResponse;
	'klingModelRoutes.generateOmni': CometApiApiVideoKlingModelRoutesOmniVideoSubmitResponse;
	'klingModelRoutes.get': CometApiApiVideoKlingModelRoutesTasksTaskEnvelope;
	'klingTasks.get':
		| CometApiApiVideoKlingIndividualQueriesKlingTask
		| CometApiApiVideoKlingIndividualQueriesKlingTaskEnvelope;
	'klingVideos.addSelection': {
		code?: number | null;
		message?: string | null;
		data?: Record<string, CometApiJsonValue> | null;
	};
	'klingVideos.animateAvatar': {
		code?: number | null;
		message?: string | null;
		data?: {
			task_id?: string | null;
			task_status?: string | null;
			task_info?: Record<string, CometApiJsonValue> | null;
			created_at?: number | null;
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.applyEffects': {
		/** Error code; specific error code definition */
		code?: number | null;
		/** Error message */
		message?: string | null;
		data?: {
			/** Task ID, system generated */
			task_id?: string | null;
			/** Task status, enumeration values: submitted, processing, succeed, failed */
			task_status?: string | null;
			task_info?: Record<string, CometApiJsonValue> | null;
			created_at?: number | null;
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.clearSelection': {
		/** Response code. `0` means the request succeeded. */
		code?: number | null;
		/** Response message. */
		message?: string | null;
		/** Route-specific response payload when present. */
		data?: Record<string, CometApiJsonValue> | null;
	};
	'klingVideos.controlMotion': {
		/** Response code. A value of 0 indicates that the request was accepted. */
		code?: number | null;
		/** Response message. */
		message?: string | null;
		data?: {
			/** System-generated task ID for status queries. */
			task_id?: string | null;
			/** Task state after submission. */
			task_status?: string | null;
			/** Status detail when returned. */
			task_status_msg?: string | null;
			/** Additional task metadata. The object can be empty. */
			task_info?: Record<string, CometApiJsonValue> | null;
			/** Task creation timestamp in milliseconds. */
			created_at?: number | null;
			/** Last task update timestamp in milliseconds. */
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.deleteSelection': {
		/** Response code. `0` means the request succeeded. */
		code?: number | null;
		/** Response message. */
		message?: string | null;
		/** Route-specific response payload when present. */
		data?: Record<string, CometApiJsonValue> | null;
	};
	'klingVideos.editElements': {
		code?: number | null;
		message?: string | null;
		data?: {
			task_id?: string | null;
			task_status?: string | null;
			created_at?: number | null;
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.extend': {
		/** Error code; specifically define the error code */
		code?: number | null;
		/** error message */
		message?: string | null;
		/** Request ID, system-generated, for tracking requests, troubleshooting issues */
		request_id?: string | null;
		data?: {
			/** Task ID, system generated */
			task_id?: string | null;
			/** Task status, enumerated values: submitted, processing, succeed, failed. */
			task_status?: string | null;
			task_status_msg?: string | null;
			task_info?: {
				parent_video?: {
					id?: string | null;
					url?: string | null;
					duration?: string | null;
				} | null;
			} | null;
			task_result?: {
				videos?: Array<{
					id?: string | null;
					url?: string | null;
					duration?: string | null;
				}> | null;
			} | null;
			/** Task creation time, Unix timestamp, in ms. */
			created_at?: number | null;
			/** Task update time, Unix timestamp, in ms. */
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.generateFromImage': {
		/** Error code; specifically define the error code */
		code?: number | null;
		/** error message */
		message?: string | null;
		data?: {
			/** Task ID, system generated */
			task_id?: string | null;
			/** Task status, enumerated values: submitted, processing, succeed, failed. */
			task_status?: string | null;
			task_status_msg?: string | null;
			task_info?: Record<string, CometApiJsonValue> | null;
			/** Task creation time, Unix timestamp, in ms. */
			created_at?: number | null;
			/** Task update time, Unix timestamp, in ms. */
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.generateFromImages': {
		/** Error code; specifically define the error code */
		code?: number | null;
		/** error message */
		message?: string | null;
		data?: {
			/** Task ID, system generated */
			task_id?: string | null;
			/** Task status, enumerated values: submitted, processing, succeed, failed. */
			task_status?: string | null;
			task_status_msg?: string | null;
			task_info?: Record<string, CometApiJsonValue> | null;
			/** Task creation time, Unix timestamp, in ms. */
			created_at?: number | null;
			/** Task update time, Unix timestamp, in ms. */
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.generateFromText': {
		/** Error code; specifically define the error code */
		code?: number | null;
		/** error message */
		message?: string | null;
		/** Request ID, system-generated, for tracking requests, troubleshooting issues */
		request_id?: string | null;
		data?: {
			/** Task ID, system generated */
			task_id?: string | null;
			/** Task status, enumerated values: submitted, processing, succeed, failed. */
			task_status?: string | null;
			/** Task creation time, Unix timestamp, in ms. */
			created_at?: number | null;
			/** Task update time, Unix timestamp, in ms. */
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.generateOmni': {
		/** Response code. `0` means the task request was accepted. */
		code?: number | null;
		/** Response message. */
		message?: string | null;
		/** Request identifier returned by CometAPI when present. */
		request_id?: string | null;
		data?: {
			/** Task ID generated by the system. */
			task_id?: string | null;
			/** Task status. */
			task_status?: string | null;
			/** Task metadata, including `external_task_id` when supplied. */
			task_info?: {
				external_task_id?: string | null;
			} | null;
			/** Status details when present. */
			task_status_msg?: string | null;
			/** Task creation time as a Unix timestamp in milliseconds. */
			created_at?: number | null;
			/** Task update time as a Unix timestamp in milliseconds. */
			updated_at?: number | null;
		} | null;
	};
	'klingVideos.getOmni': {
		/** Kling response code. 0 indicates the query was accepted. */
		code?: number | null;
		/** Kling response message. */
		message?: string | null;
		/** Identifier for this query request. */
		request_id?: string | null;
		data?: {
			/** Kling task id. */
			task_id?: string | null;
			/** Current task state. */
			task_status?: string | null;
			/** Failure or status detail when returned. */
			task_status_msg?: string | null;
			/** Additional task metadata. The object can be empty. */
			task_info?: Record<string, CometApiJsonValue> | null;
			/** Result metadata. Present as an empty object while processing and populated on success. */
			task_result?: {
				/** Generated videos. */
				videos?: Array<{
					/** Generated video id. */
					id?: string | null;
					/** Generated video URL. */
					url?: string | null;
					/** Video duration in seconds. */
					duration?: string | null;
					/** Watermarked video URL when watermark output is requested. */
					watermark_url?: string | null;
				}> | null;
			} | null;
			/** Task creation timestamp in milliseconds. */
			created_at?: number | null;
			/** Last task update timestamp in milliseconds. */
			updated_at?: number | null;
			/** Final unit deduction returned after a successful task, when available. */
			final_unit_deduction?: string | null;
		} | null;
	};
	'klingVideos.identifyFace': {
		code?: number | null;
		message?: string | null;
		request_id?: string | null;
		data?: {
			session_id?: string | null;
			face_data?: Array<{
				face_id?: string | null;
				face_image?: string | null;
				start_time?: number | null;
				end_time?: number | null;
			}> | null;
		} | null;
	};
	'klingVideos.initializeSelection': {
		code?: number | null;
		message?: string | null;
		data?: {
			session_id?: string | null;
		} | null;
	};
	'klingVideos.previewSelection': {
		/** Response code. `0` means the request succeeded. */
		code?: number | null;
		/** Response message. */
		message?: string | null;
		/** Route-specific response payload when present. */
		data?: Record<string, CometApiJsonValue> | null;
	};
	'klingVideos.recognizeImage': {
		code?: number | null;
		message?: string | null;
		request_id?: string | null;
		data?: {
			task_result?: {
				images?: Array<{
					type?: string | null;
					is_contain?: boolean | null;
				}> | null;
			} | null;
		} | null;
	};
	'klingVideos.syncLips': {
		code?: number | null;
		message?: string | null;
		data?: {
			task_id?: string | null;
			task_status?: string | null;
			created_at?: number | null;
			updated_at?: number | null;
		} | null;
	};
	'messages.create': {
		/** Message identifier returned by the API. */
		id?: string | null;
		/** Always `message`. */
		type?: string | null;
		/** Always `assistant`. */
		role?: string | null;
		/** The response content blocks. May include `text`, `thinking`, `tool_use`, and other block types. */
		content?: Array<{
			/** Content block type, such as text, thinking, tool_use, server_tool_use, web_fetch_tool_result, or web_search_tool_result. */
			type?: string | null;
			/** The generated text (for `text` blocks). */
			text?: string | null;
			/** Thinking text or summary for `thinking` blocks when the selected model returns visible thinking content. */
			thinking?: string | null;
			/** Cryptographic signature for the thinking block. */
			signature?: string | null;
			/** Tool use ID (for `tool_use` blocks). */
			id?: string | null;
			/** Tool name (for `tool_use` blocks). */
			name?: string | null;
			/** Tool input arguments (for `tool_use` blocks). */
			input?: Record<string, CometApiJsonValue> | null;
			/** The server tool call answered by this result block. */
			tool_use_id?: string | null;
			/** Server tool results or an error object. Inspect the block type before reading its fields. */
			content?:
				| (
						| Record<string, CometApiJsonValue>
						| Array<Record<string, CometApiJsonValue>>
				  )
				| null;
			/** Source citations attached to a text block when returned. */
			citations?: Array<Record<string, CometApiJsonValue>> | null;
		}> | null;
		/** Model ID reported by the response. */
		model?: string | null;
		/** Why the model stopped generating. `refusal` can be returned as a successful HTTP response when the model declines a request. */
		stop_reason?: string | null;
		/** The stop sequence that caused the model to stop, if applicable. */
		stop_sequence?: string | null;
		/** Token usage statistics. */
		usage?: {
			/** Uncached input tokens processed for the request. Cache creation and cache reads have separate counters. */
			input_tokens?: number | null;
			/** Total output tokens, including thinking when the model uses thinking. */
			output_tokens?: number | null;
			/** Number of input tokens used to create the prompt cache. */
			cache_creation_input_tokens?: number | null;
			/** Number of input tokens read from the prompt cache. */
			cache_read_input_tokens?: number | null;
			/** Detailed cache creation token breakdown by TTL tier. */
			cache_creation?: {
				/** Tokens written to 5-minute ephemeral cache. */
				ephemeral_5m_input_tokens?: number | null;
				/** Tokens written to 1-hour ephemeral cache. */
				ephemeral_1h_input_tokens?: number | null;
			} | null;
			/** Detailed output token breakdown when returned by the selected model. */
			output_tokens_details?: {
				/** Number of output tokens used for model thinking when reported. */
				thinking_tokens?: number | null;
			} | null;
			/** Server tool request counts when server tools are used. */
			server_tool_use?: {
				/** Number of web fetch requests. */
				web_fetch_requests?: number | null;
				/** Number of web search requests. */
				web_search_requests?: number | null;
			} | null;
		} | null;
	};
	'models.list': {
		/** Whether the catalog request completed successfully. */
		success?: boolean | null;
		/** Catalog page number returned by the service. A value of 0 means the unpaginated public catalog response. */
		page?: number | null;
		/** Number of records requested for a paginated catalog response. A value of 0 means the service returned the default public catalog response. */
		page_size?: number | null;
		/** Total number of catalog records available at request time. */
		total?: number | null;
		/** Model catalog records. Each item describes one model ID and the public metadata available for routing, capability selection, and pricing review. */
		data?: Array<{
			/** Unix timestamp associated with the catalog record. */
			created?: number | null;
			/** Model ID to send in API requests, such as the `model` field for OpenAI-compatible endpoints. */
			id?: string | null;
			/** Catalog code for the model. This usually matches `id` and is used by CometAPI catalog tooling. */
			code?: string | null;
			/** Display name of the model provider. */
			provider?: string | null;
			/** Stable provider code used in catalog metadata. */
			provider_code?: string | null;
			/** Sort key used by the public model directory for provider ordering. */
			provider_sort?: number | null;
			/** Sort key used by the public model directory for model ordering. */
			model_sort?: number | null;
			/** Unix timestamp for the model's catalog publication date when available. */
			published_at?: number | null;
			/** Short public description of the model. */
			description?: string | null;
			/** Public tags attached to the model. Empty array means no tags are listed. */
			tags?: Array<string> | null;
			/** Human-readable model name shown in the model directory. */
			name?: string | null;
			/** High-level model category such as `text`, `image`, `video`, or `audio`. Null or an empty string means the catalog does not expose a category for that record. */
			model_type?: string | null;
			/** Maximum input context length when the model exposes one. Null means no public context length is listed. */
			context_length?: number | null;
			/** Maximum generated token count when the model exposes one. Null means no public completion-token limit is listed. */
			max_completion_tokens?: number | null;
			/** Capability tags such as `text-to-text`, `text-to-image`, or `speech-to-text`. Null or an empty array means no feature tags are listed. */
			features?: Array<string> | null;
			/** Endpoint hints for the model. Some records return a JSON string with paths and methods, while older records may return a list of compatibility labels. */
			endpoints?:
				| (string | Array<string> | Record<string, CometApiJsonValue>)
				| null;
			/** Pricing CometAPI reports for this model, when available. */
			pricing?: CometApiModelsPricing | null;
			/** Whether the public model directory should show official provider pricing metadata beside CometAPI pricing. */
			show_official_price?: boolean | null;
			/** Pricing the original provider lists for this model, when available. */
			official_pricing?: CometApiModelsPricing | null;
			/** Provider icon key used by the model directory. Null means no icon key is listed. */
			icon?: string | null;
			/** Latest model name associated with this catalog record when available. */
			latest_model_name?: string | null;
			/** Additional pricing note shown in the model directory. Empty string means no extra note is listed. */
			pricing_content?: string | null;
			/** Provider-side matched model metadata when the catalog exposes it. Null means no matched model list is present. */
			matched_models?: CometApiJsonValue | null;
			/** Cover asset filename used by the public model directory. Null means no cover asset is listed. */
			cover?: string | null;
			/** CometAPI documentation URL for the matching endpoint or model family when available. */
			api_doc_url?: string | null;
			/** Whether the model is marked as upcoming in the public catalog. */
			upcoming?: boolean | null;
		}> | null;
	};
	'moderation.create': CometApiApiContentModerationCreateModerationCreateModerationResponse;
	'replicate.createPrediction': {
		id?: string | null;
		model?: string | null;
		version?: string | null;
		input?: Record<string, CometApiJsonValue> | null;
		logs?: string | null;
		output?: Array<string> | null;
		data_removed?: boolean | null;
		error?: string | null;
		source?: string | null;
		status?: string | null;
		created_at?: string | null;
		urls?: {
			cancel?: string | null;
			get?: string | null;
			stream?: string | null;
			web?: string | null;
		} | null;
	};
	'replicate.getPrediction': {
		id?: string | null;
		logs?: string | null;
		urls?: {
			get?: string | null;
			cancel?: string | null;
			stream?: string | null;
		} | null;
		error?: string | null;
		input?: Record<string, CometApiJsonValue> | null;
		model?: string | null;
		output?: Array<string> | null;
		status?: string | null;
		metrics?: {
			image_count?: number | null;
			predict_time?: number | null;
		} | null;
		version?: string | null;
		created_at?: string | null;
		started_at?: string | null;
		completed_at?: string | null;
		data_removed?: boolean | null;
	};
	'responses.create': {
		/** Unique identifier for the response. */
		id?: string | null;
		/** The object type, always `response`. */
		object?: string | null;
		/** Unix timestamp (in seconds) of when the response was created. */
		created_at?: number | null;
		/** The status of the response. */
		status?: string | null;
		/** Whether the response was run in the background. */
		background?: boolean | null;
		/** Unix timestamp of when the response was completed, or `null` if still in progress. */
		completed_at?: number | null;
		/** Error information if the response failed, or `null` on success. */
		error?: {
			/** The error code. */
			code?: string | null;
			/** A human-readable error message. */
			message?: string | null;
		} | null;
		/** Details about why the response is incomplete, if applicable. */
		incomplete_details?: {
			/** The reason the response is incomplete. */
			reason?: string | null;
		} | null;
		/** The system instructions used for this response. */
		instructions?: string | null;
		/** The maximum output token limit that was applied. */
		max_output_tokens?: number | null;
		/** The model used for the response. */
		model?: string | null;
		/** An array of output items generated by the model. Each item can be a message, function call, or other output type. */
		output?: Array<{
			/** Unique identifier for the output item. */
			id?: string | null;
			/** The type of output item. */
			type?: string | null;
			/** The status of this output item. */
			status?: string | null;
			/** The role of the message (present when `type` is `message`). */
			role?: string | null;
			/** The content parts of the message (present when `type` is `message`). */
			content?: Array<{
				/** The content type. */
				type?: string | null;
				/** The generated text content. */
				text?: string | null;
				/** Annotations such as file citations or URL citations. */
				annotations?: Array<Record<string, CometApiJsonValue>> | null;
				/** Log probability information (when requested via `include`). */
				logprobs?: Array<Record<string, CometApiJsonValue>> | null;
			}> | null;
			/** The name of the function being called (present when `type` is `function_call`). */
			name?: string | null;
			/** The JSON-encoded arguments for the function call (present when `type` is `function_call`). */
			arguments?: string | null;
			/** The unique call identifier (present when `type` is `function_call`). */
			call_id?: string | null;
			/** Message phase reported by the model, such as final_answer. */
			phase?: string | null;
		}> | null;
		/** Whether parallel tool calls were enabled. */
		parallel_tool_calls?: boolean | null;
		/** The ID of the previous response, if this is a multi-turn conversation. */
		previous_response_id?: string | null;
		/** The reasoning configuration that was used. */
		reasoning?: {
			/** The reasoning effort level. */
			effort?: string | null;
			/** The reasoning summary setting. */
			summary?: string | null;
			/** Reasoning context mode reported by the model. */
			context?: string | null;
			/** Reasoning execution mode reported by the model. */
			mode?: string | null;
		} | null;
		/** The service tier actually used to process the request. */
		service_tier?: string | null;
		/** Whether the response was stored. */
		store?: boolean | null;
		/** The temperature value used. */
		temperature?: number | null;
		/** The text configuration used. */
		text?: {
			/** Output text format configuration. */
			format?: {
				/** Format type: `text` (default), `json_object`, or `json_schema`. */
				type?: string | null;
			} | null;
			/** The verbosity level used. */
			verbosity?: string | null;
		} | null;
		/** The tool choice setting used. */
		tool_choice?: (string | Record<string, CometApiJsonValue>) | null;
		/** The tools that were available for this response. */
		tools?: Array<Record<string, CometApiJsonValue>> | null;
		/** The `top_p` value used. */
		top_p?: number | null;
		/** The truncation strategy used. */
		truncation?: string | null;
		/** Token usage statistics for this response. */
		usage?: {
			/** Number of input tokens consumed. */
			input_tokens?: number | null;
			/** Breakdown of input token usage. */
			input_tokens_details?: {
				/** Number of input tokens that were cached. */
				cached_tokens?: number | null;
				/** Input tokens written to the prompt cache, when reported. */
				cache_write_tokens?: number | null;
			} | null;
			/** Number of output tokens generated. */
			output_tokens?: number | null;
			/** Breakdown of output token usage. */
			output_tokens_details?: {
				/** Number of tokens used for reasoning. */
				reasoning_tokens?: number | null;
			} | null;
			/** Total number of tokens (input + output). */
			total_tokens?: number | null;
		} | null;
		/** The user identifier, if provided. */
		user?: string | null;
		/** The metadata attached to this response. */
		metadata?: Record<string, string> | null;
		/** Content filter results applied to the response, if any. */
		content_filters?: Array<CometApiJsonValue> | null;
		/** The frequency penalty applied to the request. */
		frequency_penalty?: number | null;
		/** Maximum number of tool calls allowed, if set. */
		max_tool_calls?: number | null;
		/** The presence penalty applied to the request. */
		presence_penalty?: number | null;
		/** Cache key for prompt caching, if applicable. */
		prompt_cache_key?: string | null;
		/** Prompt cache retention policy, if applicable. */
		prompt_cache_retention?: string | null;
		/** Safety system identifier for the response, if applicable. */
		safety_identifier?: string | null;
		/** Number of top log probabilities returned per token position. */
		top_logprobs?: number | null;
	};
	'runway.animateCharacter': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.dubVoice': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.generateFromImage': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.generateFromText': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.generateImage': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.generateSound': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.get': {
		/** Task ID returned by a Runway task-creation request. */
		id?: string | null;
		/** Task state, when available. Poll until SUCCEEDED, FAILED, or CANCELLED. */
		status?: string | null;
		/** Task submission timestamp, when available. */
		createdAt?: string | null;
		/** Fraction completed, when reported for a running task. */
		progress?: number | null;
		/** Result URLs for a succeeded task. Download the assets promptly for storage. */
		output?: Array<string> | null;
		/** Failure explanation, when present on a failed task. */
		failure?: string | null;
		/** Machine-readable failure code, when present. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.isolateVoice': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.synthesizeSpeech': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.transformSpeech': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.transformVideo': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'runway.upscale': {
		/** Task ID for GET /runwayml/v1/tasks/{id}. */
		id?: string | null;
		/** Task state, when returned. */
		status?: string | null;
		/** Task submission timestamp, when returned. */
		createdAt?: string | null;
		/** Result URLs, when returned. */
		output?: Array<string> | null;
		/** Failure explanation, when returned. */
		failure?: string | null;
		/** Machine-readable failure code, when returned. */
		failureCode?: string | null;
		/** Task estimate metadata, when returned. */
		estimatedCost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
		/** Task cost metadata, when returned. */
		cost?: {
			/** Credit value reported with the task. */
			credits?: number | null;
		} | null;
	};
	'speech.create': FileOutput;
	'transcriptions.create': {
		/** The transcribed text. */
		text?: string | null;
	};
	'translations.create': {
		/** The translated text in English. */
		text?: string | null;
	};
	'usage.get': {
		/** Whether the request succeeded. */
		code?: boolean | null;
		/** Status message. */
		message?: string | null;
		data?: {
			/** Object type. */
			object?: string | null;
			/** Display name of the bearer API key used by the request. */
			name?: string | null;
			/** Total quota assigned to this key in CometAPI internal quota units. */
			total_granted?: number | null;
			/** Quota consumed by this key in CometAPI internal quota units. */
			total_used?: number | null;
			/** Remaining quota available to this key in CometAPI internal quota units. */
			total_available?: number | null;
			/** Whether the key bypasses remaining-quota checks. */
			unlimited_quota?: boolean | null;
			/** Model restrictions for this key, keyed by model ID. Empty when no model limits are configured. */
			model_limits?: Record<string, boolean> | null;
			/** Whether model restrictions are active for this key. */
			model_limits_enabled?: boolean | null;
			/** Unix timestamp in seconds when the key expires. `0` means no expiration in this usage response. */
			expires_at?: number | null;
		} | null;
	};
	'videos.download': FileOutput;
	'videos.generate': CometApiApiVideoFlux3CreateFlux3VideoTask;
	'videos.get': CometApiApiVideoFlux3RetrieveFlux3VideoTask;
};
