import { z } from 'zod';

// Generated from the ops table in corsair-brain kits/plugin-gen/v1/configs/slite.py: one input schema per operation.

export const AskQuestionInput = z.object({
	question: z.string().describe('Question to ask on your notes'),
	parentNoteId: z
		.string()
		.optional()
		.describe('Optional filter to only return notes under this parent note id'),
	assistantId: z
		.string()
		.optional()
		.describe('Optional filter to use a specific assistant for super only'),
	wait: z
		.boolean()
		.optional()
		.describe(
			"Wait for the full answer even when it takes long, instead of receiving a 202 `processing` response to poll via GET /threads/{threadId}. Your HTTP client's own timeout must allow several minutes.",
		),
});

export const AskIndexContentInput = z.object({
	rootId: z
		.string()
		.describe(
			'Root id of the object to gather sources from. This should be created from the UI as a new custom data source.',
		),
	id: z
		.string()
		.describe('Unique id of the object to index scoped to the rootId'),
	title: z.string().describe('Title of the object to index'),
	content: z.string().describe('Content of the object to index'),
	type: z
		.enum(['markdown', 'html'])
		.describe('Type of the object to index. Can be "markdown" or "html"'),
	updatedAt: z
		.string()
		.describe(
			'Last update date of the object to index. Used to determine the freshness of the object.',
		),
	url: z
		.string()
		.describe(
			'Url of the object to index. Used to redirect to the proper page.',
		),
});

export const AskDeleteContentInput = z.object({
	rootId: z
		.string()
		.describe(
			'Root id of the object to gather sources from. This should be created from the UI as a new custom data source.',
		),
	id: z
		.string()
		.describe('Unique id of the object to index scoped to the rootId'),
});

export const AskListContentInput = z.object({
	rootId: z
		.string()
		.describe(
			'Root id of the object to gather sources from. This should be created from the UI as a new custom data source.',
		),
	page: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Used to perform pagination on search'),
	hitsPerPage: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Specify how many notes to return per page'),
});

export const AskGetThreadInput = z.object({
	threadId: z
		.string()
		.describe(
			'The thread id — from a `processing` response, or any thread of yours.',
		),
});

export const ChangeRequestsCreateInput = z.object({
	command: z
		.string()
		.describe(
			'What to change, in plain words — or the exact content to write, in markdown or sliteml, which the agent reproduces verbatim.',
		),
	editableNoteIds: z
		.array(z.string())
		.describe(
			'The docs the request may change or add sub-docs under. You must be able to edit each of them.',
		),
	sourceRoots: z
		.array(
			z.object({
				kind: z.enum(['note', 'root', 'sourceType']),
				value: z.string(),
			}),
		)
		.optional()
		.describe(
			'Where the agent may search. Without roots it does not search at all and works from the command and the editable docs only.',
		),
	audienceUserIds: z
		.array(z.string())
		.optional()
		.describe(
			'Who reviews the request besides you. Each of them must be able to read every editable doc and every doc root.',
		),
	assigneeUserId: z
		.string()
		.optional()
		.describe(
			'Who the request is assigned to: you or a member of the audience who can edit every editable doc. Defaults to you; required when your account cannot review change requests, such as a service account.',
		),
	title: z
		.string()
		.optional()
		.describe("The request's title until the agent names it."),
});

export const ChangeRequestsGetInput = z.object({
	changeRequestId: z
		.string()
		.describe('The change request id, as `id` in the response that opened it.'),
});

export const KnowledgeManagementNotesInput = z.object({
	reviewStateList: z
		.array(
			z.enum([
				'Verified',
				'Outdated',
				'VerificationRequested',
				'VerificationExpired',
			]),
		)
		.optional()
		.describe('Optional filter to only return notes in special review states.'),
	ownerIdList: z
		.array(z.string())
		.optional()
		.describe('Optional: user or group ids to filter notes by owner'),
	channelIdList: z
		.array(z.string())
		.optional()
		.describe('Optional: channel ids to filter notes by channel'),
	sinceDaysAgo: z
		.number()
		.optional()
		.describe('Optional: number of trailing days to consider'),
	first: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Maximum number of notes to return. Defaults to 20.'),
	cursor: z
		.string()
		.optional()
		.describe('Cursor to use to continue fetching notes'),
});

export const KnowledgeManagementPublicNotesInput = z.object({
	reviewStateList: z
		.array(
			z.enum([
				'Verified',
				'Outdated',
				'VerificationRequested',
				'VerificationExpired',
			]),
		)
		.optional()
		.describe('Optional filter to only return notes in special review states.'),
	ownerIdList: z
		.array(z.string())
		.optional()
		.describe('Optional: user or group ids to filter notes by owner'),
	channelIdList: z
		.array(z.string())
		.optional()
		.describe('Optional: channel ids to filter notes by channel'),
	sinceDaysAgo: z
		.number()
		.optional()
		.describe('Optional: number of trailing days to consider'),
	first: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Maximum number of notes to return. Defaults to 20.'),
	cursor: z
		.string()
		.optional()
		.describe('Cursor to use to continue fetching notes'),
});

export const KnowledgeManagementInactiveNotesInput = z.object({
	ownerIdList: z
		.array(z.string())
		.optional()
		.describe('Optional: user or group ids to filter notes by owner'),
	channelIdList: z
		.array(z.string())
		.optional()
		.describe('Optional: channel ids to filter notes by channel'),
	first: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Maximum number of notes to return. Defaults to 20.'),
	cursor: z
		.string()
		.optional()
		.describe('Cursor to use to continue fetching notes'),
});

export const KnowledgeManagementEmptyNotesInput = z.object({
	ownerIdList: z
		.array(z.string())
		.optional()
		.describe('Optional: user or group ids to filter notes by owner'),
	channelIdList: z
		.array(z.string())
		.optional()
		.describe('Optional: channel ids to filter notes by channel'),
	first: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Maximum number of notes to return. Defaults to 20.'),
	cursor: z
		.string()
		.optional()
		.describe('Cursor to use to continue fetching notes'),
});

export const AccountMeInput = z.object({});

export const NotesListInput = z.object({
	ownerId: z
		.string()
		.optional()
		.describe('Optional: User id to filter notes by owner'),
	parentNoteId: z
		.string()
		.optional()
		.describe(
			'Optional: filter to only return notes under this parent note id',
		),
	orderBy: z
		.enum([
			'lastEditedAt_DESC',
			'lastEditedAt_ASC',
			'listPosition_DESC',
			'listPosition_ASC',
		])
		.optional()
		.describe('Optional: To change the order of the returned notes'),
	cursor: z
		.string()
		.optional()
		.describe('Cursor to use to continue fetching notes'),
});

export const NotesCreateInput = z.object({
	title: z.string().describe('Title of the note to create'),
	parentNoteId: z
		.string()
		.optional()
		.describe(
			'Below which other note to create this note. If not specified, the note would be created in your personal channel',
		),
	templateId: z
		.string()
		.optional()
		.describe('If you want to apply a template to the created note'),
	markdown: z
		.string()
		.optional()
		.describe('Either provide Markdown content to fill the note'),
	html: z.string().optional().describe('Or you can provide HTML content'),
	attributes: z
		.array(z.string().nullable())
		.optional()
		.describe(
			'Attributes for the parent collection, one per column in column order; null leaves a column unchanged and an empty string clears it. A value its column can\'t read, like "forty-two" for a number, an ambiguous "3/4/2026" for a date (pass YYYY-MM-DD) or "2,000" for a number (pass 2000 or 2.5), fails ...',
		),
	sliteml: z
		.string()
		.optional()
		.describe(
			"Or provide sliteml content — Slite's rich-text format, the only format that preserves every block type losslessly. Accepts both the compact serialization and the full-tag XML returned by `GET /notes/{noteId}?format=sliteml`.",
		),
	listPosition: z
		.union([z.number(), z.enum(['top', 'bottom'])])
		.optional()
		.describe(
			"Where to place the note among its siblings in the sidebar: 'top', 'bottom', or an explicit positive position number. If omitted, the position is seeded from the creation date, which puts new docs at the top unless a sibling was manually moved above.",
		),
});

export const NotesGetInput = z.object({
	noteId: z.string().describe('Note id to return'),
	format: z
		.enum(['md', 'html', 'sliteml'])
		.optional()
		.describe('Format of the content to return (Markdown, Html, or SliteML)'),
	css: z
		.enum(['inline', 'none'])
		.optional()
		.describe(
			'For `html` format only: whether to inline the Slite stylesheet (`inline`, default) or omit it so you supply your own CSS (`none`, much smaller payload). Ignored for other formats.',
		),
	compact: z
		.boolean()
		.optional()
		.describe(
			'For `sliteml` format only: when `true`, returns the compact serialization (standard markdown for common blocks, XML only for rich Slite blocks) instead of the verbose full-tag XML. Smaller payload, recommended for new integrations, and accepted as-is by the write endpoints. Ignored for other form...',
		),
});

export const NotesDeleteInput = z.object({
	noteId: z.string().describe('Note id to delete'),
});

export const NotesUpdateInput = z.object({
	noteId: z.string().describe('Note id to update'),
	title: z.string().optional().describe('Title of the note to update'),
	markdown: z
		.string()
		.optional()
		.describe('New markdown content to fill the note'),
	html: z.string().optional().describe('New html content to fill the note'),
	attributes: z
		.array(z.string().nullable())
		.optional()
		.describe(
			'Attributes for the parent collection, one per column in column order; null leaves a column unchanged and an empty string clears it. A value its column can\'t read, like "forty-two" for a number, an ambiguous "3/4/2026" for a date (pass YYYY-MM-DD) or "2,000" for a number (pass 2000 or 2.5), fails ...',
		),
	sliteml: z
		.string()
		.optional()
		.describe(
			"New sliteml content to fill the note — Slite's rich-text format, the only format that preserves every block type losslessly. Accepts both the compact serialization and the full-tag XML returned by `GET /notes/{noteId}?format=sliteml`.",
		),
	listPosition: z
		.union([z.number(), z.enum(['top', 'bottom'])])
		.optional()
		.describe(
			"New position of the note among its siblings in the sidebar: 'top', 'bottom', or an explicit positive position number (higher values come first — use the midpoint of two siblings' listPosition values to insert between them).",
		),
	addTagIds: z
		.array(z.string())
		.optional()
		.describe(
			"Ids of the workspace's tags to add to the note, from `GET /tags`. An id that is not one of the workspace's tags refuses the whole update with a 422 (`tags/unknown-tags`).",
		),
	removeTagIds: z
		.array(z.string())
		.optional()
		.describe(
			"Ids of the workspace's tags to remove from the note, refused like `addTagIds`. Slite does not add a tag back to a note it was removed from.",
		),
	addSystemTags: z
		.array(z.string())
		.optional()
		.describe(
			"Slite's own tags to set on the note: `draft` for a work in progress, `canonical` for a note meant to stay true, like a process or a policy. Refused with a 403 (`tags/ai-disabled`) while the workspace has AI turned off.",
		),
	removeSystemTags: z
		.array(z.string())
		.optional()
		.describe(
			"Slite's own tags to remove from the note, such as `draft`, refused like `addSystemTags`. Slite does not set them back on the note.",
		),
});

export const NotesChildrenInput = z.object({
	noteId: z.string().describe('Note id to fetch its children'),
	cursor: z
		.string()
		.optional()
		.describe(
			"Cursor to use to continue fetching the note children It's only used if current note has more than 50 children",
		),
	orderBy: z
		.enum(['title', 'listPosition', 'lastEditedAt'])
		.optional()
		.describe('Optional: field to order the children by. Defaults to `title`.'),
	orderDirection: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			'Optional: sort direction (`asc` or `desc`). Defaults to `asc`. Use `orderBy=listPosition&orderDirection=desc` to match the sidebar order.',
		),
	includeDescendants: z
		.boolean()
		.optional()
		.describe(
			"Optional: when true, returns the whole subtree (flattened) instead of only direct children. Rebuild the hierarchy with each note's `parentNoteId`. Defaults to false.",
		),
});

export const NotesVerifyInput = z.object({
	noteId: z.string().describe('Note id to update'),
	until: z
		.string()
		.nullable()
		.describe(
			'Expiration of the verification status (set null for no expiration)',
		),
});

export const NotesFlagOutdatedInput = z.object({
	noteId: z.string().describe('Note id to update'),
	reason: z.string().describe('Outdated reason'),
});

export const NotesArchiveInput = z.object({
	noteId: z.string().describe('Note id to update'),
	archived: z
		.boolean()
		.describe('Set to true to archive the note, false to unarchive it'),
});

export const NotesOwnerInput = z.object({
	noteId: z.string().describe('Note id to update'),
	userId: z
		.string()
		.optional()
		.describe('User id to set as the owner of the note'),
	groupId: z
		.string()
		.optional()
		.describe('Group id to set as the owner of the note'),
});

export const NotesTileInput = z.object({
	noteId: z.string().describe('Note id containing the tile id'),
	tileId: z.string().describe('Tile id to update'),
	title: z.string().nullable().optional().describe('Title of the tile'),
	iconURL: z
		.string()
		.nullable()
		.optional()
		.describe('Icon URL to show in the tile'),
	status: z
		.object({
			colorHex: z.string().nullable().optional(),
			label: z.string().describe('Content of the status'),
		})
		.nullable()
		.optional()
		.describe('If needed a tile status can be specified with its color'),
	url: z
		.string()
		.nullable()
		.optional()
		.describe('The tile can be linked to an external URL'),
	content: z
		.string()
		.nullable()
		.optional()
		.describe('The content of the tile. Can be in markdown.'),
});

export const NotesSearchInput = z.object({
	query: z
		.string()
		.optional()
		.describe('Query used to perform the note search, default to empty string'),
	parentNoteId: z
		.string()
		.optional()
		.describe('Optional filter to only return notes under this parent note id'),
	depth: z
		.number()
		.optional()
		.describe(
			'Optional filter to only return notes with a depth (number of parents) equal to a specified value',
		),
	reviewState: z
		.enum([
			'Verified',
			'Outdated',
			'VerificationRequested',
			'VerificationExpired',
		])
		.optional()
		.describe(
			'Optional filter to return notes in a special review state Can be Verified, Outdated, VerificationRequested or VerificationExpired',
		),
	page: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Used to perform pagination on search'),
	hitsPerPage: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Specify how many notes to return per page'),
	highlightPreTag: z
		.string()
		.optional()
		.describe('Inject a tag before the matching query'),
	highlightPostTag: z
		.string()
		.optional()
		.describe('Inject a tag after the matching query'),
	lastEditedAfter: z
		.string()
		.optional()
		.describe(
			'Optional filter to only return notes edited after a specific date, as ISO 8601',
		),
	lastUpdatedAfter: z
		.string()
		.optional()
		.describe(
			'Optional filter to only return notes where metadata has changed after a specific date, as ISO 8601',
		),
	includeArchived: z
		.boolean()
		.optional()
		.describe(
			'Optional filter to also include archived notes in the search results (default to false)',
		),
	tagIdList: z
		.array(z.string())
		.optional()
		.describe(
			'Optional filter to only return notes carrying one of these workspace tags, by id from `GET /tags`. Refused with a 403 (`tags/not-enabled`) while the workspace has tags turned off.',
		),
	systemTagList: z
		.array(z.string())
		.optional()
		.describe(
			"Optional filter to only return notes carrying one of these Slite's own tags, such as `canonical` or `draft`. Refused with a 403 while the workspace has tags turned off (`tags/not-enabled`) or AI turned off (`tags/ai-disabled`).",
		),
});

export const TagsListInput = z.object({});

export const TagsCreateInput = z.object({
	name: z
		.string()
		.describe(
			'Name of the tag, which no other tag of the workspace has, whatever its case',
		),
	color: z.string().describe('Color the app shows the tag in'),
	description: z
		.string()
		.optional()
		.describe(
			'What belongs under the tag. Slite reads it to set the tag on docs itself.',
		),
});

export const TagsUpdateInput = z.object({
	tagId: z.string().describe('Tag id to update'),
	name: z.string().optional().describe('New name of the tag'),
	description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'New description of the tag, null to remove it. Slite reads it to set the tag on docs itself.',
		),
	color: z.string().optional().describe('New color of the tag'),
	isAutomatic: z
		.boolean()
		.optional()
		.describe(
			'False to keep Slite from setting the tag itself: the docs it gave the tag lose it, unless someone set it on them too',
		),
});

export const TagsDeleteInput = z.object({
	tagId: z.string().describe('Tag id to delete'),
});

export const TagsMergeInput = z.object({
	tagIds: z
		.array(z.string())
		.describe(
			'Ids of the tags to merge, deleted once their docs carry `intoTagId`',
		),
	intoTagId: z.string().describe('Id of the tag to merge them into'),
});

export const UsersGetInput = z.object({
	userId: z.string().describe('User ID to retrieve'),
});

export const UsersSearchInput = z.object({
	query: z
		.string()
		.describe('Search query to match against email, display name'),
	includeArchived: z
		.boolean()
		.optional()
		.describe('Include archived users in the search results'),
	cursor: z
		.string()
		.optional()
		.describe('Cursor to use to continue fetching users'),
});

export const GroupsGetInput = z.object({
	groupId: z.string().describe('Group ID to retrieve'),
});

export const GroupsSearchInput = z.object({
	query: z.string().describe('Search query to match against name'),
	cursor: z
		.string()
		.optional()
		.describe('Cursor to use to continue fetching groups'),
});
