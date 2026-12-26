import { getTableColumns } from 'drizzle-orm';

import { blogPost } from '@/db/blog-schema';

type Stored = typeof blogPost.$inferSelect;

/**
 * A post as the `draft` column of the live post keeps it: the JSON that
 * to_jsonb() makes of a row, so the trigger can keep it as a version. `live`
 * tells it from the draft of a post that readers never saw.
 */
export function draftJson(post: Stored): Record<string, unknown> {
	const columns = Object.entries(getTableColumns(blogPost))
		.filter(([field]) => field !== 'draft')
		.map(([field, { name }]) => [name, post[field as keyof Stored]]);
	return { ...Object.fromEntries(columns), live: true };
}

/**
 * A row of blog_post from the JSON in blog_post_version or `draft`. `kept` is
 * unknown because a version can hold any shape: a field it lacks is null.
 */
export function postFromVersion(kept: unknown): Stored {
	const row = kept as Record<string, unknown>;
	return Object.fromEntries(
		Object.entries(getTableColumns(blogPost)).map(([field, column]) => {
			const value = row[column.name] ?? null;
			const isDate = column.dataType === 'date' && typeof value === 'string';
			return [field, isDate ? new Date(value) : value];
		}),
	) as Stored;
}

/** The change that waits next to a live post, as a post. Null when there is none. */
export function draftOf(post: Stored): Stored | null {
	return post.draft && postFromVersion(post.draft);
}
