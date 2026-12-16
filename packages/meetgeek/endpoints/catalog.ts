// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'meetings.downloadRecording': define(
		'POST',
		'/v1/meetings/{meetingId}/download',
		{ meetingId: z.uuid() },
		FileOutputSchema,
		{ download: true, long: true },
	),
	'meetings.list': define(
		'GET',
		'/v1/meetings',
		{
			limit: z.int().min(1).max(500).optional(),
			cursor: z.string().min(0).optional(),
		},
		z.looseObject({
			meetings: z
				.array(
					z.looseObject({
						meeting_id: z.string().nullish(),
						timestamp_end_utc: z.string().nullish(),
						timestamp_start_utc: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					next_cursor: z.string().nullish(),
					previous_cursor: z.string().nullish(),
				})
				.nullish(),
		}),
		{ query: ['limit', 'cursor'] },
	),
	'meetings.get': define(
		'GET',
		'/v1/meetings/{meetingId}',
		{ meetingId: z.uuid() },
		z.looseObject({
			host_email: z.string().nullish(),
			language: z.string().nullish(),
			meeting_id: z.string().nullish(),
			participant_emails: z.array(z.string()).nullish(),
			source: z.string().nullish(),
			join_link: z.string().nullish(),
			timestamp_end_utc: z.string().nullish(),
			timestamp_start_utc: z.string().nullish(),
			timezone: z.string().nullish(),
			title: z.string().nullish(),
			template: z
				.looseObject({ id: z.number().nullish(), name: z.string().nullish() })
				.nullish(),
			team_ids: z.array(z.number()).nullish(),
			event_id: z.string().nullish(),
		}),
		{},
	),
	'meetings.delete': define(
		'DELETE',
		'/v1/meetings/{meetingId}',
		{ meetingId: z.uuid() },
		z.never(),
		{ allowEmpty: true },
	),
	'meetings.getInsights': define(
		'GET',
		'/v1/meetings/{meetingId}/insights',
		{ meetingId: z.uuid() },
		z.looseObject({
			kpi_meeting: z
				.array(
					z.looseObject({
						meeting_id: z.string().nullish(),
						title: z.string().nullish(),
						score: z.number().nullish(),
						interpretation: z.string().nullish(),
						details: z
							.array(
								z.looseObject({
									name: z.unknown().nullish(),
									talk_time: z.unknown().nullish(),
									words_min: z.unknown().nullish(),
									longest_talk: z.unknown().nullish(),
								}),
							)
							.nullish(),
						type: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			kpi_popular_themes: z
				.looseObject({
					id: z.number().nullish(),
					meeting_id: z.string().nullish(),
					popular_list: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								name: z.string().nullish(),
								times: z.number().nullish(),
							}),
						)
						.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			kpi_improvement: z
				.looseObject({
					id: z.number().nullish(),
					meeting_id: z.string().nullish(),
					keep_doing: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								text: z.string().nullish(),
								title: z.string().nullish(),
							}),
						)
						.nullish(),
					top_suggestions: z
						.array(
							z.looseObject({
								id: z.number().nullish(),
								text: z.string().nullish(),
								title: z.string().nullish(),
							}),
						)
						.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			old_view: z.boolean().nullish(),
		}),
		{ allow204: true },
	),
	'meetings.getHighlights': define(
		'GET',
		'/v1/meetings/{meetingId}/highlights',
		{ meetingId: z.uuid(), type: z.string().min(0).optional() },
		z.looseObject({
			meeting_id: z.string().nullish(),
			highlights: z
				.array(
					z.looseObject({
						highlightText: z.string().nullish(),
						label: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['type'] },
	),
	'meetings.getSummary': define(
		'GET',
		'/v1/meetings/{meetingId}/summary',
		{ meetingId: z.uuid() },
		z.looseObject({
			meeting_id: z.string().nullish(),
			ai_insights: z.string().nullish(),
			summary: z.string().nullish(),
		}),
		{},
	),
	'meetings.getTranscript': define(
		'GET',
		'/v1/meetings/{meetingId}/transcript',
		{
			meetingId: z.uuid(),
			limit: z.int().min(1).max(500).optional(),
			cursor: z.string().min(0).optional(),
		},
		z.looseObject({
			meeting_id: z.string().nullish(),
			pagination: z
				.looseObject({
					next_cursor: z.string().nullish(),
					previous_cursor: z.string().nullish(),
				})
				.nullish(),
			sentences: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						speaker: z.string().nullish(),
						timestamp: z.string().nullish(),
						transcript: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['limit', 'cursor'] },
	),
	'teams.list': define(
		'GET',
		'/v1/teams',
		{},
		z.looseObject({
			share_access: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			view_access: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'teams.listMeetings': define(
		'GET',
		'/v1/teams/{teamId}/meetings',
		{
			teamId: z.int(),
			limit: z.int().min(1).max(500).optional(),
			cursor: z.string().min(0).optional(),
		},
		z.looseObject({
			meetings: z
				.array(
					z.looseObject({
						meeting_id: z.string().nullish(),
						timestamp_end_utc: z.string().nullish(),
						timestamp_start_utc: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					next_cursor: z.string().nullish(),
					previous_cursor: z.string().nullish(),
				})
				.nullish(),
		}),
		{ query: ['limit', 'cursor'] },
	),
	'recordings.submit': define(
		'POST',
		'/v1/upload',
		{
			body: z.strictObject({
				download_url: z.url({ protocol: /^https?$/ }),
				language_code: z.string().optional(),
				template_name: z.string().optional(),
			}),
		},
		z.looseObject({ message: z.string().nullish() }),
		{ body: true, long: true },
	),
} as const;
export const endpoints = {
	meetings: {
		downloadRecording: operations['meetings.downloadRecording'].endpoint,
		list: operations['meetings.list'].endpoint,
		get: operations['meetings.get'].endpoint,
		delete: operations['meetings.delete'].endpoint,
		getInsights: operations['meetings.getInsights'].endpoint,
		getHighlights: operations['meetings.getHighlights'].endpoint,
		getSummary: operations['meetings.getSummary'].endpoint,
		getTranscript: operations['meetings.getTranscript'].endpoint,
	},
	teams: {
		list: operations['teams.list'].endpoint,
		listMeetings: operations['teams.listMeetings'].endpoint,
	},
	recordings: {
		submit: operations['recordings.submit'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'meetings.downloadRecording': {
		input: operations['meetings.downloadRecording'].input,
		output: operations['meetings.downloadRecording'].output,
	},
	'meetings.list': {
		input: operations['meetings.list'].input,
		output: operations['meetings.list'].output,
	},
	'meetings.get': {
		input: operations['meetings.get'].input,
		output: operations['meetings.get'].output,
	},
	'meetings.delete': {
		input: operations['meetings.delete'].input,
		output: operations['meetings.delete'].output,
	},
	'meetings.getInsights': {
		input: operations['meetings.getInsights'].input,
		output: operations['meetings.getInsights'].output,
	},
	'meetings.getHighlights': {
		input: operations['meetings.getHighlights'].input,
		output: operations['meetings.getHighlights'].output,
	},
	'meetings.getSummary': {
		input: operations['meetings.getSummary'].input,
		output: operations['meetings.getSummary'].output,
	},
	'meetings.getTranscript': {
		input: operations['meetings.getTranscript'].input,
		output: operations['meetings.getTranscript'].output,
	},
	'teams.list': {
		input: operations['teams.list'].input,
		output: operations['teams.list'].output,
	},
	'teams.listMeetings': {
		input: operations['teams.listMeetings'].input,
		output: operations['teams.listMeetings'].output,
	},
	'recordings.submit': {
		input: operations['recordings.submit'].input,
		output: operations['recordings.submit'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'meetings.downloadRecording': {
		riskLevel: 'read',
		description:
			'Download meeting media as a file. The plugin fetches the temporary URL internally. The file must fit within 25 MiB.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description: 'Retrieves paginated past meetings of a user',
	},
	'meetings.get': {
		riskLevel: 'read',
		description: 'Get meeting details given a meeting id',
	},
	'meetings.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a meeting given a meeting id',
	},
	'meetings.getInsights': {
		riskLevel: 'read',
		description: 'Get all insights by meeting id',
	},
	'meetings.getHighlights': {
		riskLevel: 'read',
		description: 'Get all highlights by meeting id',
	},
	'meetings.getSummary': {
		riskLevel: 'read',
		description: 'Get summary given the meeting id',
	},
	'meetings.getTranscript': {
		riskLevel: 'read',
		description: 'Get all transcript sentences by meeting id',
	},
	'teams.list': { riskLevel: 'read', description: 'Get teams of user' },
	'teams.listMeetings': {
		riskLevel: 'read',
		description: 'Retrieves paginated past meetings of a user',
	},
	'recordings.submit': {
		riskLevel: 'destructive',
		description:
			'Submit a publicly downloadable recording for analysis. MeetGeek acknowledges submission and sends the result later via a webhook.',
	},
} as const;
