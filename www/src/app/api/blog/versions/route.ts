import { and, desc, eq, sql } from 'drizzle-orm';

import { db } from '@/db';
import { blogPostVersion } from '@/db/blog-schema';
import { postFromVersion } from '@/lib/blog-draft';
import { mayPublish, toPostInput } from '@/lib/blog-publish';

/**
 * The texts a post had before, newest first. Each comes as it was published,
 * with the moment another one took its place. `live` marks one that was only a
 * draft of the live post.
 */
export async function GET(request: Request) {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}

	const slug = new URL(request.url).searchParams.get('slug') ?? '';
	const { id, post, savedAt } = blogPostVersion;
	const last50 = (wasDraft: boolean) =>
		db
			.select({ id, post, replacedAt: savedAt })
			.from(blogPostVersion)
			.where(
				and(
					eq(blogPostVersion.slug, slug),
					// The posts that came from Sanity also keep their Sanity record, which
					// is not a row of blog_post.
					sql`${post} ? 'updated_at'`,
					sql`(${post} ? 'live') = ${wasDraft}`,
				),
			)
			.orderBy(desc(id))
			.limit(50);
	// On their own, so many drafts don't push out what readers saw.
	const kept = (await Promise.all([last50(false), last50(true)]))
		.flat()
		.sort((a, b) => b.id - a.id);

	return Response.json({
		versions: kept.map((version) => ({
			...version,
			post: {
				...toPostInput(postFromVersion(version.post)),
				...((version.post as { live?: true }).live && { live: true }),
			},
		})),
	});
}
