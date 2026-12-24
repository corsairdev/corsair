import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import {
	CandidateSchema,
	ContentSchema,
	GenerationConfigSchema,
	SafetySettingSchema,
	ToolSchema,
	UsageMetadataSchema,
} from '../schema/content';
import { FileNameSchema, GeminiFileSchema } from '../schema/files';
import { GeneratedImageSchema } from '../schema/images';
import {
	InteractionErrorSchema,
	InteractionIdSchema,
	InteractionSchema,
	InteractionUsageSchema,
} from '../schema/interactions';
import {
	GEMINI_DECISION_MODELS,
	GEMINI_EMBEDDING_MODELS,
	GEMINI_IMAGE_MODELS,
	GEMINI_SPEECH_MODELS,
	GEMINI_TEXT_MODELS,
	GEMINI_VIDEO_MODELS,
	ModelIdSchema,
	ModelSchema,
} from '../schema/models';
import { VoiceSchema } from '../schema/voices';

const model = <const T extends readonly [string, ...string[]]>(
	ids: T,
	what: string,
) => ModelIdSchema.default(ids[0]).describe(`${what}: ${ids.join(', ')}`);

const paging = {
	pageSize: z.number().optional(),
	pageToken: z
		.string()
		.optional()
		.describe('nextPageToken from the page before'),
};

// ── content ──────────────────────────────────────────────────────────────────

const CountTokensInputSchema = z.object({
	model: model(GEMINI_TEXT_MODELS, 'Model to count for'),
	contents: z.array(ContentSchema).describe('The content to count tokens for'),
	systemInstruction: ContentSchema.optional(),
	tools: z.array(ToolSchema).optional(),
});

const CountTokensResponseSchema = z
	.object({
		totalTokens: z.number(),
		cachedContentTokenCount: z.number().optional(),
	})
	.catchall(z.unknown());
export type CountTokensResponse = z.infer<typeof CountTokensResponseSchema>;

const embedding = {
	model: model(GEMINI_EMBEDDING_MODELS, 'Embedding model').describe(
		`Embedding model: ${GEMINI_EMBEDDING_MODELS.join(', ')}. Vectors from different models can't be compared, so keep to one`,
	),
	taskType: z
		.string()
		.optional()
		.describe(
			'Task hint for gemini-embedding-001: SEMANTIC_SIMILARITY, RETRIEVAL_QUERY, RETRIEVAL_DOCUMENT, CLASSIFICATION or CLUSTERING. gemini-embedding-2 ignores it: put the task in the text',
		),
	title: z
		.string()
		.optional()
		.describe('Title of the document, with taskType RETRIEVAL_DOCUMENT'),
	outputDimensionality: z
		.number()
		.int()
		.optional()
		.describe(
			'Length of the vector: 3072 (default), 1536 or 768. gemini-embedding-001 returns a shorter one unnormalized',
		),
};

const EmbedContentInputSchema = z.object({
	...embedding,
	content: ContentSchema.describe('The content to embed, as one vector'),
});

const EmbeddingSchema = z
	.object({ values: z.array(z.number()) })
	.catchall(z.unknown());

const EmbedContentResponseSchema = z
	.object({ embedding: EmbeddingSchema })
	.catchall(z.unknown());
export type EmbedContentResponse = z.infer<typeof EmbedContentResponseSchema>;

const BatchEmbedContentsInputSchema = z.object({
	...embedding,
	contents: z
		.array(ContentSchema)
		.min(1)
		.describe('What to embed: one vector for each entry, in the same order'),
});

const BatchEmbedContentsResponseSchema = z
	.object({ embeddings: z.array(EmbeddingSchema) })
	.catchall(z.unknown());
export type BatchEmbedContentsResponse = z.infer<
	typeof BatchEmbedContentsResponseSchema
>;

const GenerateContentInputSchema = z.object({
	model: model(GEMINI_TEXT_MODELS, 'Model to generate with'),
	contents: z
		.array(ContentSchema)
		.describe('Conversation contents to generate a response for'),
	stripFences: z
		.boolean()
		.optional()
		.describe('Strip markdown code fences from the convenience text field'),
	generationConfig: GenerationConfigSchema.optional(),
	safetySettings: z.array(SafetySettingSchema).optional(),
	systemInstruction: ContentSchema.optional(),
	tools: z.array(ToolSchema).optional(),
	// unknown: Google's own object, passed on as it is.
	toolConfig: z.record(z.string(), z.unknown()).optional(),
	cachedContent: z
		.string()
		.optional()
		.describe('Name of a cached content, cachedContents/…'),
	serviceTier: z.enum(['standard', 'flex', 'priority']).optional(),
	// Only false: this is a read, and true would ask Google to keep a copy.
	store: z
		.literal(false)
		.optional()
		.describe(
			'false keeps the request out of the project logs. Paid projects made since October 2026 log it otherwise',
		),
	labels: z.record(z.string(), z.string()).optional(),
});

const GenerateContentResponseSchema = z
	.object({
		candidates: z.array(CandidateSchema).optional(),
		promptFeedback: z
			.object({ blockReason: z.string().optional() })
			.catchall(z.unknown())
			.optional()
			.describe('Says why, when the prompt was blocked and nothing came back'),
		usageMetadata: UsageMetadataSchema.optional(),
		modelVersion: z.string().optional(),
		responseId: z.string().optional(),
		text: z
			.string()
			.optional()
			.describe(
				'Convenience field: concatenated non-thought text from the first candidate',
			),
	})
	.catchall(z.unknown());
export type GenerateContentResponse = z.infer<
	typeof GenerateContentResponseSchema
>;

// ── interactions ─────────────────────────────────────────────────────────────

// Field names are Google's own: this API is snake_case, unlike the rest.
const CreateInteractionInputSchema = z
	.object({
		model: ModelIdSchema.optional().describe(
			`Model to run, for example ${GEMINI_TEXT_MODELS.slice(0, 3).join(', ')}. Give this or agent`,
		),
		agent: z
			.string()
			.optional()
			.describe(
				'Agent to run instead of a model, for example deep-research-preview-04-2026 or antigravity-preview-09-2026',
			),
		input: z
			.union([
				z.string(),
				z.array(z.object({ type: z.string() }).catchall(z.unknown())),
			])
			.describe(
				'The prompt, or a list such as [{type: "image", uri, mime_type}, {type: "text", text}]',
			),
		system_instruction: z.string().optional(),
		previous_interaction_id: InteractionIdSchema.optional().describe(
			'Continue a stored interaction. Its tools, system_instruction and generation_config are not carried over',
		),
		tools: z
			.array(z.object({ type: z.string() }).catchall(z.unknown()))
			.optional()
			.describe(
				'For example [{type: "google_search"}], or url_context, code_execution, file_search, function, mcp_server',
			),
		response_format: z
			.union([
				z.record(z.string(), z.unknown()),
				z.array(z.record(z.string(), z.unknown())),
			])
			.optional()
			.describe(
				'For JSON: {type: "text", mime_type: "application/json", schema}. Use videos.generateVideos for video and audio.generateSpeech for speech',
			),
		generation_config: z
			.object({
				thinking_level: z
					.enum(['minimal', 'low', 'medium', 'high', 'xhigh'])
					.optional(),
				max_output_tokens: z.number().optional(),
			})
			.catchall(z.unknown())
			.optional(),
		agent_config: z.record(z.string(), z.unknown()).optional(),
		continuation_token: z
			.string()
			.optional()
			.describe(
				'From an interaction that ended with status requires_continuation: send the same request again with it to go on',
			),
		background: z
			.boolean()
			.optional()
			.describe(
				'Return at once with an id and read the result with interactions.get. For long work, agents above all. Needs store',
			),
		store: z
			.boolean()
			.optional()
			.describe(
				'Default true: Google keeps the interaction (1 day on the free tier, 55 days on paid) so it can be read back or continued',
			),
		service_tier: z.enum(['standard', 'flex', 'priority']).optional(),
		safety_settings: z
			.array(z.object({ type: z.string() }).catchall(z.unknown()))
			.optional(),
		labels: z.record(z.string(), z.string()).optional(),
	})
	.refine((input) => Boolean(input.model) !== Boolean(input.agent), {
		message: 'Give either model or agent, not both',
	});

const InteractionResponseSchema = InteractionSchema.extend({
	text: z
		.string()
		.optional()
		.describe(
			'Convenience field: the text of the answer, joined from the model_output steps',
		),
});

const InteractionByIdInputSchema = z.object({
	id: InteractionIdSchema.describe('The id interactions.create returned'),
});

const DeleteInteractionResponseSchema = z.object({
	id: z.string(),
	deleted: z.boolean(),
});

// ── decisions ────────────────────────────────────────────────────────────────

const QuestionText = z.string().min(1).describe('The full question to answer');

const DecisionQuestionSchema = z.discriminatedUnion('type', [
	z.object({
		type: z.literal('noul').describe('Yes or no'),
		instructions: QuestionText,
		criteria: z
			.object({
				true_description: z.string().optional(),
				false_description: z.string().optional(),
			})
			.optional()
			.describe('What counts as yes and as no, when the question leaves doubt'),
	}),
	z.object({
		type: z.literal('choice').describe('One of a fixed set'),
		instructions: QuestionText,
		criteria: z
			.record(z.string(), z.string())
			.describe(
				'Each option and when it applies, for example {"billing": "Payments and refunds", "other": ""}',
			),
	}),
	z.object({
		type: z.literal('score').describe('A place on a scale'),
		instructions: QuestionText,
		criteria: z
			.array(z.string().min(1))
			.min(2)
			.describe(
				'The levels, lowest first, for example ["calm", "annoyed", "furious"]. The score is the position, from 0',
			),
	}),
]);

const CreateDecisionInputSchema = z.object({
	model: model(GEMINI_DECISION_MODELS, 'Decision model'),
	input: z
		.union([
			z.string().min(1),
			z
				.array(
					z.object({
						type: z.enum(['text', 'image', 'audio', 'video', 'document']),
						text: z.string().optional(),
						uri: z
							.string()
							.optional()
							.describe(
								'A public https link, or the uri files.upload returned',
							),
						data: z.string().optional().describe('Base64'),
						mime_type: z.string().optional(),
						resolution: z
							.enum(['low', 'medium', 'high', 'ultra_high'])
							.optional(),
					}),
				)
				.min(1),
		])
		.describe(
			'What to judge: text, or a list with images, audio, video or PDFs',
		),
	questions: z
		.record(z.string().regex(/^[\w-]{1,64}$/), DecisionQuestionSchema)
		.describe(
			'Up to 1,000 questions by a name of your own; the answers come back under the same names',
		),
});

const DecisionAnswerSchema = z
	.object({
		type: z.string(),
		confidence: z.number().describe('0 to 1'),
		noul: z.number().optional().describe('How likely yes is, 0 to 1'),
		choice: z.string().optional(),
		score: z.number().optional(),
		probabilities: z.record(z.string(), z.number()).optional(),
	})
	.catchall(z.unknown());

const CreateDecisionResponseSchema = z
	.object({
		answers: z.record(z.string(), DecisionAnswerSchema),
		usage: InteractionUsageSchema.optional(),
	})
	.catchall(z.unknown());
export type CreateDecisionResponse = z.infer<
	typeof CreateDecisionResponseSchema
>;

// ── images ───────────────────────────────────────────────────────────────────

const GenerateImageInputSchema = z.object({
	model: model(GEMINI_IMAGE_MODELS, 'Nano Banana image model'),
	prompt: z.string().describe('Text prompt describing the image to generate'),
	referenceImages: z
		.array(
			z.union([
				z.object({
					mimeType: z.string(),
					data: z.string().describe('Base64-encoded reference image bytes'),
				}),
				FileInputSchema,
			]),
		)
		.optional()
		.describe('Images to edit, combine or take a style from'),
	generationConfig: GenerationConfigSchema.optional().describe(
		'Size and shape go in imageConfig, for example {imageConfig: {aspectRatio: "16:9", imageSize: "2K"}}',
	),
});

const GenerateImageResponseSchema = z.object({
	images: z.array(GeneratedImageSchema),
	candidates: z.array(CandidateSchema).optional(),
	usageMetadata: UsageMetadataSchema.optional(),
});
export type GenerateImageResponse = z.infer<typeof GenerateImageResponseSchema>;

// ── audio ────────────────────────────────────────────────────────────────────

const GenerateSpeechInputSchema = z
	.object({
		model: model(GEMINI_SPEECH_MODELS, 'Speech model'),
		text: z
			.string()
			.min(1)
			.optional()
			.describe(
				'What to say, word for word. Tags such as <laugh> and <short pause> are acted out',
			),
		style: z
			.string()
			.optional()
			.describe('How to say it, for example "calm and slow"'),
		voice: z
			.string()
			.default('Kore')
			.describe('A voice name or id from audio.listVoices'),
		turns: z
			.array(
				z.object({
					speaker: z.string(),
					text: z.string().min(1),
					style: z.string().optional(),
				}),
			)
			.min(1)
			.optional()
			.describe('A dialogue, one entry a turn, in place of text'),
		speakers: z
			.array(z.object({ speaker: z.string(), voice: z.string() }))
			.min(1)
			.optional()
			.describe('The voice of each speaker in turns'),
		mimeType: z
			.enum([
				'audio/wav',
				'audio/mp3',
				'audio/ogg_opus',
				'audio/l16',
				'audio/mulaw',
				'audio/alaw',
			])
			.default('audio/wav'),
		sampleRate: z.number().int().optional().describe('In Hz, default 24000'),
	})
	.refine((input) => Boolean(input.text) !== Boolean(input.turns), {
		message: 'Give either text, or turns with speakers',
	})
	.refine((input) => Boolean(input.turns) === Boolean(input.speakers), {
		message: 'turns and speakers go together',
	})
	.refine(
		(input) =>
			(input.turns ?? []).every((turn) =>
				input.speakers?.some(({ speaker }) => speaker === turn.speaker),
			),
		{ message: 'Every speaker in turns needs a voice in speakers' },
	);

const GenerateSpeechResponseSchema = FileOutputSchema.extend({
	model: z.string().optional(),
	usage: InteractionUsageSchema.optional(),
});

const ListVoicesInputSchema = z.object({
	search: z
		.string()
		.optional()
		.describe('Text to find in the name or description'),
	language_code: z
		.array(z.string())
		.optional()
		.describe('For example ["en-US", "en-GB"]'),
	region_code: z.array(z.string()).optional(),
	accent: z.array(z.string()).optional(),
	gender: z.array(z.enum(['female', 'male', 'neutral'])).optional(),
	pitch: z.array(z.enum(['low', 'medium', 'high'])).optional(),
	persona: z.array(z.string()).optional(),
	context: z.array(z.string()).optional().describe('For example ["Audiobook"]'),
	type: z
		.array(z.enum(['prebuilt', 'prompted', 'replicated']))
		.optional()
		.describe("Google's own voices, or ones made in the account"),
	page_size: z.number().int().optional().describe('Default 50, at most 1000'),
	page_token: z
		.string()
		.optional()
		.describe('next_page_token from the page before'),
});

const ListVoicesResponseSchema = z.object({
	voices: z.array(VoiceSchema),
	next_page_token: z.string().optional(),
});
export type ListVoicesResponse = z.infer<typeof ListVoicesResponseSchema>;

// ── videos ───────────────────────────────────────────────────────────────────

const GenerateVideosInputSchema = z.object({
	model: model(GEMINI_VIDEO_MODELS, 'Gemini Omni video model'),
	prompt: z
		.string()
		.describe('The video to generate, or the change to make to one'),
	images: z
		.array(FileInputSchema)
		.max(6)
		.optional()
		.describe(
			'Images to animate or keep to. Two images with a prompt that says so are the first and last frame',
		),
	previousInteractionId: InteractionIdSchema.optional().describe(
		'Edit or extend a video generated before: the interactionId it had',
	),
	videoUri: z
		.string()
		.optional()
		.describe(
			'Edit or extend a video of your own, at most 15 seconds: the uri files.upload returned, once the file is ACTIVE',
		),
	aspectRatio: z.enum(['16:9', '9:16']).optional().describe('Default 16:9'),
	resolution: z
		.enum(['360p', '720p', '1080p', '4k'])
		.optional()
		.describe('Default 720p. Google charges more for a higher one'),
	durationSeconds: z
		.number()
		.int()
		.min(3)
		.max(15)
		.optional()
		.describe('3 to 15, default 10. At most 10 when extending a video'),
	task: z
		.enum([
			'text_to_video',
			'image_to_video',
			'reference_to_video',
			'edit',
			'extend',
		])
		.optional()
		.describe('Leave out unless the prompt alone picks the wrong one'),
});

// Google says where an interaction stands in several statuses. The read adds a
// `state` so a job has one value to follow.
export const VIDEO_OPERATION_STATES = [
	'RUNNING',
	'SUCCEEDED',
	'FAILED',
] as const;

const VideoInteractionSchema = z.object({
	interactionId: z
		.string()
		.describe(
			'Pass to videos.getVideosOperation or videos.waitForVideo, or as previousInteractionId to edit the video',
		),
	state: z
		.enum(VIDEO_OPERATION_STATES)
		.describe(
			'RUNNING until it ends; then SUCCEEDED with a video, or FAILED with an error or no video',
		),
	status: z.string().describe("Google's own status"),
	model: z.string().optional(),
	text: z
		.string()
		.optional()
		.describe('What the model said, often why there is no video'),
	errors: z.array(InteractionErrorSchema).optional(),
	usage: InteractionUsageSchema.optional(),
	created: z.string().optional(),
	updated: z.string().optional(),
});
export type GetVideosOperationResponse = z.infer<typeof VideoInteractionSchema>;

const GetVideosOperationInputSchema = z.object({
	interactionId: InteractionIdSchema.describe(
		'The interactionId videos.generateVideos returned',
	),
});

const WaitForVideoInputSchema = z.object({
	interactionId: InteractionIdSchema.describe(
		'The interactionId videos.generateVideos returned',
	),
	pollIntervalMs: z
		.number()
		.min(1)
		.default(10_000)
		.describe('Delay between status checks'),
	timeoutMs: z
		.number()
		.default(300_000)
		.describe('Give up and return done=false after this long'),
});

const WaitForVideoResponseSchema = z.object({
	interactionId: z.string(),
	done: z.boolean(),
	data: z
		.object({
			video_file: FileOutputSchema.extend({ mimeType: z.string() }).optional(),
		})
		.optional(),
	error: z
		.object({ code: z.string().optional(), message: z.string().optional() })
		.optional(),
});
export type WaitForVideoResponse = z.infer<typeof WaitForVideoResponseSchema>;

// ── files ────────────────────────────────────────────────────────────────────

const UploadFileInputSchema = z.object({
	file: FileInputSchema,
	displayName: z
		.string()
		.max(512)
		.optional()
		.describe('Name to show. Default: the name of the file'),
});

const ListFilesInputSchema = z.object(paging);

const ListFilesResponseSchema = z.object({
	files: z.array(GeminiFileSchema),
	nextPageToken: z.string().optional(),
});
export type ListFilesResponse = z.infer<typeof ListFilesResponseSchema>;

const FileByNameInputSchema = z.object({ name: FileNameSchema });

const DeleteFileResponseSchema = z.object({
	name: z.string(),
	deleted: z.boolean(),
});

// ── models ───────────────────────────────────────────────────────────────────

const ListModelsInputSchema = z.object(paging);

const ListModelsResponseSchema = z.object({
	models: z.array(ModelSchema),
	nextPageToken: z.string().optional(),
});
export type ListModelsResponse = z.infer<typeof ListModelsResponseSchema>;

const GetModelInputSchema = z.object({
	model: ModelIdSchema.describe('For example gemini-3.8-flash'),
});
export type GetModelResponse = z.infer<typeof ModelSchema>;

// ── Aggregate maps ───────────────────────────────────────────────────────────

export const GeminiEndpointInputSchemas = {
	countTokens: CountTokensInputSchema,
	embedContent: EmbedContentInputSchema,
	batchEmbedContents: BatchEmbedContentsInputSchema,
	generateContent: GenerateContentInputSchema,
	createDecision: CreateDecisionInputSchema,
	createInteraction: CreateInteractionInputSchema,
	getInteraction: InteractionByIdInputSchema,
	cancelInteraction: InteractionByIdInputSchema,
	deleteInteraction: InteractionByIdInputSchema,
	generateImage: GenerateImageInputSchema,
	generateSpeech: GenerateSpeechInputSchema,
	listVoices: ListVoicesInputSchema,
	generateVideos: GenerateVideosInputSchema,
	getVideosOperation: GetVideosOperationInputSchema,
	waitForVideo: WaitForVideoInputSchema,
	uploadFile: UploadFileInputSchema,
	listFiles: ListFilesInputSchema,
	getFile: FileByNameInputSchema,
	deleteFile: FileByNameInputSchema,
	listModels: ListModelsInputSchema,
	getModel: GetModelInputSchema,
} as const;

export const GeminiEndpointOutputSchemas = {
	countTokens: CountTokensResponseSchema,
	embedContent: EmbedContentResponseSchema,
	batchEmbedContents: BatchEmbedContentsResponseSchema,
	generateContent: GenerateContentResponseSchema,
	createDecision: CreateDecisionResponseSchema,
	createInteraction: InteractionResponseSchema,
	getInteraction: InteractionResponseSchema,
	cancelInteraction: InteractionResponseSchema,
	deleteInteraction: DeleteInteractionResponseSchema,
	generateImage: GenerateImageResponseSchema,
	generateSpeech: GenerateSpeechResponseSchema,
	listVoices: ListVoicesResponseSchema,
	generateVideos: VideoInteractionSchema,
	getVideosOperation: VideoInteractionSchema,
	waitForVideo: WaitForVideoResponseSchema,
	uploadFile: GeminiFileSchema,
	listFiles: ListFilesResponseSchema,
	getFile: GeminiFileSchema,
	deleteFile: DeleteFileResponseSchema,
	listModels: ListModelsResponseSchema,
	getModel: ModelSchema,
} as const;

/** What a caller passes: a field with a default can be left out. */
export type GeminiEndpointInputs = {
	[K in keyof typeof GeminiEndpointInputSchemas]: z.input<
		(typeof GeminiEndpointInputSchemas)[K]
	>;
};

export type GeminiEndpointOutputs = {
	[K in keyof typeof GeminiEndpointOutputSchemas]: z.infer<
		(typeof GeminiEndpointOutputSchemas)[K]
	>;
};
