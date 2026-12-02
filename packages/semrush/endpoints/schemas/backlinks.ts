import { z } from 'zod';
import {
	NonEmptyStringSchema,
	ResponseFormatSchema,
	SemrushStringListSchema,
	SortDirectionSchema,
	semrushEnvelope,
	TargetCompareScopeSchema,
	UrlScopeSchema,
	YearMonthSchema,
} from './common';

const BacklinksLimitSchema = z.number().int().min(1);
const BacklinksOffsetSchema = z.number().int().min(0);

const BacklinksScopedQuerySchema = z.object({
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	fields: SemrushStringListSchema.optional(),
	order_by: NonEmptyStringSchema.optional(),
	direction: SortDirectionSchema.optional(),
	limit: BacklinksLimitSchema.optional(),
	offset: BacklinksOffsetSchema.optional(),
	filter: NonEmptyStringSchema.optional(),
	format: ResponseFormatSchema.optional(),
});

// 1. /backlinks/v1/overview
export const BacklinksOverviewInputSchema = z.object({
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	fields: SemrushStringListSchema.optional(),
	format: ResponseFormatSchema.optional(),
});

export type BacklinksOverviewInput = z.infer<
	typeof BacklinksOverviewInputSchema
>;

export const BacklinksOverviewOutputSchema = semrushEnvelope(
	z.looseObject({
		backlinks_count: z.number().nullish(),
		domains_count: z.number().nullish(),
		follows_count: z.number().nullish(),
		forms_count: z.number().nullish(),
		frames_count: z.number().nullish(),
		images_count: z.number().nullish(),
		ip_class_c_count: z.number().nullish(),
		ips_count: z.number().nullish(),
		lost_count: z.number().nullish(),
		new_count: z.number().nullish(),
		nofollows_count: z.number().nullish(),
		score: z.number().nullish(),
		sponsored_count: z.number().nullish(),
		texts_count: z.number().nullish(),
		ugc_count: z.number().nullish(),
		urls_count: z.number().nullish(),
	}),
);

export type BacklinksOverviewOutput = z.infer<
	typeof BacklinksOverviewOutputSchema
>;

// 2. /backlinks/v1/summary (& shared item shape for comparison)
export const BacklinksSummaryItemSchema = z.looseObject({
	backlinks_count: z.number().nullish(),
	domains_count: z.number().nullish(),
	follows_count: z.number().nullish(),
	month_date: z.string().nullish(),
	score: z.number().nullish(),
	url: z.string().nullish(),
});

export const BacklinksSummaryInputSchema = z.object({
	url: NonEmptyStringSchema,
	scope: TargetCompareScopeSchema,
	fields: SemrushStringListSchema.optional(),
	limit: BacklinksLimitSchema.optional(),
	date_from: YearMonthSchema.optional(),
	date_to: YearMonthSchema.optional(),
	format: ResponseFormatSchema.optional(),
});

export type BacklinksSummaryInput = z.infer<typeof BacklinksSummaryInputSchema>;

export const BacklinksSummaryOutputSchema = semrushEnvelope(
	z.array(BacklinksSummaryItemSchema),
);

export type BacklinksSummaryOutput = z.infer<
	typeof BacklinksSummaryOutputSchema
>;

// 3. /backlinks/v1/links
export const BacklinksLinksInputSchema = BacklinksScopedQuerySchema;
export type BacklinksLinksInput = z.infer<typeof BacklinksLinksInputSchema>;

export const BacklinksLinksOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			anchor: z.string().nullish(),
			domain_score: z.number().nullish(),
			external_links_count: z.number().nullish(),
			first_seen_at: z.string().nullish(),
			image_alt: z.string().nullish(),
			image_url: z.string().nullish(),
			internal_links_count: z.number().nullish(),
			ip_address: z.string().nullish(),
			is_form: z.boolean().nullish(),
			is_frame: z.boolean().nullish(),
			is_image: z.boolean().nullish(),
			is_lost: z.boolean().nullish(),
			is_new: z.boolean().nullish(),
			is_nofollow: z.boolean().nullish(),
			is_sitewide_main: z.boolean().nullish(),
			is_sponsored: z.boolean().nullish(),
			is_ugc: z.boolean().nullish(),
			lang: z.string().nullish(),
			last_seen_at: z.string().nullish(),
			page_score: z.number().nullish(),
			redirect_url: z.string().nullish(),
			response_code: z.number().nullish(),
			source_domain: z.string().nullish(),
			source_size: z.number().nullish(),
			source_title: z.string().nullish(),
			source_url: z.string().nullish(),
			target_title: z.string().nullish(),
			target_url: z.string().nullish(),
		}),
	),
);

export type BacklinksLinksOutput = z.infer<typeof BacklinksLinksOutputSchema>;

// 4. /backlinks/v1/ref-domains
export const BacklinksRefDomainsInputSchema = BacklinksScopedQuerySchema;
export type BacklinksRefDomainsInput = z.infer<
	typeof BacklinksRefDomainsInputSchema
>;

export const BacklinksRefDomainsOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			backlinks_count: z.number().nullish(),
			country: z.string().nullish(),
			domain: z.string().nullish(),
			domain_score: z.number().nullish(),
			first_seen_at: z.string().nullish(),
			ip_address: z.string().nullish(),
			is_follow: z.boolean().nullish(),
			is_lost: z.boolean().nullish(),
			is_new: z.boolean().nullish(),
			last_seen_at: z.string().nullish(),
		}),
	),
);

export type BacklinksRefDomainsOutput = z.infer<
	typeof BacklinksRefDomainsOutputSchema
>;

// 5. /backlinks/v1/ref-ips
export const BacklinksRefIpsInputSchema = BacklinksScopedQuerySchema;
export type BacklinksRefIpsInput = z.infer<typeof BacklinksRefIpsInputSchema>;

export const BacklinksRefIpsOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			backlinks_count: z.number().nullish(),
			country: z.string().nullish(),
			domains_count: z.number().nullish(),
			first_seen_at: z.string().nullish(),
			ip_address: z.string().nullish(),
			last_seen_at: z.string().nullish(),
		}),
	),
);

export type BacklinksRefIpsOutput = z.infer<typeof BacklinksRefIpsOutputSchema>;

// 6. /backlinks/v1/pages
export const BacklinksPagesInputSchema = BacklinksScopedQuerySchema;
export type BacklinksPagesInput = z.infer<typeof BacklinksPagesInputSchema>;

export const BacklinksPagesOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			backlinks_count: z.number().nullish(),
			domains_count: z.number().nullish(),
			external_links_count: z.number().nullish(),
			first_seen_at: z.string().nullish(),
			internal_links_count: z.number().nullish(),
			last_seen_at: z.string().nullish(),
			response_code: z.number().nullish(),
			source_title: z.string().nullish(),
			source_url: z.string().nullish(),
		}),
	),
);

export type BacklinksPagesOutput = z.infer<typeof BacklinksPagesOutputSchema>;

// 7. /backlinks/v1/anchors
export const BacklinksAnchorsInputSchema = BacklinksScopedQuerySchema;
export type BacklinksAnchorsInput = z.infer<typeof BacklinksAnchorsInputSchema>;

export const BacklinksAnchorsOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			anchor: z.string().nullish(),
			backlinks_count: z.number().nullish(),
			domains_count: z.number().nullish(),
			first_seen_at: z.string().nullish(),
			last_seen_at: z.string().nullish(),
		}),
	),
);

export type BacklinksAnchorsOutput = z.infer<
	typeof BacklinksAnchorsOutputSchema
>;

// 8. /backlinks/v1/score-profile
export const BacklinksScoreProfileInputSchema = z.object({
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	format: ResponseFormatSchema.optional(),
});

export type BacklinksScoreProfileInput = z.infer<
	typeof BacklinksScoreProfileInputSchema
>;

export const BacklinksScoreProfileOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			domain_score: z.number().nullish(),
			domains_count: z.number().nullish(),
		}),
	),
);

export type BacklinksScoreProfileOutput = z.infer<
	typeof BacklinksScoreProfileOutputSchema
>;

// 9. /backlinks/v1/competitors
export const BacklinksCompetitorsInputSchema = z.object({
	domain: NonEmptyStringSchema,
	fields: SemrushStringListSchema.optional(),
	order_by: NonEmptyStringSchema.optional(),
	direction: SortDirectionSchema.optional(),
	limit: BacklinksLimitSchema.optional(),
	offset: BacklinksOffsetSchema.optional(),
	format: ResponseFormatSchema.optional(),
});

export type BacklinksCompetitorsInput = z.infer<
	typeof BacklinksCompetitorsInputSchema
>;

export const BacklinksCompetitorsOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			domain: z.string().nullish(),
			common_refdomains: z.number().nullish(),
			similarity: z.number().nullish(),
		}),
	),
);

export type BacklinksCompetitorsOutput = z.infer<
	typeof BacklinksCompetitorsOutputSchema
>;

// 10. /backlinks/v1/comparison
export const BacklinksComparisonInputSchema = z.object({
	urls: z.array(NonEmptyStringSchema).min(1).max(10),
	scope: TargetCompareScopeSchema,
	fields: SemrushStringListSchema.optional(),
	format: ResponseFormatSchema.optional(),
});

export type BacklinksComparisonInput = z.infer<
	typeof BacklinksComparisonInputSchema
>;

export const BacklinksComparisonOutputSchema = semrushEnvelope(
	z.array(BacklinksSummaryItemSchema),
);

export type BacklinksComparisonOutput = z.infer<
	typeof BacklinksComparisonOutputSchema
>;

// 11. /backlinks/v1/matrix
export const BacklinksMatrixInputSchema = z.object({
	urls: z.array(NonEmptyStringSchema).min(1).max(6),
	scope: TargetCompareScopeSchema,
	order_by: NonEmptyStringSchema.optional(),
	direction: SortDirectionSchema.optional(),
	limit: BacklinksLimitSchema.optional(),
	offset: BacklinksOffsetSchema.optional(),
	filter: NonEmptyStringSchema.optional(),
});

export type BacklinksMatrixInput = z.infer<typeof BacklinksMatrixInputSchema>;

export const BacklinksMatrixOutputSchema = semrushEnvelope(
	z.array(
		z.looseObject({
			backlinks_counts: z.array(z.number()).nullish(),
			country: z.string().nullish(),
			domain: z.string().nullish(),
			domain_score: z.number().nullish(),
			ip_address: z.string().nullish(),
			matches_count: z.number().nullish(),
		}),
	),
);

export type BacklinksMatrixOutput = z.infer<typeof BacklinksMatrixOutputSchema>;
