// Generated from Stepfun's OpenAPI spec (https://platform.stepfun.ai/docs/llms.txt,
// fetched 2026-12-12); stepfun-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type StepfunJsonValue =
	| null
	| boolean
	| number
	| string
	| StepfunJsonValue[]
	| { [key: string]: StepfunJsonValue | undefined };

export const STEPFUN_OPERATION_IDS = [
	'account.get',
	'audio.generate',
	'audio.synthesize',
	'chat.complete',
	'messages.create',
	'models.get',
	'models.list',
	'music.get',
	'music.submit',
	'responses.create',
	'tokens.count',
	'voices.listCloned',
	'voices.listSystem',
] as const;

export type StepfunOperationId = (typeof STEPFUN_OPERATION_IDS)[number];

export type StepfunOperationInputs = {
	'account.get': Record<string, never>;
	'audio.generate': {
		model: 'stepaudio-3-gen-preview';
		task: 'text_to_audio';
		roles?: Array<{
			name?: string;
			description?: string;
		}>;
		scripts?: Array<{
			speaker?: string;
			text: string;
		}>;
		instruction?: string;
		pronunciation_map?: Record<string, StepfunJsonValue>;
		text_normalization?: 'standard' | 'enhanced';
		response_format?: 'wav' | 'mp3' | 'flac' | 'opus' | 'pcm';
		speed?: number;
		volume?: number;
		sample_rate?: 8000 | 16000 | 22050 | 24000 | 48000;
	};
	'audio.synthesize': {
		model: 'stepaudio-3-tts' | 'stepaudio-2.5-tts' | 'step-tts-vivid';
		input: string;
		voice: string;
		language?: 'zh' | 'en' | 'ja' | 'ko' | 'fr' | 'es';
		instruction?: string;
		pronunciation_map?:
			| {
					tone: Array<string>;
			  }
			| Array<
					| string
					| {
							tone: string;
					  }
			  >;
		markdown_filter?: boolean;
		response_format?: 'wav' | 'mp3' | 'flac' | 'opus' | 'pcm';
		speed?: number;
		volume?: number;
		sample_rate?: 8000 | 16000 | 22050 | 24000 | 48000;
	};
	'chat.complete': {
		model: string;
		stream?: false;
		temperature?: number;
		top_p?: number;
		messages: Array<
			| {
					role: 'system';
					content: string;
			  }
			| {
					role: 'user';
					content:
						| string
						| Array<
								| {
										type: 'text';
										text: string;
								  }
								| {
										type: 'image_url';
										image_url: {
											url: string;
											detail?: 'low' | 'high';
										};
								  }
								| {
										type: 'video_url';
										video_url: {
											url: string;
										};
								  }
								| {
										type: 'input_audio';
										input_audio: {
											data: string;
										};
								  }
						  >;
			  }
			| {
					role: 'assistant';
					content: string | null;
					reasoning?: string;
					reasoning_content?: string;
					tool_calls?: Array<{
						id: string;
						type: 'function';
						function: {
							name: string;
							arguments: string;
						};
					}>;
			  }
			| {
					role: 'tool';
					content: string;
					tool_call_id: string;
			  }
		>;
		tools?: Array<{
			type: 'function';
			function: {
				name: string;
				description?: string;
				parameters?: Record<string, StepfunJsonValue>;
			};
		}>;
		n?: number;
		max_tokens?: number;
		stop?: string | Array<string>;
		frequency_penalty?: number;
		response_format?: {
			type: 'text' | 'json_object';
		};
		reasoning_format?: 'general' | 'deepseek-style';
		reasoning_effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
	};
	'messages.create': {
		model: string;
		stream?: false;
		temperature?: number;
		top_p?: number;
		messages: Array<{
			role: 'user' | 'assistant';
			content:
				| string
				| Array<{
						type: string;
						text?: string;
						source?: Record<string, StepfunJsonValue>;
						id?: string;
						name?: string;
						input?: Record<string, StepfunJsonValue>;
						tool_use_id?: string;
						content?: string | Array<Record<string, StepfunJsonValue>>;
						is_error?: boolean;
						thinking?: string;
						signature?: string;
				  }>;
		}>;
		max_tokens: number;
		system?:
			| string
			| Array<{
					type: 'text';
					text: string;
			  }>;
		tools?: Array<{
			name: string;
			description?: string;
			input_schema: Record<string, StepfunJsonValue>;
		}>;
		output_config?: {
			effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
		};
		top_k?: number;
		stop_sequences?: Array<string>;
	};
	'models.get': {
		model: string;
	};
	'models.list': Record<string, never>;
	'music.get': {
		task_id: string;
	};
	'music.submit': {
		task: 'text_to_music' | 'music_cover' | 'vocal_to_music';
		model_id: 'stepaudio-3-music-preview';
		caption: string;
		lyrics?: string;
		instrumental?: boolean;
		song_audio?: string;
		vocal_audio?: string;
		response_format?: 'wav' | 'mp3' | 'flac' | 'opus' | 'pcm';
		sample_rate?: number;
		bit_rate?: number;
		lyrics_rewrite?: boolean;
		disable_caption_rewrite?: boolean;
		max_tokens?: number;
		temperature?: number;
		top_k?: number;
		top_p?: number;
		repetition_penalty?: number;
	};
	'responses.create': {
		model: string;
		stream?: false;
		temperature?: number;
		top_p?: number;
		input:
			| string
			| Array<{
					id?: string;
					type?: string;
					role?: string;
					content?: string | Array<Record<string, StepfunJsonValue>>;
					call_id?: string;
					output?: string;
					name?: string;
					arguments?: string;
			  }>;
		instructions?: string;
		max_output_tokens?: number;
		reasoning?: {
			effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
			summary?: string;
		};
		tools?: Array<{
			type: 'function';
			name: string;
			description?: string;
			parameters?: Record<string, StepfunJsonValue>;
			strict?: boolean;
		}>;
		tool_choice?: string | Record<string, StepfunJsonValue>;
		text?: Record<string, StepfunJsonValue>;
	};
	'tokens.count': {
		model: string;
		messages: Array<
			| {
					role: 'system';
					content: string;
			  }
			| {
					role: 'user';
					content:
						| string
						| Array<
								| {
										type: 'text';
										text: string;
								  }
								| {
										type: 'image_url';
										image_url: {
											url: string;
											detail?: 'low' | 'high';
										};
								  }
								| {
										type: 'video_url';
										video_url: {
											url: string;
										};
								  }
								| {
										type: 'input_audio';
										input_audio: {
											data: string;
										};
								  }
						  >;
			  }
			| {
					role: 'assistant';
					content: string | null;
					reasoning?: string;
					reasoning_content?: string;
					tool_calls?: Array<{
						id: string;
						type: 'function';
						function: {
							name: string;
							arguments: string;
						};
					}>;
			  }
			| {
					role: 'tool';
					content: string;
					tool_call_id: string;
			  }
		>;
	};
	'voices.listCloned': {
		limit?: number;
		order?: 'asc' | 'desc';
		before?: string;
		after?: string;
	};
	'voices.listSystem': {
		model: 'stepaudio-2.5-tts';
	};
};

export type StepfunOperationOutputs = {
	'account.get': {
		object?: string | null;
		type?: string | null;
		balance?: number | null;
		total_cash_balance?: number | null;
		total_voucher_balance?: number | null;
	};
	'audio.generate':
		| {
				created?: number | null;
				data?: {
					url?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'audio.synthesize':
		| {
				created?: number | null;
				data?: {
					url?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'chat.complete':
		| {
				id?: string | null;
				object?: string | null;
				created?: number | null;
				model?: string | null;
				choices?: Array<{
					index?: number | null;
					finish_reason?: string | null;
					message?: {
						role?: string | null;
						content?: string | null;
						reasoning?: string | null;
						reasoning_content?: string | null;
						tool_calls?: Array<{
							id?: string | null;
							type?: string | null;
							function?: {
								name?: string | null;
								arguments?: string | null;
							} | null;
						}> | null;
					} | null;
				}> | null;
				usage?: {
					prompt_tokens?: number | null;
					cached_tokens?: number | null;
					completion_tokens?: number | null;
					total_tokens?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'messages.create':
		| {
				id?: string | null;
				type?: string | null;
				role?: string | null;
				model?: string | null;
				content?: Array<{
					type?: string | null;
					text?: string | null;
					source?: Record<string, StepfunJsonValue> | null;
					id?: string | null;
					name?: string | null;
					input?: Record<string, StepfunJsonValue> | null;
					tool_use_id?: string | null;
					content?: (string | Array<Record<string, StepfunJsonValue>>) | null;
					is_error?: boolean | null;
					thinking?: string | null;
					signature?: string | null;
				}> | null;
				stop_reason?: string | null;
				stop_sequence?: string | null;
				usage?: {
					input_tokens?: number | null;
					output_tokens?: number | null;
					cache_creation_input_tokens?: number | null;
					cache_read_input_tokens?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'models.get': {
		id?: string | null;
		created?: number | null;
		object?: string | null;
		owned_by?: string | null;
	};
	'models.list': {
		object?: string | null;
		data?: Array<{
			id?: string | null;
			created?: number | null;
			object?: string | null;
			owned_by?: string | null;
		}> | null;
	};
	'music.get':
		| {
				status?: string | null;
				task?: string | null;
				caption?: string | null;
				lyrics?: string | null;
				response_format?: string | null;
				sample_rate?: number | null;
				audio?: string | null;
				rewritten_caption?: string | null;
				rewritten_lyrics?: string | null;
				error?: Record<string, StepfunJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'music.submit':
		| {
				task_id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'responses.create':
		| {
				id?: string | null;
				object?: string | null;
				created_at?: number | null;
				completed_at?: number | null;
				status?: string | null;
				error?: Record<string, StepfunJsonValue> | null;
				incomplete_details?: Record<string, StepfunJsonValue> | null;
				model?: string | null;
				output?: Array<{
					id?: string | null;
					type?: string | null;
					role?: string | null;
					content?: Array<Record<string, StepfunJsonValue>> | null;
					status?: string | null;
					name?: string | null;
					arguments?: string | null;
					call_id?: string | null;
				}> | null;
				usage?: {
					input_tokens?: number | null;
					output_tokens?: number | null;
					total_tokens?: number | null;
					input_tokens_details?: Record<string, StepfunJsonValue> | null;
					output_tokens_details?: Record<string, StepfunJsonValue> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tokens.count':
		| {
				data?: {
					total_tokens?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'voices.listCloned': {
		object?: string | null;
		data?: Array<{
			id?: string | null;
			file_id?: string | null;
			created_at?: number | null;
		}> | null;
		has_more?: boolean | null;
		first_id?: string | null;
		last_id?: string | null;
	};
	'voices.listSystem': {
		voices?: Array<string> | null;
		'voices-details'?: Record<
			string,
			{
				'voice-name'?: string | null;
				'voice-description'?: string | null;
				recommended_scene?: string | null;
			}
		> | null;
	};
};
