import { BlogProse } from '@/components/blog/blog-prose';
import { articleAction } from '@/components/site/blog/article-actions';
import { Contents } from '@/components/site/blog/contents';
import type { article } from '@/components/site/blog/journal';
import { optionalPosts } from '@/components/site/blog/journal';
import catalog from '@/components/site/catalog/catalog.json';
import { AppMark } from '@/components/site/kit/app-mark';
import { Cards } from '@/components/site/kit/kit';
import { Edition } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { TrackedLink } from '@/components/site/tracked-link';
import { formatPostDate } from '@/lib/blog';
import { appOfPostSlug } from '@/lib/blog-app';
import { postImages } from '@/lib/blog-blocks';
import { blogOutline, readingMinutes } from '@/lib/blog-outline';
import {
	buildBlogPostJsonLd,
	faqsVisibleInBody,
	postLastModified,
} from '@/lib/blog-seo';
import { CLAIM_HREF, hubMcpConnectUrl } from '@/lib/site-links';
import './article.css';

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
							'alternatives',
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
	// The closest in subject first, then the newest.
	const posts = (await optionalPosts())
		.filter((p) => p.slug !== post.slug)
		.sort((a, b) => score(b.slug) - score(a.slug))
		.slice(0, 3);
	const words = 'body' in post ? readingMinutes(post.body) : 0;
	const updated =
		'body' in post && postLastModified(post).slice(0, 10) > post.publishedAt
			? postLastModified(post)
			: '';
	return (
		<Edition
			title={post.title}
			lead={post.description}
			kind="BlogPosting"
			extra={{ headline: post.title, datePublished: post.publishedAt }}
			data={
				'body' in post
					? buildBlogPostJsonLd({
							...post,
							description: post.metaDescription ?? post.description,
							faqs: faqsVisibleInBody(post.faqs, post.body),
							images: postImages(post),
						})
					: undefined
			}
			trail={[
				['Blog', '/blog'],
				[post.title, '/blog/' + post.slug],
			]}
			views={() => (
				<div className="as-width ar">
					<div className="ar-head">
						<h1>{post.title}</h1>
						<p>{post.description}</p>
						<p className="ar-facts">
							<span>{post.author}</span>
							{/* One date: next to an update, Google shows the older one. */}
							<span>
								{updated && 'Updated '}
								<time dateTime={updated || post.publishedAt}>
									{formatPostDate(updated || post.publishedAt)}
								</time>
							</span>
							<span>{words ? `${words} min read` : 'Excerpt'}</span>
						</p>
					</div>
					{/* Most readers stop long before the end of a post. */}
					<aside className="ar-start" aria-label="Start with Corsair">
						{app && <AppMark id={app.id} />}
						<strong>
							{app
								? `Use ${app.displayName} in Claude, ChatGPT and Cursor.`
								: 'Use your apps in Claude, ChatGPT and Cursor.'}
						</strong>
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
					</aside>
					{outline.length > 1 && (
						<div className="ar-beside">
							<Contents
								parts={outline.map(({ id, label }) => ({ id, label }))}
							/>
						</div>
					)}
					<article className="ar-text">
						{outline.length > 1 && (
							<details className="ar-jump" id="article-outline">
								<summary>In this article</summary>
								<nav aria-label="Article sections">
									{outline.map(({ id, label }) => (
										<a key={id} href={'#' + id}>
											{label}
										</a>
									))}
								</nav>
							</details>
						)}
						{'body' in post ? (
							<BlogProse value={post.body} />
						) : (
							<div className="blog-prose">
								{post.excerpt.map((p) => (
									<p key={p}>{p}</p>
								))}
								<a href={'https://corsair.dev/blog/' + post.slug}>
									Read the full article
								</a>
							</div>
						)}
						<aside className="ar-after" aria-label="Next step">
							<strong>{heading}</strong>
							<p>{exercise}</p>
							<TrackedLink
								className="as-link"
								href={href}
								cta={{ surface: 'blog_end', post: post.slug }}
							>
								{action}
							</TrackedLink>
						</aside>
					</article>
				</div>
			)}
		>
			<Folio
				band
				id="more"
				title="Keep reading."
				lead="More from the blog."
				link={['All articles', '/blog']}
			>
				<Cards
					wide
					cards={posts.map((p) => ({
						href: '/blog/' + p.slug,
						title: p.title,
						line: p.description,
						note: formatPostDate(p.publishedAt),
					}))}
				/>
			</Folio>
		</Edition>
	);
}
