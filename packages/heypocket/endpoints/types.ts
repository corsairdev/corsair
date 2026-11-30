import { z } from 'zod';

const id = z.string().min(1);
const recordingId = id
	.regex(/^[^/\\]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a single path segment.',
	);
const count = z.number().int().nonnegative();

const transcript = z.looseObject({
	segments: z.array(
		z.looseObject({
			text: z.string(),
			start: z.number(),
			end: z.number(),
			originalText: z.string().nullish(),
			speaker: z.string().nullish(),
			speakerName: z.string().nullish(),
		}),
	),
});

const tag = z.looseObject({
	id,
	name: z.string(),
	color: z.string().nullish(),
});

const recording = z.looseObject({
	id,
	title: z.string().nullish(),
	state: z.string().nullish(),
	language: z.string().nullish(),
	duration: z.number().nonnegative().nullish(),
	created_at: z.string().nullish(),
	recording_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	folder_id: z.string().nullish(),
	tags: z.array(tag).nullish(),
	transcript: transcript.nullish(),
	summarizations: z.json().optional(),
	summarizations_errors: z.array(z.string()).nullish(),
	transcript_error: z.string().nullish(),
	translation_error: z.string().nullish(),
	recorded_by: z
		.looseObject({
			user_id: z.string(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullish(),
	speakers: z
		.record(
			z.string(),
			z.looseObject({
				name: z.string().nullish(),
				speakerId: z.string(),
			}),
		)
		.nullish(),
	translation: z
		.looseObject({
			id: z.string(),
			detected_language: z.string().nullish(),
			to_language: z.string().nullish(),
			processing_status: z.string().optional(),
			error_message: z.string().nullish(),
		})
		.nullish(),
});

const folderFields = z.looseObject({
	id,
	kind: z.string(),
	name: z.string(),
	color: z.string().nullish(),
	parent_folder_id: z.string().nullish(),
	space_id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	recording_count: count,
	total_recording_count: count,
});
type Folder = z.infer<typeof folderFields> & { children: Folder[] };
const folder: z.ZodType<Folder> = folderFields.extend({
	children: z.array(z.lazy(() => folder)),
});

export const HeyPocketEndpointInputSchemas = {
	listRecordings: z
		.object({
			startDate: z.iso
				.date()
				.optional()
				.describe('First recording date in UTC.'),
			endDate: z.iso.date().optional().describe('Last recording date in UTC.'),
			tagIds: z
				.array(id.regex(/^[^,]+$/))
				.min(1)
				.optional(),
			page: z.number().int().positive().optional(),
			limit: z.number().int().min(1).max(100).optional(),
		})
		.refine(
			({ startDate, endDate }) =>
				!startDate || !endDate || startDate <= endDate,
			'startDate must be on or before endDate.',
		),
	getRecording: z.object({
		id: recordingId,
		includeTranscript: z
			.boolean()
			.optional()
			.describe('Include transcript segments. Defaults to true.'),
		includeSummarizations: z
			.boolean()
			.optional()
			.describe('Include saved summaries. Defaults to true.'),
		summarizationId: id.optional(),
	}),
	listFolders: z.object({}),
} as const;

export const HeyPocketEndpointOutputSchemas = {
	listRecordings: z.looseObject({
		success: z.literal(true),
		data: z.array(recording),
		pagination: z.looseObject({
			has_more: z.boolean(),
			limit: count,
			page: count,
			total: count,
			total_pages: count,
		}),
	}),
	getRecording: z.looseObject({
		success: z.literal(true),
		data: recording,
	}),
	listFolders: z.looseObject({
		success: z.literal(true),
		data: z.array(folder),
	}),
} as const;
