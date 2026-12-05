import { z } from 'zod';

/**
 * Local copies of Slite records: note metadata and tags. Note content is
 * never stored (unknown fields such as `content` are dropped), and neither
 * are users (their email addresses).
 */

const Text = z.string().nullish();

export const NoteEntity = z.object({
	id: z.string(),
	title: Text,
	parentNoteId: Text,
	url: Text,
	reviewState: Text,
	archivedAt: Text,
	updatedAt: Text,
	lastEditedAt: Text,
	owner: z.object({ userId: Text, groupId: Text }).nullish(),
});

export const TagEntity = z.object({
	id: z.string(),
	name: Text,
	color: Text,
	description: Text,
	isAutomatic: z.boolean().nullish(),
});

/** The entity schema of each local table, for the generic save step. */
export const SliteEntities = {
	notes: NoteEntity,
	tags: TagEntity,
} as const;

export type SliteTable = keyof typeof SliteEntities;
