import { z } from 'zod';

export const PassslotRecordSchema = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
});

export const PassslotResultSchema = z.object({
	records: z.array(PassslotRecordSchema),
});
export type PassslotResult = z.infer<typeof PassslotResultSchema>;

const templateIds = z.array(z.string().min(1)).min(1);

export const CreateScannerInputSchema = z
	.object({
		name: z.string().min(1),
		type: z.string().min(1),
		fullAccess: z.boolean(),
		allowedTemplates: templateIds.optional(),
	})
	.refine((value) => value.fullAccess || value.allowedTemplates !== undefined, {
		message: 'allowedTemplates is required when fullAccess is false',
	});

export const ScannerIdInputSchema = z.object({
	id: z.string().min(1),
});

export const UpdateScannerInputSchema = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
	fullAccess: z.boolean().optional(),
	allowedTemplates: templateIds.optional(),
});

export const EmptyInputSchema = z.object({});

export const PassesByPassTypeInputSchema = z.object({
	passTypeIdentifier: z.string().min(1).optional(),
});

export const EndpointInputSchemas = {
	'scanners.create': CreateScannerInputSchema,
	'scanners.delete': ScannerIdInputSchema,
	'passTypes.list': EmptyInputSchema,
	'passes.byPassType': PassesByPassTypeInputSchema,
	'scanners.get': ScannerIdInputSchema,
	'scanners.list': EmptyInputSchema,
	'templates.list': EmptyInputSchema,
	'scanners.update': UpdateScannerInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'scanners.create': PassslotResultSchema,
	'scanners.delete': PassslotResultSchema,
	'passTypes.list': PassslotResultSchema,
	'passes.byPassType': PassslotResultSchema,
	'scanners.get': PassslotResultSchema,
	'scanners.list': PassslotResultSchema,
	'templates.list': PassslotResultSchema,
	'scanners.update': PassslotResultSchema,
} as const;
