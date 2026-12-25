import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

const participantReply = z.looseObject({
	email: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	status: text.nullish(),
	photo: text.nullish(),
});
const actionItemReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	completed: flag.nullish(),
	assignee: participantReply.nullish(),
	due_date: text.nullish(),
	meeting_id: id.nullish(),
	meeting_title: text.nullish(),
	meeting_started_at: text.nullish(),
});
const meetingOwnerReply = z.looseObject({
	email: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
});
const transcriptSegmentReply = z.looseObject({
	speaker: count.nullish(),
	text: text.nullish(),
	start: count.nullish(),
	end: count.nullish(),
});
const noteBlockReply = z.looseObject({
	type: text.nullish(),
	text: text.nullish(),
	completed: flag.nullish(),
	assignee: open.nullish(),
	due_date: text.nullish(),
	children: z.array(open).nullish(),
});
const meetingListItemReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	started_at: text.nullish(),
	duration: count.nullish(),
	status: text.nullish(),
	source: text.nullish(),
	participants: z.array(participantReply).nullish(),
	tags: z.array(text).nullish(),
	ownership: text.nullish(),
	owner: meetingOwnerReply.nullish(),
});
const tagReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	created_at: text.nullish(),
});

export const krispEndpointInputSchemas = {
	'actionItems.list': z.strictObject({
		completed: z
			.boolean()
			.optional()
			.describe(
				'true: only completed items. false: only incomplete. Omit for all.',
			),
		assigned_to_me: z
			.boolean()
			.optional()
			.describe(
				"true: only items assigned to the key holder's login or calendar email. On someone else's meeting, only items the key holder was notified about.",
			),
		limit: z.number().int().max(200).optional(),
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from a previous response'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return (id always included). Invalid names: 400. Selectable: title, completed, assignee, due_date, meeting_id, meeting_title, meeting_started_at. Omitted: all.',
			),
	}),
	'recordings.getImportStatus': z.strictObject({ import_id: segment }),
	'account.get': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return (id always included). Invalid names: 400. Selectable: email, first_name, last_name, avatar, team_id, workspace_id. Omitted: all.',
			),
	}),
	'meetings.get': z.strictObject({
		id: segment.describe('Meeting ID, from meetings.list'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return (id is always included). Omitted: all metadata fields except the heavy opt-in fields below. Selectable: title, started_at, duration, status, meeting_type, source, language, participants, tags, ownership, owner, transcript, notes. owner, transcript and notes are only fetched/returned when explicitly selected.',
			),
	}),
	'meetings.list': z.strictObject({
		limit: z
			.number()
			.int()
			.max(100)
			.optional()
			.describe('Number of meetings to return per page'),
		cursor: z
			.string()
			.optional()
			.describe(
				"Pagination cursor from a previous response's next_cursor field",
			),
		ownership: z
			.enum(['all', 'mine', 'shared', 'team'])
			.optional()
			.describe(
				"all, owned + shared (+ team meetings with Team (read) access). mine, only meetings you own. shared, only meetings shared with you. team, your team members' meetings shared with the team, the workspace, or anyone with the link; the key needs Team (read) access.",
			),
		owner: z
			.string()
			.optional()
			.describe(
				"Only with ownership=team: the email of a member of your team, to list only that member's team meetings. An email that isn't a member of your team returns 400.",
			),
		sort_by: z
			.enum(['date', 'duration', 'last_modified'])
			.optional()
			.describe(
				'Sort field. date: created date. duration. last_modified: last updated.',
			),
		order: z.enum(['newest', 'oldest']).optional().describe('Sort direction'),
		q: z
			.string()
			.optional()
			.describe(
				'Full-text search across meeting titles, notes, and participants (transcript text is not searched)',
			),
		from: z
			.string()
			.optional()
			.describe('Only meetings at or after this ISO 8601 datetime'),
		to: z
			.string()
			.optional()
			.describe('Only meetings at or before this ISO 8601 datetime'),
		tags: z
			.string()
			.optional()
			.describe('Comma-separated tag IDs to filter by from tags.list'),
		fields: z
			.string()
			.optional()
			.describe(
				"Invalid names return 400. Omitted: the default set is returned: title, started_at, duration, status, source, tags, ownership. participants and owner are selectable but not returned by default: request them explicitly (e.g. fields=participants,owner). owner is { email, first_name, last_name } of the meeting's owner, or null when unknown.",
			),
	}),
	'tags.list': z.strictObject({
		q: z.string().optional().describe('Filter tags by name (prefix match)'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return (id always included). Invalid names: 400. Selectable: name, color, created_at. Omitted: all.',
			),
	}),
	'recordings.createUpload': z.strictObject({
		title: z.string().optional().describe('Optional meeting title'),
		language: z
			.string()
			.optional()
			.describe('Transcription language code, or auto to detect'),
		size: z
			.number()
			.int()
			.optional()
			.describe(
				'Declared file size in bytes (must be ≤ 1 GB). If provided, it is checked up front against your remaining storage and rejected with 403 when it will not fit (the real size is re-checked on the server regardless).',
			),
		duration: z
			.number()
			.optional()
			.describe(
				'Advisory only; the meeting duration is derived from the transcription.',
			),
	}),
	'recordings.import': z.strictObject({
		title: z.string().optional().describe('Optional meeting title'),
		language: z
			.string()
			.optional()
			.describe('Transcription language code, or auto to detect'),
		duration: z
			.number()
			.optional()
			.describe(
				'Advisory only; the meeting duration is derived from the transcription.',
			),
		file: FileInputSchema.describe('The audio or video file, up to 100 MB.'),
	}),
};

export const krispEndpointOutputSchemas = {
	'actionItems.list': z.looseObject({
		action_items: z.array(actionItemReply),
		next_cursor: text.nullish(),
		total: count.nullish(),
	}),
	'recordings.getImportStatus': z.looseObject({
		import_id: id,
		status: text,
		meeting_id: id.nullish(),
		error: text.nullish(),
	}),
	'account.get': z.looseObject({
		id: id,
		email: text.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		avatar: text.nullish(),
		team_id: id.nullish(),
		workspace_id: id.nullish(),
	}),
	'meetings.get': z.looseObject({
		id: id,
		title: text.nullish(),
		started_at: text.nullish(),
		duration: count.nullish(),
		status: text.nullish(),
		source: text.nullish(),
		participants: z.array(participantReply).nullish(),
		tags: z.array(text).nullish(),
		ownership: text.nullish(),
		owner: meetingOwnerReply.nullish(),
		meeting_type: text.nullish(),
		language: text.nullish(),
		transcript: z
			.looseObject({
				language: text.nullish(),
				speakers: z.record(z.string(), participantReply).nullish(),
				segments: z.array(transcriptSegmentReply).nullish(),
			})
			.nullish(),
		notes: z
			.looseObject({ blocks: z.array(noteBlockReply).nullish() })
			.nullish(),
	}),
	'meetings.list': z.looseObject({
		meetings: z.array(meetingListItemReply),
		next_cursor: text.nullish(),
		total: count.nullish(),
	}),
	'tags.list': z.array(tagReply),
	'recordings.createUpload': z.looseObject({
		import_id: id,
		url: text,
		expires_at: text.nullish(),
	}),
	'recordings.import': z.looseObject({ import_id: id }),
};
