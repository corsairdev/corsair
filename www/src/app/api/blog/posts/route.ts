import { desc, eq, inArray, sql } from 'drizzle-orm';
import { ZodError, z } from 'zod';

import { db } from '@/db';
import { blogImage, blogPost } from '@/db/blog-schema';
import { draftJson, draftOf } from '@/lib/blog-draft';
import { readPost, toFile } from '@/lib/blog-file';
import { BlogMarkdownError } from '@/lib/blog-from-markdown';
import {
	ImagesMissing,
	imageNamesOf,
	isSaved,
	mayPublish,
	previewPath,
	refusal,
	toPostInput,
	versionOf,
} from '@/lib/blog-publish';
import { refreshBlogPost } from '@/lib/blog-refresh';

/**
 * With `?slug=`, a post to edit, with its draft if it has one; `&as=file` gives
 * it as a Markdown file. Without a slug, every post: drafts, live posts with a
 * draft, then the rest, the newest first.
 */
export async function GET(request: Request) {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}

	const query = new URL(request.url).searchParams;
	const slug = query.get('slug');
	if (slug === null) {
		const { title, status, publishedAt, updatedAt } = blogPost;
		const hasDraft = sql<boolean>`${blogPost.draft} IS NOT NULL`;
		const posts = await db
			.select({
				slug: blogPost.slug,
				title,
				status,
				hasDraft,
				publishedAt,
				updatedAt,
			})
			.from(blogPost)
			// 'draft' sorts before 'published'.
			.orderBy(status, desc(hasDraft), desc(publishedAt), blogPost.slug);
		return Response.json({ posts });
	}

	const [post] = await db
		.select()
		.from(blogPost)
		.where(eq(blogPost.slug, slug));
	if (!post) {
		return Response.json({ message: `No post "${slug}"` }, { status: 404 });
	}
	if (query.get('as') === 'file') {
		return new Response(toFile(toPostInput(post)), {
			headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
		});
	}
	// `live` tells a draft of a live post from one that readers never saw.
	return Response.json({
		...toPostInput(post),
		...(post.draft && { live: true }),
	});
}

/** A new post, live or as a draft. */
export function POST(request: Request) {
	return save(request, 'publish');
}

/**
 * A change to a post; the old one is kept in blog_post_version. A live post
 * that is saved as a draft stays as it is, and the draft waits next to it.
 */
export function PUT(request: Request) {
	return save(request, 'update');
}

/** Throws away the draft of a live post: `?slug=&version=`. History keeps it. */
export async function DELETE(request: Request) {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}

	const query = new URL(request.url).searchParams;
	const slug = query.get('slug') ?? '';
	const refused = await db.transaction(async (tx) => {
		const [post] = await tx
			.select()
			.from(blogPost)
			.where(eq(blogPost.slug, slug))
			.for('update');
		if (!post?.draft) return `"${slug}" has no draft next to a live post.`;
		if (query.get('version') !== versionOf(post)) {
			return `The draft of "${slug}" changed after you got it.`;
		}
		await tx
			.update(blogPost)
			.set({ draft: null })
			.where(eq(blogPost.slug, slug));
		return null;
	});
	return refused
		? Response.json({ message: refused }, { status: 409 })
		: Response.json({ slug });
}

async function save(request: Request, action: 'publish' | 'update') {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}

	let post: ReturnType<typeof readPost>;
	try {
		post = readPost(await request.json());
	} catch (error) {
		if (error instanceof ZodError) {
			return Response.json(
				{ message: z.prettifyError(error) },
				{ status: 400 },
			);
		}
		if (error instanceof ImagesMissing) {
			const { message, images } = error;
			return Response.json({ message, images }, { status: 400 });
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
	const { slug, publishedAt, updatedAt, version, ...fields } = post;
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
			draft: null,
		};
		// `null` asks for a new date, on a text that didn't change too. When such a
		// save is sent twice, the second one names a version that is gone.
		const redates =
			updatedAt === null && current && version === versionOf(current);
		const shown = current && (draftOf(current) ?? current);
		if (shown && !redates && isSaved(next, shown, updatedAt)) {
			return { saved: current };
		}

		const refused = refusal(action, post, current);
		if (refused) return { refused, status: current ? 409 : 404 };

		const waits = current?.status === 'published' && next.status === 'draft';
		const [saved] = current
			? await tx
					.update(blogPost)
					.set(waits ? { draft: draftJson(next) } : next)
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
	const { status, updatedAt: date } = draftOf(saved) ?? saved;
	if (status === 'published') refreshBlogPost(saved.slug);
	return Response.json({
		slug: saved.slug,
		status,
		version: versionOf(saved),
		updatedAt: date.toISOString(),
		...(status === 'draft' && { preview: previewPath(saved.slug) }),
	});
}
