import { z } from 'zod';

export const NonEmptyStringSchema = z.string().trim().min(1);

export const CountryCodeSchema = z
	.string()
	.trim()
	.regex(
		/^[A-Za-z]{2}$/,
		'country must be a two-letter ISO 3166-1 alpha-2 code (e.g. US)',
	);

export const YearMonthSchema = z
	.string()
	.trim()
	.regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Month must be in YYYY-MM format');

export const UrlScopeSchema = z.enum([
	'ROOT_DOMAIN',
	'SUBDOMAIN',
	'SUBFOLDER',
	'PAGE',
]);

export type UrlScope = z.infer<typeof UrlScopeSchema>;

export const TargetCompareScopeSchema = z.enum([
	'ROOT_DOMAIN',
	'SUBDOMAIN',
	'PAGE',
]);

export type TargetCompareScope = z.infer<typeof TargetCompareScopeSchema>;

export const DeviceTypeSchema = z.enum(['DESKTOP', 'MOBILE']);

export type DeviceType = z.infer<typeof DeviceTypeSchema>;

export const SortDirectionSchema = z.enum(['ASC', 'DESC']);

export type SortDirection = z.infer<typeof SortDirectionSchema>;

export const ResponseFormatSchema = z.enum(['json']);

export type ResponseFormat = z.infer<typeof ResponseFormatSchema>;

export const SemrushStringListSchema = z.array(NonEmptyStringSchema).min(1);

export const MoneyValueSchema = z.looseObject({
	value: z.number().nullish(),
	currency: z.string().nullish(),
});

export type MoneyValue = z.infer<typeof MoneyValueSchema>;

export const SemrushResponseMetaSchema = z.looseObject({
	request_id: z.string().nullish(),
	status_code: z.number().int().nullish(),
	success: z.boolean().nullish(),
});

export type SemrushResponseMeta = z.infer<typeof SemrushResponseMetaSchema>;

export function semrushEnvelope<TData extends z.ZodType>(dataSchema: TData) {
	return z.looseObject({
		meta: SemrushResponseMetaSchema,
		data: dataSchema,
	});
}

export const SemrushTotalOutputSchema = semrushEnvelope(
	z.looseObject({
		total: z.number().nullish(),
	}),
);

export type SemrushTotalOutput = z.infer<typeof SemrushTotalOutputSchema>;

export function checkPaginationDepth(maxDepth: number) {
	return (val: { limit?: number; offset?: number }) =>
		(val.offset ?? 0) + (val.limit ?? 100) <= maxDepth;
}

// Path identifiers: non-empty and never a dot segment, so an encoded value can't
// walk up the URL path.
export const SemrushPathSegmentSchema = z
	.string()
	.trim()
	.min(1)
	.refine((v) => v !== '.' && v !== '..', 'must not be "." or ".."');

export const SemrushIdSchema = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/, 'must be a positive integer'),
]);

// Routes that answer 204 No Content (or an empty body) return this.
export const SemrushEmptyOutputSchema = z.looseObject({
	success: z.boolean().nullish(),
});
