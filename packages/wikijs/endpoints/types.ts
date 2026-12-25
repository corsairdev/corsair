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
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const color = z
	.string()
	.regex(
		/^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i,
		'Give a color such as #ff0000',
	);
const side = z.number().int().min(1).max(65535);
const place = z.number().int().min(0).max(65535);
const edge = z.number().int().min(0).max(4096);
const area = { left: place, top: place, width: side, height: side };

const pageEditSubmissionReply = z.looseObject({
	id: id.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	isStale: flag.nullish(),
	page: z
		.looseObject({
			id: id.nullish(),
			path: text.nullish(),
			title: text.nullish(),
			locale: text.nullish(),
		})
		.nullish(),
	author: z
		.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			isGuest: flag.nullish(),
		})
		.nullish(),
});
const assetReply = z.looseObject({
	id: id.nullish(),
	fileName: text.nullish(),
	fileExt: text.nullish(),
	kind: text.nullish(),
	mimeType: text.nullish(),
	fileSize: count.nullish(),
	folderPath: text.nullish(),
	locale: text.nullish(),
	title: text.nullish(),
	hasPreview: flag.nullish(),
	width: count.nullish(),
	height: count.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const commentAnchorReply = z.looseObject({
	exact: text.nullish(),
	prefix: text.nullish(),
	suffix: text.nullish(),
	heading: text.nullish(),
	offset: count.nullish(),
});
const commentAnnotationReply = z.looseObject({
	id: id.nullish(),
	commentId: id.nullish(),
	position: count.nullish(),
	note: text.nullish(),
	anchor: commentAnchorReply.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	resolvedAt: text.nullish(),
	resolvedById: id.nullish(),
	resolvedByName: text.nullish(),
});
const commentReply = z.looseObject({
	id: id.nullish(),
	parentId: id.nullish(),
	content: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	authorId: id.nullish(),
	authorName: text.nullish(),
	authorHasAvatar: flag.nullish(),
	authorHandle: text.nullish(),
	isGuest: flag.nullish(),
	isDeleted: flag.nullish(),
	annotations: z.array(commentAnnotationReply).nullish(),
	statusChange: z
		.looseObject({ from: text.nullish(), to: text.nullish() })
		.nullish(),
});
const mentionTargetReply = z.looseObject({
	handle: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
});
const authoredCommentReply = z.looseObject({
	id: id.nullish(),
	parentId: id.nullish(),
	excerpt: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	annotationCount: count.nullish(),
	pageId: id.nullish(),
	pageTitle: text.nullish(),
	pagePath: text.nullish(),
	pageLocale: text.nullish(),
});
const feedbackIdeaReply = z.looseObject({
	id: id.nullish(),
	path: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	status: text.nullish(),
	categories: z.array(text).nullish(),
	tags: z.array(text).nullish(),
	upvotes: count.nullish(),
	viewerVoted: flag.nullish(),
	commentsCount: count.nullish(),
	authorId: id.nullish(),
	authorName: text.nullish(),
	createdAt: text.nullish(),
	lastActivityAt: text.nullish(),
});
const feedbackIdeaStatusReply = z.looseObject({
	status: text.nullish(),
	updatedAt: text.nullish(),
	updatedById: id.nullish(),
	updatedByName: text.nullish(),
	commentId: id.nullish(),
});
const glossaryTermSummaryReply = z.looseObject({
	id: id.nullish(),
	term: text.nullish(),
	expansion: text.nullish(),
	aliases: z.array(text).nullish(),
	category: text.nullish(),
	caseSensitive: flag.nullish(),
	autoLink: flag.nullish(),
});
const notificationReply = z.looseObject({
	id: id.nullish(),
	category: text.nullish(),
	variant: text.nullish(),
	count: count.nullish(),
	pageId: id.nullish(),
	commentId: id.nullish(),
	actorId: id.nullish(),
	data: map.nullish(),
	isRead: flag.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const pageLocaleRelationReply = z.looseObject({
	locale: text.nullish(),
	path: text.nullish(),
	title: text.nullish(),
});
const pageRatingSummaryReply = z.looseObject({
	mode: text.nullish(),
	count: count.nullish(),
	average: count.nullish(),
	up: count.nullish(),
	down: count.nullish(),
});
const lifecycleBannerReply = z.looseObject({
	message: text.nullish(),
	icon: text.nullish(),
	ruleId: id.nullish(),
	setAt: text.nullish(),
});
const lifecycleActionReply = z.looseObject({
	kind: text.nullish(),
	message: text.nullish(),
	icon: text.nullish(),
	path: text.nullish(),
	tags: z.array(text).nullish(),
	after: count.nullish(),
});
const lifecycleRuleReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	trigger: text.nullish(),
	triggerDays: count.nullish(),
	actions: z.array(lifecycleActionReply).nullish(),
	authorId: id.nullish(),
	authorName: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	lastFiredAt: text.nullish(),
	fireCount: count.nullish(),
	lastOutcome: z
		.looseObject({
			status: text.nullish(),
			message: text.nullish(),
			at: text.nullish(),
		})
		.nullish(),
});
const userLookupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	handle: text.nullish(),
	hasAvatar: flag.nullish(),
});
const groupLookupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
});
const pageOwnershipReply = z.looseObject({
	mode: text.nullish(),
	users: z.array(userLookupReply).nullish(),
	groups: z.array(groupLookupReply).nullish(),
});
const pageReply = z.looseObject({
	id: id.nullish(),
	path: text.nullish(),
	hash: text.nullish(),
	alias: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	icon: text.nullish(),
	iconColor: text.nullish(),
	locale: text.nullish(),
	editor: text.nullish(),
	convertibleTo: z.array(text).nullish(),
	contentType: text.nullish(),
	publishState: text.nullish(),
	publishStartDate: text.nullish(),
	publishEndDate: text.nullish(),
	isBrowsable: flag.nullish(),
	isSearchable: flag.nullish(),
	hasPassword: flag.nullish(),
	isLocked: flag.nullish(),
	isEditLocked: flag.nullish(),
	isTemplate: flag.nullish(),
	relations: z.array(map).nullish(),
	localeRelations: z.array(pageLocaleRelationReply).nullish(),
	tags: z.array(text).nullish(),
	toc: z.array(map).nullish(),
	render: text.nullish(),
	content: text.nullish(),
	allowBacklinks: flag.nullish(),
	allowComments: flag.nullish(),
	allowContributions: flag.nullish(),
	allowGlossaryLinks: flag.nullish(),
	allowRatings: flag.nullish(),
	commentsCount: count.nullish(),
	rating: pageRatingSummaryReply.nullish(),
	showLastEditedBy: flag.nullish(),
	showSidebar: flag.nullish(),
	showTags: flag.nullish(),
	showToc: flag.nullish(),
	tocDepth: z
		.looseObject({ min: count.nullish(), max: count.nullish() })
		.nullish(),
	scriptJsLoad: text.nullish(),
	scriptJsUnload: text.nullish(),
	scriptCss: text.nullish(),
	navigationId: id.nullish(),
	navigationMode: text.nullish(),
	authorId: id.nullish(),
	authorName: text.nullish(),
	authorHasAvatar: flag.nullish(),
	editedVia: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	blog: z
		.looseObject({ path: text.nullish(), title: text.nullish() })
		.nullish(),
	feedback: z
		.looseObject({
			board: z
				.looseObject({
					path: text.nullish(),
					title: text.nullish(),
					voting: flag.nullish(),
					acceptsIdeas: flag.nullish(),
					submitterCategories: flag.nullish(),
					categories: z
						.array(
							z.looseObject({ tag: text.nullish(), label: text.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
			status: text.nullish(),
			statusUpdatedAt: text.nullish(),
			statusUpdatedBy: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
			statusCommentId: id.nullish(),
			submittedBy: z
				.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					hasAvatar: flag.nullish(),
				})
				.nullish(),
			canSetStatus: flag.nullish(),
			canEditOwn: flag.nullish(),
		})
		.nullish(),
	lifecycleBanner: lifecycleBannerReply.nullish(),
	lifecycleRules: z.array(lifecycleRuleReply).nullish(),
	ownership: pageOwnershipReply.nullish(),
	viewer: z
		.looseObject({
			canMarkReviewed: flag.nullish(),
			permissions: z.array(text).nullish(),
			canWriteOnSite: flag.nullish(),
			canSuggestEdits: flag.nullish(),
			hasOpenSuggestion: flag.nullish(),
			canReview: flag.nullish(),
			isWatching: flag.nullish(),
			rating: count.nullish(),
			unreadNotifications: z.array(text).nullish(),
			pendingSubmissions: z.array(pageEditSubmissionReply).nullish(),
		})
		.nullish(),
});
const includedPageReply = z.looseObject({
	path: text.nullish(),
	locale: text.nullish(),
	title: text.nullish(),
	isLocked: flag.nullish(),
	render: text.nullish(),
});
const pageHistoryEntryReply = z.looseObject({
	id: id.nullish(),
	action: text.nullish(),
	changedFields: z.array(text).nullish(),
	reason: text.nullish(),
	via: text.nullish(),
	versionDate: text.nullish(),
	path: text.nullish(),
	title: text.nullish(),
	author: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
});
const treeItemReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	depth: count.nullish(),
	folderPath: text.nullish(),
	fileName: text.nullish(),
	title: text.nullish(),
	tags: z.array(text).nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	childrenCount: count.nullish(),
	hue: count.nullish(),
	isAncestor: flag.nullish(),
	fileSize: count.nullish(),
	fileExt: text.nullish(),
	mimeType: text.nullish(),
	width: count.nullish(),
	height: count.nullish(),
	editor: text.nullish(),
	description: text.nullish(),
	isFeedbackIdea: flag.nullish(),
});
const listedPageReply = z.looseObject({
	id: id.nullish(),
	path: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	icon: text.nullish(),
	iconColor: text.nullish(),
	tags: z.array(text).nullish(),
	updatedAt: text.nullish(),
});
const folderReply = z.looseObject({
	id: id.nullish(),
	folderPath: text.nullish(),
	fileName: text.nullish(),
	title: text.nullish(),
	locale: text.nullish(),
	childrenCount: count.nullish(),
	hue: count.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const watchedPageReply = z.looseObject({
	pageId: id.nullish(),
	path: text.nullish(),
	locale: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	icon: text.nullish(),
	updatedAt: text.nullish(),
	watchedAt: text.nullish(),
});

export const wikijsEndpointInputSchemas = {
	'approvals.list': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
	}),
	'approvals.get': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		submissionId: z
			.uuid()
			.describe('Id of the suggestion, from approvals.list'),
	}),
	'approvals.approve': z
		.strictObject({
			siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
			submissionId: z
				.uuid()
				.describe('Id of the suggestion, from approvals.list'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe(
					'What to write to the page. Left out, the suggestion as it is',
				),
			html: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The same text as HTML, which is what readers see. Left out, Wiki.js makes it from content. It is only taken together with content',
				),
		})
		.refine(
			(value) => value.html === undefined || value.content !== undefined,
			'html needs the content it was made from',
		),
	'approvals.reject': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		submissionId: z
			.uuid()
			.describe('Id of the suggestion, from approvals.list'),
	}),
	'approvals.listForPage': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.getMySuggestion': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		withContent: z
			.boolean()
			.optional()
			.describe('true also gives the text as it was written'),
	}),
	'pages.suggestEdit': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		content: z
			.string()
			.min(1)
			.max(1048576)
			.describe(
				'The whole text of the page as you suggest it, not only the change',
			),
	}),
	'files.get': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		assetId: z.uuid().describe('Id of the file, from folders.listContents'),
	}),
	'files.update': z
		.strictObject({
			siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
			assetId: z.uuid().describe('Id of the file, from folders.listContents'),
			fileName: z
				.string()
				.min(3)
				.max(255)
				.optional()
				.describe('New name with its ending'),
			folderPath: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Path of the folder to move it to. Empty text is the top level. A folder that is missing is made',
				),
			locale: z
				.string()
				.min(1)
				.max(10)
				.optional()
				.describe('Language to move it to'),
		})
		.refine(
			({ siteId: _s, assetId: _a, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'files.delete': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		assetId: z.uuid().describe('Id of the file, from folders.listContents'),
	}),
	'files.download': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		assetId: z.uuid().describe('Id of the file, from folders.listContents'),
	}),
	'files.editImage': z
		.strictObject({
			siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
			assetId: z.uuid().describe('Id of the file, from folders.listContents'),
			operations: z
				.array(
					z.discriminatedUnion('op', [
						z.strictObject({
							op: z.literal('rotate'),
							angle: z
								.number()
								.min(-360)
								.max(360)
								.describe('Degrees, clockwise'),
							background: color
								.optional()
								.describe('Color of the corners. Left out, transparent'),
						}),
						z.strictObject({
							op: z.literal('flip').describe('Turns it upside down'),
						}),
						z.strictObject({ op: z.literal('flop').describe('Mirrors it') }),
						z.strictObject({
							op: z.literal('crop').describe('Keeps only this area'),
							...area,
						}),
						z.strictObject({
							op: z.literal('resize').describe('Only to a smaller size'),
							width: side,
							height: side,
						}),
						z.strictObject({
							op: z.literal('extend').describe('Adds a border'),
							top: edge,
							right: edge,
							bottom: edge,
							left: edge,
							background: color,
						}),
						z.strictObject({
							op: z.literal('redact').describe('Hides this area'),
							...area,
							style: z.enum(['fill', 'pixelate', 'blur']),
							color: color.optional().describe('For fill'),
							size: z
								.number()
								.int()
								.min(1)
								.max(100)
								.optional()
								.describe('Size of the blocks for pixelate, strength for blur'),
						}),
					]),
				)
				.min(1)
				.max(100)
				.describe('What to do, in this order. Sizes and places are in pixels'),
			mode: z
				.enum(['replace', 'saveAs'])
				.describe(
					'replace writes over the image, on every page that shows it, and the old one is gone for good. saveAs makes another file, but replaces a file with that name when the site is set to overwrite',
				),
			fileName: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('Name of the new file with its ending, for saveAs'),
			quality: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Quality for JPEG and WebP. Left out, 85'),
			adjust: z
				.strictObject({
					brightness: z.number().min(0).max(2).optional(),
					contrast: z.number().min(0).max(2).optional(),
					saturation: z.number().min(0).max(2).optional(),
					grayscale: z.boolean().optional(),
					sharpen: z.boolean().optional(),
				})
				.optional()
				.describe('Colors. 1 changes nothing'),
			unchangedSince: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'updatedAt of the image as you saw it. A newer one is not changed',
				),
		})
		.refine(
			(value) => (value.mode === 'saveAs') === (value.fileName !== undefined),
			'fileName goes with saveAs, and only with it',
		),
	'files.upload': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		fileName: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Name with its ending. Wiki.js can change it, so use the name and id of the reply',
			),
		folderId: id
			.optional()
			.describe('Folder to put it in, by its id. It wins over folderPath'),
		folderPath: z
			.string()
			.min(1)
			.max(2048)
			.optional()
			.describe(
				'Folder to put it in, by its path. One that is missing is made. Without it and folderId, the top level',
			),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language of the site, such as en. Left out, its main one'),
		file: FileInputSchema.describe(
			'The file. The server sets the largest size, 10 MB at first',
		),
	}),
	'blogs.listPosts': z
		.strictObject({
			siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
			path: z.string().min(1).max(2048).describe('Path of the blog'),
			locale: z
				.string()
				.min(1)
				.max(10)
				.optional()
				.describe('Language of the site, such as en. Left out, its main one'),
			tag: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('Only posts with this tag'),
			year: z
				.number()
				.int()
				.min(1)
				.max(9999)
				.optional()
				.describe('Only posts of this year'),
			month: z
				.number()
				.int()
				.min(1)
				.max(12)
				.optional()
				.describe('Only posts of this month. Needs year'),
			page: z.number().int().min(1).optional().describe('Page number, from 1'),
		})
		.refine(
			(value) => value.month === undefined || value.year !== undefined,
			'month needs year',
		),
	'comments.list': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'comments.create': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		content: z
			.string()
			.max(8000)
			.regex(/\S\s*\S/, 'Give at least two characters')
			.describe(
				'The comment, as Markdown. @ and a handle from comments.findUsers mentions a person',
			),
		parentId: z.uuid().optional().describe('Comment to answer'),
	}),
	'users.listComments': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		userId: z.uuid().describe('Id of the user, such as authorId of a page'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 25'),
	}),
	'comments.update': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		commentId: z.uuid().describe('Id of the comment, from comments.list'),
		content: z
			.string()
			.max(8000)
			.regex(/\S\s*\S/, 'Give at least two characters')
			.describe(
				'The comment, as Markdown. @ and a handle from comments.findUsers mentions a person',
			),
	}),
	'comments.delete': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		commentId: z.uuid().describe('Id of the comment, from comments.list'),
		withReplies: z
			.boolean()
			.optional()
			.describe(
				'true also deletes the replies under it, which needs the right to manage comments. Left out, a comment with replies stays as an empty placeholder',
			),
	}),
	'annotations.update': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		annotationId: z
			.uuid()
			.describe('Id of the annotation, from the comment in comments.list'),
		note: z
			.string()
			.max(2000)
			.regex(/\S/)
			.describe('The new note, as Markdown'),
	}),
	'annotations.delete': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		annotationId: z
			.uuid()
			.describe('Id of the annotation, from the comment in comments.list'),
	}),
	'annotations.setResolved': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		annotationId: z
			.uuid()
			.describe('Id of the annotation, from the comment in comments.list'),
		resolved: z
			.boolean()
			.describe('true marks it as done, false opens it again'),
	}),
	'comments.findUsers': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		q: z
			.string()
			.min(1)
			.max(64)
			.optional()
			.describe('Part of a name or handle. Left out, the first few'),
	}),
	'feedback.listIdeas': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		path: z.string().min(1).max(2048).describe('Path of the board'),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language of the site, such as en. Left out, its main one'),
		q: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('Words to look for in the ideas'),
		sort: z
			.enum(['top', 'newest', 'recent', 'trending'])
			.optional()
			.describe('Order. Left out, the one of the board'),
		status: z
			.array(
				z.enum([
					'open',
					'underReview',
					'planned',
					'inProgress',
					'completed',
					'closed',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Only ideas in these states. Left out, closed ones are not shown, and completed ones not when sorted by top',
			),
		category: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('One category tag, or none for ideas without one'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
	}),
	'feedback.setStatus': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		status: z
			.enum([
				'open',
				'underReview',
				'planned',
				'inProgress',
				'completed',
				'closed',
			])
			.describe('New state'),
		comment: z
			.string()
			.max(8000)
			.regex(/\S/)
			.optional()
			.describe('Comment to post with it, as Markdown'),
	}),
	'glossary.list': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		locale: z.string().min(1).max(10).describe('Language, such as en'),
	}),
	'glossary.create': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		locale: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Language the term is in, such as en. It cannot be changed later',
			),
		term: z.string().min(1).max(255).describe('Name of the term'),
		expansion: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('The full form, when the term is short for something'),
		definition: z
			.string()
			.max(10000)
			.optional()
			.describe('What it means, as Markdown'),
		aliases: z
			.array(z.string().min(1).max(255))
			.max(50)
			.optional()
			.describe('Other forms of the name'),
		relatedTerms: z
			.array(z.uuid())
			.max(50)
			.optional()
			.describe(
				'Ids of related terms, which glossary.get gives as records. Each of them shows this one as well',
			),
		documentationPath: z
			.string()
			.max(255)
			.regex(
				/^\/?[\p{L}\p{M}\p{N}\s_/-]*[\p{L}\p{N}][\p{L}\p{M}\p{N}\s_/-]*$/u,
				'Only letters, numbers, spaces, _, - and / can be in a path',
			)
			.optional()
			.describe(
				'Path of the page about it, which glossary.get gives as documentation.path',
			),
		documentationLabel: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'Text of the link to that page, which glossary.get gives as documentation.label',
			),
		references: z
			.array(
				z.strictObject({
					url: z.url({ protocol: /^https?$/ }).max(2048),
					label: z.string().min(1).max(255).optional(),
				}),
			)
			.max(20)
			.optional()
			.describe('Links to other sites'),
		category: z.string().min(1).max(255).optional().describe('Category'),
		caseSensitive: z
			.boolean()
			.optional()
			.describe(
				'true matches the name in pages only with the same capital letters. Left out, false',
			),
		autoLink: z
			.boolean()
			.optional()
			.describe(
				'false does not link the term in the text of pages. Left out, true',
			),
	}),
	'glossary.listCategories': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		locale: z.string().min(1).max(10).describe('Language, such as en'),
	}),
	'glossary.findByName': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		locale: z.string().min(1).max(10).describe('Language, such as en'),
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Name of the term, or one of its aliases'),
	}),
	'glossary.get': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		termId: z.uuid().describe('Id of the term, from glossary.list'),
	}),
	'glossary.update': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		termId: z.uuid().describe('Id of the term, from glossary.list'),
		term: z.string().min(1).max(255).describe('Name of the term'),
		expansion: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('The full form, when the term is short for something'),
		definition: z
			.string()
			.max(10000)
			.optional()
			.describe('What it means, as Markdown'),
		aliases: z
			.array(z.string().min(1).max(255))
			.max(50)
			.optional()
			.describe('Other forms of the name'),
		relatedTerms: z
			.array(z.uuid())
			.max(50)
			.optional()
			.describe(
				'Ids of related terms, which glossary.get gives as records. Each of them shows this one as well',
			),
		documentationPath: z
			.string()
			.max(255)
			.regex(
				/^\/?[\p{L}\p{M}\p{N}\s_/-]*[\p{L}\p{N}][\p{L}\p{M}\p{N}\s_/-]*$/u,
				'Only letters, numbers, spaces, _, - and / can be in a path',
			)
			.optional()
			.describe(
				'Path of the page about it, which glossary.get gives as documentation.path',
			),
		documentationLabel: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'Text of the link to that page, which glossary.get gives as documentation.label',
			),
		references: z
			.array(
				z.strictObject({
					url: z.url({ protocol: /^https?$/ }).max(2048),
					label: z.string().min(1).max(255).optional(),
				}),
			)
			.max(20)
			.optional()
			.describe('Links to other sites'),
		category: z.string().min(1).max(255).optional().describe('Category'),
		caseSensitive: z
			.boolean()
			.optional()
			.describe(
				'true matches the name in pages only with the same capital letters. Left out, false',
			),
		autoLink: z
			.boolean()
			.optional()
			.describe(
				'false does not link the term in the text of pages. Left out, true',
			),
		expectedUpdatedAt: z.iso
			.datetime({ offset: true })
			.describe(
				'updatedAt from glossary.get. If somebody changed the term since, nothing is saved',
			),
	}),
	'glossary.delete': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		termId: z.uuid().describe('Id of the term, from glossary.list'),
	}),
	'navigation.getMenu': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		navId: z.uuid().describe('Id of the menu, from navigationId of a page'),
		full: z
			.boolean()
			.optional()
			.describe(
				'true also gives items that only other groups see, which needs the right to manage navigation',
			),
	}),
	'notifications.list': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		cursor: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe('next of the page before'),
		unread: z.boolean().optional().describe('true gives only unread ones'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100'),
	}),
	'notifications.countUnread': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
	}),
	'notifications.markRead': z
		.strictObject({
			siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
			ids: z
				.array(z.uuid())
				.min(1)
				.max(500)
				.optional()
				.describe('Ids from notifications.list'),
			pageId: z.uuid().optional().describe('Those about this page'),
			categories: z
				.array(
					z.enum([
						'watchedPage',
						'watchedPageComment',
						'commentReply',
						'mention',
						'feedbackStatus',
						'reviewRequested',
						'pageLifecycle',
						'pageCreated',
						'pageDeleted',
						'dataRoomExpiry',
					]),
				)
				.min(1)
				.optional()
				.describe('Those of these kinds'),
		})
		.refine(
			(value) => value.ids || value.pageId || value.categories,
			'Give ids, pageId or categories',
		),
	'notifications.markAllRead': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
	}),
	'notifications.dismiss': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		notificationId: z
			.uuid()
			.describe('Id of the notification, from notifications.list'),
	}),
	'pages.create': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		path: z
			.string()
			.max(255)
			.regex(
				/^\/?[\p{L}\p{M}\p{N}\s_/-]*[\p{L}\p{N}][\p{L}\p{M}\p{N}\s_/-]*$/u,
				'Only letters, numbers, spaces, _, - and / can be in a path',
			)
			.describe(
				'Where the page goes, such as recipes/pasta. Wiki.js writes it in small letters, with - for spaces. Folders that are missing are made',
			),
		title: z.string().min(1).max(255).describe('Title'),
		content: z.string().min(1).describe('The text, as the editor writes it'),
		editor: z
			.enum(['markdown', 'visual', 'asciidoc'])
			.optional()
			.describe(
				'How the text is written. Left out, markdown. visual is Markdown as well, opened in the visual editor',
			),
		html: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The same text as HTML, which is what readers see. Left out, Wiki.js makes it from content. It is only taken together with content',
			),
		description: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('Short text shown under the title'),
		tags: z
			.array(z.string().min(1).max(255))
			.min(1)
			.optional()
			.describe('Tags, which need the right to set them'),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language of the site, such as en. Left out, its main one'),
		alias: z
			.string()
			.max(255)
			.regex(/^[\w-]*$/, 'Only letters, numbers, _ and - can be in an alias')
			.optional()
			.describe('Short name for a link'),
		isBrowsable: z
			.boolean()
			.optional()
			.describe('false leaves the page out of the menus that list pages'),
		isSearchable: z
			.boolean()
			.optional()
			.describe('false leaves the page out of the search'),
		allowComments: z
			.boolean()
			.optional()
			.describe('false turns off comments on this page'),
	}),
	'pages.search': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		query: z
			.string()
			.min(1)
			.max(2048)
			.optional()
			.describe(
				'Words to look for. Quotes keep words together, or allows either side, and a minus in front leaves a word out. Left out, only the filters count',
			),
		path: z
			.string()
			.min(1)
			.max(2048)
			.optional()
			.describe('Only pages whose path starts with this'),
		locales: z
			.array(z.string().regex(/^[\w-]+$/, 'Give one language'))
			.min(1)
			.optional()
			.describe('Languages, such as en. Left out, all'),
		tags: z
			.array(
				z
					.string()
					.regex(/^\s*[^\s,][^,]*$/, 'Give one tag')
					.max(255),
			)
			.min(1)
			.optional()
			.describe(
				'Only entries with these tags, all of them unless tagsMatch says any',
			),
		tagsMatch: z
			.enum(['all', 'any'])
			.optional()
			.describe(
				'all wants every tag on the page, any wants one of them. Left out, all',
			),
		editor: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('Only pages of this editor, such as markdown'),
		publishState: z
			.enum(['draft', 'published', 'scheduled'])
			.optional()
			.describe(
				'Only pages in this state. Drafts are found by people who may edit them',
			),
		creatorId: z.uuid().optional().describe('Only pages this user made'),
		authorId: z.uuid().optional().describe('Only pages this user changed last'),
		orderBy: z
			.enum(['relevancy', 'id', 'path', 'title', 'createdAt', 'updatedAt'])
			.optional()
			.describe('What to sort by'),
		orderByDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc or desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 25'),
	}),
	'pages.listTemplates': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language of the site, such as en. Left out, its main one'),
	}),
	'pages.readByPath': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		path: z
			.string()
			.min(1)
			.max(2048)
			.describe(
				'Path of the page, such as recipes/pasta. home is the front page',
			),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language of the site, such as en. Left out, its main one'),
	}),
	'pages.listTranslations': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		path: z
			.string()
			.min(1)
			.max(2048)
			.describe('Path of the page, such as recipes/pasta'),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language of the site, such as en. Left out, its main one'),
	}),
	'pages.get': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		withContent: z
			.boolean()
			.optional()
			.describe('true also gives the text as it was written'),
	}),
	'pages.update': z
		.strictObject({
			siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
			pageId: z.uuid().describe('Id of the page'),
			title: z.string().min(1).max(255).optional().describe('Title'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The whole new text, as the editor of the page writes it. It replaces the old one',
				),
			html: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The same text as HTML, which is what readers see. Left out, Wiki.js makes it from content. It is only taken together with content',
				),
			description: z
				.string()
				.max(255)
				.optional()
				.describe('Short text shown under the title. Empty text removes it'),
			tags: z
				.array(z.string().min(1).max(255))
				.optional()
				.describe(
					'All tags the page should have. An empty list removes them all',
				),
			alias: z
				.string()
				.max(255)
				.regex(/^[\w-]*$/, 'Only letters, numbers, _ and - can be in an alias')
				.optional()
				.describe('Short name for a link. Empty text removes it'),
			isBrowsable: z
				.boolean()
				.optional()
				.describe('false leaves the page out of the menus that list pages'),
			isSearchable: z
				.boolean()
				.optional()
				.describe('false leaves the page out of the search'),
			allowComments: z
				.boolean()
				.optional()
				.describe('false turns off comments on this page'),
			reasonForChange: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('Why it changed, for the history of the page'),
		})
		.refine(
			({ siteId: _s, pageId: _p, reasonForChange: _r, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) => value.html === undefined || value.content !== undefined,
			'html needs the content it was made from',
		),
	'pages.updateDraft': z
		.strictObject({
			siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
			pageId: z.uuid().describe('Id of the page'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The whole new text, as the editor of the page writes it. It replaces the old one',
				),
			html: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The same text as HTML, which is what readers see. Left out, Wiki.js makes it from content. It is only taken together with content',
				),
			description: z
				.string()
				.max(255)
				.optional()
				.describe('Short text shown under the title. Empty text removes it'),
			tags: z
				.array(z.string().min(1).max(255))
				.optional()
				.describe(
					'All tags the page should have. An empty list removes them all',
				),
			alias: z
				.string()
				.max(255)
				.regex(/^[\w-]*$/, 'Only letters, numbers, _ and - can be in an alias')
				.optional()
				.describe('Short name for a link. Empty text removes it'),
			isBrowsable: z
				.boolean()
				.optional()
				.describe('false leaves the page out of the menus that list pages'),
			isSearchable: z
				.boolean()
				.optional()
				.describe('false leaves the page out of the search'),
			allowComments: z
				.boolean()
				.optional()
				.describe('false turns off comments on this page'),
			reasonForChange: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('Why it changed, for the history of the page'),
		})
		.refine(
			({ siteId: _s, pageId: _p, reasonForChange: _r, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) => value.html === undefined || value.content !== undefined,
			'html needs the content it was made from',
		),
	'pages.publish': z
		.strictObject({
			siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
			pageId: z.uuid().describe('Id of the page'),
			publishStartDate: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'When readers can see it from. A page that is live is hidden until then',
				),
			publishEndDate: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'When readers can no longer see it. It has to be in the future',
				),
		})
		.refine(
			(value) =>
				!value.publishStartDate ||
				!value.publishEndDate ||
				Date.parse(value.publishStartDate) < Date.parse(value.publishEndDate),
			'publishEndDate has to be after publishStartDate',
		)
		.refine(
			(value) =>
				!value.publishEndDate || Date.parse(value.publishEndDate) > Date.now(),
			'publishEndDate is in the past, which would hide the page',
		),
	'pages.unpublish': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.delete': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.move': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		path: z
			.string()
			.max(255)
			.regex(
				/^\/?[\p{L}\p{M}\p{N}\s_/-]*[\p{L}\p{N}][\p{L}\p{M}\p{N}\s_/-]*$/u,
				'Only letters, numbers, spaces, _, - and / can be in a path',
			)
			.describe('New path, such as recipes/italian/pasta'),
		updateLinks: z
			.boolean()
			.describe(
				'true also changes the pages that link to the old address, where you may edit them. false leaves those links broken',
			),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language to move it to. Left out, it stays in its own'),
		title: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('New title. Left out, it stays'),
	}),
	'pages.render': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.lock': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.unlock': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.listDeleted': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		locale: z.string().min(1).max(10).describe('Language, such as en'),
	}),
	'pages.restore': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		versionId: z.uuid().describe('versionId of the page in pages.listDeleted'),
		path: z
			.string()
			.max(255)
			.regex(
				/^\/?[\p{L}\p{M}\p{N}\s_/-]*[\p{L}\p{N}][\p{L}\p{M}\p{N}\s_/-]*$/u,
				'Only letters, numbers, spaces, _, - and / can be in a path',
			)
			.optional()
			.describe('Where to put it. Left out, where it was'),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language to restore it to. Left out, the one it had'),
		title: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('New title. Left out, the one it had'),
	}),
	'pages.listVersions': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.getVersion': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		versionId: z.uuid().describe('Id of the version, from pages.listVersions'),
	}),
	'pages.findByAlias': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		alias: segment.describe('Short name of the page'),
	}),
	'pages.getPath': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.listBacklinks': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.listLinks': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.listBrokenLinks': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
	}),
	'pages.markReviewed': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.rate': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
		value: z
			.number()
			.int()
			.min(-1)
			.max(5)
			.refine((value) => value !== 0)
			.describe(
				'1 or -1 where the site uses thumbs, 1 to 5 where it uses stars. features.ratingsMode in sites.getCurrent says which. An idea takes only 1',
			),
	}),
	'pages.removeRating': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'sites.getCurrent': z.strictObject({}),
	'tags.list': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('Records on one page, up to 5000. Left out, 1000'),
	}),
	'folders.listContents': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		parentId: z
			.uuid()
			.optional()
			.describe('Folder to list, by its id. It wins over parentPath'),
		parentPath: z
			.string()
			.min(1)
			.max(2048)
			.optional()
			.describe(
				'Folder to list, by its path such as recipes/italian. Without it and parentId, the top level',
			),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Only this language, such as en. Left out, all'),
		types: z
			.array(z.enum(['folder', 'page', 'asset']))
			.min(1)
			.optional()
			.describe('Only these kinds'),
		tags: z
			.array(
				z
					.string()
					.regex(/^\s*[^\s,][^,]*$/, 'Give one tag')
					.max(255),
			)
			.min(1)
			.optional()
			.describe('Only entries with all of these tags'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000. Left out, 1000'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to skip, for the next page'),
		orderBy: z
			.enum(['createdAt', 'fileName', 'title', 'updatedAt'])
			.optional()
			.describe('What to sort by'),
		orderByDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc or desc'),
		depth: z
			.number()
			.int()
			.min(0)
			.max(10)
			.optional()
			.describe(
				'How many folder levels below it to include. 0 is the folder itself',
			),
	}),
	'pages.list': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		path: z
			.string()
			.min(1)
			.max(2048)
			.optional()
			.describe('Path of the folder, such as recipes. Left out, the top level'),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language of the site, such as en. Left out, its main one'),
		tags: z
			.array(
				z
					.string()
					.regex(/^\s*[^\s,][^,]*$/, 'Give one tag')
					.max(255),
			)
			.min(1)
			.optional()
			.describe('Only entries with all of these tags'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000. Left out, 10'),
		orderBy: z
			.enum(['createdAt', 'fileName', 'title', 'updatedAt'])
			.optional()
			.describe('What to sort by'),
		orderByDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc or desc'),
		depth: z
			.number()
			.int()
			.min(0)
			.max(10)
			.optional()
			.describe(
				'How many folder levels below it to include. 0 is the folder itself',
			),
	}),
	'folders.get': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		folderId: z.uuid().describe('Id of the folder, from folders.listContents'),
	}),
	'folders.rename': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		folderId: z.uuid().describe('Id of the folder, from folders.listContents'),
		pathName: z
			.string()
			.max(255)
			.regex(
				/^[\p{L}\p{M}\p{N}\s_-]*[\p{L}\p{N}][\p{L}\p{M}\p{N}\s_-]*$/u,
				'Only letters, numbers, spaces, _ and - can be in a folder name',
			)
			.describe(
				'Name in the address. Wiki.js writes it in small letters, with - for spaces',
			),
		title: z.string().min(1).max(255).describe('Name to show'),
	}),
	'folders.delete': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		folderId: z.uuid().describe('Id of the folder, from folders.listContents'),
	}),
	'folders.create': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pathName: z
			.string()
			.max(255)
			.regex(
				/^[\p{L}\p{M}\p{N}\s_-]*[\p{L}\p{N}][\p{L}\p{M}\p{N}\s_-]*$/u,
				'Only letters, numbers, spaces, _ and - can be in a folder name',
			)
			.describe(
				'Name in the address. Wiki.js writes it in small letters, with - for spaces',
			),
		title: z.string().min(1).max(255).describe('Name to show'),
		parentId: z
			.uuid()
			.optional()
			.describe('Folder to make it in, by its id. It wins over parentPath'),
		parentPath: z
			.string()
			.max(2048)
			.optional()
			.describe(
				'Folder to make it in, by its path. Without it and parentId, the top level. Folders that are missing are made',
			),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language of the site, such as en. Left out, its main one'),
	}),
	'folders.move': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		folderId: z.uuid().describe('Id of the folder, from folders.listContents'),
		folderPath: z
			.string()
			.max(255)
			.describe(
				'Path of the folder to move it into. Empty text is the top level. A folder that is missing is made',
			),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language to move it to. Left out, it stays in its own'),
	}),
	'folders.duplicate': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		folderId: z.uuid().describe('Id of the folder, from folders.listContents'),
		pathName: z
			.string()
			.max(255)
			.regex(
				/^[\p{L}\p{M}\p{N}\s_-]*[\p{L}\p{N}][\p{L}\p{M}\p{N}\s_-]*$/u,
				'Only letters, numbers, spaces, _ and - can be in a folder name',
			)
			.describe(
				'Name in the address. Wiki.js writes it in small letters, with - for spaces',
			),
		title: z.string().min(1).max(255).describe('Name to show'),
		folderPath: z
			.string()
			.max(2048)
			.describe(
				'Path of the folder to copy it into. Empty text is the top level. A folder that is missing is made',
			),
		locale: z
			.string()
			.min(1)
			.max(10)
			.optional()
			.describe('Language to copy it to. Left out, its own'),
	}),
	'profile.get': z.strictObject({}),
	'profile.listGroups': z.strictObject({}),
	'users.getProfile': z.strictObject({
		userId: z.uuid().describe('Id of the user, such as authorId of a page'),
	}),
	'pages.watch': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.unwatch': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
		pageId: z.uuid().describe('Id of the page'),
	}),
	'pages.listWatched': z.strictObject({
		siteId: z.uuid().describe('Id of the site, from sites.getCurrent'),
	}),
};

export const wikijsEndpointOutputSchemas = {
	'approvals.list': z.array(pageEditSubmissionReply),
	'approvals.get': z.looseObject({
		id: id,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		isStale: flag.nullish(),
		page: z
			.looseObject({
				id: id.nullish(),
				path: text.nullish(),
				title: text.nullish(),
				locale: text.nullish(),
			})
			.nullish(),
		author: z
			.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				isGuest: flag.nullish(),
			})
			.nullish(),
		content: text.nullish(),
		pageContent: text.nullish(),
		patch: text.nullish(),
	}),
	'approvals.approve': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
	}),
	'approvals.reject': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
	}),
	'approvals.listForPage': z.looseObject({
		canReview: flag.nullish(),
		submissions: z.array(pageEditSubmissionReply),
	}),
	'pages.getMySuggestion': z.looseObject({
		canSubmit: flag.nullish(),
		isGuest: flag.nullish(),
		submission: z
			.looseObject({ id: id.nullish(), updatedAt: text.nullish() })
			.nullish(),
		content: text.nullish(),
	}),
	'pages.suggestEdit': z.looseObject({
		ok: z.literal(true),
		submission: z.looseObject({ id: id.nullish(), updatedAt: text.nullish() }),
	}),
	'files.get': z.looseObject({
		id: id,
		fileName: text.nullish(),
		fileExt: text.nullish(),
		kind: text.nullish(),
		mimeType: text.nullish(),
		fileSize: count.nullish(),
		folderPath: text.nullish(),
		locale: text.nullish(),
		title: text.nullish(),
		hasPreview: flag.nullish(),
		width: count.nullish(),
		height: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'files.update': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		asset: assetReply,
	}),
	'files.delete': z.null(),
	'files.download': FileOutputSchema,
	'files.editImage': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		asset: assetReply,
	}),
	'files.upload': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		asset: assetReply,
	}),
	'blogs.listPosts': z.looseObject({
		posts: z.array(
			z.looseObject({
				id: id.nullish(),
				path: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				icon: text.nullish(),
				tags: z.array(text).nullish(),
				publishedAt: text.nullish(),
				updatedAt: text.nullish(),
				authorId: id.nullish(),
				authorName: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pageCount: count.nullish(),
		facets: z
			.looseObject({
				tags: z
					.array(z.looseObject({ tag: text.nullish(), count: count.nullish() }))
					.nullish(),
				archive: z
					.array(
						z.looseObject({
							year: count.nullish(),
							month: count.nullish(),
							count: count.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		truncated: flag.nullish(),
	}),
	'comments.list': z.looseObject({
		comments: z.array(commentReply),
		mentions: z.array(mentionTargetReply).nullish(),
		total: count.nullish(),
	}),
	'comments.create': z.looseObject({
		id: id,
		parentId: id.nullish(),
		content: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		authorId: id.nullish(),
		authorName: text.nullish(),
		authorHasAvatar: flag.nullish(),
		authorHandle: text.nullish(),
		isGuest: flag.nullish(),
		isDeleted: flag.nullish(),
		annotations: z.array(commentAnnotationReply).nullish(),
		statusChange: z
			.looseObject({ from: text.nullish(), to: text.nullish() })
			.nullish(),
	}),
	'users.listComments': z.looseObject({
		results: z.array(authoredCommentReply),
		total: count.nullish(),
	}),
	'comments.update': z.looseObject({
		id: id,
		parentId: id.nullish(),
		content: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		authorId: id.nullish(),
		authorName: text.nullish(),
		authorHasAvatar: flag.nullish(),
		authorHandle: text.nullish(),
		isGuest: flag.nullish(),
		isDeleted: flag.nullish(),
		annotations: z.array(commentAnnotationReply).nullish(),
		statusChange: z
			.looseObject({ from: text.nullish(), to: text.nullish() })
			.nullish(),
	}),
	'comments.delete': z.looseObject({
		ok: z.literal(true),
		keptForReplies: flag,
		repliesDeleted: count.nullish(),
	}),
	'annotations.update': z.looseObject({
		id: id,
		commentId: id.nullish(),
		position: count.nullish(),
		note: text.nullish(),
		anchor: commentAnchorReply.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		resolvedAt: text.nullish(),
		resolvedById: id.nullish(),
		resolvedByName: text.nullish(),
	}),
	'annotations.delete': z.looseObject({
		ok: z.literal(true),
		commentDeleted: flag.nullish(),
		keptForReplies: flag,
	}),
	'annotations.setResolved': z.looseObject({
		id: id,
		commentId: id.nullish(),
		position: count.nullish(),
		note: text.nullish(),
		anchor: commentAnchorReply.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		resolvedAt: text.nullish(),
		resolvedById: id.nullish(),
		resolvedByName: text.nullish(),
	}),
	'comments.findUsers': z.array(mentionTargetReply),
	'feedback.listIdeas': z.looseObject({
		ideas: z.array(feedbackIdeaReply),
		total: count.nullish(),
		page: count.nullish(),
		pageCount: count.nullish(),
		sort: text.nullish(),
		statuses: z.array(text).nullish(),
		facets: z
			.looseObject({
				statuses: z
					.array(
						z.looseObject({ status: text.nullish(), count: count.nullish() }),
					)
					.nullish(),
				categories: z
					.array(
						z.looseObject({
							tag: text.nullish(),
							label: text.nullish(),
							count: count.nullish(),
						}),
					)
					.nullish(),
				uncategorized: count.nullish(),
			})
			.nullish(),
	}),
	'feedback.setStatus': z.looseObject({
		status: feedbackIdeaStatusReply,
		comment: commentReply.nullish(),
	}),
	'glossary.list': z.array(glossaryTermSummaryReply),
	'glossary.create': z.looseObject({
		id: id,
		term: text.nullish(),
		expansion: text.nullish(),
		aliases: z.array(text).nullish(),
		category: text.nullish(),
		caseSensitive: flag.nullish(),
		autoLink: flag.nullish(),
		siteId: id.nullish(),
		locale: text.nullish(),
		definition: text.nullish(),
		references: z
			.array(z.looseObject({ url: text.nullish(), label: text.nullish() }))
			.nullish(),
		relatedTerms: z
			.array(z.looseObject({ id: id.nullish(), term: text.nullish() }))
			.nullish(),
		documentation: z
			.looseObject({
				path: text.nullish(),
				label: text.nullish(),
				exists: flag.nullish(),
			})
			.nullish(),
		author: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'glossary.listCategories': z.array(text),
	'glossary.findByName': z.looseObject({ id: id }),
	'glossary.get': z.looseObject({
		id: id,
		term: text.nullish(),
		expansion: text.nullish(),
		aliases: z.array(text).nullish(),
		category: text.nullish(),
		caseSensitive: flag.nullish(),
		autoLink: flag.nullish(),
		siteId: id.nullish(),
		locale: text.nullish(),
		definition: text.nullish(),
		references: z
			.array(z.looseObject({ url: text.nullish(), label: text.nullish() }))
			.nullish(),
		relatedTerms: z
			.array(z.looseObject({ id: id.nullish(), term: text.nullish() }))
			.nullish(),
		documentation: z
			.looseObject({
				path: text.nullish(),
				label: text.nullish(),
				exists: flag.nullish(),
			})
			.nullish(),
		author: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'glossary.update': z.looseObject({
		id: id,
		term: text.nullish(),
		expansion: text.nullish(),
		aliases: z.array(text).nullish(),
		category: text.nullish(),
		caseSensitive: flag.nullish(),
		autoLink: flag.nullish(),
		siteId: id.nullish(),
		locale: text.nullish(),
		definition: text.nullish(),
		references: z
			.array(z.looseObject({ url: text.nullish(), label: text.nullish() }))
			.nullish(),
		relatedTerms: z
			.array(z.looseObject({ id: id.nullish(), term: text.nullish() }))
			.nullish(),
		documentation: z
			.looseObject({
				path: text.nullish(),
				label: text.nullish(),
				exists: flag.nullish(),
			})
			.nullish(),
		author: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'glossary.delete': z.looseObject({ ok: z.literal(true) }),
	'navigation.getMenu': z.array(
		z.looseObject({
			id: id.nullish(),
			type: text.nullish(),
			label: text.nullish(),
			icon: text.nullish(),
			target: text.nullish(),
			targetNavId: id.nullish(),
			showLink: flag.nullish(),
			openInNewWindow: flag.nullish(),
			expandByDefault: flag.nullish(),
			visibilityGroups: z.array(text).nullish(),
			children: z
				.array(
					z.looseObject({
						id: id.nullish(),
						type: text.nullish(),
						label: text.nullish(),
						icon: text.nullish(),
						target: text.nullish(),
						targetNavId: id.nullish(),
						showLink: flag.nullish(),
						openInNewWindow: flag.nullish(),
						expandByDefault: flag.nullish(),
						visibilityGroups: z.array(text).nullish(),
					}),
				)
				.nullish(),
			targetPath: text.nullish(),
			targetMissing: flag.nullish(),
			targetHasPage: flag.nullish(),
			targetPage: text.nullish(),
		}),
	),
	'notifications.list': z.looseObject({
		entries: z.array(notificationReply),
		next: text.nullish(),
	}),
	'notifications.countUnread': z.looseObject({
		unread: count.nullish(),
		latestAt: text.nullish(),
	}),
	'notifications.markRead': z.looseObject({
		ok: z.literal(true),
		updated: count,
	}),
	'notifications.markAllRead': z.looseObject({
		ok: z.literal(true),
		updated: count,
	}),
	'notifications.dismiss': z.looseObject({ ok: z.literal(true) }),
	'pages.create': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		page: pageReply,
		rendering: text.nullish(),
	}),
	'pages.search': z.looseObject({
		results: z.array(
			z.looseObject({
				id: id.nullish(),
				path: text.nullish(),
				locale: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				icon: text.nullish(),
				iconColor: text.nullish(),
				tags: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				relevancy: count.nullish(),
				highlight: text.nullish(),
			}),
		),
		totalHits: count.nullish(),
	}),
	'pages.listTemplates': z.looseObject({
		templates: z.array(
			z.looseObject({
				id: id.nullish(),
				path: text.nullish(),
				locale: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				icon: text.nullish(),
				iconColor: text.nullish(),
				editor: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
	}),
	'pages.readByPath': includedPageReply,
	'pages.listTranslations': z.looseObject({
		page: pageLocaleRelationReply.nullish(),
		relations: z.array(pageLocaleRelationReply),
	}),
	'pages.get': z.looseObject({
		id: id,
		path: text.nullish(),
		hash: text.nullish(),
		alias: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		iconColor: text.nullish(),
		locale: text.nullish(),
		editor: text.nullish(),
		convertibleTo: z.array(text).nullish(),
		contentType: text.nullish(),
		publishState: text.nullish(),
		publishStartDate: text.nullish(),
		publishEndDate: text.nullish(),
		isBrowsable: flag.nullish(),
		isSearchable: flag.nullish(),
		hasPassword: flag.nullish(),
		isLocked: flag.nullish(),
		isEditLocked: flag.nullish(),
		isTemplate: flag.nullish(),
		relations: z.array(map).nullish(),
		localeRelations: z.array(pageLocaleRelationReply).nullish(),
		tags: z.array(text).nullish(),
		toc: z.array(map).nullish(),
		render: text.nullish(),
		content: text.nullish(),
		allowBacklinks: flag.nullish(),
		allowComments: flag.nullish(),
		allowContributions: flag.nullish(),
		allowGlossaryLinks: flag.nullish(),
		allowRatings: flag.nullish(),
		commentsCount: count.nullish(),
		rating: pageRatingSummaryReply.nullish(),
		showLastEditedBy: flag.nullish(),
		showSidebar: flag.nullish(),
		showTags: flag.nullish(),
		showToc: flag.nullish(),
		tocDepth: z
			.looseObject({ min: count.nullish(), max: count.nullish() })
			.nullish(),
		scriptJsLoad: text.nullish(),
		scriptJsUnload: text.nullish(),
		scriptCss: text.nullish(),
		navigationId: id.nullish(),
		navigationMode: text.nullish(),
		authorId: id.nullish(),
		authorName: text.nullish(),
		authorHasAvatar: flag.nullish(),
		editedVia: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		blog: z
			.looseObject({ path: text.nullish(), title: text.nullish() })
			.nullish(),
		feedback: z
			.looseObject({
				board: z
					.looseObject({
						path: text.nullish(),
						title: text.nullish(),
						voting: flag.nullish(),
						acceptsIdeas: flag.nullish(),
						submitterCategories: flag.nullish(),
						categories: z
							.array(
								z.looseObject({ tag: text.nullish(), label: text.nullish() }),
							)
							.nullish(),
					})
					.nullish(),
				status: text.nullish(),
				statusUpdatedAt: text.nullish(),
				statusUpdatedBy: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				statusCommentId: id.nullish(),
				submittedBy: z
					.looseObject({
						id: id.nullish(),
						name: text.nullish(),
						hasAvatar: flag.nullish(),
					})
					.nullish(),
				canSetStatus: flag.nullish(),
				canEditOwn: flag.nullish(),
			})
			.nullish(),
		lifecycleBanner: lifecycleBannerReply.nullish(),
		lifecycleRules: z.array(lifecycleRuleReply).nullish(),
		ownership: pageOwnershipReply.nullish(),
		viewer: z
			.looseObject({
				canMarkReviewed: flag.nullish(),
				permissions: z.array(text).nullish(),
				canWriteOnSite: flag.nullish(),
				canSuggestEdits: flag.nullish(),
				hasOpenSuggestion: flag.nullish(),
				canReview: flag.nullish(),
				isWatching: flag.nullish(),
				rating: count.nullish(),
				unreadNotifications: z.array(text).nullish(),
				pendingSubmissions: z.array(pageEditSubmissionReply).nullish(),
			})
			.nullish(),
	}),
	'pages.update': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		page: pageReply,
		rendering: text.nullish(),
	}),
	'pages.updateDraft': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		page: pageReply,
		rendering: text.nullish(),
		warning: text.nullish(),
	}),
	'pages.publish': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		page: pageReply,
	}),
	'pages.unpublish': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		page: pageReply,
	}),
	'pages.delete': z.null(),
	'pages.move': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		page: pageReply,
		relinked: z
			.looseObject({
				updated: count.nullish(),
				skippedCount: count.nullish(),
				skipped: z
					.array(
						z.looseObject({
							id: id.nullish(),
							locale: text.nullish(),
							path: text.nullish(),
							title: text.nullish(),
							reason: text.nullish(),
						}),
					)
					.nullish(),
				glossary: z
					.looseObject({ updated: count.nullish(), cleared: count.nullish() })
					.nullish(),
			})
			.nullish(),
	}),
	'pages.render': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
	}),
	'pages.lock': z.looseObject({
		ok: z.literal(true),
		isEditLocked: z.literal(true),
	}),
	'pages.unlock': z.looseObject({
		ok: z.literal(true),
		isEditLocked: z.literal(false),
	}),
	'pages.listDeleted': z.array(
		z.looseObject({
			versionId: id.nullish(),
			pageId: id.nullish(),
			locale: text.nullish(),
			path: text.nullish(),
			title: text.nullish(),
			icon: text.nullish(),
			editor: text.nullish(),
			isFeedbackIdea: flag.nullish(),
			deletedAt: text.nullish(),
			deletedBy: z
				.looseObject({ id: id.nullish(), name: text.nullish() })
				.nullish(),
		}),
	),
	'pages.restore': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		page: pageReply,
		rendering: text.nullish(),
	}),
	'pages.listVersions': z.array(pageHistoryEntryReply),
	'pages.getVersion': z.looseObject({
		id: id,
		action: text.nullish(),
		changedFields: z.array(text).nullish(),
		reason: text.nullish(),
		via: text.nullish(),
		versionDate: text.nullish(),
		path: text.nullish(),
		title: text.nullish(),
		author: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
		content: text.nullish(),
		meta: map.nullish(),
	}),
	'pages.findByAlias': z.looseObject({
		id: id,
		path: text.nullish(),
		locale: text.nullish(),
	}),
	'pages.getPath': z.looseObject({
		id: id,
		path: text.nullish(),
		locale: text.nullish(),
	}),
	'pages.listBacklinks': z.array(
		z.looseObject({
			id: id.nullish(),
			siteId: id.nullish(),
			locale: text.nullish(),
			path: text.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			icon: text.nullish(),
			url: text.nullish(),
			href: text.nullish(),
			kind: text.nullish(),
		}),
	),
	'pages.listLinks': z.array(
		z.looseObject({
			href: text.nullish(),
			kind: text.nullish(),
			targetSiteId: id.nullish(),
			targetLocale: text.nullish(),
			targetPath: text.nullish(),
			targetId: id.nullish(),
			targetTitle: text.nullish(),
			exists: flag.nullish(),
		}),
	),
	'pages.listBrokenLinks': z.array(
		z.looseObject({
			id: id.nullish(),
			locale: text.nullish(),
			path: text.nullish(),
			title: text.nullish(),
			icon: text.nullish(),
			editor: text.nullish(),
			url: text.nullish(),
			links: z
				.array(
					z.looseObject({
						href: text.nullish(),
						kind: text.nullish(),
						targetSiteId: id.nullish(),
						targetLocale: text.nullish(),
						targetPath: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'pages.markReviewed': z.looseObject({ ok: z.literal(true) }),
	'pages.rate': z.looseObject({
		ok: z.literal(true),
		rating: pageRatingSummaryReply.nullish(),
		value: count,
	}),
	'pages.removeRating': z.looseObject({
		ok: z.literal(true),
		rating: pageRatingSummaryReply.nullish(),
		value: count,
	}),
	'sites.getCurrent': z.looseObject({
		id: id,
		hostname: text.nullish(),
		isEnabled: flag.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		company: text.nullish(),
		contentLicense: text.nullish(),
		footerExtra: text.nullish(),
		banner: z
			.looseObject({
				isEnabled: flag.nullish(),
				title: text.nullish(),
				content: text.nullish(),
			})
			.nullish(),
		maintenance: z
			.looseObject({
				mode: text.nullish(),
				bypassGroups: z.array(text).nullish(),
				isBypassed: flag.nullish(),
			})
			.nullish(),
		cookieConsent: z
			.looseObject({ isEnabled: flag.nullish(), message: text.nullish() })
			.nullish(),
		hasAnalytics: flag.nullish(),
		pageExtensions: z.array(text).nullish(),
		showAiBadge: flag.nullish(),
		colorizeBrokenLinks: flag.nullish(),
		discoverable: flag.nullish(),
		defaults: z
			.looseObject({
				tocDepth: z
					.looseObject({ min: count.nullish(), max: count.nullish() })
					.nullish(),
			})
			.nullish(),
		features: z
			.looseObject({
				backlinks: flag.nullish(),
				browse: flag.nullish(),
				collaborativeEditing: flag.nullish(),
				ratingsMode: text.nullish(),
				comments: flag.nullish(),
				dataRooms: flag.nullish(),
				glossary: flag.nullish(),
				glossaryAutoLink: flag.nullish(),
				lastEditedBy: flag.nullish(),
				liveNotes: flag.nullish(),
				listFolderChildren: flag.nullish(),
				notifications: flag.nullish(),
				reasonForChange: text.nullish(),
				search: flag.nullish(),
			})
			.nullish(),
		comments: z
			.looseObject({
				provider: text.nullish(),
				isBuiltIn: flag.nullish(),
				code: z
					.looseObject({
						head: text.nullish(),
						main: text.nullish(),
						body: text.nullish(),
					})
					.nullish(),
				cooldownSeconds: count.nullish(),
				maxLength: count.nullish(),
			})
			.nullish(),
		dataRooms: z
			.looseObject({
				defaultLifetimeDays: count.nullish(),
				maxLifetimeDays: count.nullish(),
				allowNeverExpire: flag.nullish(),
				maxRoomSize: count.nullish(),
			})
			.nullish(),
		uploads: z
			.looseObject({
				conflictBehavior: text.nullish(),
				pastedDestination: text.nullish(),
			})
			.nullish(),
		logoUrl: text.nullish(),
		logoText: flag.nullish(),
		sitemap: flag.nullish(),
		robots: z
			.looseObject({ index: flag.nullish(), follow: flag.nullish() })
			.nullish(),
		auth: z
			.looseObject({
				autoLogin: flag.nullish(),
				bypassUnauthorized: flag.nullish(),
				hideLocal: flag.nullish(),
				loginRedirect: text.nullish(),
				welcomeRedirect: text.nullish(),
				logoutRedirect: text.nullish(),
			})
			.nullish(),
		authStrategies: z
			.array(
				z.looseObject({
					id: id.nullish(),
					order: count.nullish(),
					isVisible: flag.nullish(),
				}),
			)
			.nullish(),
		locales: z
			.looseObject({
				primary: text.nullish(),
				active: z.array(text).nullish(),
				forcePrefix: flag.nullish(),
				showMenu: flag.nullish(),
			})
			.nullish(),
		navigation: z
			.looseObject({
				addPagesToParentMenu: flag.nullish(),
				addPagesPlacement: text.nullish(),
				removePagesFromParentMenu: flag.nullish(),
				migrateLinksOnMove: flag.nullish(),
				migrateLinksPlacement: text.nullish(),
				updateLabelsOnRename: flag.nullish(),
				createFolderMenus: flag.nullish(),
				deleteOrphanedMenus: flag.nullish(),
				showParentLink: flag.nullish(),
				showFolderPages: flag.nullish(),
				truncateItems: flag.nullish(),
				includeStorageOperations: flag.nullish(),
			})
			.nullish(),
		assets: z
			.looseObject({
				logo: flag.nullish(),
				logoMail: flag.nullish(),
				favicon: flag.nullish(),
				loginBg: flag.nullish(),
			})
			.nullish(),
		editors: z
			.looseObject({
				asciidoc: z
					.looseObject({ isActive: flag.nullish(), config: map.nullish() })
					.nullish(),
				base: z
					.looseObject({ isActive: flag.nullish(), config: map.nullish() })
					.nullish(),
				blog: z
					.looseObject({ isActive: flag.nullish(), config: map.nullish() })
					.nullish(),
				feedback: z
					.looseObject({ isActive: flag.nullish(), config: map.nullish() })
					.nullish(),
				excalidraw: z
					.looseObject({ isActive: flag.nullish(), config: map.nullish() })
					.nullish(),
				markdown: z
					.looseObject({ isActive: flag.nullish(), config: map.nullish() })
					.nullish(),
				redirect: z
					.looseObject({ isActive: flag.nullish(), config: map.nullish() })
					.nullish(),
				visual: z
					.looseObject({ isActive: flag.nullish(), config: map.nullish() })
					.nullish(),
			})
			.nullish(),
		theme: z
			.looseObject({
				dark: flag.nullish(),
				codeBlocksTheme: text.nullish(),
				colorPrimary: text.nullish(),
				colorSecondary: text.nullish(),
				colorAccent: text.nullish(),
				colorHeader: text.nullish(),
				colorSidebar: text.nullish(),
				injectCSS: text.nullish(),
				injectHead: text.nullish(),
				injectBody: text.nullish(),
				contentWidth: text.nullish(),
				sidebarPosition: text.nullish(),
				tocPosition: text.nullish(),
				invertPositionsForRtl: flag.nullish(),
				showPrintBtn: flag.nullish(),
				showPageProgress: flag.nullish(),
				pageTransitions: flag.nullish(),
				underlineLinks: flag.nullish(),
				collapseHeaderOnScroll: flag.nullish(),
				baseFont: text.nullish(),
				contentFont: text.nullish(),
			})
			.nullish(),
	}),
	'tags.list': z.array(
		z.looseObject({ tag: text.nullish(), usageCount: count.nullish() }),
	),
	'folders.listContents': z.array(treeItemReply),
	'pages.list': z.array(listedPageReply),
	'folders.get': z.looseObject({
		id: id,
		folderPath: text.nullish(),
		fileName: text.nullish(),
		title: text.nullish(),
		locale: text.nullish(),
		childrenCount: count.nullish(),
		hue: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'folders.rename': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		folder: folderReply,
	}),
	'folders.delete': z.null(),
	'folders.create': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		folder: folderReply,
	}),
	'folders.move': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		folder: folderReply,
	}),
	'folders.duplicate': z.looseObject({
		ok: z.literal(true),
		message: text.nullish(),
		folder: folderReply,
	}),
	'profile.get': z.looseObject({
		id: id,
		name: text.nullish(),
		email: text.nullish(),
		hasAvatar: flag.nullish(),
		handle: text.nullish(),
		location: text.nullish(),
		jobTitle: text.nullish(),
		pronouns: text.nullish(),
		locale: text.nullish(),
		timezone: text.nullish(),
		dateFormat: text.nullish(),
		timeFormat: text.nullish(),
		appearance: text.nullish(),
		cvd: text.nullish(),
		reduceMotion: flag.nullish(),
		underlineLinks: flag.nullish(),
		collapseHeaderOnScroll: flag.nullish(),
		contentTextSize: text.nullish(),
	}),
	'profile.listGroups': z.array(
		z.looseObject({ id: id.nullish(), name: text.nullish() }),
	),
	'users.getProfile': z.looseObject({
		id: id,
		name: text.nullish(),
		hasAvatar: flag.nullish(),
		handle: text.nullish(),
		location: text.nullish(),
		jobTitle: text.nullish(),
		pronouns: text.nullish(),
		timezone: text.nullish(),
		lastLoginAt: text.nullish(),
	}),
	'pages.watch': z.looseObject({
		ok: z.literal(true),
		isWatching: z.literal(true),
	}),
	'pages.unwatch': z.looseObject({
		ok: z.literal(true),
		isWatching: z.literal(false),
	}),
	'pages.listWatched': z.array(watchedPageReply),
};
