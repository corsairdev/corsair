// corsair.dev/blog/<slug>.md: one blog post as markdown, for agents and AI
// crawlers that read markdown more cheaply than the HTML page. The page links
// to it with <link rel="alternate" type="text/markdown">.

import type { LlmsFullPost } from '@/lib/llms-full';
import { postToMarkdown } from '@/lib/llms-full';

/** The markdown address of a post, next to its page. */
export function blogMarkdownPath(slug: string): string {
	return `/blog/${slug}.md`;
}

/**
 * The post as markdown: title, URL, dates, description and body, the same
 * text as its section of llms-full.txt. Only what the page shows: FAQs stored
 * on the post but not in its body aren't on the page, so they aren't here.
 */
export function blogPostMarkdown(post: LlmsFullPost): string {
	return `${postToMarkdown(post)}\n`;
}
