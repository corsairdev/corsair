import { z } from 'zod';

const workId = z
	.string()
	.max(32)
	.regex(/^OL\d+W$/)
	.describe('Open Library work ID such as OL45804W, without /works/.');
const authorId = z
	.string()
	.max(32)
	.regex(/^OL\d+A$/)
	.describe('Author ID such as OL23919A.');
const editionId = z
	.string()
	.max(32)
	.regex(/^OL\d+M$/)
	.describe('Edition ID such as OL7353617M.');
const isbn = z
	.string()
	.max(30)
	.regex(/^[0-9][0-9 -]+[0-9Xx]$/)
	.refine((value) => {
		const digits = value.replace(/[ -]/g, '').toUpperCase();
		if (!/^(?:\d{9}[\dX]|97[89]\d{10})$/.test(digits)) return false;
		const ten = digits.length === 10;
		const total = Array.from(digits).reduce(
			(acc, c, i) =>
				acc + (c === 'X' ? 10 : Number(c)) * (ten ? 10 - i : i % 2 ? 3 : 1),
			0,
		);
		return total % (ten ? 11 : 10) === 0;
	})
	.describe(
		'ISBN-10 or ISBN-13 with a valid check digit. Spaces and hyphens are optional.',
	);
const term = z.string().trim().min(1).max(500);
const page = {
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Maximum records on this page.'),
	offset: z
		.number()
		.int()
		.nonnegative()
		.optional()
		.describe('Number of matching records to skip.'),
};
const workInput = z.strictObject({ workId });
const authorInput = z.strictObject({ authorId });
const search = z
	.strictObject({
		...page,
		query: term
			.optional()
			.describe(
				'Full-text query, optionally with search fields such as language:fre.',
			),
		title: term.optional(),
		author: term.optional(),
		lang: z
			.string()
			.regex(/^[a-z]{2}$/)
			.optional()
			.describe('Two-letter preferred language. This affects ranking.'),
		sort: z.enum(['new', 'old', 'random', 'key']).optional(),
		fields: z
			.array(
				z.enum([
					'author_key',
					'author_name',
					'cover_i',
					'edition_count',
					'first_publish_year',
					'isbn',
					'language',
					'publish_year',
					'publisher',
					'subject',
					'ebook_access',
					'ratings_average',
					'ratings_count',
					'subtitle',
					'edition_key',
					'lending_edition_s',
					'ia',
					'has_fulltext',
				]),
			)
			.min(1)
			.max(18)
			.optional()
			.describe('Optional search fields in addition to key and title.'),
	})
	.refine(
		(a) => a.query || a.author || a.title,
		'Provide a query, title or author.',
	);
const subjectInput = z.strictObject({
	...page,
	subject: term
		.regex(/^[\p{L}\p{N}][\p{L}\p{N}_:(),. -]*$/u)
		.describe('Subject name such as science fiction or place:france.'),
	details: z.boolean().optional(),
	ebooks: z.boolean().optional(),
	publishedIn: z
		.string()
		.regex(/^\d{4}-\d{4}$/)
		.optional()
		.describe('Publication year range, for example 1900-1950.'),
});
const text = z.string().min(1);
const str = z.string().nullish();
const strings = z.array(z.string()).nullish();
const number = z.union([z.number(), z.string().regex(/^-?\d+(?:\.\d+)?$/)]);
const count = z.union([
	z.number().int().nonnegative(),
	z.string().regex(/^\d+$/),
]);
const reference = z.looseObject({ key: text });
const description = z
	.union([z.string(), z.looseObject({ type: str, value: z.string() })])
	.nullish();
const book = {
	key: text,
	title: text,
	subtitle: str,
	description,
	subjects: strings,
	covers: z.array(number).nullish(),
	revision: count.nullish(),
};
const work = z.looseObject({
	...book,
	first_publish_date: str,
	authors: z
		.array(z.union([z.looseObject({ author: reference }), reference]))
		.nullish(),
	subject_places: strings,
	subject_people: strings,
	subject_times: strings,
});
const edition = z.looseObject({
	...book,
	publish_date: str,
	publishers: strings,
	publish_places: strings,
	isbn_10: strings,
	isbn_13: strings,
	number_of_pages: number.nullish(),
	pagination: str,
	physical_format: str,
	works: z.array(reference).nullish(),
	authors: z.array(reference).nullish(),
	languages: z.array(reference).nullish(),
});
const author = z.looseObject({
	key: text,
	name: text,
	personal_name: str,
	birth_date: str,
	death_date: str,
	bio: description,
	alternate_names: strings,
	photos: z.array(number).nullish(),
	links: z.array(z.looseObject({ title: str, url: str })).nullish(),
});
const searchWork = z.looseObject({
	key: text,
	title: text,
	author_name: strings,
	author_key: strings,
	isbn: strings,
	language: strings,
	publisher: strings,
	subject: strings,
	edition_key: strings,
	edition_count: count.nullish(),
	cover_i: number.nullish(),
	first_publish_year: number.nullish(),
	publish_year: z.array(number).nullish(),
	ebook_access: str,
	ratings_average: number.nullish(),
	ratings_count: count.nullish(),
});
const searchAuthor = z.looseObject({
	key: text,
	name: text,
	birth_date: str,
	death_date: str,
	alternate_names: strings,
	top_work: str,
	top_subjects: strings,
	work_count: count.nullish(),
});
function matches<T extends z.ZodType>(item: T) {
	return z
		.looseObject({
			numFound: count.optional(),
			num_found: count.optional(),
			numFoundExact: z.boolean().nullish(),
			start: count,
			docs: z.array(item),
		})
		.refine((a) => a.numFound !== undefined || a.num_found !== undefined);
}
function entries<T extends z.ZodType>(item: T) {
	return z.looseObject({
		size: count,
		entries: z.array(item),
		links: z.looseObject({ self: str, next: str, prev: str }).nullish(),
	});
}
const ratings = z.looseObject({
	summary: z.looseObject({
		average: number.nullable(),
		count,
		sortable: number.nullish(),
	}),
	counts: z.record(z.string(), count),
});
const shelves = z.looseObject({
	counts: z.looseObject({
		want_to_read: count,
		currently_reading: count,
		already_read: count,
	}),
});
const subjectWork = z.looseObject({
	key: text,
	title: text,
	edition_count: count.nullish(),
	first_publish_year: number.nullish(),
	authors: z.array(z.looseObject({ key: text, name: text })).nullish(),
	cover_id: number.nullish(),
	subject: strings,
});
const related = z
	.array(z.looseObject({ name: text, count, key: str }))
	.nullish();
const subject = z.looseObject({
	key: text,
	name: text,
	work_count: count,
	works: z.array(subjectWork),
	authors: related,
	publishers: related,
	subjects: related,
	publishing_history: z.array(z.tuple([number, count])).nullish(),
});

export const OpenLibraryEndpointInputSchemas = {
	'works.get': workInput,
	'works.search': search,
	'works.editions': workInput.extend(page),
	'works.ratings': workInput,
	'works.bookshelves': workInput,
	'editions.get': z.strictObject({ editionId }),
	'editions.byIsbn': z.strictObject({ isbn }),
	'authors.search': z.strictObject({ query: term, ...page }),
	'authors.get': authorInput,
	'authors.works': authorInput.extend(page),
	'subjects.get': subjectInput,
} as const;
export const OpenLibraryEndpointOutputSchemas = {
	'works.get': work,
	'works.search': matches(searchWork),
	'works.editions': entries(edition),
	'works.ratings': ratings,
	'works.bookshelves': shelves,
	'editions.get': edition,
	'editions.byIsbn': edition,
	'authors.search': matches(searchAuthor),
	'authors.get': author,
	'authors.works': entries(work),
	'subjects.get': subject,
} as const satisfies Record<
	keyof typeof OpenLibraryEndpointInputSchemas,
	z.ZodType
>;
export type OpenLibraryOperation = keyof typeof OpenLibraryEndpointInputSchemas;
export type OpenLibraryEndpointInputs = {
	[K in OpenLibraryOperation]: z.input<
		(typeof OpenLibraryEndpointInputSchemas)[K]
	>;
};
export type OpenLibraryEndpointOutputs = {
	[K in OpenLibraryOperation]: z.output<
		(typeof OpenLibraryEndpointOutputSchemas)[K]
	>;
};
