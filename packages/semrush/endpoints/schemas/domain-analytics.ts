import { z } from 'zod';
import {
	CountryCodeSchema,
	DeviceTypeSchema,
	MoneyValueSchema,
	NonEmptyStringSchema,
	SemrushStringListSchema,
	SortDirectionSchema,
	semrushEnvelope,
	UrlScopeSchema,
	YearMonthSchema,
} from './common';
import {
	DomainAnalyticsLimitSchema,
	DomainAnalyticsMaxDepthMessage,
	DomainAnalyticsOffsetSchema,
	GapBaseFields,
	GapIntersectionTypeSchema,
	withDomainAnalyticsDepth,
} from './domain-analytics-shared';

// 1. /domain-analytics/v1/meta/countries
export const DomainAnalyticsSupportedCountriesInputSchema = z.object({
	device_type: DeviceTypeSchema.optional(),
});

export type DomainAnalyticsSupportedCountriesInput = z.infer<
	typeof DomainAnalyticsSupportedCountriesInputSchema
>;

export const DomainAnalyticsSupportedCountriesOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			country: z.string(),
			device: z.string(),
		}),
	),
);

export type DomainAnalyticsSupportedCountriesOutput = z.infer<
	typeof DomainAnalyticsSupportedCountriesOutputSchema
>;

// 2. /domain-analytics/v1/domain-rankings/monthly
export const DomainRankingsMonthlyInputSchema = z
	.object({
		country: CountryCodeSchema,
		device_type: DeviceTypeSchema,
		month: YearMonthSchema.optional(),
		filter: NonEmptyStringSchema.optional(),
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		order_by: NonEmptyStringSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type DomainRankingsMonthlyInput = z.infer<
	typeof DomainRankingsMonthlyInputSchema
>;

export const DomainRankingsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			rank: z.number().optional(),
			domain: z.string().optional(),
			month: z.string().optional(),
			positions: z.number().optional(),
			traffic: z.number().optional(),
			traffic_cost: MoneyValueSchema.optional(),
			organic_positions: z.number().optional(),
			organic_traffic: z.number().optional(),
			organic_traffic_cost: MoneyValueSchema.optional(),
			organic_positions_difference: z.number().optional(),
			organic_traffic_difference: z.number().optional(),
			organic_traffic_cost_difference: MoneyValueSchema.optional(),
			adwords_positions: z.number().optional(),
			adwords_traffic: z.number().optional(),
			adwords_traffic_cost: MoneyValueSchema.optional(),
			adwords_positions_difference: z.number().optional(),
			adwords_traffic_difference: z.number().optional(),
			adwords_traffic_cost_difference: MoneyValueSchema.optional(),
			serp_features_positions: z.number().optional(),
			serp_features_traffic: z.number().optional(),
			serp_features_traffic_cost: MoneyValueSchema.optional(),
			serp_features_positions_difference: z.number().optional(),
			serp_features_traffic_difference: z.number().optional(),
			serp_features_traffic_cost_difference: MoneyValueSchema.optional(),
			pla_positions: z.number().optional(),
			pla_copies: z.number().optional(),
			positions_difference: z.number().optional(),
			traffic_difference: z.number().optional(),
			traffic_cost_difference: MoneyValueSchema.optional(),
		}),
	),
);

export type DomainRankingsMonthlyOutput = z.infer<
	typeof DomainRankingsMonthlyOutputSchema
>;

// 3. /domain-analytics/v1/domain-rankings/monthly/total
export const DomainRankingsMonthlyTotalInputSchema = z.object({
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	month: YearMonthSchema.optional(),
	filter: NonEmptyStringSchema.optional(),
});

export type DomainRankingsMonthlyTotalInput = z.infer<
	typeof DomainRankingsMonthlyTotalInputSchema
>;

// 4. /domain-analytics/v1/domain-summaries/monthly
export const DomainSummariesMonthlyInputSchema = z.object({
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	month: YearMonthSchema.optional(),
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	fields: SemrushStringListSchema.optional(),
});

export type DomainSummariesMonthlyInput = z.infer<
	typeof DomainSummariesMonthlyInputSchema
>;

const DomainSummaryMetricsSchema = z.looseObject({
	organic_positions: z.number().optional(),
	organic_traffic: z.number().optional(),
	organic_traffic_cost: MoneyValueSchema.optional(),
	adwords_positions: z.number().optional(),
	adwords_traffic: z.number().optional(),
	adwords_traffic_cost: MoneyValueSchema.optional(),
	serp_features_positions: z.number().optional(),
	serp_features_traffic: z.number().optional(),
	serp_features_traffic_cost: MoneyValueSchema.optional(),
	positions: z.number().optional(),
	traffic: z.number().optional(),
	traffic_cost: MoneyValueSchema.optional(),
});

export const DomainSummariesMonthlyOutputSchema = semrushEnvelope(
	z.looseObject({
		rank: z.number().optional(),
		month: z.string().optional(),
		database: z
			.looseObject({
				country: z.string(),
				device: z.string(),
			})
			.optional(),
		metrics: DomainSummaryMetricsSchema.optional(),
	}),
);

export type DomainSummariesMonthlyOutput = z.infer<
	typeof DomainSummariesMonthlyOutputSchema
>;

// 5. /domain-analytics/v1/domain-summaries/trend/monthly
export const DomainSummariesTrendMonthlyInputSchema = z.object({
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	date_from: YearMonthSchema,
	date_to: YearMonthSchema,
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	fields: SemrushStringListSchema.optional(),
});

export type DomainSummariesTrendMonthlyInput = z.infer<
	typeof DomainSummariesTrendMonthlyInputSchema
>;

export const DomainSummariesTrendMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			month: z.string().optional(),
			rank: z.number().optional(),
			metrics: DomainSummaryMetricsSchema.optional(),
		}),
	),
);

export type DomainSummariesTrendMonthlyOutput = z.infer<
	typeof DomainSummariesTrendMonthlyOutputSchema
>;

// Keyword Gap (3 ops)
// 1. /domain-analytics/v1/keywords/gap/monthly
export const KeywordGapMonthlyInputSchema = z
	.object({
		...GapBaseFields,
		intersection_type: GapIntersectionTypeSchema.optional(),
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		order_by: NonEmptyStringSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type KeywordGapMonthlyInput = z.infer<
	typeof KeywordGapMonthlyInputSchema
>;

const GapDomainPositionSchema = z.looseObject({
	position: z.number().optional(),
	url: z.string().optional(),
});

export const KeywordGapMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().optional(),
			volume: z.number().optional(),
			competition_density: z.number().optional(),
			cpc: MoneyValueSchema.optional(),
			keyword_difficulty: z.number().optional(),
			results: z.number().optional(),
			target: GapDomainPositionSchema.optional(),
			competitor: GapDomainPositionSchema.optional(),
			intents: z.array(z.string()).optional(),
			is_keyword_branded: z.boolean().optional(),
		}),
	),
);

export type KeywordGapMonthlyOutput = z.infer<
	typeof KeywordGapMonthlyOutputSchema
>;

// 2. /domain-analytics/v1/keywords/gap/monthly/counts
export const KeywordGapMonthlyCountsInputSchema = z.object(GapBaseFields);
export type KeywordGapMonthlyCountsInput = z.infer<
	typeof KeywordGapMonthlyCountsInputSchema
>;

export const KeywordGapMonthlyCountsOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			all: z.number(),
			common: z.number(),
			unique: z.number(),
			missing: z.number(),
			strong: z.number(),
			weak: z.number(),
		}),
	),
);

export type KeywordGapMonthlyCountsOutput = z.infer<
	typeof KeywordGapMonthlyCountsOutputSchema
>;

// 3. /domain-analytics/v1/keywords/gap/overlaps/monthly
export const KeywordGapOverlapsMonthlyInputSchema = z.object(GapBaseFields);
export type KeywordGapOverlapsMonthlyInput = z.infer<
	typeof KeywordGapOverlapsMonthlyInputSchema
>;

export const KeywordGapOverlapsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			target_indexes: z.array(z.number()),
			common_keywords: z.number(),
		}),
	),
);

export type KeywordGapOverlapsMonthlyOutput = z.infer<
	typeof KeywordGapOverlapsMonthlyOutputSchema
>;
