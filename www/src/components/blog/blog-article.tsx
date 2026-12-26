import { BlogProse } from '@/components/blog/blog-prose';
import { articleAction } from '@/components/site/blog/article-actions';
import type { article } from '@/components/site/blog/journal';
import { optionalPosts } from '@/components/site/blog/journal';
import catalog from '@/components/site/catalog/catalog.json';
import { StoryArt } from '@/components/site/drawing/prints/illustration';
import { Edition } from '@/components/site/shell/edition';
import { origin } from '@/components/site/shell/metadata';
import { TrackedLink } from '@/components/site/tracked-link';
import { formatPostDate } from '@/lib/blog';
import { appOfPostSlug } from '@/lib/blog-app';
import { postImages } from '@/lib/blog-blocks';
import { blogOutline, readingMinutes } from '@/lib/blog-outline';
import { postLastModified } from '@/lib/blog-seo';
import { CLAIM_HREF, hubMcpConnectUrl } from '@/lib/site-links';

const apps = catalog.apps.map(({ id, name }) => ({ id, displayName: name }));

type Post = NonNullable<Awaited<ReturnType<typeof article>>>;

/** A post's whole page, live or as a preview. */
export async function BlogArticle({ post }: { post: Post }) {
	const [heading, exercise, action, href] = articleAction(post.slug);
	const outline = 'body' in post ? blogOutline(post.body) : [];
	const terms = (slug: string) =>
		new Set(
			slug
				.split('-')
				.filter(
					(word) =>
						word.length > 2 &&
						![
							'the',
							'for',
							'and',
							'how',
							'with',
							'from',
							'your',
							'use',
							'best',
							'corsair',
						].includes(word),
				),
		);
	const topics = terms(post.slug);
	const app = appOfPostSlug(post.slug, apps);
	const score = (slug: string) =>
		Array.from(terms(slug)).reduce(
			(sum, word) => sum + (topics.has(word) ? (word === 'mcp' ? 1 : 3) : 0),
			0,
		);
	const posts = (await optionalPosts())
		.filter((p) => p.slug !== post.slug && score(p.slug) > 0)
		.sort((a, b) => score(b.slug) - score(a.slug))
		.slice(0, 3);
	return (
		<Edition
			title={post.title}
			lead={post.description}
			kind="BlogPosting"
			art={<StoryArt slug={post.slug} small={false} />}
			actions={
				// Most readers stop long before the end of a post.
				<TrackedLink
					cta={{
						surface: 'blog_top',
						post: post.slug,
						...(app ? { plugin: app.id } : {}),
					}}
					href={app ? hubMcpConnectUrl(app.id) : CLAIM_HREF}
					className="as-start"
				>
					Connect {app ? app.displayName : 'your apps'} free
				</TrackedLink>
			}
			extra={{
				headline: post.title,
				datePublished: post.publishedAt,
				...('body' in post && {
					dateModified: postLastModified(post),
					image: postImages(post).map((src) => new URL(src, origin).href),
				}),
				author: { '@type': 'Person', name: post.author },
			}}
			trail={[
				['Blog', '/blog'],
				[post.title, '/blog/' + post.slug],
			]}
		>
			<article className="ae-article as-width as-rule pt-8 [&_h2]:scroll-mt-24">
				<span className="ae-note">
					{post.author} · {formatPostDate(post.publishedAt)}
					{'body' in post
						? ` · ${readingMinutes(post.body)} min read`
						: ' · Excerpt'}
				</span>
				{outline.length > 1 && (
					<details
						id="article-outline"
						className="mt-6 border-y border-border py-4"
					>
						<summary className="cursor-pointer font-semibold">
							In this article
						</summary>
						<nav aria-label="Article sections" className="mt-3 grid">
							{outline.map(({ id, label }) => (
								<a
									key={id}
									href={'#' + id}
									className="py-2 underline-offset-4 hover:underline"
								>
									{label}
								</a>
							))}
						</nav>
					</details>
				)}
				{'body' in post ? (
					<BlogProse value={post.body} />
				) : (
					<>
						{post.excerpt.map((p) => (
							<p key={p}>{p}</p>
						))}
						<a
							className="as-link"
							href={'https://corsair.dev/blog/' + post.slug}
						>
							Read the full article
						</a>
					</>
				)}
				{outline.length > 1 && (
					<a className="as-link" href="#article-outline">
						Back to article outline
					</a>
				)}
				<aside
					className="my-8 border-y border-border py-6"
					aria-label="Next step"
				>
					<strong>{heading}</strong>
					<p>{exercise}</p>
					<a className="as-link" href={href}>
						{action}
					</a>
				</aside>
				{posts.length > 0 && (
					<>
						<h2 id="more">Keep reading.</h2>
						<div className="ae-rows">
							{posts.map((p) => (
								<a key={p.slug} href={'/blog/' + p.slug}>
									{p.title}
								</a>
							))}
						</div>
					</>
				)}
				<a className="as-link mt-8 inline-block" href={'/blog'}>
					All articles
				</a>
			</article>
		</Edition>
	);
}
