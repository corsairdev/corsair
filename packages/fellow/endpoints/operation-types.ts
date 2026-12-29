// Generated from Fellow's OpenAPI spec (https://developers.fellow.ai/reference,
// fetched 2026-12-08); fellow-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. The generator is kept outside this repository:
// to change an operation, edit its entry in fellow-manifest.json (the runtime
// contract) and its types here to match; schema.test.ts checks both list the
// same operations, not their fields.

export type FellowJsonValue =
	| null
	| boolean
	| number
	| string
	| FellowJsonValue[]
	| { [key: string]: FellowJsonValue | undefined };

export const FELLOW_OPERATION_IDS = [
	'actionItems.archive',
	'actionItems.get',
	'actionItems.list',
	'actionItems.markComplete',
	'me.get',
	'notes.appendToAgenda',
	'notes.delete',
	'notes.findAndReplaceInAgenda',
	'notes.get',
	'notes.list',
	'notes.prependToAgenda',
	'notes.replaceAgenda',
	'recordings.delete',
	'recordings.get',
	'recordings.list',
	'recordings.upload',
	'uploads.get',
	'uploads.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type FellowOperationId = (typeof FELLOW_OPERATION_IDS)[number];

export type FellowActionItemFiltersInput = {
	/** Only return action items created at or after this date. Accepts YYYY-MM-DD or an ISO datetime, and is inclusive. A value without a time means midnight UTC, so an end bound of 2024-01-05 excludes everything later that day. */
	created_at_start?: string | null;
	/** Only return action items created at or before this date. Accepts YYYY-MM-DD or an ISO datetime, and is inclusive. A value without a time means midnight UTC, so an end bound of 2024-01-05 excludes everything later that day. */
	created_at_end?: string | null;
	/** Only return action items updated at or after this date. Accepts YYYY-MM-DD or an ISO datetime, and is inclusive. A value without a time means midnight UTC, so an end bound of 2024-01-05 excludes everything later that day. Whether updated_at moves depends on where the change was made. Edits in… */
	updated_at_start?: string | null;
	/** Only return action items updated at or before this date. Accepts YYYY-MM-DD or an ISO datetime, and is inclusive. A value without a time means midnight UTC, so an end bound of 2024-01-05 excludes everything later that day. Whether updated_at moves depends on where the change was made. Edits in… */
	updated_at_end?: string | null;
	completed?: boolean | null;
	archived?: boolean | null;
	ai_detected?: boolean | null;
	ai_suggestion_accepted_by_user?: boolean | null;
	scope?: 'assigned_to_me' | 'assigned_to_others' | 'all' | null;
};

export type FellowActionItemIncludableExpensiveFieldInput = Record<
	string,
	FellowJsonValue
>;

/** Supported ordering options for action items. */
export type FellowActionItemOrderByInput =
	| 'created_at_desc'
	| 'created_at_asc'
	| 'updated_at_desc'
	| 'updated_at_asc'
	| 'due_date';

export type FellowBasicAuthInput = {
	type?: 'basic_auth';
	username: string;
	password: string;
};

export type FellowBearerTokenAuthInput = {
	type?: 'bearer_token';
	token: string;
};

export type FellowNoteFiltersInput = {
	event_guid?: string | null;
	created_at_start?: string | null;
	created_at_end?: string | null;
	updated_at_start?: string | null;
	updated_at_end?: string | null;
	channel_id?: string | null;
	title?: string | null;
	event_attendees?: Array<string> | null;
};

export type FellowNoteIncludableExpensiveFieldInput = {
	event_attendees?: boolean;
	organizer_email?: boolean;
	content_markdown?: boolean;
	content_fellow_markdown?: boolean;
};

/** Parameters sent in a request to paginate a queryset. */
export type FellowPaginatedRequestParamsInput = {
	cursor?: string | null;
	page_size?: number;
};

export type FellowRecordingFiltersInput = {
	event_guid?: string | null;
	created_at_start?: string | null;
	created_at_end?: string | null;
	updated_at_start?: string | null;
	updated_at_end?: string | null;
	channel_id?: string | null;
	title?: string | null;
};

export type FellowRecordingIncludableExpensiveFieldInput = {
	transcript?: boolean;
	ai_notes?: boolean;
};

export type FellowTranscriptionLanguageInput =
	| 'en'
	| 'en_au'
	| 'en_uk'
	| 'en_us'
	| 'es'
	| 'fr'
	| 'de'
	| 'it'
	| 'pt'
	| 'nl'
	| 'hi'
	| 'ja'
	| 'zh'
	| 'fi'
	| 'ko'
	| 'pl'
	| 'ru'
	| 'tr'
	| 'uk'
	| 'vi'
	| 'af'
	| 'sq'
	| 'am'
	| 'ar'
	| 'hy'
	| 'as'
	| 'az'
	| 'ba'
	| 'eu'
	| 'be'
	| 'bn'
	| 'bs'
	| 'br'
	| 'bg'
	| 'my'
	| 'ca'
	| 'hr'
	| 'cs'
	| 'da'
	| 'et'
	| 'fo'
	| 'gl'
	| 'ka'
	| 'el'
	| 'gu'
	| 'ht'
	| 'ha'
	| 'haw'
	| 'he'
	| 'hu'
	| 'is'
	| 'id'
	| 'jw'
	| 'kn'
	| 'kk'
	| 'km'
	| 'lo'
	| 'la'
	| 'lv'
	| 'ln'
	| 'lt'
	| 'lb'
	| 'mk'
	| 'mg'
	| 'ms'
	| 'ml'
	| 'mt'
	| 'mi'
	| 'mr'
	| 'mn'
	| 'ne'
	| 'no'
	| 'nn'
	| 'oc'
	| 'pa'
	| 'ps'
	| 'fa'
	| 'ro'
	| 'sa'
	| 'sr'
	| 'sn'
	| 'sd'
	| 'si'
	| 'sk'
	| 'sl'
	| 'so'
	| 'su'
	| 'sw'
	| 'sv'
	| 'de_ch'
	| 'tl'
	| 'tg'
	| 'ta'
	| 'tt'
	| 'te'
	| 'th'
	| 'bo'
	| 'tk'
	| 'ur'
	| 'uz'
	| 'cy'
	| 'yi'
	| 'yo';

export type FellowUploadFiltersInput = {
	event_guid?: string | null;
	created_at_start?: string | null;
	created_at_end?: string | null;
	updated_at_start?: string | null;
	updated_at_end?: string | null;
	channel_id?: string | null;
	title?: string | null;
	status?: string | null;
};

/** API model for action items. Action items are stored as NoteBlock objects with type='todo'. */
export type FellowActionItem = {
	id?: string | null;
	text?: string | null;
	status?: FellowActionItemStatus | null;
	created_at?: string | null;
	updated_at?: string | null;
	due_date?: string | null;
	note_id?: string | null;
	assignees?: Array<FellowActionItemAssignee> | null;
	completion_type?: string | null;
	ai_detected?: boolean | null;
	recording_offset?: number | null;
	ai_suggestion_accepted_by_user?: boolean | null;
};

/** Represents an assignee of an action item. */
export type FellowActionItemAssignee = {
	id?: string | null;
	full_name?: string | null;
	email?: string | null;
};

/** Response containing a single action item. */
export type FellowActionItemResponse = {
	action_item?: FellowActionItem | null;
};

export type FellowActionItemStatus = string;

/** Response containing a paginated list of action items. */
export type FellowActionItemsListResponse = {
	action_items?: FellowPaginatedResponseActionItem | null;
};

export type FellowAttendee = {
	email?: string | null;
};

/** Response for the /me endpoint. */
export type FellowAuthenticatedUserResponse = {
	user?: FellowUserInfo | null;
	workspace?: FellowWorkspaceInfo | null;
};

/** Simple message response for operations like delete. */
export type FellowMessageResponse = {
	message?: string | null;
};

export type FellowNote = {
	id?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	title?: string | null;
	event_guid?: string | null;
	event_start?: string | null;
	event_end?: string | null;
	event_is_all_day?: boolean | null;
	recording_ids?: Array<string> | null;
	event_attendees?: Array<FellowAttendee> | null;
	/** Email of the meeting organizer, as read from the calendar event linked to this note. Null when the note has no meeting, when the matching calendar event cannot be found, or when the event has no known organizer. The organizer is read from one attendee's copy of the event, chosen automatically,… */
	organizer_email?: string | null;
	/** A simplified, read-only markdown rendering of the note content, for display and export. Lossy, and not valid input for the agenda write endpoint; to edit content, use content_fellow_markdown instead. */
	content_markdown?: string | null;
	/** The note content as Fellow Markdown, the editable round-trip format: what you read here is what you can write back via POST /note/{note_id}/agenda. Null when the note exceeds the serialization limits. */
	content_fellow_markdown?: string | null;
};

/** A note's agenda content in Fellow Markdown. Fellow Markdown is the editable format: what you read can be modified and written back as-is. It is not the same format as the note object's read-only `content_markdown` field. */
export type FellowNoteAgenda = {
	note_id?: string | null;
	title?: string | null;
	content_fellow_markdown?: string | null;
};

/** Response containing a note's agenda as Fellow Markdown. */
export type FellowNoteAgendaResponse = {
	agenda?: FellowNoteAgenda | null;
};

/** Response containing a single note. */
export type FellowNoteResponse = {
	note?: FellowNote | null;
};

/** Response containing a paginated list of notes. */
export type FellowNotesListResponse = {
	notes?: FellowPaginatedResponseNote | null;
};

/** Information about a page returned in a paginated response. */
export type FellowPageInfo = {
	cursor?: string | null;
	page_size?: number | null;
};

export type FellowPaginatedResponseActionItem = {
	page_info?: FellowPageInfo | null;
	data?: Array<FellowActionItem> | null;
};

export type FellowPaginatedResponseNote = {
	page_info?: FellowPageInfo | null;
	data?: Array<FellowNote> | null;
};

export type FellowPaginatedResponseRecordingUpload = {
	page_info?: FellowPageInfo | null;
	data?: Array<FellowRecordingUpload> | null;
};

export type FellowPaginatedResponseRecording = {
	page_info?: FellowPageInfo | null;
	data?: Array<FellowRecording> | null;
};

export type FellowPaginatedResponseWebhook = {
	page_info?: FellowPageInfo | null;
	data?: Array<FellowWebhook> | null;
};

export type FellowRecap = {
	id?: string | null;
	is_active?: boolean | null;
	title?: string | null;
	template_creator?: string | null;
	sections?: Array<FellowRecapTemplateSection> | null;
};

export type FellowRecapActionItem = {
	timestamp?: number | null;
	text?: string | null;
	id?: string | null;
	assignees?: Array<FellowActionItemAssignee> | null;
	completion_type?: string | null;
	due_date?: string | null;
	accepted?: boolean | null;
	status?: FellowActionItemStatus | null;
};

export type FellowRecapBulletPoint = {
	timestamp?: number | null;
	text?: string | null;
};

export type FellowRecapDecision = {
	timestamp?: number | null;
	text?: string | null;
};

export type FellowRecapKeyMoment = {
	timestamp?: number | null;
	text?: string | null;
};

export type FellowRecapTemplateSection = {
	title?: string | null;
	type?: FellowRecapTemplateSectionType | null;
	content?:
		| (
				| Array<FellowRecapKeyMoment>
				| Array<FellowRecapTopic>
				| Array<FellowRecapActionItem>
				| Array<FellowRecapDecision>
				| string
		  )
		| null;
};

export type FellowRecapTemplateSectionType = string;

export type FellowRecapTopic = {
	title?: string | null;
	bullet_points?: Array<FellowRecapBulletPoint> | null;
};

export type FellowRecording = {
	id?: string | null;
	title?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	started_at?: string | null;
	ended_at?: string | null;
	event_call_url?: string | null;
	event_guid?: string | null;
	note_id?: string | null;
	user_has_calendar_event?: boolean | null;
	transcript?: FellowTranscript | null;
	ai_notes?: Array<FellowRecap> | null;
};

/** Response containing a single recording. */
export type FellowRecordingResponse = {
	recording?: FellowRecording | null;
};

/** The upload_api response: a recording's API-import identity and status, nothing else. Deliberately omits the full Recording payload (transcript, recaps, media URL, calendar metadata) — this surface only reports what an API-upload client needs to poll an import to completion. The recording's id is… */
export type FellowRecordingUpload = {
	recording_id?: string | null;
	title?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	status?: FellowStatus | null;
	failure_reason?: string | null;
};

/** Response containing a single API-uploaded recording with its import status. */
export type FellowRecordingUploadResponse = {
	upload?: FellowRecordingUpload | null;
};

/** Response for POST /recordings/upload — the 201 confirming a recording was queued for import. */
export type FellowRecordingUploadSubmitResponse = {
	recording_id?: string | null;
};

/** Response containing a paginated list of API-uploaded recordings with import status. */
export type FellowRecordingUploadsListResponse = {
	uploads?: FellowPaginatedResponseRecordingUpload | null;
};

/** Response containing a paginated list of recordings. */
export type FellowRecordingsListResponse = {
	recordings?: FellowPaginatedResponseRecording | null;
};

export type FellowStatus = string;

export type FellowTranscript = {
	speech_segments?: Array<FellowTranscriptSegment> | null;
	language_code?: string | null;
};

export type FellowTranscriptSegment = {
	start?: number | null;
	end?: number | null;
	speaker?: string | null;
	text?: string | null;
};

/** User information in API responses. */
export type FellowUserInfo = {
	id?: string | null;
	email?: string | null;
	full_name?: string | null;
};

/** API model for webhook representation in the developer API. */
export type FellowWebhook = {
	id?: string | null;
	url?: string | null;
	description?: string | null;
	status?: string | null;
	scope?: string | null;
	enabled_events?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** Response for webhook creation, includes the secret (only returned once). */
export type FellowWebhookCreateResponse = {
	webhook?: FellowWebhookWithSecret | null;
};

/** Response for webhook deletion. */
export type FellowWebhookDeleteResponse = {
	webhook_id?: string | null;
	deleted?: boolean | null;
};

/** Response containing a single webhook. */
export type FellowWebhookResponse = {
	webhook?: FellowWebhook | null;
};

/** Webhook response that includes the secret, only returned on creation. */
export type FellowWebhookWithSecret = {
	id?: string | null;
	url?: string | null;
	description?: string | null;
	status?: string | null;
	scope?: string | null;
	enabled_events?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
	secret?: string | null;
};

/** Response containing a paginated list of webhooks. */
export type FellowWebhooksListResponse = {
	webhooks?: FellowPaginatedResponseWebhook | null;
};

/** Workspace information in API responses. */
export type FellowWorkspaceInfo = {
	id?: string | null;
	name?: string | null;
	subdomain?: string | null;
};

export type FellowOperationInputs = {
	'actionItems.archive': {
		action_item_id: string;
	};
	'actionItems.get': {
		action_item_id: string;
	};
	'actionItems.list': {
		pagination?: FellowPaginatedRequestParamsInput | null;
		include?: FellowActionItemIncludableExpensiveFieldInput | null;
		/** Sort order for action items. Valid values: 'created_at_desc' (default, newest first), 'created_at_asc' (oldest first), 'updated_at_desc' (most recently updated first), 'updated_at_asc' (least recently updated first), 'due_date' (soonest due date first, items without due dates appear last) */
		order_by?: FellowActionItemOrderByInput | null;
		filters?: FellowActionItemFiltersInput | null;
	};
	'actionItems.markComplete': {
		action_item_id: string;
		completed: boolean;
	};
	'me.get': Record<string, never>;
	'notes.appendToAgenda': {
		note_id: string;
		/** Fellow Markdown to add at the end of the agenda, in the same format the note object's content_fellow_markdown field returns. */
		content_fellow_markdown: string;
	};
	'notes.delete': {
		note_id: string;
	};
	'notes.findAndReplaceInAgenda': {
		note_id: string;
		/** Existing agenda text to replace. Must appear exactly once, or the request is rejected. */
		find: string;
		/** Fellow Markdown to substitute for the matched text, in the same format the note object's content_fellow_markdown field returns. An empty string deletes the matched text. */
		content_fellow_markdown: string;
	};
	'notes.get': {
		note_id: string;
	};
	'notes.list': {
		pagination?: FellowPaginatedRequestParamsInput | null;
		include?: FellowNoteIncludableExpensiveFieldInput | null;
		filters?: FellowNoteFiltersInput | null;
	};
	'notes.prependToAgenda': {
		note_id: string;
		/** Fellow Markdown to add at the start of the agenda, in the same format the note object's content_fellow_markdown field returns. */
		content_fellow_markdown: string;
	};
	'notes.replaceAgenda': {
		note_id: string;
		/** The full agenda body in Fellow Markdown, the same format the note object's content_fellow_markdown field returns. When provided, replaces the existing agenda content. */
		content_fellow_markdown?: string | null;
		/** New title for the note. When provided, renames the note. */
		title?: string | null;
	};
	'recordings.delete': {
		recording_id: string;
	};
	'recordings.get': {
		recording_id: string;
	};
	'recordings.list': {
		pagination?: FellowPaginatedRequestParamsInput | null;
		include?: FellowRecordingIncludableExpensiveFieldInput | null;
		filters?: FellowRecordingFiltersInput | null;
	};
	'recordings.upload': {
		url: string;
		title: string;
		language_code?: FellowTranscriptionLanguageInput | null;
		media_auth?: (FellowBearerTokenAuthInput | FellowBasicAuthInput) | null;
		channel_id?: string | null;
		event_guid?: string | null;
	};
	'uploads.get': {
		recording_id: string;
	};
	'uploads.list': {
		pagination?: FellowPaginatedRequestParamsInput | null;
		filters?: FellowUploadFiltersInput | null;
	};
	'webhooks.create': {
		/** The URL endpoint that will receive webhook POST requests */
		url: string;
		/** List of event types to subscribe to. Valid values: 'ai_note.shared_to_channel', 'ai_note.generated', 'action_item.assigned', 'action_item.completed'. */
		enabled_events: Array<
			| 'ai_note.shared_to_channel'
			| 'ai_note.generated'
			| 'action_item.assigned'
			| 'action_item.completed'
		>;
		/** Optional description for this webhook endpoint */
		description?: string;
		/** Webhook status. Valid values: 'active', 'inactive' */
		status?: 'active' | 'inactive';
		/** Who the webhook belongs to. 'user' is the authenticated user, the default and the existing behaviour. 'workspace' is the whole account: it receives every matching event with no per-user filter, and each event is delivered once rather than once per attendee. Creating one requires a privileged API… */
		scope?: 'user' | 'workspace';
	};
	'webhooks.delete': {
		webhook_id: string;
	};
	'webhooks.get': {
		webhook_id: string;
	};
	'webhooks.list': {
		/** Results per page (20 by default, 50 at most). */
		page_size?: number | null;
		/** The cursor from the previous page. */
		cursor?: string | null;
		/** A JSON object as text with any of `status` (`active`, `inactive`, `failed`), `created_at_start`, `created_at_end`, `updated_at_start`, `updated_at_end` (ISO 8601). */
		filters?: string | null;
	};
	'webhooks.update': {
		webhook_id: string;
		/** The URL endpoint that will receive webhook POST requests */
		url?: string | null;
		/** List of event types to subscribe to. Valid values: 'ai_note.shared_to_channel', 'ai_note.generated', 'action_item.assigned', 'action_item.completed'. */
		enabled_events?: Array<
			| 'ai_note.shared_to_channel'
			| 'ai_note.generated'
			| 'action_item.assigned'
			| 'action_item.completed'
		> | null;
		/** Optional description for this webhook endpoint */
		description?: string | null;
		/** Webhook status. Valid values: 'active', 'inactive' */
		status?: 'active' | 'inactive' | null;
	};
};

export type FellowOperationOutputs = {
	'actionItems.archive': FellowActionItemResponse;
	'actionItems.get': FellowActionItemResponse;
	'actionItems.list': FellowActionItemsListResponse;
	'actionItems.markComplete': FellowActionItemResponse;
	'me.get': FellowAuthenticatedUserResponse;
	'notes.appendToAgenda': FellowNoteAgendaResponse;
	'notes.delete': FellowMessageResponse;
	'notes.findAndReplaceInAgenda': FellowNoteAgendaResponse;
	'notes.get': FellowNoteResponse;
	'notes.list': FellowNotesListResponse;
	'notes.prependToAgenda': FellowNoteAgendaResponse;
	'notes.replaceAgenda': FellowNoteAgendaResponse;
	'recordings.delete': FellowMessageResponse;
	'recordings.get': FellowRecordingResponse;
	'recordings.list': FellowRecordingsListResponse;
	'recordings.upload': FellowRecordingUploadSubmitResponse;
	'uploads.get': FellowRecordingUploadResponse;
	'uploads.list': FellowRecordingUploadsListResponse;
	'webhooks.create': FellowWebhookCreateResponse;
	'webhooks.delete': FellowWebhookDeleteResponse;
	'webhooks.get': FellowWebhookResponse;
	'webhooks.list': FellowWebhooksListResponse;
	'webhooks.update': FellowWebhookResponse;
};
