import { notFound } from 'next/navigation';
import { BlogArticle } from '@/components/blog/blog-article';
import { article } from '@/components/site/blog/journal';
import { meta } from '@/components/site/shell/edition';
import { origin } from '@/components/site/shell/metadata';
import { blogMarkdownPath } from '@/lib/blog-markdown';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
	const post = await article((await params).slug);
	if (!post) notFound();
	const path = '/blog/' + post.slug;
	const base = meta(
		path,
		('metaTitle' in post && post.metaTitle) || post.title,
		('metaDescription' in post && post.metaDescription) || post.description,
	);
	// A post's own picture wins over the drawn share card.
	const picture = 'shareImage' in post && post.shareImage;
	const images = picture ? [new URL(picture, origin).href] : undefined;
	return {
		...base,
		...(images && {
			openGraph: { ...base.openGraph, images },
			twitter: { ...base.twitter, images },
		}),
		alternates: {
			canonical: path,
			types: { 'text/markdown': blogMarkdownPath(post.slug) },
		},
	};
}
export default async function Page({ params }: Props) {
	const post = await article((await params).slug);
	if (!post) notFound();
	return <BlogArticle post={post} />;
}
