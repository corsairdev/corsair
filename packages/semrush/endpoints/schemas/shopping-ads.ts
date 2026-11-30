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
			url: z.string().optional(),
			title: z.string().optional(),
			positions: z.number().optional(),
			price: MoneyValueSchema.optional(),
			shop_name: z.string().optional(),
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
		PaidCompetitorRowSchema.extend({ pla_positions: z.number().optional() }),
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
			keyword: z.string().optional(),
			url: z.string().optional(),
			position: z.number().optional(),
			volume: z.number().optional(),
			cpc: MoneyValueSchema.optional(),
			keyword_difficulty: z.number().optional(),
			competition_density: z.number().optional(),
			shop_name: z.string().optional(),
			title: z.string().optional(),
			results: z.number().optional(),
			price: MoneyValueSchema.optional(),
			image: z.string().optional(),
			trends: z.array(z.number()).optional(),
			uniq_hash: z.string().optional(),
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
			month: z.string().optional(),
			positions: z.number().optional(),
			ads: z.number().optional(),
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
			domain: z.string().optional(),
			url: z.string().optional(),
			price: MoneyValueSchema.optional(),
			title: z.string().optional(),
			shop_name: z.string().optional(),
			image: z.string().optional(),
			crawled_time: z.string().optional(),
			positions: z.number().optional(),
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
