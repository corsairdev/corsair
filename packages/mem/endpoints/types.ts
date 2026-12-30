import { z } from 'zod';

const id = z.string().min(1);
const page = z.object({
	limit: z.number().int().positive().optional(),
	page: z.string().min(1).optional(),
	order_by: z.string().min(1).optional(),
});

export const EmptyInput = z.object({});
export const SuccessOutput = z.object({ success: z.literal(true) });

export const NoteListInput = page.extend({
	collection_id: id.optional(),
});
export const NoteRef = z.object({
	id: z.string().optional(),
	title: z.string().optional(),
});
export const NoteListOutput = z.object({
	notes: z.array(NoteRef),
	next_page: z.string().optional(),
	snapshot_id: z.string().optional(),
});
export const NoteOutput = NoteRef.extend({
	content: z.string().optional(),
});

export const NoteIdInput = z.object({ note_id: id });
export const CreateNoteInput = z.object({
	content: z.string().min(1),
	collection_ids: z.array(id).optional(),
});

export const SearchInput = z.object({
	query: z.string().min(1),
	limit: z.number().int().positive().optional(),
	offset: z.number().int().nonnegative().optional(),
	snapshot_id: id.optional(),
});

/** Mem's collection search takes only `query` and returns one bounded, unpaged result set. */
export const CollectionSearchInput = z.object({
	query: z.string().min(1),
});

export const CollectionListInput = page;
export const CollectionRef = z.object({
	id: z.string().optional(),
	title: z.string().optional(),
	description: z.string().optional(),
});
export const CollectionListOutput = z.object({
	collections: z.array(CollectionRef),
	next_page: z.string().optional(),
	snapshot_id: z.string().optional(),
});
export const CollectionIdInput = z.object({ collection_id: id });
export const CreateCollectionInput = z.object({
	title: z.string().min(1),
	description: z.string().optional(),
});

export const SaveInput = z.object({
	input: z.string().min(1),
	instructions: z.string().min(1).optional(),
});
export const SaveOutput = z.object({
	request_id: z.string().optional(),
});

export const EndpointInputSchemas = {
	'collections.create': CreateCollectionInput,
	'collections.delete': CollectionIdInput,
	'collections.get': CollectionIdInput,
	'collections.list': CollectionListInput,
	'collections.search': CollectionSearchInput,
	'notes.create': CreateNoteInput,
	'notes.delete': NoteIdInput,
	'notes.get': NoteIdInput,
	'notes.list': NoteListInput,
	'notes.search': SearchInput,
	'content.save': SaveInput,
};

export const EndpointOutputSchemas = {
	'collections.create': CollectionRef,
	'collections.delete': SuccessOutput,
	'collections.get': CollectionRef,
	'collections.list': CollectionListOutput,
	'collections.search': CollectionListOutput,
	'notes.create': NoteRef,
	'notes.delete': SuccessOutput,
	'notes.get': NoteOutput,
	'notes.list': NoteListOutput,
	'notes.search': NoteListOutput,
	'content.save': SaveOutput,
};
