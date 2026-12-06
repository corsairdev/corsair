import { z } from 'zod';

/**
 * Response shapes of the Granola API, generated from
 * https://docs.granola.ai/api-reference/openapi.json v1.8.0
 * (kits/plugin-gen/v1/configs/granola.py). Lenient: every field optional and
 * nullable, enums read as strings, unknown fields kept.
 */

export const LegalHoldCustodianSchema = z
	.object({
		id: z
			.string()
			.nullish()
			.describe('The unique identifier for the custodian entry'),
		object: z.string().nullish().describe('The type of object'),
		user: z
			.object({
				object: z.string().nullish(),
				id: z.string().nullish(),
				email: z.string().nullable().nullish(),
			})
			.loose()
			.nullish()
			.describe(
				'The person this custodian entry names. `email` is null once their Granola account has been deleted.',
			),
		added_at: z
			.string()
			.nullish()
			.describe('When this person was named by the hold'),
		removed_at: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'When this person was removed from the hold, or null while they are named. Removed custodians are always returned, so the record of who was held survives.',
			),
	})
	.loose();

export const AddLegalHoldCustodiansOutputSchema = z
	.object({ custodians: z.array(LegalHoldCustodianSchema).nullish() })
	.loose();

export const UserSchema = z
	.object({
		name: z.string().nullable().nullish().describe('The name of the user'),
		email: z.string().nullish().describe('The email of the user'),
	})
	.loose();

export const WebhookEndpointSchema = z
	.object({
		id: z.string().nullish().describe('The ID of the webhook endpoint'),
		object: z.string().nullish(),
		url: z
			.string()
			.nullish()
			.describe(
				"The HTTPS URL deliveries are sent to. When `url_redacted` is true, reduced to the URL's origin.",
			),
		url_redacted: z
			.boolean()
			.nullish()
			.describe(
				"True when this response reduces `url` to its origin because the caller is not the endpoint's creator (the path can carry credentials). Orphaned endpoints whose creator account was deleted are returned unredacted so they can be cleaned up.",
			),
		events: z
			.array(z.string())
			.nullish()
			.describe('The event names this endpoint is subscribed to'),
		folder_ids: z
			.array(z.string())
			.nullish()
			.describe(
				"Folder IDs this endpoint's delivery is restricted to, or an empty array when unrestricted. Events fire only for notes in these folders or their subfolders.",
			),
		scopes: z
			.array(z.string())
			.nullish()
			.describe(
				"Which notes this endpoint receives events for. `personal` covers notes the creating user owns, notes shared directly with them, and notes in private folders shared with them. `public` covers notes visible to everyone in the workspace. `workspace` follows the creating Workspace API key's space lim...",
			),
		created_by: UserSchema.nullish(),
		enabled: z.boolean().nullish().describe('Whether deliveries are active'),
		created_at: z
			.string()
			.nullish()
			.describe('The creation time of the webhook endpoint'),
	})
	.loose();

export const CreateWebhookEndpointOutputSchema = WebhookEndpointSchema.and(
	z
		.object({
			signing_secret: z
				.string()
				.nullish()
				.describe(
					'Secret for verifying delivery signatures (Standard Webhooks HMAC-SHA256). Shown only once, in this response, so store it securely.',
				),
		})
		.loose(),
);

export const DeleteNoteOutputSchema = z
	.object({
		id: z.string().nullish().describe('The ID of the deleted note'),
		object: z.string().nullish(),
		deleted: z.boolean().nullish(),
		permanent: z
			.boolean()
			.nullish()
			.describe(
				'Whether the note was deleted permanently rather than moved to the trash',
			),
	})
	.loose();

export const DeleteNoteTranscriptOutputSchema = z
	.object({
		id: z
			.string()
			.nullish()
			.describe('The ID of the note whose transcript was deleted'),
		object: z.string().nullish(),
		transcript_deleted: z.boolean().nullish(),
	})
	.loose();

export const DeleteWebhookEndpointOutputSchema = z
	.object({
		id: z.string().nullish().describe('The ID of the deleted webhook endpoint'),
		object: z.string().nullish(),
		deleted: z.boolean().nullish(),
	})
	.loose();

export const SpeakerSchema = z
	.object({
		source: z
			.string()
			.nullish()
			.describe(
				'The source of the speaker. For recordings made on a phone or watch, Granola currently returns `microphone` for all transcript items because they capture a single audio stream. Clients should not assume this will never expand in the future.',
			),
		attribution: z
			.string()
			.nullish()
			.describe(
				"Who said this relative to the note: `me` is the note-taker (the note's owner), `them` is other meeting participants. Omitted when the attribution is unknown, such as phone and watch transcript items that only carry an anonymous `diarization_label`.",
			),
		diarization_label: z
			.string()
			.nullish()
			.describe(
				'The diarized anonymous speaker label assigned in the transcript, such as `Speaker A`. This is currently only present on transcripts recorded on a phone or watch, when diarization is available.',
			),
		name: z
			.string()
			.nullish()
			.describe(
				'The resolved name of the identified speaker, such as `Alice Smith`. This is only present when a speaker could be identified for the transcript item.',
			),
	})
	.loose();

export const TranscriptSchema = z
	.object({
		speaker: SpeakerSchema.nullish(),
		text: z.string().nullish().describe('The text of the transcript'),
		start_time: z
			.string()
			.nullish()
			.describe(
				'The start time of the transcript item. Most recordings made on a phone or watch are transcribed in one piece after they end. Their item times are approximate, measured from when the note was created. When Granola has no timings for such a recording, every item has the same time, which is when the...',
			),
		end_time: z
			.string()
			.nullish()
			.describe(
				'The end time of the transcript item. For a recording transcribed in one piece that Granola has no timings for, it equals `start_time`.',
			),
	})
	.loose();

export const GetTranscriptOutputSchema = z
	.object({
		transcript: z
			.array(TranscriptSchema)
			.nullish()
			.describe('Transcript items for this page'),
		hasMore: z
			.boolean()
			.nullish()
			.describe('Whether another page of transcript items is available'),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'The opaque cursor for the next page, or null when this is the final page',
			),
	})
	.loose();

export const LegalHoldSchema = z
	.object({
		id: z
			.string()
			.nullish()
			.describe('The unique identifier for the legal hold'),
		object: z.string().nullish().describe('The type of object'),
		name: z
			.string()
			.nullish()
			.describe('The name of the hold, as your admins see it'),
		description: z
			.string()
			.nullable()
			.nullish()
			.describe('Free text describing the matter, or null'),
		covers_entire_workspace: z
			.boolean()
			.nullish()
			.describe(
				'True when the hold covers every member of your workspace, current and future. Additive with `custodian_count`: a hold may do both.',
			),
		custodian_count: z
			.number()
			.nullish()
			.describe(
				'How many users this hold names individually. Workspace-wide coverage is `covers_entire_workspace`, not a custodian.',
			),
		created_at: z.string().nullish().describe('When the hold was placed'),
		released_at: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'When the hold was released, or null while it is active. A released hold is never deleted.',
			),
	})
	.loose();

export const FolderSchema = z
	.object({
		id: z.string().nullish().describe('The ID of the folder'),
		object: z.string().nullish(),
		name: z.string().nullish().describe('The name of the folder'),
		parent_folder_id: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'The ID of the parent folder, or null if the folder is top-level.',
			),
		space_id: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'The ID of the space the folder belongs to, or null if it is not in a space or the API key cannot access that space.',
			),
	})
	.loose();

export const ListFoldersOutputSchema = z
	.object({
		folders: z.array(FolderSchema).nullish(),
		hasMore: z
			.boolean()
			.nullish()
			.describe('Whether there are more folders to fetch'),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe('The cursor to continue from'),
	})
	.loose();

export const ListLegalHoldCustodiansOutputSchema = z
	.object({
		custodians: z.array(LegalHoldCustodianSchema).nullish(),
		hasMore: z
			.boolean()
			.nullish()
			.describe(
				'Whether there are more custodians to fetch. A page can hold fewer than `page_size` custodians and still not be the last one, so page on this and `cursor`.',
			),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe('The cursor to continue from'),
	})
	.loose();

export const ListLegalHoldsOutputSchema = z
	.object({
		legal_holds: z.array(LegalHoldSchema).nullish(),
		hasMore: z
			.boolean()
			.nullish()
			.describe(
				'Whether there are more legal holds to fetch. A page can hold fewer than `page_size` holds and still not be the last one, so page on this and `cursor`.',
			),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe('The cursor to continue from'),
	})
	.loose();

export const NoteSummarySchema = z
	.object({
		id: z.string().nullish().describe('The ID of the note'),
		object: z.string().nullish().describe('The object type of the note'),
		title: z.string().nullable().nullish().describe('The title of the note'),
		owner: UserSchema.nullish(),
		created_at: z.string().nullish().describe('The creation time of the note'),
		updated_at: z
			.string()
			.nullish()
			.describe('The last update time of the note'),
		deleted_at: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'When the note was deleted, or null if it has not been. Only keys with access to all workspace notes can see deleted notes.',
			),
	})
	.loose();

export const ListNotesOutputSchema = z
	.object({
		notes: z.array(NoteSummarySchema).nullish(),
		hasMore: z
			.boolean()
			.nullish()
			.describe('Whether there are more notes to fetch'),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe('The cursor to continue from'),
	})
	.loose();

export const SpaceSchema = z
	.object({
		id: z.string().nullish().describe('The ID of the space'),
		object: z.string().nullish(),
		name: z.string().nullish().describe('The name of the space'),
	})
	.loose();

export const ListSpacesOutputSchema = z
	.object({
		spaces: z.array(SpaceSchema).nullish(),
		hasMore: z
			.boolean()
			.nullish()
			.describe('Whether there are more spaces to fetch'),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe('The cursor to continue from'),
	})
	.loose();

export const ListWebhookEndpointsOutputSchema = z
	.object({ webhook_endpoints: z.array(WebhookEndpointSchema).nullish() })
	.loose();

export const CalendarInviteeSchema = z
	.object({
		email: z.string().nullish().describe('The email of the calendar invitee'),
	})
	.loose();

export const CalendarEventSchema = z
	.object({
		event_title: z
			.string()
			.nullable()
			.nullish()
			.describe('The title of the calendar event'),
		invitees: z.array(CalendarInviteeSchema).nullish(),
		organiser: z
			.string()
			.nullable()
			.nullish()
			.describe('The email of the organiser'),
		calendar_event_id: z
			.string()
			.nullable()
			.nullish()
			.describe('The id of the calendar event'),
		scheduled_start_time: z
			.string()
			.nullable()
			.nullish()
			.describe('The start time of the calendar event'),
		scheduled_end_time: z
			.string()
			.nullable()
			.nullish()
			.describe('The end time of the calendar event'),
	})
	.loose();

export const NoteAttachmentSchema = z
	.object({
		id: z.string().nullish().describe('The ID of the attachment'),
		object: z.string().nullish(),
		type: z
			.string()
			.nullish()
			.describe(
				'The attachment type: `photo` for manually attached images, or `screenshot` for snapshots of a shared screen. Clients should ignore types they do not recognize.',
			),
		url: z
			.string()
			.nullish()
			.describe(
				'The URL to download the image. URLs may change; fetch the note again for the current URL. Anyone with this URL can view it; treat it as sensitive note content.',
			),
		width: z.number().nullish().describe('The image width in pixels'),
		height: z.number().nullish().describe('The image height in pixels'),
		captured_at: z
			.string()
			.nullish()
			.describe('When the snapshot was taken. Omitted for photos.'),
		description: z
			.string()
			.nullish()
			.describe(
				'A generated description of what the snapshot shows. Omitted for photos.',
			),
	})
	.loose();

export const NoteLinkSchema = z
	.object({
		url: z.string().nullish().describe('The address of the link'),
		label: z
			.string()
			.nullish()
			.describe("The link's label as shown in Granola"),
	})
	.loose();

export const NoteSchema = z
	.object({
		id: z.string().nullish().describe('The ID of the note'),
		object: z.string().nullish().describe('The object type of the note'),
		title: z.string().nullable().nullish().describe('The title of the note'),
		owner: UserSchema.nullish(),
		created_at: z.string().nullish().describe('The creation time of the note'),
		updated_at: z
			.string()
			.nullish()
			.describe('The last update time of the note'),
		deleted_at: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'When the note was deleted, or null if it has not been. Only keys with access to all workspace notes can see deleted notes.',
			),
		web_url: z
			.string()
			.nullish()
			.describe('The URL to view the note in the Granola web app'),
		calendar_event: CalendarEventSchema.nullish(),
		attachments: z
			.array(NoteAttachmentSchema)
			.nullish()
			.describe(
				'Manually attached photos and snapshots of shared screens, in stored order. On Enterprise plans, snapshots are returned only while a workspace admin has Take snapshots of shared screens turned on. Empty when no attachments are available.',
			),
		attendees: z
			.array(UserSchema)
			.nullish()
			.describe('The attendees of the meeting'),
		folder_membership: z
			.array(FolderSchema)
			.nullish()
			.describe('The folder membership of the note'),
		space_membership: z
			.array(SpaceSchema)
			.nullish()
			.describe(
				'The spaces the note is in that the API key can access, through the folders it belongs to.',
			),
		summary_text: z.string().nullish().describe('The summary text of the note'),
		summary_markdown: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'The summary of the note in markdown format. Can be null if the note has no summary.',
			),
		links: z
			.array(NoteLinkSchema)
			.nullish()
			.describe(
				'Links approved for the note, including links added automatically from the meeting chat or calendar invite, in the order they were added. Omitted when the note has none.',
			),
		private_notes_text: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"The private notes the note's owner wrote themselves, as plain text. Only returned when the API key belongs to the user who created the note; `null` otherwise (including for shared notes and workspace-scoped keys).",
			),
		private_notes_markdown: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"The private notes the note's owner wrote themselves, in markdown format. Only returned when the API key belongs to the user who created the note; `null` otherwise (including for shared notes and workspace-scoped keys).",
			),
		transcript: z
			.array(TranscriptSchema)
			.nullable()
			.nullish()
			.describe(
				'The inline transcript of the note. It is null unless you pass `include=transcript`, or when a workspace admin has turned off transcript access over the API. If it is too large to return inline, Get Note returns `TRANSCRIPT_TOO_LARGE`; retrieve it in pages from `/v1/notes/{note_id}/transcript`. Th...',
			),
	})
	.loose();

export const ReleaseLegalHoldOutputSchema = z
	.object({
		id: z.string().nullish(),
		object: z.string().nullish(),
		released: z.boolean().nullish(),
		released_at: z.string().nullish(),
	})
	.loose();

export const RemoveLegalHoldCustodianOutputSchema = z
	.object({
		id: z.string().nullish(),
		object: z.string().nullish(),
		removed: z.boolean().nullish(),
		removed_at: z.string().nullish(),
	})
	.loose();

export const WorkspaceAnalyticsSchema = z
	.object({
		period_days: z.number().nullish(),
		period_start: z
			.string()
			.nullish()
			.describe('Inclusive UTC start of the rolling period.'),
		period_end: z
			.string()
			.nullish()
			.describe('Inclusive UTC reporting cutoff for the snapshot.'),
		summary: z
			.object({
				total_workspace_users: z
					.number()
					.nullish()
					.describe(
						'Every active workspace member when the snapshot was taken, whether or not they have any recorded activity.',
					),
				meetings: z
					.object({
						count: z
							.number()
							.nullish()
							.describe('Recorded activity count in the period.'),
						distinct_users: z
							.number()
							.nullish()
							.describe(
								'Distinct members with at least one activity of this type in the period.',
							),
					})
					.loose()
					.nullish()
					.describe(
						'Non-deleted meeting notes, counted by creation time; not deduplicated across members.',
					),
				chat_messages: z
					.object({
						count: z
							.number()
							.nullish()
							.describe('Recorded activity count in the period.'),
						distinct_users: z
							.number()
							.nullish()
							.describe(
								'Distinct members with at least one activity of this type in the period.',
							),
					})
					.loose()
					.nullish()
					.describe(
						'Saved user messages in user-initiated workspace chats. Excludes deleted chats/messages and background activity.',
					),
				mcp_tool_calls: z
					.object({
						count: z
							.number()
							.nullish()
							.describe('Recorded activity count in the period.'),
						distinct_users: z
							.number()
							.nullish()
							.describe(
								'Distinct members with at least one activity of this type in the period.',
							),
					})
					.loose()
					.nullish()
					.describe(
						'Successful external MCP tool calls. A single question can cause multiple calls.',
					),
				note_views: z
					.object({
						count: z
							.number()
							.nullish()
							.describe('Recorded activity count in the period.'),
						distinct_users: z
							.number()
							.nullish()
							.describe(
								'Distinct members with at least one activity of this type in the period.',
							),
					})
					.loose()
					.nullish()
					.describe(
						"Recorded note opens, counting both a member's own notes and notes shared with them.",
					),
				voice_typing: z
					.object({
						count: z
							.number()
							.nullish()
							.describe('Recorded activity count in the period.'),
						distinct_users: z
							.number()
							.nullish()
							.describe(
								'Distinct members with at least one activity of this type in the period.',
							),
					})
					.loose()
					.nullish()
					.describe(
						"Voice typing sessions that inserted text. Voice typing is not tied to a workspace, so this counts each member's sessions across all their Granola workspaces.",
					),
			})
			.loose()
			.nullish(),
		users: z
			.array(
				z
					.object({
						id: z.string().nullish(),
						object: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						role: z
							.string()
							.nullish()
							.describe('Workspace role when the snapshot was taken.'),
						member_since: z
							.string()
							.nullish()
							.describe('When the member joined the workspace.'),
						meetings: z.number().nullish(),
						chat_messages: z.number().nullish(),
						mcp_tool_calls: z.number().nullish(),
						note_views: z.number().nullish(),
						voice_typing: z.number().nullish(),
					})
					.loose(),
			)
			.nullish()
			.describe(
				'Omitted unless include_users=true. Summary totals always cover all members, not just this page.',
			),
		hasMore: z.boolean().nullish(),
		cursor: z.string().nullable().nullish(),
	})
	.loose();

export const WorkspaceAuditEventsOutputSchema = z
	.object({
		events: z
			.array(
				z
					.object({
						id: z.string().nullish().describe('The ID of the audit event'),
						object: z
							.string()
							.nullish()
							.describe('The object type of the audit event'),
						action: z
							.string()
							.nullish()
							.describe(
								'The action that was recorded. See the [audit events reference](/audit-events) for every action and the `data` it carries. Actions are added over time, so treat this as an open set of strings rather than a fixed list.',
							),
						occurred_at: z
							.string()
							.nullish()
							.describe('When the action happened, to the millisecond'),
						collected_at: z
							.string()
							.nullish()
							.describe(
								'When Granola recorded the event. Usually the same moment as `occurred_at`, but later for events we learn about after the fact: a meeting recording is recorded once its summary finishes, and a note viewed offline is recorded when that device next reaches us. Events are returned in `collected_at` o...',
							),
						actor: z
							.union([
								z
									.object({
										object: z
											.string()
											.nullish()
											.describe('The object type of the actor'),
										id_suffix: z
											.string()
											.nullish()
											.describe(
												'The final eight characters of the non-secret API key identifier.',
											),
									})
									.loose(),
								z
									.object({
										object: z
											.string()
											.nullish()
											.describe('The object type of the actor'),
										id: z
											.string()
											.nullable()
											.nullish()
											.describe(
												'The ID of the user who performed the action, or null if the recorded actor was not a resolvable user.',
											),
										email: z
											.string()
											.nullable()
											.nullish()
											.describe(
												'The email of the user who performed the action, or null if the account no longer exists.',
											),
									})
									.loose(),
								z
									.object({
										object: z
											.string()
											.nullish()
											.describe('The object type of the actor'),
									})
									.loose(),
							])
							.nullish()
							.describe('Who performed the action'),
						data: z
							.record(z.string(), z.unknown())
							.nullish()
							.describe(
								'Details of the action. The fields depend on the action, and their names are the ones Granola records internally, so they are camelCase rather than snake_case. See the [audit events reference](/audit-events) for the fields each action carries.',
							),
						context: z
							.object({
								ip_address: z
									.string()
									.nullable()
									.nullish()
									.describe(
										'The IP address the request came from, or null if it was not recorded.',
									),
								user_agent: z
									.string()
									.nullable()
									.nullish()
									.describe(
										'The user agent of the client that made the request, or null if it was not recorded.',
									),
								client_version: z
									.string()
									.nullable()
									.nullish()
									.describe(
										'The Granola client version that made the request, or null if it was not recorded.',
									),
							})
							.loose()
							.nullish()
							.describe(
								'How the request that produced this event reached Granola',
							),
					})
					.loose(),
			)
			.nullish(),
		hasMore: z
			.boolean()
			.nullish()
			.describe(
				'Whether there are more audit events to fetch. A page can hold fewer than `page_size` events and still not be the last one, so page on this and `cursor` rather than on the number of events returned.',
			),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe('The cursor to continue from'),
	})
	.loose();

export const NotesSearchOutputSchema = z
	.object({
		notes: z
			.array(
				NoteSummarySchema.and(
					z
						.object({
							meeting_at: z
								.string()
								.nullish()
								.describe(
									"When the meeting started according to the calendar, or the note's creation time if it has no calendar event.",
								),
						})
						.loose(),
				),
			)
			.nullish(),
		hasMore: z
			.boolean()
			.nullish()
			.describe(
				'Whether there is another page. A page can hold fewer notes than page_size, or none, and still have more, so keep requesting with cursor until this is false.',
			),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe('The next-page cursor, or null when hasMore is false.'),
		completion_status: z
			.string()
			.nullish()
			.describe(
				'more_available: fetch the next page with cursor. exhausted: there are no more matches. incomplete: the search stopped after examining 10,000 notes without finishing; narrow it and search again.',
			),
	})
	.loose();

export const TranscriptsSearchOutputSchema = z
	.object({
		notes: z
			.array(
				NoteSummarySchema.and(
					z
						.object({
							meeting_at: z
								.string()
								.nullish()
								.describe(
									"When the meeting started according to the calendar, or the note's creation time if it has no calendar event.",
								),
							passages: z
								.array(
									z
										.object({
											text: z
												.string()
												.nullish()
												.describe(
													'An excerpt of up to 240 characters around a matching word. It can start or end mid-sentence and does not name the speaker.',
												),
											start_time: z
												.string()
												.nullable()
												.nullish()
												.describe(
													'Approximately when the excerpt was spoken, or null when unknown. Pass it to Get transcript as from_time to read the conversation from there.',
												),
											matched_keywords: z
												.array(z.string())
												.nullish()
												.describe(
													'Every keywords entry found in the section of the transcript the excerpt is cut from. The excerpt shows only part of that section, so it may not contain them all.',
												),
										})
										.loose(),
								)
								.nullish()
								.describe(
									"Up to two of the note's best-matching transcript excerpts.",
								),
						})
						.loose(),
				),
			)
			.nullish(),
		hasMore: z
			.boolean()
			.nullish()
			.describe(
				'Whether there is another page. A page can hold fewer notes than page_size, or none, and still have more, so keep requesting with cursor until this is false.',
			),
		cursor: z
			.string()
			.nullable()
			.nullish()
			.describe('The next-page cursor, or null when hasMore is false.'),
		completion_status: z
			.string()
			.nullish()
			.describe(
				'more_available: fetch the next page with cursor. exhausted: there are no more matches. incomplete: the search stopped after examining 10,000 notes without finishing; narrow it and search again.',
			),
	})
	.loose();
