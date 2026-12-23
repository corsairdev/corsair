import { buildHomeMarkdown } from '@/components/landing/home-markdown';
import { getAllPostsWithBody } from '@/lib/blog';
import type { PortableBlock } from '@/lib/llms-full';
import { buildLlmsFull } from '@/lib/llms-full';

// Built at deploy time, and again when a post is published (blog-refresh.ts).
// The day is a fallback for an edit made straight in the database.
export const dynamic = 'force-static';
export const revalidate = 86_400;

/** The homepage and every blog post as one markdown file (linked from llms.txt). */
export async function GET() {
	const posts = await getAllPostsWithBody();
	const body = buildLlmsFull(
		buildHomeMarkdown(),
		posts.map((post) => ({ ...post, body: post.body as PortableBlock[] })),
	);
	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			// The file repeats the blog posts; search results should show the posts.
			'X-Robots-Tag': 'noindex',
		},
	});
}
