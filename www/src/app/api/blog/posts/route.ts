import { desc, eq, inArray } from 'drizzle-orm';
import { ZodError, z } from 'zod';

import { db } from '@/db';
import { blogImage, blogPost } from '@/db/blog-schema';
import { BlogMarkdownError } from '@/lib/blog-from-markdown';
import {
	imageNamesOf,
	isSaved,
	mayPublish,
	parsePostInput,
	refusal,
	toPostInput,
	versionOf,
} from '@/lib/blog-publish';
import { refreshBlogPost } from '@/lib/blog-refresh';

/**
 * With `?slug=`, a post as it was published, to edit: `pnpm blog:pull`.
 * Without it, every post, the newest first and drafts above them.
 */
export async function GET(request: Request) {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}

	const slug = new URL(request.url).searchParams.get('slug');
	if (slug === null) {
		const { title, status, publishedAt, updatedAt } = blogPost;
		const posts = await db
			.select({ slug: blogPost.slug, title, status, publishedAt, updatedAt })
			.from(blogPost)
			// A draft has no publish date, and Postgres puts those first.
			.orderBy(desc(publishedAt), blogPost.slug);
		return Response.json({ posts });
	}

	const [post] = await db
		.select()
		.from(blogPost)
		.where(eq(blogPost.slug, slug));
	return post
		? Response.json(toPostInput(post))
		: Response.json({ message: `No post "${slug}"` }, { status: 404 });
}

/** A new post. `pnpm blog:publish` calls this. */
export function POST(request: Request) {
	return save(request, 'publish');
}

/** A change to a post; the old one is kept in blog_post_version. `pnpm blog:update`. */
export function PUT(request: Request) {
	return save(request, 'update');
}

async function save(request: Request, action: 'publish' | 'update') {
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

	const names = imageNamesOf(post);
	const stored = await db
		.select({ name: blogImage.name })
		.from(blogImage)
		.where(inArray(blogImage.name, names));
	const missing = names.filter((name) => !stored.some((i) => i.name === name));
	if (missing.length > 0) {
		return Response.json(
			{ message: `Not uploaded: ${missing.join(', ')}` },
			{ status: 400 },
		);
	}

	const now = new Date();
	const { slug, publishedAt, updatedAt, version: _, ...fields } = post;
	// A draft has no publish date until the day it goes live.
	const firstPublished = fields.status === 'published' ? now : null;
	const row = {
		...fields,
		// Left out of the input, these are cleared, not kept from the old post.
		metaTitle: fields.metaTitle ?? null,
		metaDescription: fields.metaDescription ?? null,
		coverImage: fields.coverImage ?? null,
		coverAlt: fields.coverAlt ?? null,
		shareImage: fields.shareImage ?? null,
		updatedAt: updatedAt ?? now,
	};
	const result = await db.transaction(async (tx) => {
		// Locked, so the check still holds when the row is written.
		const [current] = await tx
			.select()
			.from(blogPost)
			.where(eq(blogPost.slug, slug))
			.for('update');
		const next = {
			...row,
			slug,
			// An edit keeps the first publish date unless the post names one.
			publishedAt: publishedAt ?? current?.publishedAt ?? firstPublished,
		};
		if (current && isSaved(next, current, updatedAt)) {
			return { saved: current };
		}

		const refused = refusal(action, post, current);
		if (refused) return { refused, status: current ? 409 : 404 };

		const [saved] = current
			? await tx
					.update(blogPost)
					.set(next)
					.where(eq(blogPost.slug, slug))
					.returning()
			: await tx
					.insert(blogPost)
					.values(next)
					.onConflictDoNothing()
					.returning();
		return saved
			? { saved }
			: {
					refused: `"${slug}" was just published by someone else.`,
					status: 409,
				};
	});

	if (!result.saved) {
		return Response.json(
			{ message: result.refused },
			{ status: result.status },
		);
	}

	const { saved } = result;
	if (saved.status === 'published') refreshBlogPost(saved.slug);
	return Response.json({
		slug: saved.slug,
		status: saved.status,
		version: versionOf(saved),
		updatedAt: saved.updatedAt.toISOString(),
	});
}
