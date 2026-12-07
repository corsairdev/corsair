import { z } from 'zod';
import {
	CountryCodeSchema,
	checkPaginationDepth,
	DeviceTypeSchema,
	NonEmptyStringSchema,
	SemrushStringListSchema,
	SortDirectionSchema,
	UrlScopeSchema,
	YearMonthSchema,
} from './common';

export const DomainAnalyticsLimitSchema = z.number().int().min(1).max(5000);
export const DomainAnalyticsOffsetSchema = z.number().int().min(0);

export const PositionTypeSchema = z.enum(['ORGANIC', 'SERP_FEATURE']);
export type PositionType = z.infer<typeof PositionTypeSchema>;

export const ChangeTypesListSchema = z
	.array(z.enum(['NEW', 'LOST', 'IMPROVED', 'DECLINED', 'UNCHANGED']))
	.min(1);

export const GapChannelSchema = z.enum(['ORGANIC', 'ADWORDS', 'PLA']);
export type GapChannel = z.infer<typeof GapChannelSchema>;

export const GapIntersectionTypeSchema = z.enum([
	'ALL',
	'COMMON',
	'MISSING',
	'STRONG',
	'UNIQUE',
	'WEAK',
]);
export type GapIntersectionType = z.infer<typeof GapIntersectionTypeSchema>;

export const ScopedMonthlyBaseFields = {
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	month: YearMonthSchema.optional(),
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
};

export const ScopedMonthlyFilterFields = {
	...ScopedMonthlyBaseFields,
	filter: NonEmptyStringSchema.optional(),
};

export const ScopedMonthlyListFields = {
	...ScopedMonthlyFilterFields,
	fields: SemrushStringListSchema.optional(),
	limit: DomainAnalyticsLimitSchema.optional(),
	offset: DomainAnalyticsOffsetSchema.optional(),
	order_by: NonEmptyStringSchema.optional(),
	direction: SortDirectionSchema.optional(),
};

export const DomainMonthlyBaseFields = {
	domain: NonEmptyStringSchema,
	month: YearMonthSchema.optional(),
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
};

export const DomainMonthlyListFields = {
	...DomainMonthlyBaseFields,
	fields: SemrushStringListSchema.optional(),
	limit: DomainAnalyticsLimitSchema.optional(),
	offset: DomainAnalyticsOffsetSchema.optional(),
	order_by: NonEmptyStringSchema.optional(),
	direction: SortDirectionSchema.optional(),
};

export const KeywordMonthlyBaseFields = {
	keyword: NonEmptyStringSchema,
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	month: YearMonthSchema.optional(),
};

export const ScopedTrendBaseFields = {
	url: NonEmptyStringSchema,
	scope: UrlScopeSchema,
	date_from: YearMonthSchema,
	date_to: YearMonthSchema,
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	filter: NonEmptyStringSchema.optional(),
	fields: SemrushStringListSchema.optional(),
};

export const GapBaseFields = {
	channel: GapChannelSchema,
	target_url: NonEmptyStringSchema,
	target_scope: UrlScopeSchema,
	competitor_url: NonEmptyStringSchema,
	competitor_scope: UrlScopeSchema,
	month: YearMonthSchema.optional(),
	country: CountryCodeSchema,
	device_type: DeviceTypeSchema,
	filter: NonEmptyStringSchema.optional(),
};

export const DomainAnalyticsMaxDepthMessage = {
	message: 'offset + limit must not exceed 500000',
};

export const withDomainAnalyticsDepth = checkPaginationDepth(500000);
