import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogArticle } from '@/components/blog/blog-article';
import { getSavedPost } from '@/lib/blog';
import { mayPreview } from '@/lib/blog-publish';

// A draft before it goes live. The link comes from /api/blog/preview.
export const metadata: Metadata = {
	title: 'Preview',
	robots: { index: false, follow: false },
	referrer: 'no-referrer',
};

export default async function BlogPreviewPage({
	params,
	searchParams,
}: {
	params: Promise<{ slug: string }>;
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	const { slug } = await params;
	if (!mayPreview(slug, await searchParams)) notFound();

	const post = await getSavedPost(slug);
	if (!post) notFound();

	return <BlogArticle post={post} />;
}
