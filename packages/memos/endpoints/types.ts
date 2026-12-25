import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** The server counts its records from 1. A number is taken as text too, so an id from a reply works as it is. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d{0,14}$/),
]);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** The name of a record as replies give it, such as memos/abc. */
const named = (...kinds: string[]) =>
	z
		.string()
		.regex(
			new RegExp(`^${kinds.map((kind) => `${kind}/[\\w.@-]+`).join('/')}$`),
			`Give the whole name, such as ${kinds.map((kind) => `${kind}/abc`).join('/')}`,
		);
/** Memos takes one of the two. */
const icon = z
	.strictObject({
		emoji: z.string().min(1).optional().describe('An emoji'),
		lucide: z
			.string()
			.min(1)
			.optional()
			.describe('Or the name of a Lucide icon, such as leaf'),
	})
	.refine(
		(value) => (value.emoji === undefined) !== (value.lucide === undefined),
		'Give an emoji or the name of a Lucide icon',
	);

const motionMediaReply = z.looseObject({
	family: text.nullish(),
	role: text.nullish(),
	groupId: id.nullish(),
	presentationTimestampUs: text.nullish(),
	hasEmbeddedVideo: flag.nullish(),
});
const mediaCaptureTimeReply = z.looseObject({
	localDateTime: text.nullish(),
	utcOffset: text.nullish(),
});
const mediaLocationReply = z.looseObject({
	latitude: count.nullish(),
	longitude: count.nullish(),
	altitudeMeters: count.nullish(),
});
const photoMetadataReply = z.looseObject({
	captureTime: mediaCaptureTimeReply.nullish(),
	location: mediaLocationReply.nullish(),
	sourceExifOrientation: count.nullish(),
	cameraMake: text.nullish(),
	cameraModel: text.nullish(),
	lensModel: text.nullish(),
	fNumber: count.nullish(),
	exposureTimeSeconds: count.nullish(),
	iso: count.nullish(),
	focalLengthMm: count.nullish(),
});
const videoMetadataReply = z.looseObject({ durationSeconds: count.nullish() });
const mediaMetadataReply = z.looseObject({
	width: count.nullish(),
	height: count.nullish(),
	photo: photoMetadataReply.nullish(),
	video: videoMetadataReply.nullish(),
});
const attachmentReply = z.looseObject({
	name: text.nullish(),
	creator: text.nullish(),
	filename: text.nullish(),
	type: text.nullish(),
	externalLink: text.nullish(),
	motionMedia: motionMediaReply.nullish(),
	mediaMetadata: mediaMetadataReply.nullish(),
	memo: text.nullish(),
	size: text.nullish(),
	createTime: text.nullish(),
});
const userReply = z.looseObject({
	name: text.nullish(),
	username: text.nullish(),
	displayName: text.nullish(),
	email: text.nullish(),
	avatarUrl: text.nullish(),
	description: text.nullish(),
	role: text.nullish(),
	state: text.nullish(),
	createTime: text.nullish(),
	updateTime: text.nullish(),
});
const instanceProfileChallengeReply = z.looseObject({
	provider: text.nullish(),
	siteKey: text.nullish(),
});
const instanceProfileAifeaturesReply = z.looseObject({
	transcription: flag.nullish(),
	tagSuggestions: flag.nullish(),
});
const instanceProfileReply = z.looseObject({
	version: text.nullish(),
	commit: text.nullish(),
	demo: flag.nullish(),
	instanceUrl: text.nullish(),
	accessMode: text.nullish(),
	needsSetup: flag.nullish(),
	admin: userReply.nullish(),
	challenge: instanceProfileChallengeReply.nullish(),
	aiFeatures: instanceProfileAifeaturesReply.nullish(),
});
const locationReply = z.looseObject({
	placeholder: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const memoRelationMemoRefReply = z.looseObject({
	name: text.nullish(),
	snippet: text.nullish(),
});
const memoRelationReply = z.looseObject({
	memo: memoRelationMemoRefReply.nullish(),
	relatedMemo: memoRelationMemoRefReply.nullish(),
	type: text.nullish(),
});
const reactionReply = z.looseObject({
	name: text.nullish(),
	creator: text.nullish(),
	reactionType: text.nullish(),
	createTime: text.nullish(),
});
const memoPropertyReply = z.looseObject({
	title: text.nullish(),
	hasLink: flag.nullish(),
	hasCode: flag.nullish(),
	hasTaskList: flag.nullish(),
	hasIncompleteTasks: flag.nullish(),
	hasInlineImage: flag.nullish(),
});
const memoReply = z.looseObject({
	name: text.nullish(),
	creator: text.nullish(),
	space: text.nullish(),
	content: text.nullish(),
	location: locationReply.nullish(),
	visibility: text.nullish(),
	state: text.nullish(),
	pinned: flag.nullish(),
	attachments: z.array(attachmentReply).nullish(),
	relations: z.array(memoRelationReply).nullish(),
	reactions: z.array(reactionReply).nullish(),
	parent: text.nullish(),
	tags: z.array(text).nullish(),
	property: memoPropertyReply.nullish(),
	snippet: text.nullish(),
	createTime: text.nullish(),
	updateTime: text.nullish(),
	commentCount: count.nullish(),
});
const linkMetadataReply = z.looseObject({
	url: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	image: text.nullish(),
});
const memoShareReply = z.looseObject({
	name: text.nullish(),
	createTime: text.nullish(),
	expireTime: text.nullish(),
});
const spaceIconReply = z.looseObject({
	emoji: text.nullish(),
	lucide: text.nullish(),
});
const spaceReply = z.looseObject({
	name: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	icon: spaceIconReply.nullish(),
	currentUserRole: text.nullish(),
	memberCount: count.nullish(),
});
const spaceInvitationReply = z.looseObject({
	name: text.nullish(),
	invitee: text.nullish(),
	role: text.nullish(),
	space: spaceReply.nullish(),
});
const spaceMemberReply = z.looseObject({
	name: text.nullish(),
	user: text.nullish(),
	role: text.nullish(),
});
const userNotificationMemoCommentPayloadReply = z.looseObject({
	memo: text.nullish(),
	relatedMemo: text.nullish(),
	memoSnippet: text.nullish(),
	relatedMemoSnippet: text.nullish(),
});
const userNotificationMemoMentionPayloadReply = z.looseObject({
	memo: text.nullish(),
	relatedMemo: text.nullish(),
	memoSnippet: text.nullish(),
	relatedMemoSnippet: text.nullish(),
});
const userNotificationSpaceInvitationPayloadReply = z.looseObject({
	spaceInvitation: text.nullish(),
	space: spaceReply.nullish(),
	role: text.nullish(),
	state: text.nullish(),
});
const userNotificationReply = z.looseObject({
	name: text.nullish(),
	sender: text.nullish(),
	senderUser: userReply.nullish(),
	type: text.nullish(),
	memoComment: userNotificationMemoCommentPayloadReply.nullish(),
	memoMention: userNotificationMemoMentionPayloadReply.nullish(),
	spaceInvitation: userNotificationSpaceInvitationPayloadReply.nullish(),
	status: text.nullish(),
	createTime: text.nullish(),
});
const userStatsMemoTypeStatsReply = z.looseObject({
	linkCount: count.nullish(),
	codeCount: count.nullish(),
	todoCount: count.nullish(),
	undoCount: count.nullish(),
});
const userStatsReply = z.looseObject({
	name: text.nullish(),
	totalMemoCount: count.nullish(),
	memoTypeStats: userStatsMemoTypeStatsReply.nullish(),
	tagCounts: z.record(z.string(), count).nullish(),
	pinnedMemos: z.array(text).nullish(),
	memoCreatedTimestamps: z.array(text).nullish(),
	memoUpdatedTimestamps: z.array(text).nullish(),
	attachmentStorageBytes: text.nullish(),
});
const userUsageLimitsReply = z.looseObject({
	memoCount: text.nullish(),
	memoContentBytes: text.nullish(),
	storageBytes: text.nullish(),
	uploadBytes: text.nullish(),
});
const userUsageReply = z.looseObject({
	name: text.nullish(),
	memoCount: text.nullish(),
	storageBytes: text.nullish(),
	limits: userUsageLimitsReply.nullish(),
	limitIndex: count.nullish(),
});
const memoViewIconReply = z.looseObject({
	emoji: text.nullish(),
	lucide: text.nullish(),
});
const memoViewReply = z.looseObject({
	name: text.nullish(),
	title: text.nullish(),
	filter: text.nullish(),
	icon: memoViewIconReply.nullish(),
});
const userWebhookReply = z.looseObject({
	name: text.nullish(),
	displayName: text.nullish(),
	url: text.nullish(),
	signingSecretSet: flag.nullish(),
	createTime: text.nullish(),
	updateTime: text.nullish(),
});

export const memosEndpointInputSchemas = {
	'attachments.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000'),
		pageToken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'nextPageToken of the page before. The other inputs have to stay the same',
			),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Such as mime_type == "image/png", filename.contains("menu"), memo_id == null for files without a memo, or create_time > timestamp("2026-01-01T00:00:00Z")',
			),
	}),
	'attachments.upload': z.strictObject({
		file: FileInputSchema.describe(
			'The file. The server sets its own limit for the size',
		),
		memo: named('memos')
			.optional()
			.describe(
				'Memo of yours it goes to. Left out, it waits for a memo that takes it',
			),
	}),
	'attachments.get': z.strictObject({
		attachment: named('attachments').describe(
			'Name of the file, from attachments.list',
		),
	}),
	'attachments.rename': z.strictObject({
		attachment: named('attachments').describe(
			'Name of the file, from attachments.list',
		),
		filename: z
			.string()
			.regex(/^[^\\/]+$/)
			.describe('New file name'),
	}),
	'attachments.delete': z.strictObject({
		attachment: named('attachments').describe(
			'Name of the file, from attachments.list',
		),
	}),
	'attachments.deleteMany': z.strictObject({
		attachments: z
			.array(named('attachments'))
			.min(1)
			.max(100)
			.describe('Up to 100 files. If one cannot be deleted, none is'),
	}),
	'user.get': z.strictObject({}),
	'server.getInfo': z.strictObject({}),
	'memos.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000'),
		pageToken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'nextPageToken of the page before. The other inputs have to stay the same',
			),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Fields: content, creator, created_ts, updated_ts, pinned, visibility, space, parent, tags, name, has_task_list, has_incomplete_tasks, has_link, has_code, has_location, has_attachments and has_image. Combine with && and ||. Examples: "work" in tags; content.contains("roadmap") && created_ts > now - duration("168h"); parent == null for memos that are no comments; space == "spaces/team"',
			),
		orderBy: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Fields to sort by: pinned, create_time, update_time or name, each with desc if wanted, such as pinned desc, update_time desc. Left out, the newest first',
			),
		state: z
			.enum(['NORMAL', 'ARCHIVED'])
			.optional()
			.describe(
				'NORMAL, or ARCHIVED for your own archived memos. Left out, NORMAL',
			),
	}),
	'comments.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000'),
		pageToken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'nextPageToken of the page before. The other inputs have to stay the same',
			),
		orderBy: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Fields to sort by: pinned, create_time, update_time or name, each with desc if wanted, such as pinned desc, update_time desc. Left out, the newest first',
			),
		state: z
			.enum(['NORMAL', 'ARCHIVED'])
			.optional()
			.describe(
				'NORMAL, or ARCHIVED for your own archived memos. Left out, NORMAL',
			),
		memo: named('memos').describe('Memo with the comments'),
	}),
	'memos.create': z
		.strictObject({
			content: z
				.string()
				.min(1)
				.describe(
					'The text, in Markdown. A word with # is a tag. @ with a username is refused here, because it tells that person',
				),
			space: named('spaces')
				.optional()
				.describe('Space it goes into, from spaces.list'),
			attachments: z
				.array(named('attachments'))
				.min(1)
				.optional()
				.describe('Files from attachments.upload. A file belongs to one memo'),
			relatedMemos: z
				.array(named('memos'))
				.min(1)
				.optional()
				.describe('Memos it refers to'),
			location: z
				.strictObject({
					latitude: z.number().min(-90).max(90).describe('Latitude'),
					longitude: z.number().min(-180).max(180).describe('Longitude'),
					placeholder: z
						.string()
						.min(1)
						.optional()
						.describe('Name of the place'),
				})
				.optional()
				.describe('Where it was written'),
			createTime: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When it was written. Left out, now'),
			visibility: z
				.enum(['PRIVATE', 'SPACE', 'PROTECTED'])
				.optional()
				.describe(
					'PRIVATE is only for you and the administrators, SPACE for the members of its space, PROTECTED for everyone with an account on the server. Left out, PRIVATE',
				),
		})
		.refine(
			(value) => value.visibility !== 'SPACE' || value.space !== undefined,
			'SPACE needs a space',
		),
	'memos.createWithMention': z
		.strictObject({
			content: z
				.string()
				.min(1)
				.describe(
					'The text, in Markdown. A word with # is a tag, and @ with a username tells that person, by email as well where the server is set up for it',
				),
			space: named('spaces')
				.optional()
				.describe('Space it goes into, from spaces.list'),
			attachments: z
				.array(named('attachments'))
				.min(1)
				.optional()
				.describe('Files from attachments.upload. A file belongs to one memo'),
			relatedMemos: z
				.array(named('memos'))
				.min(1)
				.optional()
				.describe('Memos it refers to'),
			location: z
				.strictObject({
					latitude: z.number().min(-90).max(90).describe('Latitude'),
					longitude: z.number().min(-180).max(180).describe('Longitude'),
					placeholder: z
						.string()
						.min(1)
						.optional()
						.describe('Name of the place'),
				})
				.optional()
				.describe('Where it was written'),
			createTime: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When it was written. Left out, now'),
			visibility: z
				.enum(['PROTECTED', 'SPACE', 'PRIVATE'])
				.describe(
					'Who can read it. A person it mentions is only told if they can. PRIVATE is only for you and the administrators, SPACE for the members of its space, PROTECTED for everyone with an account on the server',
				),
		})
		.refine(
			(value) => value.visibility !== 'SPACE' || value.space !== undefined,
			'SPACE needs a space',
		),
	'memos.createPublic': z.strictObject({
		content: z
			.string()
			.min(1)
			.describe(
				'The text, in Markdown. A word with # is a tag, and @ with a username tells that person, by email as well where the server is set up for it',
			),
		space: named('spaces')
			.optional()
			.describe('Space it goes into, from spaces.list'),
		attachments: z
			.array(named('attachments'))
			.min(1)
			.optional()
			.describe('Files from attachments.upload. A file belongs to one memo'),
		relatedMemos: z
			.array(named('memos'))
			.min(1)
			.optional()
			.describe('Memos it refers to'),
		location: z
			.strictObject({
				latitude: z.number().min(-90).max(90).describe('Latitude'),
				longitude: z.number().min(-180).max(180).describe('Longitude'),
				placeholder: z.string().min(1).optional().describe('Name of the place'),
			})
			.optional()
			.describe('Where it was written'),
		createTime: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it was written. Left out, now'),
		parent: named('memos').optional().describe('Memo it is a comment on'),
	}),
	'comments.create': z
		.strictObject({
			memo: named('memos').describe('Memo to comment on'),
			content: z
				.string()
				.min(1)
				.describe(
					'The text, in Markdown. A word with # is a tag, and @ with a username tells that person, by email as well where the server is set up for it',
				),
			space: named('spaces')
				.optional()
				.describe('Space it goes into, from spaces.list'),
			attachments: z
				.array(named('attachments'))
				.min(1)
				.optional()
				.describe('Files from attachments.upload. A file belongs to one memo'),
			relatedMemos: z
				.array(named('memos'))
				.min(1)
				.optional()
				.describe('Memos it refers to'),
			location: z
				.strictObject({
					latitude: z.number().min(-90).max(90).describe('Latitude'),
					longitude: z.number().min(-180).max(180).describe('Longitude'),
					placeholder: z
						.string()
						.min(1)
						.optional()
						.describe('Name of the place'),
				})
				.optional()
				.describe('Where it was written'),
			createTime: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When it was written. Left out, now'),
			visibility: z
				.enum(['PROTECTED', 'SPACE', 'PRIVATE'])
				.describe(
					'Who can read the comment. It does not follow the memo: with PRIVATE the author of the memo does not see it. PRIVATE is only for you and the administrators, SPACE for the members of its space, PROTECTED for everyone with an account on the server',
				),
		})
		.refine(
			(value) => value.visibility !== 'SPACE' || value.space !== undefined,
			'SPACE needs a space',
		),
	'links.getMetadata': z.strictObject({
		url: z.url({ protocol: /^https?$/ }).describe('Address of the page'),
	}),
	'links.getManyMetadata': z.strictObject({
		urls: z
			.array(z.url({ protocol: /^https?$/ }))
			.min(1)
			.max(10)
			.describe('Addresses of up to 10 pages'),
	}),
	'memos.get': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
	}),
	'memos.update': z
		.strictObject({
			memo: named('memos').describe('Name of the memo'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The whole new text, in Markdown. @ with a username is refused here, because it tells that person',
				),
			pinned: z.boolean().optional().describe('true pins it to the top'),
			state: z
				.enum(['ARCHIVED', 'NORMAL'])
				.optional()
				.describe(
					'ARCHIVED puts it into the archive, where only you see it. NORMAL takes it out',
				),
			location: z
				.strictObject({
					latitude: z.number().min(-90).max(90).describe('Latitude'),
					longitude: z.number().min(-180).max(180).describe('Longitude'),
					placeholder: z
						.string()
						.min(1)
						.optional()
						.describe('Name of the place'),
				})
				.nullable()
				.optional()
				.describe('Where it was written. null removes it'),
			createTime: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When it was written'),
		})
		.refine(
			({ memo: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'memos.updatePublic': z
		.strictObject({
			memo: named('memos').describe('Name of the memo'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The whole new text, in Markdown, and @ with a username tells that person, by email as well where the server is set up for it',
				),
			pinned: z.boolean().optional().describe('true pins it to the top'),
			state: z
				.enum(['ARCHIVED', 'NORMAL'])
				.optional()
				.describe(
					'ARCHIVED puts it into the archive, where only you see it. NORMAL takes it out',
				),
			location: z
				.strictObject({
					latitude: z.number().min(-90).max(90).describe('Latitude'),
					longitude: z.number().min(-180).max(180).describe('Longitude'),
					placeholder: z
						.string()
						.min(1)
						.optional()
						.describe('Name of the place'),
				})
				.nullable()
				.optional()
				.describe('Where it was written. null removes it'),
			createTime: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When it was written'),
		})
		.refine(
			({ memo: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'memos.setVisibility': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
		visibility: z
			.enum(['PROTECTED', 'PRIVATE', 'SPACE', 'PUBLIC'])
			.describe(
				'PRIVATE is only for you and the administrators, SPACE for the members of its space, PROTECTED for everyone with an account on the server, PUBLIC for anyone',
			),
		space: named('spaces')
			.nullable()
			.optional()
			.describe(
				'Space it goes into. null takes it out of its space. Left out, it stays where it is',
			),
	}),
	'memos.delete': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
	}),
	'memos.listAttachments': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
	}),
	'memos.setAttachments': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
		attachments: z
			.array(named('attachments'))
			.min(0)
			.describe(
				'All files the memo should have. The ones it has already have to be in the list to stay. A live photo is a picture and a video: with only one of them in the list, both are deleted',
			),
	}),
	'reactions.list': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
	}),
	'reactions.add': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
		reactionType: z
			.string()
			.min(1)
			.max(256)
			.describe('The reaction, such as an emoji'),
	}),
	'reactions.delete': z.strictObject({
		reaction: named('memos', 'reactions').describe(
			'Name of the reaction, from reactions.list',
		),
	}),
	'memos.listRelations': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000'),
		pageToken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'nextPageToken of the page before. The other inputs have to stay the same',
			),
	}),
	'memos.setRelations': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
		relatedMemos: z
			.array(named('memos'))
			.min(0)
			.describe('All memos it should refer to'),
	}),
	'shares.list': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
	}),
	'shares.create': z.strictObject({
		memo: named('memos').describe('Name of the memo'),
		expireTime: z.iso
			.datetime({ offset: true })
			.nullable()
			.describe('When the link stops working. null means never'),
	}),
	'shares.delete': z.strictObject({
		share: named('memos', 'shares').describe(
			'Name of the link, from shares.list',
		),
	}),
	'shares.getMemo': z.strictObject({
		shareToken: segment.describe('The last part of the link'),
	}),
	'spaces.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000'),
		pageToken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'nextPageToken of the page before. The other inputs have to stay the same',
			),
	}),
	'spaces.create': z.strictObject({
		title: z.string().min(1).describe('Name'),
		description: z.string().optional().describe('What it is for'),
		icon: icon.optional().describe('Icon to show'),
	}),
	'spaces.get': z.strictObject({
		space: named('spaces').describe('Name of the space, from spaces.list'),
	}),
	'spaces.update': z
		.strictObject({
			space: named('spaces').describe('Name of the space, from spaces.list'),
			title: z.string().min(1).optional().describe('Name'),
			description: z.string().optional().describe('What it is for'),
			icon: icon
				.nullable()
				.optional()
				.describe('Icon to show. null brings the usual one back'),
		})
		.refine(
			({ space: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'spaces.delete': z.strictObject({
		space: named('spaces').describe('Name of the space, from spaces.list'),
	}),
	'invitations.list': z.strictObject({
		space: named('spaces').describe('Name of the space, from spaces.list'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000'),
		pageToken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'nextPageToken of the page before. The other inputs have to stay the same',
			),
	}),
	'invitations.create': z.strictObject({
		space: named('spaces').describe('Name of the space, from spaces.list'),
		invitee: named('users').describe('Person to invite'),
		role: z
			.enum(['USER', 'ADMIN'])
			.describe(
				'What the person will be. ADMIN may also change the space, invite and remove people, and delete it',
			),
	}),
	'invitations.get': z.strictObject({
		invitation: named('spaces', 'invitations').describe(
			'Name of the invitation',
		),
	}),
	'invitations.revoke': z.strictObject({
		invitation: named('spaces', 'invitations').describe(
			'Name of the invitation',
		),
	}),
	'invitations.accept': z.strictObject({
		invitation: named('spaces', 'invitations').describe(
			'Name of the invitation',
		),
	}),
	'invitations.decline': z.strictObject({
		invitation: named('spaces', 'invitations').describe(
			'Name of the invitation',
		),
	}),
	'spaceMembers.list': z.strictObject({
		space: named('spaces').describe('Name of the space, from spaces.list'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000'),
		pageToken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'nextPageToken of the page before. The other inputs have to stay the same',
			),
	}),
	'spaceMembers.get': z.strictObject({
		member: named('spaces', 'members').describe(
			'Name of the membership, from spaceMembers.list',
		),
	}),
	'spaceMembers.setRole': z.strictObject({
		member: named('spaces', 'members').describe(
			'Name of the membership, from spaceMembers.list',
		),
		role: z
			.enum(['USER', 'ADMIN'])
			.describe(
				'ADMIN may also change the space, invite and remove people, and delete it',
			),
	}),
	'spaceMembers.remove': z.strictObject({
		member: named('spaces', 'members').describe(
			'Name of the membership, from spaceMembers.list',
		),
	}),
	'users.get': z.strictObject({
		user: named('users').describe('Name of the person'),
	}),
	'notifications.list': z.strictObject({
		user: named('users').describe('Your own name, from user.get'),
	}),
	'notifications.setStatus': z.strictObject({
		notification: named('users', 'notifications').describe(
			'Name of the notification, from notifications.list',
		),
		status: z
			.enum(['ARCHIVED', 'UNREAD'])
			.describe('ARCHIVED marks it as done, UNREAD brings it back'),
	}),
	'notifications.delete': z.strictObject({
		notification: named('users', 'notifications').describe(
			'Name of the notification, from notifications.list',
		),
	}),
	'invitations.listMine': z.strictObject({
		user: named('users').describe('Your own name, from user.get'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000'),
		pageToken: z
			.string()
			.min(1)
			.optional()
			.describe(
				'nextPageToken of the page before. The other inputs have to stay the same',
			),
	}),
	'users.listStats': z.strictObject({
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Fields: content, creator, created_ts, updated_ts, pinned, visibility, space, parent, tags, name, has_task_list, has_incomplete_tasks, has_link, has_code, has_location, has_attachments and has_image. Combine with && and ||. Examples: "work" in tags; content.contains("roadmap") && created_ts > now - duration("168h"); parent == null for memos that are no comments; space == "spaces/team"',
			),
		state: z
			.enum(['NORMAL', 'ARCHIVED'])
			.optional()
			.describe(
				'NORMAL, or ARCHIVED for your own archived memos. Left out, NORMAL',
			),
	}),
	'user.getUsage': z.strictObject({
		user: named('users').describe('Your own name, from user.get'),
	}),
	'views.list': z.strictObject({
		user: named('users').describe('Your own name, from user.get'),
	}),
	'views.create': z.strictObject({
		user: named('users').describe('Your own name, from user.get'),
		title: z.string().min(1).describe('Name'),
		filter: z
			.string()
			.min(1)
			.describe(
				'Which memos it shows. Fields: content, creator, created_ts, updated_ts, pinned, visibility, space, parent, tags, name, has_task_list, has_incomplete_tasks, has_link, has_code, has_location, has_attachments and has_image. Combine with && and ||. Examples: "work" in tags; content.contains("roadmap") && created_ts > now - duration("168h"); parent == null for memos that are no comments; space == "spaces/team"',
			),
		icon: icon.optional().describe('Icon to show'),
	}),
	'views.get': z.strictObject({
		view: named('users', 'views').describe('Name of the view, from views.list'),
	}),
	'views.update': z
		.strictObject({
			view: named('users', 'views').describe(
				'Name of the view, from views.list',
			),
			title: z.string().min(1).optional().describe('Name'),
			filter: z
				.string()
				.min(1)
				.optional()
				.describe('Which memos it shows, written as in views.create'),
			icon: icon
				.nullable()
				.optional()
				.describe('Icon to show. null brings the usual one back'),
		})
		.refine(
			({ view: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'views.delete': z.strictObject({
		view: named('users', 'views').describe('Name of the view, from views.list'),
	}),
	'views.reorder': z.strictObject({
		user: named('users').describe('Your own name, from user.get'),
		views: z
			.array(named('users', 'views'))
			.min(1)
			.describe('All your views in the order they should have'),
	}),
	'webhooks.list': z.strictObject({
		user: named('users').describe('Your own name, from user.get'),
	}),
	'webhooks.create': z.strictObject({
		user: named('users').describe('Your own name, from user.get'),
		url: z
			.url({ protocol: /^https$/ })
			.describe('Address that gets the events'),
		displayName: z.string().min(1).optional().describe('Name'),
		signingSecret: z
			.string()
			.regex(/^[\x21-\x7e]+$/)
			.refine(
				(value) =>
					!value.startsWith('whsec_') ||
					(/^whsec_(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
						value,
					) &&
						value.length > 6),
				'After whsec_ it has to be base64',
			)
			.optional()
			.describe(
				'Secret the events are signed with. It is not shown again. Left out, the server makes one that you find in the settings of Memos',
			),
	}),
	'webhooks.update': z
		.strictObject({
			webhook: named('users', 'webhooks').describe(
				'Name of the webhook, from webhooks.list',
			),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('New address'),
			displayName: z.string().min(1).optional().describe('Name'),
		})
		.refine(
			({ webhook: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'webhooks.delete': z.strictObject({
		webhook: named('users', 'webhooks').describe(
			'Name of the webhook, from webhooks.list',
		),
	}),
	'users.getStats': z.strictObject({
		user: named('users').describe('Name of the person'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Fields: content, creator, created_ts, updated_ts, pinned, visibility, space, parent, tags, name, has_task_list, has_incomplete_tasks, has_link, has_code, has_location, has_attachments and has_image. Combine with && and ||. Examples: "work" in tags; content.contains("roadmap") && created_ts > now - duration("168h"); parent == null for memos that are no comments; space == "spaces/team"',
			),
	}),
	'users.getMany': z.strictObject({
		users: z
			.array(named('users'))
			.min(1)
			.max(100)
			.describe('Up to 100 people by name'),
	}),
	'attachments.download': z.strictObject({
		attachment: named('attachments').describe(
			'Name of the file, from attachments.list',
		),
	}),
};

export const memosEndpointOutputSchemas = {
	'attachments.list': z.looseObject({
		attachments: z.array(attachmentReply),
		nextPageToken: text.nullish(),
	}),
	'attachments.upload': z.looseObject({
		name: text,
		creator: text.nullish(),
		filename: text.nullish(),
		type: text.nullish(),
		externalLink: text.nullish(),
		motionMedia: motionMediaReply.nullish(),
		mediaMetadata: mediaMetadataReply.nullish(),
		memo: text.nullish(),
		size: text.nullish(),
		createTime: text.nullish(),
	}),
	'attachments.get': attachmentReply,
	'attachments.rename': z.looseObject({
		name: text,
		creator: text.nullish(),
		filename: text.nullish(),
		type: text.nullish(),
		externalLink: text.nullish(),
		motionMedia: motionMediaReply.nullish(),
		mediaMetadata: mediaMetadataReply.nullish(),
		memo: text.nullish(),
		size: text.nullish(),
		createTime: text.nullish(),
	}),
	'attachments.delete': z.null(),
	'attachments.deleteMany': z.null(),
	'user.get': z.looseObject({ user: userReply }),
	'server.getInfo': instanceProfileReply,
	'memos.list': z.looseObject({
		memos: z.array(memoReply),
		nextPageToken: text.nullish(),
	}),
	'comments.list': z.looseObject({
		memos: z.array(memoReply),
		nextPageToken: text.nullish(),
	}),
	'memos.create': z.looseObject({
		name: text,
		creator: text.nullish(),
		space: text.nullish(),
		content: text.nullish(),
		location: locationReply.nullish(),
		visibility: text.nullish(),
		state: text.nullish(),
		pinned: flag.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		relations: z.array(memoRelationReply).nullish(),
		reactions: z.array(reactionReply).nullish(),
		parent: text.nullish(),
		tags: z.array(text).nullish(),
		property: memoPropertyReply.nullish(),
		snippet: text.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
		commentCount: count.nullish(),
	}),
	'memos.createWithMention': z.looseObject({
		name: text,
		creator: text.nullish(),
		space: text.nullish(),
		content: text.nullish(),
		location: locationReply.nullish(),
		visibility: text.nullish(),
		state: text.nullish(),
		pinned: flag.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		relations: z.array(memoRelationReply).nullish(),
		reactions: z.array(reactionReply).nullish(),
		parent: text.nullish(),
		tags: z.array(text).nullish(),
		property: memoPropertyReply.nullish(),
		snippet: text.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
		commentCount: count.nullish(),
	}),
	'memos.createPublic': z.looseObject({
		name: text,
		creator: text.nullish(),
		space: text.nullish(),
		content: text.nullish(),
		location: locationReply.nullish(),
		visibility: text.nullish(),
		state: text.nullish(),
		pinned: flag.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		relations: z.array(memoRelationReply).nullish(),
		reactions: z.array(reactionReply).nullish(),
		parent: text.nullish(),
		tags: z.array(text).nullish(),
		property: memoPropertyReply.nullish(),
		snippet: text.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
		commentCount: count.nullish(),
	}),
	'comments.create': z.looseObject({
		name: text,
		creator: text.nullish(),
		space: text.nullish(),
		content: text.nullish(),
		location: locationReply.nullish(),
		visibility: text.nullish(),
		state: text.nullish(),
		pinned: flag.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		relations: z.array(memoRelationReply).nullish(),
		reactions: z.array(reactionReply).nullish(),
		parent: text.nullish(),
		tags: z.array(text).nullish(),
		property: memoPropertyReply.nullish(),
		snippet: text.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
		commentCount: count.nullish(),
	}),
	'links.getMetadata': linkMetadataReply,
	'links.getManyMetadata': z.looseObject({
		linkMetadata: z.array(linkMetadataReply),
	}),
	'memos.get': memoReply,
	'memos.update': z.looseObject({
		name: text,
		creator: text.nullish(),
		space: text.nullish(),
		content: text.nullish(),
		location: locationReply.nullish(),
		visibility: text.nullish(),
		state: text.nullish(),
		pinned: flag.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		relations: z.array(memoRelationReply).nullish(),
		reactions: z.array(reactionReply).nullish(),
		parent: text.nullish(),
		tags: z.array(text).nullish(),
		property: memoPropertyReply.nullish(),
		snippet: text.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
		commentCount: count.nullish(),
	}),
	'memos.updatePublic': z.looseObject({
		name: text,
		creator: text.nullish(),
		space: text.nullish(),
		content: text.nullish(),
		location: locationReply.nullish(),
		visibility: text.nullish(),
		state: text.nullish(),
		pinned: flag.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		relations: z.array(memoRelationReply).nullish(),
		reactions: z.array(reactionReply).nullish(),
		parent: text.nullish(),
		tags: z.array(text).nullish(),
		property: memoPropertyReply.nullish(),
		snippet: text.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
		commentCount: count.nullish(),
	}),
	'memos.setVisibility': z.looseObject({
		name: text,
		creator: text.nullish(),
		space: text.nullish(),
		content: text.nullish(),
		location: locationReply.nullish(),
		visibility: text.nullish(),
		state: text.nullish(),
		pinned: flag.nullish(),
		attachments: z.array(attachmentReply).nullish(),
		relations: z.array(memoRelationReply).nullish(),
		reactions: z.array(reactionReply).nullish(),
		parent: text.nullish(),
		tags: z.array(text).nullish(),
		property: memoPropertyReply.nullish(),
		snippet: text.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
		commentCount: count.nullish(),
	}),
	'memos.delete': z.null(),
	'memos.listAttachments': z.looseObject({
		attachments: z.array(attachmentReply),
		nextPageToken: text.nullish(),
	}),
	'memos.setAttachments': z.null(),
	'reactions.list': z.looseObject({
		reactions: z.array(reactionReply),
		nextPageToken: text.nullish(),
	}),
	'reactions.add': z.looseObject({
		name: text,
		creator: text.nullish(),
		reactionType: text.nullish(),
		createTime: text.nullish(),
	}),
	'reactions.delete': z.null(),
	'memos.listRelations': z.looseObject({
		relations: z.array(memoRelationReply),
		nextPageToken: text.nullish(),
	}),
	'memos.setRelations': z.null(),
	'shares.list': z.looseObject({ memoShares: z.array(memoShareReply) }),
	'shares.create': z.looseObject({
		name: text,
		createTime: text.nullish(),
		expireTime: text.nullish(),
	}),
	'shares.delete': z.null(),
	'shares.getMemo': memoReply,
	'spaces.list': z.looseObject({
		spaces: z.array(spaceReply),
		nextPageToken: text.nullish(),
	}),
	'spaces.create': z.looseObject({
		name: text,
		title: text.nullish(),
		description: text.nullish(),
		icon: spaceIconReply.nullish(),
		currentUserRole: text.nullish(),
		memberCount: count.nullish(),
	}),
	'spaces.get': spaceReply,
	'spaces.update': z.looseObject({
		name: text,
		title: text.nullish(),
		description: text.nullish(),
		icon: spaceIconReply.nullish(),
		currentUserRole: text.nullish(),
		memberCount: count.nullish(),
	}),
	'spaces.delete': z.null(),
	'invitations.list': z.looseObject({
		spaceInvitations: z.array(spaceInvitationReply).nullish(),
		nextPageToken: text.nullish(),
	}),
	'invitations.create': z.looseObject({
		name: text,
		invitee: text.nullish(),
		role: text.nullish(),
		space: spaceReply.nullish(),
	}),
	'invitations.get': spaceInvitationReply,
	'invitations.revoke': z.null(),
	'invitations.accept': z.looseObject({
		name: text,
		user: text.nullish(),
		role: text.nullish(),
	}),
	'invitations.decline': z.null(),
	'spaceMembers.list': z.looseObject({
		spaceMembers: z.array(spaceMemberReply).nullish(),
		nextPageToken: text.nullish(),
	}),
	'spaceMembers.get': spaceMemberReply,
	'spaceMembers.setRole': z.looseObject({
		name: text,
		user: text.nullish(),
		role: text.nullish(),
	}),
	'spaceMembers.remove': z.null(),
	'users.get': userReply,
	'notifications.list': z.looseObject({
		notifications: z.array(userNotificationReply),
		nextPageToken: text.nullish(),
	}),
	'notifications.setStatus': z.looseObject({
		name: text,
		sender: text.nullish(),
		senderUser: userReply.nullish(),
		type: text.nullish(),
		memoComment: userNotificationMemoCommentPayloadReply.nullish(),
		memoMention: userNotificationMemoMentionPayloadReply.nullish(),
		spaceInvitation: userNotificationSpaceInvitationPayloadReply.nullish(),
		status: text.nullish(),
		createTime: text.nullish(),
	}),
	'notifications.delete': z.null(),
	'invitations.listMine': z.looseObject({
		spaceInvitations: z.array(spaceInvitationReply).nullish(),
		nextPageToken: text.nullish(),
	}),
	'users.listStats': z.looseObject({ userStats: z.array(userStatsReply) }),
	'user.getUsage': userUsageReply,
	'views.list': z.looseObject({ memoViews: z.array(memoViewReply) }),
	'views.create': z.looseObject({
		name: text,
		title: text.nullish(),
		filter: text.nullish(),
		icon: memoViewIconReply.nullish(),
	}),
	'views.get': memoViewReply,
	'views.update': z.looseObject({
		name: text,
		title: text.nullish(),
		filter: text.nullish(),
		icon: memoViewIconReply.nullish(),
	}),
	'views.delete': z.null(),
	'views.reorder': z.looseObject({ memoViews: z.array(memoViewReply) }),
	'webhooks.list': z.looseObject({ webhooks: z.array(userWebhookReply) }),
	'webhooks.create': z.looseObject({
		name: text,
		displayName: text.nullish(),
		url: text.nullish(),
		signingSecretSet: flag.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
	}),
	'webhooks.update': z.looseObject({
		name: text,
		displayName: text.nullish(),
		url: text.nullish(),
		signingSecretSet: flag.nullish(),
		createTime: text.nullish(),
		updateTime: text.nullish(),
	}),
	'webhooks.delete': z.null(),
	'users.getStats': userStatsReply,
	'users.getMany': z.looseObject({ users: z.array(userReply) }),
	'attachments.download': FileOutputSchema,
};
