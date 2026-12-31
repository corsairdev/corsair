import type { PortableTextBlock } from '@portabletext/types';
import { and, asc, desc, eq } from 'drizzle-orm';
import { unstable_cache } from 'next/cache';

import { db } from '@/db';
import { blogPost } from '@/db/blog-schema';
import { postImages } from '@/lib/blog-blocks';
import { draftOf } from '@/lib/blog-draft';
import type { BlogFaq } from '@/lib/blog-seo';

export type BlogPostMeta = {
	slug: string;
	title: string;
	description: string;
	publishedAt: string;
	/** When the post's content last changed. */
	updatedAt: string;
	author: string;
};

export type BlogPost = BlogPostMeta & {
	body: PortableTextBlock[];
	metaTitle?: string;
	metaDescription?: string;
	keywords: string[];
	/** A site path, /blog-images/<name>. The cover when there is no share image. */
	shareImage?: string;
	coverImage?: string;
	faqs: BlogFaq[];
};

export const BLOG_CACHE_TAG = 'blog';

// Publishing clears the tag. The day is a fallback for an edit made straight in
// the database.
const cached = { revalidate: 86_400, tags: [BLOG_CACHE_TAG] };

/**
 * Preview builds and local runs have no DATABASE_URL and get an empty blog.
 * Production never does: there, a missing database or a failed read has to
 * throw. Next then keeps the last good page, where "no post" would be a 404.
 */
function blogIsEmpty() {
	return !process.env.DATABASE_URL && process.env.VERCEL_ENV !== 'production';
}

const metaColumns = {
	slug: blogPost.slug,
	title: blogPost.title,
	description: blogPost.description,
	author: blogPost.author,
	publishedAt: blogPost.publishedAt,
	updatedAt: blogPost.updatedAt,
};

type MetaRow = Pick<typeof blogPost.$inferSelect, keyof typeof metaColumns>;

function toPostMeta(row: MetaRow): BlogPostMeta {
	return {
		slug: row.slug,
		title: row.title,
		description: row.description,
		author: row.author,
		// Null only on a draft (blog_post_published_at_check).
		publishedAt: (row.publishedAt ?? row.updatedAt).toISOString(),
		updatedAt: row.updatedAt.toISOString(),
	};
}

function toPost(row: typeof blogPost.$inferSelect): BlogPost {
	return {
		...toPostMeta(row),
		body: row.body,
		metaTitle: row.metaTitle ?? undefined,
		metaDescription: row.metaDescription ?? undefined,
		keywords: row.keywords,
		shareImage: row.shareImage ?? row.coverImage ?? undefined,
		coverImage: row.coverImage ?? undefined,
		faqs: row.faqs.map((faq, index) => ({ id: `faq-${index}`, ...faq })),
	};
}

/**
 * An empty table is a database that wasn't filled, not a site without a blog.
 * Throwing keeps the last good pages, and the last good deployment, live.
 */
function filled<Row>(rows: Row[]): Row[] {
	if (rows.length === 0) throw new Error('No published posts in blog_post');
	return rows;
}

const isPublished = eq(blogPost.status, 'published');
// The slug decides between posts published at the same moment.
const newestFirst = [desc(blogPost.publishedAt), asc(blogPost.slug)];

/** Every published post without its body, newest first. */
export async function getAllPosts(): Promise<
	Array<BlogPostMeta & { images: string[] }>
> {
	if (blogIsEmpty()) return [];

	return unstable_cache(
		async () => {
			const rows = await db
				.select({
					...metaColumns,
					shareImage: blogPost.shareImage,
					coverImage: blogPost.coverImage,
					body: blogPost.body,
				})
				.from(blogPost)
				.where(isPublished)
				.orderBy(...newestFirst);
			return filled(rows).map((row) => ({
				...toPostMeta(row),
				images: postImages(row),
			}));
		},
		['blog-posts-with-images'],
		cached,
	)();
}

/**
 * Three recent posts other than `slug`, without their bodies. Never throws:
 * a post renders without "Keep reading" rather than failing.
 */
export async function getRelatedPosts(slug: string): Promise<BlogPostMeta[]> {
	const posts = await getAllPosts().catch(() => []);
	return posts.filter((post) => post.slug !== slug).slice(0, 3);
}

/**
 * Every post with its body, newest first (for /llms-full.txt). Not cached: it
 * is over the 2 MB Next's data cache takes, and the one file made from it is.
 */
export async function getAllPostsWithBody(): Promise<
	Array<BlogPostMeta & { body: PortableTextBlock[] }>
> {
	if (blogIsEmpty()) return [];

	const rows = await db
		.select({ ...metaColumns, body: blogPost.body })
		.from(blogPost)
		.where(isPublished)
		.orderBy(...newestFirst);
	return filled(rows).map((row) => ({ ...toPostMeta(row), body: row.body }));
}

/** A published post, or null when there is none at this slug. */
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
	if (blogIsEmpty()) return null;

	return unstable_cache(
		async (): Promise<BlogPost | null> => {
			const [row] = await db
				.select()
				.from(blogPost)
				.where(and(eq(blogPost.slug, slug), isPublished));
			if (!row) {
				// "No such post" is only true of a table that has posts.
				filled(
					await db
						.select({ slug: blogPost.slug })
						.from(blogPost)
						.where(isPublished)
						.limit(1),
				);
				return null;
			}

			return toPost(row);
		},
		['blog-post', slug],
		cached,
	)();
}

/** A post as it was last saved, with what is only a draft. Only for its preview. */
export async function getSavedPost(slug: string): Promise<BlogPost | null> {
	const [row] = await db.select().from(blogPost).where(eq(blogPost.slug, slug));
	return row ? toPost(draftOf(row) ?? row) : null;
}

/** The posts to build ahead of time. */
export async function getAllSlugs(): Promise<string[]> {
	const posts = await getAllPosts();
	return posts.map((post) => post.slug);
}

export function formatPostDate(date: string) {
	return new Intl.DateTimeFormat('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(new Date(date));
}
