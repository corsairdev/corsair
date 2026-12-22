import { z } from 'zod';
import {
	ImportlyBalance,
	ImportlyBasicMetadataStatus,
	ImportlyCollectionStatus,
	ImportlyImportStatus,
	ImportlyMetadataStatus,
	ImportlyQueuedJob,
	ImportlyTranscriptionStatus,
} from '../schema/database';

/**
 * Input and output schemas for every Importly endpoint.
 *
 * Inputs mirror the documented request fields one-for-one, so a caller cannot
 * pass a field the API would reject. Outputs reuse the entity schemas in
 * `schema/database.ts`.
 *
 * Every job is asynchronous. The `start*` operations return a `jobId` right
 * away; poll the matching `get*` operation until `status` is `completed` or
 * `failed`.
 */

const UrlSchema = z.url('A valid URL is required');

/** HTTPS URL that receives the result once, when the job finishes. */
const WebhookUrlSchema = z.url('A valid URL is required').optional();

/**
 * A key you generate (for example a UUID) so a retried request never starts a
 * second job or charges twice. 1 to 255 printable ASCII characters.
 */
const IdempotencyKeySchema = z.string().min(1).max(255).optional();

const JobIdInputSchema = z.object({
	/** The `jobId` returned when the job was started. */
	jobId: z.string().min(1, 'Job ID is required'),
});

// ==========================================
// 1. Account (GET /balance)
// ==========================================

/** GET /balance takes no parameters. */
export const AccountBalanceInputSchema = z.object({}).strict();

export type AccountBalanceInput = z.infer<typeof AccountBalanceInputSchema>;

export const AccountBalanceOutputSchema = ImportlyBalance;

export type AccountBalanceOutput = z.infer<typeof AccountBalanceOutputSchema>;

// ==========================================
// 2. Media import (POST /import, GET /import/status)
// ==========================================

export const MediaStartImportInputSchema = z.object({
	/** Public media page URL, such as a YouTube, TikTok or podcast episode link. */
	url: UrlSchema,
	/** Include the video stream. Set to `false` for audio only. Defaults to true. */
	includeVideo: z.boolean().optional(),
	/** Include the audio stream. Set to `false` for video only. Defaults to true. */
	includeAudio: z.boolean().optional(),
	/** Highest video resolution to download. Defaults to `720p`. */
	videoQuality: z
		.enum([
			'lowest',
			'144p',
			'240p',
			'360p',
			'480p',
			'720p',
			'1080p',
			'1440p',
			'2160p',
			'best',
		])
		.optional(),
	/** Highest audio bitrate to download. Defaults to `medium`. */
	audioQuality: z.enum(['lowest', 'low', 'medium', 'high', 'best']).optional(),
	/** Audio-only imports: the format of the file you get. Defaults to `mp3`. */
	audioFormat: z
		.enum(['original', 'mp3', 'm4a', 'opus', 'wav', 'flac'])
		.optional(),
	/** Prefer H.264 video and AAC audio, which play everywhere. Defaults to false. */
	compatibleCodecs: z.boolean().optional(),
	/**
	 * The most this request may cost in total, in dollars, transcript included.
	 * At least $0.01. An import that would cost more is not downloaded.
	 */
	maxCostDollars: z.number().min(0.01).optional(),
	/** Download at the highest lower quality when the requested one cannot be fetched. */
	allowLowerQuality: z.boolean().optional(),
	webhookUrl: WebhookUrlSchema,
	/** Also transcribe the media. The result gains a `transcript` object. */
	includeTranscript: z.boolean().optional(),
	/** With `includeTranscript`: `auto`, `captions` or `ai` (speech-to-text). */
	transcriptMode: z.enum(['auto', 'captions', 'ai']).optional(),
	/** With `includeTranscript`: label who is speaking (`A`, `B`, ...). */
	transcriptSpeakerLabels: z.boolean().optional(),
	/** With `transcriptSpeakerLabels`: the most people who speak (1-50). */
	transcriptSpeakersExpected: z.number().int().min(1).max(50).optional(),
	/** With `includeTranscript`: spoken language code, such as `es` or `pt-BR`. */
	transcriptLanguage: z.string().optional(),
	/** Also copy the file to your own S3-compatible bucket (needs saved S3 settings). */
	store: z.boolean().optional(),
	/** Folder prefix in your bucket, such as `videos/2026`. */
	storagePath: z.string().optional(),
	/** Filename in your bucket without extension. */
	storageFilename: z.string().optional(),
	/** Use this bucket instead of the one in your S3 settings. */
	storageBucket: z.string().optional(),
	/** S3 storage class, such as `STANDARD`. */
	storageClass: z.string().optional(),
	idempotencyKey: IdempotencyKeySchema,
});

export type MediaStartImportInput = z.infer<typeof MediaStartImportInputSchema>;

export const MediaStartImportOutputSchema = ImportlyQueuedJob;

export type MediaStartImportOutput = z.infer<
	typeof MediaStartImportOutputSchema
>;

export const MediaGetImportInputSchema = JobIdInputSchema;

export type MediaGetImportInput = z.infer<typeof MediaGetImportInputSchema>;

/** Once `completed`, `result.mediaUrl` is a signed download link valid for 7 days. */
export const MediaGetImportOutputSchema = ImportlyImportStatus;

export type MediaGetImportOutput = z.infer<typeof MediaGetImportOutputSchema>;

// ==========================================
// 3. Transcript (POST /transcribe, GET /transcribe/status)
// ==========================================

export const TranscriptStartInputSchema = z.object({
	/** Public media URL to transcribe. */
	url: UrlSchema,
	/**
	 * Where the transcript comes from. `auto` (default): the media's captions, or
	 * speech-to-text when it has none. `captions`: captions only. `ai`: always
	 * speech-to-text.
	 */
	mode: z.enum(['auto', 'captions', 'ai']).optional(),
	/** Label who is speaking (`A`, `B`, ...). Always uses speech-to-text. */
	speakerLabels: z.boolean().optional(),
	/** With `speakerLabels`: the most people who speak (1-50). */
	speakersExpected: z.number().int().min(1).max(50).optional(),
	/**
	 * Return the finished transcript in this response when it is ready within
	 * this many seconds (`true` waits 30, at most 60).
	 */
	wait: z.union([z.boolean(), z.number().min(0).max(60)]).optional(),
	/** Spoken language code, such as `es` or `pt-BR`. */
	language: z.string().optional(),
	/** The most this transcript may cost, in dollars. At least 0.003. */
	maxCostDollars: z.number().min(0.003).optional(),
	webhookUrl: WebhookUrlSchema,
	idempotencyKey: IdempotencyKeySchema,
});

export type TranscriptStartInput = z.infer<typeof TranscriptStartInputSchema>;

/**
 * The queued job, or the finished job when `wait` was set and the transcript
 * was ready in time (the same shape as `transcript.get`).
 */
export const TranscriptStartOutputSchema = ImportlyTranscriptionStatus;

export type TranscriptStartOutput = z.infer<typeof TranscriptStartOutputSchema>;

export const TranscriptGetInputSchema = JobIdInputSchema;

export type TranscriptGetInput = z.infer<typeof TranscriptGetInputSchema>;

export const TranscriptGetOutputSchema = ImportlyTranscriptionStatus;

export type TranscriptGetOutput = z.infer<typeof TranscriptGetOutputSchema>;

// ==========================================
// 4. Metadata (POST /metadata, GET /metadata/status)
// ==========================================

export const MetadataStartInputSchema = z.object({
	/** Public media page URL, such as a YouTube, TikTok or podcast episode link. */
	url: UrlSchema,
	webhookUrl: WebhookUrlSchema,
	idempotencyKey: IdempotencyKeySchema,
});

export type MetadataStartInput = z.infer<typeof MetadataStartInputSchema>;

export const MetadataStartOutputSchema = ImportlyQueuedJob;

export type MetadataStartOutput = z.infer<typeof MetadataStartOutputSchema>;

export const MetadataGetInputSchema = JobIdInputSchema;

export type MetadataGetInput = z.infer<typeof MetadataGetInputSchema>;

export const MetadataGetOutputSchema = ImportlyMetadataStatus;

export type MetadataGetOutput = z.infer<typeof MetadataGetOutputSchema>;

// ==========================================
// 5. Basic metadata (POST /metadata/basic, GET /metadata/basic/status)
// ==========================================

export const MetadataStartBasicInputSchema = MetadataStartInputSchema;

export type MetadataStartBasicInput = z.infer<
	typeof MetadataStartBasicInputSchema
>;

export const MetadataStartBasicOutputSchema = ImportlyQueuedJob;

export type MetadataStartBasicOutput = z.infer<
	typeof MetadataStartBasicOutputSchema
>;

export const MetadataGetBasicInputSchema = JobIdInputSchema;

export type MetadataGetBasicInput = z.infer<typeof MetadataGetBasicInputSchema>;

export const MetadataGetBasicOutputSchema = ImportlyBasicMetadataStatus;

export type MetadataGetBasicOutput = z.infer<
	typeof MetadataGetBasicOutputSchema
>;

// ==========================================
// 6. Collection (POST /collection, GET /collection/status)
// ==========================================

export const CollectionStartInputSchema = z.object({
	/** Link of a playlist, channel, profile, album or podcast feed. */
	url: UrlSchema,
	/** The `nextCursor` of the previous page, sent with the same `url`. */
	cursor: z.string().optional(),
	/** Items per page, 1 to 200. Defaults to 50. */
	limit: z.number().int().min(1).max(200).optional(),
	webhookUrl: WebhookUrlSchema,
	idempotencyKey: IdempotencyKeySchema,
});

export type CollectionStartInput = z.infer<typeof CollectionStartInputSchema>;

export const CollectionStartOutputSchema = ImportlyQueuedJob;

export type CollectionStartOutput = z.infer<typeof CollectionStartOutputSchema>;

export const CollectionGetInputSchema = JobIdInputSchema;

export type CollectionGetInput = z.infer<typeof CollectionGetInputSchema>;

export const CollectionGetOutputSchema = ImportlyCollectionStatus;

export type CollectionGetOutput = z.infer<typeof CollectionGetOutputSchema>;

// ==========================================
// Schema collections
// ==========================================

export type ImportlyEndpointInputs = {
	accountBalance: AccountBalanceInput;
	mediaStartImport: MediaStartImportInput;
	mediaGetImport: MediaGetImportInput;
	transcriptStart: TranscriptStartInput;
	transcriptGet: TranscriptGetInput;
	metadataStart: MetadataStartInput;
	metadataGet: MetadataGetInput;
	metadataStartBasic: MetadataStartBasicInput;
	metadataGetBasic: MetadataGetBasicInput;
	collectionStart: CollectionStartInput;
	collectionGet: CollectionGetInput;
};

export type ImportlyEndpointOutputs = {
	accountBalance: AccountBalanceOutput;
	mediaStartImport: MediaStartImportOutput;
	mediaGetImport: MediaGetImportOutput;
	transcriptStart: TranscriptStartOutput;
	transcriptGet: TranscriptGetOutput;
	metadataStart: MetadataStartOutput;
	metadataGet: MetadataGetOutput;
	metadataStartBasic: MetadataStartBasicOutput;
	metadataGetBasic: MetadataGetBasicOutput;
	collectionStart: CollectionStartOutput;
	collectionGet: CollectionGetOutput;
};

export const ImportlyEndpointInputSchemas = {
	accountBalance: AccountBalanceInputSchema,
	mediaStartImport: MediaStartImportInputSchema,
	mediaGetImport: MediaGetImportInputSchema,
	transcriptStart: TranscriptStartInputSchema,
	transcriptGet: TranscriptGetInputSchema,
	metadataStart: MetadataStartInputSchema,
	metadataGet: MetadataGetInputSchema,
	metadataStartBasic: MetadataStartBasicInputSchema,
	metadataGetBasic: MetadataGetBasicInputSchema,
	collectionStart: CollectionStartInputSchema,
	collectionGet: CollectionGetInputSchema,
} as const;

export const ImportlyEndpointOutputSchemas = {
	accountBalance: AccountBalanceOutputSchema,
	mediaStartImport: MediaStartImportOutputSchema,
	mediaGetImport: MediaGetImportOutputSchema,
	transcriptStart: TranscriptStartOutputSchema,
	transcriptGet: TranscriptGetOutputSchema,
	metadataStart: MetadataStartOutputSchema,
	metadataGet: MetadataGetOutputSchema,
	metadataStartBasic: MetadataStartBasicOutputSchema,
	metadataGetBasic: MetadataGetBasicOutputSchema,
	collectionStart: CollectionStartOutputSchema,
	collectionGet: CollectionGetOutputSchema,
} as const;
