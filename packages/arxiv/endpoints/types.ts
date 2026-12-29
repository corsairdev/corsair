import { z } from 'zod';

const paperId = z
	.string()
	.max(64)
	.regex(
		/^(?:\d{2}(?:0[1-9]|1[0-2])\.\d{4,5}|[A-Za-z][A-Za-z.\-]*\/\d{2}(?:0[1-9]|1[0-2])\d{3})(?:v[1-9]\d*)?$/,
	)
	.describe(
		'A modern or legacy arXiv ID, for example 1706.03762v1 or hep-ex/0307015.',
	);
const ids = z
	.array(paperId)
	.min(1)
	.max(50)
	.describe('Up to 50 identifiers, optionally including version numbers.');
const category = z
	.string()
	.max(40)
	.regex(/^[a-z][a-z0-9-]*(?:\.[a-zA-Z][a-zA-Z0-9-]*)?$/)
	.describe('Archive or subject class, for example math or cs.LG.');
const page = {
	start: z
		.number()
		.int()
		.min(0)
		.max(29999)
		.optional()
		.describe('Zero-based first match.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Maximum results per request, default 10.'),
	sortBy: z.enum(['relevance', 'lastUpdatedDate', 'submittedDate']).optional(),
	sortOrder: z.enum(['ascending', 'descending']).optional(),
};
function inRange(a: { start?: number; limit?: number }) {
	return (a.start ?? 0) + (a.limit ?? 10) <= 30000;
}
const search = z
	.strictObject({
		...page,
		query: z
			.string()
			.trim()
			.min(1)
			.max(2000)
			.describe(
				'arXiv query syntax, for example cat:cs.LG AND ti:"deep learning". Supply plain text without URL encoding.',
			),
		ids: ids.optional(),
	})
	.refine(inRange);
const phrase = z
	.string()
	.trim()
	.min(1)
	.max(200)
	.regex(/^[^"\\\r\n]+$/)
	.optional();
const fields = z
	.strictObject({
		...page,
		title: phrase,
		author: phrase,
		abstract: phrase,
		journal: phrase,
		category: category.optional(),
		submittedFrom: z.iso.date().optional(),
		submittedUntil: z.iso.date().optional(),
	})
	.refine(inRange)
	.refine(
		(a) =>
			a.title ||
			a.author ||
			a.abstract ||
			a.journal ||
			a.category ||
			a.submittedFrom,
		'Specify a field or submission interval.',
	)
	.refine(
		(a) =>
			a.submittedFrom && a.submittedUntil
				? a.submittedFrom <= a.submittedUntil
				: !a.submittedFrom && !a.submittedUntil,
		'Supply both submission dates in chronological order.',
	);
const text = z.string().min(1);
const count = z.number().int().nonnegative();
const author = z.object({ name: text, affiliations: z.array(text) });
const link = z.object({
	href: text,
	type: z.string().optional(),
	title: z.string().optional(),
	rel: z.string().optional(),
});
const entry = z.object({
	id: text,
	title: text,
	updated: text,
	summary: z.string().optional(),
	published: text.optional(),
	authors: z.array(author),
	categories: z.array(text),
	links: z.array(link),
	primaryCategory: text.optional(),
	comment: z.string().optional(),
	doi: z.string().optional(),
	journalRef: z.string().optional(),
	announceType: z.string().optional(),
});
const article = entry.extend({
	id: text.regex(/^https?:\/\/arxiv\.org\/abs\/\S+$/),
	summary: z.string(),
	published: text,
	authors: z.array(author).min(1),
});
const feed = z.object({
	id: text,
	updated: text,
	title: text,
	entries: z.array(entry),
});
export const results = feed.extend({
	totalResults: count,
	startIndex: count,
	itemsPerPage: count,
	entries: z.array(article),
});

export const ArxivEndpointInputSchemas = {
	'papers.get': z.strictObject({ id: paperId }),
	'papers.batch': z.strictObject({ ids }),
	'papers.search': search,
	'papers.find': fields,
	'feeds.announcements': z.strictObject({
		categories: z.array(category).min(1).max(10),
	}),
} as const;
export const ArxivEndpointOutputSchemas = {
	'papers.get': article,
	'papers.batch': results,
	'papers.search': results,
	'papers.find': results,
	'feeds.announcements': feed,
} as const satisfies Record<keyof typeof ArxivEndpointInputSchemas, z.ZodType>;
export type ArxivOperation = keyof typeof ArxivEndpointInputSchemas;
export type ArxivEndpointInputs = {
	[K in ArxivOperation]: z.input<(typeof ArxivEndpointInputSchemas)[K]>;
};
export type ArxivEndpointOutputs = {
	[K in ArxivOperation]: z.output<(typeof ArxivEndpointOutputSchemas)[K]>;
};
