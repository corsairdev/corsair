import { createHash, timingSafeEqual } from 'node:crypto';
import type { PortableTextBlock } from '@portabletext/types';
import { z } from 'zod';

import type { blogPost } from '@/db/blog-schema';
import type { BlogBlock, ImageBlock } from '@/lib/blog-blocks';
import { blocksFromMarkdown } from '@/lib/blog-from-markdown';
import type { PortableBlock } from '@/lib/llms-full';
import { portableTextToMarkdown } from '@/lib/llms-full';

/** True when the request carries BLOG_PUBLISH_TOKEN. False when none is set. */
export function mayPublish(
	request: Request,
	token = process.env.BLOG_PUBLISH_TOKEN,
): boolean {
	if (!token) return false;
	const digest = (text: string) => createHash('sha256').update(text).digest();
	// Hashed first: timingSafeEqual needs both sides to be the same length.
	return timingSafeEqual(
		digest(request.headers.get('authorization') ?? ''),
		digest(`Bearer ${token}`),
	);
}

const IMAGE_TYPES: Record<string, string> = {
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/webp': 'webp',
	'image/gif': 'gif',
};

/** The name to store an image under, or null for a type the blog doesn't take. */
export function imageName(bytes: Buffer, contentType: string): string | null {
	const extension = IMAGE_TYPES[contentType];
	if (!extension) return null;
	const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 40);
	return `${hash}.${extension}`;
}

const imagePath = z
	.string()
	.regex(/^\/blog-images\/[\w.-]+$/, 'must be an uploaded /blog-images/ path');
const text = z.string().trim().min(1);

/** What a post is published from. The body is Markdown. */
export const postInput = z
	.object({
		slug: z
			.string()
			.max(96)
			.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase words joined by -'),
		title: text,
		description: text.max(300),
		author: text.default('Corsair Team'),
		status: z.enum(['draft', 'published']).default('published'),
		publishedAt: z.coerce.date().optional(),
		metaTitle: text.optional(),
		metaDescription: text.optional(),
		keywords: z.array(text).default([]),
		faqs: z.array(z.object({ question: text, answer: text })).default([]),
		coverImage: imagePath.optional(),
		coverAlt: text.optional(),
		shareImage: imagePath.optional(),
		// Not trimmed: a first line may be indented code.
		markdown: z.string().regex(/\S/, 'is empty'),
	})
	// A misspelled field in a post's front matter is an error, not ignored.
	.strict();

/**
 * The checked post, its body as blocks. Throws ZodError or BlogMarkdownError.
 * `input` is unknown because it is a request body: nothing about it holds until
 * postInput has parsed it.
 */
export function parsePostInput(input: unknown) {
	const { markdown, ...post } = postInput.parse(input);
	const body = blocksFromMarkdown(markdown);
	for (const block of body) {
		if (block._type === 'image') imagePath.parse((block as ImageBlock).src);
	}
	// Readers of a body type every block as text, and check for the other two.
	return { ...post, body: body as PortableTextBlock[] };
}

type Status = (typeof blogPost.$inferSelect)['status'];

/**
 * Why a post can't be saved over the one stored at its slug, or null when it
 * can. A live post is only changed on purpose, keeps its page and its address.
 */
export function refusal(
	action: 'publish' | 'update',
	slug: string,
	stored: { status: Status; title: string } | undefined,
	status: Status,
): string | null {
	if (action === 'update' && !stored) {
		return `There is no post "${slug}" to update. A post can't change its slug.`;
	}
	if (stored?.status !== 'published') return null;
	if (action === 'publish') {
		return `"${slug}" is live: "${stored.title}". Use another slug, or update that post.`;
	}
	return status === 'draft'
		? `"${slug}" is live. Saving it as a draft would take it down.`
		: null;
}

/** The names of every stored image a post points to. */
export function imageNamesOf(post: ReturnType<typeof parsePostInput>) {
	const inBody = (post.body as BlogBlock[]).map((block) =>
		block._type === 'image' ? (block as ImageBlock).src : undefined,
	);
	const paths = [post.coverImage, post.shareImage, ...inBody];
	return [
		...new Set(
			paths.flatMap((path) => path?.slice('/blog-images/'.length) ?? []),
		),
	];
}

/** A stored post in the form it is published from, empty fields left out. */
export function toPostInput(
	post: typeof blogPost.$inferSelect,
): z.input<typeof postInput> {
	const { body, updatedAt: _, publishedAt, ...fields } = post;
	const filled = Object.entries({
		...fields,
		publishedAt: publishedAt?.toISOString(),
	}).filter(
		([, value]) => value != null && !(Array.isArray(value) && !value.length),
	);
	return {
		...(Object.fromEntries(filled) as Omit<
			z.input<typeof postInput>,
			'markdown'
		>),
		markdown: portableTextToMarkdown(body as PortableBlock[], {
			forEditing: true,
		}),
	};
}
