import { z } from 'zod';
import {
	CountryCodeSchema,
	checkPaginationDepth,
	ResponseFormatSchema,
	SortDirectionSchema,
	semrushEnvelope,
	YearMonthSchema,
} from './common';

const KeywordSeedSchema = z
	.string()
	.trim()
	.min(1, 'keyword must not be empty')
	.max(255, 'keyword must not exceed 255 characters');

export const SemrushKeywordMetricsSchema = z.looseObject({
	search_volume: z.number().nullish(),
	cpc: z.number().nullish(),
	keyword_difficulty: z.number().nullish(),
	competitive_density: z.number().nullish(),
	number_of_results: z.number().nullish(),
	intents: z.array(z.string()).nullish(),
	trends: z.array(z.number()).nullish(),
	serp_features: z.array(z.string()).nullish(),
});

export type SemrushKeywordMetrics = z.infer<typeof SemrushKeywordMetricsSchema>;

export const KeywordsMetricsInputSchema = z.object({
	keyword: KeywordSeedSchema,
	country: CountryCodeSchema,
	month: YearMonthSchema.refine(
		(m) => m >= '2012-01',
		'month must be 2012-01 or later',
	).optional(),
	format: ResponseFormatSchema.optional(),
});

export type KeywordsMetricsInput = z.infer<typeof KeywordsMetricsInputSchema>;

export const KeywordsMetricsOutputSchema = semrushEnvelope(
	SemrushKeywordMetricsSchema,
);

export type KeywordsMetricsOutput = z.infer<typeof KeywordsMetricsOutputSchema>;

const KeywordIdeasBaseFields = {
	keyword: KeywordSeedSchema,
	country: CountryCodeSchema,
	limit: z.number().int().min(1).max(1000).optional(),
	offset: z.number().int().min(0).optional(),
	direction: SortDirectionSchema.optional(),
	filter: z.string().trim().min(1).optional(),
	is_question: z.boolean().optional(),
	format: ResponseFormatSchema.optional(),
};

function validateOrderPairing(val: { order_by?: string; direction?: string }) {
	return (val.order_by === undefined) === (val.direction === undefined);
}

export const KeywordsBroadMatchOrderBySchema = z.enum([
	'keyword',
	'search_volume',
	'cpc',
	'keyword_difficulty',
	'competitive_density',
	'number_of_results',
	'serp_features',
]);

export const KeywordsBroadMatchInputSchema = z
	.object({
		...KeywordIdeasBaseFields,
		order_by: KeywordsBroadMatchOrderBySchema.optional(),
	})
	.refine(checkPaginationDepth(50000), {
		message: 'offset + limit must not exceed 50000',
	})
	.refine(validateOrderPairing, {
		message: 'order_by and direction must be provided together',
	});

export type KeywordsBroadMatchInput = z.infer<
	typeof KeywordsBroadMatchInputSchema
>;

export const KeywordsBroadMatchOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			metrics: SemrushKeywordMetricsSchema.nullish(),
		}),
	),
);

export type KeywordsBroadMatchOutput = z.infer<
	typeof KeywordsBroadMatchOutputSchema
>;

export const KeywordsRelatedOrderBySchema = z.enum([
	'keyword',
	'search_volume',
	'cpc',
	'keyword_difficulty',
	'competitive_density',
	'number_of_results',
	'serp_features',
	'relevance',
]);

export const KeywordsRelatedInputSchema = z
	.object({
		...KeywordIdeasBaseFields,
		order_by: KeywordsRelatedOrderBySchema.optional(),
	})
	.refine(checkPaginationDepth(50000), {
		message: 'offset + limit must not exceed 50000',
	})
	.refine(validateOrderPairing, {
		message: 'order_by and direction must be provided together',
	});

export type KeywordsRelatedInput = z.infer<typeof KeywordsRelatedInputSchema>;

export const KeywordsRelatedOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			metrics: SemrushKeywordMetricsSchema.nullish(),
			relevance: z.number().nullish(),
		}),
	),
);

export type KeywordsRelatedOutput = z.infer<typeof KeywordsRelatedOutputSchema>;
