import { z } from 'zod';

export const EmptyInput = z.object({});
export const UserOutput = z.object({
	full_name: z.string().optional(),
	email: z.string().optional(),
});
export const NamedListOutput = z.object({
	items: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});
export const FoldersOutput = z.object({
	folders: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
			parent_id: z.string().nullable().optional(),
		}),
	),
});

export const EndpointInputSchemas = {
	'account.get': EmptyInput,
	'extractors.list': EmptyInput,
	'folders.list': EmptyInput,
};

export const EndpointOutputSchemas = {
	'account.get': UserOutput,
	'extractors.list': NamedListOutput,
	'folders.list': FoldersOutput,
};
