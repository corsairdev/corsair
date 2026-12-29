// Generated from Readwise's API documentation (https://readwise.io/api_deets and https://readwise.io/reader_api,
// fetched 2026-12-08); readwise-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. The plugin generator is kept outside the repo: a
// change to an operation goes in readwise-manifest.json and here together.

export type ReadwiseJsonValue =
	| null
	| boolean
	| number
	| string
	| ReadwiseJsonValue[]
	| { [key: string]: ReadwiseJsonValue | undefined };

export const READWISE_OPERATION_IDS = [
	'auth.check',
	'bookTags.create',
	'bookTags.delete',
	'bookTags.get',
	'bookTags.list',
	'bookTags.update',
	'books.get',
	'books.list',
	'books.update',
	'dailyReview.complete',
	'dailyReview.get',
	'documentTags.list',
	'documents.create',
	'documents.createHighlight',
	'documents.delete',
	'documents.list',
	'documents.update',
	'documents.updateMany',
	'highlightTags.create',
	'highlightTags.delete',
	'highlightTags.get',
	'highlightTags.list',
	'highlightTags.update',
	'highlights.createMany',
	'highlights.delete',
	'highlights.export',
	'highlights.get',
	'highlights.list',
	'highlights.update',
] as const;

export type ReadwiseOperationId = (typeof READWISE_OPERATION_IDS)[number];

/** A book, article, tweet thread or podcast: the source of highlights. */
export type ReadwiseBook = {
	/** The book id. */
	id?: number | null;
	title?: string | null;
	author?: string | null;
	/** `books`, `articles`, `tweets`, `supplementals` or `podcasts`. */
	category?: string | null;
	/** Where the highlights came from (`kindle`, `api_article`, `reader`, ...). */
	source?: string | null;
	num_highlights?: number | null;
	last_highlight_at?: string | null;
	updated?: string | null;
	cover_image_url?: string | null;
	/** The book in the Readwise web app. */
	highlights_url?: string | null;
	source_url?: string | null;
	asin?: string | null;
	tags?: Array<ReadwiseTag> | null;
	document_note?: string | null;
};

/** A book that `highlights.createMany` created or updated. */
export type ReadwiseCreatedBook = {
	/** The book id. */
	id?: number | null;
	title?: string | null;
	author?: string | null;
	/** `books`, `articles`, `tweets`, `supplementals` or `podcasts`. */
	category?: string | null;
	/** Where the highlights came from (`kindle`, `api_article`, `reader`, ...). */
	source?: string | null;
	num_highlights?: number | null;
	last_highlight_at?: string | null;
	updated?: string | null;
	cover_image_url?: string | null;
	/** The book in the Readwise web app. */
	highlights_url?: string | null;
	source_url?: string | null;
	asin?: string | null;
	tags?: Array<ReadwiseTag> | null;
	document_note?: string | null;
	/** The highlights this request created or updated. */
	modified_highlights?: Array<number> | null;
};

/** A Reader document. Highlights and notes are documents too, with `parent_id` set. */
export type ReadwiseDocument = {
	/** The document id. */
	id?: string | null;
	/** The document in the Reader web app. */
	url?: string | null;
	/** The original URL. */
	source_url?: string | null;
	title?: string | null;
	author?: string | null;
	source?: string | null;
	/** `article`, `email`, `rss`, `highlight`, `note`, `pdf`, `epub`, `tweet` or `video`. */
	category?: string | null;
	/** `new`, `later`, `shortlist`, `archive` or `feed`. */
	location?: string | null;
	/** Tags, keyed by tag key (`{}` when none). */
	tags?: Record<string, ReadwiseJsonValue> | null;
	site_name?: string | null;
	word_count?: number | null;
	reading_time?: string | null;
	listening_time?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The document note, or the note on a highlight. */
	notes?: string | null;
	published_date?: string | null;
	summary?: string | null;
	image_url?: string | null;
	/** For a highlight, its document; for a note, its highlight. */
	parent_id?: string | null;
	/** A highlight's character offset in the parent's plain text. */
	highlight_offset?: number | null;
	/** A highlight's `<start>,<end>` position in the parent's `html_content`. */
	highlight_location?: string | null;
	reading_progress?: number | null;
	first_opened_at?: string | null;
	last_opened_at?: string | null;
	saved_at?: string | null;
	last_moved_at?: string | null;
	/** The content as HTML, with `withHtmlContent`. */
	html_content?: string | null;
};

export type ReadwiseDocumentTag = {
	/** The tag key, as `tag` on `documents.list` takes it. */
	key?: string | null;
	name?: string | null;
};

export type ReadwiseExportBook = {
	/** The book id (as `id` elsewhere). */
	user_book_id?: number | null;
	is_deleted?: boolean | null;
	title?: string | null;
	author?: string | null;
	readable_title?: string | null;
	source?: string | null;
	cover_image_url?: string | null;
	unique_url?: string | null;
	book_tags?: Array<ReadwiseTag> | null;
	category?: string | null;
	document_note?: string | null;
	summary?: string | null;
	readwise_url?: string | null;
	source_url?: string | null;
	/** The Reader document id, when `source` is `reader`. */
	external_id?: string | null;
	asin?: string | null;
	highlights?: Array<ReadwiseExportHighlight> | null;
};

export type ReadwiseExportHighlight = {
	id?: number | null;
	/** Set on deleted highlights (with `includeDeleted`). */
	is_deleted?: boolean | null;
	text?: string | null;
	location?: number | null;
	location_type?: string | null;
	note?: string | null;
	color?: string | null;
	highlighted_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	external_id?: string | null;
	end_location?: number | null;
	url?: string | null;
	book_id?: number | null;
	tags?: Array<ReadwiseTag> | null;
	is_favorite?: boolean | null;
	is_discard?: boolean | null;
	readwise_url?: string | null;
};

export type ReadwiseHighlight = {
	/** The highlight id. */
	id?: number | null;
	/** The highlighted text. */
	text?: string | null;
	/** The note on the highlight. */
	note?: string | null;
	/** The highlight's location in the source. */
	location?: number | null;
	/** How `location` counts: page, location, order, offset or time_offset. */
	location_type?: string | null;
	/** When the highlight was made (ISO 8601); not set on some highlights. */
	highlighted_at?: string | null;
	/** When Readwise stored it. */
	created_at?: string | null;
	/** Last update. */
	updated?: string | null;
	/** The unique URL of the highlight (a tweet or a podcast snippet). */
	url?: string | null;
	/** The color tag (`""` when none). */
	color?: string | null;
	/** The book (source) the highlight belongs to. */
	book_id?: number | null;
	/** The id in the app the highlight came from. */
	external_id?: string | null;
	tags?: Array<ReadwiseTag> | null;
	/** Where the highlight ends. */
	end_location?: number | null;
	/** The highlight in the Readwise web app. */
	readwise_url?: string | null;
};

export type ReadwiseReviewHighlight = {
	id?: number | null;
	text?: string | null;
	title?: string | null;
	author?: string | null;
	url?: string | null;
	source_url?: string | null;
	source_type?: string | null;
	category?: string | null;
	location_type?: string | null;
	location?: number | null;
	note?: string | null;
	highlighted_at?: string | null;
	highlight_url?: string | null;
	image_url?: string | null;
	api_source?: string | null;
};

export type ReadwiseSavedDocument = {
	/** The document id. */
	id?: string | null;
	/** The document in the Reader web app. */
	url?: string | null;
};

/** A tag on a highlight or a book. */
export type ReadwiseTag = {
	/** The tag id. */
	id?: number | null;
	/** The tag name. */
	name?: string | null;
};

export type ReadwiseOperationInputs = {
	'auth.check': Record<string, never>;
	'bookTags.create': {
		/** The book id. */
		id: number;
		/** The tag's name (127 characters at most). */
		name: string;
	};
	'bookTags.delete': {
		/** The book id. */
		id: number;
		/** The tag id. */
		tagId: number;
	};
	'bookTags.get': {
		/** The book id. */
		id: number;
		/** The tag id. */
		tagId: number;
	};
	'bookTags.list': {
		/** The book id. */
		id: number;
		/** Results per page (default is 100, max is 1000). */
		page_size?: number;
		/** The page number (the pagination counter), from 1. */
		page?: number;
	};
	'bookTags.update': {
		/** The book id. */
		id: number;
		/** The tag id. */
		tagId: number;
		/** The tag's new name. */
		name: string;
	};
	'books.get': {
		/** The book id. */
		id: number;
	};
	'books.list': {
		/** Results per page (default is 100, max is 1000). */
		page_size?: number;
		/** The page number (the pagination counter), from 1. */
		page?: number;
		/** Only this category: `books`, `articles`, `tweets`, `supplementals` or `podcasts`. */
		category?: 'books' | 'articles' | 'tweets' | 'supplementals' | 'podcasts';
		/** Only books from this source, such as `kindle` or `api_article`. */
		source?: string;
		/** Last updated before (ISO 8601, such as `2020-02-01T21:35:53Z`). */
		updated__lt?: string;
		/** Last updated after (ISO 8601, such as `2020-02-01T21:35:53Z`). */
		updated__gt?: string;
		/** Last highlight made before (some books have none) (ISO 8601, such as `2020-02-01T21:35:53Z`). */
		last_highlight_at__lt?: string;
		/** Last highlight made after (some books have none) (ISO 8601, such as `2020-02-01T21:35:53Z`). */
		last_highlight_at__gt?: string;
	};
	'books.update': {
		/** The book id. */
		id: number;
		/** A new title, shown in place of the original. */
		title_override?: string;
		/** A new author, shown in place of the original. */
		author_override?: string;
		/** `books`, `articles`, `tweets` or `podcasts`. */
		category?: 'books' | 'articles' | 'tweets' | 'podcasts';
		/** A new cover as base64 or a data URI (`data:image/png;base64,...`); JPEG, PNG, GIF or WebP. `null` removes it. */
		cover_image?: string | null;
	};
	'dailyReview.complete': Record<string, never>;
	'dailyReview.get': Record<string, never>;
	'documentTags.list': {
		/** The `nextPageCursor` of the previous page. */
		pageCursor?: string;
	};
	'documents.create': {
		/** The document's unique URL. Without one, a made-up value such as `https://yourapp.com#document1`. */
		url: string;
		/** The document's content as valid HTML. Without it, Reader scrapes the URL. */
		html?: string;
		/** Only with `html`: `true` cleans the HTML and parses the title and author from it (default `false`). */
		should_clean_html?: boolean;
		/** Overwrites the document's title. */
		title?: string;
		/** Overwrites the document's author. */
		author?: string;
		/** A summary of the document. */
		summary?: string;
		/** The document's language code, such as `en`, `de` or `en-US`. Without it, Reader detects the language. */
		language?: string;
		/** When the document was published (ISO 8601; UTC by default), such as `2020-07-14T20:11:24+00:00`. */
		published_date?: string;
		/** A cover image URL. */
		image_url?: string;
		/** Where it starts: `new` (default), `later`, `archive` or `feed`. A location the user turned off becomes their default one. */
		location?: 'new' | 'later' | 'archive' | 'feed';
		/** `article`, `email`, `rss`, `pdf`, `epub`, `tweet` or `video`; guessed from the URL by default (usually `article`). */
		category?: 'article' | 'email' | 'rss' | 'pdf' | 'epub' | 'tweet' | 'video';
		/** The source of the document (your app). */
		saved_using?: string;
		/** Tags, such as `["tag1", "tag2"]`. */
		tags?: Array<string>;
		/** A top-level note on the document. */
		notes?: string;
	};
	'documents.createHighlight': {
		/** The id of the document to highlight. */
		parent_id: string;
		/** The passage to highlight, as it reads in the parent document's content. */
		content: string;
		/** The note on the highlight. */
		notes?: string;
		/** Tags, such as `["tag1", "tag2"]`. */
		tags?: Array<string>;
		/** The source of the highlight (your app). */
		saved_using?: string;
	};
	'documents.delete': {
		/** The document id (from `documents.list` or `documents.create`). */
		id: string;
	};
	'documents.list': {
		/** One document by id. */
		id?: string;
		/** Only documents updated after this date (ISO 8601). */
		updatedAfter?: string;
		/** `new`, `later`, `shortlist`, `archive` or `feed`. */
		location?: 'new' | 'later' | 'shortlist' | 'archive' | 'feed';
		/** `article`, `email`, `rss`, `highlight`, `note`, `pdf`, `epub`, `tweet` or `video`. */
		category?:
			| 'article'
			| 'email'
			| 'rss'
			| 'highlight'
			| 'note'
			| 'pdf'
			| 'epub'
			| 'tweet'
			| 'video';
		/** Tag keys (up to 5): documents having all of them. `[""]` finds untagged documents. `documentTags.list` lists the keys. */
		tag?: Array<string>;
		/** Documents per page, 1 to 100 (default 100). */
		limit?: number;
		/** The `nextPageCursor` of the previous page. */
		pageCursor?: string;
		/** `true` adds each document's `html_content` (slightly slower). */
		withHtmlContent?: boolean;
	};
	'documents.update': {
		/** The document id (from `documents.list` or `documents.create`). */
		id: string;
		/** Overwrites the document's title. */
		title?: string;
		/** Overwrites the document's author. */
		author?: string;
		/** A summary of the document. */
		summary?: string;
		/** The document's language code, such as `en`, `de` or `en-US`. */
		language?: string;
		/** When the document was published (ISO 8601; UTC by default), such as `2020-07-14T20:11:24+00:00`. */
		published_date?: string;
		/** A cover image URL. */
		image_url?: string;
		/** `true` marks it seen (sets `first_opened_at` and `last_opened_at`); `false` clears them. */
		seen?: boolean;
		/** Reading progress from 0 to 1, as in `documents.list`; not yet for PDFs. */
		reading_progress?: number;
		/** `new`, `later`, `archive` or `feed`. A location the user turned off becomes their default one. */
		location?: 'new' | 'later' | 'archive' | 'feed';
		/** `article`, `email`, `rss`, `highlight`, `note`, `pdf`, `epub`, `tweet` or `video`. */
		category?:
			| 'article'
			| 'email'
			| 'rss'
			| 'highlight'
			| 'note'
			| 'pdf'
			| 'epub'
			| 'tweet'
			| 'video';
		/** The tags (replaces the current ones), such as `["tag1", "tag2"]`. */
		tags?: Array<string>;
		/** Replaces the document note, or the note on a highlight; `""` clears it. */
		notes?: string;
	};
	'documents.updateMany': {
		/** The changes, one item per document (50 at most). */
		updates: Array<{
			/** The document to update. */
			id: string;
			title?: string;
			author?: string;
			summary?: string;
			/** The document's language code, such as `en`, `de` or `en-US`. */
			language?: string;
			/** When the document was published (ISO 8601; UTC by default), such as `2020-07-14T20:11:24+00:00`. */
			published_date?: string;
			/** A cover image URL. */
			image_url?: string;
			/** Mark the document seen or unseen. */
			seen?: boolean;
			/** From 0 to 1 (not for PDFs). */
			reading_progress?: number;
			location?: 'new' | 'later' | 'archive' | 'feed';
			category?:
				| 'article'
				| 'email'
				| 'rss'
				| 'pdf'
				| 'epub'
				| 'tweet'
				| 'video';
			/** The tags (replaces all current ones). */
			tags?: Array<string>;
			/** Replaces the document note. */
			notes?: string;
		}>;
	};
	'highlightTags.create': {
		/** The highlight id. */
		id: number;
		/** The tag's name (127 characters at most). */
		name: string;
	};
	'highlightTags.delete': {
		/** The highlight id. */
		id: number;
		/** The tag id. */
		tagId: number;
	};
	'highlightTags.get': {
		/** The highlight id. */
		id: number;
		/** The tag id. */
		tagId: number;
	};
	'highlightTags.list': {
		/** The highlight id. */
		id: number;
		/** Results per page (default is 100, max is 1000). */
		page_size?: number;
		/** The page number (the pagination counter), from 1. */
		page?: number;
	};
	'highlightTags.update': {
		/** The highlight id. */
		id: number;
		/** The tag id. */
		tagId: number;
		/** The tag's new name. */
		name: string;
	};
	'highlights.createMany': {
		/** The highlights to save (one or more). */
		highlights: Array<{
			/** The highlight text (8,191 characters at most); the only required field. */
			text: string;
			/** Title of the book, article or podcast (the "source"), 511 characters at most. Without one, the highlight goes into a generic "Quotes" book. */
			title?: string;
			/** Author of the source (1,024 characters at most). */
			author?: string;
			/** A cover image URL for the source (2,047 characters at most). */
			image_url?: string;
			/** The URL of the article or podcast (2,047 characters at most). */
			source_url?: string;
			/** A unique identifier for your app, 3 to 64 characters without spaces, such as `my_app`. */
			source_type?: string;
			/** Where the highlight shows in the dashboard. Without it: `articles` when `source_url` is set, else `books`. */
			category?: 'books' | 'articles' | 'tweets' | 'podcasts';
			/** A note on the highlight (8,191 characters at most); inline `.tags` in it create tags. */
			note?: string;
			/** The highlight's location in the source, used to order highlights. With `location_type: time_offset`, seconds from the start of the recording. */
			location?: number;
			/** How `location` counts (default `order`); set `location` with any other type. */
			location_type?:
				| 'page'
				| 'location'
				| 'none'
				| 'order'
				| 'offset'
				| 'time_offset';
			/** When the highlight was made (ISO 8601; UTC by default), such as `2020-07-14T20:11:24+00:00`. */
			highlighted_at?: string;
			/** A unique URL for this highlight (a tweet or a podcast snippet), 4,095 characters at most. Sending it again with new `text` updates that highlight. */
			highlight_url?: string;
		}>;
	};
	'highlights.delete': {
		/** The highlight id. */
		id: number;
	};
	'highlights.export': {
		/** Only highlights updated after this date (ISO 8601). */
		updatedAfter?: string;
		/** Book ids (`user_book_id`s): only the highlights of these books. Sent comma-separated, as the docs ask. */
		ids?: Array<number>;
		/** `true` also returns deleted highlights (with `is_deleted: true`), to sync deletions. */
		includeDeleted?: boolean;
		/** The `nextPageCursor` of the previous page. */
		pageCursor?: string;
	};
	'highlights.get': {
		/** The highlight id. */
		id: number;
	};
	'highlights.list': {
		/** Results per page (default is 100, max is 1000). */
		page_size?: number;
		/** The page number (the pagination counter), from 1. */
		page?: number;
		/** Only the highlights of this book (see `books.list`). */
		book_id?: number;
		/** Last updated before (ISO 8601, such as `2020-02-01T21:35:53Z`). */
		updated__lt?: string;
		/** Last updated after (ISO 8601, such as `2020-02-01T21:35:53Z`). */
		updated__gt?: string;
		/** Made before (some highlights have no `highlighted_at`) (ISO 8601, such as `2020-02-01T21:35:53Z`). */
		highlighted_at__lt?: string;
		/** Made after (some highlights have no `highlighted_at`) (ISO 8601, such as `2020-02-01T21:35:53Z`). */
		highlighted_at__gt?: string;
	};
	'highlights.update': {
		/** The highlight id. */
		id: number;
		/** The highlight text. */
		text?: string;
		/** The note on the highlight (`""` clears it). */
		note?: string;
		/** The highlight's location in the source, used to order highlights. */
		location?: number;
		/** The unique URL of the highlight (a tweet or a podcast snippet). */
		url?: string;
		/** The color tag: yellow, blue, pink, orange, green or purple. */
		color?: 'yellow' | 'blue' | 'pink' | 'orange' | 'green' | 'purple';
	};
};

export type ReadwiseOperationOutputs = {
	'auth.check': {
		/** Readwise accepted the call; it answered with no body. */
		success: true;
	};
	'bookTags.create': ReadwiseTag;
	'bookTags.delete': {
		/** Readwise accepted the call; it answered with no body. */
		success: true;
	};
	'bookTags.get': ReadwiseTag;
	'bookTags.list':
		| Array<ReadwiseTag>
		| {
				/** Results in all pages. */
				count?: number | null;
				/** The next page URL; null on the last page. */
				next?: string | null;
				previous?: string | null;
				results?: Array<ReadwiseTag> | null;
		  };
	'bookTags.update': ReadwiseTag;
	'books.get': ReadwiseBook;
	'books.list': {
		/** Results in all pages. */
		count?: number | null;
		/** The next page URL; null on the last page. */
		next?: string | null;
		previous?: string | null;
		results?: Array<ReadwiseBook> | null;
	};
	'books.update': ReadwiseBook;
	'dailyReview.complete': {
		review_id?: number | null;
		review_completed?: boolean | null;
	};
	'dailyReview.get': {
		review_id?: number | null;
		review_url?: string | null;
		review_completed?: boolean | null;
		highlights?: Array<ReadwiseReviewHighlight> | null;
	};
	'documentTags.list': {
		/** Tags in all pages. */
		count?: number | null;
		/** Pass as `pageCursor` for the next page; null on the last page. */
		nextPageCursor?: string | null;
		results?: Array<ReadwiseDocumentTag> | null;
	};
	'documents.create': ReadwiseSavedDocument;
	'documents.createHighlight': ReadwiseSavedDocument;
	'documents.delete': {
		/** Readwise accepted the call; it answered with no body. */
		success: true;
	};
	'documents.list': {
		/** Documents in all pages. */
		count?: number | null;
		/** Pass as `pageCursor` for the next page; null on the last page. */
		nextPageCursor?: string | null;
		results?: Array<ReadwiseDocument> | null;
	};
	'documents.update': ReadwiseSavedDocument;
	'documents.updateMany': {
		results?: Array<{
			id?: string | null;
			success?: boolean | null;
			/** Why this item failed. */
			error?: string | null;
		}> | null;
	};
	'highlightTags.create': ReadwiseTag;
	'highlightTags.delete': {
		/** Readwise accepted the call; it answered with no body. */
		success: true;
	};
	'highlightTags.get': ReadwiseTag;
	'highlightTags.list': {
		/** Results in all pages. */
		count?: number | null;
		/** The next page URL; null on the last page. */
		next?: string | null;
		previous?: string | null;
		results?: Array<ReadwiseTag> | null;
	};
	'highlightTags.update': ReadwiseTag;
	'highlights.createMany': Array<ReadwiseCreatedBook>;
	'highlights.delete': {
		/** Readwise accepted the call; it answered with no body. */
		success: true;
	};
	'highlights.export': {
		count?: number | null;
		/** Pass as `pageCursor` for the next page; null on the last page. */
		nextPageCursor?: string | null;
		results?: Array<ReadwiseExportBook> | null;
	};
	'highlights.get': ReadwiseHighlight;
	'highlights.list': {
		/** Results in all pages. */
		count?: number | null;
		/** The next page URL; null on the last page. */
		next?: string | null;
		previous?: string | null;
		results?: Array<ReadwiseHighlight> | null;
	};
	'highlights.update': ReadwiseHighlight;
};
