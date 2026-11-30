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
		backlinks_count: z.number().optional(),
		domains_count: z.number().optional(),
		follows_count: z.number().optional(),
		forms_count: z.number().optional(),
		frames_count: z.number().optional(),
		images_count: z.number().optional(),
		ip_class_c_count: z.number().optional(),
		ips_count: z.number().optional(),
		lost_count: z.number().optional(),
		new_count: z.number().optional(),
		nofollows_count: z.number().optional(),
		score: z.number().optional(),
		sponsored_count: z.number().optional(),
		texts_count: z.number().optional(),
		ugc_count: z.number().optional(),
		urls_count: z.number().optional(),
	}),
);

export type BacklinksOverviewOutput = z.infer<
	typeof BacklinksOverviewOutputSchema
>;

// 2. /backlinks/v1/summary (& shared item shape for comparison)
export const BacklinksSummaryItemSchema = z.looseObject({
	backlinks_count: z.number().optional(),
	domains_count: z.number().optional(),
	follows_count: z.number().optional(),
	month_date: z.string().optional(),
	score: z.number().optional(),
	url: z.string().optional(),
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
			anchor: z.string().optional(),
			domain_score: z.number().optional(),
			external_links_count: z.number().optional(),
			first_seen_at: z.string().optional(),
			image_alt: z.string().optional(),
			image_url: z.string().optional(),
			internal_links_count: z.number().optional(),
			ip_address: z.string().optional(),
			is_form: z.boolean().optional(),
			is_frame: z.boolean().optional(),
			is_image: z.boolean().optional(),
			is_lost: z.boolean().optional(),
			is_new: z.boolean().optional(),
			is_nofollow: z.boolean().optional(),
			is_sitewide_main: z.boolean().optional(),
			is_sponsored: z.boolean().optional(),
			is_ugc: z.boolean().optional(),
			lang: z.string().optional(),
			last_seen_at: z.string().optional(),
			page_score: z.number().optional(),
			redirect_url: z.string().optional(),
			response_code: z.number().optional(),
			source_domain: z.string().optional(),
			source_size: z.number().optional(),
			source_title: z.string().optional(),
			source_url: z.string().optional(),
			target_title: z.string().optional(),
			target_url: z.string().optional(),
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
			backlinks_count: z.number().optional(),
			country: z.string().optional(),
			domain: z.string().optional(),
			domain_score: z.number().optional(),
			first_seen_at: z.string().optional(),
			ip_address: z.string().optional(),
			is_follow: z.boolean().optional(),
			is_lost: z.boolean().optional(),
			is_new: z.boolean().optional(),
			last_seen_at: z.string().optional(),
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
			backlinks_count: z.number().optional(),
			country: z.string().optional(),
			domains_count: z.number().optional(),
			first_seen_at: z.string().optional(),
			ip_address: z.string().optional(),
			last_seen_at: z.string().optional(),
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
			backlinks_count: z.number().optional(),
			domains_count: z.number().optional(),
			external_links_count: z.number().optional(),
			first_seen_at: z.string().optional(),
			internal_links_count: z.number().optional(),
			last_seen_at: z.string().optional(),
			response_code: z.number().optional(),
			source_title: z.string().optional(),
			source_url: z.string().optional(),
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
			anchor: z.string().optional(),
			backlinks_count: z.number().optional(),
			domains_count: z.number().optional(),
			first_seen_at: z.string().optional(),
			last_seen_at: z.string().optional(),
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
			domain_score: z.number(),
			domains_count: z.number(),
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
			domain: z.string().optional(),
			common_refdomains: z.number().optional(),
			similarity: z.number().optional(),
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
			backlinks_counts: z.array(z.number()),
			country: z.string(),
			domain: z.string(),
			domain_score: z.number(),
			ip_address: z.string(),
			matches_count: z.number(),
		}),
	),
);

export type BacklinksMatrixOutput = z.infer<typeof BacklinksMatrixOutputSchema>;
