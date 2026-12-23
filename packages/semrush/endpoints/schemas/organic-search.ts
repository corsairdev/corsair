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
	ChangeTypesListSchema,
	DomainAnalyticsLimitSchema,
	DomainAnalyticsMaxDepthMessage,
	DomainAnalyticsOffsetSchema,
	DomainMonthlyBaseFields,
	DomainMonthlyListFields,
	KeywordMonthlyBaseFields,
	PositionTypeSchema,
	ScopedMonthlyFilterFields,
	ScopedMonthlyListFields,
	ScopedTrendBaseFields,
	withDomainAnalyticsDepth,
} from './domain-analytics-shared';

const IntentBucketSchema = z.looseObject({
	positions: z.number().nullish(),
	traffic: z.number().nullish(),
});

const OrganicIntentBreakdownSchema = z.looseObject({
	top_20: z
		.looseObject({
			commercial: IntentBucketSchema.nullish(),
			informational: IntentBucketSchema.nullish(),
			navigational: IntentBucketSchema.nullish(),
			transactional: IntentBucketSchema.nullish(),
			unknown: IntentBucketSchema.nullish(),
		})
		.nullish(),
});

// 1-2. /organic-search/keywords/monthly (+ /total)
export const OrganicKeywordsMonthlyInputSchema = z
	.object({
		...ScopedMonthlyListFields,
		position_type: PositionTypeSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type OrganicKeywordsMonthlyInput = z.infer<
	typeof OrganicKeywordsMonthlyInputSchema
>;

export const OrganicKeywordsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			volume: z.number().nullish(),
			position: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_percent: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
			traffic_cost_percent: z.number().nullish(),
			traffic_difference: z.number().nullish(),
			traffic_difference_abs: z.number().nullish(),
			cpc: MoneyValueSchema.nullish(),
			competition_density: z.number().nullish(),
			keyword_difficulty: z.number().nullish(),
			results: z.number().nullish(),
			url: z.string().nullish(),
			domain: z.string().nullish(),
			is_keyword_branded: z.boolean().nullish(),
			is_serp_feature: z.boolean().nullish(),
			type: z.string().nullish(),
			position_previous: z.number().nullish(),
			position_difference: z.number().nullish(),
			keyword_serp_features: z.array(z.string()).nullish(),
			position_serp_features: z.array(z.string()).nullish(),
			intents: z.array(z.string()).nullish(),
			trends: z.array(z.number()).nullish(),
		}),
	),
);

export type OrganicKeywordsMonthlyOutput = z.infer<
	typeof OrganicKeywordsMonthlyOutputSchema
>;

export const OrganicKeywordsMonthlyTotalInputSchema = z.object({
	...ScopedMonthlyFilterFields,
	position_type: PositionTypeSchema.optional(),
});

export type OrganicKeywordsMonthlyTotalInput = z.infer<
	typeof OrganicKeywordsMonthlyTotalInputSchema
>;

// 3-4. /organic-search/keywords/changes/monthly (+ /total)
const OrganicKeywordsChangesBaseFields = {
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	base_month: YearMonthSchema,
	comparison_month: YearMonthSchema,
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	position_type: PositionTypeSchema.optional(),
	change_types: ChangeTypesListSchema.optional(),
	filter: NonEmptyStringSchema.optional(),
};

export const OrganicKeywordsChangesMonthlyInputSchema = z
	.object({
		...OrganicKeywordsChangesBaseFields,
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		order_by: NonEmptyStringSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type OrganicKeywordsChangesMonthlyInput = z.infer<
	typeof OrganicKeywordsChangesMonthlyInputSchema
>;

export const OrganicKeywordsChangesMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			url: z.string().nullish(),
			volume: z.number().nullish(),
			position: z.number().nullish(),
			position_previous: z.number().nullish(),
			position_difference: z.number().nullish(),
			change_type: z.string().nullish(),
			traffic: z.number().nullish(),
			traffic_previous: z.number().nullish(),
			traffic_difference: z.number().nullish(),
			traffic_difference_abs: z.number().nullish(),
			traffic_percent: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
			traffic_cost_previous: MoneyValueSchema.nullish(),
			traffic_cost_percent: z.number().nullish(),
			competition_density: z.number().nullish(),
			cpc: MoneyValueSchema.nullish(),
			keyword_difficulty: z.number().nullish(),
			results: z.number().nullish(),
			position_type: z.string().nullish(),
			is_serp_feature: z.boolean().nullish(),
			keyword_serp_features_new: z.array(z.string()).nullish(),
			keyword_serp_features_lost: z.array(z.string()).nullish(),
			intents: z.array(z.string()).nullish(),
			is_keyword_branded: z.boolean().nullish(),
			is_branded: z.boolean().nullish(),
		}),
	),
);

export type OrganicKeywordsChangesMonthlyOutput = z.infer<
	typeof OrganicKeywordsChangesMonthlyOutputSchema
>;

export const OrganicKeywordsChangesMonthlyTotalInputSchema = z.object(
	OrganicKeywordsChangesBaseFields,
);

export type OrganicKeywordsChangesMonthlyTotalInput = z.infer<
	typeof OrganicKeywordsChangesMonthlyTotalInputSchema
>;

// 5-6. /organic-search/pages/monthly (+ /total)
export const OrganicPagesMonthlyInputSchema = z
	.object(ScopedMonthlyListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type OrganicPagesMonthlyInput = z.infer<
	typeof OrganicPagesMonthlyInputSchema
>;

export const OrganicPagesMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			url: z.string().nullish(),
			organic_positions: z.number().nullish(),
			organic_traffic: z.number().nullish(),
			adwords_positions: z.number().nullish(),
			serp_features_positions: z.number().nullish(),
			serp_features_traffic: z.number().nullish(),
			positions: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_percent: z.number().nullish(),
			intent_breakdown: OrganicIntentBreakdownSchema.nullish(),
		}),
	),
);

export type OrganicPagesMonthlyOutput = z.infer<
	typeof OrganicPagesMonthlyOutputSchema
>;

export const OrganicPagesMonthlyTotalInputSchema = z.object(
	ScopedMonthlyFilterFields,
);

export type OrganicPagesMonthlyTotalInput = z.infer<
	typeof OrganicPagesMonthlyTotalInputSchema
>;

// 7-8. /organic-search/pages/changes/monthly (+ /total)
const OrganicPagesChangesBaseFields = {
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	base_month: YearMonthSchema,
	comparison_month: YearMonthSchema,
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	filter: NonEmptyStringSchema.optional(),
};

export const OrganicPagesChangesMonthlyInputSchema = z
	.object({
		...OrganicPagesChangesBaseFields,
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		order_by: NonEmptyStringSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type OrganicPagesChangesMonthlyInput = z.infer<
	typeof OrganicPagesChangesMonthlyInputSchema
>;

export const OrganicPagesChangesMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			url: z.string().nullish(),
			organic_positions: z.number().nullish(),
			organic_traffic: z.number().nullish(),
			adwords_positions: z.number().nullish(),
			positions: z.number().nullish(),
			positions_previous: z.number().nullish(),
			positions_difference: z.number().nullish(),
			positions_difference_abs: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_previous: z.number().nullish(),
			traffic_difference: z.number().nullish(),
			traffic_difference_abs: z.number().nullish(),
			traffic_percent: z.number().nullish(),
			serp_features_positions: z.number().nullish(),
			serp_features_traffic: z.number().nullish(),
			intent_breakdown: OrganicIntentBreakdownSchema.nullish(),
		}),
	),
);

export type OrganicPagesChangesMonthlyOutput = z.infer<
	typeof OrganicPagesChangesMonthlyOutputSchema
>;

export const OrganicPagesChangesMonthlyTotalInputSchema = z.object(
	OrganicPagesChangesBaseFields,
);

export type OrganicPagesChangesMonthlyTotalInput = z.infer<
	typeof OrganicPagesChangesMonthlyTotalInputSchema
>;

// 9-10. /organic-search/competitors/monthly (+ /total)
export const OrganicCompetitorsMonthlyInputSchema = z
	.object(DomainMonthlyListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type OrganicCompetitorsMonthlyInput = z.infer<
	typeof OrganicCompetitorsMonthlyInputSchema
>;

export const OrganicCompetitorsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			domain: z.string().nullish(),
			common_keywords: z.number().nullish(),
			competition_density: z.number().nullish(),
			organic_positions: z.number().nullish(),
			organic_traffic: z.number().nullish(),
			organic_traffic_cost: MoneyValueSchema.nullish(),
			adwords_positions: z.number().nullish(),
			serp_features_positions: z.number().nullish(),
			serp_features_traffic: z.number().nullish(),
			serp_features_traffic_cost: MoneyValueSchema.nullish(),
			positions: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
		}),
	),
);

export type OrganicCompetitorsMonthlyOutput = z.infer<
	typeof OrganicCompetitorsMonthlyOutputSchema
>;

export const OrganicCompetitorsMonthlyTotalInputSchema = z.object(
	DomainMonthlyBaseFields,
);

export type OrganicCompetitorsMonthlyTotalInput = z.infer<
	typeof OrganicCompetitorsMonthlyTotalInputSchema
>;

// 11-12. /organic-search/subdomains/monthly (+ /total)
export const OrganicSubdomainsMonthlyInputSchema = z
	.object(DomainMonthlyListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type OrganicSubdomainsMonthlyInput = z.infer<
	typeof OrganicSubdomainsMonthlyInputSchema
>;

export const OrganicSubdomainsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			subdomain: z.string().nullish(),
			organic_positions: z.number().nullish(),
			organic_traffic: z.number().nullish(),
			organic_traffic_percent: z.number().nullish(),
			serp_features_positions: z.number().nullish(),
			serp_features_traffic: z.number().nullish(),
			serp_features_traffic_percent: z.number().nullish(),
			positions: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_percent: z.number().nullish(),
		}),
	),
);

export type OrganicSubdomainsMonthlyOutput = z.infer<
	typeof OrganicSubdomainsMonthlyOutputSchema
>;

export const OrganicSubdomainsMonthlyTotalInputSchema = z.object(
	DomainMonthlyBaseFields,
);

export type OrganicSubdomainsMonthlyTotalInput = z.infer<
	typeof OrganicSubdomainsMonthlyTotalInputSchema
>;

// 13. /organic-search/rankings/trend/monthly
export const OrganicRankingsTrendMonthlyInputSchema = z.object(
	ScopedTrendBaseFields,
);

export type OrganicRankingsTrendMonthlyInput = z.infer<
	typeof OrganicRankingsTrendMonthlyInputSchema
>;

export const OrganicRankingsTrendMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			month: z.string().nullish(),
			organic_positions: z.number().nullish(),
			organic_traffic: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
			serp_features_positions: z.number().nullish(),
		}),
	),
);

export type OrganicRankingsTrendMonthlyOutput = z.infer<
	typeof OrganicRankingsTrendMonthlyOutputSchema
>;

// 14. /keywords/organic-search/serp-results/monthly
export const OrganicSerpResultsMonthlyInputSchema = z
	.object({
		...KeywordMonthlyBaseFields,
		position_type: PositionTypeSchema.optional(),
		filter: NonEmptyStringSchema.optional(),
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type OrganicSerpResultsMonthlyInput = z.infer<
	typeof OrganicSerpResultsMonthlyInputSchema
>;

export const OrganicSerpResultsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			position: z.number().nullish(),
			domain: z.string().nullish(),
			url: z.string().nullish(),
			traffic: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
			keyword_serp_features: z.array(z.string()).nullish(),
			position_serp_features: z.array(z.string()).nullish(),
		}),
	),
);

export type OrganicSerpResultsMonthlyOutput = z.infer<
	typeof OrganicSerpResultsMonthlyOutputSchema
>;
