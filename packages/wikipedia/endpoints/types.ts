import { z } from 'zod';

const text = z.string(),
	n = z.number().int(),
	nz = n.nonnegative();
const title = text
	.trim()
	.min(1)
	.max(255)
	.regex(/^[^|\x00-\x1f]+$/);
const lang = text
	.regex(/^[a-z]{2,12}(?:-[a-z0-9]{1,12}){0,2}$/)
	.optional()
	.describe('Wikipedia edition, such as en or zh-min-nan. Defaults to en.');
const limit = n.min(1).max(50).optional();
const cursor = z
	.record(
		z.string().regex(/^(continue|[a-z]+(continue|offset|from|start|startid))$/),
		z.union([text.max(1024), n]),
	)
	.optional()
	.describe(
		'The entire continue object from the previous response, with the same filters.',
	);
const common = { lang, limit, cursor };
const pageArgs = z.strictObject({ title, lang });
const ns = { namespace: n.min(0).max(99999).optional() };
const link = z.looseObject({ ns: n, title: text });
const page = link.extend({
	pageid: n.optional(),
	missing: z.boolean().optional(),
	invalid: z.boolean().optional(),
});
const pagination = {
	continue: z.record(text, z.union([text, n])).optional(),
	batchcomplete: z.boolean().optional(),
};
const query = <T extends z.ZodType>(shape: T) =>
	z.looseObject({ ...pagination, query: shape });
const pages = <T extends z.ZodRawShape>(shape: T) =>
	query(
		z.looseObject({
			pages: z.array(
				z.union([
					page.extend(shape),
					page.extend({ missing: z.literal(true) }),
					z.looseObject({
						title: text,
						invalid: z.literal(true),
						ns: n.optional(),
						invalidreason: text.optional(),
					}),
				]),
			),
		}),
	);
const recent = { timestamp: text, ns: n, title: text };
const timestamps = {
	start: z.iso.datetime().optional(),
	end: z.iso.datetime().optional(),
};
const rev = z.looseObject({
	revid: n,
	parentid: n,
	timestamp: text,
	size: n.optional(),
	comment: text.optional(),
});
const coordinate = z.looseObject({
	lat: z.number(),
	lon: z.number(),
	globe: text,
});
const category = title
	.regex(/^Category:.+/i)
	.describe('Use the canonical Category: namespace prefix in any edition.');

const summary = text.trim().min(1).max(400);
const editFields = { title, lang, summary };
const existing = {
	...editFields,
	baserevid: n
		.positive()
		.describe(
			'Revision read before editing. The edit fails if it no longer matches.',
		),
};
const content = text.min(1).max(500000);
const editResult = z.object({
	edit: z.object({
		result: z.literal('Success'),
		pageid: n.positive(),
		title: text,
		oldrevid: nz.optional(),
		newrevid: n.positive().optional(),
		nochange: z.boolean().optional(),
	}),
});
const watchResult = z.object({
	watch: z
		.array(
			z.object({
				title: text,
				ns: n,
				watched: z.boolean().optional(),
				unwatched: z.boolean().optional(),
			}),
		)
		.min(1),
});

export const WikipediaEndpointInputSchemas = {
	'editing.move': z.strictObject({
		lang,
		from: title,
		to: title,
		reason: summary,
	}),
	'watchlist.unwatch': z.strictObject({ title, lang }),
	'watchlist.watch': z.strictObject({ title, lang }),
	'editing.undo': z.strictObject({ ...existing, revision: n.positive() }),
	'editing.replaceSection': z.strictObject({
		...existing,
		section: nz,
		text: content,
	}),
	'editing.addSection': z.strictObject({
		...existing,
		heading: title,
		text: content,
	}),
	'editing.prepend': z.strictObject({ ...existing, text: content }),
	'editing.append': z.strictObject({ ...existing, text: content }),
	'editing.replace': z.strictObject({ ...existing, text: content }),
	'editing.create': z.strictObject({ ...editFields, text: content }),
	'account.me': z.strictObject({ lang }),
	'search.fullText': z.strictObject({
		...common,
		query: title,
		...ns,
		mode: z.enum(['text', 'title', 'nearmatch']).optional(),
	}),
	'search.prefix': z.strictObject({ ...common, prefix: title, ...ns }),
	'search.nearby': z.strictObject({
		...common,
		latitude: z.number().min(-90).max(90),
		longitude: z.number().min(-180).max(180),
		radius: n.min(10).max(10000).optional(),
	}),
	'pages.list': z.strictObject({ ...common, prefix: title.optional(), ...ns }),
	'pages.random': z.strictObject({ ...common, ...ns }),
	'pages.info': pageArgs,
	'pages.summary': z.strictObject({
		title,
		lang,
		width: n.min(32).max(2000).optional(),
	}),
	'pages.extract': z.strictObject({
		title,
		lang,
		characters: n.min(1).max(1200).optional(),
	}),
	'pages.properties': pageArgs,
	'pages.coordinates': pageArgs,
	'categories.info': z.strictObject({ title: category, lang }),
	'pages.links': z.strictObject({ ...common, title }),
	'pages.references': z.strictObject({ ...common, title }),
	'pages.languages': z.strictObject({ ...common, title }),
	'pages.categories': z.strictObject({ ...common, title }),
	'pages.templates': z.strictObject({ ...common, title }),
	'pages.images': z.strictObject({ ...common, title }),
	'pages.redirects': z.strictObject({ ...common, title }),
	'pages.revisions': z.strictObject({ ...common, title, ...timestamps }),
	'pages.fileHistory': z.strictObject({ ...common, title }),
	'pages.backlinks': z.strictObject({ ...common, title, ...ns }),
	'categories.members': z.strictObject({
		...common,
		title: category,
		kind: z.enum(['page', 'subcat', 'file']).optional(),
	}),
	'activity.changes': z.strictObject({ ...common, ...ns, ...timestamps }),
	'activity.logs': z.strictObject({
		...common,
		title: title.optional(),
		...timestamps,
	}),
	'pages.sections': pageArgs,
	'pages.source': z.strictObject({ title, lang, section: nz.optional() }),
	'site.info': z.strictObject({ lang }),
} as const;
export const WikipediaEndpointOutputSchemas = {
	'editing.move': z.object({ move: z.object({ from: text, to: text }) }),
	'watchlist.unwatch': watchResult,
	'watchlist.watch': watchResult,
	'editing.undo': editResult,
	'editing.replaceSection': editResult,
	'editing.addSection': editResult,
	'editing.prepend': editResult,
	'editing.append': editResult,
	'editing.replace': editResult,
	'editing.create': editResult,
	'account.me': z.object({ id: z.number().int().positive(), name: text }),
	'search.fullText': query(
		z.looseObject({
			search: z.array(
				link.extend({
					pageid: n,
					snippet: text.optional(),
					size: n.optional(),
				}),
			),
			searchinfo: z.looseObject({ totalhits: nz.optional() }).optional(),
		}),
	),
	'search.prefix': query(
		z.looseObject({ prefixsearch: z.array(link.extend({ pageid: n })) }),
	),
	'search.nearby': query(
		z.looseObject({
			geosearch: z.array(
				link.extend({
					pageid: n,
					lat: z.number(),
					lon: z.number(),
					dist: z.number(),
				}),
			),
		}),
	),
	'pages.list': query(
		z.looseObject({ allpages: z.array(link.extend({ pageid: n })) }),
	),
	'pages.random': query(
		z.looseObject({ random: z.array(link.extend({ id: n })) }),
	),
	'pages.info': pages({
		lastrevid: n,
		fullurl: text,
		touched: text,
		protection: z.array(z.looseObject({ type: text, level: text })).optional(),
	}),
	'pages.summary': pages({
		extract: text,
		description: text.optional(),
		thumbnail: z.looseObject({ source: text, width: n, height: n }).optional(),
	}),
	'pages.extract': pages({ extract: text }),
	'pages.properties': pages({ pageprops: z.record(text, text).optional() }),
	'pages.coordinates': pages({ coordinates: z.array(coordinate).optional() }),
	'categories.info': pages({
		categoryinfo: z
			.looseObject({ size: n, pages: n, files: n, subcats: n })
			.optional(),
	}),
	'pages.links': pages({ links: z.array(link).optional() }),
	'pages.references': pages({
		extlinks: z.array(z.looseObject({ url: text })).optional(),
	}),
	'pages.languages': pages({
		langlinks: z
			.array(z.looseObject({ lang: text, title: text, url: text }))
			.optional(),
	}),
	'pages.categories': pages({ categories: z.array(link).optional() }),
	'pages.templates': pages({ templates: z.array(link).optional() }),
	'pages.images': pages({ images: z.array(link).optional() }),
	'pages.redirects': pages({ redirects: z.array(link).optional() }),
	'pages.revisions': pages({ revisions: z.array(rev).optional() }),
	'pages.fileHistory': pages({
		imageinfo: z
			.array(z.looseObject({ timestamp: text, url: text, size: n, mime: text }))
			.optional(),
	}),
	'pages.backlinks': query(
		z.looseObject({ backlinks: z.array(link.extend({ pageid: n })) }),
	),
	'categories.members': query(
		z.looseObject({ categorymembers: z.array(link.extend({ pageid: n })) }),
	),
	'activity.changes': query(
		z.looseObject({
			recentchanges: z.array(z.looseObject({ ...recent, type: text })),
		}),
	),
	'activity.logs': query(
		z.looseObject({
			logevents: z.array(
				z.looseObject({
					timestamp: text,
					type: text.optional(),
					action: text.optional(),
				}),
			),
		}),
	),
	'pages.sections': z.looseObject({
		parse: z.looseObject({
			title: text,
			revid: n.positive(),
			sections: z.array(
				z.looseObject({ line: text, level: text, index: text, anchor: text }),
			),
		}),
	}),
	'pages.source': z.looseObject({
		parse: z.looseObject({ title: text, wikitext: text }),
	}),
	'site.info': query(
		z.looseObject({
			general: z.looseObject({ sitename: text, lang: text }),
			statistics: z.looseObject({ pages: n, articles: n }),
			namespaces: z.record(text, z.looseObject({ id: n, name: text })),
		}),
	),
} as const;
export type WikipediaOperation = keyof typeof WikipediaEndpointInputSchemas;
export type WikipediaEndpointInputs = {
	[K in WikipediaOperation]: z.input<(typeof WikipediaEndpointInputSchemas)[K]>;
};
export type WikipediaEndpointOutputs = {
	[K in WikipediaOperation]: z.output<
		(typeof WikipediaEndpointOutputSchemas)[K]
	>;
};
