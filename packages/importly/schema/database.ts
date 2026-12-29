import { z } from 'zod';

/**
 * Importly entity schemas.
 *
 * Every schema below mirrors a component of the official Importly OpenAPI
 * description (`https://api.importly.io`, docs at https://www.importly.io/docs).
 * Response objects are `.loose()` so that fields Importly adds later flow
 * through untouched instead of being stripped or rejected.
 *
 * Every Importly job is asynchronous: a `POST` returns a `jobId`, and the
 * matching status endpoint returns the job's `status` (`queued`, `running`,
 * `completed` or `failed`) and, once `completed`, its `result`. A job that
 * fails still answers 200 with `status: 'failed'`, a `message` and a `code`.
 */

/**
 * Standard error payload returned on a non-2xx response.
 *
 * `code` is a stable machine-readable string (`UNAUTHORIZED`,
 * `INSUFFICIENT_BALANCE`, `RATE_LIMITED`, `INVALID_URL`, `INVALID_REQUEST`,
 * `NOT_FOUND`, `INTERNAL_ERROR`, ...). It stays a plain string so a newly
 * introduced code cannot break parsing of an error that is already being
 * surfaced to the caller.
 */
export const ImportlyErrorPayload = z
	.object({
		success: z.literal(false),
		error: z.string(),
		code: z.string(),
		documentationUrl: z.string().optional(),
		requestId: z.string().optional(),
	})
	.loose();

export type ImportlyErrorPayload = z.infer<typeof ImportlyErrorPayload>;

/** Remaining credit for the authenticated API key. Official: GET /balance. */
export const ImportlyBalance = z
	.object({
		balance: z.number(),
		currency: z.string(),
	})
	.loose();

export type ImportlyBalance = z.infer<typeof ImportlyBalance>;

/** `queued` and `running` mean keep polling; `completed` and `failed` are final. */
export const ImportlyJobStatusValue = z.enum([
	'queued',
	'running',
	'completed',
	'failed',
]);

export type ImportlyJobStatusValue = z.infer<typeof ImportlyJobStatusValue>;

/**
 * Handle returned by every `POST` that starts a job. Pass `jobId` as `id` to
 * the matching status endpoint.
 */
export const ImportlyQueuedJob = z
	.object({
		jobId: z.string(),
		status: ImportlyJobStatusValue,
		message: z.string().optional(),
	})
	.loose();

export type ImportlyQueuedJob = z.infer<typeof ImportlyQueuedJob>;

/**
 * Fields every job status carries. A failed job has `message`, `code`,
 * `documentationUrl` and `retryable`; billing context appears when relevant.
 */
const jobStatusFields = {
	jobId: z.string(),
	status: ImportlyJobStatusValue,
	message: z.string().optional(),
	code: z.string().optional(),
	documentationUrl: z.string().optional(),
	retryable: z.boolean().optional(),
	retryAfterSeconds: z.number().optional(),
	balanceDollars: z.number().optional(),
	heldDollars: z.number().optional(),
	// unknown: webhook delivery record shape is open; no closed schema is needed
	webhook: z.record(z.string(), z.unknown()).optional(),
};

/** One timed segment of a transcript. `start` and `end` are seconds. */
export const ImportlyTranscriptSegment = z
	.object({
		start: z.number().optional(),
		end: z.number().optional(),
		text: z.string().optional(),
		/** `A`, `B`, ... Only when `speakerLabels` was requested. */
		speaker: z.string().optional(),
	})
	.loose();

export type ImportlyTranscriptSegment = z.infer<
	typeof ImportlyTranscriptSegment
>;

/**
 * A finished transcript. The shape is the same whichever source produced it:
 * the media's own captions or speech-to-text.
 */
export const ImportlyTranscript = z
	.object({
		text: z.string(),
		source: z.string(),
		captionKind: z.string().nullish(),
		language: z.string().nullable(),
		duration: z.number().nullable(),
		data: z.object({ segments: z.array(ImportlyTranscriptSegment) }).loose(),
		costInDollars: z.number().optional(),
	})
	.loose();

export type ImportlyTranscript = z.infer<typeof ImportlyTranscript>;

/**
 * The transcript attached to an import that set `includeTranscript`. It is a
 * finished transcript, a `running` placeholder, or `skipped` (for example
 * `transcriptMode: 'captions'` on media without captions, at no charge).
 */
export const ImportlyImportTranscript = z
	.object({
		status: z.enum(['completed', 'skipped', 'running']),
		transcribeJobId: z.string().optional(),
		reason: z.string().optional(),
		code: z.string().optional(),
		text: z.string().optional(),
		source: z.string().optional(),
		language: z.string().nullish(),
		duration: z.number().nullish(),
		data: z
			.object({ segments: z.array(ImportlyTranscriptSegment) })
			.loose()
			.optional(),
		costInDollars: z.number().optional(),
	})
	.loose();

export type ImportlyImportTranscript = z.infer<typeof ImportlyImportTranscript>;

/** Where a copy of the file landed in the caller's own S3-compatible bucket. */
export const ImportlyS3Location = z
	.object({
		url: z.string().optional(),
		bucket: z.string().optional(),
		key: z.string().optional(),
	})
	.loose();

export type ImportlyS3Location = z.infer<typeof ImportlyS3Location>;

/**
 * The downloaded file. `mediaUrl` is a signed download link valid for 7 days.
 * Official: `ImportResult`.
 */
export const ImportlyImportResult = z
	.object({
		mediaUrl: z.string().optional(),
		title: z.string().optional(),
		duration: z.number().optional(),
		thumbnailUrl: z.string().optional(),
		filename: z.string().optional(),
		mimeType: z.string().optional(),
		fileSizeBytes: z.number().optional(),
		downloadedBytes: z.number().optional(),
		videoCodec: z.string().optional(),
		audioCodec: z.string().optional(),
		costInDollars: z.number().optional(),
		totalCostInDollars: z.number().optional(),
		transcript: ImportlyImportTranscript.optional(),
		s3Storage: ImportlyS3Location.optional(),
		s3StorageError: z.string().optional(),
		videoQuality: z.string().optional(),
		requestedVideoQuality: z.string().optional(),
	})
	.loose();

export type ImportlyImportResult = z.infer<typeof ImportlyImportResult>;

/** State of an import job. Official: `ImportStatus` — GET /import/status. */
export const ImportlyImportStatus = z
	.object({
		...jobStatusFields,
		result: ImportlyImportResult.optional(),
		estimatedCostDollars: z.number().nullish(),
		costInDollars: z.number().optional(),
		affordableVideoQuality: z.string().nullish(),
		affordableEstimatedCostDollars: z.number().optional(),
		liveStatus: z.string().optional(),
		scheduledStartTime: z.string().optional(),
		startedAt: z.string().nullish(),
		completedAt: z.string().nullish(),
	})
	.loose();

export type ImportlyImportStatus = z.infer<typeof ImportlyImportStatus>;

/**
 * State of a transcription job, or, when `wait` was set and the job finished in
 * time, the finished job straight from `POST /transcribe`.
 * Official: `TranscriptionStatus` — GET /transcribe/status.
 */
export const ImportlyTranscriptionStatus = z
	.object({
		...jobStatusFields,
		result: ImportlyTranscript.optional(),
		availableCaptionLanguages: z.array(z.string()).optional(),
		// unknown: quote shape is advisory and may grow; no closed schema is needed
		quote: z.record(z.string(), z.unknown()).optional(),
	})
	.loose();

export type ImportlyTranscriptionStatus = z.infer<
	typeof ImportlyTranscriptionStatus
>;

/** What a quality tier would cost, per video or audio option. */
const ImportlyDownloadOption = z
	.object({
		estimatedBytes: z.number().nullable().optional(),
		estimatedCost: z.number().nullable().optional(),
	})
	.loose();

/** The download choices (`videoQuality` / `audioQuality`) for a link. */
export const ImportlyDownloadOptions = z
	.object({
		video: z.array(
			ImportlyDownloadOption.extend({
				videoQuality: z.string(),
				width: z.number().nullable().optional(),
				height: z.number().nullable().optional(),
				fps: z.number().nullable().optional(),
				ext: z.string().nullable().optional(),
				h264: z.boolean().optional(),
			}),
		),
		audio: z.array(
			ImportlyDownloadOption.extend({
				audioQuality: z.string(),
				bitrateKbps: z.number().nullable().optional(),
			}),
		),
	})
	.loose();

export type ImportlyDownloadOptions = z.infer<typeof ImportlyDownloadOptions>;

/** Full metadata for a link. Official: `MetadataResult`. */
export const ImportlyMetadata = z
	.object({
		id: z.string().optional(),
		title: z.string().optional(),
		description: z.string().optional(),
		duration: z.number().optional(),
		uploader: z.string().optional(),
		uploader_id: z.string().optional(),
		upload_date: z.string().optional(),
		view_count: z.number().optional(),
		like_count: z.number().optional(),
		thumbnail: z.string().optional(),
		// unknown: thumbnail entries vary per site
		thumbnails: z.array(z.record(z.string(), z.unknown())).optional(),
		downloadOptions: ImportlyDownloadOptions.optional(),
		// unknown: caption tracks are keyed by language code and vary per site
		subtitles: z.record(z.string(), z.unknown()).optional(),
		// unknown: caption tracks are keyed by language code and vary per site
		automatic_captions: z.record(z.string(), z.unknown()).optional(),
		tags: z.array(z.string()).optional(),
		categories: z.array(z.string()).optional(),
		webpage_url: z.string().optional(),
	})
	.loose();

export type ImportlyMetadata = z.infer<typeof ImportlyMetadata>;

/** State of a metadata job. Official: `MetadataStatus` — GET /metadata/status. */
export const ImportlyMetadataStatus = z
	.object({
		...jobStatusFields,
		result: ImportlyMetadata.optional(),
	})
	.loose();

export type ImportlyMetadataStatus = z.infer<typeof ImportlyMetadataStatus>;

/** Title, duration and thumbnail only. Official: `BasicMetadataResult`. */
export const ImportlyBasicMetadata = z
	.object({
		title: z.string().nullish(),
		duration: z.number().nullish(),
		thumbnail: z.string().nullish(),
		isLive: z.boolean().optional(),
	})
	.loose();

export type ImportlyBasicMetadata = z.infer<typeof ImportlyBasicMetadata>;

/**
 * State of a basic metadata job.
 * Official: `BasicMetadataStatus` — GET /metadata/basic/status.
 */
export const ImportlyBasicMetadataStatus = z
	.object({
		...jobStatusFields,
		result: ImportlyBasicMetadata.optional(),
	})
	.loose();

export type ImportlyBasicMetadataStatus = z.infer<
	typeof ImportlyBasicMetadataStatus
>;

/** One item in a collection, with a link to send to import, transcribe or metadata. */
export const ImportlyCollectionItem = z
	.object({
		id: z.string(),
		url: z.string(),
		title: z.string().nullable(),
		duration: z.number().nullable(),
		isLive: z.boolean().nullable(),
		/** True when the item is itself a collection (a playlist in a channel, say). */
		isCollection: z.boolean(),
	})
	.loose();

export type ImportlyCollectionItem = z.infer<typeof ImportlyCollectionItem>;

/**
 * One page of a playlist, channel, profile, album or podcast feed. Send the
 * same link again with `nextCursor` to get the next page.
 */
export const ImportlyCollection = z
	.object({
		collection: z
			.object({
				id: z.string().nullable(),
				url: z.string(),
				title: z.string().nullable(),
				uploader: z.string().nullable(),
				itemCount: z.number().nullable(),
			})
			.loose(),
		items: z.array(ImportlyCollectionItem),
		nextCursor: z.string().nullable(),
		truncated: z.boolean(),
		costInDollars: z.number(),
	})
	.loose();

export type ImportlyCollection = z.infer<typeof ImportlyCollection>;

/** State of a collection job. Official: `CollectionStatus` — GET /collection/status. */
export const ImportlyCollectionStatus = z
	.object({
		...jobStatusFields,
		result: ImportlyCollection.optional(),
		costInDollars: z.number().optional(),
	})
	.loose();

export type ImportlyCollectionStatus = z.infer<typeof ImportlyCollectionStatus>;

export const databaseEntities = {
	balances: ImportlyBalance,
	imports: ImportlyImportStatus,
	transcripts: ImportlyTranscriptionStatus,
	metadata: ImportlyMetadataStatus,
	basicMetadata: ImportlyBasicMetadataStatus,
	collections: ImportlyCollectionStatus,
} as const;
