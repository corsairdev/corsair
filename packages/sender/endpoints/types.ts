import { z } from 'zod';

export const RecordSchema = z.object({
	id: z.string().min(1),
});

export const RecordsResultSchema = z.object({
	records: z.array(RecordSchema),
});
export type RecordsResult = z.infer<typeof RecordsResultSchema>;

export const FieldsCreateInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const SubscribersUpsertInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const FieldsListInput = z.object({});

export const WorkflowsListInput = z.object({});

export const CampaignsGetInput = z.object({
	campaign_id: z.string().min(1),
});

export const GroupsGetInput = z.object({
	group_id: z.string().min(1),
});

export const SubscribersGetInput = z.object({
	subscriber_id: z.string().min(1),
});

export const SubscribersUpdateInput = z.object({
	subscriber_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const EndpointInputSchemas = {
	'fields.create': FieldsCreateInput,
	'subscribers.upsert': SubscribersUpsertInput,
	'fields.list': FieldsListInput,
	'workflows.list': WorkflowsListInput,
	'campaigns.get': CampaignsGetInput,
	'groups.get': GroupsGetInput,
	'subscribers.get': SubscribersGetInput,
	'subscribers.update': SubscribersUpdateInput,
} as const;

export const EndpointOutputSchemas = {
	'fields.create': RecordsResultSchema,
	'subscribers.upsert': RecordsResultSchema,
	'fields.list': RecordsResultSchema,
	'workflows.list': RecordsResultSchema,
	'campaigns.get': RecordsResultSchema,
	'groups.get': RecordsResultSchema,
	'subscribers.get': RecordsResultSchema,
	'subscribers.update': RecordsResultSchema,
} as const;
