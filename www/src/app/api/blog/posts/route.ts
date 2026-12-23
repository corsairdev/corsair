import { eq, inArray, sql } from 'drizzle-orm';
import { ZodError, z } from 'zod';

import { db } from '@/db';
import { blogImage, blogPost } from '@/db/blog-schema';
import { BlogMarkdownError } from '@/lib/blog-from-markdown';
import {
	imageNamesOf,
	mayPublish,
	parsePostInput,
	refusal,
	toPostInput,
} from '@/lib/blog-publish';
import { refreshBlogPost } from '@/lib/blog-refresh';

/** A post as it was published, to edit: `pnpm blog:pull`. */
export async function GET(request: Request) {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}

	const slug = new URL(request.url).searchParams.get('slug') ?? '';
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

	const [current] = await db
		.select({ status: blogPost.status, title: blogPost.title })
		.from(blogPost)
		.where(eq(blogPost.slug, post.slug));
	const refused = refusal(action, post.slug, current, post.status);
	if (refused) {
		return Response.json({ message: refused }, { status: current ? 409 : 404 });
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
	const { slug, publishedAt, ...fields } = post;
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
		updatedAt: now,
	};
	const [saved] = await db
		.insert(blogPost)
		.values({ ...row, slug, publishedAt: publishedAt ?? firstPublished })
		.onConflictDoUpdate({
			target: blogPost.slug,
			set: {
				...row,
				// An edit keeps the first publish date unless the post names one.
				publishedAt:
					publishedAt ??
					sql`coalesce(${blogPost.publishedAt}, ${firstPublished})`,
			},
			// `current` again, in case another save came in between.
			setWhere:
				action === 'publish'
					? sql`${blogPost.status} = 'draft'`
					: sql`${blogPost.status} = 'draft' or excluded.status = 'published'`,
		})
		.returning({ slug: blogPost.slug, status: blogPost.status });

	if (!saved) {
		return Response.json(
			{ message: `"${slug}" was just published by someone else.` },
			{ status: 409 },
		);
	}

	if (saved.status === 'published') refreshBlogPost(saved.slug);
	return Response.json(saved);
}
