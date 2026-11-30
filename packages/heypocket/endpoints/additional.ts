import type { ApiRequestOptions } from 'corsair/http';
import { z } from 'zod';
import type { HeyPocketContext } from '..';
import { requestHeyPocket } from '../client';

const pathSegment = z
	.string()
	.min(1)
	.regex(/^[^/\\]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a single path segment.',
	);

function operation<Input extends z.ZodType, Output>(
	input: Input,
	output: z.ZodType<Output>,
	request: (args: z.output<Input>) => ApiRequestOptions,
) {
	return {
		input,
		output,
		execute: (ctx: HeyPocketContext, args: z.input<Input>) =>
			requestHeyPocket(ctx.key, request(input.parse(args)), output),
	};
}

const recordingsSearch = operation(
	z.object({
		body: z.looseObject({
			query: z.string().min(1),
			limit: z.number().int().min(1).max(20).optional(),
			filters: z.looseObject({}).optional(),
		}),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/public/search',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const recordingsGetAudioUrl = operation(
	z.object({
		id: pathSegment.pipe(z.string()),
		expiresIn: z.number().int().min(60).max(86400).optional(),
	}),
	z.looseObject({ success: z.literal(true), data: z.json() }),
	(args) => ({
		method: 'GET',
		url: '/public/recordings/{id}/audio-url',
		path: { id: args.id },
		query: { expires_in: args.expiresIn },
	}),
);
const recordingsCreateUploadUrl = operation(
	z.object({
		body: z.looseObject({
			content_type: z.string().optional(),
			duration: z.number().optional(),
			file_name: z.string().optional(),
			recording_at: z.string().optional(),
			title: z.string().optional(),
		}),
	}),
	z.looseObject({ success: z.literal(true), data: z.json() }),
	(args) => ({
		method: 'POST',
		url: '/public/recordings/upload-url',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const tagsList = operation(
	z.object({}),
	z.looseObject({ success: z.literal(true), data: z.json() }),
	() => ({ method: 'GET', url: '/public/tags' }),
);
const organizationRecordingsList = operation(
	z.object({
		orgId: pathSegment.pipe(z.string()),
		date: z.string().optional(),
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		tagIds: z.string().optional(),
		tagMode: z.enum(['any', 'all']).optional(),
		recordedBy: z.string().optional(),
		recordedByEmail: z.string().optional(),
		page: z.number().int().min(1).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		cursor: z.string().optional(),
	}),
	z.looseObject({
		recordings: z.array(
			z.looseObject({
				id: z.string(),
				title: z.string().nullable().optional(),
				description: z.string().nullable().optional(),
				duration: z.number().nullable().optional(),
				language: z.string().nullable().optional(),
				recorded_by: z.string().nullable().optional(),
				tags: z.array(z.string()).optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				transcript: z
					.array(
						z.looseObject({
							speaker: z.string().nullable().optional(),
							text: z.string(),
							start: z.number().optional(),
							end: z.number().optional(),
						}),
					)
					.nullable()
					.optional(),
				summary: z
					.looseObject({ markdown: z.string().optional() })
					.nullable()
					.optional(),
				action_items: z.array(z.json()).optional(),
			}),
		),
		pagination: z.looseObject({
			page: z.number().int().optional(),
			limit: z.number().int(),
			total: z.number().int().optional(),
			next_cursor: z.string().nullable().optional(),
		}),
	}),
	(args) => ({
		method: 'GET',
		url: '/organization/{orgId}/recordings',
		path: { orgId: args.orgId },
		query: {
			date: args.date,
			startDate: args.startDate,
			endDate: args.endDate,
			tagIds: args.tagIds,
			tagMode: args.tagMode,
			recordedBy: args.recordedBy,
			recordedByEmail: args.recordedByEmail,
			page: args.page,
			limit: args.limit,
			cursor: args.cursor,
		},
	}),
);
const organizationRecordingsGet = operation(
	z.object({
		orgId: pathSegment.pipe(z.string()),
		recordingId: pathSegment.pipe(z.string()),
		include: z.string().optional(),
	}),
	z.looseObject({
		id: z.string(),
		title: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		duration: z.number().nullable().optional(),
		language: z.string().nullable().optional(),
		recorded_by: z.string().nullable().optional(),
		tags: z.array(z.string()).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
		transcript: z
			.array(
				z.looseObject({
					speaker: z.string().nullable().optional(),
					text: z.string(),
					start: z.number().optional(),
					end: z.number().optional(),
				}),
			)
			.nullable()
			.optional(),
		summary: z
			.looseObject({ markdown: z.string().optional() })
			.nullable()
			.optional(),
		action_items: z.array(z.json()).optional(),
	}),
	(args) => ({
		method: 'GET',
		url: '/organization/{orgId}/recordings/{recordingId}',
		path: { orgId: args.orgId, recordingId: args.recordingId },
		query: { include: args.include },
	}),
);
const organizationRecordingsUpdate = operation(
	z.object({
		body: z.looseObject({
			title: z.string().optional(),
			description: z.string().optional(),
			tags: z.array(z.string()).optional(),
		}),
		orgId: pathSegment.pipe(z.string()),
		recordingId: pathSegment.pipe(z.string()),
	}),
	z.looseObject({
		id: z.string(),
		title: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		duration: z.number().nullable().optional(),
		language: z.string().nullable().optional(),
		recorded_by: z.string().nullable().optional(),
		tags: z.array(z.string()).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
		transcript: z
			.array(
				z.looseObject({
					speaker: z.string().nullable().optional(),
					text: z.string(),
					start: z.number().optional(),
					end: z.number().optional(),
				}),
			)
			.nullable()
			.optional(),
		summary: z
			.looseObject({ markdown: z.string().optional() })
			.nullable()
			.optional(),
		action_items: z.array(z.json()).optional(),
	}),
	(args) => ({
		method: 'PUT',
		url: '/organization/{orgId}/recordings/{recordingId}',
		path: { orgId: args.orgId, recordingId: args.recordingId },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const organizationRecordingsDelete = operation(
	z.object({
		orgId: pathSegment.pipe(z.string()),
		recordingId: pathSegment.pipe(z.string()),
		permanent: z.boolean().optional(),
	}),
	z.looseObject({ success: z.literal(true) }),
	(args) => ({
		method: 'DELETE',
		url: '/organization/{orgId}/recordings/{recordingId}',
		path: { orgId: args.orgId, recordingId: args.recordingId },
		query: { permanent: args.permanent },
	}),
);
const organizationsGetAnalytics = operation(
	z.object({
		orgId: pathSegment.pipe(z.string()),
		startDate: z.string().optional(),
		endDate: z.string().optional(),
	}),
	z.looseObject({
		period: z.looseObject({ start_date: z.string(), end_date: z.string() }),
		totals: z.looseObject({
			recordings: z.number().int(),
			total_duration_seconds: z.number(),
			summarizations: z.number().int(),
		}),
		members: z.array(
			z.looseObject({
				recordings: z.number().int(),
				total_duration_seconds: z.number(),
				summarizations: z.number().int(),
				user_id: z.string(),
				email: z.string().nullable().optional(),
				name: z.string().nullable().optional(),
			}),
		),
	}),
	(args) => ({
		method: 'GET',
		url: '/organization/{orgId}/analytics',
		path: { orgId: args.orgId },
		query: { start_date: args.startDate, end_date: args.endDate },
	}),
);

export const additionalEndpoints = {
	recordings: {
		search: recordingsSearch.execute,
		getAudioUrl: recordingsGetAudioUrl.execute,
		createUploadUrl: recordingsCreateUploadUrl.execute,
	},
	tags: { list: tagsList.execute },
	organizationRecordings: {
		list: organizationRecordingsList.execute,
		get: organizationRecordingsGet.execute,
		update: organizationRecordingsUpdate.execute,
		delete: organizationRecordingsDelete.execute,
	},
	organizations: { getAnalytics: organizationsGetAnalytics.execute },
} as const;
export const additionalSchemas = {
	'recordings.search': {
		input: recordingsSearch.input,
		output: recordingsSearch.output,
	},
	'recordings.getAudioUrl': {
		input: recordingsGetAudioUrl.input,
		output: recordingsGetAudioUrl.output,
	},
	'recordings.createUploadUrl': {
		input: recordingsCreateUploadUrl.input,
		output: recordingsCreateUploadUrl.output,
	},
	'tags.list': { input: tagsList.input, output: tagsList.output },
	'organizationRecordings.list': {
		input: organizationRecordingsList.input,
		output: organizationRecordingsList.output,
	},
	'organizationRecordings.get': {
		input: organizationRecordingsGet.input,
		output: organizationRecordingsGet.output,
	},
	'organizationRecordings.update': {
		input: organizationRecordingsUpdate.input,
		output: organizationRecordingsUpdate.output,
	},
	'organizationRecordings.delete': {
		input: organizationRecordingsDelete.input,
		output: organizationRecordingsDelete.output,
	},
	'organizations.getAnalytics': {
		input: organizationsGetAnalytics.input,
		output: organizationsGetAnalytics.output,
	},
} as const;
export const additionalMeta = {
	'recordings.search': {
		riskLevel: 'read',
		description: 'Search recording transcripts, summaries, and action items.',
	},
	'recordings.getAudioUrl': {
		riskLevel: 'read',
		description: 'Get a temporary audio download URL.',
	},
	'recordings.createUploadUrl': {
		riskLevel: 'write',
		description:
			'Create a temporary upload URL using a user key with recordings:write.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List recording tags and usage counts.',
	},
	'organizationRecordings.list': {
		riskLevel: 'read',
		description: 'List organization recordings by page or cursor.',
	},
	'organizationRecordings.get': {
		riskLevel: 'read',
		description:
			'Get an organization recording and selected related resources.',
	},
	'organizationRecordings.update': {
		riskLevel: 'write',
		description: 'Update organization recording metadata.',
	},
	'organizationRecordings.delete': {
		riskLevel: 'destructive',
		description: 'Delete an organization recording, optionally permanently.',
	},
	'organizations.getAnalytics': {
		riskLevel: 'read',
		description:
			'Get recording statistics for the organization and its members.',
	},
} as const;
