import { z } from 'zod';

export const RecordSchema = z.object({
	id: z.string().min(1),
});

export const RecordsResultSchema = z.object({
	records: z.array(RecordSchema),
});
export type RecordsResult = z.infer<typeof RecordsResultSchema>;

export const DocumentsCreateInput = z.object({
	business_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const TemplatesCreateInput = z.object({
	business_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const DocumentsDeleteInput = z.object({
	business_id: z.string().min(1),
	document_hash: z.string().min(1),
	cancel: z.string().min(1).optional(),
	trash: z.string().min(1).optional(),
});

export const BulkJobsStatusInput = z.object({
	bulk_id: z.string().min(1),
	business_id: z.string().min(1),
});

export const BulkJobsListInput = z.object({
	business_id: z.string().min(1),
	limit: z.number().int().nonnegative().optional(),
	offset: z.number().int().nonnegative().optional(),
});

export const DocumentsAuditInput = z.object({
	document_hash: z.string().min(1),
	business_id: z.string().min(1),
});

export const BusinessesListInput = z.object({});

export const DocumentsListInput = z.object({
	business_id: z.string().min(1),
	type: z.string().min(1).optional(),
});

export const TemplatesListInput = z.object({
	business_id: z.string().min(1),
});

export const DocumentsReassignInput = z.object({
	business_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const EndpointInputSchemas = {
	'documents.create': DocumentsCreateInput,
	'templates.create': TemplatesCreateInput,
	'documents.delete': DocumentsDeleteInput,
	'bulkJobs.status': BulkJobsStatusInput,
	'bulkJobs.list': BulkJobsListInput,
	'documents.audit': DocumentsAuditInput,
	'businesses.list': BusinessesListInput,
	'documents.list': DocumentsListInput,
	'templates.list': TemplatesListInput,
	'documents.reassign': DocumentsReassignInput,
} as const;

export const EndpointOutputSchemas = {
	'documents.create': RecordsResultSchema,
	'templates.create': RecordsResultSchema,
	'documents.delete': RecordsResultSchema,
	'bulkJobs.status': RecordsResultSchema,
	'bulkJobs.list': RecordsResultSchema,
	'documents.audit': RecordsResultSchema,
	'businesses.list': RecordsResultSchema,
	'documents.list': RecordsResultSchema,
	'templates.list': RecordsResultSchema,
	'documents.reassign': RecordsResultSchema,
} as const;
