import { z } from 'zod';

const named = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});

// Sendlane pages its list routes (`limit` per page, `page` from 1) and returns
// `links.next` while more remain.
export const PageInput = z.object({
	page: z.number().int().min(1).optional(),
	limit: z.number().int().min(1).max(100).optional(),
});
const nextPage = z.number().int().optional();
export const CreateListInput = z.object({
	list_name: z.string().min(1).max(200),
	description: z.string().min(1).max(500).optional(),
});
export const ListIdInput = z.object({ list_id: z.string().min(1) });
export const CreateTagInput = z.object({ name: z.string().min(1).max(200) });
export const NamedOutput = named;
export const OkOutput = z.object({ ok: z.literal(true) });
export const ListsOutput = z.object({
	lists: z.array(named),
	next_page: nextPage,
});
export const CampaignsOutput = z.object({
	campaigns: z.array(named),
	next_page: nextPage,
});
export const FieldsOutput = z.object({
	fields: z.array(named),
	next_page: nextPage,
});

export const EndpointInputSchemas = {
	'lists.list': PageInput,
	'lists.create': CreateListInput,
	'lists.delete': ListIdInput,
	'tags.create': CreateTagInput,
	'campaigns.list': PageInput,
	'fields.list': PageInput,
};

export const EndpointOutputSchemas = {
	'lists.list': ListsOutput,
	'lists.create': NamedOutput,
	'lists.delete': OkOutput,
	'tags.create': NamedOutput,
	'campaigns.list': CampaignsOutput,
	'fields.list': FieldsOutput,
};
