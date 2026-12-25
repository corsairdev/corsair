import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
const id = z.number().int().positive();
const text = z.string().min(1);
const loose = z.looseObject({});
const limit = z
	.number()
	.int()
	.min(1)
	.max(100)
	.optional()
	.describe('How many to return. The default is 25.');
const offset = z.number().int().min(0).optional().describe('How many to skip.');
const status = z
	.union([
		z.literal(1),
		z.literal(2),
		z.literal(3),
		z.literal(4),
		z.literal(5),
		z.literal(6),
	])
	.describe(
		'1 want to read, 2 currently reading, 3 read, 4 paused, 5 did not finish, 6 ignored.',
	);
const privacy = z
	.union([z.literal(1), z.literal(2), z.literal(3)])
	.describe('1 everyone, 2 followers, 3 only you.');
const precision = z
	.union([z.literal(1), z.literal(2), z.literal(3)])
	.describe(
		'How exact the finish date is: 1 the day, 2 the month, 3 the year.',
	);
const rating = z.number().min(0.5).max(5).multipleOf(0.5);
const some = <T extends z.ZodRawShape>(shape: T) =>
	z
		.strictObject(shape)
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		);
// The journal metadata and the conditions of a goal are JSON that Hardcover may extend.
const open = z.json().nullish();
const contributors = z
	.array(
		z.looseObject({
			contribution: z.string().nullish(),
			author: z
				.looseObject({ id: numeric, name: z.string().nullish() })
				.nullish(),
		}),
	)
	.nullish();
const book = z.looseObject({
	id,
	title: z.string().nullish(),
	subtitle: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	release_date: z.string().nullish(),
	release_year: z.number().nullish(),
	pages: z.number().nullish(),
	audio_seconds: z.number().nullish(),
	contributions: contributors,
	book_series: z
		.array(
			z.looseObject({
				position: z.number().nullish(),
				series: z
					.looseObject({ id: numeric, name: z.string().nullish() })
					.nullish(),
			}),
		)
		.nullish(),
});
const named = z.looseObject({ id: numeric, name: z.string().nullish() });
const edition = z.looseObject({
	id,
	book_id: z.number().nullish(),
	title: z.string().nullish(),
	isbn_10: z.string().nullish(),
	isbn_13: z.string().nullish(),
	asin: z.string().nullish(),
	pages: z.number().nullish(),
	audio_seconds: z.number().nullish(),
	edition_format: z.string().nullish(),
	release_date: z.string().nullish(),
	contributions: contributors,
	publisher: named.nullish(),
	language: z.looseObject({ language: z.string().nullish() }).nullish(),
	reading_format: z.looseObject({ format: z.string().nullish() }).nullish(),
	book: book.nullish(),
});
const read = z.looseObject({
	id,
	user_book_id: z.number().nullish(),
	edition_id: z.number().nullish(),
	started_at: z.string().nullish(),
	paused_at: z.string().nullish(),
	finished_at: z.string().nullish(),
	finished_at_precision: z.number().nullish(),
	progress: numeric.nullish(),
	progress_pages: z.number().nullish(),
	progress_seconds: z.number().nullish(),
});
const entry = z.looseObject({
	id,
	book_id: z.number().nullish(),
	edition_id: z.number().nullish(),
	status_id: z.number().nullish(),
	rating: numeric.nullish(),
	owned: z.boolean().nullish(),
	read_count: z.number().nullish(),
	date_added: z.string().nullish(),
	last_read_date: z.string().nullish(),
	review_markdown: z.string().nullish(),
	private_notes: z.string().nullish(),
	privacy_setting_id: z.number().nullish(),
	book: book.nullish(),
	user_book_reads: z.array(read).nullish(),
});
const journal = z.looseObject({
	id: numeric,
	book_id: z.number().nullish(),
	event: z.string().nullish(),
	entry: z.string().nullish(),
	action_at: z.string().nullish(),
	metadata: open,
	privacy_setting_id: z.number().nullish(),
});
const list = z.looseObject({
	id,
	name: z.string().nullish(),
	description: z.string().nullish(),
	slug: z.string().nullish(),
	books_count: z.number().nullish(),
	ranked: z.boolean().nullish(),
	public: z.boolean().nullish(),
	privacy_setting_id: z.number().nullish(),
	list_books: z
		.array(
			z.looseObject({
				id,
				book_id: z.number().nullish(),
				edition_id: z.number().nullish(),
				position: z.number().nullish(),
			}),
		)
		.nullish(),
});
const goal = z.looseObject({
	id,
	description: z.string().nullish(),
	metric: z.string().nullish(),
	goal: z.number().nullish(),
	progress: numeric.nullish(),
	state: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	archived: z.boolean().nullish(),
	privacy_setting_id: z.number().nullish(),
	conditions: open,
});
const goalBody = z.strictObject({
	description: text.describe('The name of the goal.'),
	metric: text.describe(
		'What it counts, such as book or page. goals.list shows the one your goals use.',
	),
	goal: z.number().int().positive(),
	start_date: day,
	end_date: day,
	conditions: z
		.strictObject({
			authorBipoc: z.number().int().nullish(),
			authorLgbtqia: z.number().int().nullish(),
			authorGenderIds: z.array(z.number().int()).nullish(),
			bookCategoryIds: z.array(z.number().int()).nullish(),
			readingFormatId: z.number().int().nullish(),
		})
		.describe('Which books count. {} counts all of them.'),
	archived: z.boolean().optional(),
});

export const hardcoverEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'catalog.search': z.strictObject({
		query: text,
		query_type: z
			.enum(['book', 'author', 'series', 'character', 'publisher'])
			.optional()
			.describe('The default is book.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('The default is 25.'),
		page: z.number().int().min(1).optional(),
	}),
	'books.get': z.strictObject({ book_id: id }),
	'books.getMany': z.strictObject({ book_ids: z.array(id).min(1).max(100) }),
	'books.listEditions': z.strictObject({
		book_id: id,
		limit: limit,
		offset: offset,
	}),
	'editions.get': z.strictObject({ edition_id: id }),
	'editions.findByIsbn': z.strictObject({
		isbn: z
			.string()
			.regex(/^(\d{13}|\d{9}[\dXx])$/, 'Use 10 or 13 digits without dashes'),
	}),
	'authors.get': z.strictObject({ author_id: id }),
	'authors.listBooks': z.strictObject({
		author_id: id,
		limit: limit,
		offset: offset,
	}),
	'series.get': z.strictObject({ series_id: id }),
	'series.listBooks': z.strictObject({
		series_id: id,
		limit: limit,
		offset: offset,
	}),
	'characters.get': z.strictObject({ character_id: id }),
	'publishers.get': z.strictObject({ publisher_id: id }),
	'library.list': z.strictObject({
		status_id: status.optional(),
		updated_since: day.optional().describe('Changed on or after this day.'),
		min_rating: rating.optional(),
		owned: z.boolean().optional(),
		limit: limit,
		offset: offset,
	}),
	'library.getBook': z.strictObject({ book_id: id }),
	'library.addBook': z.strictObject({
		body: z.strictObject({
			book_id: id,
			status_id: status,
			edition_id: id.optional(),
			rating: rating
				.optional()
				.describe('Counts towards the average of the book.'),
			private_notes: z.string().optional().describe('Only you can see them.'),
			recommended_by: z.string().optional(),
			recommended_for: z.string().optional(),
			date_added: day.optional(),
		}),
	}),
	'library.update': z.strictObject({
		user_book_id: id.describe(
			'The id of the library entry, from library.getBook. Not the book ID.',
		),
		body: some({
			status_id: status.optional(),
			edition_id: id.optional(),
			rating: rating
				.optional()
				.describe('Counts towards the average of the book.'),
			private_notes: z.string().optional().describe('Only you can see them.'),
			recommended_by: z.string().optional(),
			recommended_for: z.string().optional(),
			date_added: day.optional(),
		}),
	}),
	'library.publishReview': z.strictObject({
		user_book_id: id.describe('The id of the library entry.'),
		body: z.strictObject({
			review_markdown: text,
			review_has_spoilers: z.boolean(),
			sponsored_review: z
				.boolean()
				.optional()
				.describe('true if you got the book for a review.'),
			reviewed_at: day.optional(),
		}),
	}),
	'library.setPrivacy': z.strictObject({
		user_book_id: id.describe('The id of the library entry.'),
		body: z.strictObject({ privacy_setting_id: privacy }),
	}),
	'library.removeBook': z.strictObject({
		user_book_id: id.describe('The id of the library entry.'),
	}),
	'reads.add': z.strictObject({
		user_book_id: id.describe('The id of the library entry.'),
		body: some({
			started_at: day.optional(),
			finished_at: day.optional(),
			finished_at_precision: precision.optional(),
			edition_id: id.optional(),
			progress_pages: z.number().int().min(0).optional(),
			progress_seconds: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('For an audiobook.'),
		}),
	}),
	'reads.update': z.strictObject({
		read_id: id.describe(
			'From user_book_reads in library.getBook. Take the one without finished_at.',
		),
		body: some({
			started_at: day.nullable().optional(),
			finished_at: day.nullable().optional(),
			finished_at_precision: precision.optional(),
			edition_id: id.optional(),
			progress_pages: z.number().int().min(0).optional(),
			progress_seconds: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('For an audiobook.'),
			action_at: moment
				.optional()
				.describe('When the progress happened, if not now.'),
		}),
	}),
	'reads.delete': z.strictObject({ read_id: id }),
	'journal.listForBook': z.strictObject({
		book_id: id,
		limit: limit,
		offset: offset,
	}),
	'journal.add': z.strictObject({
		body: z.strictObject({
			book_id: id,
			event: z.enum(['note', 'quote']),
			entry: text,
			edition_id: id.optional(),
			action_at: day.optional(),
		}),
	}),
	'journal.update': z.strictObject({
		journal_id: id,
		body: some({ entry: text.optional(), action_at: day.optional() }),
	}),
	'journal.setPrivacy': z.strictObject({
		journal_id: id,
		body: z.strictObject({ privacy_setting_id: privacy }),
	}),
	'journal.delete': z.strictObject({ journal_id: id }),
	'lists.list': z.strictObject({ limit: limit, offset: offset }),
	'lists.get': z.strictObject({
		list_id: id,
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many books to return. The default is 100.'),
		offset: offset,
	}),
	'lists.create': z.strictObject({
		body: z.strictObject({
			name: text,
			description: z.string().optional(),
			ranked: z.boolean().optional().describe('true numbers the books.'),
		}),
	}),
	'lists.update': z.strictObject({
		list_id: id,
		body: some({
			name: text.optional(),
			description: z.string().optional(),
			ranked: z.boolean().optional(),
		}),
	}),
	'lists.setPrivacy': z.strictObject({
		list_id: id,
		body: z.strictObject({ privacy_setting_id: privacy }),
	}),
	'lists.delete': z.strictObject({ list_id: id }),
	'lists.addBookToShared': z.strictObject({
		body: z.strictObject({
			list_id: id,
			book_id: id,
			edition_id: id.optional(),
			position: z.number().int().min(1).optional(),
		}),
	}),
	'lists.removeBook': z.strictObject({
		list_book_id: id.describe(
			'The id in list_books, from lists.get. Not the book ID.',
		),
	}),
	'goals.list': z.strictObject({ limit: limit, offset: offset }),
	'goals.create': z.strictObject({ body: goalBody }),
	'goals.update': z.strictObject({
		goal_id: id,
		body: goalBody.extend({
			privacy_setting_id: privacy,
			archived: z.boolean(),
		}),
	}),
	'goals.delete': z.strictObject({ goal_id: id }),
	'notifications.list': z.strictObject({ limit: limit, offset: offset }),
};
export const hardcoverEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id,
		username: z.string().nullish(),
		name: z.string().nullish(),
		bio: z.string().nullish(),
		books_count: z.number().nullish(),
	}),
	'catalog.search': z.looseObject({
		ids: z.array(z.number()),
		page: z.number().nullish(),
		per_page: z.number().nullish(),
		query: z.string().nullish(),
		query_type: z.string().nullish(),
	}),
	'books.get': book.nullable(),
	'books.getMany': z.array(book),
	'books.listEditions': z.array(edition),
	'editions.get': edition.nullable(),
	'editions.findByIsbn': z.array(edition),
	'authors.get': z
		.looseObject({
			id,
			name: z.string().nullish(),
			slug: z.string().nullish(),
			bio: z.string().nullish(),
			born_year: z.number().nullish(),
			death_year: z.number().nullish(),
			books_count: z.number().nullish(),
		})
		.nullable(),
	'authors.listBooks': z.array(book),
	'series.get': z
		.looseObject({
			id,
			name: z.string().nullish(),
			description: z.string().nullish(),
			books_count: z.number().nullish(),
			is_completed: z.boolean().nullish(),
			author: named.nullish(),
		})
		.nullable(),
	'series.listBooks': z.array(
		z.looseObject({
			id: numeric,
			position: z.number().nullish(),
			details: z.string().nullish(),
			book: book.nullish(),
		}),
	),
	'characters.get': z
		.looseObject({
			id: numeric,
			name: z.string().nullish(),
			biography: z.string().nullish(),
		})
		.nullable(),
	'publishers.get': named.nullable(),
	'library.list': z.array(entry),
	'library.getBook': z.array(entry),
	'library.addBook': z.looseObject({
		id: z.number().nullish(),
		user_book: entry.nullish(),
	}),
	'library.update': z.looseObject({
		id: z.number().nullish(),
		user_book: entry.nullish(),
	}),
	'library.publishReview': z.looseObject({
		id: z.number().nullish(),
		user_book: entry.nullish(),
	}),
	'library.setPrivacy': z.looseObject({
		id: z.number().nullish(),
		user_book: entry.nullish(),
	}),
	'library.removeBook': z.looseObject({
		id: z.number().nullish(),
		book_id: z.number().nullish(),
	}),
	'reads.add': z.looseObject({
		id: z.number().nullish(),
		user_book_read: read.nullish(),
	}),
	'reads.update': z.looseObject({
		id: z.number().nullish(),
		user_book_read: read.nullish(),
	}),
	'reads.delete': z.looseObject({ id: z.number().nullish() }),
	'journal.listForBook': z.array(
		z.looseObject({
			id,
			book_id: z.number().nullish(),
			reading_journals: z.array(journal),
		}),
	),
	'journal.add': z.looseObject({
		id: numeric.nullish(),
		reading_journal: journal.nullish(),
	}),
	'journal.update': z.looseObject({
		id: numeric.nullish(),
		reading_journal: journal.nullish(),
	}),
	'journal.setPrivacy': z.looseObject({
		id: numeric.nullish(),
		reading_journal: journal.nullish(),
	}),
	'journal.delete': z.looseObject({ id: numeric.nullish() }),
	'lists.list': z.array(list),
	'lists.get': z.array(list),
	'lists.create': z.looseObject({
		id: z.number().nullish(),
		list: list.nullish(),
	}),
	'lists.update': z.looseObject({
		id: z.number().nullish(),
		list: list.nullish(),
	}),
	'lists.setPrivacy': z.looseObject({
		id: z.number().nullish(),
		list: list.nullish(),
	}),
	'lists.delete': z.looseObject({ success: z.boolean() }),
	'lists.addBookToShared': z.looseObject({
		id: z.number().nullish(),
		list_book: z
			.looseObject({
				id,
				list_id: z.number().nullish(),
				book_id: z.number().nullish(),
				position: z.number().nullish(),
			})
			.nullish(),
	}),
	'lists.removeBook': z.looseObject({
		id: z.number().nullish(),
		list_id: z.number().nullish(),
	}),
	'goals.list': z.array(goal),
	'goals.create': z.looseObject({
		id: z.number().nullish(),
		goal: goal.nullish(),
	}),
	'goals.update': z.looseObject({
		id: z.number().nullish(),
		goal: goal.nullish(),
	}),
	'goals.delete': z.looseObject({ id: z.number().nullish() }),
	'notifications.list': z.array(
		z.looseObject({
			id: numeric,
			read: z.boolean().nullish(),
			notification: z
				.looseObject({
					title: z.string().nullish(),
					description: z.string().nullish(),
					link: z.string().nullish(),
				})
				.nullish(),
		}),
	),
};
