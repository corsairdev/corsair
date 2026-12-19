import type { PortableTextBlock } from '@portabletext/types';
import type { BlogFaq } from '@/lib/blog-seo';
import { faqsFromJsonLd } from '@/lib/blog-seo';
import {
	allPostSlugsQuery,
	allPostsQuery,
	allPostsWithBodyQuery,
	postBySlugQuery,
	recentPostsQuery,
} from '@/lib/sanity/queries';
import { readBlog } from '@/lib/sanity/read';

export type BlogPostMeta = {
	slug: string;
	title: string;
	description: string;
	publishedAt: string;
	/** Sanity `_updatedAt`: when the published post last changed. */
	updatedAt?: string;
	author: string;
};

export type BlogImage = {
	asset?: { _ref?: string };
	alt?: string;
};

export type BlogPost = BlogPostMeta & {
	body: PortableTextBlock[];
	metaTitle?: string;
	metaDescription?: string;
	keywords: string[];
	coverImage?: BlogImage;
	socialShareImage?: BlogImage;
	faqs: BlogFaq[];
};

type SanityPostRecord = {
	slug: string | null;
	title: string | null;
	description: string | null;
	publishedAt: string | null;
	updatedAt?: string | null;
	author: string | null;
	body?: PortableTextBlock[];
};

type SanityPostDetailRecord = SanityPostRecord & {
	metaTitle?: string | null;
	metaDescription?: string | null;
	targetKeywords?: string[] | null;
	coverImage?: BlogImage | null;
	socialShareImage?: BlogImage | null;
	faqs?: Array<{
		_key?: string;
		question?: string | null;
		answer?: string | null;
	}> | null;
	jsonLd?: string | null;
};

function hasAsset(image: BlogImage | null | undefined): image is BlogImage {
	return Boolean(image?.asset?._ref);
}

function toFaqs(record: SanityPostDetailRecord): BlogFaq[] {
	const faqs = (record.faqs ?? []).flatMap((faq, index) => {
		const question = faq.question?.trim();
		const answer = faq.answer?.trim();
		return question && answer
			? [{ id: faq._key ?? `faq-${index}`, question, answer }]
			: [];
	});

	return faqs.length > 0 ? faqs : faqsFromJsonLd(record.jsonLd);
}

function toPostMeta(record: SanityPostRecord): BlogPostMeta | null {
	if (!record.slug || !record.title || !record.publishedAt) {
		return null;
	}

	return {
		slug: record.slug,
		title: record.title,
		description: record.description ?? '',
		publishedAt: record.publishedAt,
		updatedAt: record.updatedAt ?? undefined,
		author: record.author ?? 'Corsair Team',
	};
}

export async function getAllPosts(): Promise<BlogPostMeta[]> {
	const records = (await readBlog<SanityPostRecord[]>(allPostsQuery)) ?? [];

	return records
		.map(toPostMeta)
		.filter((post): post is BlogPostMeta => post !== null);
}

/**
 * Three recent posts other than `slug`, without their bodies. Never throws:
 * a post renders without "Keep reading" rather than failing.
 */
export async function getRelatedPosts(slug: string): Promise<BlogPostMeta[]> {
	try {
		const records =
			(await readBlog<SanityPostRecord[]>(recentPostsQuery)) ?? [];
		return records
			.filter((record) => record.slug !== slug)
			.slice(0, 3)
			.map(toPostMeta)
			.filter((post): post is BlogPostMeta => post !== null);
	} catch {
		return [];
	}
}

/** Every post with its body, newest first (for /llms-full.txt). */
export async function getAllPostsWithBody(): Promise<
	Array<BlogPostMeta & { body: PortableTextBlock[] }>
> {
	const records =
		(await readBlog<SanityPostRecord[]>(allPostsWithBodyQuery)) ?? [];

	return records.flatMap((record) => {
		const meta = toPostMeta(record);
		return meta && record.body ? [{ ...meta, body: record.body }] : [];
	});
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
	const record = await readBlog<SanityPostDetailRecord>(postBySlugQuery, {
		slug,
	});

	const meta = record ? toPostMeta(record) : null;

	if (!meta || !record?.body) {
		return null;
	}

	return {
		...meta,
		body: record.body,
		metaTitle: record.metaTitle?.trim() || undefined,
		metaDescription: record.metaDescription?.trim() || undefined,
		keywords: (record.targetKeywords ?? []).filter(Boolean),
		coverImage: hasAsset(record.coverImage) ? record.coverImage : undefined,
		socialShareImage: hasAsset(record.socialShareImage)
			? record.socialShareImage
			: undefined,
		faqs: toFaqs(record),
	};
}

export async function getAllSlugs(): Promise<string[]> {
	const records =
		(await readBlog<Array<{ slug: string | null }>>(allPostSlugsQuery)) ?? [];

	return records
		.map((record) => record.slug)
		.filter((slug): slug is string => Boolean(slug));
}

export function formatPostDate(date: string) {
	return new Intl.DateTimeFormat('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC',
	}).format(new Date(date));
}
