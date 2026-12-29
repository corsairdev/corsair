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
	KeywordMonthlyBaseFields,
	ScopedMonthlyBaseFields,
	ScopedMonthlyFilterFields,
	ScopedMonthlyListFields,
	ScopedTrendBaseFields,
	withDomainAnalyticsDepth,
} from './domain-analytics-shared';

// Shared item shapes within Paid Search & Shopping Ads
export const PaidCompetitorRowSchema = z.looseObject({
	domain: z.string().nullish(),
	competition_density: z.number().nullish(),
	common_keywords: z.number().nullish(),
	adwords_positions: z.number().nullish(),
	adwords_traffic: z.number().nullish(),
	adwords_traffic_cost: MoneyValueSchema.nullish(),
	organic_positions: z.number().nullish(),
});

// 1-2. /paid-search/advertisements/monthly (+ /total)
export const PaidSearchAdvertisementsMonthlyInputSchema = z
	.object({
		...ScopedMonthlyFilterFields,
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchAdvertisementsMonthlyInput = z.infer<
	typeof PaidSearchAdvertisementsMonthlyInputSchema
>;

export const PaidSearchAdvertisementsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			url: z.string().nullish(),
			url_visible: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			ad_id: z.string().nullish(),
			keyword: z.string().nullish(),
			positions: z.number().nullish(),
			crawled_time: z.string().nullish(),
		}),
	),
);

export type PaidSearchAdvertisementsMonthlyOutput = z.infer<
	typeof PaidSearchAdvertisementsMonthlyOutputSchema
>;

export const PaidSearchAdvertisementsMonthlyTotalInputSchema = z.object(
	ScopedMonthlyFilterFields,
);

export type PaidSearchAdvertisementsMonthlyTotalInput = z.infer<
	typeof PaidSearchAdvertisementsMonthlyTotalInputSchema
>;

// 3-4. /paid-search/keywords/monthly (+ /total)
export const PaidSearchKeywordsMonthlyInputSchema = z
	.object(ScopedMonthlyListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchKeywordsMonthlyInput = z.infer<
	typeof PaidSearchKeywordsMonthlyInputSchema
>;

export const PaidSearchKeywordsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			position: z.number().nullish(),
			position_previous: z.number().nullish(),
			position_difference: z.number().nullish(),
			volume: z.number().nullish(),
			block: z.string().nullish(),
			cpc: MoneyValueSchema.nullish(),
			traffic: z.number().nullish(),
			traffic_percent: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
			traffic_cost_percent: z.number().nullish(),
		}),
	),
);

export type PaidSearchKeywordsMonthlyOutput = z.infer<
	typeof PaidSearchKeywordsMonthlyOutputSchema
>;

export const PaidSearchKeywordsMonthlyTotalInputSchema = z.object(
	ScopedMonthlyFilterFields,
);

export type PaidSearchKeywordsMonthlyTotalInput = z.infer<
	typeof PaidSearchKeywordsMonthlyTotalInputSchema
>;

// 5-6. /paid-search/keywords/changes/monthly (+ /total)
const PaidSearchKeywordsChangesTotalFields = {
	...ScopedMonthlyBaseFields,
	change_types: ChangeTypesListSchema.optional(),
	filter: NonEmptyStringSchema.optional(),
};

export const PaidSearchKeywordsChangesMonthlyInputSchema = z
	.object({
		...PaidSearchKeywordsChangesTotalFields,
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		order_by: NonEmptyStringSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchKeywordsChangesMonthlyInput = z.infer<
	typeof PaidSearchKeywordsChangesMonthlyInputSchema
>;

export const PaidSearchKeywordsChangesMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			change_type: z.string().nullish(),
			position: z.number().nullish(),
			position_difference: z.number().nullish(),
			position_previous: z.number().nullish(),
			block: z.string().nullish(),
			volume: z.number().nullish(),
			cpc: MoneyValueSchema.nullish(),
			traffic: z.number().nullish(),
			traffic_percent: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
			traffic_cost_percent: z.number().nullish(),
			traffic_difference: z.number().nullish(),
			traffic_difference_abs: z.number().nullish(),
			competition_density: z.number().nullish(),
			results: z.number().nullish(),
			keyword_difficulty: z.number().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
			url_visible: z.string().nullish(),
			ad_id: z.string().nullish(),
			crawled_time: z.string().nullish(),
			trends: z.array(z.number()).nullish(),
		}),
	),
);

export type PaidSearchKeywordsChangesMonthlyOutput = z.infer<
	typeof PaidSearchKeywordsChangesMonthlyOutputSchema
>;

export const PaidSearchKeywordsChangesMonthlyTotalInputSchema = z.object(
	PaidSearchKeywordsChangesTotalFields,
);

export type PaidSearchKeywordsChangesMonthlyTotalInput = z.infer<
	typeof PaidSearchKeywordsChangesMonthlyTotalInputSchema
>;

// 7-8. /paid-search/pages/monthly (+ /total)
export const PaidSearchPagesMonthlyInputSchema = z
	.object(ScopedMonthlyListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchPagesMonthlyInput = z.infer<
	typeof PaidSearchPagesMonthlyInputSchema
>;

export const PaidSearchPagesMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			url: z.string().nullish(),
			positions: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_percent: z.number().nullish(),
		}),
	),
);

export type PaidSearchPagesMonthlyOutput = z.infer<
	typeof PaidSearchPagesMonthlyOutputSchema
>;

export const PaidSearchPagesMonthlyTotalInputSchema = z.object(
	ScopedMonthlyFilterFields,
);

export type PaidSearchPagesMonthlyTotalInput = z.infer<
	typeof PaidSearchPagesMonthlyTotalInputSchema
>;

// 9-10. /paid-search/competitors/monthly (+ /total)
export const PaidSearchCompetitorsMonthlyInputSchema = z
	.object({
		...ScopedMonthlyBaseFields,
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		order_by: NonEmptyStringSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchCompetitorsMonthlyInput = z.infer<
	typeof PaidSearchCompetitorsMonthlyInputSchema
>;

export const PaidSearchCompetitorsMonthlyOutputSchema = semrushEnvelope(
	z.array(PaidCompetitorRowSchema),
);

export type PaidSearchCompetitorsMonthlyOutput = z.infer<
	typeof PaidSearchCompetitorsMonthlyOutputSchema
>;

export const PaidSearchCompetitorsMonthlyTotalInputSchema = z.object(
	ScopedMonthlyBaseFields,
);

export type PaidSearchCompetitorsMonthlyTotalInput = z.infer<
	typeof PaidSearchCompetitorsMonthlyTotalInputSchema
>;

// 11-12. /paid-search/subdomains/monthly (+ /total)
const PaidSubdomainsTotalFields = {
	domain: NonEmptyStringSchema,
	country: CountryCodeSchema,
	month: YearMonthSchema.optional(),
	device_type: DeviceTypeSchema,
};

export const PaidSearchSubdomainsMonthlyInputSchema = z
	.object({
		...PaidSubdomainsTotalFields,
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		order_by: NonEmptyStringSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchSubdomainsMonthlyInput = z.infer<
	typeof PaidSearchSubdomainsMonthlyInputSchema
>;

export const PaidSearchSubdomainsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			subdomain: z.string().nullish(),
			positions: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_percent: z.number().nullish(),
		}),
	),
);

export type PaidSearchSubdomainsMonthlyOutput = z.infer<
	typeof PaidSearchSubdomainsMonthlyOutputSchema
>;

export const PaidSearchSubdomainsMonthlyTotalInputSchema = z.object(
	PaidSubdomainsTotalFields,
);

export type PaidSearchSubdomainsMonthlyTotalInput = z.infer<
	typeof PaidSearchSubdomainsMonthlyTotalInputSchema
>;

// 13-14. /paid-search/coverage/12-month (+ /total)
const PaidCoverageTotalFields = {
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	filter: NonEmptyStringSchema.optional(),
};

export const PaidSearchCoverage12MonthInputSchema = z
	.object({
		...PaidCoverageTotalFields,
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchCoverage12MonthInput = z.infer<
	typeof PaidSearchCoverage12MonthInputSchema
>;

export const PaidSearchCoverage12MonthOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			coverage_12m: z.number().nullish(),
			volume: z.number().nullish(),
			cpc: MoneyValueSchema.nullish(),
			traffic: z.number().nullish(),
			url: z.string().nullish(),
			url_visible: z.string().nullish(),
			title: z.string().nullish(),
			best_positions: z
				.array(
					z.looseObject({
						month: z.string().nullish(),
						position: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
	),
);

export type PaidSearchCoverage12MonthOutput = z.infer<
	typeof PaidSearchCoverage12MonthOutputSchema
>;

export const PaidSearchCoverage12MonthTotalInputSchema = z.object(
	PaidCoverageTotalFields,
);

export type PaidSearchCoverage12MonthTotalInput = z.infer<
	typeof PaidSearchCoverage12MonthTotalInputSchema
>;

// 15. /paid-search/rankings/trend/monthly
export const PaidSearchRankingsTrendMonthlyInputSchema = z.object(
	ScopedTrendBaseFields,
);

export type PaidSearchRankingsTrendMonthlyInput = z.infer<
	typeof PaidSearchRankingsTrendMonthlyInputSchema
>;

export const PaidSearchRankingsTrendMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			month: z.string().nullish(),
			positions: z.number().nullish(),
			positions_1_3: z.number().nullish(),
			positions_4_10: z.number().nullish(),
			positions_11_inf: z.number().nullish(),
			positions_new: z.number().nullish(),
			positions_lost: z.number().nullish(),
			positions_improved: z.number().nullish(),
			positions_declined: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
		}),
	),
);

export type PaidSearchRankingsTrendMonthlyOutput = z.infer<
	typeof PaidSearchRankingsTrendMonthlyOutputSchema
>;

// 16-17. /keywords/advertisements/monthly (+ /total)
const KeywordPaidListFields = {
	...KeywordMonthlyBaseFields,
	fields: SemrushStringListSchema.optional(),
	limit: DomainAnalyticsLimitSchema.optional(),
	offset: DomainAnalyticsOffsetSchema.optional(),
};

export const PaidSearchKeywordAdvertisementsMonthlyInputSchema = z
	.object(KeywordPaidListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchKeywordAdvertisementsMonthlyInput = z.infer<
	typeof PaidSearchKeywordAdvertisementsMonthlyInputSchema
>;

export const PaidSearchKeywordAdvertisementsMonthlyOutputSchema =
	semrushEnvelope(
		z.array(
			z.looseObject({
				domain: z.string().nullish(),
				url: z.string().nullish(),
				url_visible: z.string().nullish(),
				block: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				crawled_time: z.string().nullish(),
				positions: z.number().nullish(),
			}),
		),
	);

export type PaidSearchKeywordAdvertisementsMonthlyOutput = z.infer<
	typeof PaidSearchKeywordAdvertisementsMonthlyOutputSchema
>;

export const PaidSearchKeywordAdvertisementsMonthlyTotalInputSchema = z.object(
	KeywordMonthlyBaseFields,
);

export type PaidSearchKeywordAdvertisementsMonthlyTotalInput = z.infer<
	typeof PaidSearchKeywordAdvertisementsMonthlyTotalInputSchema
>;

// 18-19. /keywords/advertisers/monthly (+ /total)
export const PaidSearchKeywordAdvertisersMonthlyInputSchema = z
	.object(KeywordPaidListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type PaidSearchKeywordAdvertisersMonthlyInput = z.infer<
	typeof PaidSearchKeywordAdvertisersMonthlyInputSchema
>;

export const PaidSearchKeywordAdvertisersMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			domain: z.string().nullish(),
			position: z.number().nullish(),
			positions: z.number().nullish(),
			traffic: z.number().nullish(),
			traffic_cost: MoneyValueSchema.nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
			url_visible: z.string().nullish(),
		}),
	),
);

export type PaidSearchKeywordAdvertisersMonthlyOutput = z.infer<
	typeof PaidSearchKeywordAdvertisersMonthlyOutputSchema
>;

export const PaidSearchKeywordAdvertisersMonthlyTotalInputSchema = z.object(
	KeywordMonthlyBaseFields,
);

export type PaidSearchKeywordAdvertisersMonthlyTotalInput = z.infer<
	typeof PaidSearchKeywordAdvertisersMonthlyTotalInputSchema
>;
