import { z } from 'zod';
import {
	MoneyValueSchema,
	NonEmptyStringSchema,
	SemrushStringListSchema,
	SortDirectionSchema,
	semrushEnvelope,
} from './common';
import {
	DomainAnalyticsLimitSchema,
	DomainAnalyticsMaxDepthMessage,
	DomainAnalyticsOffsetSchema,
	DomainMonthlyBaseFields,
	DomainMonthlyListFields,
	KeywordMonthlyBaseFields,
	ScopedMonthlyFilterFields,
	ScopedMonthlyListFields,
	ScopedTrendBaseFields,
	withDomainAnalyticsDepth,
} from './domain-analytics-shared';
import { PaidCompetitorRowSchema } from './paid-search';

// 1-2. /shopping-advertisements/monthly (+ /total)
export const ShoppingAdsMonthlyInputSchema = z
	.object(ScopedMonthlyListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type ShoppingAdsMonthlyInput = z.infer<
	typeof ShoppingAdsMonthlyInputSchema
>;

export const ShoppingAdsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			url: z.string().nullish(),
			title: z.string().nullish(),
			positions: z.number().nullish(),
			price: MoneyValueSchema.nullish(),
			shop_name: z.string().nullish(),
		}),
	),
);

export type ShoppingAdsMonthlyOutput = z.infer<
	typeof ShoppingAdsMonthlyOutputSchema
>;

export const ShoppingAdsMonthlyTotalInputSchema = z.object(
	ScopedMonthlyFilterFields,
);

export type ShoppingAdsMonthlyTotalInput = z.infer<
	typeof ShoppingAdsMonthlyTotalInputSchema
>;

// 3-4. /shopping-advertisements/competitors/monthly (+ /total)
export const ShoppingAdsCompetitorsMonthlyInputSchema = z
	.object(DomainMonthlyListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type ShoppingAdsCompetitorsMonthlyInput = z.infer<
	typeof ShoppingAdsCompetitorsMonthlyInputSchema
>;

export const ShoppingAdsCompetitorsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		PaidCompetitorRowSchema.extend({ pla_positions: z.number().nullish() }),
	),
);

export type ShoppingAdsCompetitorsMonthlyOutput = z.infer<
	typeof ShoppingAdsCompetitorsMonthlyOutputSchema
>;

export const ShoppingAdsCompetitorsMonthlyTotalInputSchema = z.object(
	DomainMonthlyBaseFields,
);

export type ShoppingAdsCompetitorsMonthlyTotalInput = z.infer<
	typeof ShoppingAdsCompetitorsMonthlyTotalInputSchema
>;

// 5-6. /shopping-advertisements/keywords/monthly (+ /total)
export const ShoppingAdsKeywordsMonthlyInputSchema = z
	.object(ScopedMonthlyListFields)
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type ShoppingAdsKeywordsMonthlyInput = z.infer<
	typeof ShoppingAdsKeywordsMonthlyInputSchema
>;

export const ShoppingAdsKeywordsMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			keyword: z.string().nullish(),
			url: z.string().nullish(),
			position: z.number().nullish(),
			volume: z.number().nullish(),
			cpc: MoneyValueSchema.nullish(),
			keyword_difficulty: z.number().nullish(),
			competition_density: z.number().nullish(),
			shop_name: z.string().nullish(),
			title: z.string().nullish(),
			results: z.number().nullish(),
			price: MoneyValueSchema.nullish(),
			image: z.string().nullish(),
			trends: z.array(z.number()).nullish(),
			uniq_hash: z.string().nullish(),
		}),
	),
);

export type ShoppingAdsKeywordsMonthlyOutput = z.infer<
	typeof ShoppingAdsKeywordsMonthlyOutputSchema
>;

export const ShoppingAdsKeywordsMonthlyTotalInputSchema = z.object(
	ScopedMonthlyFilterFields,
);

export type ShoppingAdsKeywordsMonthlyTotalInput = z.infer<
	typeof ShoppingAdsKeywordsMonthlyTotalInputSchema
>;

// 7. /shopping-advertisements/overview/trend/monthly
export const ShoppingAdsOverviewTrendMonthlyInputSchema = z.object(
	ScopedTrendBaseFields,
);

export type ShoppingAdsOverviewTrendMonthlyInput = z.infer<
	typeof ShoppingAdsOverviewTrendMonthlyInputSchema
>;

export const ShoppingAdsOverviewTrendMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			month: z.string().nullish(),
			positions: z.number().nullish(),
			ads: z.number().nullish(),
		}),
	),
);

export type ShoppingAdsOverviewTrendMonthlyOutput = z.infer<
	typeof ShoppingAdsOverviewTrendMonthlyOutputSchema
>;

// 8-9. /keywords/shopping-advertisements/monthly (+ /total)
export const ShoppingAdsKeywordMonthlyInputSchema = z
	.object({
		...KeywordMonthlyBaseFields,
		fields: SemrushStringListSchema.optional(),
		limit: DomainAnalyticsLimitSchema.optional(),
		offset: DomainAnalyticsOffsetSchema.optional(),
		order_by: NonEmptyStringSchema.optional(),
		direction: SortDirectionSchema.optional(),
	})
	.refine(withDomainAnalyticsDepth, DomainAnalyticsMaxDepthMessage);

export type ShoppingAdsKeywordMonthlyInput = z.infer<
	typeof ShoppingAdsKeywordMonthlyInputSchema
>;

export const ShoppingAdsKeywordMonthlyOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			domain: z.string().nullish(),
			url: z.string().nullish(),
			price: MoneyValueSchema.nullish(),
			title: z.string().nullish(),
			shop_name: z.string().nullish(),
			image: z.string().nullish(),
			crawled_time: z.string().nullish(),
			positions: z.number().nullish(),
		}),
	),
);

export type ShoppingAdsKeywordMonthlyOutput = z.infer<
	typeof ShoppingAdsKeywordMonthlyOutputSchema
>;

export const ShoppingAdsKeywordMonthlyTotalInputSchema = z.object(
	KeywordMonthlyBaseFields,
);

export type ShoppingAdsKeywordMonthlyTotalInput = z.infer<
	typeof ShoppingAdsKeywordMonthlyTotalInputSchema
>;
