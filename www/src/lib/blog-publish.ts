import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import type { PortableTextBlock } from '@portabletext/types';
import { z } from 'zod';

import type { blogPost } from '@/db/blog-schema';
import type { ImageBlock } from '@/lib/blog-blocks';
import { postImages } from '@/lib/blog-blocks';
import { draftOf } from '@/lib/blog-draft';
import {
	BlogMarkdownError,
	blocksFromMarkdown,
} from '@/lib/blog-from-markdown';
import { PREVIEW_PATH } from '@/lib/blog-preview-path';
import type { PortableBlock } from '@/lib/llms-full';
import { portableTextToMarkdown } from '@/lib/llms-full';

/** True when the request carries BLOG_PUBLISH_TOKEN. False when none is set. */
export function mayPublish(
	request: Request,
	token = process.env.BLOG_PUBLISH_TOKEN,
): boolean {
	if (!token) return false;
	return isSame(request.headers.get('authorization') ?? '', `Bearer ${token}`);
}

function isSame(given: string, secret: string): boolean {
	const digest = (text: string) => createHash('sha256').update(text).digest();
	// Hashed first: timingSafeEqual needs both sides to be the same length.
	return timingSafeEqual(digest(given), digest(secret));
}

const PREVIEW_MINUTES = 60;

function previewKey(slug: string, until: number, token: string): string {
	return createHmac('sha256', token).update(`${slug} ${until}`).digest('hex');
}

/**
 * The page that shows a post as it is saved, for an hour, to whoever has the
 * link. For a live post with a draft, that is the draft.
 */
export function previewPath(
	slug: string,
	token = process.env.BLOG_PUBLISH_TOKEN ?? '',
): string {
	const until = Date.now() + PREVIEW_MINUTES * 60_000;
	return `${PREVIEW_PATH}${slug}?until=${until}&key=${previewKey(slug, until, token)}`;
}

/**
 * True for a link from previewPath that is under an hour old. `until` and `key`
 * come from the address, where a field written twice is an array.
 */
export function mayPreview(
	slug: string,
	{ until, key }: Record<string, string | string[] | undefined>,
	token = process.env.BLOG_PUBLISH_TOKEN,
): boolean {
	if (!token || typeof key !== 'string') return false;
	if (!(Number(until) > Date.now())) return false;
	return isSame(key, previewKey(slug, Number(until), token));
}

const IMAGE_TYPES: Record<string, string> = {
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/webp': 'webp',
	'image/gif': 'gif',
};

/**
 * The name to store an image under, or null for a type the blog doesn't take.
 * It starts with the words of `fileName`, which image search reads.
 */
export function imageName(
	bytes: Buffer,
	contentType: string,
	fileName = '',
): string | null {
	const extension = IMAGE_TYPES[contentType];
	if (!extension) return null;
	const hash = createHash('sha256').update(bytes).digest('hex');
	const words = fileName
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean)
		.join('-')
		.slice(0, 80);
	return words
		? `${words}-${hash.slice(0, 12)}.${extension}`
		: `${hash.slice(0, 40)}.${extension}`;
}

const IMAGE_PATH = /^\/blog-images\/[\w.-]+$/;
const text = z.string().trim().min(1);

/** The pictures of a post that the site doesn't have yet, as the post names them. */
export class ImagesMissing extends Error {
	constructor(readonly images: string[]) {
		super(`Not uploaded: ${images.join(', ')}`);
	}
}

/** What a post is published from. The body is Markdown. */
export const postInput = z
	.object({
		// From a pulled post, for an update. A new post has none.
		version: text.optional(),
		slug: z
			.string()
			.max(96)
			.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase words joined by -'),
		title: text,
		description: text.max(300),
		author: text.default('Corsair Team'),
		status: z.enum(['draft', 'published']).default('published'),
		publishedAt: z.coerce.date().nullish(),
		// The "Updated" date readers and search engines see. A pulled post names
		// it, so it stays through a small fix. Without one it is the time of saving.
		updatedAt: z.coerce
			.date()
			.refine((date) => date.getTime() <= Date.now(), 'is in the future')
			.nullish(),
		metaTitle: text.optional(),
		metaDescription: text.optional(),
		keywords: z.array(text).default([]),
		faqs: z.array(z.object({ question: text, answer: text })).default([]),
		coverImage: text.optional(),
		coverAlt: text.optional(),
		shareImage: text.optional(),
		// Not trimmed: a first line may be indented code.
		markdown: z.string(),
	})
	// A misspelled field in a post's front matter is an error, not ignored.
	.strict();

/**
 * The checked post, its body as blocks. `images` says where a picture that the
 * post names by its file was stored. Throws ZodError, BlogMarkdownError or
 * ImagesMissing. `input` is unknown because it is a request body: nothing about
 * it holds until postInput has parsed it.
 */
export function parsePostInput(
	input: unknown,
	images: Record<string, string> = {},
) {
	const { markdown, ...post } = postInput.parse(input);
	const body = blocksFromMarkdown(markdown);
	if (body.length === 0) throw new BlogMarkdownError('The post has no text.');

	const missing = new Set<string>();
	const stored = (src: string) => {
		const path = Object.hasOwn(images, src) ? (images[src] ?? src) : src;
		if (!IMAGE_PATH.test(path)) missing.add(src);
		return path;
	};
	for (const field of ['shareImage', 'coverImage'] as const) {
		if (post[field]) post[field] = stored(post[field]);
	}
	for (const block of body) {
		if (block._type !== 'image') continue;
		const image = block as ImageBlock;
		image.src = stored(image.src);
	}
	if (missing.size > 0) throw new ImagesMissing([...missing]);

	// Readers of a body type every block as text, and check for the others.
	return { ...post, body: body as PortableTextBlock[] };
}

type Stored = typeof blogPost.$inferSelect;

/**
 * Which post, and which edit of it, a file or an open editor holds. Made from
 * the whole row as the database returns it, so any change to the post or to its
 * draft changes it.
 */
export function versionOf({ draft, ...post }: Stored): string {
	const hash = createHash('sha256')
		.update(JSON.stringify(draft ? [post, draft] : post))
		.digest('hex');
	return `${post.slug}@${hash.slice(0, 16)}`;
}

/**
 * Why a post can't be saved, or null when it can. A new post never replaces
 * one, and an edit only replaces the text it was made from.
 */
export function refusal(
	action: 'publish' | 'update',
	post: Pick<Stored, 'slug'> & { version?: string },
	stored: Stored | undefined,
): string | null {
	const { slug, version } = post;
	if (action === 'publish') {
		return stored
			? `"${slug}" already exists: "${stored.title}". Use another slug, or get that post and edit it.`
			: null;
	}

	const pulled = version?.split('@')[0];
	if (pulled && pulled !== slug) {
		return `This is an edit of "${pulled}", not of "${slug}". A post can't change its slug.`;
	}
	if (!stored) return `There is no post "${slug}" to update.`;
	if (!version) return `Get "${slug}" first, and edit that file.`;
	return version === versionOf(stored)
		? null
		: `"${slug}" changed after you got it. Get it again, and make your edit there.`;
}

/**
 * True when saving `next` would change nothing. A save whose answer got lost is
 * sent again, and has to end like the first one. `updatedAt` is the date the
 * post names, if it names one.
 */
export function isSaved(
	next: Stored,
	stored: Stored,
	updatedAt?: Date | null,
): boolean {
	return isDeepStrictEqual(
		{ ...next, updatedAt: updatedAt ?? stored.updatedAt },
		stored,
	);
}

/** The names of every stored image a post points to. */
export function imageNamesOf(post: ReturnType<typeof parsePostInput>) {
	return postImages(post).map((path) => path.slice('/blog-images/'.length));
}

/**
 * A stored post in the form it is published from, empty fields left out. For a
 * live post with a draft, the draft.
 */
export function toPostInput(post: Stored): z.input<typeof postInput> {
	const {
		body,
		publishedAt,
		updatedAt,
		draft: _,
		...fields
	} = draftOf(post) ?? post;
	const filled = Object.entries({
		...fields,
		publishedAt: publishedAt?.toISOString(),
		updatedAt: updatedAt.toISOString(),
	}).filter(
		([, value]) => value != null && !(Array.isArray(value) && !value.length),
	);
	return {
		version: versionOf(post),
		...(Object.fromEntries(filled) as Omit<
			z.input<typeof postInput>,
			'markdown'
		>),
		markdown: portableTextToMarkdown(body as PortableBlock[], {
			forEditing: true,
		}),
	};
}
