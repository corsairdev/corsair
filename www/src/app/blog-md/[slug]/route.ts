import { getAllSlugs, getPostBySlug } from '@/lib/blog';
import { blogPostMarkdown } from '@/lib/blog-markdown';
import type { PortableBlock } from '@/lib/llms-full';

// Served at /blog/<slug>.md through a rewrite in next.config.ts. Built at
// deploy time; the Sanity webhook revalidates the 'blog' tag on publish.
export const dynamic = 'force-static';
export const dynamicParams = true;

export async function generateStaticParams() {
	const slugs = await getAllSlugs();
	return slugs.map((slug) => ({ slug }));
}

/** One blog post as markdown. */
export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ slug: string }> },
) {
	const { slug } = await params;
	const post = await getPostBySlug(slug);
	if (!post) {
		return new Response('Not found\n', {
			status: 404,
			headers: { 'Content-Type': 'text/plain; charset=utf-8' },
		});
	}

	const body = blogPostMarkdown({
		...post,
		body: post.body as PortableBlock[],
	});

	return new Response(body, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			// Search results should show the page; this copy points at it.
			Link: `<https://corsair.dev/blog/${post.slug}>; rel="canonical"`,
		},
	});
}
