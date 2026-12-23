import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** Any video a submit or a read can answer with. */
export const VIDEO_STATUSES = [
	'queued',
	'running',
	'succeeded',
	'failed',
	'cancelled',
] as const;

export const VideoIdSchema = z
	.string()
	.regex(/^vgen_[\w-]+$/)
	.describe('The id videos.create returned, vgen_…');

const FrameSchema = z
	.string()
	.min(1)
	.max(2048)
	.describe('A public https URL of an image, or a file_… id from files.upload');

const NoInputSchema = z.object({}).strict();

const FilesUploadInputSchema = z
	.object({
		file: FileInputSchema.describe(
			'The image: a public URL, or {base64, contentType}. JPEG, PNG, WebP, GIF or HEIC, up to 20 MiB.',
		),
	})
	.strict();

// Strict, so a field this plugin doesn't send is refused before a paid video
// is made without it. Models and their options are checked by the API, whose
// list grows; models.list says what each takes.
const VideosCreateInputSchema = z
	.object({
		model: z.string().min(1).describe('A model id from models.list'),
		prompt: z
			.string()
			.min(1)
			.optional()
			.describe(
				'What happens in the video. With a first frame, some models can do without',
			),
		resolution: z
			.string()
			.describe("One of the model's constraints.resolutions, such as 720p"),
		aspect_ratio: z
			.string()
			.optional()
			.describe(
				"One of the model's constraints.aspect_ratios. Default 16:9 for text to video",
			),
		duration: z
			.number()
			.int()
			.positive()
			.describe("Seconds, within the model's constraints.duration_seconds"),
		max_price_usd: z
			.number()
			.positive()
			.describe(
				"The most this video may cost, in US dollars. Its price is the model's price per second in models.list times duration, rounded up to the cent. When that is more, the call is refused before anything is sent",
			),
		generate_audio: z
			.boolean()
			.optional()
			.describe(
				'Default true. A model whose constraints.sound_always is true refuses false',
			),
		seed: z.number().int().optional(),
		first_frame_url: FrameSchema.optional(),
		last_frame_url: FrameSchema.optional(),
		idempotency_key: z
			.string()
			.regex(/^[A-Za-z0-9._:-]{1,128}$/)
			.optional()
			.describe(
				'Your own id for this video. The same key never starts a second one, so pass it when a step can run twice',
			),
	})
	.strict();

const VideoIdInputSchema = z.object({ id: VideoIdSchema }).strict();

// https://loopling.ai/developers/docs/get-video-generation
const VideoSchema = z
	.object({
		id: z.string(),
		status: z.enum(VIDEO_STATUSES),
		model: z.string().optional(),
		created_at: z.string().optional(),
		completed_at: z.string().optional(),
		progress: z.number().optional(),
		estimated_seconds: z.number().optional(),
		deadline_at: z
			.string()
			.optional()
			.describe('While queued or running: the latest moment it ends'),
		seed: z.number().nullish(),
		usd_payg_reserved: z.number().optional(),
		usd_payg_charged: z
			.number()
			.optional()
			.describe('What it cost in US dollars. Missing until it has ended'),
		video: z
			.object({
				url: z.string(),
				expires_at: z.string(),
				content_type: z.string().optional(),
				duration_seconds: z.number().optional(),
				resolution: z.string().optional(),
				aspect_ratio: z.string().optional(),
				size_bytes: z.number().optional(),
			})
			.passthrough()
			.optional(),
		error: z
			.object({
				code: z.string(),
				message: z.string(),
				param: z.string().optional(),
				reason: z.string().optional(),
				retryable: z.boolean().optional(),
			})
			.passthrough()
			.optional(),
	})
	.passthrough();

const FileSchema = z
	.object({
		id: z.string(),
		kind: z.string().optional(),
		content_type: z.string().optional(),
		bytes: z.number().optional(),
	})
	.passthrough();

// Unlisted fields are dropped: a row's volume price tables would be most of it.
export const VideoModelSchema = z.object({
	id: z.string(),
	label: z.string(),
	pricing: z.object({
		usd_payg_per_second: z.record(z.string(), z.number()),
	}),
	constraints: z.object({
		resolutions: z.array(z.string()),
		aspect_ratios: z.array(z.string()),
		duration_seconds: z.object({ min: z.number(), max: z.number() }),
		max_prompt_chars: z.number(),
		frames: z.boolean().describe('false: takes no first_frame_url'),
		last_frame: z
			.boolean()
			.optional()
			.describe('false: takes a first_frame_url but no last_frame_url'),
		sound_always: z.boolean().describe('true: cannot render without sound'),
	}),
});

const ModelsListResponseSchema = z.object({ data: z.array(VideoModelSchema) });

const AccountGetResponseSchema = z
	.object({
		key: z.object({ name: z.string().nullish() }).passthrough(),
		ink: z
			.object({
				balance: z.number(),
				usd_payg_equivalent: z
					.number()
					.describe('The balance in US dollars, at the pay-as-you-go rate'),
			})
			.passthrough(),
	})
	.passthrough();

export const LooplingEndpointInputSchemas = {
	accountGet: NoInputSchema,
	filesUpload: FilesUploadInputSchema,
	modelsList: NoInputSchema,
	videosCreate: VideosCreateInputSchema,
	videosGet: VideoIdInputSchema,
	videosCancel: VideoIdInputSchema,
} as const;

export const LooplingEndpointOutputSchemas = {
	accountGet: AccountGetResponseSchema,
	filesUpload: FileSchema,
	modelsList: ModelsListResponseSchema,
	videosCreate: VideoSchema,
	videosGet: VideoSchema,
	videosCancel: VideoSchema,
} as const;

export type LooplingEndpointInputs = {
	[K in keyof typeof LooplingEndpointInputSchemas]: z.infer<
		(typeof LooplingEndpointInputSchemas)[K]
	>;
};

export type LooplingEndpointOutputs = {
	[K in keyof typeof LooplingEndpointOutputSchemas]: z.infer<
		(typeof LooplingEndpointOutputSchemas)[K]
	>;
};
