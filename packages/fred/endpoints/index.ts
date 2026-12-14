import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { FREDContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		FREDContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid FRED ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid FRED ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const timestamp = z
	.string()
	.regex(/^\d{8}(?:[01]\d|2[0-3])[0-5]\d$/)
	.refine(
		(s) =>
			z.iso
				.date()
				.safeParse(s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6, 8))
				.success,
		'Invalid timestamp',
	);
const text = z.string().trim().min(1);
const opt = text.optional();
const date = z.iso.date();
const integer = z.int().nonnegative();
const time = { realtime_start: date.optional(), realtime_end: date.optional() };
const page = {
	...time,
	order_by: opt,
	sort_order: z.enum(['asc', 'desc']).optional(),
	count: integer.optional(),
	offset: integer.optional(),
	limit: integer.optional(),
};
const categories = z.array(
	z.object({
		id: integer,
		name: text,
		parent_id: integer.nullish(),
		notes: opt,
	}),
);
const seriess = z.array(
	z.object({
		...time,
		id: text,
		title: text,
		observation_start: z.string().optional(),
		observation_end: z.string().optional(),
		frequency: opt,
		frequency_short: opt,
		units: opt,
		units_short: opt,
		seasonal_adjustment: opt,
		seasonal_adjustment_short: opt,
		last_updated: opt,
		popularity: integer.optional(),
		group_popularity: integer.optional(),
		notes: z.string().nullish(),
	}),
);
const releases = z.array(
	z.object({
		...time,
		id: integer,
		name: text,
		press_release: z.boolean().optional(),
		link: z.string().nullish(),
		notes: z.string().nullish(),
	}),
);
const release_dates = z.array(
	z.object({ release_id: integer, release_name: opt, date: z.string() }),
);
const sources = z.array(
	z.object({
		...time,
		id: integer,
		name: text,
		link: z.string().nullish(),
		notes: z.string().nullish(),
	}),
);
const tags = z.array(
	z.object({
		name: text,
		group_id: text,
		notes: z.string().nullish(),
		created: opt,
		popularity: integer.optional(),
		series_count: integer.optional(),
	}),
);
const observations = z.array(z.object({ ...time, date, value: z.string() }));
const vintage_dates = z.array(date);

const operations = {
	'series.get': operation(
		'series.get',
		'GET',
		'/fred/series',
		z
			.strictObject({
				series_id: text,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, seriess }),
		'Read the title, units and frequency for one series.',
	),
	'series.search': operation(
		'series.search',
		'GET',
		'/fred/series/search',
		z
			.strictObject({
				search_text: text,
				search_type: z.enum(['full_text', 'series_id']).optional(),
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
				filter_variable: text.optional(),
				filter_value: text.optional(),
				tag_names: text.optional(),
				exclude_tag_names: text.optional(),
			})
			.refine(
				(q) => !q.exclude_tag_names || !!q.tag_names,
				'Include tag_names when excluding tags',
			)
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, seriess }),
		'Find series by keyword or identifier.',
	),
	'series.observations': operation(
		'series.observations',
		'GET',
		'/fred/series/observations',
		z
			.strictObject({
				series_id: text,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(100000).optional(),
				offset: integer.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
				observation_start: date.optional(),
				observation_end: date.optional(),
				units: z
					.enum(['lin', 'chg', 'ch1', 'pch', 'pc1', 'pca', 'cch', 'cca', 'log'])
					.optional(),
				frequency: text.optional(),
				aggregation_method: z.enum(['avg', 'sum', 'eop']).optional(),
				output_type: z.literal(1).optional(),
				vintage_dates: text.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			)
			.refine(
				(q) =>
					!q.observation_start ||
					!q.observation_end ||
					q.observation_start <= q.observation_end,
				'Invalid observation range',
			),
		z.object({
			...page,
			observations,
			observation_start: opt,
			observation_end: opt,
			units: opt,
			output_type: z.int().optional(),
			file_type: opt,
		}),
		'Retrieve values by observation date and real-time period.',
	),
	'series.vintages': operation(
		'series.vintages',
		'GET',
		'/fred/series/vintagedates',
		z
			.strictObject({
				series_id: text,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(10000).optional(),
				offset: integer.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, vintage_dates }),
		'List dates when series data changed.',
	),
	'series.updates': operation(
		'series.updates',
		'GET',
		'/fred/series/updates',
		z
			.strictObject({
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				filter_value: text.optional(),
				start_time: timestamp.optional(),
				end_time: timestamp.optional(),
			})
			.refine(
				(q) => !!q.start_time === !!q.end_time,
				'Supply start_time and end_time together',
			)
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, filter_variable: opt, filter_value: opt, seriess }),
		'Page through recently updated series.',
	),
	'series.categories': operation(
		'series.categories',
		'GET',
		'/fred/series/categories',
		z
			.strictObject({
				series_id: text,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, categories }),
		'Find the categories containing a series.',
	),
	'series.release': operation(
		'series.release',
		'GET',
		'/fred/series/release',
		z
			.strictObject({
				series_id: text,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, releases }),
		'Look up the release for a series.',
	),
	'series.tags': operation(
		'series.tags',
		'GET',
		'/fred/series/tags',
		z
			.strictObject({
				series_id: text,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'List the tags on a series.',
	),
	'series.searchTags': operation(
		'series.searchTags',
		'GET',
		'/fred/series/search/tags',
		z
			.strictObject({
				series_search_text: text,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				tag_names: text.optional(),
				tag_group_id: text.optional(),
				tag_search_text: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'Identify tags for a series search.',
	),
	'series.relatedTags': operation(
		'series.relatedTags',
		'GET',
		'/fred/series/search/related_tags',
		z
			.strictObject({
				series_search_text: text,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				tag_names: text,
				exclude_tag_names: text.optional(),
				tag_group_id: text.optional(),
				tag_search_text: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'Find additional tags for matching series.',
	),
	'categories.get': operation(
		'categories.get',
		'GET',
		'/fred/category',
		z.strictObject({ category_id: integer.optional() }),
		z.object({ ...page, categories }),
		'Read a category by ID.',
	),
	'categories.children': operation(
		'categories.children',
		'GET',
		'/fred/category/children',
		z
			.strictObject({
				category_id: integer.optional(),
				realtime_start: date.optional(),
				realtime_end: date.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, categories }),
		'Browse child categories.',
	),
	'categories.related': operation(
		'categories.related',
		'GET',
		'/fred/category/related',
		z
			.strictObject({
				category_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, categories }),
		'Find related categories.',
	),
	'categories.series': operation(
		'categories.series',
		'GET',
		'/fred/category/series',
		z
			.strictObject({
				category_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
				filter_variable: text.optional(),
				filter_value: text.optional(),
				tag_names: text.optional(),
				exclude_tag_names: text.optional(),
			})
			.refine(
				(q) => !q.exclude_tag_names || !!q.tag_names,
				'Include tag_names when excluding tags',
			)
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, seriess }),
		'Browse series in a category.',
	),
	'categories.tags': operation(
		'categories.tags',
		'GET',
		'/fred/category/tags',
		z
			.strictObject({
				category_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				tag_names: text.optional(),
				tag_group_id: text.optional(),
				search_text: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'Browse tags in a category.',
	),
	'categories.relatedTags': operation(
		'categories.relatedTags',
		'GET',
		'/fred/category/related_tags',
		z
			.strictObject({
				category_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				tag_names: text,
				exclude_tag_names: text.optional(),
				tag_group_id: text.optional(),
				search_text: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'Find related tags in a category.',
	),
	'releases.list': operation(
		'releases.list',
		'GET',
		'/fred/releases',
		z
			.strictObject({
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, releases }),
		'List data releases.',
	),
	'releases.get': operation(
		'releases.get',
		'GET',
		'/fred/release',
		z
			.strictObject({
				release_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, releases }),
		'Read release information.',
	),
	'releases.calendar': operation(
		'releases.calendar',
		'GET',
		'/fred/releases/dates',
		z
			.strictObject({
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
				include_release_dates_with_no_data: z.boolean().optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, release_dates }),
		'Read the release calendar across publishers.',
	),
	'releases.dates': operation(
		'releases.dates',
		'GET',
		'/fred/release/dates',
		z
			.strictObject({
				release_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(10000).optional(),
				offset: integer.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
				include_release_dates_with_no_data: z.boolean().optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, release_dates }),
		'Find dates for a single release.',
	),
	'releases.sources': operation(
		'releases.sources',
		'GET',
		'/fred/release/sources',
		z
			.strictObject({
				release_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, sources }),
		'Look up the publishers of a release.',
	),
	'releases.series': operation(
		'releases.series',
		'GET',
		'/fred/release/series',
		z
			.strictObject({
				release_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
				filter_variable: text.optional(),
				filter_value: text.optional(),
				tag_names: text.optional(),
				exclude_tag_names: text.optional(),
			})
			.refine(
				(q) => !q.exclude_tag_names || !!q.tag_names,
				'Include tag_names when excluding tags',
			)
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, seriess }),
		'List the series in a release.',
	),
	'releases.tags': operation(
		'releases.tags',
		'GET',
		'/fred/release/tags',
		z
			.strictObject({
				release_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				tag_names: text.optional(),
				tag_group_id: text.optional(),
				search_text: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'Find tags for a release.',
	),
	'releases.relatedTags': operation(
		'releases.relatedTags',
		'GET',
		'/fred/release/related_tags',
		z
			.strictObject({
				release_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				tag_names: text,
				exclude_tag_names: text.optional(),
				tag_group_id: text.optional(),
				search_text: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'Find additional tags for a release.',
	),
	'sources.list': operation(
		'sources.list',
		'GET',
		'/fred/sources',
		z
			.strictObject({
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, sources }),
		'Browse data publishers.',
	),
	'sources.get': operation(
		'sources.get',
		'GET',
		'/fred/source',
		z
			.strictObject({
				source_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, sources }),
		'Read one data publisher by ID.',
	),
	'sources.releases': operation(
		'sources.releases',
		'GET',
		'/fred/source/releases',
		z
			.strictObject({
				source_id: integer,
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, releases }),
		'List releases from a publisher.',
	),
	'tags.list': operation(
		'tags.list',
		'GET',
		'/fred/tags',
		z
			.strictObject({
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				tag_names: text.optional(),
				tag_group_id: text.optional(),
				search_text: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'Search available tags.',
	),
	'tags.related': operation(
		'tags.related',
		'GET',
		'/fred/related_tags',
		z
			.strictObject({
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				tag_names: text,
				exclude_tag_names: text.optional(),
				tag_group_id: text.optional(),
				search_text: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, tags }),
		'Find tags related to a tag set.',
	),
	'tags.series': operation(
		'tags.series',
		'GET',
		'/fred/tags/series',
		z
			.strictObject({
				tag_names: text,
				exclude_tag_names: text.optional(),
				realtime_start: date.optional(),
				realtime_end: date.optional(),
				limit: z.int().positive().max(1000).optional(),
				offset: integer.optional(),
				order_by: text.optional(),
				sort_order: z.enum(['asc', 'desc']).optional(),
			})
			.refine(
				(q) =>
					!q.realtime_start ||
					!q.realtime_end ||
					q.realtime_start <= q.realtime_end,
				'Invalid realtime range',
			),
		z.object({ ...page, seriess }),
		'Discover series matching all specified tags.',
	),
};
export const fredEndpoints = {
	series: {
		get: operations['series.get'].endpoint,
		search: operations['series.search'].endpoint,
		observations: operations['series.observations'].endpoint,
		vintages: operations['series.vintages'].endpoint,
		updates: operations['series.updates'].endpoint,
		categories: operations['series.categories'].endpoint,
		release: operations['series.release'].endpoint,
		tags: operations['series.tags'].endpoint,
		searchTags: operations['series.searchTags'].endpoint,
		relatedTags: operations['series.relatedTags'].endpoint,
	},
	categories: {
		get: operations['categories.get'].endpoint,
		children: operations['categories.children'].endpoint,
		related: operations['categories.related'].endpoint,
		series: operations['categories.series'].endpoint,
		tags: operations['categories.tags'].endpoint,
		relatedTags: operations['categories.relatedTags'].endpoint,
	},
	releases: {
		list: operations['releases.list'].endpoint,
		get: operations['releases.get'].endpoint,
		calendar: operations['releases.calendar'].endpoint,
		dates: operations['releases.dates'].endpoint,
		sources: operations['releases.sources'].endpoint,
		series: operations['releases.series'].endpoint,
		tags: operations['releases.tags'].endpoint,
		relatedTags: operations['releases.relatedTags'].endpoint,
	},
	sources: {
		list: operations['sources.list'].endpoint,
		get: operations['sources.get'].endpoint,
		releases: operations['sources.releases'].endpoint,
	},
	tags: {
		list: operations['tags.list'].endpoint,
		related: operations['tags.related'].endpoint,
		series: operations['tags.series'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// Every ID keeps its own field. fromEntries loses this key/value relationship.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Each pair comes from the same operation. fromEntries widens the keys to string.
export const fredEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// No IDs are filtered or renamed, so restore the per-ID metadata lost by fromEntries.
export const fredEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const fredEndpointInputSchemas = project('input');
export const fredEndpointOutputSchemas = project('output');
