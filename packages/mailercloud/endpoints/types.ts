import { z } from 'zod';

export const EmptyInput = z.object({});
export const CreateListInput = z.object({ name: z.string().min(1).max(100) });
export const CreatePropertyInput = z.object({
	name: z.string().min(3).max(30),
	type: z.string().min(1).max(32),
});
export const UpdatePropertyInput = z.object({
	property_id: z.string().min(1),
	name: z.string().min(3).max(30),
	description: z.string().min(3).max(500).optional(),
});
export const PropertyIdInput = z.object({ property_id: z.string().min(1) });
export const SearchInput = z.object({
	list_id: z.string().min(1),
	limit: z.number().int().min(10).max(100).optional(),
	page: z.number().int().min(1).optional(),
	search: z.string().min(1).max(100).optional(),
});
export const NamedOutput = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});
export const OkOutput = z.object({ ok: z.literal(true) });
export const ContactsOutput = z.object({
	contacts: z.array(
		z.object({
			id: z.string().optional(),
			email: z.string().optional(),
		}),
	),
});
export const PlanOutput = z.object({
	plan: z.string().optional(),
	remaining_contacts: z.number().optional(),
	total_contacts: z.number().optional(),
	used_contacts: z.number().optional(),
});

export const EndpointInputSchemas = {
	'lists.create': CreateListInput,
	'properties.create': CreatePropertyInput,
	'properties.update': UpdatePropertyInput,
	'properties.delete': PropertyIdInput,
	'contacts.search': SearchInput,
	'plan.get': EmptyInput,
};

export const EndpointOutputSchemas = {
	'lists.create': NamedOutput,
	'properties.create': NamedOutput,
	'properties.update': NamedOutput,
	'properties.delete': OkOutput,
	'contacts.search': ContactsOutput,
	'plan.get': PlanOutput,
};
