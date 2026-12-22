import { z } from 'zod';

// Wire contracts for Granola's official MCP server (https://mcp.granola.ai/mcp,
// Streamable HTTP JSON-RPC 2.0). Input schemas mirror each tool's inputSchema
// from the server's tools/list (server version 1.0.0+4820); parameter names are
// Granola's wire names. list_meetings and query_granola_meetings are no longer
// listed by tools/list but still answer (with a deprecation notice); their
// shapes come from the server's own validation errors.
//
// Objects are loose at the top level so a parameter Granola adds later can be
// passed through before this plugin names it; documented fields are validated.
//
// Tool results are MCP CallToolResult envelopes. Granola publishes no output
// schemas: meeting tools answer with tagged text meant for a model to read,
// and folder, template and account tools answer with JSON text. Results are
// returned as the envelope, unchanged.

export const GranolaMcpToolResultContentSchema = z
	.object({
		type: z.string(),
		text: z.string().optional(),
	})
	.loose();

export const GranolaMcpToolResultSchema = z
	.object({
		content: z.array(GranolaMcpToolResultContentSchema),
		structuredContent: z.record(z.string(), z.unknown()).optional(),
		isError: z.boolean().optional(),
	})
	.loose();

export type GranolaMcpToolResult = z.infer<typeof GranolaMcpToolResultSchema>;

// list_meetings
export const MeetingsListInputSchema = z
	.object({
		time_range: z
			.enum([
				'last_7_days',
				'this_week',
				'last_week',
				'last_30_days',
				'custom',
				'upcoming',
			])
			.describe(
				'Time range to list. Defaults to last_7_days. custom needs from_date; to_date defaults to now.',
			)
			.optional(),
		from_date: z
			.string()
			.describe(
				'Start date for a custom time_range (ISO 8601 date or date-time).',
			)
			.optional(),
		to_date: z
			.string()
			.describe(
				'End date for a custom time_range (ISO 8601 date or date-time). Omit to list up to now.',
			)
			.optional(),
		updated_after: z
			.string()
			.describe(
				'Only meetings whose notes changed after this ISO 8601 date-time.',
			)
			.optional(),
		folder_id: z
			.string()
			.describe(
				'Only meetings in this folder (UUID or public folder ID fol_…), from folders.list.',
			)
			.optional(),
		workspace_only: z
			.boolean()
			.describe('Only meetings shared with the workspace.')
			.optional(),
		involvement: z
			.object({
				captured_by_me: z
					.boolean()
					.describe('Include meetings the user recorded.')
					.optional(),
				listed_as_participant: z
					.boolean()
					.describe('Include meetings the user was invited to.')
					.optional(),
			})
			.describe(
				"Which of the user's meetings to include. Both default to true.",
			)
			.optional(),
		max_participants: z
			.number()
			.int()
			.min(0)
			.describe('Maximum attendees to list per meeting. Omit to list everyone.')
			.optional(),
		limit: z.number().int().min(1).describe('Meetings per page.').optional(),
		cursor: z
			.string()
			.describe('Cursor from the previous page to continue listing.')
			.optional(),
	})
	.loose();

export type MeetingsListInput = z.infer<typeof MeetingsListInputSchema>;

// search_meetings
export const MeetingsSearchInputSchema = z
	.object({
		cursor: z
			.string()
			.max(2048)
			.describe(
				'Opaque next_cursor from the previous response. Omit filters to reuse them, or repeat the same filters. Omit cursor or pass an empty string for the first page. Cursors expire after 15 minutes.',
			)
			.optional(),
		folder_id: z
			.string()
			.describe(
				'Only return meetings in this folder or its nested folders. Use list_meeting_folders to discover folder IDs.',
			)
			.optional(),
		workspace_only: z
			.boolean()
			.describe(
				'Set to true only when the user explicitly asks for Team Space, public workspace, or workspace-visible meetings. Omit or set to false to search every meeting the user is allowed to access. Combines with folder_id and captured_by_me_only using AND.',
			)
			.optional(),
		query: z
			.string()
			.min(1)
			.max(500)
			.describe(
				'Plain-language description of what the meeting was about, e.g. "renewal pricing discussion with Amplitude". Use query on its own for topic or question searches (no literal keyword filter; ranked by relevance favouring recent meetings). Omit when listing all meetings by date, participant, or folder (do not repeat a participant or company name here unless filtering by topic), or when searching with keywords alone.',
			)
			.optional(),
		keywords: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'Strings to search for in meeting titles, summaries, or your private notes. Transcript text is not searched. All words in one string must appear within the same field, in any order or position. Strings are alternatives (OR): ["MCP write tools"] requires all three words; ["write tools", "write access"] matches either string. Only the first 20 count. Adjacent words in the supplied order get a relevance boost, but exact phrases are not required. When combined with query, semantic note matches may also appear without containing these literal keywords. Omit to browse meetings by date.',
			)
			.optional(),
		max_participants: z
			.number()
			.int()
			.min(0)
			.describe(
				'Maximum attendees to list per meeting, besides the note creator. Omit to list everyone. Set a small value (e.g. 10) for broad ranges or large meetings to keep responses small. When attendees are left out, known_participants has total and omitted attributes, e.g. <known_participants total="250" omitted="240">.',
			)
			.optional(),
		participant: z
			.string()
			.max(200)
			.describe(
				'Filter by a whole name, email, company or domain in participant metadata or the meeting title, not a name prefix, nickname or part of an email address. Combines with keywords, dates, and folder using AND. Mentions in notes alone do not match. For broader questions about their work, account status, decisions, issue resolution, or preparation, also search the person/company and topic with query (or keywords) without this filter to include internal discussions.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				"Requested meetings per page (positive integer). Defaults to 30, or the first page's limit with cursor; capped at 100. Larger ones use the cap. Duplicates, inaccessible matches or the size limit can make a page shorter.",
			)
			.optional(),
		attended_only: z
			.boolean()
			.describe(
				'Only notes the user captured or where their email is listed as a creator or attendee, and upcoming calendar meetings the user is invited to or organised. Approximates attendance; defaults to false.',
			)
			.optional(),
		captured_by_me_only: z
			.boolean()
			.describe(
				'Only return notes captured by the connected user (captured_by_me=true), excluding notes shared by others. Defaults to false.',
			)
			.optional(),
		from_date: z
			.string()
			.describe(
				"Only meetings on or after this ISO date or time, using calendar start when available, otherwise note creation. Dates and offsetless times use the user's timezone (UTC if unavailable); explicit offsets are respected, so for a day in another timezone give both bounds as times with that timezone's offset.",
			)
			.optional(),
		to_date: z
			.string()
			.describe(
				"Only meetings on or before this ISO date or time. YYYY-MM-DD includes the whole day in the user's timezone (UTC if unavailable); explicit offsets are respected. Uses calendar start when available, otherwise note creation.",
			)
			.optional(),
		updated_after: z
			.string()
			.describe(
				"Only notes whose summary or content changed after this ISO date or time. Use it to pick up changes since a previous call. Combines with the other filters using AND; without from_date and to_date it covers all accessible meeting history (the last 30 days on the free plan) instead of the last 7 days. Offsetless values use the user's timezone (UTC if unavailable).",
			)
			.optional(),
	})
	.loose();

export type MeetingsSearchInput = z.infer<typeof MeetingsSearchInputSchema>;

// get_meetings
export const MeetingsGetInputSchema = z
	.object({
		meeting_ids: z
			.array(z.string())
			.max(10)
			.describe(
				'Meeting UUIDs, public note IDs (not_…), upcoming-meeting IDs (evt_…) or Granola note URLs (max 10). Pass /d/ and /t/ URLs intact. Provide at least one ID in meeting_ids or note_ids; empty arrays are ignored.',
			)
			.optional(),
		note_ids: z
			.array(z.string())
			.max(10)
			.describe(
				'Alias for meeting_ids. Empty arrays are ignored. If both are nonempty, they must refer to the same set of notes; order, duplicates, and UUID/public ID format may differ.',
			)
			.optional(),
		max_participants: z
			.number()
			.int()
			.min(0)
			.describe(
				'Maximum attendees to list per meeting, besides the note creator. Omit to list everyone. Set a small value (e.g. 10) for broad ranges or large meetings to keep responses small. When attendees are left out, known_participants has total and omitted attributes, e.g. <known_participants total="250" omitted="240">.',
			)
			.optional(),
		attachments: z
			.enum(['list', 'count', 'none'])
			.describe(
				'Omit or pass "list" to list each meeting\'s viewable attachments with their IDs and screenshot descriptions; both are capped per meeting (more tightly when several meetings are returned), with omitted counts and next_offset when capped. Pass "count" to get only an attachment_count attribute on each meeting that has attachments. Pass "none" to leave attachments out.',
			)
			.optional(),
	})
	.loose();

export type MeetingsGetInput = z.infer<typeof MeetingsGetInputSchema>;

// query_granola_meetings
export const MeetingsQueryInputSchema = z
	.object({
		query: z
			.string()
			.describe("Natural-language question about the user's meetings."),
		document_ids: z
			.array(z.string())
			.describe(
				'Limit the answer to these meeting notes (meeting UUIDs or public note IDs not_…).',
			)
			.optional(),
	})
	.loose();

export type MeetingsQueryInput = z.infer<typeof MeetingsQueryInputSchema>;

// get_meeting_transcript
export const MeetingsGetTranscriptInputSchema = z
	.object({
		meetings: z
			.array(
				z.object({
					meeting_id: z
						.string()
						.min(1)
						.describe(
							'Meeting UUID, public note ID (not_…) or Granola note URL. Pass /d/ and /t/ URLs intact.',
						),
					offset: z
						.number()
						.int()
						.min(0)
						.describe(
							'Character offset (Unicode code points, not UTF-8 bytes); pass next_offset to continue rather than adding max_chars, with the same include_timestamps as that page.',
						)
						.optional(),
					max_chars: z
						.number()
						.int()
						.min(1000)
						.describe(
							"Full-transcript page size in UTF-8 bytes as sent (unlike offset, next_offset and total_chars, which count characters / Unicode code points); ignored with chunk_ids. Integer, at least 1,000. Cuts at the last utterance that fits, or inside the next one if that would leave over half of it unused; a page holds fewer characters when the text needs JSON escaping or uses a non-Latin script. Defaults to 40000 for one meeting; batched calls split both the default and the client's response limit across meetings (unused shares go to truncated meetings), so pass fewer meetings per call for longer pages. Use next_offset (not offset + max_chars) to continue. Lower it if responses exceed your output limit.",
						)
						.optional(),
					include_timestamps: z
						.boolean()
						.describe(
							'Prefix each reliably timed block with [HH:mm:ss] clock time in the date and UTC offset of meeting_at; blocks on another date or UTC offset show a full timestamp. Applies to every page; chunk_ids reads always include them. Adds about 11 characters per block, and offset, next_offset and total_chars count the text as rendered with it, so keep the same value when continuing from next_offset. When no block has timing, no prefixes are added and timestamps_unavailable says so.',
						)
						.optional(),
					chunk_ids: z
						.array(z.number().int().min(0))
						.min(1)
						.max(10)
						.describe(
							"Read up to ten finalized transcript chunks from one meeting per call instead of the full transcript. Chunk IDs run from 0 to total_chunks - 1; use IDs from search_transcripts, or [0] to browse from the beginning. IDs past the last chunk are skipped and listed in ignored_chunk_ids; if none of the IDs exist the status is out_of_range. Chunks are kept in request order up to the response size limit (typically 5–6 English chunks total per call, fewer for non-Latin text), returned in ascending ID order, with the rest in left_out_chunk_ids; read those in another call. Each chunk's transcript is verbatim text in the full read's format: one block per speaker turn, prefixed with [HH:mm:ss] clock time in the date and UTC offset of meeting_at (full timestamp when different, omitted when unknown) and the speaker label; preformatted transcripts keep their own text and labels. Also returns total_chunks and previous/next chunk IDs.",
						)
						.optional(),
					transcript_version: z
						.string()
						.min(1)
						.max(200)
						.describe(
							'With chunk_ids, reuse the version from search or a previous chunk read. If the transcript has changed since, the status is changed and the requested chunks come from the current version, which the response returns. Reads without chunk_ids return the current full transcript and ignore it.',
						)
						.optional(),
				}),
			)
			.min(1)
			.max(10)
			.describe(
				'Read chunks or full transcripts for several meetings in one call (max 10). Each entry takes meeting_id plus optional chunk_ids and transcript_version (from search_transcripts), or offset/max_chars/include_timestamps for a full read. Top-level max_chars and include_timestamps apply as defaults; do not combine with top-level meeting_id, meeting_ids, chunk_ids, transcript_version, offset, or offsets.',
			)
			.optional(),
		meeting_ids: z
			.array(z.string())
			.max(10)
			.describe(
				'Meeting UUIDs, public note IDs or Granola note URLs (max 10). Pass /d/ and /t/ URLs intact. With several IDs, offset or chunk_ids applies to each meeting; use offsets for per-meeting offsets, or meetings for per-meeting chunk_ids and transcript_version. A meeting that cannot be read gets an error entry and the others are still returned. Empty arrays are ignored.',
			)
			.optional(),
		note_ids: z
			.array(z.string())
			.max(10)
			.describe(
				'Alias for meeting_ids. If both are nonempty, they must refer to the same set of notes; order, duplicates, and UUID/public ID format may differ.',
			)
			.optional(),
		meeting_id: z
			.string()
			.describe(
				'Alias for meeting_ids with a single meeting. Every ID argument provided must name the same meetings.',
			)
			.optional(),
		note_id: z
			.string()
			.describe(
				'Alias for meeting_ids with a single meeting. Every ID argument provided must name the same meetings.',
			)
			.optional(),
		offset: z
			.number()
			.int()
			.min(0)
			.describe(
				'Character offset (Unicode code points, not UTF-8 bytes); pass next_offset to continue rather than adding max_chars, with the same include_timestamps as that page.',
			)
			.optional(),
		max_chars: z
			.number()
			.int()
			.min(1000)
			.describe(
				"Full-transcript page size in UTF-8 bytes as sent (unlike offset, next_offset and total_chars, which count characters / Unicode code points); ignored with chunk_ids. Integer, at least 1,000. Cuts at the last utterance that fits, or inside the next one if that would leave over half of it unused; a page holds fewer characters when the text needs JSON escaping or uses a non-Latin script. Defaults to 40000 for one meeting; batched calls split both the default and the client's response limit across meetings (unused shares go to truncated meetings), so pass fewer meetings per call for longer pages. Use next_offset (not offset + max_chars) to continue. Lower it if responses exceed your output limit.",
			)
			.optional(),
		include_timestamps: z
			.boolean()
			.describe(
				'Prefix each reliably timed block with [HH:mm:ss] clock time in the date and UTC offset of meeting_at; blocks on another date or UTC offset show a full timestamp. Applies to every page; chunk_ids reads always include them. Adds about 11 characters per block, and offset, next_offset and total_chars count the text as rendered with it, so keep the same value when continuing from next_offset. When no block has timing, no prefixes are added and timestamps_unavailable says so.',
			)
			.optional(),
		offsets: z
			.record(z.string(), z.number().int().min(0))
			.describe(
				'With meeting_ids only: character offset (Unicode code points, not UTF-8 bytes) per meeting, keyed by meeting ID, e.g. {"<id>": 8000}. Every key must be one of the meeting_ids in the same call; drop keys for meetings not requested again. Pass each truncated meeting\'s next_offset to continue several transcripts in one call. Meetings not listed start at offset. Omit or pass {} when not needed.',
			)
			.optional(),
		chunk_ids: z
			.array(z.number().int().min(0))
			.min(1)
			.max(10)
			.describe(
				"Read up to ten finalized transcript chunks from one meeting per call instead of the full transcript. Chunk IDs run from 0 to total_chunks - 1; use IDs from search_transcripts, or [0] to browse from the beginning. IDs past the last chunk are skipped and listed in ignored_chunk_ids; if none of the IDs exist the status is out_of_range. Chunks are kept in request order up to the response size limit (typically 5–6 English chunks total per call, fewer for non-Latin text), returned in ascending ID order, with the rest in left_out_chunk_ids; read those in another call. Each chunk's transcript is verbatim text in the full read's format: one block per speaker turn, prefixed with [HH:mm:ss] clock time in the date and UTC offset of meeting_at (full timestamp when different, omitted when unknown) and the speaker label; preformatted transcripts keep their own text and labels. Also returns total_chunks and previous/next chunk IDs.",
			)
			.optional(),
		transcript_version: z
			.string()
			.min(1)
			.max(200)
			.describe(
				'With chunk_ids, reuse the version from search or a previous chunk read. If the transcript has changed since, the status is changed and the requested chunks come from the current version, which the response returns. Reads without chunk_ids return the current full transcript and ignore it.',
			)
			.optional(),
	})
	.loose();

export type MeetingsGetTranscriptInput = z.infer<
	typeof MeetingsGetTranscriptInputSchema
>;

// get_meeting_attachment
export const MeetingsGetAttachmentInputSchema = z
	.object({
		meeting_id: z
			.string()
			.describe(
				'Meeting UUID or public note ID (not_…) that owns the attachments. Required unless note_id is provided, including when attachment_id or attachment_ids is set.',
			)
			.optional(),
		note_id: z
			.string()
			.describe(
				'Alias for meeting_id. If both are provided, they must refer to the same note (UUID and public note ID may differ).',
			)
			.optional(),
		attachment_id: z
			.string()
			.describe(
				'Single attachment ID. Omit both attachment_id and attachment_ids to browse by meeting ID. If both are provided, they must refer to the same attachment.',
			)
			.optional(),
		attachment_ids: z
			.array(z.string())
			.min(1)
			.max(5)
			.describe(
				'Attachment IDs from the meeting\'s <attachment id="..."> tags, up to 5 per call; request more in further calls. Omit both attachment_id and attachment_ids to browse by meeting ID. If both are provided, they must refer to the same attachment.',
			)
			.optional(),
		offset: z
			.number()
			.int()
			.min(0)
			.describe(
				'Starting position in the viewable attachment list (default 0). Use pagination.next_offset to continue. Only valid when attachment IDs are omitted.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Attachments to return per page, only when attachment IDs are omitted. Defaults to 5 (max 5) with images, or 50 (max 100) when include_images is false; larger values use the cap, and responses may return fewer to stay within size limits.',
			)
			.optional(),
		include_images: z
			.boolean()
			.describe(
				'Default true: load and return images (up to 5 per call). Pass false to return attachment IDs, timestamps, dimensions, and screenshot descriptions without loading images (up to 50 per page, bounded by response budget).',
			)
			.optional(),
	})
	.loose();

export type MeetingsGetAttachmentInput = z.infer<
	typeof MeetingsGetAttachmentInputSchema
>;

// generate_summary
export const MeetingsGenerateSummaryInputSchema = z
	.object({
		meeting_id: z
			.string()
			.describe(
				'Meeting UUID, public note ID (not_…) or Granola note URL. Pass /d/ and /t/ URLs intact.',
			)
			.optional(),
		note_id: z
			.string()
			.describe(
				'Alias for meeting_id. If both are provided, they must refer to the same note (UUID and public note ID may differ).',
			)
			.optional(),
		template_id: z
			.string()
			.describe(
				"Template to apply, from list_templates. Omit for Granola's standard summary.",
			)
			.optional(),
	})
	.loose();

export type MeetingsGenerateSummaryInput = z.infer<
	typeof MeetingsGenerateSummaryInputSchema
>;

// update_meeting_title
export const MeetingsUpdateTitleInputSchema = z
	.object({
		meeting_id: z
			.string()
			.describe(
				'Meeting UUID, public note ID (not_…) or Granola note URL. Pass /d/ and /t/ URLs intact.',
			)
			.optional(),
		note_id: z
			.string()
			.describe(
				'Alias for meeting_id. If both are provided, they must refer to the same note (UUID and public note ID may differ).',
			)
			.optional(),
		title: z.string().min(1).max(200).describe('New meeting title.'),
	})
	.loose();

export type MeetingsUpdateTitleInput = z.infer<
	typeof MeetingsUpdateTitleInputSchema
>;

// update_private_notes
export const MeetingsUpdatePrivateNotesInputSchema = z
	.object({
		meeting_id: z
			.string()
			.describe(
				'Meeting UUID, public note ID (not_…) or Granola note URL. Pass /d/ and /t/ URLs intact.',
			)
			.optional(),
		note_id: z
			.string()
			.describe(
				'Alias for meeting_id. If both are provided, they must refer to the same note (UUID and public note ID may differ).',
			)
			.optional(),
		operations: z
			.array(
				z.object({
					op: z
						.enum(['append', 'prepend', 'replace'])
						.describe(
							'append: add Markdown at the end (pass text). prepend: add Markdown at the start (pass text). replace: swap exact visible text within a single text block (pass old_text, new_text, and optional replace_all).',
						),
					text: z
						.string()
						.min(1)
						.max(20000)
						.describe('Markdown to add (required for append and prepend).')
						.optional(),
					old_text: z
						.string()
						.min(1)
						.max(20000)
						.describe(
							'Exact visible text to replace, without Markdown markers or line breaks (required for replace). Must match once unless replace_all is true.',
						)
						.optional(),
					new_text: z
						.string()
						.max(20000)
						.describe(
							'Plain replacement text, or empty string to delete the range (required for replace).',
						)
						.optional(),
					replace_all: z
						.boolean()
						.describe(
							'Replace every literal occurrence of old_text instead of requiring a unique match, including inside longer words (optional, replace only). Use targeted edits instead when old_text could match part of another word.',
						)
						.optional(),
				}),
			)
			.min(1)
			.max(20)
			.describe(
				'Edits to apply together in order. If any fails, none is saved.',
			),
		purpose: z
			.enum(['prep', 'notes'])
			.describe(
				'prep (default): background for the meeting, such as an agenda, context on attendees or open questions; the AI summary leaves it out. notes: content the AI summary should reflect, such as points the user asks you to record from the meeting.',
			)
			.optional(),
	})
	.loose();

export type MeetingsUpdatePrivateNotesInput = z.infer<
	typeof MeetingsUpdatePrivateNotesInputSchema
>;

// update_summary
export const MeetingsUpdateSummaryInputSchema = z
	.object({
		meeting_id: z
			.string()
			.describe(
				'Meeting UUID, public note ID (not_…) or Granola note URL. Pass /d/ and /t/ URLs intact.',
			)
			.optional(),
		note_id: z
			.string()
			.describe(
				'Alias for meeting_id. If both are provided, they must refer to the same note (UUID and public note ID may differ).',
			)
			.optional(),
		operations: z
			.array(
				z.object({
					op: z
						.enum(['replace'])
						.describe('replace: swap old_text for new_text.'),
					old_text: z
						.string()
						.min(1)
						.max(20000)
						.describe(
							'Text to replace, copied exactly from the meeting summary as shown, including Markdown such as "- ", "**" and "#". Unless replace_all is true, it must match exactly once: include surrounding text to make it unique.',
						),
					new_text: z
						.string()
						.max(20000)
						.describe(
							'Markdown to put in its place. Tables, blockquotes (>), fenced code blocks (```), and level-4+ headings (####) are not supported — use bullet/numbered lists, ### headings, **bold**, or paragraphs separated by blank lines instead. Empty deletes old_text. To insert, repeat old_text with the new text added before or after it.',
						),
					replace_all: z
						.boolean()
						.describe(
							'Replace every literal occurrence of old_text instead of requiring a unique match, including inside longer words. Use targeted edits instead when old_text could match part of another word.',
						)
						.optional(),
				}),
			)
			.min(1)
			.max(20)
			.describe(
				'Edits to apply in order, each to the result of the one before. When moving text, delete it in an earlier operation before inserting it. If any fails, none is saved.',
			),
	})
	.loose();

export type MeetingsUpdateSummaryInput = z.infer<
	typeof MeetingsUpdateSummaryInputSchema
>;

// create_meeting_note_from_transcript
export const MeetingsCreateFromTranscriptInputSchema = z
	.object({
		title: z
			.string()
			.min(1)
			.max(1000)
			.describe(
				'Meeting title, 1 to 1,000 characters. Required unless upload_id is provided.',
			)
			.optional(),
		meeting_started_at: z
			.string()
			.describe(
				"When the meeting started, ISO 8601 with a timezone offset or Z, e.g. 2026-10-01T09:30:00-04:00. The offset is kept as the meeting's instant. If neither the user nor the transcript says when the meeting took place, ask the user; never guess it. Required unless upload_id is provided.",
			)
			.optional(),
		transcript: z
			.string()
			.min(1)
			.max(100_000)
			.describe(
				'The transcript as plain text: the whole transcript, or one part of it. One utterance per line, in order, as "Speaker name [mm:ss]: text", where the time in square brackets is time since the meeting started ([h:mm:ss] past an hour; convert clock times by subtracting the start time), for example:\nAlice Smith [00:01:23]: Let\'s start with the roadmap.\nIt\'s a long one, so bear with me.\nSpeaker 2 [00:01:31]: Sounds good.\nBob Lee (chat) [00:01:40]: Here\'s the doc.\nUse the source\'s speaker labels; use a generic label such as "Speaker 2" or "Room" when it has one, and "Unknown speaker" when the source doesn\'t say who spoke. When the source has no times, use [00:00] on every line; when it has no speakers or line breaks, start a new line at each paragraph. Write meeting chat messages as their own lines with "(chat)" after the name. Copy every word of what was said exactly, including asides in brackets or parentheses: never summarize, shorten, correct, translate or drop text. A line without the "Speaker name [mm:ss]:" prefix continues the utterance above it, as the second line above does. Each utterance allows at most 20 continuation lines and 10,000 continuation characters; join wrapped lines or start a new "Speaker name [mm:ss]:" line for longer turns. A transcript in another format is rejected with the line to fix, and nothing is imported. At most 100,000 characters, about 15,000 words, per call; send a longer transcript in parts.',
			),
		upload_id: z
			.string()
			.describe(
				"Only for the second and later parts of a transcript sent in parts: the upload_id returned by the first part's call. Leave it out when sending a whole transcript or a first part. With it, send only transcript, more_parts and meeting_ended_at.",
			)
			.optional(),
		more_parts: z
			.boolean()
			.describe(
				'true when more parts of this transcript follow in later calls; Granola then waits for the last part before writing the summary. Leave it out for a whole transcript and for the last part.',
			)
			.optional(),
		meeting_ended_at: z
			.string()
			.describe(
				"When the meeting ended, in the same format, if known. Must be after meeting_started_at. For a transcript sent in parts, it's used with the last part.",
			)
			.optional(),
		source: z
			.object({
				app: z
					.string()
					.min(1)
					.max(40)
					.describe('The source app\'s name in lowercase, e.g. "wispr".'),
				meeting_id: z
					.string()
					.min(1)
					.max(200)
					.describe("The source app's ID for this meeting."),
			})
			.describe(
				"The app the transcript came from and that app's own ID for the meeting, only when you have both from it. Sending the same source again returns the existing note even if the title or transcript changed, unless allow_duplicate is true. Never make one up, including on a retry: an invented source creates a second note.",
			)
			.optional(),
		attendees: z
			.array(
				z.object({
					email: z.email().max(320).optional(),
					name: z.string().min(1).max(1000).optional(),
				}),
			)
			.max(500)
			.describe(
				'Source attendees. Only those with an email address are added to the note, alongside calendar attendees; speakers come from the transcript. Never guess emails from speaker names.',
			)
			.optional(),
		calendar_event: z
			.object({
				provider: z.enum(['google', 'microsoft']),
				calendar_id: z.string().min(1).max(1024),
				event_id: z.string().min(1).max(1024),
			})
			.describe(
				"Exact event reference from the importing user's synced Google or Outlook calendar. Use the occurrence ID for recurring meetings, not a Zoom or Wispr meeting ID. Omit when unavailable.",
			)
			.optional(),
		meeting_platform: z
			.string()
			.min(1)
			.max(100)
			.describe(
				'Where the meeting took place, when the source says, e.g. Google Meet, Zoom, Teams, Webex, Slack huddle, phone or in person. Common spellings are recognized; anything else is recorded as other, never rejected.',
			)
			.optional(),
		transcript_type: z
			.string()
			.min(1)
			.max(100)
			.describe(
				'What kind of recording this is, when clear, e.g. meeting (multi-person call or conversation), voice_memo (solo dictation, voice note or monologue), or media (podcast, YouTube video, lecture, webinar or talk). Write a short label for what it is if none fit; common spellings are recognized and anything else is recorded as other, never rejected.',
			)
			.optional(),
		allow_duplicate: z
			.boolean()
			.describe(
				'Set true only after the user confirms they want a separate note when Granola already has a matching meeting or an earlier import.',
			)
			.optional(),
	})
	.loose();

export type MeetingsCreateFromTranscriptInput = z.infer<
	typeof MeetingsCreateFromTranscriptInputSchema
>;

// search_transcripts
export const TranscriptsSearchInputSchema = z
	.object({
		keywords: z
			.array(z.string().min(1).max(100))
			.min(1)
			.describe(
				'Required for a new search unless query is provided. Strings are alternatives (OR); all words in one string must occur within 300 characters in one chunk, in any order. Wrap a multi-word phrase or proper name in double quotes (e.g. \'"exact phrase"\') to require exact adjacent words in order without plural/verb morphing. Only the first 20 count.',
			)
			.optional(),
		query: z
			.string()
			.min(1)
			.max(500)
			.describe(
				'Plain-language description of what was discussed, e.g. "customers unhappy with the new pricing", used to rerank keyword-matched passages by relevance. Required for a new search unless keywords are provided.',
			)
			.optional(),
		meeting_ids: z
			.array(z.string())
			.max(100)
			.describe(
				'Restrict to these meetings (UUIDs or public note IDs, max 100). Batch IDs sharing the same terms and filters. Omit to search all accessible indexed meetings.',
			)
			.optional(),
		folder_id: z
			.string()
			.describe(
				'Only search transcripts of meetings in this folder or its nested folders. Use list_meeting_folders to discover folder IDs.',
			)
			.optional(),
		cursor: z
			.string()
			.describe(
				'Pass next_cursor from a previous result; other arguments must be omitted or unchanged. Omit for the first page. Cursors expire after 15 minutes.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Passages per page with meeting_ids; otherwise meetings per page. Default 10, capped at 20.',
			)
			.optional(),
		from_date: z
			.string()
			.describe(
				"Only meetings on or after this ISO date or time, using calendar start when available, otherwise note creation. Dates and offsetless times use the user's timezone (UTC if unavailable).",
			)
			.optional(),
		to_date: z
			.string()
			.describe(
				"Only meetings on or before this ISO date or time. YYYY-MM-DD includes the whole day in the user's timezone (UTC if unavailable). Uses calendar start when available, otherwise note creation.",
			)
			.optional(),
		participant: z
			.string()
			.max(200)
			.describe(
				'Filter meetings (not speakers) by a whole name, email, company or domain in metadata or speaker names, not a prefix, nickname or partial email. Combines with other filters using AND. Matched only as a speaker, returns only chunks they spoke in (all turns). Mentions alone do not match.',
			)
			.optional(),
		attendee_emails: z
			.array(z.string())
			.min(1)
			.max(20)
			.describe(
				'Only meetings whose invite list includes any of these emails, e.g. ["alice@acme.com"]',
			)
			.optional(),
		attendee_domains: z
			.array(z.string())
			.min(1)
			.max(20)
			.describe(
				'Only meetings whose invite list includes anyone at these email domains, including subdomains, e.g. ["acme.com"]',
			)
			.optional(),
	})
	.loose();

export type TranscriptsSearchInput = z.infer<
	typeof TranscriptsSearchInputSchema
>;

// list_meeting_folders
export const FoldersListInputSchema = z
	.object({
		query: z
			.string()
			.min(1)
			.max(500)
			.describe(
				'Case-insensitive substring filter on folder title and description.',
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Folders per page. Defaults to 100; values above 100 use 100.')
			.optional(),
		offset: z
			.number()
			.int()
			.min(0)
			.describe('Number of folders to skip; pass next_offset to continue.')
			.optional(),
	})
	.loose();

export type FoldersListInput = z.infer<typeof FoldersListInputSchema>;

// create_folder
export const FoldersCreateInputSchema = z
	.object({
		title: z.string().min(1).max(100).describe('Folder name.'),
		description: z
			.string()
			.max(500)
			.describe('What the folder is for.')
			.optional(),
		visibility: z
			.enum(['private', 'workspace'])
			.describe(
				'Who can see the folder: "private" (only the user) or "workspace" (everyone in the workspace).',
			)
			.optional(),
	})
	.loose();

export type FoldersCreateInput = z.infer<typeof FoldersCreateInputSchema>;

// update_folder
export const FoldersUpdateInputSchema = z
	.object({
		folder_id: z.string().describe('Folder UUID or public folder ID (fol_…)'),
		title: z.string().min(1).max(100).describe('New folder name.').optional(),
		description: z
			.string()
			.max(500)
			.describe('New description. An empty string clears it.')
			.optional(),
	})
	.loose();

export type FoldersUpdateInput = z.infer<typeof FoldersUpdateInputSchema>;

// add_note_to_folder
export const FoldersAddNoteInputSchema = z
	.object({
		note_id: z
			.string()
			.describe('Meeting UUID, public note ID (not_…) or Granola note link'),
		folder_id: z
			.string()
			.describe('Destination folder UUID or public folder ID (fol_…)'),
	})
	.loose();

export type FoldersAddNoteInput = z.infer<typeof FoldersAddNoteInputSchema>;

// remove_note_from_folder
export const FoldersRemoveNoteInputSchema = z
	.object({
		note_id: z
			.string()
			.describe('Meeting UUID, public note ID (not_…) or Granola note link'),
		folder_id: z.string().describe('Folder UUID or public folder ID (fol_…)'),
	})
	.loose();

export type FoldersRemoveNoteInput = z.infer<
	typeof FoldersRemoveNoteInputSchema
>;

// list_templates
export const TemplatesListInputSchema = z
	.object({
		include_instructions: z
			.boolean()
			.describe(
				"Set to true to include each section's instructions for non-Granola templates. Omit to list section headings only.",
			)
			.optional(),
		template_ids: z
			.array(z.string())
			.max(20)
			.describe(
				'Optional template IDs to return instead of listing all templates, up to 20 per call. Use with include_instructions to read specific templates or fetch left_out_template_ids.',
			)
			.optional(),
		offset: z
			.number()
			.int()
			.min(0)
			.describe(
				'Number of templates to skip when listing all templates; pass next_offset to continue. Only valid when template_ids is omitted.',
			)
			.optional(),
	})
	.loose();

export type TemplatesListInput = z.infer<typeof TemplatesListInputSchema>;

// get_account_info
export const AccountGetInfoInputSchema = z.object({}).loose();

export type AccountGetInfoInput = z.infer<typeof AccountGetInfoInputSchema>;

// get_agent_brief
export const AccountGetAgentBriefInputSchema = z
	.object({
		fields: z
			.array(
				z.enum([
					'role_and_scope',
					'responsibilities_and_decision_authority',
					'active_work_and_current_focus',
					'frequent_groups_and_meeting_rhythms',
					'key_collaborators_and_stakeholders',
					'recurring_obligations',
					'glossary',
					'working_style',
					'communication_habits',
					'scheduling_habits',
					'all',
				]),
			)
			.min(1)
			.max(11)
			.describe(
				"Omit for compact context and field availability; pass ['all'] for the full profile, or one or more of: role_and_scope, responsibilities_and_decision_authority, active_work_and_current_focus, frequent_groups_and_meeting_rhythms, key_collaborators_and_stakeholders, recurring_obligations, glossary, working_style, communication_habits, scheduling_habits.",
			)
			.optional(),
	})
	.loose();

export type AccountGetAgentBriefInput = z.infer<
	typeof AccountGetAgentBriefInputSchema
>;

export type GranolaMcpEndpointInputs = {
	'meetings.list': MeetingsListInput;
	'meetings.search': MeetingsSearchInput;
	'meetings.get': MeetingsGetInput;
	'meetings.query': MeetingsQueryInput;
	'meetings.getTranscript': MeetingsGetTranscriptInput;
	'meetings.getAttachment': MeetingsGetAttachmentInput;
	'meetings.generateSummary': MeetingsGenerateSummaryInput;
	'meetings.updateTitle': MeetingsUpdateTitleInput;
	'meetings.updatePrivateNotes': MeetingsUpdatePrivateNotesInput;
	'meetings.updateSummary': MeetingsUpdateSummaryInput;
	'meetings.createFromTranscript': MeetingsCreateFromTranscriptInput;
	'transcripts.search': TranscriptsSearchInput;
	'folders.list': FoldersListInput;
	'folders.create': FoldersCreateInput;
	'folders.update': FoldersUpdateInput;
	'folders.addNote': FoldersAddNoteInput;
	'folders.removeNote': FoldersRemoveNoteInput;
	'templates.list': TemplatesListInput;
	'account.getInfo': AccountGetInfoInput;
	'account.getAgentBrief': AccountGetAgentBriefInput;
};

export type GranolaMcpEndpointOutputs = {
	'meetings.list': GranolaMcpToolResult;
	'meetings.search': GranolaMcpToolResult;
	'meetings.get': GranolaMcpToolResult;
	'meetings.query': GranolaMcpToolResult;
	'meetings.getTranscript': GranolaMcpToolResult;
	'meetings.getAttachment': GranolaMcpToolResult;
	'meetings.generateSummary': GranolaMcpToolResult;
	'meetings.updateTitle': GranolaMcpToolResult;
	'meetings.updatePrivateNotes': GranolaMcpToolResult;
	'meetings.updateSummary': GranolaMcpToolResult;
	'meetings.createFromTranscript': GranolaMcpToolResult;
	'transcripts.search': GranolaMcpToolResult;
	'folders.list': GranolaMcpToolResult;
	'folders.create': GranolaMcpToolResult;
	'folders.update': GranolaMcpToolResult;
	'folders.addNote': GranolaMcpToolResult;
	'folders.removeNote': GranolaMcpToolResult;
	'templates.list': GranolaMcpToolResult;
	'account.getInfo': GranolaMcpToolResult;
	'account.getAgentBrief': GranolaMcpToolResult;
};

export const GranolaMcpEndpointInputSchemas = {
	'meetings.list': MeetingsListInputSchema,
	'meetings.search': MeetingsSearchInputSchema,
	'meetings.get': MeetingsGetInputSchema,
	'meetings.query': MeetingsQueryInputSchema,
	'meetings.getTranscript': MeetingsGetTranscriptInputSchema,
	'meetings.getAttachment': MeetingsGetAttachmentInputSchema,
	'meetings.generateSummary': MeetingsGenerateSummaryInputSchema,
	'meetings.updateTitle': MeetingsUpdateTitleInputSchema,
	'meetings.updatePrivateNotes': MeetingsUpdatePrivateNotesInputSchema,
	'meetings.updateSummary': MeetingsUpdateSummaryInputSchema,
	'meetings.createFromTranscript': MeetingsCreateFromTranscriptInputSchema,
	'transcripts.search': TranscriptsSearchInputSchema,
	'folders.list': FoldersListInputSchema,
	'folders.create': FoldersCreateInputSchema,
	'folders.update': FoldersUpdateInputSchema,
	'folders.addNote': FoldersAddNoteInputSchema,
	'folders.removeNote': FoldersRemoveNoteInputSchema,
	'templates.list': TemplatesListInputSchema,
	'account.getInfo': AccountGetInfoInputSchema,
	'account.getAgentBrief': AccountGetAgentBriefInputSchema,
} as const;

export const GranolaMcpEndpointOutputSchemas = {
	'meetings.list': GranolaMcpToolResultSchema,
	'meetings.search': GranolaMcpToolResultSchema,
	'meetings.get': GranolaMcpToolResultSchema,
	'meetings.query': GranolaMcpToolResultSchema,
	'meetings.getTranscript': GranolaMcpToolResultSchema,
	'meetings.getAttachment': GranolaMcpToolResultSchema,
	'meetings.generateSummary': GranolaMcpToolResultSchema,
	'meetings.updateTitle': GranolaMcpToolResultSchema,
	'meetings.updatePrivateNotes': GranolaMcpToolResultSchema,
	'meetings.updateSummary': GranolaMcpToolResultSchema,
	'meetings.createFromTranscript': GranolaMcpToolResultSchema,
	'transcripts.search': GranolaMcpToolResultSchema,
	'folders.list': GranolaMcpToolResultSchema,
	'folders.create': GranolaMcpToolResultSchema,
	'folders.update': GranolaMcpToolResultSchema,
	'folders.addNote': GranolaMcpToolResultSchema,
	'folders.removeNote': GranolaMcpToolResultSchema,
	'templates.list': GranolaMcpToolResultSchema,
	'account.getInfo': GranolaMcpToolResultSchema,
	'account.getAgentBrief': GranolaMcpToolResultSchema,
} as const;

/** Granola MCP tool name for each operation. */
export const GranolaMcpToolNames = {
	'meetings.list': 'list_meetings',
	'meetings.search': 'search_meetings',
	'meetings.get': 'get_meetings',
	'meetings.query': 'query_granola_meetings',
	'meetings.getTranscript': 'get_meeting_transcript',
	'meetings.getAttachment': 'get_meeting_attachment',
	'meetings.generateSummary': 'generate_summary',
	'meetings.updateTitle': 'update_meeting_title',
	'meetings.updatePrivateNotes': 'update_private_notes',
	'meetings.updateSummary': 'update_summary',
	'meetings.createFromTranscript': 'create_meeting_note_from_transcript',
	'transcripts.search': 'search_transcripts',
	'folders.list': 'list_meeting_folders',
	'folders.create': 'create_folder',
	'folders.update': 'update_folder',
	'folders.addNote': 'add_note_to_folder',
	'folders.removeNote': 'remove_note_from_folder',
	'templates.list': 'list_templates',
	'account.getInfo': 'get_account_info',
	'account.getAgentBrief': 'get_agent_brief',
} as const satisfies Record<keyof GranolaMcpEndpointInputs, string>;
