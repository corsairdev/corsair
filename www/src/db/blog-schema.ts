import type { PortableTextBlock } from '@portabletext/types';
import { sql } from 'drizzle-orm';
import {
	bigint,
	check,
	customType,
	index,
	jsonb,
	pgTable,
	text,
	timestamp,
} from 'drizzle-orm/pg-core';

const bytea = customType<{ data: Buffer }>({ dataType: () => 'bytea' });

/**
 * One row per post. A trigger (drizzle/0005_blog_draft.sql) copies the old row to
 * `blog_post_version` on every change, and refuses to delete a published post
 * or change its slug.
 */
export const blogPost = pgTable(
	'blog_post',
	{
		slug: text('slug').primaryKey(),
		title: text('title').notNull(),
		description: text('description').notNull(),
		author: text('author').notNull().default('Corsair Team'),
		body: jsonb('body').$type<PortableTextBlock[]>().notNull(),
		status: text('status', { enum: ['draft', 'published'] })
			.notNull()
			.default('draft'),
		publishedAt: timestamp('published_at', { withTimezone: true }),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		metaTitle: text('meta_title'),
		metaDescription: text('meta_description'),
		keywords: jsonb('keywords').$type<string[]>().notNull().default([]),
		faqs: jsonb('faqs')
			.$type<{ question: string; answer: string }[]>()
			.notNull()
			.default([]),
		// Image columns hold a site path, /blog-images/<name>.
		coverImage: text('cover_image'),
		coverAlt: text('cover_alt'),
		shareImage: text('share_image'),
		// A change to a live post, saved and not published (lib/blog-draft.ts).
		draft: jsonb('draft').$type<Record<string, unknown>>(),
	},
	(table) => [
		check(
			'blog_post_status_check',
			sql`${table.status} IN ('draft', 'published')`,
		),
		check(
			'blog_post_published_at_check',
			sql`${table.status} = 'draft' OR ${table.publishedAt} IS NOT NULL`,
		),
	],
);

/** Served at /blog-images/<name>. A name holds a hash of its bytes and never changes. */
export const blogImage = pgTable('blog_image', {
	name: text('name').primaryKey(),
	contentType: text('content_type').notNull(),
	data: bytea('data').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true })
		.notNull()
		.defaultNow(),
});

/** Written by the trigger on `blog_post`: the row as it was before a change. */
export const blogPostVersion = pgTable(
	'blog_post_version',
	{
		id: bigint('id', { mode: 'number' })
			.primaryKey()
			.generatedAlwaysAsIdentity(),
		slug: text('slug').notNull(),
		// Any row shape a past schema had, so nothing can be assumed about it.
		post: jsonb('post').$type<unknown>().notNull(),
		savedAt: timestamp('saved_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('blog_post_version_slug_idx').on(table.slug, table.savedAt),
	],
);
