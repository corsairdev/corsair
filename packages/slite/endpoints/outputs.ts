import { z } from 'zod';

/**
 * Response shapes of the Slite API, generated from https://api.slite.com/openapi.json
 * (kits/plugin-gen/v1/configs/slite.py). Lenient: every field optional and
 * nullable, enums read as strings, unknown fields kept.
 */

export const SourceSchema = z
	.object({
		explanation: z
			.string()
			.nullish()
			.describe('For super, gives explanation about the source'),
		updatedAt: z
			.string()
			.nullish()
			.describe('Date of the last update of the note'),
		url: z.string().nullish().describe('Url of the note'),
		title: z.string().nullish().describe('Title of the note'),
		id: z.string().nullish().describe('Id of the note'),
	})
	.loose();

export const AnswerAndSourcesSchema = z
	.object({
		sources: z
			.array(SourceSchema)
			.nullish()
			.describe('Array of sources that were used to answer the question'),
		answer: z.string().nullish().describe('Answer to the question'),
	})
	.loose();

export const RenderedAnswerSourceSchema = z
	.object({
		id: z
			.string()
			.nullish()
			.describe(
				"Citation id referenced by the answer's inline links (e.g. `5L1T3-1`).",
			),
		title: z.string().nullish().describe('Title of the source document.'),
		url: z.string().nullish().describe('Url of the source document.'),
		updatedAt: z
			.string()
			.nullish()
			.describe("Date of the source's last update."),
		explanation: z
			.string()
			.nullish()
			.describe('Explanation of how the source supports the answer.'),
	})
	.loose();

export const AskThreadRoundSchema = z
	.object({
		question: z.string().nullish(),
		answer: z.string().nullish(),
		sources: z.array(RenderedAnswerSourceSchema).nullish(),
	})
	.loose();

export const AskThreadStatusSchema = z.string();

export const AskThreadPresentationSchema = z
	.object({
		threadId: z.string().nullish(),
		status: AskThreadStatusSchema.nullish(),
		title: z.string().nullish(),
		rounds: z
			.array(AskThreadRoundSchema)
			.nullish()
			.describe('Question / answer pairs, oldest first.'),
		retryAfterSeconds: z
			.number()
			.nullish()
			.describe(
				'Set while `processing` — suggested seconds before polling again.',
			),
		message: z
			.string()
			.nullish()
			.describe('Human-readable hint about the current state.'),
		triageUrl: z
			.string()
			.nullish()
			.describe('needs-approval: where a human reviews the drafted changes.'),
		pendingApprovalCount: z.number().nullish(),
	})
	.loose();

export const AskThreadProcessingSchema = z
	.object({
		message: z.string().nullish(),
		retryAfterSeconds: z
			.number()
			.nullish()
			.describe('Suggested wait before polling, in seconds.'),
		threadId: z.string().nullish(),
		status: z.string().nullish(),
	})
	.loose();

export const AskThreadProcessingPayloadSchema = AskThreadProcessingSchema.and(
	z
		.object({
			sources: z
				.array(
					z
						.object({
							url: z.string().nullish(),
							title: z.string().nullish(),
							id: z.string().nullish(),
						})
						.loose(),
				)
				.nullish()
				.describe(
					'Always empty — mirrors the legacy `sources` array for old clients.',
				),
			answer: z.string().nullish(),
		})
		.loose(),
);

export const ChangeRequestChangeSchema = z
	.object({
		resolvedAt: z
			.string()
			.nullable()
			.nullish()
			.describe('When the change was decided; null while pending.'),
		outcome: z
			.string()
			.nullish()
			.describe(
				'`pending` until a reviewer decides. `approved` changes were applied; `errored` ones were approved but failed to apply; `withdrawn` ones were taken back by the agent before anyone decided.',
			),
		isCreate: z
			.boolean()
			.nullish()
			.describe('The change creates a doc, a collection or a collection row.'),
		noteUrl: z
			.string()
			.nullable()
			.nullish()
			.describe('The doc in the app; null with `noteId`.'),
		noteId: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'The doc the change applies to. For a change creating a doc, the created doc once approved, null until then.',
			),
	})
	.loose();

export const ChangeRequestStatusSchema = z.string();

export const ChangeRequestPresentationSchema = z
	.object({
		changes: z
			.array(ChangeRequestChangeSchema)
			.nullish()
			.describe(
				"Each change the agent proposed, in the order it proposed them. A request is `completed` once no change waits for a decision, whatever the decisions: read each change's `outcome` to tell applied from rejected.",
			),
		createdAt: z.string().nullish(),
		audienceUserIds: z.array(z.string()).nullish(),
		assigneeUserId: z.string().nullable().nullish(),
		threadId: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'The agent thread behind the request; null if it never started.',
			),
		url: z
			.string()
			.nullish()
			.describe(
				'The change request in the app, to hand to the people who review it.',
			),
		status: ChangeRequestStatusSchema.nullish(),
		id: z.string().nullish(),
	})
	.loose();

export const ChangeRequestResponseSchema = ChangeRequestPresentationSchema.and(
	z
		.object({
			retryAfterSeconds: z
				.number()
				.nullish()
				.describe('While `processing`: when to check again.'),
		})
		.loose(),
);

export const GroupSchema = z
	.object({
		description: z.string().nullish().describe('Description of the group'),
		name: z.string().nullish().describe('Group name'),
		id: z.string().nullish().describe('Group ID'),
	})
	.loose();

export const ListResultSchema = z
	.object({
		hits: z.array(SourceSchema).nullish(),
		nbPages: z
			.number()
			.nullish()
			.describe('Total number of pages for the current query'),
		page: z
			.number()
			.nullish()
			.describe('Current page number of the search pagination'),
	})
	.loose();

export const MeSchema = z
	.object({
		email: z
			.string()
			.nullish()
			.describe('Email address of the authenticated user.'),
		organizationDomain: z
			.string()
			.nullish()
			.describe(
				'Domain of the organization the authenticated user belongs to.',
			),
		organizationName: z
			.string()
			.nullish()
			.describe('Name of the organization the authenticated user belongs to.'),
		displayName: z
			.string()
			.nullish()
			.describe('Display name of the authenticated user.'),
	})
	.loose();

export const TagPresentationSchema = z
	.object({
		isAutomatic: z
			.boolean()
			.nullish()
			.describe('False when Slite never sets the tag itself: only people do'),
		color: z
			.string()
			.nullish()
			.describe(
				"The color the app shows the tag in: turquoise, green, yellow, orange, red, pink, purple or blue. Keep a color you don't know.",
			),
		description: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"What belongs under the tag, for people, agents and Slite's classification",
			),
		name: z.string().nullish(),
		id: z.string().nullish(),
	})
	.loose();

export const MergedTagsSchema = z
	.object({
		deletedTagIds: z
			.array(z.string())
			.nullish()
			.describe('The merged tags, now deleted'),
		tag: TagPresentationSchema.nullish().describe(
			'The tag the others were merged into',
		),
	})
	.loose();

export const NoteOwnerSchema = z
	.object({
		groupId: z
			.string()
			.nullish()
			.describe('Group id of the owner (if owner is a group)'),
		userId: z
			.string()
			.nullish()
			.describe('User id of the owner (if owner is a user)'),
	})
	.loose();

export const NoteTagSchema = z
	.object({ name: z.string().nullish(), id: z.string().nullish() })
	.loose();

export const Partial_NoteTagsPresentation_Schema = z
	.object({
		tags: z
			.array(NoteTagSchema)
			.nullish()
			.describe(
				"The workspace's tags the doc carries, in the order it got them. Left out while the workspace has tags turned off.",
			),
		systemTags: z
			.array(z.string())
			.nullish()
			.describe(
				"Slite's own tags the doc carries: `canonical` for a doc meant to stay true, like a process or a policy, and `draft` for a work in progress. Slite may add other keys: keep the ones you don't know. Empty while the workspace has AI turned off, left out while it has tags turned off.",
			),
	})
	.loose();

export const PublicApiReviewStateSchema = z.string();

export const NoteSchema = z
	.object({
		owner: NoteOwnerSchema.nullish().describe(
			'Owner of the note for review purposes. Either userId or groupId will be set, but not both. If no owner is set, this field will be omitted.',
		),
		reviewState: PublicApiReviewStateSchema.nullish().describe(
			'Review state of the note Can be Verified, Outdated, VerificationRequested or VerificationExpired',
		),
		archivedAt: z
			.string()
			.nullable()
			.nullish()
			.describe('Date of the archiving of the note (null if not archived)'),
		lastEditedAt: z
			.string()
			.nullish()
			.describe('Date of the last edition of the note'),
		updatedAt: z
			.string()
			.nullish()
			.describe('Date of the last update of the note'),
		createdAt: z
			.string()
			.nullish()
			.describe('Date of the creation of the note'),
		columns: z
			.array(z.string())
			.nullish()
			.describe('If note is in a collection, it will contain its column names'),
		attributes: z
			.array(z.string().nullable())
			.nullish()
			.describe(
				'If note is in a collection, it will contain its attributes ordered by column, null for an empty cell',
			),
		url: z.string().nullish().describe('Url to the note'),
		listPosition: z
			.number()
			.nullable()
			.nullish()
			.describe(
				'Position of the note among its siblings, matching the order shown in the Slite sidebar. Higher values come first (top of the sidebar). By default it is seeded from the creation date, so freshly created docs appear at the top; manual reordering overrides it. Combine with `orderBy=listPosition_DESC...',
			),
		parentNoteId: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"Parent note id of the current note. It can be null if it's a root note.",
			),
		iconColor: z
			.string()
			.nullable()
			.nullish()
			.describe('Optional icon color for the note.'),
		iconShape: z
			.string()
			.nullable()
			.nullish()
			.describe('Optional icon identifier for the note.'),
		title: z.string().nullish().describe('Title of the note'),
		id: z.string().nullish().describe('Id of the note'),
	})
	.loose()
	.and(Partial_NoteTagsPresentation_Schema);

export const NoteWithContentSchema = NoteSchema.and(
	z
		.object({
			content: z
				.string()
				.nullish()
				.describe('Content of the note in Markdown, Html, or SliteML'),
		})
		.loose(),
);

export const PaginatedGroupsSchema = z
	.object({
		nextCursor: z
			.string()
			.nullable()
			.nullish()
			.describe('Cursor for the next page'),
		hasNextPage: z
			.boolean()
			.nullish()
			.describe('Whether there are more results'),
		total: z
			.number()
			.nullish()
			.describe('Total count of groups matching the query'),
		groups: z.array(GroupSchema).nullish().describe('List of groups'),
	})
	.loose();

export const PaginatedNotesSchema = z
	.object({
		notes: z.array(NoteSchema).nullish(),
		total: z.number().nullish().describe('Total number of children'),
		hasNextPage: z
			.boolean()
			.nullish()
			.describe('Is there any other page to fetch'),
		nextCursor: z
			.string()
			.nullable()
			.nullish()
			.describe('Next cursor to continue fetching the paginate children'),
	})
	.loose();

export const UserSchema = z
	.object({
		organizationRole: z
			.string()
			.nullish()
			.describe('Role of the user in the organization'),
		isGuest: z.boolean().nullish().describe('Whether the user is a guest'),
		archivedAt: z
			.string()
			.nullable()
			.nullish()
			.describe('Whether the user is archived'),
		displayName: z.string().nullish().describe('Display name of the user'),
		email: z.string().nullish().describe('Email address of the user'),
		id: z.string().nullish().describe('User ID'),
	})
	.loose();

export const PaginatedUsersSchema = z
	.object({
		nextCursor: z
			.string()
			.nullable()
			.nullish()
			.describe('Cursor for the next page'),
		hasNextPage: z
			.boolean()
			.nullish()
			.describe('Whether there are more results'),
		total: z
			.number()
			.nullish()
			.describe('Total count of users matching the query'),
		users: z.array(UserSchema).nullish().describe('List of users'),
	})
	.loose();

export const SearchNoteTypeSchema = z.string();

export const SearchNoteHitSchema = z
	.object({
		parentNotes: z
			.array(
				z
					.object({ title: z.string().nullish(), id: z.string().nullish() })
					.loose(),
			)
			.nullish()
			.describe('Breadcrumb of the note The first element is the channel'),
		reviewState: PublicApiReviewStateSchema.nullish().describe(
			'Review state of the note Can be Verified, Outdated, VerificationRequested or VerificationExpired',
		),
		highlight: z
			.string()
			.nullish()
			.describe(
				'Part of the note that matched the query. If an empty string is returned, it means only the title matched.',
			),
		type: SearchNoteTypeSchema.nullish().describe(
			'Type of the note It can be a collection, a discussion or a default rich_text.',
		),
		archivedAt: z
			.string()
			.nullable()
			.nullish()
			.describe('Date of the archiving of the note (null if not archived)'),
		iconColor: z
			.string()
			.nullable()
			.nullish()
			.describe('Optional icon color for the note.'),
		iconShape: z
			.string()
			.nullable()
			.nullish()
			.describe('Optional icon identifier for the note.'),
		lastEditedAt: z
			.string()
			.nullish()
			.describe('Date of the last edition of the note'),
		updatedAt: z
			.string()
			.nullish()
			.describe('Date of the last update of the note'),
		title: z.string().nullish().describe('Title of the note'),
		id: z.string().nullish().describe('Id of the note'),
	})
	.loose()
	.and(Partial_NoteTagsPresentation_Schema);

export const SearchNoteResultSchema = z
	.object({
		hits: z.array(SearchNoteHitSchema).nullish(),
		nbPages: z
			.number()
			.nullish()
			.describe('Total number of pages for the current query'),
		page: z
			.number()
			.nullish()
			.describe('Current page number of the search pagination'),
	})
	.loose();

export const TagListSchema = z
	.object({
		tags: z
			.array(TagPresentationSchema)
			.nullish()
			.describe("The workspace's tags, by name"),
	})
	.loose();

export const AskQuestionOutputSchema = z.union([
	AnswerAndSourcesSchema,
	AskThreadProcessingPayloadSchema,
]);

export const AskDeleteContentOutputSchema = z
	.object({ ok: z.boolean().nullish() })
	.loose();

export const NotesTileOutputSchema = z
	.object({
		url: z.string().nullish().describe('Direct url of the tile in the note'),
	})
	.loose();

export const DeleteResultSchema = z
	.unknown()
	.describe('Slite answers a delete with an empty body.');
