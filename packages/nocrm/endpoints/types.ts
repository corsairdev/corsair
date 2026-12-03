import { z } from 'zod';

export const RecordSchema = z.object({
	id: z.string().min(1),
});

export const RecordsResultSchema = z.object({
	records: z.array(RecordSchema),
});
export type RecordsResult = z.infer<typeof RecordsResultSchema>;

export const LeadsAddTagInput = z.object({
	account: z.string().min(1),
	lead_id: z.string().min(1),
	tag: z.string().min(1),
});

export const LeadsAppendInput = z.object({
	account: z.string().min(1),
	lead_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const LeadsAssignInput = z.object({
	account: z.string().min(1),
	lead_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const LeadsCancelInput = z.object({
	account: z.string().min(1),
	lead_id: z.string().min(1),
});

export const LeadsStandbyInput = z.object({
	account: z.string().min(1),
	lead_id: z.string().min(1),
	days: z.number().int().nonnegative().optional(),
	activity_id: z.string().min(1).optional(),
});

export const LeadsCreateInput = z.object({
	account: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const LeadsDeleteInput = z.object({
	account: z.string().min(1),
	lead_id: z.string().min(1),
});

export const LeadsDuplicateInput = z.object({
	account: z.string().min(1),
	lead_id: z.string().min(1),
});

export const TeamsListInput = z.object({
	account: z.string().min(1),
});

export const EndpointInputSchemas = {
	'leads.addTag': LeadsAddTagInput,
	'leads.append': LeadsAppendInput,
	'leads.assign': LeadsAssignInput,
	'leads.cancel': LeadsCancelInput,
	'leads.standby': LeadsStandbyInput,
	'leads.create': LeadsCreateInput,
	'leads.delete': LeadsDeleteInput,
	'leads.duplicate': LeadsDuplicateInput,
	'teams.list': TeamsListInput,
} as const;

export const EndpointOutputSchemas = {
	'leads.addTag': RecordsResultSchema,
	'leads.append': RecordsResultSchema,
	'leads.assign': RecordsResultSchema,
	'leads.cancel': RecordsResultSchema,
	'leads.standby': RecordsResultSchema,
	'leads.create': RecordsResultSchema,
	'leads.delete': RecordsResultSchema,
	'leads.duplicate': RecordsResultSchema,
	'teams.list': RecordsResultSchema,
} as const;
