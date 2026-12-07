import { z } from 'zod';

/**
 * Local copies of Granola records: note metadata, folders and spaces. Note
 * summaries, private notes, transcripts, attendees and owners (names and
 * email addresses) are never stored: unknown fields are dropped.
 */

const Text = z.string().nullish();

export const NoteEntity = z.object({
	id: z.string(),
	title: Text,
	created_at: Text,
	updated_at: Text,
	deleted_at: Text,
	web_url: Text,
});

export const FolderEntity = z.object({
	id: z.string(),
	name: Text,
	parent_folder_id: Text,
	space_id: Text,
});

export const SpaceEntity = z.object({
	id: z.string(),
	name: Text,
});

/** The entity schema of each local table, for the generic save step. */
export const GranolaEntities = {
	notes: NoteEntity,
	folders: FolderEntity,
	spaces: SpaceEntity,
} as const;

export type GranolaTable = keyof typeof GranolaEntities;
