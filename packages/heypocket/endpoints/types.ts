import { z } from 'zod';

// Shapes from https://docs.heypocketai.com/docs/api (the Public API pages and
// the Organization API pages), checked against live replies where a free
// account can reach them (12-01). Outputs keep unknown fields and accept
// documented nulls: Pocket adds fields as features ship.

/** An id that stays one path segment. */
const id = z
	.string()
	.min(1)
	.regex(/^[^/\\?#]+$/, 'Expected an id (one path segment).');
const date = z
	.string()
	.regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected a date as YYYY-MM-DD.');
const orgId = id.describe(
	'Organization (workspace) ID: Settings > Developers > Workspace ID in the Pocket app.',
);

const pagination = z
	.looseObject({
		page: z.number().nullish(),
		limit: z.number().nullish(),
		total: z.number().nullish(),
		total_pages: z.number().nullish(),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
	})
	.nullish();

// `unknown` because Pocket's JSON values (summaries, settings) are free-form.
const json = z.json();

const tag = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	usage_count: z.number().nullish(),
});

const segment = z.looseObject({
	start: z.number().nullish(),
	end: z.number().nullish(),
	speaker: z.string().nullish(),
	speakerName: z.string().nullish(),
	text: z.string().nullish(),
	originalText: z.string().nullish(),
});

const recording = z.looseObject({
	id: z.string(),
	title: z.string().nullish(),
	folder_id: z.string().nullish(),
	duration: z.number().nullish(),
	state: z.string().nullish(),
	language: z.string().nullish(),
	recording_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	recorded_by: z
		.looseObject({
			user_id: z.string().nullish(),
			email: z.string().nullish(),
			display_name: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(tag).nullish(),
	speakers: z
		.record(
			z.string(),
			z.looseObject({
				name: z.string().nullish(),
				speakerId: z.string().nullish(),
			}),
		)
		.nullish(),
	transcript: z
		.looseObject({
			metadata: z.record(z.string(), json).nullish(),
			segments: z.array(segment).nullish(),
		})
		.nullish(),
	transcript_error: z.string().nullish(),
	// Keyed by summarization id; each holds the summary, action items and mind maps.
	summarizations: z.record(z.string(), json).nullish(),
	summarizations_errors: z.array(z.string()).nullish(),
	translation: z.record(z.string(), json).nullish(),
	translation_error: z.string().nullish(),
});

export type HeyPocketFolderNode = {
	id: string;
	name?: string | null;
	kind?: string | null;
	parent_folder_id?: string | null;
	space_id?: string | null;
	color?: string | null;
	recording_count?: number | null;
	total_recording_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	children?: HeyPocketFolderNode[] | null;
	[key: string]: unknown;
};
const folder: z.ZodType<HeyPocketFolderNode> = z.lazy(() =>
	z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		kind: z.string().nullish(),
		parent_folder_id: z.string().nullish(),
		space_id: z.string().nullish(),
		color: z.string().nullish(),
		recording_count: z.number().nullish(),
		total_recording_count: z.number().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		children: z.array(folder).nullish(),
	}),
);

/** `{ success, data, pagination? }`: every Public API reply. */
function envelope<T extends z.ZodType>(data: T) {
	return z.looseObject({
		success: z.boolean(),
		data,
		pagination,
	});
}

const orgUser = z.looseObject({
	user_id: z.string(),
	email: z.string().nullish(),
	display_name: z.string().nullish(),
	role: z.string().nullish(),
	status: z.string().nullish(),
	is_active: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	member_since: z.string().nullish(),
	recording_count: z.number().nullish(),
	latest_recording_at: z.string().nullish(),
});

const apiKey = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
	scopes: z.array(z.string()).nullish(),
	created_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	last_used_at: z.string().nullish(),
});

const SCOPES = z.enum([
	'recordings:read',
	'recordings:write',
	'templates:read',
	'templates:write',
	'users:read',
	'users:write',
]);
const ROLES = z.enum(['owner', 'admin', 'member', 'viewer']);

const section = z.object({
	title: z.string().min(1).describe('Section heading.'),
	prompt: z.string().min(1).describe('Instruction for the AI summarizer.'),
});
const template = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	sections: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				prompt: z.string().nullish(),
			}),
		)
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});

const orgRecording = z.looseObject({
	id: z.string(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	duration: z.number().nullish(),
	language: z.string().nullish(),
	recorded_by: json.optional(),
	tags: z.array(json).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	transcript: json.optional(),
	summary: json.optional(),
});

const ok = z.looseObject({ success: z.boolean() });

// The webhook body is not documented beyond `url` and `events`; other fields
// Pocket's integrations UI takes pass through as sent.
const webhookBody = z.looseObject({
	url: z.url().optional().describe('HTTPS endpoint that receives the events.'),
	events: z
		.array(z.string())
		.optional()
		.describe(
			'Events to send, such as summary.completed or recording.created (see the webhook event list).',
		),
});

export const HeyPocketEndpointInputSchemas = {
	// ── Public API ────────────────────────────────────────────────────────────
	'recordings.list': z.object({
		start_date: date.optional().describe('From this date (UTC midnight).'),
		end_date: date.optional().describe('Until this date (UTC 23:59:59).'),
		tag_ids: z
			.array(id)
			.optional()
			.describe('Only recordings with these tags (sent comma-separated).'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number (default 1).'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (default 20, up to 100).'),
	}),
	'recordings.get': z.object({
		id: id.describe('Recording ID.'),
		include_transcript: z.boolean().optional().describe('Default true.'),
		include_summarizations: z.boolean().optional().describe('Default true.'),
		summarization_id: id.optional().describe('Return only this summarization.'),
	}),
	'recordings.search': z.object({
		query: z
			.string()
			.min(1)
			.describe('What to look for in transcripts, summaries and action items.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('Results (1-20, default 8).'),
		filters: z
			.record(z.string(), json)
			.optional()
			.describe('Optional filters to narrow the results.'),
	}),
	'recordings.createUploadUrl': z.object({
		file_name: z
			.string()
			.min(1)
			.optional()
			.describe('File name, such as standup.mp3.'),
		content_type: z
			.string()
			.min(1)
			.optional()
			.describe('MIME type of the audio, such as audio/mpeg.'),
		title: z.string().optional().describe('Recording title.'),
		duration: z
			.number()
			.nonnegative()
			.optional()
			.describe('Length in seconds.'),
		recording_at: z
			.string()
			.optional()
			.describe('When it was recorded (ISO 8601).'),
	}),
	'recordings.getAudioUrl': z.object({
		id: id.describe('Recording ID.'),
		expires_in: z
			.number()
			.int()
			.min(60)
			.max(86_400)
			.optional()
			.describe('Link lifetime in seconds (default 3600).'),
	}),
	'tags.list': z.object({}),
	'folders.list': z.object({}),
	'users.list': z.object({
		q: z.string().optional().describe('Match on email or display name.'),
		page: z.number().int().min(1).optional(),
		limit: z.number().int().min(1).max(100).optional().describe('Default 25.'),
	}),
	'users.getSettings': z.object({
		user_id: id.describe('Member user ID.'),
		include: z
			.array(z.enum(['profile', 'preferences', 'tags', 'none']))
			.optional()
			.describe('Optional sections; `none` leaves out notifications.'),
		preferences_page: z.number().int().min(1).optional(),
		preferences_limit: z.number().int().min(1).max(200).optional(),
	}),
	'users.updateSettings': z
		.object({
			user_id: id.describe('Member user ID.'),
			settings: z
				.record(z.string(), json)
				.optional()
				.describe(
					'Allow-listed settings: selected_theme, selected_model, conversation_language, auto_transcription...',
				),
			notifications: z
				.record(z.string(), json)
				.optional()
				.describe(
					'Notification settings: highlight_time, reminder_notifications_enabled...',
				),
			profile: z
				.object({ profile: z.string().max(100_000) })
				.optional()
				.describe(
					'Markdown profile, stored encrypted under the member (a new version).',
				),
			preferences: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						command: z.string().optional(),
						command_type: z.string().optional(),
						preference_content: z.string().optional(),
						delete: z.literal(true).optional(),
					}),
				)
				.optional()
				.describe(
					'Create (no id), update (id + fields) or delete (id + delete: true) learned preferences.',
				),
		})
		.refine(
			(v) =>
				v.settings !== undefined ||
				v.notifications !== undefined ||
				v.profile !== undefined ||
				v.preferences !== undefined,
			'Pass at least one of settings, notifications, profile or preferences.',
		),

	// ── Organization API ──────────────────────────────────────────────────────
	'organization.getAnalytics': z.object({
		orgId,
		start_date: date.optional().describe('Default 30 days ago.'),
		end_date: date.optional().describe('Default today.'),
	}),
	'organization.apiKeys.list': z.object({ orgId }),
	'organization.apiKeys.get': z.object({ orgId, keyId: id }),
	'organization.apiKeys.create': z.object({
		orgId,
		name: z.string().min(1).describe('Label for the key.'),
		scopes: z.array(SCOPES).optional().describe('Default: every scope.'),
		expires_at: z
			.string()
			.optional()
			.describe('ISO 8601; leave out for a key that never expires.'),
	}),
	'organization.apiKeys.delete': z.object({ orgId, keyId: id }),
	'organization.invites.send': z.object({
		orgId,
		email: z.email().describe('Who to invite.'),
		role: ROLES.optional().describe('Role on accepting (default member).'),
	}),
	'organization.invites.accept': z.object({
		token: z.string().min(1).describe('The token from the invitation email.'),
	}),
	'organization.invites.revoke': z.object({ orgId, inviteId: id }),
	'organization.invites.resend': z.object({ orgId, inviteId: id }),
	'organization.members.update': z.object({
		orgId,
		userId: id,
		role: ROLES.optional(),
		status: z.enum(['active', 'pending', 'removed']).optional(),
	}),
	'organization.recordings.list': z.object({
		orgId,
		date: date.optional().describe('One day.'),
		startDate: date.optional(),
		endDate: date.optional(),
		tagIds: z.array(id).optional().describe('Sent comma-separated.'),
		tagMode: z.enum(['any', 'all']).optional(),
		recordedBy: id.optional().describe('Recorder user ID.'),
		recordedByEmail: z.string().optional(),
		page: z.number().int().min(1).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		cursor: z
			.string()
			.optional()
			.describe('pagination.next_cursor of the previous page.'),
	}),
	'organization.recordings.get': z.object({
		orgId,
		recordingId: id,
		include: z
			.array(z.string())
			.optional()
			.describe(
				'Related data to include, such as transcript, summary, action_items.',
			),
	}),
	'organization.recordings.update': z.object({
		orgId,
		recordingId: id,
		title: z.string().optional(),
		description: z.string().optional(),
		tags: z.array(id).optional().describe('Replacement tag IDs.'),
	}),
	'organization.recordings.delete': z.object({
		orgId,
		recordingId: id,
		permanent: z
			.boolean()
			.optional()
			.describe(
				'true deletes the recording and all its data for good; default is a soft delete.',
			),
	}),
	'organization.templates.list': z.object({ orgId }),
	'organization.templates.get': z.object({ orgId, templateId: id }),
	'organization.templates.create': z.object({
		orgId,
		name: z.string().min(1),
		description: z.string().optional(),
		sections: z.array(section).min(1),
	}),
	'organization.templates.update': z.object({
		orgId,
		templateId: id,
		name: z.string().min(1).optional(),
		description: z.string().optional(),
		sections: z
			.array(section)
			.min(1)
			.optional()
			.describe('Replaces every section.'),
	}),
	'organization.templates.delete': z.object({ orgId, templateId: id }),
	'organization.webhooks.list': z.object({ orgId }),
	'organization.webhooks.get': z.object({ orgId, webhookId: id }),
	'organization.webhooks.create': z.object({ orgId, webhook: webhookBody }),
	'organization.webhooks.update': z.object({
		orgId,
		webhookId: id,
		webhook: webhookBody,
	}),
	'organization.webhooks.delete': z.object({ orgId, webhookId: id }),
	'organization.webhooks.test': z.object({ orgId, webhookId: id }),
} as const;

export const HeyPocketEndpointOutputSchemas = {
	'recordings.list': envelope(z.array(recording)),
	'recordings.get': envelope(recording),
	'recordings.search': envelope(
		z.looseObject({
			relevantMemories: z.array(json).nullish(),
			total: z.number().nullish(),
			timing: z.number().nullish(),
		}),
	),
	'recordings.createUploadUrl': envelope(
		z.looseObject({
			recording_id: z.string(),
			upload_url: z.string(),
			s3_key: z.string().nullish(),
			expires_in: z.number().nullish(),
		}),
	),
	'recordings.getAudioUrl': envelope(
		z.looseObject({
			signed_url: z.string(),
			expires_in: z.number().nullish(),
			expires_at: z.string().nullish(),
		}),
	),
	'tags.list': envelope(z.array(tag)),
	'folders.list': envelope(z.array(folder)),
	'users.list': envelope(z.array(orgUser)),
	'users.getSettings': envelope(
		z.looseObject({
			user: orgUser.partial().nullish(),
			settings: z.record(z.string(), json).nullish(),
			notifications: z.record(z.string(), json).nullish(),
			profile: z.record(z.string(), json).nullish(),
			preferences: json.optional(),
			tags: z.array(json).nullish(),
		}),
	),
	'users.updateSettings': z.looseObject({
		success: z.boolean(),
		applied: z.record(z.string(), json).nullish(),
		profile_version: z.number().nullish(),
	}),
	'organization.getAnalytics': z.looseObject({
		period: z.looseObject({
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
		}),
		totals: z.record(z.string(), json),
		members: z.array(
			z.looseObject({
				user_id: z.string(),
				email: z.string().nullish(),
				name: z.string().nullish(),
				recordings: z.number().nullish(),
				total_duration_seconds: z.number().nullish(),
				summarizations: z.number().nullish(),
			}),
		),
	}),
	'organization.apiKeys.list': z.looseObject({ keys: z.array(apiKey) }),
	'organization.apiKeys.get': apiKey,
	'organization.apiKeys.create': apiKey.extend({
		key: z.string().describe('The key itself, shown only in this reply.'),
	}),
	'organization.apiKeys.delete': ok,
	'organization.invites.send': z.looseObject({
		id: z.string(),
		email: z.string().nullish(),
		role: z.string().nullish(),
		status: z.string().nullish(),
		created_at: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	'organization.invites.accept': z.looseObject({
		org_id: z.string(),
		role: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'organization.invites.revoke': ok,
	'organization.invites.resend': ok,
	'organization.members.update': z.looseObject({
		user_id: z.string(),
		email: z.string().nullish(),
		name: z.string().nullish(),
		role: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'organization.recordings.list': z.looseObject({
		recordings: z.array(orgRecording),
		pagination,
	}),
	'organization.recordings.get': orgRecording,
	'organization.recordings.update': orgRecording,
	'organization.recordings.delete': ok,
	'organization.templates.list': z.looseObject({
		templates: z.array(template),
	}),
	'organization.templates.get': template,
	'organization.templates.create': template,
	'organization.templates.update': template,
	'organization.templates.delete': ok,
	// Not documented beyond the route table: kept as Pocket returns it.
	'organization.webhooks.list': json,
	'organization.webhooks.get': json,
	'organization.webhooks.create': json,
	'organization.webhooks.update': json,
	'organization.webhooks.delete': json,
	'organization.webhooks.test': json,
} as const;

export type HeyPocketOperationId = keyof typeof HeyPocketEndpointInputSchemas;
export type HeyPocketEndpointInputs = {
	[K in HeyPocketOperationId]: z.input<
		(typeof HeyPocketEndpointInputSchemas)[K]
	>;
};
export type HeyPocketEndpointOutputs = {
	[K in HeyPocketOperationId]: z.output<
		(typeof HeyPocketEndpointOutputSchemas)[K]
	>;
};
