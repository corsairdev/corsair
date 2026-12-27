import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import { BlogArticle } from '@/components/blog/blog-article';
import { getAllSlugs, getPostBySlug as loadPostBySlug } from '@/lib/blog';
import { blogMarkdownPath } from '@/lib/blog-markdown';
import { postLastModified } from '@/lib/blog-seo';
import { clampMetaDescription } from '@/lib/page-seo';

type PageProps = {
	params: Promise<{ slug: string }>;
};

const DEFAULT_SHARE_IMAGE = '/og-image.png';
const getPostBySlug = cache(loadPostBySlug);

export async function generateStaticParams() {
	const slugs = await getAllSlugs();

	return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const post = await getPostBySlug(slug);

	if (!post) {
		return { title: 'Article not found' };
	}

	const title = post.metaTitle ?? post.title;
	const fullDescription = post.metaDescription ?? post.description;
	// Posts written before the 155-character limit carry longer text. Search
	// results cut it, so the meta description is shortened; shared links keep
	// the full text.
	const description = clampMetaDescription(fullDescription);
	const image = post.shareImage ?? DEFAULT_SHARE_IMAGE;

	return {
		title,
		description,
		alternates: {
			canonical: `/blog/${post.slug}`,
			types: { 'text/markdown': blogMarkdownPath(post.slug) },
		},
		openGraph: {
			title,
			description: fullDescription,
			type: 'article',
			url: `/blog/${post.slug}`,
			publishedTime: post.publishedAt,
			modifiedTime: postLastModified(post),
			authors: [post.author],
			images: [{ url: image, width: 1200, height: 630 }],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description: fullDescription,
			images: [image],
		},
	};
}

export default async function BlogArticlePage({ params }: PageProps) {
	const { slug } = await params;
	const post = await getPostBySlug(slug);

	if (!post) {
		notFound();
	}

	return <BlogArticle post={post} />;
}
