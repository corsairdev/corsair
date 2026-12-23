// Generated with endpoints/operation-types.ts from Readwise's API documentation:
// one entry per operation in readwise-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { readwiseSchemaEntry } from './openapi-schema';
import { createReadwiseOperation as op } from './operations';

export const readwiseEndpointsNested = {
	auth: {
		check: op('auth.check'),
	},
	bookTags: {
		create: op('bookTags.create'),
		delete: op('bookTags.delete'),
		get: op('bookTags.get'),
		list: op('bookTags.list'),
		update: op('bookTags.update'),
	},
	books: {
		get: op('books.get'),
		list: op('books.list'),
		update: op('books.update'),
	},
	dailyReview: {
		complete: op('dailyReview.complete'),
		get: op('dailyReview.get'),
	},
	documentTags: {
		list: op('documentTags.list'),
	},
	documents: {
		create: op('documents.create'),
		createHighlight: op('documents.createHighlight'),
		delete: op('documents.delete'),
		list: op('documents.list'),
		update: op('documents.update'),
		updateMany: op('documents.updateMany'),
	},
	highlightTags: {
		create: op('highlightTags.create'),
		delete: op('highlightTags.delete'),
		get: op('highlightTags.get'),
		list: op('highlightTags.list'),
		update: op('highlightTags.update'),
	},
	highlights: {
		createMany: op('highlights.createMany'),
		delete: op('highlights.delete'),
		export: op('highlights.export'),
		get: op('highlights.get'),
		list: op('highlights.list'),
		update: op('highlights.update'),
	},
} as const;

export const readwiseEndpointSchemas = {
	'auth.check': readwiseSchemaEntry('auth.check'),
	'bookTags.create': readwiseSchemaEntry('bookTags.create'),
	'bookTags.delete': readwiseSchemaEntry('bookTags.delete'),
	'bookTags.get': readwiseSchemaEntry('bookTags.get'),
	'bookTags.list': readwiseSchemaEntry('bookTags.list'),
	'bookTags.update': readwiseSchemaEntry('bookTags.update'),
	'books.get': readwiseSchemaEntry('books.get'),
	'books.list': readwiseSchemaEntry('books.list'),
	'books.update': readwiseSchemaEntry('books.update'),
	'dailyReview.complete': readwiseSchemaEntry('dailyReview.complete'),
	'dailyReview.get': readwiseSchemaEntry('dailyReview.get'),
	'documentTags.list': readwiseSchemaEntry('documentTags.list'),
	'documents.create': readwiseSchemaEntry('documents.create'),
	'documents.createHighlight': readwiseSchemaEntry('documents.createHighlight'),
	'documents.delete': readwiseSchemaEntry('documents.delete'),
	'documents.list': readwiseSchemaEntry('documents.list'),
	'documents.update': readwiseSchemaEntry('documents.update'),
	'documents.updateMany': readwiseSchemaEntry('documents.updateMany'),
	'highlightTags.create': readwiseSchemaEntry('highlightTags.create'),
	'highlightTags.delete': readwiseSchemaEntry('highlightTags.delete'),
	'highlightTags.get': readwiseSchemaEntry('highlightTags.get'),
	'highlightTags.list': readwiseSchemaEntry('highlightTags.list'),
	'highlightTags.update': readwiseSchemaEntry('highlightTags.update'),
	'highlights.createMany': readwiseSchemaEntry('highlights.createMany'),
	'highlights.delete': readwiseSchemaEntry('highlights.delete'),
	'highlights.export': readwiseSchemaEntry('highlights.export'),
	'highlights.get': readwiseSchemaEntry('highlights.get'),
	'highlights.list': readwiseSchemaEntry('highlights.list'),
	'highlights.update': readwiseSchemaEntry('highlights.update'),
} satisfies RequiredPluginEndpointSchemas<typeof readwiseEndpointsNested>;

export const readwiseEndpointMeta = {
	'auth.check': {
		riskLevel: 'read',
		description:
			'Checks that the access token is valid: Readwise answers `204` with no body. A wrong token fails with 401.',
	},
	'bookTags.create': {
		riskLevel: 'write',
		description:
			'Adds a tag to a book and answers with the tag. A name the book already has is a 400 ("The fields user_book, name must make a unique set." in our test).',
	},
	'bookTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a tag from a book. Readwise answers `204` with no body.',
	},
	'bookTags.get': {
		riskLevel: 'read',
		description: 'Returns one tag of a book (`id` and `name`).',
	},
	'bookTags.list': {
		riskLevel: 'read',
		description:
			'Lists the tags on one book. The docs show a page (`count`, `next`, `results`, 100 per page by default, 1,000 at most), but Readwise answered a plain list of tags in our test on 2026-12-08, with or without `page_size` and `page`; this operation returns whichever of the two Readwise sends. (`highlightTags.list` does answer a page.)',
	},
	'bookTags.update': {
		riskLevel: 'write',
		description: "Renames one of a book's tags and answers with the tag.",
	},
	'books.get': {
		riskLevel: 'read',
		description:
			'Returns one book: title, author, category, source, highlight count, cover and tags.',
	},
	'books.list': {
		riskLevel: 'read',
		description:
			'Lists the books, articles, tweets, supplementals and podcasts the highlights come from, 100 per page by default (1,000 at most), with `count` and `next`. Filter by category, source, last update or last highlight. Readwise allows 20 requests a minute on this route (240 on most others).',
	},
	'books.update': {
		riskLevel: 'write',
		description:
			'Shows a new title or author in place of the original, changes the category, or sets the cover. `cover_image` is a base64 string or a data URI (JPEG, PNG, GIF or WebP); `null` goes back to the default cover. Answers with the book.',
	},
	'dailyReview.complete': {
		riskLevel: 'write',
		description:
			'Marks the latest daily review complete and answers with its id and `review_completed: true`. Takes no input: the docs\' examples send no body. With no daily review yet (a new account, in our test) Readwise answers 404 `{"detail": "Review not found."}`.',
	},
	'dailyReview.get': {
		riskLevel: 'read',
		description:
			'Returns the highlights of the latest daily review, with its id, link and whether it is completed. With no daily review yet, Readwise answers 404 `{"detail": "Review not found."}`.',
	},
	'documentTags.list': {
		riskLevel: 'read',
		description:
			'Lists the tags used in Reader, each with its `key` (what `tag` on `documents.list` takes) and `name`; page through with `pageCursor`. Readwise allows 20 requests a minute on this route.',
	},
	'documents.create': {
		riskLevel: 'write',
		description:
			"Saves a document to Reader. Without `html`, Reader fetches the URL from the open web; with `html`, that is the content (`should_clean_html: true` cleans it and reads the title and author from it). Answers `201` with the new document's `id` and Reader `url`, or `200` when the URL was saved before. Readwise allows 50 requests a minute on this route. To highlight a passage of a saved document, use `documents.createHighlight`.",
	},
	'documents.createHighlight': {
		riskLevel: 'write',
		description:
			'Highlights a passage of a saved document: `parent_id` is the document and `content` the passage as it reads in the document\'s content (`documents.list` with `withHtmlContent: true` shows it). A passage Reader can\'t find is a 400 ("Text not found in document.") and nothing is created: copy it exactly, quotes and punctuation included. A passage already highlighted answers `200` with that highlight, and its note is set to `notes` when sent (`""` clears it). Readwise allows 50 requests a minute on this route.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a document with its highlights and their notes; deleting a highlight also deletes its note. A note cannot be deleted directly: clear `notes` on its highlight with `documents.update`. Readwise answers `204` with no body and allows 20 requests a minute on this route.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			"Lists Reader documents, newest first, 100 per page at most; page through with `pageCursor` until `nextPageCursor` is null. Highlights and notes made in Reader are documents too, with `parent_id` set. Filter by id, location, category, tags or `updatedAfter`; `withHtmlContent: true` adds each document's `html_content`. Readwise allows 20 requests a minute on this route.",
	},
	'documents.update': {
		riskLevel: 'write',
		description:
			'Changes a document\'s fields; the ones left out stay as they are. Move it with `location`, mark it seen with `seen`, set `reading_progress` (0 to 1; not for PDFs), replace `tags` or `notes` (`""` clears the note). On a highlight only `notes` and `tags` are accepted (any other field is a 400); a note itself cannot be updated: update `notes` on its highlight. Answers with the document\'s `id` and `url`. Readwise allows 50 requests a minute on this route.',
	},
	'documents.updateMany': {
		riskLevel: 'write',
		description:
			'Updates up to 50 documents in one request; each item names a document `id` and the fields to change on it. Readwise answers `200` when every update succeeded and `207` when some failed: check `success` and `error` on each result. Readwise allows 20 requests a minute on this route.',
	},
	'highlightTags.create': {
		riskLevel: 'write',
		description: 'Adds a tag to a highlight and answers with the tag.',
	},
	'highlightTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a tag from a highlight. Readwise answers `204` with no body.',
	},
	'highlightTags.get': {
		riskLevel: 'read',
		description: 'Returns one tag of a highlight (`id` and `name`).',
	},
	'highlightTags.list': {
		riskLevel: 'read',
		description:
			'Lists the tags on one highlight, 100 per page by default (1,000 at most), with `count` and `next`.',
	},
	'highlightTags.update': {
		riskLevel: 'write',
		description: "Renames one of a highlight's tags and answers with the tag.",
	},
	'highlights.createMany': {
		riskLevel: 'write',
		description:
			"Saves one or more highlights to the account, from the same or several books, articles or podcasts. Readwise de-dupes highlights by title, author, text and source URL: sending the same highlight again creates nothing (`modified_highlights` comes back empty). In our test the same four fields sent without the first request's `source_type` and `category` made a new highlight in a separate book, so send them the same way each time. A highlight with a `highlight_url` that was sent before gets the new `text` (an update). The answer lists the books that were created or updated, each with `modified_highlights`: the ids of the highlights this request created or changed.",
	},
	'highlights.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a highlight. Readwise answers `204` with no body.',
	},
	'highlights.export': {
		riskLevel: 'read',
		description:
			"Pulls the account's highlights grouped by book, every field included. Page through with `pageCursor` until `nextPageCursor` is null; later, pass `updatedAfter` to get only what changed, and `includeDeleted: true` to learn about deletions. For `updatedAfter`, note the time before the first page request of a pull and keep it only once every page has arrived: a highlight changed during the pull then comes back next time, so upsert by `id`. All dates are UTC.",
	},
	'highlights.get': {
		riskLevel: 'read',
		description:
			'Returns one highlight: its text, note, location, color, tags, book id and Readwise link.',
	},
	'highlights.list': {
		riskLevel: 'read',
		description:
			"Lists the account's highlights, 100 per page by default (1,000 at most), with the total `count` and `next` page URL. Filter by book, by last update or by when the highlight was made. Readwise allows 20 requests a minute on this route (240 on most others).",
	},
	'highlights.update': {
		riskLevel: 'write',
		description:
			"Changes a highlight's text, note, location, URL or color; fields left out stay as they are. Answers with the updated highlight.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof readwiseEndpointsNested>;
