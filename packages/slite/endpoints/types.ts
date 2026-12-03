import { z } from 'zod';

export const RecordSchema = z.object({
	id: z.string().min(1),
});

export const RecordsResultSchema = z.object({
	records: z.array(RecordSchema),
});
export type RecordsResult = z.infer<typeof RecordsResultSchema>;

export const AskQuestionInput = z.object({
	question: z.string().min(1),
	parentNoteId: z.string().min(1).optional(),
});

export const NotesCreateInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const NotesDeleteInput = z.object({
	note_id: z.string().min(1),
});

export const NotesFlagOutdatedInput = z.object({
	note_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const NotesGetInput = z.object({
	note_id: z.string().min(1),
	format: z.string().min(1).optional(),
});

export const NotesChildrenInput = z.object({
	note_id: z.string().min(1),
});

export const AccountMeInput = z.object({});

export const NotesListInput = z.object({
	ownerId: z.string().min(1).optional(),
});

export const GroupsSearchInput = z.object({
	query: z.string().min(1),
});

export const NotesSearchInput = z.object({
	query: z.string().min(1).optional(),
});

export const UsersSearchInput = z.object({
	query: z.string().min(1),
});

export const NotesUpdateInput = z.object({
	note_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const NotesArchiveInput = z.object({
	note_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const NotesOwnerInput = z.object({
	note_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const NotesTileInput = z.object({
	note_id: z.string().min(1),
	tile_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const NotesVerifyInput = z.object({
	note_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const EndpointInputSchemas = {
	'ask.question': AskQuestionInput,
	'notes.create': NotesCreateInput,
	'notes.delete': NotesDeleteInput,
	'notes.flagOutdated': NotesFlagOutdatedInput,
	'notes.get': NotesGetInput,
	'notes.children': NotesChildrenInput,
	'account.me': AccountMeInput,
	'notes.list': NotesListInput,
	'groups.search': GroupsSearchInput,
	'notes.search': NotesSearchInput,
	'users.search': UsersSearchInput,
	'notes.update': NotesUpdateInput,
	'notes.archive': NotesArchiveInput,
	'notes.owner': NotesOwnerInput,
	'notes.tile': NotesTileInput,
	'notes.verify': NotesVerifyInput,
} as const;

export const EndpointOutputSchemas = {
	'ask.question': RecordsResultSchema,
	'notes.create': RecordsResultSchema,
	'notes.delete': RecordsResultSchema,
	'notes.flagOutdated': RecordsResultSchema,
	'notes.get': RecordsResultSchema,
	'notes.children': RecordsResultSchema,
	'account.me': RecordsResultSchema,
	'notes.list': RecordsResultSchema,
	'groups.search': RecordsResultSchema,
	'notes.search': RecordsResultSchema,
	'users.search': RecordsResultSchema,
	'notes.update': RecordsResultSchema,
	'notes.archive': RecordsResultSchema,
	'notes.owner': RecordsResultSchema,
	'notes.tile': RecordsResultSchema,
	'notes.verify': RecordsResultSchema,
} as const;
