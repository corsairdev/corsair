import { z } from 'zod';
import {
	SearchApiAccountEntity,
	SearchApiLocationEntity,
	SearchApiSearchEntity,
} from '../schema/database';

export const EmptyInputSchema = z.object({}).strict();
export type EmptyInput = z.infer<typeof EmptyInputSchema>;

export const LocationInputSchema = z.object({
	q: z.string().min(1),
	limit: z.number().int().min(1).max(100).optional(),
});
export type LocationInput = z.infer<typeof LocationInputSchema>;

const RESERVED_PARAMS = new Set(['api_key', 'engine']);

export const SearchInputSchema = z
	.object({
		engine: z
			.string()
			.regex(/^[a-z0-9_]+$/)
			.describe(
				'google, google_news, google_maps, bing, youtube, amazon_search and 400 more. Find one with engines.list.',
			),
		q: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The search. Some engines take an id or a URL in params instead; engines.get says which.',
			),
		location: z
			.string()
			.min(1)
			.optional()
			.describe(
				'A canonical name from locations.list, e.g. "Austin,Texas,United States".',
			),
		gl: z.string().min(2).max(5).optional().describe('Country code, e.g. us.'),
		hl: z
			.string()
			.min(2)
			.max(7)
			.optional()
			.describe('Interface language, e.g. en.'),
		device: z.enum(['desktop', 'mobile', 'tablet']).optional(),
		page: z.number().int().min(1).optional(),
		safe: z
			.string()
			.regex(/^[a-z_]+$/)
			.optional()
			.describe(
				'active, blur or off on Google. Other engines name them differently (on, moderate); see engines.get.',
			),
		time_period: z
			.string()
			.min(1)
			.optional()
			.describe(
				'last_hour, last_day, last_week, last_month or last_year on Google. Other engines have their own, some with dates such as 2026-12-01..2026-12-20; see engines.get.',
			),
		params: z
			.record(
				z.string().regex(/^[a-z0-9_]+$/),
				z.union([z.string(), z.number(), z.boolean()]),
			)
			.refine(
				(value) => Object.keys(value).every((key) => !RESERVED_PARAMS.has(key)),
				{
					message: 'params cannot set api_key or engine',
				},
			)
			.optional()
			.describe(
				"The engine's other parameters, as engines.get lists them, e.g. { video_id: '...' }.",
			),
	})
	.strict();
export type SearchInput = z.infer<typeof SearchInputSchema>;

export const IdInputSchema = z.object({
	id: z.string().regex(/^[A-Za-z0-9_-]+$/),
});
export type IdInput = z.infer<typeof IdInputSchema>;

export const AccountResponseSchema = z.object({
	account: SearchApiAccountEntity,
});
export type AccountResponse = z.infer<typeof AccountResponseSchema>;

export const LocationListResponseSchema = z.object({
	locations: z.array(SearchApiLocationEntity),
});
export type LocationListResponse = z.infer<typeof LocationListResponseSchema>;

export const ResultSchema = z.object({
	position: z.number().optional(),
	title: z.string().optional(),
	link: z.string().optional(),
	/** Set when link is a Google or Brave redirect. links.resolve turns it into the page's address. */
	link_token: z.string().optional(),
	displayed_link: z.string().optional(),
	snippet: z.string().optional(),
	date: z.string().optional(),
	source: z.string().optional(),
	domain: z.string().optional(),
});

export const SearchResponseSchema = z.object({
	search: SearchApiSearchEntity,
	/** Why the search has no results, when SearchAPI says so (no matches, a page that is gone). It still uses a search. */
	error: z.string().optional(),
	/** organic_results, trimmed to the fields above. */
	results: z.array(ResultSchema),
	/**
	 * Every other part of the engine's answer, keyed as SearchAPI names it (answer_box, ai_overview,
	 * knowledge_graph, related_questions, top_stories, local_results, news_results, images, pagination, ...).
	 * unknown: each engine and section has its own shape.
	 */
	sections: z.record(z.string(), z.unknown()),
});
export type SearchResponse = z.infer<typeof SearchResponseSchema>;

export const HtmlResponseSchema = z.object({
	html: z.string(),
});
export type HtmlResponse = z.infer<typeof HtmlResponseSchema>;

export const EngineListInputSchema = z
	.object({
		search: z
			.string()
			.optional()
			.describe(
				'Words that must all match, e.g. "tiktok comments" or "flights".',
			),
		limit: z.number().int().min(1).max(500).optional(),
		offset: z.number().int().min(0).optional(),
	})
	.strict();
export type EngineListInput = z.infer<typeof EngineListInputSchema>;

export const EngineListResponseSchema = z.object({
	/** How many engines match, on every page. */
	total: z.number(),
	engines: z.array(
		z.object({
			id: z.string(),
			title: z.string(),
			summary: z.string(),
			/** Parameters the engine can't run without. */
			required: z.array(z.string()),
		}),
	),
});
export type EngineListResponse = z.infer<typeof EngineListResponseSchema>;

export const EngineGetInputSchema = z
	.object({ engine: z.string().regex(/^[a-z0-9_]+$/) })
	.strict();
export type EngineGetInput = z.infer<typeof EngineGetInputSchema>;

export const EngineGetResponseSchema = z.object({
	engine: z.object({
		id: z.string(),
		title: z.string(),
		summary: z.string(),
		params: z.array(
			z.object({
				name: z.string(),
				required: z.literal(true).optional(),
				type: z.string(),
				about: z.string(),
				default: z.union([z.string(), z.number(), z.boolean()]).optional(),
				/** The allowed values, left out when there are more than 25. */
				values: z
					.array(z.union([z.string(), z.number(), z.boolean()]))
					.optional(),
			}),
		),
		/** SearchAPI's OpenAPI file: the parameters in full, and the response fields. */
		spec: z.string(),
	}),
});
export type EngineGetResponse = z.infer<typeof EngineGetResponseSchema>;

export const ResolveLinksInputSchema = z
	.object({
		from: z
			.enum(['google', 'brave'])
			.optional()
			.describe('Where the links came from. Defaults to google.'),
		tokens: z
			.array(z.string().min(1))
			.min(1)
			.max(25)
			.describe(
				'link_token values (or website_token and the like) from a search, up to 25.',
			),
	})
	.strict();
export type ResolveLinksInput = z.infer<typeof ResolveLinksInputSchema>;

export const ResolveLinksResponseSchema = z.object({
	/** One row per token, in order. No link_token: resolved. link_token and error: won't resolve. link_token alone: send it again. */
	links: z.array(
		z.object({
			link: z.string().nullish(),
			link_token: z.string().optional(),
			error: z.string().optional(),
		}),
	),
	/** Seconds to wait before sending the unfinished rows again. */
	retry_after: z.number().nullish(),
});
export type ResolveLinksResponse = z.infer<typeof ResolveLinksResponseSchema>;

export const AnalyticsInputSchema = z
	.object({
		engine: z
			.string()
			.regex(/^[a-z0-9_]+$/)
			.optional()
			.describe('Defaults to every engine.'),
		bucket: z.enum(['daily', 'hourly']).optional(),
		time_period: z
			.enum([
				'last_day',
				'last_week',
				'last_month',
				'last_6_months',
				'last_year',
			])
			.optional()
			.describe('Overrides time_period_min and time_period_max.'),
		time_period_min: z
			.string()
			.min(1)
			.optional()
			.describe('A date or an RFC 3339 time. Defaults to one month ago.'),
		time_period_max: z
			.string()
			.min(1)
			.optional()
			.describe('A date or an RFC 3339 time. Defaults to today.'),
	})
	.strict();
export type AnalyticsInput = z.infer<typeof AnalyticsInputSchema>;

const SearchCountsSchema = z.object({
	total_searches: z.number(),
	total_success: z.number().nullish(),
	total_errors: z.number().nullish(),
	success_rate: z.number().nullish(),
	error_rate: z.number().nullish(),
	avg_speed_time_s: z.number().nullish(),
});

export const AnalyticsResponseSchema = z.object({
	summary: SearchCountsSchema,
	performance_by_engine: z.array(
		SearchCountsSchema.partial().extend({ engine: z.string().optional() }),
	),
	/** unknown: one row per day or hour, whose fields SearchAPI doesn't document. */
	buckets: z.array(z.record(z.string(), z.unknown())),
});
export type AnalyticsResponse = z.infer<typeof AnalyticsResponseSchema>;

export const EndpointInputSchemas = {
	'account.get': EmptyInputSchema,
	'account.analytics': AnalyticsInputSchema,
	'engines.list': EngineListInputSchema,
	'engines.get': EngineGetInputSchema,
	'links.resolve': ResolveLinksInputSchema,
	'locations.list': LocationInputSchema,
	'searches.run': SearchInputSchema,
	'searches.get': IdInputSchema,
	'searches.html': IdInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'account.get': AccountResponseSchema,
	'account.analytics': AnalyticsResponseSchema,
	'engines.list': EngineListResponseSchema,
	'engines.get': EngineGetResponseSchema,
	'links.resolve': ResolveLinksResponseSchema,
	'locations.list': LocationListResponseSchema,
	'searches.run': SearchResponseSchema,
	'searches.get': SearchResponseSchema,
	'searches.html': HtmlResponseSchema,
} as const;
