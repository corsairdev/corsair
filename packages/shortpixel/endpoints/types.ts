import { z } from 'zod';
import { ShortpixelDomainEntity } from '../schema/database';

export const SpResultSchema = z.object({
	records: z.array(ShortpixelDomainEntity),
	statusCode: z.string().optional(),
	byteLength: z.number().int().nonnegative().optional(),
});
export type SpResult = z.infer<typeof SpResultSchema>;

export const AccountStatusInputSchema = z.object({});
export const DomainsAddInputSchema = z.object({
	domain: z.string().min(1),
});
export const DomainsReadInputSchema = z.object({
	domain: z.string().min(1),
});
export const DomainsSetInputSchema = z.object({
	domain: z.string().min(1),
});
export const DomainsRevokeInputSchema = z.object({
	domain: z.string().min(1),
});
export const DomainsUsageInputSchema = z.object({
	domain: z.string().min(1),
});
export const DomainsPurgeInputSchema = z.object({
	domain: z.string().min(1),
});
export const ImagesOptimizeInputSchema = z.object({
	url: z.string().min(1),
});
export const ImagesStatusInputSchema = z.object({
	url: z.string().min(1),
});
export const ImagesCleanupInputSchema = z.object({
	url: z.string().min(1),
});
export const ImagesUploadInputSchema = z.object({
	url: z.string().min(1),
});
export const ImagesAdaptiveInputSchema = z.object({
	imageUrl: z.string().min(1),
	width: z.string().min(1).optional(),
});
export const EndpointInputSchemas = {
	'account.status': AccountStatusInputSchema,
	'domains.add': DomainsAddInputSchema,
	'domains.read': DomainsReadInputSchema,
	'domains.set': DomainsSetInputSchema,
	'domains.revoke': DomainsRevokeInputSchema,
	'domains.usage': DomainsUsageInputSchema,
	'domains.purge': DomainsPurgeInputSchema,
	'images.optimize': ImagesOptimizeInputSchema,
	'images.status': ImagesStatusInputSchema,
	'images.cleanup': ImagesCleanupInputSchema,
	'images.upload': ImagesUploadInputSchema,
	'images.adaptive': ImagesAdaptiveInputSchema,
} as const;
export const EndpointOutputSchemas = {
	'account.status': SpResultSchema,
	'domains.add': SpResultSchema,
	'domains.read': SpResultSchema,
	'domains.set': SpResultSchema,
	'domains.revoke': SpResultSchema,
	'domains.usage': SpResultSchema,
	'domains.purge': SpResultSchema,
	'images.optimize': SpResultSchema,
	'images.status': SpResultSchema,
	'images.cleanup': SpResultSchema,
	'images.upload': SpResultSchema,
	'images.adaptive': SpResultSchema,
} as const;
