import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/);
// Digits only, so that the check and the request can't read it in two ways.
export const folderId = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/),
]);
const stamp = z.number().int().min(1);
const tagName = z.string().trim().min(1);
const tag = z.looseObject({
	id: reference,
	name: z.string(),
	slug: z.string().nullish(),
	count: numeric.nullish(),
});
const bookmark = z.looseObject({
	id: reference,
	url: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	image: z.string().nullish(),
	progress: z
		.looseObject({
			percentage: numeric.nullish(),
			timestamp: numeric.nullish(),
		})
		.nullish(),
	liked: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	time: numeric.nullish().describe('When it was saved, in Unix seconds.'),
	pubtime: numeric.nullish(),
	author: z.string().nullish(),
	folder_id: reference.nullish(),
	tags: z.array(tag).nullish(),
	private_source: z.string().nullish(),
	category: numeric
		.nullish()
		.describe(
			'0 article, 1 email, 2 video, 3 PDF, 4 social, 5 text, 6 Markdown.',
		),
});
const folder = z.looseObject({
	id: reference,
	title: z.string(),
	slug: z.string().nullish(),
	position: numeric.nullish(),
	public: z
		.boolean()
		.nullish()
		.describe("Whether it is on the person's public profile."),
	count: numeric.nullish(),
});
const highlight = z.looseObject({
	id: reference,
	bookmark_id: reference.nullish(),
	text: z.string().nullish(),
	note: z.string().nullish(),
	position: numeric.nullish(),
	time: numeric.nullish(),
});
const article = z.looseObject({
	metadata: z
		.looseObject({
			title: z.string().nullish(),
			author: z
				.looseObject({ name: z.string().nullish(), url: z.string().nullish() })
				.nullish(),
			pubtime: numeric.nullish(),
			thumbnail: z.string().nullish(),
			description: z.string().nullish(),
			private_source: z.string().nullish(),
			category: numeric.nullish(),
		})
		.nullish(),
	content: z.looseObject({
		body: z.string().nullish().describe('The article as HTML.'),
		images: z.array(z.string()).nullish(),
		words: numeric.nullish(),
		paywalled: z
			.boolean()
			.nullish()
			.describe('The page looked paywalled, so this may be a preview.'),
		direction: z.string().nullish(),
	}),
});
const placed = {
	title: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Instapaper looks the title up when you leave it out, which is slower.',
		),
	description: z.string().optional(),
	folder_id: folderId
		.optional()
		.describe('Save it in this folder. A public folder is refused.'),
	archived: z.boolean().optional().describe('Save it straight to the archive.'),
	tags: z
		.array(z.strictObject({ name: tagName }))
		.optional()
		.describe('Tags by name. New ones are created.'),
};

export const instapaperEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'bookmarks.list': z
		.strictObject({
			section: z
				.enum(['home', 'archive', 'liked', 'folder', 'tag'])
				.optional()
				.describe('home by default. A folder_id or tag picks its own section.'),
			folder_id: folderId.optional(),
			tag: z.string().min(1).optional().describe('The name of the tag.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('Up to 500 at a time. 25 by default.'),
			offset: z.number().int().min(0).optional().describe('How many to skip.'),
		})
		.refine((v) => !(v.folder_id !== undefined && v.tag !== undefined), {
			path: ['tag'],
			message: 'Send either folder_id or tag',
		})
		.refine((v) => v.section !== 'folder' || v.folder_id !== undefined, {
			path: ['folder_id'],
			message: 'Send the folder_id',
		})
		.refine((v) => v.section !== 'tag' || v.tag !== undefined, {
			path: ['tag'],
			message: 'Send the tag',
		}),
	'bookmarks.listChanges': z.strictObject({
		since: stamp.describe('Unix seconds.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Up to 500 at a time. 25 by default.'),
		offset: z.number().int().min(0).optional().describe('How many to skip.'),
	}),
	'bookmarks.save': z.strictObject({
		body: z.strictObject({
			url: z.url({ protocol: /^https?$/ }),
			...placed,
			canonicalize: z
				.boolean()
				.optional()
				.describe(
					'Set false to keep the address as it is, without following redirects.',
				),
			content: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The full HTML of the article, for sites Instapaper cannot read. Keep it as the page shows it.',
				),
		}),
	}),
	'bookmarks.savePrivate': z.strictObject({
		body: z.strictObject({
			private_source: z
				.string()
				.min(1)
				.describe(
					'A short label for where it comes from, such as Acme Reader.',
				),
			content: z.string().min(1).describe('The full text as HTML.'),
			...placed,
		}),
	}),
	'bookmarks.update': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
		body: z
			.strictObject({
				title: z.string().min(1).optional(),
				description: z.string().optional(),
				progress: z
					.strictObject({
						percentage: z
							.number()
							.min(0)
							.max(1)
							.describe('0 is the start and 1 the end.'),
						timestamp: stamp.describe(
							'When they got there, in Unix seconds. One older than the saved one is ignored.',
						),
					})
					.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'bookmarks.move': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
		body: z.strictObject({
			section: z
				.string()
				.regex(/^(archive|home|[1-9]\d*)$/)
				.describe('archive, home, or the id of a folder as text.'),
		}),
	}),
	'bookmarks.publish': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
		body: z.strictObject({
			section: z
				.string()
				.regex(/^[1-9]\d*$/)
				.describe('The id of the folder as text.'),
		}),
	}),
	'bookmarks.like': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
	}),
	'bookmarks.unlike': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
	}),
	'bookmarks.updateTags': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
		body: z
			.strictObject({
				add_tags: z
					.array(
						z.union([
							z.strictObject({ id: identifier }),
							z.strictObject({ name: tagName }),
						]),
					)
					.optional()
					.describe('Tags by id or by name. New names are created.'),
				remove_tags: z.array(z.strictObject({ id: identifier })).optional(),
			})
			.refine((v) => Boolean(v.add_tags?.length || v.remove_tags?.length), {
				path: ['add_tags'],
				message: 'Send a tag to add or remove',
			}),
	}),
	'bookmarks.delete': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
	}),
	'bookmarks.getContent': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
		use_cache: z
			.enum(['0', '1'])
			.optional()
			.describe('0 skips the parser cache.'),
		force: z.literal('1').optional().describe('1 reads the page again.'),
	}),
	'bookmarks.parseHtml': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
		body: z.strictObject({
			content: z.string().min(1).describe('The HTML of the article.'),
			use_cache: z.boolean().optional(),
			force: z.boolean().optional(),
		}),
	}),
	'folders.list': z.strictObject({}),
	'folders.create': z.strictObject({
		body: z.strictObject({ title: z.string().trim().min(1) }),
	}),
	'folders.reorder': z.strictObject({
		body: z.strictObject({
			order: z
				.array(
					z.strictObject({
						folder_id: folderId,
						position: z.number().int().min(1),
					}),
				)
				.min(1),
		}),
	}),
	'folders.delete': z.strictObject({ folder_id: folderId }),
	'tags.list': z.strictObject({}),
	'tags.create': z.strictObject({ body: z.strictObject({ name: tagName }) }),
	'tags.rename': z.strictObject({
		tag_id: segment,
		body: z.strictObject({ name: tagName }),
	}),
	'highlights.list': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
	}),
	'highlights.create': z.strictObject({
		bookmark_id: segment.describe('The id from bookmarks.list.'),
		body: z.strictObject({
			text: z
				.string()
				.trim()
				.min(1)
				.describe('The passage, as it stands in the article.'),
			note: z.string().optional(),
			position: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Which occurrence of the passage, from 0. Send it when the passage appears more than once.',
				),
		}),
	}),
	'highlights.delete': z.strictObject({ highlight_id: segment }),
};
export const instapaperEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id: reference,
		username: z.string().nullish(),
		premium: z.boolean().nullish(),
	}),
	'bookmarks.list': z.looseObject({
		bookmarks: z.array(bookmark),
		total: numeric.nullish(),
	}),
	'bookmarks.listChanges': z.looseObject({
		bookmarks: z.array(bookmark),
		deleted_ids: z.array(reference).nullish(),
		total: numeric.nullish(),
	}),
	'bookmarks.save': bookmark,
	'bookmarks.savePrivate': bookmark,
	'bookmarks.update': bookmark,
	'bookmarks.move': bookmark,
	'bookmarks.publish': bookmark,
	'bookmarks.like': bookmark,
	'bookmarks.unlike': bookmark,
	'bookmarks.updateTags': z.looseObject({
		created_tags: z.array(tag).nullish(),
		tags: z.array(tag),
	}),
	'bookmarks.delete': z.null(),
	'bookmarks.getContent': article,
	'bookmarks.parseHtml': article,
	'folders.list': z.looseObject({ folders: z.array(folder) }),
	'folders.create': folder,
	'folders.reorder': z.looseObject({ folders: z.array(folder) }),
	'folders.delete': z.null(),
	'tags.list': z.looseObject({ tags: z.array(tag) }),
	'tags.create': tag,
	'tags.rename': tag,
	'highlights.list': z.looseObject({ highlights: z.array(highlight) }),
	'highlights.create': highlight,
	'highlights.delete': z.null(),
};
