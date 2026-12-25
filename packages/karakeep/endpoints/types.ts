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

const bookmarkReply = z.looseObject({
	id: id.nullish(),
	firstCreatedAt: text.nullish(),
	createdAt: text.nullish(),
	modifiedAt: text.nullish(),
	title: text.nullish(),
	archived: flag.nullish(),
	favourited: flag.nullish(),
	taggingStatus: text.nullish(),
	summarizationStatus: text.nullish(),
	embeddingStatus: text.nullish(),
	note: text.nullish(),
	summary: text.nullish(),
	source: text.nullish(),
	userId: id.nullish(),
	tags: z
		.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				attachedBy: text.nullish(),
			}),
		)
		.nullish(),
	content: z
		.union([
			z.looseObject({
				type: text.nullish(),
				url: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				imageUrl: text.nullish(),
				imageAssetId: id.nullish(),
				screenshotAssetId: id.nullish(),
				pdfAssetId: id.nullish(),
				fullPageArchiveAssetId: id.nullish(),
				precrawledArchiveAssetId: id.nullish(),
				videoAssetId: id.nullish(),
				favicon: text.nullish(),
				htmlContent: text.nullish(),
				contentAssetId: id.nullish(),
				readerViewStatus: text.nullish(),
				readerViewScore: count.nullish(),
				preferredPreview: text.nullish(),
				crawledAt: text.nullish(),
				crawlStatus: text.nullish(),
				author: text.nullish(),
				publisher: text.nullish(),
				datePublished: text.nullish(),
				dateModified: text.nullish(),
			}),
			z.looseObject({
				type: text.nullish(),
				text: text.nullish(),
				sourceUrl: text.nullish(),
			}),
			z.looseObject({
				type: text.nullish(),
				assetType: text.nullish(),
				assetId: id.nullish(),
				fileName: text.nullish(),
				sourceUrl: text.nullish(),
				size: count.nullish(),
				content: text.nullish(),
			}),
			z.looseObject({ type: text.nullish() }),
		])
		.nullish(),
	assets: z
		.array(
			z.looseObject({
				id: id.nullish(),
				assetType: text.nullish(),
				fileName: text.nullish(),
				size: count.nullish(),
			}),
		)
		.nullish(),
});
const bookmarkReadableContentReply = z.looseObject({
	bookmarkId: id.nullish(),
	bookmarkType: text.nullish(),
	format: text.nullish(),
	content: text.nullish(),
	contentVersion: text.nullish(),
	range: z
		.looseObject({
			start: count.nullish(),
			end: count.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	nextCursor: text.nullish(),
	truncated: flag.nullish(),
});
const listReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	icon: text.nullish(),
	parentId: id.nullish(),
	type: text.nullish(),
	query: text.nullish(),
	public: flag.nullish(),
	hasCollaborators: flag.nullish(),
	userRole: text.nullish(),
});
const highlightReply = z.looseObject({
	bookmarkId: id.nullish(),
	startOffset: count.nullish(),
	endOffset: count.nullish(),
	color: text.nullish(),
	text: text.nullish(),
	prefix: text.nullish(),
	suffix: text.nullish(),
	note: text.nullish(),
	id: id.nullish(),
	userId: id.nullish(),
	createdAt: text.nullish(),
});
const tagReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	numBookmarks: count.nullish(),
	numBookmarksByAttachedType: z
		.looseObject({ ai: count.nullish(), human: count.nullish() })
		.nullish(),
});
const highlightWithBookmarkReply = z.looseObject({
	bookmarkId: id.nullish(),
	startOffset: count.nullish(),
	endOffset: count.nullish(),
	color: text.nullish(),
	text: text.nullish(),
	prefix: text.nullish(),
	suffix: text.nullish(),
	note: text.nullish(),
	id: id.nullish(),
	userId: id.nullish(),
	createdAt: text.nullish(),
	bookmark: z
		.looseObject({ title: text.nullish(), url: text.nullish() })
		.nullish(),
});
const feedReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	url: text.nullish(),
	enabled: flag.nullish(),
	importTags: flag.nullish(),
	lastFetchedStatus: text.nullish(),
	lastFetchedAt: text.nullish(),
	lastSuccessfulFetchAt: text.nullish(),
});

export const karakeepEndpointInputSchemas = {
	'bookmarks.list': z.strictObject({
		archived: z
			.boolean()
			.optional()
			.describe(
				'true gives only archived bookmarks, false only the others. Left out, both',
			),
		favourited: z
			.boolean()
			.optional()
			.describe(
				'true gives only favorites, false only the others. Left out, both',
			),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'By the date saved: asc puts the oldest first, desc the newest',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 20'),
		cursor: z.string().optional().describe('nextCursor of the page before'),
		includeContent: z
			.boolean()
			.optional()
			.describe(
				'true also gives the whole saved page or text of each bookmark, which can be long',
			),
	}),
	'bookmarks.saveLink': z.strictObject({
		url: z.url({ protocol: /^https?$/ }).describe('Address of the page'),
		title: z
			.string()
			.max(1000)
			.optional()
			.describe('Title to show in place of the one of the page'),
		note: z.string().max(50000).optional().describe('Your note on it'),
		summary: z.string().min(1).optional().describe('Summary to show'),
		archived: z.boolean().optional().describe('true puts it into the archive'),
		favourited: z.boolean().optional().describe('true makes it a favorite'),
		createdAt: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it was saved. Bookmarks are sorted by it. Left out, now'),
		precrawledArchiveId: id
			.optional()
			.describe(
				'Id of an HTML file from files.upload, to use instead of loading the page. A file of another bookmark moves here. It is not used when the link is saved already',
			),
	}),
	'bookmarks.saveText': z.strictObject({
		text: z
			.string()
			.min(1)
			.max(100000)
			.describe('The text, which can be Markdown'),
		title: z
			.string()
			.max(1000)
			.optional()
			.describe('Title to show in place of the one of the page'),
		note: z.string().max(50000).optional().describe('Your note on it'),
		summary: z.string().min(1).optional().describe('Summary to show'),
		archived: z.boolean().optional().describe('true puts it into the archive'),
		favourited: z.boolean().optional().describe('true makes it a favorite'),
		createdAt: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it was saved. Bookmarks are sorted by it. Left out, now'),
		sourceUrl: z
			.url({ protocol: /^https?$/ })
			.optional()
			.describe('Where the text comes from'),
	}),
	'bookmarks.saveFile': z.strictObject({
		assetId: id.describe(
			'Id of the file, from files.upload. A file of another bookmark moves here',
		),
		assetType: z
			.enum(['image', 'pdf'])
			.describe('image or pdf, as the contentType of the upload says'),
		title: z
			.string()
			.max(1000)
			.optional()
			.describe('Title to show in place of the one of the page'),
		note: z.string().max(50000).optional().describe('Your note on it'),
		summary: z.string().min(1).optional().describe('Summary to show'),
		archived: z.boolean().optional().describe('true puts it into the archive'),
		favourited: z.boolean().optional().describe('true makes it a favorite'),
		createdAt: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it was saved. Bookmarks are sorted by it. Left out, now'),
		fileName: z.string().min(1).optional().describe('Name to show'),
		sourceUrl: z
			.url({ protocol: /^https?$/ })
			.optional()
			.describe('Where the file comes from'),
	}),
	'bookmarks.search': z.strictObject({
		q: z
			.string()
			.min(1)
			.describe(
				'Words to look for, with qualifiers such as #recipes, tag:recipes, list:"To read", is:fav, is:archived, is:tagged, is:inlist, is:link, is:text, is:media, is:broken, has:notes, has:highlights, url:example.org, title:pasta, feed:News, source:api, after:2026-01-01, before:2026-12-31 or age:<7d. A minus in front turns one around, and and, or and brackets combine them',
			),
		searchMode: z
			.enum(['fts', 'semantic', 'hybrid'])
			.optional()
			.describe(
				'fts looks for the words, semantic for the meaning, hybrid for both. The last two need embeddings on the server',
			),
		sortOrder: z
			.enum(['asc', 'desc', 'relevance'])
			.optional()
			.describe(
				'By the date saved: asc puts the oldest first, desc the newest. relevance puts the best match first, which is what you get when it is left out',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 20'),
		cursor: z.string().optional().describe('nextCursor of the page before'),
		includeContent: z
			.boolean()
			.optional()
			.describe(
				'true also gives the whole saved page or text of each bookmark, which can be long',
			),
	}),
	'bookmarks.findByUrl': z.strictObject({
		url: z
			.url({ protocol: /^https?$/ })
			.describe(
				'The whole address. What follows # and a slash at the end do not count',
			),
	}),
	'bookmarks.get': z.strictObject({
		bookmarkId: segment.describe('Id of the bookmark'),
		includeContent: z
			.boolean()
			.optional()
			.describe(
				'true also gives the whole saved page or text of each bookmark, which can be long',
			),
	}),
	'bookmarks.update': z
		.strictObject({
			bookmarkId: segment.describe('Id of the bookmark'),
			title: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('Title. null shows the one of the page'),
			note: z
				.string()
				.max(50000)
				.optional()
				.describe('Your note. Empty text removes it'),
			summary: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Summary. null removes it'),
			archived: z
				.boolean()
				.optional()
				.describe('true puts it into the archive, false takes it out'),
			favourited: z
				.boolean()
				.optional()
				.describe('true makes it a favorite, false ends that'),
			createdAt: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When it was saved. Bookmarks are sorted by it'),
			url: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('New address, for a link. The page is not loaded again'),
			description: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Description of the page, for a link. null removes it'),
			author: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Author, for a link. null removes it'),
			publisher: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Publisher, for a link. null removes it'),
			datePublished: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('When the page was published, for a link. null removes it'),
			dateModified: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('When the page last changed, for a link. null removes it'),
			text: z
				.string()
				.min(1)
				.max(100000)
				.optional()
				.describe('The whole new text, for a text'),
			assetContent: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'The text found in the file, for an image or PDF. null removes it',
				),
		})
		.refine(
			({ bookmarkId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'bookmarks.delete': z.strictObject({
		bookmarkId: segment.describe('Id of the bookmark'),
	}),
	'bookmarks.getContent': z.strictObject({
		bookmarkId: segment.describe('Id of the bookmark'),
		format: z
			.enum(['markdown', 'text'])
			.optional()
			.describe('markdown or text. Left out, markdown'),
		maxChars: z
			.number()
			.int()
			.min(1)
			.max(50000)
			.optional()
			.describe('Most characters in one part, up to 50000. Left out, 12000'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the part before'),
	}),
	'bookmarks.summarize': z.strictObject({
		bookmarkId: segment.describe('Id of the bookmark'),
	}),
	'bookmarks.addTags': z
		.strictObject({
			bookmarkId: segment.describe('Id of the bookmark'),
			tagNames: z
				.array(z.string().regex(/[^#\s]/, 'Give a name'))
				.min(1)
				.optional()
				.describe('Tags by name. One that does not exist yet is made'),
			tagIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Tags by their ids, from tags.list'),
		})
		.refine(
			(value) => value.tagNames || value.tagIds,
			'Give tagNames or tagIds',
		),
	'bookmarks.removeTags': z
		.strictObject({
			bookmarkId: segment.describe('Id of the bookmark'),
			tagNames: z
				.array(z.string().regex(/[^#\s]/, 'Give a name'))
				.min(1)
				.optional()
				.describe(
					'Tags by name, with the same capital letters as in tags.list',
				),
			tagIds: z
				.array(id)
				.min(1)
				.optional()
				.describe('Tags by their ids, from tags.list'),
		})
		.refine(
			(value) => value.tagNames || value.tagIds,
			'Give tagNames or tagIds',
		),
	'bookmarks.listLists': z.strictObject({
		bookmarkId: segment.describe('Id of the bookmark'),
	}),
	'bookmarks.listHighlights': z.strictObject({
		bookmarkId: segment.describe('Id of the bookmark'),
	}),
	'bookmarks.attachFile': z.strictObject({
		bookmarkId: segment.describe('Id of the bookmark'),
		assetId: id.describe(
			'Id of the file, from files.upload. A file of another bookmark moves here',
		),
		assetType: z
			.enum([
				'screenshot',
				'assetScreenshot',
				'pdf',
				'bannerImage',
				'video',
				'precrawledArchive',
				'userUploaded',
			])
			.describe(
				'What the file is to the bookmark. userUploaded is a plain attachment',
			),
	}),
	'bookmarks.replaceFile': z
		.strictObject({
			bookmarkId: segment.describe('Id of the bookmark'),
			assetId: segment.describe(
				'Id of the file, from the assets of the bookmark',
			),
			newAssetId: id.describe('Id of the new file, from files.upload'),
		})
		.refine(
			(value) => value.assetId !== value.newAssetId,
			'newAssetId has to be another file, because the old one is deleted',
		),
	'bookmarks.deleteFile': z.strictObject({
		bookmarkId: segment.describe('Id of the bookmark'),
		assetId: segment.describe(
			'Id of the file, from the assets of the bookmark',
		),
	}),
	'lists.list': z.strictObject({}),
	'lists.create': z.strictObject({
		name: z.string().min(1).max(100).describe('Name'),
		description: z
			.string()
			.max(500)
			.optional()
			.describe('What the list is for'),
		icon: z.string().min(1).describe('Emoji shown with the name'),
		parentId: id.optional().describe('List it goes under'),
		query: z
			.string()
			.min(1)
			.optional()
			.describe(
				'What the list finds, in qualifiers of bookmarks.search such as #recipes is:fav. Plain words are refused',
			),
	}),
	'lists.get': z.strictObject({
		listId: segment.describe('Id of the list, from lists.list'),
	}),
	'lists.update': z
		.strictObject({
			listId: segment.describe('Id of the list, from lists.list'),
			name: z.string().min(1).max(100).optional().describe('Name'),
			description: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe('What the list is for. null removes it'),
			icon: z.string().min(1).optional().describe('Emoji shown with the name'),
			parentId: id
				.nullable()
				.optional()
				.describe('List it goes under. null puts it at the top level'),
		})
		.refine(
			({ listId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'lists.setSearch': z.strictObject({
		listId: segment.describe('Id of the list, from lists.list'),
		query: z
			.string()
			.min(1)
			.describe(
				'What the list finds, in qualifiers of bookmarks.search such as #recipes is:fav. Plain words are refused',
			),
	}),
	'lists.setPublic': z.strictObject({
		listId: segment.describe('Id of the list, from lists.list'),
		public: z
			.boolean()
			.describe(
				'true lets anyone with the link of the list see it. false ends that, but not an RSS address of the list',
			),
	}),
	'lists.delete': z.strictObject({
		listId: segment.describe('Id of the list, from lists.list'),
	}),
	'lists.listBookmarks': z.strictObject({
		listId: segment.describe('Id of the list, from lists.list'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'By the date saved: asc puts the oldest first, desc the newest',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 20'),
		cursor: z.string().optional().describe('nextCursor of the page before'),
		includeContent: z
			.boolean()
			.optional()
			.describe(
				'true also gives the whole saved page or text of each bookmark, which can be long',
			),
	}),
	'lists.addBookmark': z.strictObject({
		listId: segment.describe('Id of the list, from lists.list'),
		bookmarkId: segment.describe('Id of the bookmark'),
	}),
	'lists.addBookmarkToPublicList': z.strictObject({
		listId: segment.describe('Id of the list, from lists.list'),
		bookmarkId: segment.describe('Id of the bookmark'),
	}),
	'lists.removeBookmark': z.strictObject({
		listId: segment.describe('Id of the list, from lists.list'),
		bookmarkId: segment.describe('Id of the bookmark'),
	}),
	'tags.list': z
		.strictObject({
			nameContains: z.string().min(1).optional().describe('Part of the name'),
			sort: z
				.enum(['name', 'usage', 'relevance'])
				.optional()
				.describe(
					'usage puts the most used first. relevance needs nameContains',
				),
			attachedBy: z
				.enum(['ai', 'human', 'none'])
				.optional()
				.describe(
					'human gives tags people put on, ai those the server put on, none those on no bookmark',
				),
			cursor: z
				.string()
				.min(1)
				.optional()
				.describe('nextCursor of the page before'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Records on one page, up to 1000. Left out, all of them'),
		})
		.refine(
			(value) => value.sort !== 'relevance' || value.nameContains !== undefined,
			'sort by relevance needs nameContains',
		),
	'tags.create': z.strictObject({
		name: z
			.string()
			.regex(/[^#\s]/, 'Give a name')
			.describe('Name. A # in front is dropped'),
	}),
	'tags.get': z.strictObject({
		tagId: segment.describe('Id of the tag, from tags.list'),
	}),
	'tags.rename': z.strictObject({
		tagId: segment.describe('Id of the tag, from tags.list'),
		name: z
			.string()
			.regex(/[^#\s]/, 'Give a name')
			.describe('New name. A # in front is dropped'),
	}),
	'tags.delete': z.strictObject({
		tagId: segment.describe('Id of the tag, from tags.list'),
	}),
	'tags.listBookmarks': z.strictObject({
		tagId: segment.describe('Id of the tag, from tags.list'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'By the date saved: asc puts the oldest first, desc the newest',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 20'),
		cursor: z.string().optional().describe('nextCursor of the page before'),
		includeContent: z
			.boolean()
			.optional()
			.describe(
				'true also gives the whole saved page or text of each bookmark, which can be long',
			),
	}),
	'highlights.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 20'),
		cursor: z.string().optional().describe('nextCursor of the page before'),
	}),
	'highlights.create': z
		.strictObject({
			bookmarkId: id.describe('Bookmark with the text'),
			startOffset: z
				.number()
				.int()
				.min(0)
				.describe(
					'Where it starts, in characters from the beginning of the text of the page',
				),
			endOffset: z
				.number()
				.int()
				.min(1)
				.describe('Where it ends, counted the same way'),
			text: z.string().min(1).describe('The words between the two'),
			color: z
				.enum(['yellow', 'red', 'green', 'blue'])
				.optional()
				.describe('Color. Left out, yellow'),
			note: z.string().min(1).optional().describe('Your note on it'),
			prefix: z
				.string()
				.min(1)
				.optional()
				.describe('The words just before, which help to find the place again'),
			suffix: z.string().min(1).optional().describe('The words just after'),
		})
		.refine(
			(value) => value.startOffset < value.endOffset,
			'endOffset has to be after startOffset',
		),
	'highlights.get': z.strictObject({
		highlightId: segment.describe('Id of the highlight, from highlights.list'),
	}),
	'highlights.update': z
		.strictObject({
			highlightId: segment.describe(
				'Id of the highlight, from highlights.list',
			),
			color: z
				.enum(['yellow', 'red', 'green', 'blue'])
				.optional()
				.describe('Color'),
			note: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Your note on it. null removes it'),
		})
		.refine(
			({ highlightId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'highlights.delete': z.strictObject({
		highlightId: segment.describe('Id of the highlight, from highlights.list'),
	}),
	'user.checkKey': z.strictObject({}),
	'user.get': z.strictObject({}),
	'user.getStats': z.strictObject({}),
	'files.upload': z.strictObject({
		file: FileInputSchema.describe(
			'The file: JPEG, PNG, GIF, WebP, PDF, HTML, MP4, WebM or MKV. The server sets the largest size, 50 MB at first',
		),
	}),
	'files.download': z.strictObject({
		assetId: segment.describe(
			'Id of the file, from the assets of the bookmark',
		),
	}),
	'backups.list': z.strictObject({}),
	'backups.create': z.strictObject({}),
	'backups.get': z.strictObject({
		backupId: segment.describe('Id of the backup, from backups.list'),
	}),
	'backups.delete': z.strictObject({
		backupId: segment.describe('Id of the backup, from backups.list'),
	}),
	'feeds.list': z.strictObject({}),
	'feeds.create': z.strictObject({
		name: z.string().min(1).max(100).describe('Name'),
		url: z
			.url({ protocol: /^https?$/ })
			.max(2000)
			.describe(
				'Address of the RSS or Atom feed. A login and what follows ? are not shown again',
			),
		enabled: z
			.boolean()
			.describe(
				'true loads the feed every hour and saves its new items as bookmarks. false does neither',
			),
		importTags: z
			.boolean()
			.optional()
			.describe('true also takes over the categories of the items as tags'),
	}),
	'feeds.get': z.strictObject({
		feedId: segment.describe('Id of the feed, from feeds.list'),
	}),
	'feeds.update': z
		.strictObject({
			feedId: segment.describe('Id of the feed, from feeds.list'),
			name: z.string().min(1).max(100).optional().describe('Name'),
			url: z
				.url({ protocol: /^https?$/ })
				.max(2000)
				.optional()
				.describe(
					'Address of the RSS or Atom feed. A login and what follows ? are not shown again',
				),
			enabled: z
				.literal(false, 'feeds.enable switches a feed on')
				.optional()
				.describe('false stops loading the feed every hour'),
			importTags: z
				.boolean()
				.optional()
				.describe('true also takes over the categories of the items as tags'),
		})
		.refine(
			({ feedId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'feeds.enable': z.strictObject({
		feedId: segment.describe('Id of the feed, from feeds.list'),
	}),
	'feeds.delete': z.strictObject({
		feedId: segment.describe('Id of the feed, from feeds.list'),
	}),
	'feeds.fetch': z.strictObject({
		feedId: segment.describe('Id of the feed, from feeds.list'),
	}),
};

export const karakeepEndpointOutputSchemas = {
	'bookmarks.list': z.looseObject({
		bookmarks: z.array(bookmarkReply),
		nextCursor: text.nullish(),
	}),
	'bookmarks.saveLink': z.looseObject({
		id: id,
		firstCreatedAt: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		title: text.nullish(),
		archived: flag.nullish(),
		favourited: flag.nullish(),
		taggingStatus: text.nullish(),
		summarizationStatus: text.nullish(),
		embeddingStatus: text.nullish(),
		note: text.nullish(),
		summary: text.nullish(),
		source: text.nullish(),
		userId: id.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					attachedBy: text.nullish(),
				}),
			)
			.nullish(),
		content: z
			.union([
				z.looseObject({
					type: text.nullish(),
					url: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					imageUrl: text.nullish(),
					imageAssetId: id.nullish(),
					screenshotAssetId: id.nullish(),
					pdfAssetId: id.nullish(),
					fullPageArchiveAssetId: id.nullish(),
					precrawledArchiveAssetId: id.nullish(),
					videoAssetId: id.nullish(),
					favicon: text.nullish(),
					htmlContent: text.nullish(),
					contentAssetId: id.nullish(),
					readerViewStatus: text.nullish(),
					readerViewScore: count.nullish(),
					preferredPreview: text.nullish(),
					crawledAt: text.nullish(),
					crawlStatus: text.nullish(),
					author: text.nullish(),
					publisher: text.nullish(),
					datePublished: text.nullish(),
					dateModified: text.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					sourceUrl: text.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					assetType: text.nullish(),
					assetId: id.nullish(),
					fileName: text.nullish(),
					sourceUrl: text.nullish(),
					size: count.nullish(),
					content: text.nullish(),
				}),
				z.looseObject({ type: text.nullish() }),
			])
			.nullish(),
		assets: z
			.array(
				z.looseObject({
					id: id.nullish(),
					assetType: text.nullish(),
					fileName: text.nullish(),
					size: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'bookmarks.saveText': z.looseObject({
		id: id,
		firstCreatedAt: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		title: text.nullish(),
		archived: flag.nullish(),
		favourited: flag.nullish(),
		taggingStatus: text.nullish(),
		summarizationStatus: text.nullish(),
		embeddingStatus: text.nullish(),
		note: text.nullish(),
		summary: text.nullish(),
		source: text.nullish(),
		userId: id.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					attachedBy: text.nullish(),
				}),
			)
			.nullish(),
		content: z
			.union([
				z.looseObject({
					type: text.nullish(),
					url: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					imageUrl: text.nullish(),
					imageAssetId: id.nullish(),
					screenshotAssetId: id.nullish(),
					pdfAssetId: id.nullish(),
					fullPageArchiveAssetId: id.nullish(),
					precrawledArchiveAssetId: id.nullish(),
					videoAssetId: id.nullish(),
					favicon: text.nullish(),
					htmlContent: text.nullish(),
					contentAssetId: id.nullish(),
					readerViewStatus: text.nullish(),
					readerViewScore: count.nullish(),
					preferredPreview: text.nullish(),
					crawledAt: text.nullish(),
					crawlStatus: text.nullish(),
					author: text.nullish(),
					publisher: text.nullish(),
					datePublished: text.nullish(),
					dateModified: text.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					sourceUrl: text.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					assetType: text.nullish(),
					assetId: id.nullish(),
					fileName: text.nullish(),
					sourceUrl: text.nullish(),
					size: count.nullish(),
					content: text.nullish(),
				}),
				z.looseObject({ type: text.nullish() }),
			])
			.nullish(),
		assets: z
			.array(
				z.looseObject({
					id: id.nullish(),
					assetType: text.nullish(),
					fileName: text.nullish(),
					size: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'bookmarks.saveFile': z.looseObject({
		id: id,
		firstCreatedAt: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		title: text.nullish(),
		archived: flag.nullish(),
		favourited: flag.nullish(),
		taggingStatus: text.nullish(),
		summarizationStatus: text.nullish(),
		embeddingStatus: text.nullish(),
		note: text.nullish(),
		summary: text.nullish(),
		source: text.nullish(),
		userId: id.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					attachedBy: text.nullish(),
				}),
			)
			.nullish(),
		content: z
			.union([
				z.looseObject({
					type: text.nullish(),
					url: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					imageUrl: text.nullish(),
					imageAssetId: id.nullish(),
					screenshotAssetId: id.nullish(),
					pdfAssetId: id.nullish(),
					fullPageArchiveAssetId: id.nullish(),
					precrawledArchiveAssetId: id.nullish(),
					videoAssetId: id.nullish(),
					favicon: text.nullish(),
					htmlContent: text.nullish(),
					contentAssetId: id.nullish(),
					readerViewStatus: text.nullish(),
					readerViewScore: count.nullish(),
					preferredPreview: text.nullish(),
					crawledAt: text.nullish(),
					crawlStatus: text.nullish(),
					author: text.nullish(),
					publisher: text.nullish(),
					datePublished: text.nullish(),
					dateModified: text.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					sourceUrl: text.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					assetType: text.nullish(),
					assetId: id.nullish(),
					fileName: text.nullish(),
					sourceUrl: text.nullish(),
					size: count.nullish(),
					content: text.nullish(),
				}),
				z.looseObject({ type: text.nullish() }),
			])
			.nullish(),
		assets: z
			.array(
				z.looseObject({
					id: id.nullish(),
					assetType: text.nullish(),
					fileName: text.nullish(),
					size: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'bookmarks.search': z.looseObject({
		bookmarks: z.array(bookmarkReply),
		nextCursor: text.nullish(),
	}),
	'bookmarks.findByUrl': z.looseObject({ bookmarkId: id.nullable() }),
	'bookmarks.get': z.looseObject({
		id: id,
		firstCreatedAt: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		title: text.nullish(),
		archived: flag.nullish(),
		favourited: flag.nullish(),
		taggingStatus: text.nullish(),
		summarizationStatus: text.nullish(),
		embeddingStatus: text.nullish(),
		note: text.nullish(),
		summary: text.nullish(),
		source: text.nullish(),
		userId: id.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					attachedBy: text.nullish(),
				}),
			)
			.nullish(),
		content: z
			.union([
				z.looseObject({
					type: text.nullish(),
					url: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					imageUrl: text.nullish(),
					imageAssetId: id.nullish(),
					screenshotAssetId: id.nullish(),
					pdfAssetId: id.nullish(),
					fullPageArchiveAssetId: id.nullish(),
					precrawledArchiveAssetId: id.nullish(),
					videoAssetId: id.nullish(),
					favicon: text.nullish(),
					htmlContent: text.nullish(),
					contentAssetId: id.nullish(),
					readerViewStatus: text.nullish(),
					readerViewScore: count.nullish(),
					preferredPreview: text.nullish(),
					crawledAt: text.nullish(),
					crawlStatus: text.nullish(),
					author: text.nullish(),
					publisher: text.nullish(),
					datePublished: text.nullish(),
					dateModified: text.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					sourceUrl: text.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					assetType: text.nullish(),
					assetId: id.nullish(),
					fileName: text.nullish(),
					sourceUrl: text.nullish(),
					size: count.nullish(),
					content: text.nullish(),
				}),
				z.looseObject({ type: text.nullish() }),
			])
			.nullish(),
		assets: z
			.array(
				z.looseObject({
					id: id.nullish(),
					assetType: text.nullish(),
					fileName: text.nullish(),
					size: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'bookmarks.update': z.looseObject({
		id: id,
		firstCreatedAt: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		title: text.nullish(),
		archived: flag.nullish(),
		favourited: flag.nullish(),
		taggingStatus: text.nullish(),
		summarizationStatus: text.nullish(),
		embeddingStatus: text.nullish(),
		note: text.nullish(),
		summary: text.nullish(),
		source: text.nullish(),
		userId: id.nullish(),
	}),
	'bookmarks.delete': z.null(),
	'bookmarks.getContent': bookmarkReadableContentReply,
	'bookmarks.summarize': z.looseObject({ summary: text }),
	'bookmarks.addTags': z.looseObject({ attached: z.array(text) }),
	'bookmarks.removeTags': z.looseObject({ detached: z.array(text) }),
	'bookmarks.listLists': z.looseObject({ lists: z.array(listReply) }),
	'bookmarks.listHighlights': z.looseObject({
		highlights: z.array(highlightReply),
	}),
	'bookmarks.attachFile': z.looseObject({
		id: id,
		assetType: text.nullish(),
		fileName: text.nullish(),
		size: count.nullish(),
	}),
	'bookmarks.replaceFile': z.null(),
	'bookmarks.deleteFile': z.null(),
	'lists.list': z.looseObject({ lists: z.array(listReply) }),
	'lists.create': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		parentId: id.nullish(),
		type: text.nullish(),
		query: text.nullish(),
		public: flag.nullish(),
		hasCollaborators: flag.nullish(),
		userRole: text.nullish(),
	}),
	'lists.get': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		parentId: id.nullish(),
		type: text.nullish(),
		query: text.nullish(),
		public: flag.nullish(),
		hasCollaborators: flag.nullish(),
		userRole: text.nullish(),
	}),
	'lists.update': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		parentId: id.nullish(),
		type: text.nullish(),
		query: text.nullish(),
		public: flag.nullish(),
		hasCollaborators: flag.nullish(),
		userRole: text.nullish(),
	}),
	'lists.setSearch': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		parentId: id.nullish(),
		type: text.nullish(),
		query: text.nullish(),
		public: flag.nullish(),
		hasCollaborators: flag.nullish(),
		userRole: text.nullish(),
	}),
	'lists.setPublic': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		parentId: id.nullish(),
		type: text.nullish(),
		query: text.nullish(),
		public: flag.nullish(),
		hasCollaborators: flag.nullish(),
		userRole: text.nullish(),
	}),
	'lists.delete': z.null(),
	'lists.listBookmarks': z.looseObject({
		bookmarks: z.array(bookmarkReply),
		nextCursor: text.nullish(),
	}),
	'lists.addBookmark': z.null(),
	'lists.addBookmarkToPublicList': z.null(),
	'lists.removeBookmark': z.null(),
	'tags.list': z.looseObject({
		tags: z.array(tagReply),
		nextCursor: text.nullish(),
	}),
	'tags.create': z.looseObject({ id: id, name: text.nullish() }),
	'tags.get': z.looseObject({
		id: id,
		name: text.nullish(),
		numBookmarks: count.nullish(),
		numBookmarksByAttachedType: z
			.looseObject({ ai: count.nullish(), human: count.nullish() })
			.nullish(),
	}),
	'tags.rename': z.looseObject({ id: id, name: text.nullish() }),
	'tags.delete': z.null(),
	'tags.listBookmarks': z.looseObject({
		bookmarks: z.array(bookmarkReply),
		nextCursor: text.nullish(),
	}),
	'highlights.list': z.looseObject({
		highlights: z.array(highlightWithBookmarkReply),
		nextCursor: text.nullish(),
	}),
	'highlights.create': z.looseObject({
		bookmarkId: id.nullish(),
		startOffset: count.nullish(),
		endOffset: count.nullish(),
		color: text.nullish(),
		text: text.nullish(),
		prefix: text.nullish(),
		suffix: text.nullish(),
		note: text.nullish(),
		id: id,
		userId: id.nullish(),
		createdAt: text.nullish(),
	}),
	'highlights.get': z.looseObject({
		bookmarkId: id.nullish(),
		startOffset: count.nullish(),
		endOffset: count.nullish(),
		color: text.nullish(),
		text: text.nullish(),
		prefix: text.nullish(),
		suffix: text.nullish(),
		note: text.nullish(),
		id: id,
		userId: id.nullish(),
		createdAt: text.nullish(),
	}),
	'highlights.update': z.looseObject({
		bookmarkId: id.nullish(),
		startOffset: count.nullish(),
		endOffset: count.nullish(),
		color: text.nullish(),
		text: text.nullish(),
		prefix: text.nullish(),
		suffix: text.nullish(),
		note: text.nullish(),
		id: id,
		userId: id.nullish(),
		createdAt: text.nullish(),
	}),
	'highlights.delete': z.looseObject({
		bookmarkId: id.nullish(),
		startOffset: count.nullish(),
		endOffset: count.nullish(),
		color: text.nullish(),
		text: text.nullish(),
		prefix: text.nullish(),
		suffix: text.nullish(),
		note: text.nullish(),
		id: id,
		userId: id.nullish(),
		createdAt: text.nullish(),
	}),
	'user.checkKey': z.looseObject({
		accepted: flag,
		id: id.nullish(),
		name: text.nullish(),
		email: text.nullish(),
	}),
	'user.get': z.looseObject({
		id: id,
		name: text.nullish(),
		email: text.nullish(),
		image: text.nullish(),
		localUser: flag.nullish(),
	}),
	'user.getStats': z.looseObject({
		numBookmarks: count.nullish(),
		numFavorites: count.nullish(),
		numArchived: count.nullish(),
		numTags: count.nullish(),
		numLists: count.nullish(),
		numHighlights: count.nullish(),
		bookmarksByType: z
			.looseObject({
				link: count.nullish(),
				text: count.nullish(),
				asset: count.nullish(),
			})
			.nullish(),
		topDomains: z.array(
			z.looseObject({ domain: text.nullish(), count: count.nullish() }),
		),
		totalAssetSize: count.nullish(),
		assetsByType: z.array(
			z.looseObject({
				type: text.nullish(),
				count: count.nullish(),
				totalSize: count.nullish(),
			}),
		),
		bookmarkingActivity: z
			.looseObject({
				thisWeek: count.nullish(),
				thisMonth: count.nullish(),
				thisYear: count.nullish(),
				byHour: z
					.array(
						z.looseObject({ hour: count.nullish(), count: count.nullish() }),
					)
					.nullish(),
				byDayOfWeek: z
					.array(
						z.looseObject({ day: count.nullish(), count: count.nullish() }),
					)
					.nullish(),
			})
			.nullish(),
		tagUsage: z.array(
			z.looseObject({ name: text.nullish(), count: count.nullish() }),
		),
		bookmarksBySource: z.array(
			z.looseObject({ source: text.nullish(), count: count.nullish() }),
		),
	}),
	'files.upload': z.looseObject({
		assetId: id,
		contentType: text.nullish(),
		size: count.nullish(),
		fileName: text.nullish(),
	}),
	'files.download': FileOutputSchema.nullable(),
	'backups.list': z.looseObject({
		backups: z.array(
			z.looseObject({
				id: id.nullish(),
				userId: id.nullish(),
				assetId: id.nullish(),
				createdAt: text.nullish(),
				size: count.nullish(),
				bookmarkCount: count.nullish(),
				status: text.nullish(),
				errorMessage: text.nullish(),
			}),
		),
	}),
	'backups.create': z.looseObject({
		id: id,
		userId: id.nullish(),
		assetId: id.nullish(),
		createdAt: text.nullish(),
		size: count.nullish(),
		bookmarkCount: count.nullish(),
		status: text.nullish(),
		errorMessage: text.nullish(),
	}),
	'backups.get': z.looseObject({
		id: id,
		userId: id.nullish(),
		assetId: id.nullish(),
		createdAt: text.nullish(),
		size: count.nullish(),
		bookmarkCount: count.nullish(),
		status: text.nullish(),
		errorMessage: text.nullish(),
	}),
	'backups.delete': z.null(),
	'feeds.list': z.looseObject({ feeds: z.array(feedReply) }),
	'feeds.create': z.looseObject({
		id: id,
		name: text.nullish(),
		url: text.nullish(),
		enabled: flag.nullish(),
		importTags: flag.nullish(),
		lastFetchedStatus: text.nullish(),
		lastFetchedAt: text.nullish(),
		lastSuccessfulFetchAt: text.nullish(),
	}),
	'feeds.get': z.looseObject({
		id: id,
		name: text.nullish(),
		url: text.nullish(),
		enabled: flag.nullish(),
		importTags: flag.nullish(),
		lastFetchedStatus: text.nullish(),
		lastFetchedAt: text.nullish(),
		lastSuccessfulFetchAt: text.nullish(),
	}),
	'feeds.update': z.looseObject({
		id: id,
		name: text.nullish(),
		url: text.nullish(),
		enabled: flag.nullish(),
		importTags: flag.nullish(),
		lastFetchedStatus: text.nullish(),
		lastFetchedAt: text.nullish(),
		lastSuccessfulFetchAt: text.nullish(),
	}),
	'feeds.enable': z.looseObject({
		id: id,
		name: text.nullish(),
		url: text.nullish(),
		enabled: flag.nullish(),
		importTags: flag.nullish(),
		lastFetchedStatus: text.nullish(),
		lastFetchedAt: text.nullish(),
		lastSuccessfulFetchAt: text.nullish(),
	}),
	'feeds.delete': z.null(),
	'feeds.fetch': z.null(),
};
