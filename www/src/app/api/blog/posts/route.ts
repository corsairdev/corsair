import { sql } from 'drizzle-orm';
import { ZodError, z } from 'zod';

import { db } from '@/db';
import { blogPost } from '@/db/blog-schema';
import { BlogMarkdownError } from '@/lib/blog-from-markdown';
import { mayPublish, parsePostInput } from '@/lib/blog-publish';
import { refreshBlogPost } from '@/lib/blog-refresh';

/**
 * Creates a post, or replaces the one at the same slug (the old one is kept in
 * blog_post_version). `pnpm blog:publish` calls this.
 */
export async function POST(request: Request) {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}

	let post: ReturnType<typeof parsePostInput>;
	try {
		post = parsePostInput(await request.json());
	} catch (error) {
		if (error instanceof ZodError) {
			return Response.json(
				{ message: z.prettifyError(error) },
				{ status: 400 },
			);
		}
		if (error instanceof BlogMarkdownError || error instanceof SyntaxError) {
			return Response.json({ message: error.message }, { status: 400 });
		}
		throw error;
	}

	const now = new Date();
	const { slug, publishedAt, ...fields } = post;
	const row = {
		...fields,
		// Left out of the input, these are cleared, not kept from the old post.
		metaTitle: fields.metaTitle ?? null,
		metaDescription: fields.metaDescription ?? null,
		coverImage: fields.coverImage ?? null,
		coverAlt: fields.coverAlt ?? null,
		shareImage: fields.shareImage ?? null,
		updatedAt: now,
	};
	const [saved] = await db
		.insert(blogPost)
		.values({ ...row, slug, publishedAt: publishedAt ?? now })
		.onConflictDoUpdate({
			target: blogPost.slug,
			set: {
				...row,
				// An edit keeps the first publish date unless the post names one.
				publishedAt:
					publishedAt ?? sql`coalesce(${blogPost.publishedAt}, ${now})`,
			},
		})
		.returning({ slug: blogPost.slug, status: blogPost.status });

	refreshBlogPost(saved.slug);
	return Response.json(saved);
}
