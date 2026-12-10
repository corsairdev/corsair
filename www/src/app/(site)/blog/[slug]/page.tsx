import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BlogProse } from '@/components/blog/blog-prose';
import type { BlogPost } from '@/lib/blog';
import { formatPostDate, getAllSlugs, getPostBySlug } from '@/lib/blog';
import { blogMarkdownPath } from '@/lib/blog-markdown';
import {
	buildBlogPostJsonLd,
	faqsVisibleInBody,
	serializeJsonLd,
} from '@/lib/blog-seo';
import { clampMetaDescription } from '@/lib/page-seo';
import { urlForImage } from '@/lib/sanity/client';

type PageProps = {
	params: Promise<{ slug: string }>;
};

const DEFAULT_SHARE_IMAGE = '/og-image.png';

function shareImageUrl(post: BlogPost) {
	const image = post.socialShareImage ?? post.coverImage;
	if (!image) return undefined;

	return urlForImage(image)
		.width(1200)
		.height(630)
		.fit('crop')
		.auto('format')
		.url();
}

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
	const image = shareImageUrl(post) ?? DEFAULT_SHARE_IMAGE;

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
			modifiedTime: post.updatedAt,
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

	const jsonLd = buildBlogPostJsonLd({
		slug: post.slug,
		title: post.title,
		description: post.metaDescription ?? post.description,
		author: post.author,
		publishedAt: post.publishedAt,
		updatedAt: post.updatedAt,
		keywords: post.keywords,
		faqs: faqsVisibleInBody(post.faqs, post.body),
		imageUrl: shareImageUrl(post),
	});

	return (
		<main className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
			/>
			<Link
				href="/blog"
				className="mb-8 inline-flex items-center gap-1.5 text-sm text-foreground/40 no-underline transition-colors hover:text-foreground"
			>
				← All articles
			</Link>

			<header className="mb-10 border-b border-border pb-8">
				<div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground/40">
					<time dateTime={post.publishedAt}>
						{formatPostDate(post.publishedAt)}
					</time>
					<span aria-hidden="true">·</span>
					<span>{post.author}</span>
				</div>
				<h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
					{post.title}
				</h1>
				<p className="mt-4 text-base leading-relaxed text-muted-foreground">
					{post.description}
				</p>
			</header>

			<BlogProse value={post.body} />
		</main>
	);
}
