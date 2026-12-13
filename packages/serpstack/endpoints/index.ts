import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { SerpstackContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		SerpstackContext,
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
				`Invalid Serpstack ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Serpstack ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const query = z.string().trim().min(1);
const dates = z.iso.date();
const filters = z.strictObject({
	query: query,
	engine: query.optional(),
	device: z.enum(['desktop', 'mobile', 'tablet']).optional(),
	location: query.optional(),
	auto_location: z.union([z.literal(0), z.literal(1)]).optional(),
	google_domain: query.optional(),
	gl: query.optional(),
	hl: query.optional(),
	safe: z.union([z.literal(0), z.literal(1)]).optional(),
	period: z
		.enum([
			'last_hour',
			'last_day',
			'last_week',
			'last_month',
			'last_year',
			'custom',
		])
		.optional(),
	period_start: dates.optional(),
	period_end: dates.optional(),
	news_type: z.enum(['blogs', 'all']).optional(),
	exclude_autocorrected_results: z
		.union([z.literal(0), z.literal(1)])
		.optional(),
	images_page: z.int().positive().optional(),
	images_color: z
		.enum([
			'any',
			'black_and_white',
			'transparent',
			'red',
			'orange',
			'yellow',
			'green',
			'teal',
			'blue',
			'purple',
			'pink',
			'white',
			'gray',
			'black',
			'brown',
		])
		.optional(),
	images_size: z.enum(['large', 'medium', 'small']).optional(),
	images_type: z.enum(['clipart', 'line_drawing', 'gif']).optional(),
	images_usage: z
		.enum([
			'reuse_with_modification',
			'reuse',
			'non_commercial_reuse_with_modification',
			'non_commercial_reuse',
		])
		.optional(),
	sort: z.enum(['relevance', 'date']).optional(),
	page: z.int().positive().optional(),
});

function search<T extends string>(type: T) {
	return filters.extend({ type: z.literal(type).default(type) }).refine((x) => {
		if (x.period !== 'custom') return !x.period_start && !x.period_end;
		return (
			x.period_start !== undefined &&
			x.period_end !== undefined &&
			x.period_start <= x.period_end
		);
	}, 'Set both dates in order for a custom period only');
}
const webResponse = z.object({
	request: z.object({
		success: z.literal(true),
		total_time_taken: z.number().nullish(),
		processed_timestamp: z.number().nullish(),
	}),
	search_information: z
		.object({
			total_results: z.number().nullish(),
			time_taken_displayed: z.number().nullish(),
			detected_location: z.string().nullish(),
			did_you_mean: z.string().nullish(),
			no_results_for_original_query: z.boolean().nullish(),
			query_displayed: z.string().nullish(),
			showing_results_for: z.string().nullish(),
		})
		.nullish(),
	organic_results: z
		.array(
			z.object({
				position: z.number().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				domain: z.string().nullish(),
				displayed_url: z.string().nullish(),
				snippet: z.string().nullish(),
				sitelinks: z
					.array(
						z.object({
							title: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
				prerender: z.boolean().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.object({
			current_page: z.number().nullish(),
			next_page: z.number().nullish(),
			next_page_start: z.number().nullish(),
			pages: z
				.array(
					z.object({ page: z.number().nullish(), start: z.number().nullish() }),
				)
				.nullish(),
		})
		.nullish(),
	ads: z
		.array(
			z.object({
				position: z.number().nullish(),
				block_position: z.string().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				displayed_url: z.string().nullish(),
				description: z.string().nullish(),
				sitelinks: z
					.array(
						z.object({
							title: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	inline_images: z
		.array(
			z.object({
				block_position: z.number().nullish(),
				image_url: z.string().nullish(),
				url: z.string().nullish(),
				title: z.string().nullish(),
			}),
		)
		.nullish(),
	inline_videos: z
		.array(
			z.object({
				link: z.string().nullish(),
				duration: z.string().nullish(),
				duration_sec: z.number().nullish(),
				title: z.string().nullish(),
				source: z.string().nullish(),
				author: z.string().nullish(),
				date: z.string().nullish(),
				image: z.string().nullish(),
				image_url: z.string().nullish(),
				rank: z.number().nullish(),
				global_rank: z.number().nullish(),
			}),
		)
		.nullish(),
	events: z
		.array(
			z.object({
				title: z.string().nullish(),
				url: z.string().nullish(),
				date: z
					.object({
						day: z.number().nullish(),
						month: z.string().nullish(),
						display: z.string().nullish(),
					})
					.nullish(),
				address: z
					.object({ line1: z.string().nullish(), line2: z.string().nullish() })
					.nullish(),
				image_url: z.string().nullish(),
				block_position: z.number().nullish(),
			}),
		)
		.nullish(),
	inline_shopping: z
		.array(
			z.object({
				position: z.number().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				price: z.string().nullish(),
				merchant: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.number().nullish(),
			}),
		)
		.nullish(),
	local_map: z
		.object({
			url: z.string().nullish(),
			coordinates: z
				.object({
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
				})
				.nullish(),
			image_url: z.string().nullish(),
		})
		.nullish(),
	local_results: z
		.array(
			z.object({
				position: z.number().nullish(),
				title: z.string().nullish(),
				image_url: z.string().nullish(),
				address: z.string().nullish(),
				extensions: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.number().nullish(),
				price: z.string().nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	answer_box: z
		.object({
			featured_snippets: z
				.array(
					z.object({
						type: z.string().nullish(),
						display_link: z.string().nullish(),
						link_title: z.string().nullish(),
						link: z.string().nullish(),
						value: z.object({ text: z.string().nullish() }).nullish(),
						rank: z.number().nullish(),
						global_rank: z.number().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	weather_box: z
		.object({
			location: z.string().nullish(),
			time: z.string().nullish(),
			description: z.string().nullish(),
			current: z
				.object({
					weather_image: z.string().nullish(),
					precipitation: z
						.object({
							display: z.string().nullish(),
							unit: z.string().nullish(),
							value: z.number().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					humidity: z
						.object({
							display: z.string().nullish(),
							unit: z.string().nullish(),
							value: z.number().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					temperature: z
						.array(
							z.object({
								display: z.string().nullish(),
								unit: z.string().nullish(),
								value: z.number().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					wind: z
						.array(
							z.object({
								display: z.string().nullish(),
								unit: z.string().nullish(),
								value: z.number().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			forecast: z
				.array(
					z.object({
						day: z.string().nullish(),
						description: z.string().nullish(),
						weather_image: z.string().nullish(),
						temperature: z
							.array(
								z.object({
									display: z.string().nullish(),
									unit: z.string().nullish(),
									value: z.number().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	top_carousel: z
		.object({
			block_position: z.number().nullish(),
			topic: z.string().nullish(),
			sub_topic: z.string().nullish(),
			results: z
				.array(
					z.object({
						title: z.string().nullish(),
						url: z.string().nullish(),
						image_url: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	top_stories: z
		.array(
			z.object({
				block_position: z.number().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				source: z.string().nullish(),
				uploaded: z.string().nullish(),
				uploaded_utc: z.string().nullish(),
			}),
		)
		.nullish(),
	related_searches: z.array(z.object({ text: z.string().nullish() })).nullish(),
	related_questions: z
		.array(
			z.object({
				question: z.string().nullish(),
				answer: z.string().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				displayed_url: z.string().nullish(),
			}),
		)
		.nullish(),
	related_places: z
		.array(
			z.object({
				title: z.string().nullish(),
				url: z.string().nullish(),
				places: z.string().nullish(),
				image_urls: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const imagesResponse = z.object({
	request: z.object({
		success: z.literal(true),
		total_time_taken: z.number().nullish(),
		processed_timestamp: z.number().nullish(),
	}),
	search_information: z
		.object({
			total_results: z.number().nullish(),
			time_taken_displayed: z.number().nullish(),
			detected_location: z.string().nullish(),
			did_you_mean: z.string().nullish(),
			no_results_for_original_query: z.boolean().nullish(),
			query_displayed: z.string().nullish(),
			showing_results_for: z.string().nullish(),
		})
		.nullish(),
	image_results: z
		.array(
			z.object({
				position: z.number().nullish(),
				title: z.string().nullish(),
				width: z.number().nullish(),
				height: z.number().nullish(),
				image_url: z.string().nullish(),
				type: z.string().nullish(),
				url: z.string().nullish(),
				source_name: z.string().nullish(),
				source_url: z.string().nullish(),
				source_domain: z.string().nullish(),
			}),
		)
		.nullish(),
});
const videosResponse = z.object({
	request: z.object({
		success: z.literal(true),
		total_time_taken: z.number().nullish(),
		processed_timestamp: z.number().nullish(),
	}),
	search_information: z
		.object({
			total_results: z.number().nullish(),
			time_taken_displayed: z.number().nullish(),
			detected_location: z.string().nullish(),
			did_you_mean: z.string().nullish(),
			no_results_for_original_query: z.boolean().nullish(),
			query_displayed: z.string().nullish(),
			showing_results_for: z.string().nullish(),
		})
		.nullish(),
	video_results: z
		.array(
			z.object({
				position: z.number().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				displayed_url: z.string().nullish(),
				uploaded: z.string().nullish(),
				snippet: z.string().nullish(),
				length: z.string().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.object({
			current_page: z.number().nullish(),
			next_page: z.number().nullish(),
			next_page_start: z.number().nullish(),
			pages: z
				.array(
					z.object({ page: z.number().nullish(), start: z.number().nullish() }),
				)
				.nullish(),
		})
		.nullish(),
	related_searches: z.array(z.object({ text: z.string().nullish() })).nullish(),
});
const newsResponse = z.object({
	request: z.object({
		success: z.literal(true),
		total_time_taken: z.number().nullish(),
		processed_timestamp: z.number().nullish(),
	}),
	search_information: z
		.object({
			total_results: z.number().nullish(),
			time_taken_displayed: z.number().nullish(),
			detected_location: z.string().nullish(),
			did_you_mean: z.string().nullish(),
			no_results_for_original_query: z.boolean().nullish(),
			query_displayed: z.string().nullish(),
			showing_results_for: z.string().nullish(),
		})
		.nullish(),
	news_results: z
		.array(
			z.object({
				position: z.number().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				source_name: z.string().nullish(),
				uploaded: z.string().nullish(),
				uploaded_utc: z.string().nullish(),
				snippet: z.string().nullish(),
				thumbnail_url: z.string().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.object({
			current_page: z.number().nullish(),
			next_page: z.number().nullish(),
			next_page_start: z.number().nullish(),
			pages: z
				.array(
					z.object({ page: z.number().nullish(), start: z.number().nullish() }),
				)
				.nullish(),
		})
		.nullish(),
});
const shoppingResponse = z.object({
	request: z.object({
		success: z.literal(true),
		total_time_taken: z.number().nullish(),
		processed_timestamp: z.number().nullish(),
	}),
	search_information: z
		.object({
			total_results: z.number().nullish(),
			time_taken_displayed: z.number().nullish(),
			detected_location: z.string().nullish(),
			did_you_mean: z.string().nullish(),
			no_results_for_original_query: z.boolean().nullish(),
			query_displayed: z.string().nullish(),
			showing_results_for: z.string().nullish(),
		})
		.nullish(),
	shopping_results: z
		.array(
			z.object({
				position: z.number().nullish(),
				title: z.string().nullish(),
				url: z.string().nullish(),
				price: z.string().nullish(),
				seller: z.string().nullish(),
				snippet: z.string().nullish(),
				extensions: z.string().nullish(),
				rating: z.number().nullish(),
				reviews: z.number().nullish(),
			}),
		)
		.nullish(),
	pagination: z
		.object({
			current_page: z.number().nullish(),
			next_page: z.number().nullish(),
			next_page_start: z.number().nullish(),
			pages: z
				.array(
					z.object({ page: z.number().nullish(), start: z.number().nullish() }),
				)
				.nullish(),
		})
		.nullish(),
});

const operations = {
	'locations.search': operation(
		'locations.search',
		'GET',
		'/locations',
		z.strictObject({ query, limit: z.int().min(1).max(100).optional() }),
		z.array(
			z.object({
				id: z.string(),
				google_id: z.number().nullish(),
				google_parent_id: z.number().nullish(),
				name: z.string(),
				canonical_name: z.string().nullish(),
				country_code: z.string().nullish(),
				target_type: z.string().nullish(),
				reach: z.number().nullish(),
				gps_lat: z.number().nullish(),
				gps_lon: z.number().nullish(),
			}),
		),
		'Look up matching canonical search locations.',
	),
	'search.web': operation(
		'search.web',
		'GET',
		'/search',
		search('web'),
		webResponse,
		'Search web results by query and location.',
	),
	'search.images': operation(
		'search.images',
		'GET',
		'/search',
		search('images'),
		imagesResponse,
		'Search images results by query and location.',
	),
	'search.videos': operation(
		'search.videos',
		'GET',
		'/search',
		search('videos'),
		videosResponse,
		'Search videos results by query and location.',
	),
	'search.news': operation(
		'search.news',
		'GET',
		'/search',
		search('news'),
		newsResponse,
		'Search news results by query and location.',
	),
	'search.shopping': operation(
		'search.shopping',
		'GET',
		'/search',
		search('shopping'),
		shoppingResponse,
		'Search shopping results by query and location.',
	),
};
export const serpstackEndpoints = {
	locations: { search: operations['locations.search'].endpoint },
	search: {
		web: operations['search.web'].endpoint,
		images: operations['search.images'].endpoint,
		videos: operations['search.videos'].endpoint,
		news: operations['search.news'].endpoint,
		shopping: operations['search.shopping'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const serpstackEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const serpstackEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const serpstackEndpointInputSchemas = project('input');
export const serpstackEndpointOutputSchemas = project('output');
