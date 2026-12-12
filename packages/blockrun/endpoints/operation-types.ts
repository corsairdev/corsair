// Generated from BlockRun's OpenAPI spec (https://blockrun.ai/docs/getting-started/enterprise-api,
// fetched 2026-12-12); blockrun-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type BlockRunJsonValue =
	| null
	| boolean
	| number
	| string
	| BlockRunJsonValue[]
	| { [key: string]: BlockRunJsonValue | undefined };

export const BLOCKRUN_OPERATION_IDS = [
	'audio.generateEffect',
	'audio.listModels',
	'audio.listVoices',
	'audio.synthesize',
	'billing.exportUsage',
	'billing.getCredits',
	'billing.getGeneration',
	'billing.getKeyUsage',
	'billing.listActivity',
	'billing.listUsage',
	'billing.summarizeUsage',
	'chat.create',
	'decisions.create',
	'exa.answer',
	'exa.findSimilar',
	'exa.getContents',
	'exa.search',
	'images.edit',
	'images.generate',
	'images.getResult',
	'images.listHistory',
	'images.listModels',
	'messages.create',
	'models.list',
	'music.generate',
	'music.getJob',
	'responses.create',
	'search.live',
	'videos.generate',
	'videos.getJob',
	'videos.listModels',
] as const;

export type BlockRunOperationId = (typeof BLOCKRUN_OPERATION_IDS)[number];

export type BlockRunOperationInputs = {
	'audio.generateEffect': {
		model?: string;
		/** Description of the sound effect. */
		text: string;
		/** Clip length in seconds. Defaults to 10. */
		duration_seconds?: number;
		prompt_influence?: number;
		response_format?: 'mp3' | 'opus' | 'pcm' | 'wav';
	};
	'audio.listModels': Record<string, never>;
	'audio.listVoices': Record<string, never>;
	'audio.synthesize': {
		model?: string;
		/** Text to synthesize into speech. */
		input: string;
		/** Voice alias (e.g. sarah, george) or raw ElevenLabs voice_id. */
		voice?: string;
		response_format?: 'mp3' | 'opus' | 'pcm' | 'wav';
		speed?: number;
	};
	'billing.exportUsage': {
		window?: 'today' | '24h' | '7d' | '30d';
		/** Start as an ISO 8601 date or timestamp, overriding the preset. */
		from?: string;
		/** End as an ISO 8601 date or timestamp, overriding the preset. */
		to?: string;
	};
	'billing.getCredits': Record<string, never>;
	'billing.getGeneration': {
		id: string;
	};
	'billing.getKeyUsage': Record<string, never>;
	'billing.listActivity': {
		date?: string;
		api_key_hash?: string;
	};
	'billing.listUsage': {
		window?: 'today' | '24h' | '7d' | '30d';
		/** Start as an ISO 8601 date or timestamp, overriding the preset. */
		from?: string;
		/** End as an ISO 8601 date or timestamp, overriding the preset. */
		to?: string;
		limit?: number;
		cursor?: string;
	};
	'billing.summarizeUsage': {
		window?: 'today' | '24h' | '7d' | '30d';
		/** Start as an ISO 8601 date or timestamp, overriding the preset. */
		from?: string;
		/** End as an ISO 8601 date or timestamp, overriding the preset. */
		to?: string;
	};
	'chat.create': {
		/** Model ID to use for completion */
		model: string;
		/** Array of chat messages */
		messages: Array<{
			role: 'system' | 'user' | 'assistant';
			content: string;
		}>;
		/** Maximum tokens to generate */
		max_tokens?: number;
		/** Sampling temperature (0-2) */
		temperature?: number;
		/** Return a single JSON response. */
		stream?: false;
		/** Request the default, flex, fast or priority processing tier where the model and account support it. */
		service_tier?: string;
	};
	'decisions.create': {
		/** Optional; gpt-6-luna when omitted. */
		model?: 'gpt-6-luna' | 'gemini-decision-1';
		/** The evidence: a string, or messages whose content holds text and inline base64 (data:) images. At most 120000 characters of text and 8 images. */
		input: string | Array<Record<string, BlockRunJsonValue>>;
		questions: Array<{
			type: 'predicate' | 'choice' | 'score';
			name: string;
			instructions: string;
			/** choice only. */
			choices?: Array<{
				value: string;
				description: string;
			}>;
			/** score only, lowest first. */
			levels?: Array<{
				label: string;
				description: string;
			}>;
		}>;
	};
	'exa.answer': {
		/** Question to answer with grounded search. */
		query: string;
		/** Include full text of cited pages in response. */
		text?: boolean;
	};
	'exa.findSimilar': {
		/** Source URL to find pages similar to. */
		url: string;
		numResults?: number;
		excludeSourceDomain?: boolean;
	};
	'exa.getContents': {
		/** List of URLs to extract content from. Price scales linearly with count: $0.003 for one, $0.201 for 100. */
		urls: Array<string>;
		/** Include extracted text. */
		text?: boolean;
		/** Exa highlights config. */
		highlights?: Record<string, BlockRunJsonValue>;
		/** Exa summary config. */
		summary?: Record<string, BlockRunJsonValue>;
	};
	'exa.search': {
		/** Search query. */
		query: string;
		type?: 'neural' | 'keyword' | 'auto';
		numResults?: number;
		/** Optional category filter (company, research paper, news, pdf, github, personal site, linkedin profile, financial report). */
		category?: string;
		includeDomains?: Array<string>;
		excludeDomains?: Array<string>;
		/** ISO-8601 date. */
		startPublishedDate?: string;
		/** ISO-8601 date. */
		endPublishedDate?: string;
	};
	'images.edit': {
		model?: string;
		/** Edit instructions for the image. */
		prompt: string;
		/** Source image(s) as base64 data URI(s). Pass a single string, or an array (OpenAI-compatible image[]) to fuse multiple sources — e.g. a reference image + a brand logo. Max 4 for OpenAI, 3 for Google. Multi-image cannot be combined with mask. */
		image: string | Array<string>;
		/** Optional mask as base64 data URI; transparent pixels mark the editable region. OpenAI models only — rejected for Google models. */
		mask?: string;
		size?: '1024x1024' | '1792x1024' | '1024x1792';
		n?: number;
		quality?: string;
	};
	'images.generate': {
		/** Image model to use */
		model?: string;
		/** Text description of the image to generate */
		prompt: string;
		/** Image dimensions */
		size?: '1024x1024' | '1792x1024' | '1024x1792';
		/** Number of images to generate */
		n?: number;
		quality?: string;
	};
	'images.getResult': {
		id: string;
	};
	'images.listHistory': {
		limit?: number;
		cursor?: string;
	};
	'images.listModels': Record<string, never>;
	'messages.create': {
		/** Anthropic model id (or any BlockRun-routable Anthropic alias). */
		model: string;
		messages: Array<{
			role: 'user' | 'assistant';
			/** String, or array of Anthropic content blocks (text/image/tool_use/tool_result). */
			content: string | Array<Record<string, BlockRunJsonValue>>;
		}>;
		/** System prompt — string, or array of { type: 'text', text }. */
		system?: string | Array<Record<string, BlockRunJsonValue>>;
		/** Maximum tokens to generate. */
		max_tokens: number;
		temperature?: number;
		top_p?: number;
		top_k?: number;
		stop_sequences?: Array<string>;
		/** Return a single JSON response. */
		stream?: false;
		/** Anthropic tool definitions. */
		tools?: Array<Record<string, BlockRunJsonValue>>;
		/** Anthropic tool_choice spec. */
		tool_choice?: Record<string, BlockRunJsonValue>;
		metadata?: {
			user_id?: string;
		};
	};
	'models.list': Record<string, never>;
	'music.generate': {
		model?: string;
		/** High-level description of the song (genre, mood, instrumentation). */
		prompt: string;
		/** Optional song lyrics. Not accepted by elevenlabs/music-v2.5 (400 before payment); cannot be combined with instrumental=true. */
		lyrics?: string;
		/** If true, generate an instrumental track. */
		instrumental?: boolean;
		/** Target length. ElevenLabs Music is exactly this long and priced on it; MiniMax always returns ~3 min; Lyria 3.5 follows it approximately; Lyria 3 Clip is always 30 s. */
		duration_seconds?: number;
	};
	'music.getJob': {
		id: string;
	};
	'responses.create': {
		/** OpenAI model id (gpt-5.x, o-series, codex; with or without the openai/ prefix). */
		model: string;
		/** String, or array of Responses input items (messages, function_call_output, reasoning replays, …). */
		input: string | Array<Record<string, BlockRunJsonValue>>;
		/** System/developer instructions. */
		instructions?: string;
		/** Maximum tokens to generate (bounds the x402 quote). */
		max_output_tokens?: number;
		/** Return a single JSON response. */
		stream?: false;
		/** Responses tool definitions (function, web_search, …). */
		tools?: Array<Record<string, BlockRunJsonValue>>;
		/** Responses tool_choice spec. */
		tool_choice?: BlockRunJsonValue;
		/** Reasoning config, e.g. { effort: "high" }. */
		reasoning?: Record<string, BlockRunJsonValue>;
		/** Extra output fields, e.g. reasoning.encrypted_content. */
		include?: Array<string>;
		/** Text/format options (json_object, json_schema, verbosity). */
		text?: Record<string, BlockRunJsonValue>;
		temperature?: number;
		top_p?: number;
		/** Request the default, flex, fast or priority processing tier where the model and account support it. */
		service_tier?: string;
		/** Return the response in the current request. */
		background?: false;
		/** BlockRun does not store a response for subsequent requests. */
		store?: false;
	};
	'search.live': {
		/** Search query */
		query: string;
		/** Data sources to search */
		sources?: Array<'web' | 'news'>;
		/** Maximum number of results per source */
		max_results?: number;
	};
	'videos.generate': {
		/** Video model to use */
		model?: string;
		/** Text description of the video to generate */
		prompt: string;
		/** Optional seed image URL for image-to-video. Mutually exclusive with real_face_asset_id. */
		image_url?: string;
		/** Optional BytePlus RealFace asset id (format `ta_xxxxxxxx`) for consistent real-person character video. Only Seedance 2.0 / 2.0-fast support it. Get the id from the RealFace enrollment flow (see /docs/video/real-person-ip). Mutually exclusive with image_url. */
		real_face_asset_id?: string;
		/** Optional final-frame seed image for first-and-last-frame interpolation. Requires image_url and a Seedance model. */
		last_frame_url?: string;
		/** Optional Seedance omni / multi-reference images (up to 9 on the 2.0 family, 30 on seedance-2.5). Cite them as "image 1", "image 2" in the prompt. Mutually exclusive with image_url, last_frame_url, and real_face_asset_id. */
		reference_image_urls?: Array<string>;
		/** Optional explicit mode assertion. If provided, it must match the seed fields: text=no seed inputs, image=image_url or real_face_asset_id, first_last_frame=image_url+last_frame_url, reference=reference_image_urls and/or reference_videos / reference_audios. */
		input_type?: 'text' | 'image' | 'first_last_frame' | 'reference';
		/** Optional Seedance reference-to-video (r2v / multimodal_reference): up to 3 reference video clips that condition the generation, each within the model's ceiling (15.2s on the 2.0 family, 30.2s on seedance-2.5). Billed per reference second, quoted at that ceiling. Its own mode — combinable with… */
		reference_videos?: Array<{
			role?: 'reference';
			url: string;
			/** Optional declared clip length. Not used for pricing (every clip is quoted at the model's reference-clip ceiling); a declaration over that ceiling is refused with a free 400 before payment. */
			duration_seconds?: number;
		}>;
		/** Optional Seedance reference audio (multimodal_reference): up to 3 reference audio clips, each within the model's ceiling. Requires a reference image or video alongside. Same mode as reference_videos. */
		reference_audios?: Array<{
			role?: 'reference';
			url: string;
			/** Optional declared clip length. Not used for pricing (every clip is quoted at the model's reference-clip ceiling); a declaration over that ceiling is refused with a free 400 before payment. */
			duration_seconds?: number;
		}>;
		/** Duration billed for (defaults to model default) */
		duration_seconds?: number;
		resolution?: string;
		aspect_ratio?: string;
	};
	'videos.getJob': {
		id: string;
	};
	'videos.listModels': Record<string, never>;
};

export type BlockRunOperationOutputs = {
	'audio.generateEffect': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'audio.listModels': {
		object?: string | null;
		data?: Array<{
			id?: string | null;
			object?: string | null;
			owned_by?: string | null;
			name?: string | null;
			pricing?: {
				input?: number | null;
				output?: number | null;
				cache_read?: number | null;
				cache_write?: number | null;
			} | null;
		}> | null;
	};
	'audio.listVoices': {
		object?: string | null;
		endpoint?: string | null;
		note?: string | null;
		data?: Array<{
			voice_id?: string | null;
			name?: string | null;
			alias?: string | null;
			category?: string | null;
			preview_url?: string | null;
			labels?: Record<string, BlockRunJsonValue> | null;
		}> | null;
	};
	'audio.synthesize': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'billing.exportUsage': FileOutput;
	'billing.getCredits': {
		object?: string | null;
		account_id?: string | null;
		billing_mode?: string | null;
		currency?: string | null;
		granted_usd?: number | null;
		spent_usd?: number | null;
		remaining_usd?: number | null;
		blocked?: boolean | null;
		blocked_reason?: string | null;
		data?: {
			total_credits?: number | null;
			total_usage?: number | null;
		} | null;
	};
	'billing.getGeneration': {
		data?: {
			id?: string | null;
			total_cost?: number | null;
			cost_state?: string | null;
			job_id?: string | null;
			job_status?: string | null;
			complete?: boolean | null;
		} | null;
	};
	'billing.getKeyUsage': {
		data?: {
			usage?: number | null;
			usage_daily?: number | null;
			usage_weekly?: number | null;
			usage_monthly?: number | null;
			limit?: number | null;
			limit_remaining?: number | null;
			budgets?: Array<Record<string, BlockRunJsonValue>> | null;
			effective_budget?: Record<string, BlockRunJsonValue> | null;
		} | null;
		unavailable_days?: Array<string> | null;
		counted_through?: string | null;
	};
	'billing.listActivity': {
		data?: Array<{
			date?: string | null;
			model?: string | null;
			endpoint_id?: string | null;
			provider_name?: string | null;
			usage?: number | null;
			requests?: number | null;
			prompt_tokens?: number | null;
			completion_tokens?: number | null;
			reasoning_tokens?: number | null;
		}> | null;
		unavailable_days?: Array<string> | null;
		counted_through?: string | null;
	};
	'billing.listUsage': {
		object?: string | null;
		data?: Array<{
			request_id?: string | null;
			timestamp?: string | null;
			endpoint?: string | null;
			model?: string | null;
			job_id?: string | null;
			job_status?: string | null;
			kind?: string | null;
			input_tokens?: number | null;
			output_tokens?: number | null;
			cost_usd?: number | null;
			cost_state?: string | null;
			status?: number | null;
			correction_of?: string | null;
		}> | null;
		next_cursor?: string | null;
		unavailable_days?: Array<string> | null;
	};
	'billing.summarizeUsage': {
		object?: string | null;
		window?: {
			from?: string | null;
			to?: string | null;
			preset?: string | null;
			timezone?: string | null;
			day_aligned?: boolean | null;
		} | null;
		totals?: {
			usd?: number | null;
			calls?: number | null;
			tokens?: number | null;
			unpriced_calls?: number | null;
		} | null;
		per_day?: Array<{
			date?: string | null;
			usd?: number | null;
			calls?: number | null;
		}> | null;
		per_model?: Array<{
			model?: string | null;
			usd?: number | null;
			calls?: number | null;
			input_tokens?: number | null;
			output_tokens?: number | null;
		}> | null;
		per_endpoint?: Array<{
			path?: string | null;
			usd?: number | null;
			calls?: number | null;
			unpriced?: number | null;
		}> | null;
		per_key?: Array<{
			key_prefix?: string | null;
			usd?: number | null;
			calls?: number | null;
			unpriced?: number | null;
		}> | null;
		last_call_at?: string | null;
		unavailable_days?: Array<string> | null;
		counted_through?: string | null;
	};
	'chat.create': {
		id?: string | null;
		object?: string | null;
		created?: number | null;
		model?: string | null;
		choices?: Array<{
			index?: number | null;
			message?: {
				role?: string | null;
				content?: string | null;
			} | null;
			finish_reason?: string | null;
		}> | null;
		usage?: {
			prompt_tokens?: number | null;
			completion_tokens?: number | null;
			total_tokens?: number | null;
		} | null;
	};
	'decisions.create': {
		id?: string | null;
		object?: string | null;
		model?: string | null;
		answers?: Array<{
			type?: string | null;
			name?: string | null;
			probability?: number | null;
			confidence?: number | null;
			choice?: string | null;
			score?: number | null;
			probabilities?: Array<{
				probability?: number | null;
			}> | null;
		}> | null;
		usage?: {
			input_tokens?: number | null;
			output_tokens?: number | null;
		} | null;
	};
	'exa.answer': {
		answer?: string | null;
		citations?: Array<{
			url?: string | null;
			title?: string | null;
			id?: string | null;
		}> | null;
	};
	'exa.findSimilar': {
		requestId?: string | null;
		results?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			text?: string | null;
			publishedDate?: string | null;
			highlights?: Array<string> | null;
		}> | null;
	};
	'exa.getContents': {
		requestId?: string | null;
		results?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			text?: string | null;
			publishedDate?: string | null;
			highlights?: Array<string> | null;
		}> | null;
	};
	'exa.search': {
		requestId?: string | null;
		results?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			text?: string | null;
			publishedDate?: string | null;
			highlights?: Array<string> | null;
		}> | null;
	};
	'images.edit': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'images.generate': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'images.getResult': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'images.listHistory': {
		data?: Array<{
			id?: string | null;
			object?: string | null;
			status?: string | null;
			model?: string | null;
			created?: number | null;
			poll_url?: string | null;
			data?: Array<{
				url?: string | null;
				b64_json?: string | null;
				format?: string | null;
				duration_seconds?: number | null;
				credits?: number | null;
			}> | null;
			error?: {
				code?: string | null;
				message?: string | null;
			} | null;
		}> | null;
		next_cursor?: string | null;
	};
	'images.listModels': {
		object?: string | null;
		data?: Array<{
			id?: string | null;
			object?: string | null;
			owned_by?: string | null;
			name?: string | null;
			pricing?: {
				input?: number | null;
				output?: number | null;
				cache_read?: number | null;
				cache_write?: number | null;
			} | null;
		}> | null;
	};
	'messages.create': {
		id?: string | null;
		type?: string | null;
		role?: string | null;
		model?: string | null;
		content?: Array<{
			type?: string | null;
			text?: string | null;
		}> | null;
		stop_reason?: string | null;
		usage?: {
			input_tokens?: number | null;
			output_tokens?: number | null;
		} | null;
	};
	'models.list': {
		object?: string | null;
		data?: Array<{
			id?: string | null;
			object?: string | null;
			owned_by?: string | null;
			name?: string | null;
			pricing?: {
				input?: number | null;
				output?: number | null;
				cache_read?: number | null;
				cache_write?: number | null;
			} | null;
		}> | null;
	};
	'music.generate': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'music.getJob': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'responses.create': {
		id?: string | null;
		object?: string | null;
		model?: string | null;
		status?: string | null;
		output?: Array<{
			type?: string | null;
		}> | null;
		usage?: {
			input_tokens?: number | null;
			output_tokens?: number | null;
		} | null;
	};
	'search.live': {
		query?: string | null;
		/** Grok-written summary of the results */
		summary?: string | null;
		citations?: Array<{
			url?: string | null;
			title?: string | null;
		}> | null;
		sources_used?: number | null;
		model?: string | null;
		id?: string | null;
		status?: string | null;
		poll_url?: string | null;
	};
	'videos.generate': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'videos.getJob': {
		id?: string | null;
		object?: string | null;
		status?: string | null;
		model?: string | null;
		created?: number | null;
		poll_url?: string | null;
		data?: Array<{
			url?: string | null;
			b64_json?: string | null;
			format?: string | null;
			duration_seconds?: number | null;
			credits?: number | null;
		}> | null;
		error?: {
			code?: string | null;
			message?: string | null;
		} | null;
	};
	'videos.listModels': {
		object?: string | null;
		data?: Array<{
			id?: string | null;
			object?: string | null;
			owned_by?: string | null;
			name?: string | null;
			pricing?: {
				input?: number | null;
				output?: number | null;
				cache_read?: number | null;
				cache_write?: number | null;
			} | null;
		}> | null;
	};
};
