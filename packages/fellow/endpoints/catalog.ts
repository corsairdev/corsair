// Generated with endpoints/operation-types.ts from Fellow's OpenAPI spec:
// one entry per operation in fellow-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fellowSchemaEntry } from './openapi-schema';
import { createFellowOperation as op } from './operations';

export const fellowEndpointsNested = {
	actionItems: {
		archive: op('actionItems.archive'),
		get: op('actionItems.get'),
		list: op('actionItems.list'),
		markComplete: op('actionItems.markComplete'),
	},
	me: {
		get: op('me.get'),
	},
	notes: {
		appendToAgenda: op('notes.appendToAgenda'),
		delete: op('notes.delete'),
		findAndReplaceInAgenda: op('notes.findAndReplaceInAgenda'),
		get: op('notes.get'),
		list: op('notes.list'),
		prependToAgenda: op('notes.prependToAgenda'),
		replaceAgenda: op('notes.replaceAgenda'),
	},
	recordings: {
		delete: op('recordings.delete'),
		get: op('recordings.get'),
		list: op('recordings.list'),
		upload: op('recordings.upload'),
	},
	uploads: {
		get: op('uploads.get'),
		list: op('uploads.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const fellowEndpointSchemas = {
	'actionItems.archive': fellowSchemaEntry('actionItems.archive'),
	'actionItems.get': fellowSchemaEntry('actionItems.get'),
	'actionItems.list': fellowSchemaEntry('actionItems.list'),
	'actionItems.markComplete': fellowSchemaEntry('actionItems.markComplete'),
	'me.get': fellowSchemaEntry('me.get'),
	'notes.appendToAgenda': fellowSchemaEntry('notes.appendToAgenda'),
	'notes.delete': fellowSchemaEntry('notes.delete'),
	'notes.findAndReplaceInAgenda': fellowSchemaEntry(
		'notes.findAndReplaceInAgenda',
	),
	'notes.get': fellowSchemaEntry('notes.get'),
	'notes.list': fellowSchemaEntry('notes.list'),
	'notes.prependToAgenda': fellowSchemaEntry('notes.prependToAgenda'),
	'notes.replaceAgenda': fellowSchemaEntry('notes.replaceAgenda'),
	'recordings.delete': fellowSchemaEntry('recordings.delete'),
	'recordings.get': fellowSchemaEntry('recordings.get'),
	'recordings.list': fellowSchemaEntry('recordings.list'),
	'recordings.upload': fellowSchemaEntry('recordings.upload'),
	'uploads.get': fellowSchemaEntry('uploads.get'),
	'uploads.list': fellowSchemaEntry('uploads.list'),
	'webhooks.create': fellowSchemaEntry('webhooks.create'),
	'webhooks.delete': fellowSchemaEntry('webhooks.delete'),
	'webhooks.get': fellowSchemaEntry('webhooks.get'),
	'webhooks.list': fellowSchemaEntry('webhooks.list'),
	'webhooks.update': fellowSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof fellowEndpointsNested>;

export const fellowEndpointMeta = {
	'actionItems.archive': {
		riskLevel: 'write',
		description:
			"Archives an action item by marking it won't do, and returns it. Archiving doesn't send `action_item.completed`.",
	},
	'actionItems.get': {
		riskLevel: 'read',
		description:
			"Returns one action item: its text, `status` (Incomplete, Done or Archived), due date, assignees, the note it belongs to, and whether Fellow's AI detected it.",
	},
	'actionItems.list': {
		riskLevel: 'read',
		description:
			"List action items with optional filters and pagination. Privileged access allows you to get action items for the account. Non-privileged access allows you to get action items for the authenticated user only. The `scope` filter controls which action items are returned: - (no scope - default): All action items the user has access to - assigned_to_me: Only action items assigned to the authenticated user - assigned_to_others: Only action items the user can edit, assigned to teammates The `created_at_start`, `created_at_end`, `updated_at_start` and `updated_at_end` filters take a YYYY-MM-DD date or an ISO datetime and are inclusive. A value without a time means midnight UTC, so pass a time on an end bound (`2024-01-05T23:59:59`) to cover the whole day. To page through a window of changes, combine `updated_at_start` with `order_by: updated_at_asc`. Whether `updated_at` moves depends on where the change was made. Edits in the note itself, including its text, completion, assignees and due date, all bump `updated_at`. An assignee or due date changed outside the note, such as from the action items list, is written to a separate record and leaves `updated_at` unchanged, so the `updated_at` filters do not pick that item up. Fellow's reference wraps the page (`{ action_items: { page_info, data } }`) while its guides show it bare (`{ page_info, data }`); the plugin accepts both and always returns the wrapped form, so the next page's token is `action_items.page_info.cursor`, passed back as `pagination.cursor`.",
	},
	'actionItems.markComplete': {
		riskLevel: 'write',
		description:
			'Marks an action item done (`completed: true`) or open again (`false`) and returns it. Completing one sends `action_item.completed` to webhooks.',
	},
	'me.get': {
		riskLevel: 'read',
		description:
			'Returns the user the API key belongs to (`id`, `email`, `full_name`) and their workspace (`id`, `name`, `subdomain`). Use it to check a key and its workspace.',
	},
	'notes.appendToAgenda': {
		riskLevel: 'destructive',
		description:
			"Adds Fellow Markdown to the end of a note's agenda, leaving the rest in place, and returns the agenda as it now stands. Needs approval: attendees see the change. An action item assigned in the Markdown reaches its assignees (Fellow sends `action_item.assigned`).",
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a note for good, with its recordings (Fellow: "Deleting a Note deletes all associated Recordings ... the objects can not be recovered"). Super Admin keys only (an Enterprise feature); a regular key is refused.',
	},
	'notes.findAndReplaceInAgenda': {
		riskLevel: 'destructive',
		description:
			"Replaces the one occurrence of `find` in a note's agenda with `content_fellow_markdown` (an empty string deletes the matched text). `find` must match exactly once: a missing or ambiguous match is a 422 and changes nothing. Needs approval: attendees see the change. An action item assigned in the Markdown reaches its assignees (Fellow sends `action_item.assigned`).",
	},
	'notes.get': {
		riskLevel: 'read',
		description:
			'Returns one meeting note with all its fields (Fellow: "When retrieving a single note by ID, all fields are always returned"): title, calendar event (`event_guid`, start and end), `recording_ids`, attendee emails, the organizer\'s email and the note content as Markdown (`content_markdown`, for display) and Fellow Markdown (`content_fellow_markdown`, the format the agenda operations write). The key reads only notes its owner can see in Fellow.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			"Lists meeting notes, newest first, 20 per page by default and 50 at most (`pagination.page_size`); pass the answer's `notes.page_info.cursor` as `pagination.cursor` for the next page, until it is null. Filter by `title`, `event_guid`, `channel_id`, `event_attendees` (emails) or created/updated dates; `include` adds attendees, organizer email and the note content. A regular key lists the notes its owner can see; a Super Admin key lists the whole workspace. Fellow's reference wraps the page (`{ notes: { page_info, data } }`) while its guides show it bare (`{ page_info, data }`); the plugin accepts both and always returns the wrapped form, so the next page's token is `notes.page_info.cursor`, passed back as `pagination.cursor`.",
	},
	'notes.prependToAgenda': {
		riskLevel: 'destructive',
		description:
			"Adds Fellow Markdown to the start of a note's agenda, leaving the rest in place, and returns the agenda as it now stands. Needs approval: attendees see the change. An action item assigned in the Markdown reaches its assignees (Fellow sends `action_item.assigned`).",
	},
	'notes.replaceAgenda': {
		riskLevel: 'destructive',
		description:
			'Replaces the whole agenda of a note with `content_fellow_markdown` (Fellow Markdown, the format of the `content_fellow_markdown` notes.get returns), renames the note with `title`, or both. Returns the agenda as it now stands. Needs approval: it overwrites the agenda every attendee sees. An action item assigned in the Markdown reaches its assignees (Fellow sends `action_item.assigned`), and a mention must name someone in the workspace by email.',
	},
	'recordings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a recording for good; its note stays. Super Admin keys only (an Enterprise feature); a regular key is refused.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description:
			'Returns one recording: its title, start and end, the calendar event and `note_id`, the transcript (speech segments with speaker and times) and the AI notes (recaps with their sections). Only recordings.list leaves the transcript and AI notes out unless asked.',
	},
	'recordings.list': {
		riskLevel: 'read',
		description:
			"Lists recordings, newest first, 20 per page by default and 50 at most; pass the answer's `recordings.page_info.cursor` as `pagination.cursor` for the next page. Filter by `title`, `event_guid`, `channel_id` or created/updated dates; `include` adds transcripts and AI notes. Fellow's reference wraps the page (`{ recordings: { page_info, data } }`) while its guides show it bare (`{ page_info, data }`); the plugin accepts both and always returns the wrapped form, so the next page's token is `recordings.page_info.cursor`, passed back as `pagination.cursor`.",
	},
	'recordings.upload': {
		riskLevel: 'destructive',
		description:
			"Imports a meeting recording from a URL Fellow can download (with `media_auth` for a URL behind a bearer token or basic auth). Answers 201 with the new `recording_id`; Fellow transcribes it in the background, so poll uploads.get until `status` is SUCCESS or FAILED. `channel_id` files it in a channel, `event_guid` attaches it to a calendar event. Needs approval: Fellow transcribes and summarizes the recording as a new meeting in the workspace, `channel_id` shares it with that channel's members, and `media_auth` hands Fellow a credential for the media URL.",
	},
	'uploads.get': {
		riskLevel: 'read',
		description:
			'Returns the import status of one recording sent with recordings.upload: `status` (PENDING, SUCCESS or FAILED), `failure_reason`, title and dates.',
	},
	'uploads.list': {
		riskLevel: 'read',
		description:
			"Lists recordings sent with recordings.upload and their import status, newest first, 20 per page by default and 50 at most; filter by `status`, `title`, `event_guid`, `channel_id` or dates. Fellow's reference wraps the page (`{ uploads: { page_info, data } }`) while its guides show it bare (`{ page_info, data }`); the plugin accepts both and always returns the wrapped form, so the next page's token is `uploads.page_info.cursor`, passed back as `pagination.cursor`.",
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Create a new webhook endpoint. Creates a webhook that will receive HTTP POST requests when subscribed events occur. The webhook will be associated with the authenticated user. Set `scope` to `workspace` to create an account-wide webhook instead, which receives every matching event in the account and is delivered once per event rather than once per attendee. Super Admin Access Required for that value: a key acting through `X-On-Behalf-Of` cannot create one, because impersonation drops privileged access. Needs approval: the webhook sends meeting notes, transcripts and attendee emails to `url` (with `scope: \"workspace\"`, a Super Admin key's option, every meeting in the workspace). Fellow first POSTs a `url_verification` challenge to `url`, which must answer it within 10 seconds. The answer's `secret` (`whsec_...`) is returned only here: store it as the account's webhook secret.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook endpoint by its ID. An account-wide webhook is deleted through this same endpoint, and needs a privileged key: without one its id reads as not found. A workspace webhook needs a Super Admin key; without one its id answers 404.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Returns one webhook: its `url`, `enabled_events`, `status` (active, inactive, or failed after five days of failed deliveries), `scope` and dates. The signing secret is returned only once, by webhooks.create.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Lists the key owner\'s webhooks (a Super Admin key: every webhook in the workspace), 20 per page by default and 50 at most (`page_size`); pass the answer\'s cursor as `cursor` for the next page. `filters` is a JSON object as text, for example `{"status":"active","created_at_start":"2025-01-01T00:00:00Z"}`.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing webhook endpoint. Allows partial updates - only provided fields will be modified. The webhook must belong to the authenticated user (or account for privileged access). An account-wide webhook is updated through this same endpoint, and needs a privileged key: without one its id reads as not found, the same answer as another user\'s webhook. `scope` cannot be changed after creation, and is ignored here: a webhook\'s scope decides which Svix application its endpoint lives in, so converting one means deleting and recreating it. Needs approval: a new `url` or events change where meeting notes and transcripts go. A new `url` gets the `url_verification` challenge again; `status: "active"` reactivates a failed webhook.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof fellowEndpointsNested>;
