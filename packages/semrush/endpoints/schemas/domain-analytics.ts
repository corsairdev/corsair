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
			country: z.string().nullish(),
			device: z.string().nullish(),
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
			rank: z.number().nullish(),
			domain: z.string().nullish(),
			month: z.string().nullish(),
			positions: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
			organic_positions: z.number().nullish(),
			organic_traffic: z.number().nullish(),
			organic_traffic_cost: MoneyValueSchema.nullish(),
			organic_positions_difference: z.number().nullish(),
			organic_traffic_difference: z.number().nullish(),
			organic_traffic_cost_difference: MoneyValueSchema.nullish(),
			adwords_positions: z.number().nullish(),
			adwords_traffic: z.number().nullish(),
			adwords_traffic_cost: MoneyValueSchema.nullish(),
			adwords_positions_difference: z.number().nullish(),
			adwords_traffic_difference: z.number().nullish(),
			adwords_traffic_cost_difference: MoneyValueSchema.nullish(),
			serp_features_positions: z.number().nullish(),
			serp_features_traffic: z.number().nullish(),
			serp_features_traffic_cost: MoneyValueSchema.nullish(),
			serp_features_positions_difference: z.number().nullish(),
			serp_features_traffic_difference: z.number().nullish(),
			serp_features_traffic_cost_difference: MoneyValueSchema.nullish(),
			pla_positions: z.number().nullish(),
			pla_copies: z.number().nullish(),
			positions_difference: z.number().nullish(),
			traffic_difference: z.number().nullish(),
			traffic_cost_difference: MoneyValueSchema.nullish(),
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
	organic_positions: z.number().nullish(),
	organic_traffic: z.number().nullish(),
	organic_traffic_cost: MoneyValueSchema.nullish(),
	adwords_positions: z.number().nullish(),
	adwords_traffic: z.number().nullish(),
	adwords_traffic_cost: MoneyValueSchema.nullish(),
	serp_features_positions: z.number().nullish(),
	serp_features_traffic: z.number().nullish(),
	serp_features_traffic_cost: MoneyValueSchema.nullish(),
	positions: z.number().nullish(),
	traffic: z.number().nullish(),
	traffic_cost: MoneyValueSchema.nullish(),
});

export const DomainSummariesMonthlyOutputSchema = semrushEnvelope(
	z.looseObject({
		rank: z.number().nullish(),
		month: z.string().nullish(),
		database: z
			.looseObject({
				country: z.string().nullish(),
				device: z.string().nullish(),
			})
			.nullish(),
		metrics: DomainSummaryMetricsSchema.nullish(),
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
			month: z.string().nullish(),
			rank: z.number().nullish(),
			metrics: DomainSummaryMetricsSchema.nullish(),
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
	position: z.number().nullish(),
	url: z.string().nullish(),
});

export const KeywordGapMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			volume: z.number().nullish(),
			competition_density: z.number().nullish(),
			cpc: MoneyValueSchema.nullish(),
			keyword_difficulty: z.number().nullish(),
			results: z.number().nullish(),
			target: GapDomainPositionSchema.nullish(),
			competitor: GapDomainPositionSchema.nullish(),
			intents: z.array(z.string()).nullish(),
			is_keyword_branded: z.boolean().nullish(),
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
			all: z.number().nullish(),
			common: z.number().nullish(),
			unique: z.number().nullish(),
			missing: z.number().nullish(),
			strong: z.number().nullish(),
			weak: z.number().nullish(),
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
			target_indexes: z.array(z.number()).nullish(),
			common_keywords: z.number().nullish(),
		}),
	),
);

export type KeywordGapOverlapsMonthlyOutput = z.infer<
	typeof KeywordGapOverlapsMonthlyOutputSchema
>;
