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
	positions: z.number().optional(),
	traffic: z.number().optional(),
});

const OrganicIntentBreakdownSchema = z.looseObject({
	top_20: z
		.looseObject({
			commercial: IntentBucketSchema.optional(),
			informational: IntentBucketSchema.optional(),
			navigational: IntentBucketSchema.optional(),
			transactional: IntentBucketSchema.optional(),
			unknown: IntentBucketSchema.optional(),
		})
		.optional(),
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
			keyword: z.string().optional(),
			volume: z.number().optional(),
			position: z.number().optional(),
			traffic: z.number().optional(),
			traffic_percent: z.number().optional(),
			traffic_cost: MoneyValueSchema.optional(),
			traffic_cost_percent: z.number().optional(),
			traffic_difference: z.number().optional(),
			traffic_difference_abs: z.number().optional(),
			cpc: MoneyValueSchema.optional(),
			competition_density: z.number().optional(),
			keyword_difficulty: z.number().optional(),
			results: z.number().optional(),
			url: z.string().optional(),
			domain: z.string().optional(),
			is_keyword_branded: z.boolean().optional(),
			is_serp_feature: z.boolean().optional(),
			type: z.string().optional(),
			position_previous: z.number().optional(),
			position_difference: z.number().optional(),
			keyword_serp_features: z.array(z.string()).optional(),
			position_serp_features: z.array(z.string()).optional(),
			intents: z.array(z.string()).optional(),
			trends: z.array(z.number()).optional(),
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
			keyword: z.string().optional(),
			url: z.string().optional(),
			volume: z.number().optional(),
			position: z.number().optional(),
			position_previous: z.number().optional(),
			position_difference: z.number().optional(),
			change_type: z.string().optional(),
			traffic: z.number().optional(),
			traffic_previous: z.number().optional(),
			traffic_difference: z.number().optional(),
			traffic_difference_abs: z.number().optional(),
			traffic_percent: z.number().optional(),
			traffic_cost: MoneyValueSchema.optional(),
			traffic_cost_previous: MoneyValueSchema.optional(),
			traffic_cost_percent: z.number().optional(),
			competition_density: z.number().optional(),
			cpc: MoneyValueSchema.optional(),
			keyword_difficulty: z.number().optional(),
			results: z.number().optional(),
			position_type: z.string().optional(),
			is_serp_feature: z.boolean().optional(),
			keyword_serp_features_new: z.array(z.string()).optional(),
			keyword_serp_features_lost: z.array(z.string()).optional(),
			intents: z.array(z.string()).optional(),
			is_keyword_branded: z.boolean().optional(),
			is_branded: z.boolean().optional(),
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
			url: z.string().optional(),
			organic_positions: z.number().optional(),
			organic_traffic: z.number().optional(),
			adwords_positions: z.number().optional(),
			serp_features_positions: z.number().optional(),
			serp_features_traffic: z.number().optional(),
			positions: z.number().optional(),
			traffic: z.number().optional(),
			traffic_percent: z.number().optional(),
			intent_breakdown: OrganicIntentBreakdownSchema.optional(),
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
			url: z.string().optional(),
			organic_positions: z.number().optional(),
			organic_traffic: z.number().optional(),
			adwords_positions: z.number().optional(),
			positions: z.number().optional(),
			positions_previous: z.number().optional(),
			positions_difference: z.number().optional(),
			positions_difference_abs: z.number().optional(),
			traffic: z.number().optional(),
			traffic_previous: z.number().optional(),
			traffic_difference: z.number().optional(),
			traffic_difference_abs: z.number().optional(),
			traffic_percent: z.number().optional(),
			serp_features_positions: z.number().optional(),
			serp_features_traffic: z.number().optional(),
			intent_breakdown: OrganicIntentBreakdownSchema.optional(),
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
			domain: z.string().optional(),
			common_keywords: z.number().optional(),
			competition_density: z.number().optional(),
			organic_positions: z.number().optional(),
			organic_traffic: z.number().optional(),
			organic_traffic_cost: MoneyValueSchema.optional(),
			adwords_positions: z.number().optional(),
			serp_features_positions: z.number().optional(),
			serp_features_traffic: z.number().optional(),
			serp_features_traffic_cost: MoneyValueSchema.optional(),
			positions: z.number().optional(),
			traffic: z.number().optional(),
			traffic_cost: MoneyValueSchema.optional(),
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
			subdomain: z.string().optional(),
			organic_positions: z.number().optional(),
			organic_traffic: z.number().optional(),
			organic_traffic_percent: z.number().optional(),
			serp_features_positions: z.number().optional(),
			serp_features_traffic: z.number().optional(),
			serp_features_traffic_percent: z.number().optional(),
			positions: z.number().optional(),
			traffic: z.number().optional(),
			traffic_percent: z.number().optional(),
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
			month: z.string().optional(),
			organic_positions: z.number().optional(),
			organic_traffic: z.number().optional(),
			traffic_cost: MoneyValueSchema.optional(),
			serp_features_positions: z.number().optional(),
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
			position: z.number().optional(),
			domain: z.string().optional(),
			url: z.string().optional(),
			traffic: z.number().optional(),
			traffic_cost: MoneyValueSchema.optional(),
			keyword_serp_features: z.array(z.string()).optional(),
			position_serp_features: z.array(z.string()).optional(),
		}),
	),
);

export type OrganicSerpResultsMonthlyOutput = z.infer<
	typeof OrganicSerpResultsMonthlyOutputSchema
>;
