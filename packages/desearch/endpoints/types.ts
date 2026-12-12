import { z } from 'zod';

const nonBlank = z.string().trim().min(1);
const searchDate = z.union([z.iso.date(), z.iso.datetime({ offset: true })]);
const strings = z.array(z.string());
const optionalText = z.string().nullish();
const resultCount = z.number().int().nonnegative();

const webInput = z.object({
	query: nonBlank.describe('Search query'),
	start: z.number().int().min(0).max(100).optional().describe('Result offset'),
});

const webOutput = z.object({
	data: z.array(
		z.looseObject({
			title: z.string(),
			snippet: z.string(),
			link: z.string(),
			highlights: strings.nullish(),
			text: optionalText,
		}),
	),
});

const rankedInput = z.object({
	query: nonBlank.max(2000).describe('Search query'),
	mode: z.enum(['fast', 'balanced']).optional(),
	count: z.union([z.literal(10), z.literal(15), z.literal(20)]).optional(),
	start_date: z.iso.date().nullish(),
	end_date: z.iso.date().nullish(),
	highlights: z.boolean().optional(),
	page_text: z.boolean().optional(),
	summary: z.boolean().optional(),
	include_domains: strings.max(100).optional(),
	exclude_domains: strings.max(1200).optional(),
});

const rankedOutput = z.object({
	results: z.array(
		z.looseObject({
			url: z.string(),
			title: z.string(),
			published_date: optionalText,
			highlights: strings.nullish(),
			page_text: optionalText,
		}),
	),
	summary: z
		.looseObject({
			text: z.string(),
			citations: z
				.array(
					z.object({
						index: z.number().int(),
						url: z.string(),
						title: z.string(),
					}),
				)
				.optional(),
		})
		.nullish(),
	meta: z.looseObject({ notices: strings.optional() }),
	cost_usd: z.number(),
	usage_count: resultCount,
	service: z.string(),
	currency: z.string(),
});

const pageInput = z.object({
	url: z.httpUrl().describe('Public HTTP or HTTPS page URL'),
	format: z.enum(['text', 'markdown', 'html']).optional(),
	js: z.boolean().optional().describe('Render JavaScript'),
	full_page: z.boolean().optional(),
	wait: z
		.number()
		.int()
		.min(0)
		.max(30000)
		.optional()
		.describe('Render wait in milliseconds'),
});

const pageOutput = z.string().describe('Extracted text, Markdown or HTML');

const xInput = z.object({
	query: nonBlank.max(512).describe('X search query'),
	cursor: z
		.string()
		.min(1)
		.optional()
		.describe('Opaque cursor from the previous page'),
	sort: z.enum(['Top', 'Latest']).optional(),
	user: nonBlank.optional(),
	start_date: searchDate.optional(),
	end_date: searchDate.optional(),
	lang: nonBlank.optional(),
	verified: z.boolean().optional(),
	blue_verified: z.boolean().optional(),
	is_quote: z.boolean().optional(),
	is_video: z.boolean().optional(),
	is_image: z.boolean().optional(),
	min_retweets: resultCount.optional(),
	min_replies: resultCount.optional(),
	min_likes: resultCount.optional(),
});

export const xPosts = z.array(
	z.looseObject({
		id: z.string(),
		text: z.string(),
		created_at: z.string(),
		reply_count: resultCount,
		retweet_count: resultCount,
		like_count: resultCount,
		quote_count: resultCount,
		bookmark_count: resultCount,
		view_count: resultCount.nullish(),
		url: optionalText,
		user: z
			.looseObject({
				id: optionalText,
				name: optionalText,
				username: optionalText,
				verified: z.boolean().nullish(),
				is_blue_verified: z.boolean().nullish(),
			})
			.nullish(),
	}),
);

const xOutput = z.object({
	posts: xPosts,
	nextCursor: z
		.string()
		.min(1)
		.optional()
		.describe('Cursor to request the next page'),
});

export const DesearchEndpointInputSchemas = {
	'search.web': webInput,
	'search.ranked': rankedInput,
	'extract.page': pageInput,
	'search.x': xInput,
};

export const DesearchEndpointOutputSchemas = {
	'search.web': webOutput,
	'search.ranked': rankedOutput,
	'extract.page': pageOutput,
	'search.x': xOutput,
};

export const desearchEndpointSchemas = {
	'search.web': {
		input: DesearchEndpointInputSchemas['search.web'],
		output: DesearchEndpointOutputSchemas['search.web'],
	},
	'search.ranked': {
		input: DesearchEndpointInputSchemas['search.ranked'],
		output: DesearchEndpointOutputSchemas['search.ranked'],
	},
	'extract.page': {
		input: DesearchEndpointInputSchemas['extract.page'],
		output: DesearchEndpointOutputSchemas['extract.page'],
	},
	'search.x': {
		input: DesearchEndpointInputSchemas['search.x'],
		output: DesearchEndpointOutputSchemas['search.x'],
	},
} as const;

type EndpointSchemas = typeof desearchEndpointSchemas;

export type DesearchEndpointInputs = {
	[K in keyof EndpointSchemas]: z.infer<EndpointSchemas[K]['input']>;
};

export type DesearchEndpointOutputs = {
	[K in keyof EndpointSchemas]: z.infer<EndpointSchemas[K]['output']>;
};
