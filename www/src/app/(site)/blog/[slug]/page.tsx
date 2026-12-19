import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BlogProse } from '@/components/blog/blog-prose';
import { CodeLine } from '@/components/site/reading/code-line';
import {
	ReadingCrumbs,
	ReadingFrame,
	ReadingSection,
} from '@/components/site/reading/reading-frame';
import { TrackedLink } from '@/components/site/tracked-link';
import type { BlogPost } from '@/lib/blog';
import {
	formatPostDate,
	getAllSlugs,
	getPostBySlug,
	getRelatedPosts,
} from '@/lib/blog';
import { appOfPostSlug } from '@/lib/blog-app';
import { blogMarkdownPath } from '@/lib/blog-markdown';
import { blockText, blogOutline, readingMinutes } from '@/lib/blog-outline';
import {
	buildBlogPostJsonLd,
	faqsVisibleInBody,
	postLastModified,
	serializeJsonLd,
} from '@/lib/blog-seo';
import { clampMetaDescription } from '@/lib/page-seo';
import { urlForImage } from '@/lib/sanity/client';
import {
	CHATGPT_LISTING_URL,
	CLAIM_HREF,
	hubMcpConnectUrl,
	MCP_URL,
} from '@/lib/site-links';
import { getCatalogIntegrationsList } from '@/server/catalog-integration-cache';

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

	const outline = blogOutline(post.body);
	const minutes = readingMinutes(post.body);
	// Many descriptions repeat the post's first paragraph; show it once.
	const firstSentence = (text: string) => text.trim().split(/(?<=[.!?])\s/)[0];
	const showLede =
		post.description.trim() !== '' &&
		(!post.body[0] ||
			firstSentence(blockText(post.body[0])) !==
				firstSentence(post.description));
	const lastModified = postLastModified(post);
	const updated =
		formatPostDate(lastModified) !== formatPostDate(post.publishedAt)
			? lastModified
			: undefined;
	const [more, apps] = await Promise.all([
		getRelatedPosts(post.slug),
		getCatalogIntegrationsList().catch(() => []),
	]);
	const app = appOfPostSlug(post.slug, apps);

	return (
		<main>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
			/>
			<ReadingFrame
				toc={outline}
				head={
					<>
						<ReadingCrumbs>
							<Link href="/blog">Blog</Link>
						</ReadingCrumbs>
						<h1 className="reading-title">{post.title}</h1>
						{showLede ? (
							<p className="reading-lede">{post.description}</p>
						) : null}
						<p className="reading-facts">
							<span>{post.author}</span>
							<time dateTime={post.publishedAt}>
								{formatPostDate(post.publishedAt)}
							</time>
							{updated ? (
								<span>
									Updated{' '}
									<time dateTime={updated}>{formatPostDate(updated)}</time>
								</span>
							) : null}
							<span>{minutes} min read</span>
						</p>
						{/* Readers scroll about a third of a post (PostHog, Dec 2026), so the end-of-post card alone
						    was seen by almost nobody: 1,011 readers in two weeks, 8 reached Hub. */}
						<p className="reading-note mt-4">
							{app ? (
								<>
									<span>Want</span>{' '}
									<span translate="no">{app.displayName}</span>{' '}
									<span>
										in Claude, ChatGPT or Cursor without running a server?
										Corsair is one MCP address for 1,000+ apps.
									</span>{' '}
									<TrackedLink
										cta={{
											surface: 'blog_top',
											post: post.slug,
											plugin: app.id,
										}}
										href={hubMcpConnectUrl(app.id)}
										target="_blank"
										rel="noopener noreferrer"
									>
										<span>Connect</span>{' '}
										<span translate="no">{app.displayName}</span>{' '}
										<span>free →</span>
									</TrackedLink>
								</>
							) : (
								<>
									Corsair is one MCP address for 1,000+ apps in Claude, ChatGPT
									and Cursor: connect each app once, approve risky actions.{' '}
									<TrackedLink
										cta={{ surface: 'blog_top', post: post.slug }}
										href={CLAIM_HREF}
									>
										Try it free →
									</TrackedLink>
								</>
							)}
						</p>
					</>
				}
			>
				<article className="reading-prose">
					<BlogProse value={post.body} />
				</article>
				{/* The post's one action: the same address every app page gives. */}
				<aside className="reading-plane mt-14 max-w-[580px]">
					<p className="text-[17px] font-semibold text-[var(--read-ink)]">
						Try it with your own agent
					</p>
					<p className="reading-copy mt-1.5">
						Add this address to Claude, Cursor or Codex, then connect the apps
						you use. In ChatGPT, install{' '}
						<a
							href={CHATGPT_LISTING_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							Corsair from its plugin directory
						</a>{' '}
						instead.
					</p>
					<CodeLine code={MCP_URL} />
					<div className="mt-5">
						<TrackedLink
							cta={{
								surface: 'blog_end',
								post: post.slug,
								...(app ? { plugin: app.id } : {}),
							}}
							href={app ? hubMcpConnectUrl(app.id) : CLAIM_HREF}
							className="reading-button"
							data-variant="primary"
						>
							{app ? `Connect ${app.displayName}` : 'Get started'}
						</TrackedLink>
					</div>
				</aside>
				{more.length ? (
					<ReadingSection id="more" title="Keep reading">
						<ul className="reading-rows">
							{more.map((other) => (
								<li key={other.slug}>
									<Link
										href={`/blog/${other.slug}`}
										className="group block py-5 no-underline"
									>
										<span className="block text-[17px] font-semibold leading-snug text-[var(--read-ink)] group-hover:underline">
											{other.title}
										</span>
										<span className="mt-1.5 line-clamp-2 max-w-[62ch] text-[15px] leading-relaxed text-[var(--read-muted)]">
											{other.description}
										</span>
									</Link>
								</li>
							))}
						</ul>
						<p className="reading-copy mt-6">
							<Link href="/blog">All articles</Link>
						</p>
					</ReadingSection>
				) : null}
			</ReadingFrame>
		</main>
	);
}
