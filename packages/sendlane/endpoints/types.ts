import { z } from 'zod';

const named = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});

export const EmptyInput = z.object({});
export const CreateListInput = z.object({
	list_name: z.string().min(1).max(200),
	description: z.string().min(1).max(500).optional(),
});
export const ListIdInput = z.object({ list_id: z.string().min(1) });
export const CreateTagInput = z.object({ name: z.string().min(1).max(200) });
export const NamedOutput = named;
export const OkOutput = z.object({ ok: z.literal(true) });
export const ListsOutput = z.object({ lists: z.array(named) });
export const CampaignsOutput = z.object({ campaigns: z.array(named) });
export const FieldsOutput = z.object({ fields: z.array(named) });

export const EndpointInputSchemas = {
	'lists.list': EmptyInput,
	'lists.create': CreateListInput,
	'lists.delete': ListIdInput,
	'tags.create': CreateTagInput,
	'campaigns.list': EmptyInput,
	'fields.list': EmptyInput,
};

export const EndpointOutputSchemas = {
	'lists.list': ListsOutput,
	'lists.create': NamedOutput,
	'lists.delete': OkOutput,
	'tags.create': NamedOutput,
	'campaigns.list': CampaignsOutput,
	'fields.list': FieldsOutput,
};
