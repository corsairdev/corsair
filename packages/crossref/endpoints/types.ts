import { z } from 'zod';

const term = z.string().trim().min(1).max(1500);
const doi = z
	.string()
	.max(1024)
	.regex(/^10\.\d{4,9}\/[^\s\\]+$/i)
	.refine((s) => !s.split('/').some((v) => v === '.' || v === '..'))
	.describe('Bare DOI, for example 10.1038/nature12373.');
const doiInput = z.strictObject({ doi });
const page = {
	rows: z
		.number()
		.int()
		.min(0)
		.max(1000)
		.optional()
		.describe('Rows per page. Set to zero for counts.'),
	offset: z
		.number()
		.int()
		.min(0)
		.max(10000)
		.optional()
		.describe('Zero-based offset. Use a cursor for long result sets.'),
};
const browse = {
	...page,
	query: term.optional(),
	cursor: z
		.string()
		.min(1)
		.max(8192)
		.optional()
		.describe('Start with * and reuse message.next-cursor. Omit offset.'),
};
const filter = term
	.optional()
	.describe(
		'Crossref filter expression, for example from-pub-date:2024-01-01,type:journal-article.',
	);
const works = {
	...browse,
	filter,
	author: term.optional().describe('Author name for query.author.'),
	title: term.optional().describe('Title terms for query.title.'),
	bibliographic: term
		.optional()
		.describe('A citation to match using query.bibliographic.'),
	affiliation: term.optional(),
	containerTitle: term.optional(),
	sort: z
		.enum([
			'relevance',
			'score',
			'updated',
			'deposited',
			'indexed',
			'published',
			'published-print',
			'published-online',
			'issued',
			'is-referenced-by-count',
			'references-count',
			'created',
		])
		.optional(),
	order: z.enum(['asc', 'desc']).optional(),
	facet: term
		.optional()
		.describe('Facet and bucket count, for example type-name:5.'),
};
function list<S extends z.ZodRawShape>(shape: S) {
	return z
		.strictObject(shape)
		.refine(
			(value) =>
				!(
					'cursor' in value &&
					value.cursor !== undefined &&
					(('offset' in value && value.offset !== undefined) ||
						('rows' in value && value.rows === 0))
				),
			'A cursor requires positive rows and no offset.',
		);
}
const issn = z.string().regex(/^\d{4}-?\d{3}[\dX]$/i);
const memberId = z.number().int().positive();
const funderId = z
	.string()
	.regex(/^\d{1,24}$/)
	.describe('Numeric Funder Registry ID, without the 10.13039/ prefix.');
const prefix = z.string().regex(/^10\.\d{4,9}$/);
const typeId = z
	.string()
	.max(100)
	.regex(/^[a-z]+(?:-[a-z]+)*$/);
const text = z.string().min(1);
const str = z.string().nullish();
const strings = z.array(z.string()).nullish();
const count = z.union([
	z.number().int().nonnegative(),
	z.string().regex(/^\d+$/),
]);
const date = z.looseObject({
	'date-parts': z.array(z.array(count.nullable())),
	'date-time': str,
	timestamp: count.nullish(),
});
const contributor = z.looseObject({
	given: str,
	family: str,
	name: str,
	ORCID: str,
	sequence: str,
	affiliation: z.array(z.looseObject({ name: str })).nullish(),
});
const work = z.looseObject({
	DOI: text,
	type: text,
	title: strings,
	subtitle: strings,
	'container-title': strings,
	publisher: str,
	URL: str,
	abstract: str,
	volume: str,
	issue: str,
	page: str,
	language: str,
	author: z.array(contributor).nullish(),
	editor: z.array(contributor).nullish(),
	ISSN: strings,
	ISBN: strings,
	published: date.nullish(),
	issued: date.nullish(),
	created: date.nullish(),
	deposited: date.nullish(),
	indexed: date.nullish(),
	'published-online': date.nullish(),
	'published-print': date.nullish(),
	'is-referenced-by-count': count.nullish(),
	'reference-count': count.nullish(),
	reference: z
		.array(
			z.looseObject({
				key: str,
				DOI: str,
				'article-title': str,
				unstructured: str,
			}),
		)
		.nullish(),
	funder: z
		.array(z.looseObject({ name: str, DOI: str, award: strings }))
		.nullish(),
	license: z
		.array(
			z.looseObject({
				URL: str,
				start: date.nullish(),
				'content-version': str,
			}),
		)
		.nullish(),
	link: z.array(z.looseObject({ URL: str, 'content-type': str })).nullish(),
});
const counts = z
	.looseObject({
		'total-dois': count.nullish(),
		'current-dois': count.nullish(),
		'backfile-dois': count.nullish(),
	})
	.nullish();
const journal = z.looseObject({
	title: text,
	ISSN: z.array(text),
	publisher: str,
	counts,
	'issn-type': z.array(z.looseObject({ value: text, type: text })).nullish(),
});
const member = z.looseObject({
	id: count,
	'primary-name': text,
	names: strings,
	location: str,
	prefixes: strings,
	prefix: z.array(z.looseObject({ name: str, value: text })).nullish(),
	counts,
});
const funder = z.looseObject({
	id: count,
	name: text,
	location: str,
	uri: str,
	'alt-names': strings,
	'work-count': count.nullish(),
});
const crossrefPrefix = z.looseObject({
	member: text,
	name: text,
	prefix: text,
});
const type = z.looseObject({ id: text, label: text });
const agency = z.looseObject({ DOI: text, agency: type });
const license = z.looseObject({ URL: text, 'work-count': count });
function envelope<T extends z.ZodType>(message: T) {
	return z.looseObject({
		status: z.literal('ok'),
		'message-type': text,
		'message-version': text,
		message,
	});
}
function collection<T extends z.ZodType>(item: T) {
	return envelope(
		z.looseObject({
			'total-results': count,
			'items-per-page': count.nullish(),
			'next-cursor': str,
			query: z
				.looseObject({ 'start-index': count.nullish(), 'search-terms': str })
				.nullish(),
			items: z.array(item),
			facets: z
				.record(
					z.string(),
					z.looseObject({ values: z.record(z.string(), count).nullish() }),
				)
				.nullish(),
		}),
	);
}

export const CrossrefEndpointInputSchemas = {
	'works.get': doiInput,
	'works.agency': doiInput,
	'works.search': list(works),
	'journals.get': z.strictObject({ issn }),
	'journals.works': list({ ...works, issn }),
	'journals.search': list(browse),
	'members.get': z.strictObject({ memberId }),
	'members.works': list({ ...works, memberId }),
	'members.search': list({ ...browse, filter }),
	'funders.get': z.strictObject({ funderId }),
	'funders.works': list({ ...works, funderId }),
	'funders.search': list({ ...browse, filter }),
	'prefixes.get': z.strictObject({ prefix }),
	'prefixes.works': list({ ...works, prefix }),
	'types.get': z.strictObject({ typeId }),
	'types.works': list({ ...works, typeId }),
	'types.list': z.strictObject(page),
	'licenses.list': list(browse),
} as const;
export const CrossrefEndpointOutputSchemas = {
	'works.get': envelope(work),
	'works.agency': envelope(agency),
	'works.search': collection(work),
	'journals.get': envelope(journal),
	'journals.works': collection(work),
	'journals.search': collection(journal),
	'members.get': envelope(member),
	'members.works': collection(work),
	'members.search': collection(member),
	'funders.get': envelope(funder),
	'funders.works': collection(work),
	'funders.search': collection(funder),
	'prefixes.get': envelope(crossrefPrefix),
	'prefixes.works': collection(work),
	'types.get': envelope(type),
	'types.works': collection(work),
	'types.list': collection(type),
	'licenses.list': collection(license),
} as const satisfies Record<
	keyof typeof CrossrefEndpointInputSchemas,
	z.ZodType
>;
export type CrossrefOperation = keyof typeof CrossrefEndpointInputSchemas;
export type CrossrefEndpointInputs = {
	[K in CrossrefOperation]: z.input<(typeof CrossrefEndpointInputSchemas)[K]>;
};
export type CrossrefEndpointOutputs = {
	[K in CrossrefOperation]: z.output<(typeof CrossrefEndpointOutputSchemas)[K]>;
};
