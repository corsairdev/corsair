import { z } from 'zod';

// Generated from the ops table in corsair-brain kits/plugin-gen/v1/configs/granola.py: one input schema per operation.

export const WorkspaceAnalyticsInput = z.object({
	days: z
		.enum(['30', '90', '120'])
		.optional()
		.describe('Rolling period in days, ending at the snapshot timestamp.'),
	include_users: z
		.boolean()
		.optional()
		.describe(
			'Include a page of members with their role and activity counts, including members with no recorded activity.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Maximum member rows per page when include_users=true.'),
	cursor: z
		.string()
		.optional()
		.describe(
			'Continue the member breakdown with the same days and include_users=true. If the snapshot refreshes, restart without a cursor.',
		),
});

export const NotesListInput = z.object({
	created_before: z
		.string()
		.optional()
		.describe('Return notes created before this date'),
	created_after: z
		.string()
		.optional()
		.describe('Return notes created after this date'),
	updated_after: z
		.string()
		.optional()
		.describe('Return notes updated after this date'),
	folder_id: z
		.string()
		.optional()
		.describe(
			'Return notes in this folder and any of its child folders. Folder IDs are case-insensitive. Use the list folders endpoint to discover folder IDs.',
		),
	cursor: z.string().optional().describe('The cursor to continue from'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(30)
		.optional()
		.describe('Maximum number of notes to return per page'),
	space_id: z
		.string()
		.optional()
		.describe(
			'Return notes in this space. Space IDs are case-insensitive. Use the list spaces endpoint to discover space IDs.',
		),
});

export const NotesGetInput = z.object({
	note_id: z.string().describe('The ID of the note (case-insensitive)'),
	include: z
		.enum(['transcript'])
		.optional()
		.describe(
			'Include the note transcript in the response. If a workspace admin has turned off transcript access over the API, `transcript` is null. If it is too large to return inline, Get Note returns `TRANSCRIPT_TOO_LARGE`; retrieve it in pages from `/v1/notes/{note_id}/transcript`.',
		),
});

export const NotesDeleteInput = z.object({
	note_id: z.string().describe('The ID of the note (case-insensitive)'),
	permanent: z
		.boolean()
		.optional()
		.describe(
			"Delete the note permanently instead of moving it to the trash: its transcript and attachments are destroyed and can't be restored.",
		),
});

export const TranscriptsGetInput = z.object({
	note_id: z.string().describe('The ID of the note (case-insensitive)'),
	cursor: z
		.string()
		.optional()
		.describe('The opaque cursor returned by the previous page'),
	from_time: z
		.string()
		.optional()
		.describe(
			"Start at the first transcript item that ends after this UTC timestamp, skipping everything earlier. Pass a passage's `start_time` from Search transcripts to read the conversation from that point. It only sets where the first page starts: it is ignored when `cursor` is set, so it is safe to send o...",
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('The maximum number of transcript items to return'),
});

export const TranscriptsDeleteInput = z.object({
	note_id: z.string().describe('The ID of the note (case-insensitive)'),
});

export const FoldersListInput = z.object({
	cursor: z.string().optional().describe('The cursor to continue from'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(30)
		.optional()
		.describe('Maximum number of folders to return per page'),
});

export const SpacesListInput = z.object({
	cursor: z.string().optional().describe('The cursor to continue from'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(30)
		.optional()
		.describe('The number of spaces to return'),
});

export const WorkspaceAuditEventsInput = z.object({
	action: z
		.string()
		.optional()
		.describe(
			'Return only events with this exact action, or events whose action starts with it followed by a dot (`workspace` returns `workspace.member_added` but not `workspace_automation.created`). Lowercase, as actions are.',
		),
	occurred_before: z
		.string()
		.optional()
		.describe(
			'Return events that occurred before this date. Must fall within the one-year retention window; an earlier date is rejected.',
		),
	occurred_after: z
		.string()
		.optional()
		.describe(
			'Return events that occurred after this date. Must fall within the one-year retention window; an earlier date is rejected.',
		),
	cursor: z.string().optional().describe('The cursor to continue from'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(30)
		.optional()
		.describe('Maximum number of audit events to return per page'),
});

export const WebhookEndpointsCreateInput = z.object({
	url: z
		.string()
		.describe('The publicly reachable HTTPS URL to deliver events to'),
	scopes: z
		.array(z.enum(['personal', 'public', 'workspace']))
		.min(1)
		.describe(
			'Which notes to receive events for. `personal` covers notes you own, notes shared directly with you, and notes in private folders shared with you. `public` covers notes visible to everyone in the workspace. Pass both for both sets of notes. Workspace admins can disable scopes for non-admin members...',
		),
	events: z
		.array(z.enum(['note.access_granted', 'note.edited', 'note.generated']))
		.min(1)
		.optional()
		.describe('Event names to subscribe to. Omit to subscribe to all events.'),
	folder_ids: z
		.array(z.string())
		.min(1)
		.max(100)
		.optional()
		.describe(
			"Restrict delivery to notes in these folders or any of their subfolders. Accepts folder IDs returned by `GET /v1/folders`, in any casing. Omit to receive events for every note matching `scopes`. With a Workspace API key, folders must also be within that key's space limits. The same filter applies ...",
		),
});

export const WebhookEndpointsListInput = z.object({});

export const WebhookEndpointsUpdateInput = z.object({
	webhook_endpoint_id: z
		.string()
		.describe('The ID of the webhook endpoint. Case-insensitive.'),
	url: z
		.string()
		.optional()
		.describe(
			'The publicly reachable HTTPS URL to deliver events to. Omit to leave unchanged.',
		),
	scopes: z
		.array(z.enum(['personal', 'public', 'workspace']))
		.min(1)
		.optional()
		.describe(
			'Which notes to receive events for; replaces the current scopes. `personal` covers notes you own, notes shared directly with you, and notes in private folders shared with you. `public` covers notes visible to everyone in the workspace. Pass both for both sets of notes. Workspace admins can disable...',
		),
	events: z
		.array(z.enum(['note.access_granted', 'note.edited', 'note.generated']))
		.min(1)
		.optional()
		.describe(
			'Event names to subscribe to; replaces the current subscriptions. Omit to leave unchanged.',
		),
	folder_ids: z
		.array(z.string())
		.max(100)
		.optional()
		.describe(
			"Restrict delivery to notes in these folders or any of their subfolders; replaces the current folder filter. Accepts folder IDs returned by `GET /v1/folders`, in any casing. For a workspace-managed endpoint, folders must be within the creating key's space limits, even when another key edits the en...",
		),
	enabled: z
		.boolean()
		.optional()
		.describe(
			'Pause (`false`) or resume (`true`) event deliveries. A paused endpoint keeps its configuration and signing secret; events that occur while paused are not delivered later. Omit to leave unchanged.',
		),
});

export const WebhookEndpointsDeleteInput = z.object({
	webhook_endpoint_id: z
		.string()
		.describe('The ID of the webhook endpoint. Case-insensitive.'),
});

export const LegalHoldsCreateInput = z.object({
	name: z.string().describe('A name for the matter this hold preserves'),
	description: z
		.string()
		.nullable()
		.optional()
		.describe('Free text describing the matter'),
	covers_entire_workspace: z
		.boolean()
		.describe(
			'Whether the hold covers every member of your workspace, current and future. Required: scope is never something a caller falls into.',
		),
	custodians: z
		.array(
			z.object({
				email: z
					.string()
					.optional()
					.describe(
						"The custodian's email address. Use this when your system knows employees by email rather than by Granola user id.",
					),
				id: z
					.string()
					.optional()
					.describe("The custodian's Granola user id. Case-insensitive."),
			}),
		)
		.max(100)
		.optional()
		.describe('Users to name individually when the hold is created'),
});

export const LegalHoldsListInput = z.object({
	cursor: z.string().optional().describe('The cursor to continue from'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(30)
		.optional()
		.describe('Maximum number of legal holds to return per page'),
});

export const LegalHoldsGetInput = z.object({
	hold_id: z.string().describe('The legal hold id. Case-insensitive.'),
});

export const LegalHoldsUpdateInput = z.object({
	hold_id: z.string().describe('The legal hold id. Case-insensitive.'),
	name: z.string().optional().describe('A new name for the matter'),
	description: z
		.string()
		.nullable()
		.optional()
		.describe('New free text for the matter, or null to clear it'),
	covers_entire_workspace: z
		.boolean()
		.optional()
		.describe(
			'Whether the hold covers every member of your workspace. Toggling this never touches the custodians the hold names.',
		),
});

export const LegalHoldsReleaseInput = z.object({
	hold_id: z.string().describe('The legal hold id. Case-insensitive.'),
});

export const LegalHoldsAddCustodiansInput = z.object({
	hold_id: z.string().describe('The legal hold id. Case-insensitive.'),
	custodians: z
		.array(
			z.object({
				email: z
					.string()
					.optional()
					.describe(
						"The custodian's email address. Use this when your system knows employees by email rather than by Granola user id.",
					),
				id: z
					.string()
					.optional()
					.describe("The custodian's Granola user id. Case-insensitive."),
			}),
		)
		.min(1)
		.max(100)
		.describe('Users to name on this hold'),
});

export const LegalHoldsListCustodiansInput = z.object({
	hold_id: z.string().describe('The legal hold id. Case-insensitive.'),
	cursor: z.string().optional().describe('The cursor to continue from'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(30)
		.optional()
		.describe('Maximum number of custodians to return per page'),
});

export const LegalHoldsRemoveCustodianInput = z.object({
	hold_id: z.string().describe('The legal hold id. Case-insensitive.'),
	custodian_id: z
		.string()
		.describe('The custodian entry id. Case-insensitive.'),
});

export const NotesSearchInput = z.object({
	keywords: z
		.array(z.string())
		.min(1)
		.max(20)
		.optional()
		.describe(
			'Words to search for in titles and summaries. An entry matches when all its words appear in the title or in the summary, in any order; a note needs only one entry to match.',
		),
	participant: z
		.string()
		.optional()
		.describe(
			'Only meetings with this person or company on the calendar invite: a name, email, company or domain. It does not match names mentioned in the notes.',
		),
	folder_id: z
		.string()
		.optional()
		.describe(
			'Only notes in this folder and its child folders. Use List folders to find folder IDs.',
		),
	space_id: z
		.string()
		.optional()
		.describe(
			'Only notes in this space and its folders. Use List spaces to find space IDs. Combines with folder_id.',
		),
	from_date: z
		.string()
		.optional()
		.describe(
			'Only meetings that started at or after this date or UTC timestamp. A date means midnight UTC. Notes without a calendar event use their creation time.',
		),
	to_date: z
		.string()
		.optional()
		.describe(
			'Only meetings that started at or before this date or UTC timestamp. A date means midnight UTC at the start of that day, so it leaves out meetings later that day.',
		),
	updated_after: z
		.string()
		.optional()
		.describe(
			'Only notes whose content or summary changed after this date or UTC timestamp. A date means midnight UTC.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(30)
		.optional()
		.describe('Maximum number of notes to return per page'),
	cursor: z
		.string()
		.optional()
		.describe(
			'The cursor from the previous response, to fetch the next page. Send it alone or with page_size. Cursors expire after 15 minutes.',
		),
});

export const TranscriptsSearchInput = z.object({
	keywords: z
		.array(z.string())
		.min(1)
		.max(20)
		.optional()
		.describe(
			'Words to search for. Required unless cursor is set. An entry matches when all its words are said close together, in any order; a note needs only one entry to match. Synonyms and other spellings are not matched, so add them as separate entries.',
		),
	note_ids: z
		.array(z.string())
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Only search these notes. An ID is ignored when no note has it or the API key cannot read that note.',
		),
	participant: z
		.string()
		.optional()
		.describe(
			'Only meetings with this person or company on the calendar invite, or where they are named as a speaker: a name, email, company or domain. A meeting matched only by speaker name returns just the parts where they spoke.',
		),
	from_date: z
		.string()
		.optional()
		.describe(
			'Only meetings that started at or after this date or UTC timestamp. A date means midnight UTC. Notes without a calendar event use their creation time.',
		),
	to_date: z
		.string()
		.optional()
		.describe(
			'Only meetings that started at or before this date or UTC timestamp. A date means midnight UTC at the start of that day, so it leaves out meetings later that day.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(30)
		.optional()
		.describe('Maximum number of notes to return per page'),
	cursor: z
		.string()
		.optional()
		.describe(
			'The cursor from the previous response, to fetch the next page. Send it alone or with page_size. Cursors expire after 15 minutes.',
		),
});
